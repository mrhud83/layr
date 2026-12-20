(()=>{var qd=0,pu=1,Yd=2;var Cf=1,wh=2,qi=3,ps=0,Hn=1,tn=2,Pi=0,yr=1,ms=2,mu=3,gu=4,$d=5,Ns=100,Zd=101,Jd=102,Kd=103,jd=104,Qd=200,tp=201,ep=202,np=203,ec=204,nc=205,ip=206,sp=207,rp=208,op=209,ap=210,lp=211,cp=212,hp=213,up=214,ic=0,sc=1,rc=2,Sr=3,oc=4,ac=5,lc=6,cc=7,If=0,fp=1,dp=2,li=0,Eh=1,Th=2,Ah=3,Lr=4,pp=5,Rh=6,Ch=7;var Pf=300,wr=301,Er=302,mo=303,hc=304,el=306,gs=1e3,Bs=1001,uc=1002,jn=1003,mp=1004;var Xo=1005;var ai=1006,bl=1007;var Yi=1008;var Ji=1009,Df=1010,Lf=1011,go=1012,Ih=1013,Os=1014,Ii=1015,Nn=1016,Ph=1017,Dh=1018,Tr=1020,Uf=35902,Nf=1021,Ff=1022,bi=1023,Bf=1024,Of=1025,_r=1026,Ar=1027,Lh=1028,Uh=1029,kf=1030,Nh=1031;var Fh=1033,Ma=33776,ba=33777,Sa=33778,wa=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,vc=37496,yc=37808,_c=37809,Mc=37810,bc=37811,Sc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Ic=37819,Pc=37820,Dc=37821,Ea=36492,Lc=36494,Uc=36495,zf=36283,Nc=36284,Fc=36285,Bc=36286;var Ta=2300,Oc=2301,Sl=2302,xu=2400,vu=2401,yu=2402;var gp=3200,Bh=3201;var Hf=0,xp=1,us="",an="srgb",Ur="srgb-linear",nl="linear",$e="srgb";var js=7680;var _u=519,vp=512,yp=513,_p=514,Vf=515,Mp=516,bp=517,Sp=518,wp=519,kc=35044;var Mu="300 es",$i=2e3,Aa=2001,xs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,co=Math.PI/180,xo=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function An(i,t,e){return Math.max(t,Math.min(e,i))}function Oh(i,t){return(i%t+t)%t}function Ep(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Tp(i,t,e){return i!==t?(e-i)/(t-i):0}function ho(i,t,e){return(1-e)*i+e*t}function Ap(i,t,e,n){return ho(i,t,1-Math.exp(-e*n))}function Rp(i,t=1){return t-Math.abs(Oh(i,t*2)-t)}function Cp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dp(i,t){return i+Math.random()*(t-i)}function Lp(i){return i*(.5-Math.random())}function Up(i){i!==void 0&&(bu=i);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Np(i){return i*co}function Fp(i){return i*xo}function Bp(i){return(i&i-1)===0&&i!==0}function Op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gf={DEG2RAD:co,RAD2DEG:xo,generateUUID:Di,clamp:An,euclideanModulo:Oh,mapLinear:Ep,inverseLerp:Tp,lerp:ho,damp:Ap,pingpong:Rp,smoothstep:Cp,smootherstep:Ip,randInt:Pp,randFloat:Dp,randFloatSpread:Lp,seededRandom:Up,degToRad:Np,radToDeg:Fp,isPowerOfTwo:Bp,ceilPowerOfTwo:Op,floorPowerOfTwo:kp,setQuaternionFromProperEuler:zp,normalize:je,denormalize:Mi},Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],b=s[1],M=s[4],x=s[7],I=s[2],C=s[5],P=s[8];return r[0]=o*y+a*b+l*I,r[3]=o*g+a*M+l*C,r[6]=o*m+a*x+l*P,r[1]=c*y+h*b+f*I,r[4]=c*g+h*M+f*C,r[7]=c*m+h*x+f*P,r[2]=u*y+d*b+p*I,r[5]=u*g+d*M+p*C,r[8]=u*m+d*x+p*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wl=new Fe;function Wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){let i=vo("canvas");return i.style.display="block",i}var Su={};function ao(i){i in Su||(Su[i]=!0,console.warn(i))}function Vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ze={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===$e&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===$e&&(i.r=Mr(i.r),i.g=Mr(i.g),i.b=Mr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?nl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wu=[.64,.33,.3,.6,.15,.06],Eu=[.2126,.7152,.0722],Tu=[.3127,.329],Au=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ze.define({[Ur]:{primaries:wu,whitePoint:Tu,transfer:nl,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:Eu,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:wu,whitePoint:Tu,transfer:$e,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:Eu,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var Qs,zc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qs===void 0&&(Qs=vo("canvas")),Qs.width=t.width,Qs.height=t.height;let n=Qs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Ra=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(El(s[o].image)):r.push(El(s[o]))}else r=El(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,Mn=class i extends xs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bs,s=Bs,r=ai,o=Yi,a=bi,l=Ji,c=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Di(),this.name="",this.source=new Ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Pf;Mn.DEFAULT_ANISOTROPY=1;var ln=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(d+1)/2,I=(m+1)/2,C=(h+u)/4,P=(f+y)/4,L=(p+g)/4;return M>x&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=C/n,r=P/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ln(0,0,t,e),this.scissorTest=!1,this.viewport=new ln(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ra(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ca=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vc=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=y;return}if(f!==y||l!==u||c!==d||h!==p){let g=1-a,m=l*u+c*d+h*p+f*y,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let I=Math.sqrt(M),C=Math.atan2(I,m*b);g=Math.sin(g*C)/I,a=Math.sin(a*C)/I}let x=a*b;if(l=l*g+u*x,c=c*g+d*x,h=h*g+p*x,f=f*g+y*x,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(An(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new J,Cu=new Li,Ki=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),Yo.subVectors(this.max,jr),tr.subVectors(t.a,jr),er.subVectors(t.b,jr),nr.subVectors(t.c,jr),rs.subVectors(er,tr),os.subVectors(nr,er),Rs.subVectors(tr,nr);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Rs.z,Rs.y,rs.z,0,-rs.x,os.z,0,-os.x,Rs.z,0,-Rs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Rs.y,Rs.x,0];return!Al(e,tr,er,nr,Yo)||(e=[1,0,0,0,1,0,0,0,1],!Al(e,tr,er,nr,Yo))?!1:($o.crossVectors(rs,os),e=[$o.x,$o.y,$o.z],Al(e,tr,er,nr,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hi=[new J,new J,new J,new J,new J,new J,new J,new J],xi=new J,qo=new Ki,tr=new J,er=new J,nr=new J,rs=new J,os=new J,Rs=new J,jr=new J,Yo=new J,$o=new J,Cs=new J;function Al(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yp=new Ki,Qr=new J,Rl=new J,ji=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Rl)),this.expandByPoint(Qr.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new J,Cl=new J,Zo=new J,as=new J,Il=new J,Jo=new J,Pl=new J,Ia=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cl.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),as.copy(this.origin).sub(Cl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=as.dot(this.direction),l=-as.dot(Zo),c=as.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cl).addScaledVector(Zo,u),d}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){Il.subVectors(e,t),Jo.subVectors(n,t),Pl.crossVectors(Il,Jo);let o=this.direction.dot(Pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,t);let l=a*this.direction.dot(Jo.crossVectors(as,Jo));if(l<0)return null;let c=a*this.direction.dot(Il.cross(as));if(c<0||l+c>o)return null;let h=-a*as.dot(Pl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),o=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u+y*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Zp)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ls.crossVectors(n,Jn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ls.crossVectors(n,Jn)),ls.normalize(),Ko.crossVectors(Jn,ls),s[0]=ls.x,s[4]=Ko.x,s[8]=Jn.x,s[1]=ls.y,s[5]=Ko.y,s[9]=Jn.y,s[2]=ls.z,s[6]=Ko.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],b=n[3],M=n[7],x=n[11],I=n[15],C=s[0],P=s[4],L=s[8],w=s[12],v=s[1],A=s[5],V=s[9],O=s[13],U=s[2],N=s[6],k=s[10],X=s[14],R=s[3],j=s[7],ot=s[11],lt=s[15];return r[0]=o*C+a*v+l*U+c*R,r[4]=o*P+a*A+l*N+c*j,r[8]=o*L+a*V+l*k+c*ot,r[12]=o*w+a*O+l*X+c*lt,r[1]=h*C+f*v+u*U+d*R,r[5]=h*P+f*A+u*N+d*j,r[9]=h*L+f*V+u*k+d*ot,r[13]=h*w+f*O+u*X+d*lt,r[2]=p*C+y*v+g*U+m*R,r[6]=p*P+y*A+g*N+m*j,r[10]=p*L+y*V+g*k+m*ot,r[14]=p*w+y*O+g*X+m*lt,r[3]=b*C+M*v+x*U+I*R,r[7]=b*P+M*A+x*N+I*j,r[11]=b*L+M*V+x*k+I*ot,r[15]=b*w+M*O+x*X+I*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],y=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+y*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],y=t[13],g=t[14],m=t[15],b=f*g*c-y*u*c+y*l*d-a*g*d-f*l*m+a*u*m,M=p*u*c-h*g*c-p*l*d+o*g*d+h*l*m-o*u*m,x=h*y*c-p*f*c+p*a*d-o*y*d-h*a*m+o*f*m,I=p*f*l-h*y*l-p*a*u+o*y*u+h*a*g-o*f*g,C=e*b+n*M+s*x+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=b*P,t[1]=(y*u*r-f*g*r-y*s*d+n*g*d+f*s*m-n*u*m)*P,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*m+n*l*m)*P,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*P,t[4]=M*P,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*P,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*P,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*P,t[8]=x*P,t[9]=(p*f*r-h*y*r-p*n*d+e*y*d+h*n*m-e*f*m)*P,t[10]=(o*y*r-p*a*r+p*n*c-e*y*c-o*n*m+e*a*m)*P,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*P,t[12]=I*P,t[13]=(h*y*s-p*f*s+p*n*u-e*y*u-h*n*g+e*f*g)*P,t[14]=(p*a*s-o*y*s-p*n*l+e*y*l+o*n*g-e*a*g)*P,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,y=o*h,g=o*f,m=a*f,b=l*c,M=l*h,x=l*f,I=n.x,C=n.y,P=n.z;return s[0]=(1-(y+m))*I,s[1]=(d+x)*I,s[2]=(p-M)*I,s[3]=0,s[4]=(d-x)*C,s[5]=(1-(u+m))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(p+M)*P,s[9]=(g-b)*P,s[10]=(1-(u+y))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vi.copy(this);let c=1/r,h=1/o,f=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,e.setFromRotationMatrix(vi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=$i){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(a===$i)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Aa)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$i){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,p,y;if(a===$i)p=(o+r)*f,y=-2*f;else if(a===Aa)p=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ir=new J,vi=new Oe,$p=new J(0,0,0),Zp=new J(1,1,1),ls=new J,Ko=new J,Jn=new J,Iu=new Oe,Pu=new Li,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,Du=new J,sr=new Li,Gi=new Oe,jo=new J,to=new J,Kp=new J,jp=new Li,Lu=new J(1,0,0),Uu=new J(0,1,0),Nu=new J(0,0,1),Fu={type:"added"},Qp={type:"removed"},rr={type:"childadded",child:null},Dl={type:"childremoved",child:null},fn=class i extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Ui,n=new Li,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Fe}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jo.copy(t):jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(to,jo,this.up):Gi.lookAt(jo,to,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Gi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),rr.child=t,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};fn.DEFAULT_UP=new J(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new J,Wi=new J,Ll=new J,Xi=new J,or=new J,ar=new J,Bu=new J,Ul=new J,Nl=new J,Fl=new J,Bl=new ln,Ol=new ln,kl=new ln,fs=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yi.subVectors(s,e),Wi.subVectors(n,e),Ll.subVectors(t,e);let o=yi.dot(yi),a=yi.dot(Wi),l=yi.dot(Ll),c=Wi.dot(Wi),h=Wi.dot(Ll),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bl.setScalar(0),Ol.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(t,e,n,s){return yi.subVectors(n,e),Wi.subVectors(t,e),yi.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),yi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,n),ar.subVectors(r,n),Ul.subVectors(t,n);let l=or.dot(Ul),c=ar.dot(Ul);if(l<=0&&c<=0)return e.copy(n);Nl.subVectors(t,s);let h=or.dot(Nl),f=ar.dot(Nl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(or,o);Fl.subVectors(t,r);let d=or.dot(Fl),p=ar.dot(Fl);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ar,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Bu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Bu,a);let m=1/(g+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(or,o).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=Oh(t,1),e=An(e,0,1),n=An(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zl(o,r,t+1/3),this.g=zl(o,r,t),this.b=zl(o,r,t-1/3)}return ze.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Xf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ze.fromWorkingColorSpace(Un.copy(this),t),Math.round(An(Un.r*255,0,255))*65536+Math.round(An(Un.g*255,0,255))*256+Math.round(An(Un.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.fromWorkingColorSpace(Un.copy(this),e);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.fromWorkingColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=an){ze.fromWorkingColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,s=Un.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(Qo);let n=ho(cs.h,Qo.h,e),s=ho(cs.s,Qo.s,e),r=ho(cs.l,Qo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new ve;ve.NAMES=Xf;var t0=0,vs=class extends xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Di(),this.name="",this.blending=yr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==Ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var gn=new J,ta=new Ht,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}};var Pa=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Da=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},e0=0,oi=new Oe,Hl=new fn,lr=new J,Kn=new Ki,eo=new Ki,En=new J,Ge=class i extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?Da:Pa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(Kn.min,eo.min),Kn.expandByPoint(En),En.addVectors(Kn.max,eo.max),Kn.expandByPoint(En)):(Kn.expandByPoint(eo.min),Kn.expandByPoint(eo.max))}Kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)En.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(t,c),En.add(lr)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new J,l[L]=new J;let c=new J,h=new J,f=new J,u=new Ht,d=new Ht,p=new Ht,y=new J,g=new J;function m(L,w,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,v),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,v),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[L].add(y),a[w].add(y),a[v].add(y),l[L].add(g),l[w].add(g),l[v].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,w=b.length;L<w;++L){let v=b[L],A=v.start,V=v.count;for(let O=A,U=A+V;O<U;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new J,x=new J,I=new J,C=new J;function P(L){I.fromBufferAttribute(s,L),C.copy(I);let w=a[L];M.copy(w),M.sub(I.multiplyScalar(I.dot(w))).normalize(),x.crossVectors(C,w);let A=x.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,A)}for(let L=0,w=b.length;L<w;++L){let v=b[L],A=v.start,V=v.count;for(let O=A,U=A+V;O<U;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,h=new J,f=new J;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new nn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new Oe,Is=new Ia,ea=new ji,ku=new J,na=new J,ia=new J,sa=new J,Vl=new J,ra=new J,zu=new J,oa=new J,Ne=class extends fn{constructor(t=new Ge,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Vl.fromBufferAttribute(f,t),o?ra.addScaledVector(Vl,h):ra.addScaledVector(Vl.sub(e),h))}e.add(ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(ea.containsPoint(Is.origin)===!1&&(Is.intersectSphere(ea,ku)===null||Is.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,I=M;x<I;x+=3){let C=a.getX(x),P=a.getX(x+1),L=a.getX(x+2);s=aa(this,m,t,n,c,h,f,C,P,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=aa(this,o,t,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,I=M;x<I;x+=3){let C=x,P=x+1,L=x+2;s=aa(this,m,t,n,c,h,f,C,P,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let b=g,M=g+1,x=g+2;s=aa(this,o,t,n,c,h,f,b,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function n0(i,t,e,n,s,r,o,a){let l;if(t.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ps,a),l===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:i}}function aa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);let h=n0(i,t,e,n,na,ia,sa,zu);if(h){let f=new J;fs.getBarycoord(zu,na,ia,sa,f),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,f,new Ht)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,f,new Ht)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,f,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new J,materialIndex:0};fs.getNormal(na,ia,sa,u.normal),h.face=u,h.barycoord=f}return h}var vn=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function p(y,g,m,b,M,x,I,C,P,L,w){let v=x/P,A=I/L,V=x/2,O=I/2,U=C/2,N=P+1,k=L+1,X=0,R=0,j=new J;for(let ot=0;ot<k;ot++){let lt=ot*A-O;for(let At=0;At<N;At++){let Dt=At*v-V;j[y]=Dt*b,j[g]=lt*M,j[m]=U,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[m]=C>0?1:-1,h.push(j.x,j.y,j.z),f.push(At/P),f.push(1-ot/L),X+=1}}for(let ot=0;ot<L;ot++)for(let lt=0;lt<P;lt++){let At=u+lt+N*ot,Dt=u+lt+N*(ot+1),z=u+(lt+1)+N*(ot+1),$=u+(lt+1)+N*ot;l.push(At,Dt,$),l.push(Dt,z,$),R+=6}a.addGroup(d,R,w),d+=R,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=Rr(i[e]);for(let s in n)t[s]=n[s]}return t}function i0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var _s={clone:Rr,merge:On},s0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=i0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},La=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new J,Hu=new Ht,Vu=new Ht,kn=class extends La{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,Vu),e.subVectors(Vu,Hu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cr=-90,hr=1,Gc=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new kn(cr,hr,t,e);r.layers=this.layers,this.add(r);let o=new kn(cr,hr,t,e);o.layers=this.layers,this.add(o);let a=new kn(cr,hr,t,e);a.layers=this.layers,this.add(a);let l=new kn(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new kn(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ua=class extends Mn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:wr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wc=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Pi});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=ai),new Gc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Gl=new J,o0=new J,a0=new Fe,_i=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gl.subVectors(n,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a0.getNormalMatrix(t),s=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new ji,la=new J,ks=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$i){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],y=s[10],g=s[11],m=s[12],b=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,u-c,g-d,x-m).normalize(),n[1].setComponents(l+r,u+c,g+d,x+m).normalize(),n[2].setComponents(l+o,u+h,g+p,x+b).normalize(),n[3].setComponents(l-o,u-h,g-p,x-b).normalize(),n[4].setComponents(l-a,u-f,g-y,x-M).normalize(),e===$i)n[5].setComponents(l+a,u+f,g+y,x+M).normalize();else if(e===Aa)n[5].setComponents(a,f,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function l0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vn=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let M=0;M<c;M++){let x=M*f-r;p.push(x,-b,0),y.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,x=b+c*(m+1),I=b+1+c*(m+1),C=b+1+c*m;d.push(M,x,C),d.push(x,I,C)}this.setIndex(d),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(y,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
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
#endif`,am=`struct PhysicalMaterial {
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
}`,lm=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vm=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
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
}`,$m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:v0,begin_vertex:y0,beginnormal_vertex:_0,bsdfs:M0,iridescence_fragment:b0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:I0,color_vertex:P0,common:D0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:U0,displacementmap_pars_vertex:N0,displacementmap_vertex:F0,emissivemap_fragment:B0,emissivemap_pars_fragment:O0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:em,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:$0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tm,lights_toon_fragment:nm,lights_toon_pars_fragment:im,lights_phong_fragment:sm,lights_phong_pars_fragment:rm,lights_physical_fragment:om,lights_physical_pars_fragment:am,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:vm,metalnessmap_fragment:ym,metalnessmap_pars_fragment:_m,morphinstance_vertex:Mm,morphcolor_vertex:bm,morphnormal_vertex:Sm,morphtarget_pars_vertex:wm,morphtarget_vertex:Em,normal_fragment_begin:Tm,normal_fragment_maps:Am,normal_pars_fragment:Rm,normal_pars_vertex:Cm,normal_vertex:Im,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Nm,opaque_fragment:Fm,packing:Bm,premultiplied_alpha_fragment:Om,project_vertex:km,dithering_fragment:zm,dithering_pars_fragment:Hm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:Ym,skinbase_vertex:$m,skinning_pars_vertex:Zm,skinning_vertex:Jm,skinnormal_vertex:Km,specularmap_fragment:jm,specularmap_pars_fragment:Qm,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:lg,background_frag:cg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:fg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distanceRGBA_vert:gg,distanceRGBA_frag:xg,equirect_vert:vg,equirect_frag:yg,linedashed_vert:_g,linedashed_frag:Mg,meshbasic_vert:bg,meshbasic_frag:Sg,meshlambert_vert:wg,meshlambert_frag:Eg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Ig,meshphong_frag:Pg,meshphysical_vert:Dg,meshphysical_frag:Lg,meshtoon_vert:Ug,meshtoon_frag:Ng,points_vert:Fg,points_frag:Bg,shadow_vert:Og,shadow_frag:kg,sprite_vert:zg,sprite_frag:Hg},he={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Ci={basic:{uniforms:On([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:On([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ve(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:On([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:On([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:On([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ve(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:On([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:On([he.points,he.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:On([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:On([he.common,he.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:On([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:On([he.sprite,he.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:On([he.common,he.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:On([he.lights,he.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Ci.physical={uniforms:On([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var ca={r:0,b:0,g:0},Ds=new Ui,Vg=new Oe;function Gg(i,t,e,n,s,r,o){let a=new ve(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function y(b){let M=!1,x=p(b);x===null?m(a,l):x&&x.isColor&&(m(x,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let x=p(M);x&&(x.isCubeTexture||x.mapping===el)?(h===void 0&&(h=new Ne(new vn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Rr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ds.copy(M.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Ds)),h.material.toneMapped=ze.getTransfer(x.colorSpace)!==$e,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new Vn(2,2),new sn({name:"BackgroundMaterial",uniforms:Rr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ze.getTransfer(x.colorSpace)!==$e,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(ca,qf(i)),n.buffers.color.setClear(ca.r,ca.g,ca.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:y,addToRenderList:g}}function Wg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,A,V,O,U){let N=!1,k=f(O,V,A);r!==k&&(r=k,c(r.object)),N=d(v,O,V,U),N&&p(v,O,V,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(v,A,V,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,A,V){let O=V.wireframe===!0,U=n[v.id];U===void 0&&(U={},n[v.id]=U);let N=U[A.id];N===void 0&&(N={},U[A.id]=N);let k=N[O];return k===void 0&&(k=u(l()),N[O]=k),k}function u(v){let A=[],V=[],O=[];for(let U=0;U<e;U++)A[U]=0,V[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:V,attributeDivisors:O,object:v,attributes:{},index:null}}function d(v,A,V,O){let U=r.attributes,N=A.attributes,k=0,X=V.getAttributes();for(let R in X)if(X[R].location>=0){let ot=U[R],lt=N[R];if(lt===void 0&&(R==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),R==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),ot===void 0||ot.attribute!==lt||lt&&ot.data!==lt.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function p(v,A,V,O){let U={},N=A.attributes,k=0,X=V.getAttributes();for(let R in X)if(X[R].location>=0){let ot=N[R];ot===void 0&&(R==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),R==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor));let lt={};lt.attribute=ot,ot&&ot.data&&(lt.data=ot.data),U[R]=lt,k++}r.attributes=U,r.attributesNum=k,r.index=O}function y(){let v=r.newAttributes;for(let A=0,V=v.length;A<V;A++)v[A]=0}function g(v){m(v,0)}function m(v,A){let V=r.newAttributes,O=r.enabledAttributes,U=r.attributeDivisors;V[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),U[v]!==A&&(i.vertexAttribDivisor(v,A),U[v]=A)}function b(){let v=r.newAttributes,A=r.enabledAttributes;for(let V=0,O=A.length;V<O;V++)A[V]!==v[V]&&(i.disableVertexAttribArray(V),A[V]=0)}function M(v,A,V,O,U,N,k){k===!0?i.vertexAttribIPointer(v,A,V,U,N):i.vertexAttribPointer(v,A,V,O,U,N)}function x(v,A,V,O){y();let U=O.attributes,N=V.getAttributes(),k=A.defaultAttributeValues;for(let X in N){let R=N[X];if(R.location>=0){let j=U[X];if(j===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let ot=j.normalized,lt=j.itemSize,At=t.get(j);if(At===void 0)continue;let Dt=At.buffer,z=At.type,$=At.bytesPerElement,Ct=z===i.INT||z===i.UNSIGNED_INT||j.gpuType===Ih;if(j.isInterleavedBufferAttribute){let G=j.data,F=G.stride,et=j.offset;if(G.isInstancedInterleavedBuffer){for(let _t=0;_t<R.locationSize;_t++)m(R.location+_t,G.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let _t=0;_t<R.locationSize;_t++)g(R.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let _t=0;_t<R.locationSize;_t++)M(R.location+_t,lt/R.locationSize,z,ot,F*$,(et+lt/R.locationSize*_t)*$,Ct)}else{if(j.isInstancedBufferAttribute){for(let G=0;G<R.locationSize;G++)m(R.location+G,j.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let G=0;G<R.locationSize;G++)g(R.location+G);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let G=0;G<R.locationSize;G++)M(R.location+G,lt/R.locationSize,z,ot,lt*$,lt/R.locationSize*G*$,Ct)}}else if(k!==void 0){let ot=k[X];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(R.location,ot);break;case 3:i.vertexAttrib3fv(R.location,ot);break;case 4:i.vertexAttrib4fv(R.location,ot);break;default:i.vertexAttrib1fv(R.location,ot)}}}}b()}function I(){L();for(let v in n){let A=n[v];for(let V in A){let O=A[V];for(let U in O)h(O[U].object),delete O[U];delete A[V]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let V in A){let O=A[V];for(let U in O)h(O[U].object),delete O[U];delete A[V]}delete n[v.id]}function P(v){for(let A in n){let V=n[A];if(V[v.id]===void 0)continue;let O=V[v.id];for(let U in O)h(O[U].object),delete O[U];delete V[v.id]}}function L(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Xg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y]*u[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==bi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ji&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ii&&!L)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:I,maxSamples:C}}function Yg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _i,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,x=m.clippingState||null;l.value=x,x=h(p,u,M,d);for(let I=0;I!==M;++I)x[I]=e[I];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,x=d;M!==y;++M,x+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function $g(i){let t=new WeakMap;function e(o,a){return a===mo?o.mapping=wr:a===hc&&(o.mapping=Er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mo||a===hc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ni=class extends La{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xr=4,Gu=[.125,.215,.35,.446,.526,.582],Fs=20,Wl=new Ni,Wu=new ve,Xl=null,ql=0,Yl=0,$l=!1,Us=(1+Math.sqrt(5))/2,ur=1/Us,Xu=[new J(-Us,ur,0),new J(Us,ur,0),new J(-ur,0,Us),new J(ur,0,Us),new J(0,Us,-ur),new J(0,Us,ur),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],Cr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=$l,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Nn,format:bi,colorSpace:Ur,depthBuffer:!1},s=qu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=Jg(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Wl)}_sceneToCubeUV(t,e,n,s){let a=new kn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Wu),h.toneMapping=li,h.autoClear=!1;let d=new xn({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),p=new Ne(new vn,d),y=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,y=!0):(d.color.copy(Wu),y=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;ha(s,b*M,m>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wr||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ha(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Wl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xu[(s-r-1)%Xu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ne(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fs-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):Fs;g>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fs}`);let m=[],b=0;for(let P=0;P<Fs;++P){let L=P/y,w=Math.exp(-L*L/2);m.push(w),P===0?b+=w:P<g&&(b+=2*w)}for(let P=0;P<m.length;P++)m[P]=m[P]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let x=this._sizeLods[s],I=3*x*(s>M-xr?s-M+xr:0),C=4*(this._cubeSize-x);ha(e,I,C,3*x,2*x),l.setRenderTarget(e),l.render(f,Wl)}};function Zg(i){let t=[],e=[],n=[],s=i,r=i-xr+1+Gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-xr?l=Gu[o-i+xr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,y=3,g=2,m=1,b=new Float32Array(y*p*d),M=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let C=0;C<d;C++){let P=C%3*2/3-1,L=C>2?0:-1,w=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];b.set(w,y*p*C),M.set(u,g*p*C);let v=[C,C,C,C,C,C];x.set(v,m*p*C)}let I=new Ge;I.setAttribute("position",new nn(b,y)),I.setAttribute("uv",new nn(M,g)),I.setAttribute("faceIndex",new nn(x,m)),t.push(I),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qu(i,t,e){let n=new un(i,t,e);return n.texture.mapping=el,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jg(i,t,e){let n=new Float32Array(Fs),s=new J(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Yu(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function $u(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function kh(){return`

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
	`}function Kg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===mo||l===hc,h=l===wr||l===Er;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Cr(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Cr(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ao("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let y=u.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let y=d[p];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let M=0,x=b.length;M<x;M+=3){let I=b[M+0],C=b[M+1],P=b[M+2];u.push(I,C,C,P,P,I)}}else if(p!==void 0){let b=p.array;y=p.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let I=M+0,C=M+1,P=M+2;u.push(I,C,C,P,P,I)}}else return;let g=new(Wf(u)?Da:Pa)(u,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function tx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,y){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,y,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*y[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,t,e){let n=new WeakMap,s=new ln;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let x=a.attributes.position.count*M,I=1;x>t.maxTextureSize&&(I=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*I*4*f),P=new Ca(C,x,I,f);P.type=Ii,P.needsUpdate=!0;let L=M*4;for(let v=0;v<f;v++){let A=g[v],V=m[v],O=b[v],U=x*I*4*v;for(let N=0;N<A.count;N++){let k=N*L;d===!0&&(s.fromBufferAttribute(A,N),C[U+k+0]=s.x,C[U+k+1]=s.y,C[U+k+2]=s.z,C[U+k+3]=0),p===!0&&(s.fromBufferAttribute(V,N),C[U+k+4]=s.x,C[U+k+5]=s.y,C[U+k+6]=s.z,C[U+k+7]=0),y===!0&&(s.fromBufferAttribute(O,N),C[U+k+8]=s.x,C[U+k+9]=s.y,C[U+k+10]=s.z,C[U+k+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new Ht(x,I)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Na=class extends Mn{constructor(t,e,n,s,r,o,a,l,c,h=_r){if(h!==_r&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_r&&(n=Os),n===void 0&&h===Ar&&(n=Tr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:jn,this.minFilter=l!==void 0?l:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$f=new Mn,Zu=new Na(1,1),Zf=new Ca,Jf=new Vc,Kf=new Ua,Ju=[],Ku=[],ju=new Float32Array(16),Qu=new Float32Array(9),tf=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ju[s];if(r===void 0&&(r=new Float32Array(s),Ju[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=Ku[t];e===void 0&&(e=new Int32Array(t),Ku[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),Sn(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),Sn(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),Sn(e,t)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),Sn(e,n)}}function cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),Sn(e,n)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;ju.set(n),i.uniformMatrix4fv(this.addr,!1,ju),Sn(e,n)}}function ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),Sn(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),Sn(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),Sn(e,t)}}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),Sn(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),Sn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),Sn(e,t)}}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zu.compareFunction=Vf,r=Zu):r=$f,e.setTexture2D(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kf,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zf,s)}function Sx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}function wx(i,t){i.uniform1fv(this.addr,t)}function Ex(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function Tx(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ax(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function Rx(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cx(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ix(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Px(i,t){i.uniform1iv(this.addr,t)}function Dx(i,t){i.uniform2iv(this.addr,t)}function Lx(i,t){i.uniform3iv(this.addr,t)}function Ux(i,t){i.uniform4iv(this.addr,t)}function Nx(i,t){i.uniform1uiv(this.addr,t)}function Fx(i,t){i.uniform2uiv(this.addr,t)}function Bx(i,t){i.uniform3uiv(this.addr,t)}function Ox(i,t){i.uniform4uiv(this.addr,t)}function kx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$f,r[o])}function zx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jf,r[o])}function Hx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Kf,r[o])}function Vx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zf,r[o])}function Gx(i){switch(i){case 5126:return wx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Dx;case 35668:case 35672:return Lx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Fx;case 36295:return Bx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gx(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function ef(i,t){i.seq.push(t),i.map[t.id]=t}function Wx(i,t,e){let n=i.name,s=n.length;for(Zl.lastIndex=0;;){let r=Zl.exec(n),o=Zl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ef(e,c===void 0?new Xc(a,i,t):new qc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Yc(a),ef(e,f)),e=f}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Wx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xx=37297,qx=0;function Yx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sf=new Fe;function $x(i){ze._getMatrix(sf,ze.workingColorSpace,i);let t=`mat3( ${sf.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(i)){case nl:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Yx(i.getShaderSource(t),o)}else return s}function Zx(i,t){let e=$x(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jx(i,t){let e;switch(t){case Eh:e="Linear";break;case Th:e="Reinhard";break;case Ah:e="Cineon";break;case Lr:e="ACESFilmic";break;case Rh:e="AgX";break;case Ch:e="Neutral";break;case pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ua=new J;function Kx(){ze.getLuminanceCoefficients(ua);let i=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function Qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function of(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(ev,iv)}var nv=new Map;function iv(i,t){let e=Be[t];if(e===void 0){let n=nv.get(t);if(n!==void 0)e=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $c(e)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(i){return i.replace(sv,rv)}function rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ov(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function av(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Er:t="ENVMAP_TYPE_CUBE";break;case el:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Er&&(t="ENVMAP_MODE_REFRACTION"),t}function cv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case If:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function hv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function uv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ov(e),c=av(e),h=lv(e),f=cv(e),u=hv(e),d=jx(e),p=Qx(r),y=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(lo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(g=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Be.tonemapping_pars_fragment:"",e.toneMapping!==li?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),Kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=$c(o),o=of(o,e),o=af(o,e),a=$c(a),a=of(a,e),a=af(a,e),o=lf(o),a=lf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,x=b+m+a,I=nf(s,s.VERTEX_SHADER,M),C=nf(s,s.FRAGMENT_SHADER,x);s.attachShader(y,I),s.attachShader(y,C),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(A){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(I).trim(),U=s.getShaderInfoLog(C).trim(),N=!0,k=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,C);else{let X=rf(s,I,"vertex"),R=rf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+X+`
`+R)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||U==="")&&(k=!1);k&&(A.diagnostics={runnable:N,programLog:V,vertexShader:{log:O,prefix:g},fragmentShader:{log:U,prefix:m}})}s.deleteShader(I),s.deleteShader(C),L=new br(s,y),w=tv(s,y)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Xx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=C,this}var fv=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jc(t),e.set(t,n)),n}},Jc=class{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}};function dv(i,t,e,n,s,r,o){let a=new yo,l=new Zc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,v,A,V,O){let U=V.fog,N=O.geometry,k=w.isMeshStandardMaterial?V.environment:null,X=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),R=X&&X.mapping===el?X.image.height:null,j=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ot=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,lt=ot!==void 0?ot.length:0,At=0;N.morphAttributes.position!==void 0&&(At=1),N.morphAttributes.normal!==void 0&&(At=2),N.morphAttributes.color!==void 0&&(At=3);let Dt,z,$,Ct;if(j){let Ye=Ci[j];Dt=Ye.vertexShader,z=Ye.fragmentShader}else Dt=w.vertexShader,z=w.fragmentShader,l.update(w),$=l.getVertexShaderID(w),Ct=l.getFragmentShaderID(w);let G=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),et=O.isInstancedMesh===!0,_t=O.isBatchedMesh===!0,Lt=!!w.map,nt=!!w.matcap,yt=!!X,E=!!w.aoMap,Ut=!!w.lightMap,xt=!!w.bumpMap,wt=!!w.normalMap,Rt=!!w.displacementMap,ut=!!w.emissiveMap,vt=!!w.metalnessMap,T=!!w.roughnessMap,S=w.anisotropy>0,Z=w.clearcoat>0,bt=w.dispersion>0,St=w.iridescence>0,dt=w.sheen>0,Wt=w.transmission>0,$t=S&&!!w.anisotropyMap,te=Z&&!!w.clearcoatMap,jt=Z&&!!w.clearcoatNormalMap,Vt=Z&&!!w.clearcoatRoughnessMap,re=St&&!!w.iridescenceMap,Me=St&&!!w.iridescenceThicknessMap,ye=dt&&!!w.sheenColorMap,oe=dt&&!!w.sheenRoughnessMap,De=!!w.specularMap,Ie=!!w.specularColorMap,He=!!w.specularIntensityMap,st=Wt&&!!w.transmissionMap,se=Wt&&!!w.thicknessMap,Ft=!!w.gradientMap,Gt=!!w.alphaMap,ue=w.alphaTest>0,de=!!w.alphaHash,Ue=!!w.extensions,We=li;w.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(We=i.toneMapping);let _n={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:Dt,fragmentShader:z,defines:w.defines,customVertexShaderID:$,customFragmentShaderID:Ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:_t,batchingColor:_t&&O._colorsTexture!==null,instancing:et,instancingColor:et&&O.instanceColor!==null,instancingMorph:et&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ur,alphaToCoverage:!!w.alphaToCoverage,map:Lt,matcap:nt,envMap:yt,envMapMode:yt&&X.mapping,envMapCubeUVHeight:R,aoMap:E,lightMap:Ut,bumpMap:xt,normalMap:wt,displacementMap:u&&Rt,emissiveMap:ut,normalMapObjectSpace:wt&&w.normalMapType===xp,normalMapTangentSpace:wt&&w.normalMapType===Hf,metalnessMap:vt,roughnessMap:T,anisotropy:S,anisotropyMap:$t,clearcoat:Z,clearcoatMap:te,clearcoatNormalMap:jt,clearcoatRoughnessMap:Vt,dispersion:bt,iridescence:St,iridescenceMap:re,iridescenceThicknessMap:Me,sheen:dt,sheenColorMap:ye,sheenRoughnessMap:oe,specularMap:De,specularColorMap:Ie,specularIntensityMap:He,transmission:Wt,transmissionMap:st,thicknessMap:se,gradientMap:Ft,opaque:w.transparent===!1&&w.blending===yr&&w.alphaToCoverage===!1,alphaMap:Gt,alphaTest:ue,alphaHash:de,combine:w.combine,mapUv:Lt&&y(w.map.channel),aoMapUv:E&&y(w.aoMap.channel),lightMapUv:Ut&&y(w.lightMap.channel),bumpMapUv:xt&&y(w.bumpMap.channel),normalMapUv:wt&&y(w.normalMap.channel),displacementMapUv:Rt&&y(w.displacementMap.channel),emissiveMapUv:ut&&y(w.emissiveMap.channel),metalnessMapUv:vt&&y(w.metalnessMap.channel),roughnessMapUv:T&&y(w.roughnessMap.channel),anisotropyMapUv:$t&&y(w.anisotropyMap.channel),clearcoatMapUv:te&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(w.sheenRoughnessMap.channel),specularMapUv:De&&y(w.specularMap.channel),specularColorMapUv:Ie&&y(w.specularColorMap.channel),specularIntensityMapUv:He&&y(w.specularIntensityMap.channel),transmissionMapUv:st&&y(w.transmissionMap.channel),thicknessMapUv:se&&y(w.thicknessMap.channel),alphaMapUv:Gt&&y(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(wt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(Lt||Gt),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:F,skinning:O.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:At,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Lt&&w.map.isVideoTexture===!0&&ze.getTransfer(w.map.colorSpace)===$e,decodeVideoTextureEmissive:ut&&w.emissiveMap.isVideoTexture===!0&&ze.getTransfer(w.emissiveMap.colorSpace)===$e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===tn,flipSided:w.side===Hn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ue&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&w.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function m(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)v.push(A),v.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(b(v,w),M(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function b(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function M(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let v=p[w.type],A;if(v){let V=Ci[v];A=_s.clone(V.uniforms)}else A=w.uniforms;return A}function I(w,v){let A;for(let V=0,O=h.length;V<O;V++){let U=h[V];if(U.cacheKey===v){A=U,++A.usedTimes;break}}return A===void 0&&(A=new uv(i,v,w,r),h.push(A)),A}function C(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:I,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:L}}function pv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,y,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:y,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function a(f,u,d,p,y,g){let m=o(f,u,d,p,y,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,y,g){let m=o(f,u,d,p,y,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||mv),n.length>1&&n.sort(u||hf),s.length>1&&s.sort(u||hf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new uf,i.set(n,[o])):s>=r.length?(o=new uf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new ve};break;case"SpotLight":e={position:new J,direction:new J,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){let t=new xv,e=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);let s=new J,r=new Oe,o=new Oe;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,b=0,M=0,x=0,I=0,C=0,P=0;c.sort(_v);for(let w=0,v=c.length;w<v;w++){let A=c[w],V=A.color,O=A.intensity,U=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=V.r*O,f+=V.g*O,u+=V.b*O;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],O);P++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,R=e.get(A);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=A.shadow.matrix,b++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(V).multiplyScalar(O),k.distance=U,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[y]=k;let X=A.shadow;if(A.map&&(n.spotLightMap[I]=A.map,I++,X.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[y]=X.matrix,A.castShadow){let R=e.get(A);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,n.spotShadow[y]=R,n.spotShadowMap[y]=N,x++}y++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(V).multiplyScalar(O),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=k,g++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let X=A.shadow,R=e.get(A);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,R.shadowCameraNear=X.camera.near,R.shadowCameraFar=X.camera.far,n.pointShadow[p]=R,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=A.shadow.matrix,M++}n.point[p]=k,p++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(O),k.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==d||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==b||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==I||L.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,L.directionalLength=d,L.pointLength=p,L.spotLength=y,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=b,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=I,L.numLightProbes=P,n.version=yv++)}function l(c,h){let f=0,u=0,d=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function ff(i){let t=new Mv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function bv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ff(i),t.set(s,[a])):r>=o.length?(a=new ff(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _o=class extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kc=class extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`;function Ev(i,t,e){let n=new ks,s=new Ht,r=new Ht,o=new ln,a=new _o({depthPacking:Bh}),l=new Kc,c={},h=e.maxTextureSize,f={[ps]:Hn,[Hn]:ps,[tn]:tn},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Sv,fragmentShader:wv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let m=this.type;this.render=function(C,P,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Pi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=m!==qi&&this.type===qi,U=m===qi&&this.type!==qi;for(let N=0,k=C.length;N<k;N++){let X=C[N],R=X.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let j=R.getFrameExtents();if(s.multiply(j),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,R.mapSize.y=r.y)),R.map===null||O===!0||U===!0){let lt=this.type!==qi?{minFilter:jn,magFilter:jn}:{};R.map!==null&&R.map.dispose(),R.map=new un(s.x,s.y,lt),R.map.texture.name=X.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let ot=R.getViewportCount();for(let lt=0;lt<ot;lt++){let At=R.getViewport(lt);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),V.viewport(o),R.updateMatrices(X,lt),n=R.getFrustum(),x(P,L,R.camera,X,this.type)}R.isPointLightShadow!==!0&&this.type===qi&&b(R,L),R.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,v,A)};function b(C,P){let L=t.update(y);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new un(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,L,u,y,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,L,d,y,null)}function M(C,P,L,w){let v=null,A=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)v=A;else if(v=L.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let V=v.uuid,O=P.uuid,U=c[V];U===void 0&&(U={},c[V]=U);let N=U[O];N===void 0&&(N=v.clone(),U[O]=N,P.addEventListener("dispose",I)),v=N}if(v.visible=P.visible,v.wireframe=P.wireframe,w===qi?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:f[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let V=i.properties.get(v);V.light=L}return v}function x(C,P,L,w,v){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===qi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);let O=t.update(C),U=C.material;if(Array.isArray(U)){let N=O.groups;for(let k=0,X=N.length;k<X;k++){let R=N[k],j=U[R.materialIndex];if(j&&j.visible){let ot=M(C,j,w,v);C.onBeforeShadow(i,C,P,L,O,ot,R),i.renderBufferDirect(L,null,O,ot,C,R),C.onAfterShadow(i,C,P,L,O,ot,R)}}}else if(U.visible){let N=M(C,U,w,v);C.onBeforeShadow(i,C,P,L,O,N,null),i.renderBufferDirect(L,null,O,N,C,null),C.onAfterShadow(i,C,P,L,O,N,null)}}let V=C.children;for(let O=0,U=V.length;O<U;O++)x(V[O],P,L,w,v)}function I(C){C.target.removeEventListener("dispose",I);for(let L in c){let w=c[L],v=C.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var Tv={[ic]:sc,[rc]:lc,[oc]:cc,[Sr]:ac,[sc]:ic,[lc]:rc,[cc]:oc,[ac]:Sr};function Av(i,t){function e(){let st=!1,se=new ln,Ft=null,Gt=new ln(0,0,0,0);return{setMask:function(ue){Ft!==ue&&!st&&(i.colorMask(ue,ue,ue,ue),Ft=ue)},setLocked:function(ue){st=ue},setClear:function(ue,de,Ue,We,_n){_n===!0&&(ue*=We,de*=We,Ue*=We),se.set(ue,de,Ue,We),Gt.equals(se)===!1&&(i.clearColor(ue,de,Ue,We),Gt.copy(se))},reset:function(){st=!1,Ft=null,Gt.set(-1,0,0,0)}}}function n(){let st=!1,se=!1,Ft=null,Gt=null,ue=null;return{setReversed:function(de){if(se!==de){let Ue=t.get("EXT_clip_control");se?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let We=ue;ue=null,this.setClear(We)}se=de},getReversed:function(){return se},setTest:function(de){de?G(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(de){Ft!==de&&!st&&(i.depthMask(de),Ft=de)},setFunc:function(de){if(se&&(de=Tv[de]),Gt!==de){switch(de){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=de}},setLocked:function(de){st=de},setClear:function(de){ue!==de&&(se&&(de=1-de),i.clearDepth(de),ue=de)},reset:function(){st=!1,Ft=null,Gt=null,ue=null,se=!1}}}function s(){let st=!1,se=null,Ft=null,Gt=null,ue=null,de=null,Ue=null,We=null,_n=null;return{setTest:function(Ye){st||(Ye?G(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(Ye){se!==Ye&&!st&&(i.stencilMask(Ye),se=Ye)},setFunc:function(Ye,Yn,ii){(Ft!==Ye||Gt!==Yn||ue!==ii)&&(i.stencilFunc(Ye,Yn,ii),Ft=Ye,Gt=Yn,ue=ii)},setOp:function(Ye,Yn,ii){(de!==Ye||Ue!==Yn||We!==ii)&&(i.stencilOp(Ye,Yn,ii),de=Ye,Ue=Yn,We=ii)},setLocked:function(Ye){st=Ye},setClear:function(Ye){_n!==Ye&&(i.clearStencil(Ye),_n=Ye)},reset:function(){st=!1,se=null,Ft=null,Gt=null,ue=null,de=null,Ue=null,We=null,_n=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,y=!1,g=null,m=null,b=null,M=null,x=null,I=null,C=null,P=new ve(0,0,0),L=0,w=!1,v=null,A=null,V=null,O=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(R)[1]),k=X>=1):R.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),k=X>=2);let j=null,ot={},lt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Dt=new ln().fromArray(lt),z=new ln().fromArray(At);function $(st,se,Ft,Gt){let ue=new Uint8Array(4),de=i.createTexture();i.bindTexture(st,de),i.texParameteri(st,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(st,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Ft;Ue++)st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(se+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return de}let Ct={};Ct[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Sr),xt(!1),wt(pu),G(i.CULL_FACE),E(Pi);function G(st){h[st]!==!0&&(i.enable(st),h[st]=!0)}function F(st){h[st]!==!1&&(i.disable(st),h[st]=!1)}function et(st,se){return f[st]!==se?(i.bindFramebuffer(st,se),f[st]=se,st===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=se),st===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=se),!0):!1}function _t(st,se){let Ft=d,Gt=!1;if(st){Ft=u.get(se),Ft===void 0&&(Ft=[],u.set(se,Ft));let ue=st.textures;if(Ft.length!==ue.length||Ft[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ue=ue.length;de<Ue;de++)Ft[de]=i.COLOR_ATTACHMENT0+de;Ft.length=ue.length,Gt=!0}}else Ft[0]!==i.BACK&&(Ft[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(Ft)}function Lt(st){return p!==st?(i.useProgram(st),p=st,!0):!1}let nt={[Ns]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};nt[Kd]=i.MIN,nt[jd]=i.MAX;let yt={[Qd]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[ec]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function E(st,se,Ft,Gt,ue,de,Ue,We,_n,Ye){if(st===Pi){y===!0&&(F(i.BLEND),y=!1);return}if(y===!1&&(G(i.BLEND),y=!0),st!==$d){if(st!==g||Ye!==w){if((m!==Ns||x!==Ns)&&(i.blendEquation(i.FUNC_ADD),m=Ns,x=Ns),Ye)switch(st){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",st);break}else switch(st){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",st);break}b=null,M=null,I=null,C=null,P.set(0,0,0),L=0,g=st,w=Ye}return}ue=ue||se,de=de||Ft,Ue=Ue||Gt,(se!==m||ue!==x)&&(i.blendEquationSeparate(nt[se],nt[ue]),m=se,x=ue),(Ft!==b||Gt!==M||de!==I||Ue!==C)&&(i.blendFuncSeparate(yt[Ft],yt[Gt],yt[de],yt[Ue]),b=Ft,M=Gt,I=de,C=Ue),(We.equals(P)===!1||_n!==L)&&(i.blendColor(We.r,We.g,We.b,_n),P.copy(We),L=_n),g=st,w=!1}function Ut(st,se){st.side===tn?F(i.CULL_FACE):G(i.CULL_FACE);let Ft=st.side===Hn;se&&(Ft=!Ft),xt(Ft),st.blending===yr&&st.transparent===!1?E(Pi):E(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),o.setFunc(st.depthFunc),o.setTest(st.depthTest),o.setMask(st.depthWrite),r.setMask(st.colorWrite);let Gt=st.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(st.stencilWriteMask),a.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),a.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),ut(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(st){v!==st&&(st?i.frontFace(i.CW):i.frontFace(i.CCW),v=st)}function wt(st){st!==qd?(G(i.CULL_FACE),st!==A&&(st===pu?i.cullFace(i.BACK):st===Yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),A=st}function Rt(st){st!==V&&(k&&i.lineWidth(st),V=st)}function ut(st,se,Ft){st?(G(i.POLYGON_OFFSET_FILL),(O!==se||U!==Ft)&&(i.polygonOffset(se,Ft),O=se,U=Ft)):F(i.POLYGON_OFFSET_FILL)}function vt(st){st?G(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function T(st){st===void 0&&(st=i.TEXTURE0+N-1),j!==st&&(i.activeTexture(st),j=st)}function S(st,se,Ft){Ft===void 0&&(j===null?Ft=i.TEXTURE0+N-1:Ft=j);let Gt=ot[Ft];Gt===void 0&&(Gt={type:void 0,texture:void 0},ot[Ft]=Gt),(Gt.type!==st||Gt.texture!==se)&&(j!==Ft&&(i.activeTexture(Ft),j=Ft),i.bindTexture(st,se||Ct[st]),Gt.type=st,Gt.texture=se)}function Z(){let st=ot[j];st!==void 0&&st.type!==void 0&&(i.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function bt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function St(){try{i.compressedTexImage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Wt(){try{i.texSubImage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function $t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Vt(){try{i.texStorage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function re(){try{i.texImage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Me(){try{i.texImage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function ye(st){Dt.equals(st)===!1&&(i.scissor(st.x,st.y,st.z,st.w),Dt.copy(st))}function oe(st){z.equals(st)===!1&&(i.viewport(st.x,st.y,st.z,st.w),z.copy(st))}function De(st,se){let Ft=c.get(se);Ft===void 0&&(Ft=new WeakMap,c.set(se,Ft));let Gt=Ft.get(st);Gt===void 0&&(Gt=i.getUniformBlockIndex(se,st.name),Ft.set(st,Gt))}function Ie(st,se){let Gt=c.get(se).get(st);l.get(se)!==Gt&&(i.uniformBlockBinding(se,Gt,st.__bindingPointIndex),l.set(se,Gt))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ot={},f={},u=new WeakMap,d=[],p=null,y=!1,g=null,m=null,b=null,M=null,x=null,I=null,C=null,P=new ve(0,0,0),L=0,w=!1,v=null,A=null,V=null,O=null,U=null,Dt.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:F,bindFramebuffer:et,drawBuffers:_t,useProgram:Lt,setBlending:E,setMaterial:Ut,setFlipSided:xt,setCullFace:wt,setLineWidth:Rt,setPolygonOffset:ut,setScissorTest:vt,activeTexture:T,bindTexture:S,unbindTexture:Z,compressedTexImage2D:bt,compressedTexImage3D:St,texImage2D:re,texImage3D:Me,updateUBOMapping:De,uniformBlockBinding:Ie,texStorage2D:jt,texStorage3D:Vt,texSubImage2D:dt,texSubImage3D:Wt,compressedTexSubImage2D:$t,compressedTexSubImage3D:te,scissor:ye,viewport:oe,reset:He}}function df(i,t,e,n){let s=Rv(n);switch(e){case Nf:return i*t;case Bf:return i*t;case Of:return i*t*2;case Lh:return i*t/s.components*s.byteLength;case Uh:return i*t/s.components*s.byteLength;case kf:return i*t*2/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Ff:return i*t*3/s.components*s.byteLength;case bi:return i*t*4/s.components*s.byteLength;case Fh:return i*t*4/s.components*s.byteLength;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ea:case Lc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zf:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rv(i){switch(i){case Ji:case Df:return{byteLength:1,components:1};case go:case Lf:case Nn:return{byteLength:2,components:1};case Ph:case Dh:return{byteLength:2,components:4};case Os:case Ih:case Ii:return{byteLength:4,components:1};case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,S){return d?new OffscreenCanvas(T,S):vo("canvas")}function y(T,S,Z){let bt=1,St=vt(T);if((St.width>Z||St.height>Z)&&(bt=Z/Math.max(St.width,St.height)),bt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let dt=Math.floor(bt*St.width),Wt=Math.floor(bt*St.height);f===void 0&&(f=p(dt,Wt));let $t=S?p(dt,Wt):f;return $t.width=dt,$t.height=Wt,$t.getContext("2d").drawImage(T,0,0,dt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+dt+"x"+Wt+")."),$t}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,S,Z,bt,St=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt=S;if(S===i.RED&&(Z===i.FLOAT&&(dt=i.R32F),Z===i.HALF_FLOAT&&(dt=i.R16F),Z===i.UNSIGNED_BYTE&&(dt=i.R8)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(dt=i.R8UI),Z===i.UNSIGNED_SHORT&&(dt=i.R16UI),Z===i.UNSIGNED_INT&&(dt=i.R32UI),Z===i.BYTE&&(dt=i.R8I),Z===i.SHORT&&(dt=i.R16I),Z===i.INT&&(dt=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(dt=i.RG32F),Z===i.HALF_FLOAT&&(dt=i.RG16F),Z===i.UNSIGNED_BYTE&&(dt=i.RG8)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(dt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(dt=i.RG16UI),Z===i.UNSIGNED_INT&&(dt=i.RG32UI),Z===i.BYTE&&(dt=i.RG8I),Z===i.SHORT&&(dt=i.RG16I),Z===i.INT&&(dt=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),Z===i.UNSIGNED_INT&&(dt=i.RGB32UI),Z===i.BYTE&&(dt=i.RGB8I),Z===i.SHORT&&(dt=i.RGB16I),Z===i.INT&&(dt=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(dt=i.RGBA32UI),Z===i.BYTE&&(dt=i.RGBA8I),Z===i.SHORT&&(dt=i.RGBA16I),Z===i.INT&&(dt=i.RGBA32I)),S===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),S===i.RGBA){let Wt=St?nl:ze.getTransfer(bt);Z===i.FLOAT&&(dt=i.RGBA32F),Z===i.HALF_FLOAT&&(dt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(dt=Wt===$e?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(T,S){let Z;return T?S===null||S===Os||S===Tr?Z=i.DEPTH24_STENCIL8:S===Ii?Z=i.DEPTH32F_STENCIL8:S===go&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Os||S===Tr?Z=i.DEPTH_COMPONENT24:S===Ii?Z=i.DEPTH_COMPONENT32F:S===go&&(Z=i.DEPTH_COMPONENT16),Z}function I(T,S){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==jn&&T.minFilter!==ai?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){let S=T.target;S.removeEventListener("dispose",C),L(S),S.isVideoTexture&&h.delete(S)}function P(T){let S=T.target;S.removeEventListener("dispose",P),v(S)}function L(T){let S=n.get(T);if(S.__webglInit===void 0)return;let Z=T.source,bt=u.get(Z);if(bt){let St=bt[S.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(T),Object.keys(bt).length===0&&u.delete(Z)}n.remove(T)}function w(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let Z=T.source,bt=u.get(Z);delete bt[S.__cacheKey],o.memory.textures--}function v(T){let S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(S.__webglFramebuffer[bt]))for(let St=0;St<S.__webglFramebuffer[bt].length;St++)i.deleteFramebuffer(S.__webglFramebuffer[bt][St]);else i.deleteFramebuffer(S.__webglFramebuffer[bt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[bt])}else{if(Array.isArray(S.__webglFramebuffer))for(let bt=0;bt<S.__webglFramebuffer.length;bt++)i.deleteFramebuffer(S.__webglFramebuffer[bt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let bt=0;bt<S.__webglColorRenderbuffer.length;bt++)S.__webglColorRenderbuffer[bt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[bt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=T.textures;for(let bt=0,St=Z.length;bt<St;bt++){let dt=n.get(Z[bt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(Z[bt])}n.remove(T)}let A=0;function V(){A=0}function O(){let T=A;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),A+=1,T}function U(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function N(T,S){let Z=n.get(T);if(T.isVideoTexture&&Rt(T),T.isRenderTargetTexture===!1&&T.version>0&&Z.__version!==T.version){let bt=T.image;if(bt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Z,T,S);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function k(T,S){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){z(Z,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function X(T,S){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){z(Z,T,S);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function R(T,S){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){$(Z,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let j={[gs]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[uc]:i.MIRRORED_REPEAT},ot={[jn]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[Xo]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},lt={[vp]:i.NEVER,[wp]:i.ALWAYS,[yp]:i.LESS,[Vf]:i.LEQUAL,[_p]:i.EQUAL,[Sp]:i.GEQUAL,[Mp]:i.GREATER,[bp]:i.NOTEQUAL};function At(T,S){if(S.type===Ii&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ai||S.magFilter===bl||S.magFilter===Xo||S.magFilter===Yi||S.minFilter===ai||S.minFilter===bl||S.minFilter===Xo||S.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,j[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ot[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jn||S.minFilter!==Xo&&S.minFilter!==Yi||S.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Dt(T,S){let Z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",C));let bt=S.source,St=u.get(bt);St===void 0&&(St={},u.set(bt,St));let dt=U(S);if(dt!==T.__cacheKey){St[dt]===void 0&&(St[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),St[dt].usedTimes++;let Wt=St[T.__cacheKey];Wt!==void 0&&(St[T.__cacheKey].usedTimes--,Wt.usedTimes===0&&w(S)),T.__cacheKey=dt,T.__webglTexture=St[dt].texture}return Z}function z(T,S,Z){let bt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(bt=i.TEXTURE_3D);let St=Dt(T,S),dt=S.source;e.bindTexture(bt,T.__webglTexture,i.TEXTURE0+Z);let Wt=n.get(dt);if(dt.version!==Wt.__version||St===!0){e.activeTexture(i.TEXTURE0+Z);let $t=ze.getPrimaries(ze.workingColorSpace),te=S.colorSpace===us?null:ze.getPrimaries(S.colorSpace),jt=S.colorSpace===us||$t===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let Vt=y(S.image,!1,s.maxTextureSize);Vt=ut(S,Vt);let re=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),ye=M(S.internalFormat,re,Me,S.colorSpace,S.isVideoTexture);At(bt,S);let oe,De=S.mipmaps,Ie=S.isVideoTexture!==!0,He=Wt.__version===void 0||St===!0,st=dt.dataReady,se=I(S,Vt);if(S.isDepthTexture)ye=x(S.format===Ar,S.type),He&&(Ie?e.texStorage2D(i.TEXTURE_2D,1,ye,Vt.width,Vt.height):e.texImage2D(i.TEXTURE_2D,0,ye,Vt.width,Vt.height,0,re,Me,null));else if(S.isDataTexture)if(De.length>0){Ie&&He&&e.texStorage2D(i.TEXTURE_2D,se,ye,De[0].width,De[0].height);for(let Ft=0,Gt=De.length;Ft<Gt;Ft++)oe=De[Ft],Ie?st&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,oe.width,oe.height,re,Me,oe.data):e.texImage2D(i.TEXTURE_2D,Ft,ye,oe.width,oe.height,0,re,Me,oe.data);S.generateMipmaps=!1}else Ie?(He&&e.texStorage2D(i.TEXTURE_2D,se,ye,Vt.width,Vt.height),st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt.width,Vt.height,re,Me,Vt.data)):e.texImage2D(i.TEXTURE_2D,0,ye,Vt.width,Vt.height,0,re,Me,Vt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ie&&He&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,ye,De[0].width,De[0].height,Vt.depth);for(let Ft=0,Gt=De.length;Ft<Gt;Ft++)if(oe=De[Ft],S.format!==bi)if(re!==null)if(Ie){if(st)if(S.layerUpdates.size>0){let ue=df(oe.width,oe.height,S.format,S.type);for(let de of S.layerUpdates){let Ue=oe.data.subarray(de*ue/oe.data.BYTES_PER_ELEMENT,(de+1)*ue/oe.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,de,oe.width,oe.height,1,re,Ue)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,oe.width,oe.height,Vt.depth,re,oe.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ft,ye,oe.width,oe.height,Vt.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?st&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,oe.width,oe.height,Vt.depth,re,Me,oe.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ft,ye,oe.width,oe.height,Vt.depth,0,re,Me,oe.data)}else{Ie&&He&&e.texStorage2D(i.TEXTURE_2D,se,ye,De[0].width,De[0].height);for(let Ft=0,Gt=De.length;Ft<Gt;Ft++)oe=De[Ft],S.format!==bi?re!==null?Ie?st&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ft,0,0,oe.width,oe.height,re,oe.data):e.compressedTexImage2D(i.TEXTURE_2D,Ft,ye,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?st&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,oe.width,oe.height,re,Me,oe.data):e.texImage2D(i.TEXTURE_2D,Ft,ye,oe.width,oe.height,0,re,Me,oe.data)}else if(S.isDataArrayTexture)if(Ie){if(He&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,ye,Vt.width,Vt.height,Vt.depth),st)if(S.layerUpdates.size>0){let Ft=df(Vt.width,Vt.height,S.format,S.type);for(let Gt of S.layerUpdates){let ue=Vt.data.subarray(Gt*Ft/Vt.data.BYTES_PER_ELEMENT,(Gt+1)*Ft/Vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,Vt.width,Vt.height,1,re,Me,ue)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Vt.width,Vt.height,Vt.depth,re,Me,Vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,Vt.width,Vt.height,Vt.depth,0,re,Me,Vt.data);else if(S.isData3DTexture)Ie?(He&&e.texStorage3D(i.TEXTURE_3D,se,ye,Vt.width,Vt.height,Vt.depth),st&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Vt.width,Vt.height,Vt.depth,re,Me,Vt.data)):e.texImage3D(i.TEXTURE_3D,0,ye,Vt.width,Vt.height,Vt.depth,0,re,Me,Vt.data);else if(S.isFramebufferTexture){if(He)if(Ie)e.texStorage2D(i.TEXTURE_2D,se,ye,Vt.width,Vt.height);else{let Ft=Vt.width,Gt=Vt.height;for(let ue=0;ue<se;ue++)e.texImage2D(i.TEXTURE_2D,ue,ye,Ft,Gt,0,re,Me,null),Ft>>=1,Gt>>=1}}else if(De.length>0){if(Ie&&He){let Ft=vt(De[0]);e.texStorage2D(i.TEXTURE_2D,se,ye,Ft.width,Ft.height)}for(let Ft=0,Gt=De.length;Ft<Gt;Ft++)oe=De[Ft],Ie?st&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,re,Me,oe):e.texImage2D(i.TEXTURE_2D,Ft,ye,re,Me,oe);S.generateMipmaps=!1}else if(Ie){if(He){let Ft=vt(Vt);e.texStorage2D(i.TEXTURE_2D,se,ye,Ft.width,Ft.height)}st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,re,Me,Vt)}else e.texImage2D(i.TEXTURE_2D,0,ye,re,Me,Vt);g(S)&&m(bt),Wt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function $(T,S,Z){if(S.image.length!==6)return;let bt=Dt(T,S),St=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Z);let dt=n.get(St);if(St.version!==dt.__version||bt===!0){e.activeTexture(i.TEXTURE0+Z);let Wt=ze.getPrimaries(ze.workingColorSpace),$t=S.colorSpace===us?null:ze.getPrimaries(S.colorSpace),te=S.colorSpace===us||Wt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let jt=S.isCompressedTexture||S.image[0].isCompressedTexture,Vt=S.image[0]&&S.image[0].isDataTexture,re=[];for(let Gt=0;Gt<6;Gt++)!jt&&!Vt?re[Gt]=y(S.image[Gt],!0,s.maxCubemapSize):re[Gt]=Vt?S.image[Gt].image:S.image[Gt],re[Gt]=ut(S,re[Gt]);let Me=re[0],ye=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),De=M(S.internalFormat,ye,oe,S.colorSpace),Ie=S.isVideoTexture!==!0,He=dt.__version===void 0||bt===!0,st=St.dataReady,se=I(S,Me);At(i.TEXTURE_CUBE_MAP,S);let Ft;if(jt){Ie&&He&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,De,Me.width,Me.height);for(let Gt=0;Gt<6;Gt++){Ft=re[Gt].mipmaps;for(let ue=0;ue<Ft.length;ue++){let de=Ft[ue];S.format!==bi?ye!==null?Ie?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ue,0,0,de.width,de.height,ye,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ue,De,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ue,0,0,de.width,de.height,ye,oe,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ue,De,de.width,de.height,0,ye,oe,de.data)}}}else{if(Ft=S.mipmaps,Ie&&He){Ft.length>0&&se++;let Gt=vt(re[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,De,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(Vt){Ie?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,re[Gt].width,re[Gt].height,ye,oe,re[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,De,re[Gt].width,re[Gt].height,0,ye,oe,re[Gt].data);for(let ue=0;ue<Ft.length;ue++){let Ue=Ft[ue].image[Gt].image;Ie?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ue+1,0,0,Ue.width,Ue.height,ye,oe,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ue+1,De,Ue.width,Ue.height,0,ye,oe,Ue.data)}}else{Ie?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,ye,oe,re[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,De,ye,oe,re[Gt]);for(let ue=0;ue<Ft.length;ue++){let de=Ft[ue];Ie?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ue+1,0,0,ye,oe,de.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ue+1,De,ye,oe,de.image[Gt])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),dt.__version=St.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Ct(T,S,Z,bt,St,dt){let Wt=r.convert(Z.format,Z.colorSpace),$t=r.convert(Z.type),te=M(Z.internalFormat,Wt,$t,Z.colorSpace),jt=n.get(S),Vt=n.get(Z);if(Vt.__renderTarget=S,!jt.__hasExternalTextures){let re=Math.max(1,S.width>>dt),Me=Math.max(1,S.height>>dt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,dt,te,re,Me,S.depth,0,Wt,$t,null):e.texImage2D(St,dt,te,re,Me,0,Wt,$t,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,St,Vt.__webglTexture,0,xt(S)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,St,Vt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(T,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let bt=S.depthTexture,St=bt&&bt.isDepthTexture?bt.type:null,dt=x(S.stencilBuffer,St),Wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=xt(S);wt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,dt,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,T)}else{let bt=S.textures;for(let St=0;St<bt.length;St++){let dt=bt[St],Wt=r.convert(dt.format,dt.colorSpace),$t=r.convert(dt.type),te=M(dt.internalFormat,Wt,$t,dt.colorSpace),jt=xt(S);Z&&wt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,te,S.width,S.height):wt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,te,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function F(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let bt=n.get(S.depthTexture);bt.__renderTarget=S,(!bt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let St=bt.__webglTexture,dt=xt(S);if(S.depthTexture.format===_r)wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0);else if(S.depthTexture.format===Ar)wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function et(T){let S=n.get(T),Z=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let bt=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),bt){let St=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,bt.removeEventListener("dispose",St)};bt.addEventListener("dispose",St),S.__depthDisposeCallback=St}S.__boundDepthTexture=bt}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");F(S.__webglFramebuffer,T)}else if(Z){S.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[bt]),S.__webglDepthbuffer[bt]===void 0)S.__webglDepthbuffer[bt]=i.createRenderbuffer(),G(S.__webglDepthbuffer[bt],T,!1);else{let St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),G(S.__webglDepthbuffer,T,!1);else{let bt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(T,S,Z){let bt=n.get(T);S!==void 0&&Ct(bt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&et(T)}function Lt(T){let S=T.texture,Z=n.get(T),bt=n.get(S);T.addEventListener("dispose",P);let St=T.textures,dt=T.isWebGLCubeRenderTarget===!0,Wt=St.length>1;if(Wt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=S.version,o.memory.textures++),dt){Z.__webglFramebuffer=[];for(let $t=0;$t<6;$t++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[$t]=[];for(let te=0;te<S.mipmaps.length;te++)Z.__webglFramebuffer[$t][te]=i.createFramebuffer()}else Z.__webglFramebuffer[$t]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let $t=0;$t<S.mipmaps.length;$t++)Z.__webglFramebuffer[$t]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let $t=0,te=St.length;$t<te;$t++){let jt=n.get(St[$t]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&wt(T)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let $t=0;$t<St.length;$t++){let te=St[$t];Z.__webglColorRenderbuffer[$t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[$t]);let jt=r.convert(te.format,te.colorSpace),Vt=r.convert(te.type),re=M(te.internalFormat,jt,Vt,te.colorSpace,T.isXRRenderTarget===!0),Me=xt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,Z.__webglColorRenderbuffer[$t])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),G(Z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),At(i.TEXTURE_CUBE_MAP,S);for(let $t=0;$t<6;$t++)if(S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Ct(Z.__webglFramebuffer[$t][te],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,te);else Ct(Z.__webglFramebuffer[$t],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let $t=0,te=St.length;$t<te;$t++){let jt=St[$t],Vt=n.get(jt);e.bindTexture(i.TEXTURE_2D,Vt.__webglTexture),At(i.TEXTURE_2D,jt),Ct(Z.__webglFramebuffer,T,jt,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,0),g(jt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let $t=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($t=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($t,bt.__webglTexture),At($t,S),S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Ct(Z.__webglFramebuffer[te],T,S,i.COLOR_ATTACHMENT0,$t,te);else Ct(Z.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,$t,0);g(S)&&m($t),e.unbindTexture()}T.depthBuffer&&et(T)}function nt(T){let S=T.textures;for(let Z=0,bt=S.length;Z<bt;Z++){let St=S[Z];if(g(St)){let dt=b(T),Wt=n.get(St).__webglTexture;e.bindTexture(dt,Wt),m(dt),e.unbindTexture()}}}let yt=[],E=[];function Ut(T){if(T.samples>0){if(wt(T)===!1){let S=T.textures,Z=T.width,bt=T.height,St=i.COLOR_BUFFER_BIT,dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(T),$t=S.length>1;if($t)for(let te=0;te<S.length;te++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let te=0;te<S.length;te++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),$t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[te]);let jt=n.get(S[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,Z,bt,0,0,Z,bt,St,i.NEAREST),l===!0&&(yt.length=0,E.length=0,yt.push(i.COLOR_ATTACHMENT0+te),T.depthBuffer&&T.resolveDepthBuffer===!1&&(yt.push(dt),E.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$t)for(let te=0;te<S.length;te++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[te]);let jt=n.get(S[te]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xt(T){return Math.min(s.maxSamples,T.samples)}function wt(T){let S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Rt(T){let S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function ut(T,S){let Z=T.colorSpace,bt=T.format,St=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Z!==Ur&&Z!==us&&(ze.getTransfer(Z)===$e?(bt!==bi||St!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}function vt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=V,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=R,this.rebindTextures=_t,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=wt}function Iv(i,t){function e(n,s=us){let r,o=ze.getTransfer(s);if(n===Ji)return i.UNSIGNED_BYTE;if(n===Ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.BYTE;if(n===Lf)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===Ih)return i.INT;if(n===Os)return i.UNSIGNED_INT;if(n===Ii)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Nf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===bi)return i.RGBA;if(n===Bf)return i.LUMINANCE;if(n===Of)return i.LUMINANCE_ALPHA;if(n===_r)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===Lh)return i.RED;if(n===Uh)return i.RED_INTEGER;if(n===kf)return i.RG;if(n===Nh)return i.RG_INTEGER;if(n===Fh)return i.RGBA_INTEGER;if(n===Ma||n===ba||n===Sa||n===wa)if(o===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Lc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zf||n===Nc||n===Fc||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},rn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pv={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:Dv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends xs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,y=new Qc,g=e.getContextAttributes(),m=null,b=null,M=[],x=[],I=new Ht,C=null,P=new kn;P.viewport=new ln;let L=new kn;L.viewport=new ln;let w=[P,L],v=new jc,A=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=M[z];return $===void 0&&($=new uo,M[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=M[z];return $===void 0&&($=new uo,M[z]=$),$.getGripSpace()},this.getHand=function(z){let $=M[z];return $===void 0&&($=new uo,M[z]=$),$.getHandSpace()};function O(z){let $=x.indexOf(z.inputSource);if($===-1)return;let Ct=M[$];Ct!==void 0&&(Ct.update(z.inputSource,z.frame,c||o),Ct.dispatchEvent({type:z.type,data:z.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",N);for(let z=0;z<M.length;z++){let $=x[z];$!==null&&(x[z]=null,M[z].disconnect($))}A=null,V=null,y.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,b=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new un(d.framebufferWidth,d.framebufferHeight,{format:bi,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let $=null,Ct=null,G=null;g.depth&&(G=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=g.stencil?Ar:_r,Ct=g.stencil?Tr:Os);let F={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(F),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new un(u.textureWidth,u.textureHeight,{format:bi,type:Ji,depthTexture:new Na(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function N(z){for(let $=0;$<z.removed.length;$++){let Ct=z.removed[$],G=x.indexOf(Ct);G>=0&&(x[G]=null,M[G].disconnect(Ct))}for(let $=0;$<z.added.length;$++){let Ct=z.added[$],G=x.indexOf(Ct);if(G===-1){for(let et=0;et<M.length;et++)if(et>=x.length){x.push(Ct),G=et;break}else if(x[et]===null){x[et]=Ct,G=et;break}if(G===-1)break}let F=M[G];F&&F.connect(Ct)}}let k=new J,X=new J;function R(z,$,Ct){k.setFromMatrixPosition($.matrixWorld),X.setFromMatrixPosition(Ct.matrixWorld);let G=k.distanceTo(X),F=$.projectionMatrix.elements,et=Ct.projectionMatrix.elements,_t=F[14]/(F[10]-1),Lt=F[14]/(F[10]+1),nt=(F[9]+1)/F[5],yt=(F[9]-1)/F[5],E=(F[8]-1)/F[0],Ut=(et[8]+1)/et[0],xt=_t*E,wt=_t*Ut,Rt=G/(-E+Ut),ut=Rt*-E;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ut),z.translateZ(Rt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),F[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let vt=_t+Rt,T=Lt+Rt,S=xt-ut,Z=wt+(G-ut),bt=nt*Lt/T*vt,St=yt*Lt/T*vt;z.projectionMatrix.makePerspective(S,Z,bt,St,vt,T),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function j(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let $=z.near,Ct=z.far;y.texture!==null&&(y.depthNear>0&&($=y.depthNear),y.depthFar>0&&(Ct=y.depthFar)),v.near=L.near=P.near=$,v.far=L.far=P.far=Ct,(A!==v.near||V!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,V=v.far),P.layers.mask=z.layers.mask|2,L.layers.mask=z.layers.mask|4,v.layers.mask=P.layers.mask|L.layers.mask;let G=z.parent,F=v.cameras;j(v,G);for(let et=0;et<F.length;et++)j(F[et],G);F.length===2?R(v,P,L):v.projectionMatrix.copy(P.projectionMatrix),ot(z,v,G)};function ot(z,$,Ct){Ct===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(Ct.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=xo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let lt=null;function At(z,$){if(h=$.getViewerPose(c||o),p=$,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let G=!1;Ct.length!==v.cameras.length&&(v.cameras.length=0,G=!0);for(let et=0;et<Ct.length;et++){let _t=Ct[et],Lt=null;if(d!==null)Lt=d.getViewport(_t);else{let yt=f.getViewSubImage(u,_t);Lt=yt.viewport,et===0&&(t.setRenderTargetTextures(b,yt.colorTexture,u.ignoreDepthValues?void 0:yt.depthStencilTexture),t.setRenderTarget(b))}let nt=w[et];nt===void 0&&(nt=new kn,nt.layers.enable(et),nt.viewport=new ln,w[et]=nt),nt.matrix.fromArray(_t.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(_t.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),et===0&&(v.matrix.copy(nt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),G===!0&&v.cameras.push(nt)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")){let et=f.getDepthInformation(Ct[0]);et&&et.isValid&&et.texture&&y.init(t,et,s.renderState)}}for(let Ct=0;Ct<M.length;Ct++){let G=x[Ct],F=M[Ct];G!==null&&F!==void 0&&F.update(G,$,c||o)}lt&&lt(z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let Dt=new Yf;Dt.setAnimationLoop(At),this.setAnimationLoop=function(z){lt=z},this.dispose=function(){}}},Ls=new Ui,Uv=new Oe;function Nv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,qf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,x=b.envMapRotation;M&&(g.envMap.value=M,Ls.copy(x),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),g.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(Ls)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(p(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));let I=M.program;n.updateUBOMapping(b,I);let C=t.render.frame;r[b.id]!==C&&(u(b),r[b.id]=C)}function h(b){let M=f();b.__bindingPointIndex=M;let x=i.createBuffer(),I=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],x=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,P=x.length;C<P;C++){let L=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,v=L.length;w<v;w++){let A=L[w];if(d(A,C,w,I)===!0){let V=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],U=0;for(let N=0;N<O.length;N++){let k=O[N],X=y(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,V+U,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,x,I){let C=b.value,P=M+"_"+x;if(I[P]===void 0)return typeof C=="number"||typeof C=="boolean"?I[P]=C:I[P]=C.clone(),!0;{let L=I[P];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[P]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function p(b){let M=b.uniforms,x=0,I=16;for(let P=0,L=M.length;P<L;P++){let w=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,A=w.length;v<A;v++){let V=w[v],O=Array.isArray(V.value)?V.value:[V.value];for(let U=0,N=O.length;U<N;U++){let k=O[U],X=y(k),R=x%I,j=R%X.boundary,ot=R+j;x+=j,ot!==0&&I-ot<X.storage&&(x+=I-ot),V.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=X.storage}}}let C=x%I;return C>0&&(x+=I-C),b.__size=x,b.__cache={},this}function y(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Fa=class{constructor(t={}){let{canvas:e=Hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=li,this.toneMappingExposure=1;let x=this,I=!1,C=0,P=0,L=null,w=-1,v=null,A=new ln,V=new ln,O=null,U=new ve(0),N=0,k=e.width,X=e.height,R=1,j=null,ot=null,lt=new ln(0,0,k,X),At=new ln(0,0,k,X),Dt=!1,z=new ks,$=!1,Ct=!1,G=new Oe,F=new Oe,et=new J,_t=new ln,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function yt(){return L===null?R:1}let E=n;function Ut(D,mt){return e.getContext(D,mt)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",de,!1),E===null){let mt="webgl2";if(E=Ut(mt,D),E===null)throw Ut(mt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let xt,wt,Rt,ut,vt,T,S,Z,bt,St,dt,Wt,$t,te,jt,Vt,re,Me,ye,oe,De,Ie,He,st;function se(){xt=new jg(E),xt.init(),Ie=new Iv(E,xt),wt=new qg(E,xt,t,Ie),Rt=new Av(E,xt),wt.reverseDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),ut=new ex(E),vt=new pv,T=new Cv(E,xt,Rt,vt,wt,Ie,ut),S=new $g(x),Z=new Kg(x),bt=new l0(E),He=new Wg(E,bt),St=new Qg(E,bt,ut,He),dt=new ix(E,St,bt,ut),ye=new nx(E,wt,T),Vt=new Yg(vt),Wt=new dv(x,S,Z,xt,wt,He,Vt),$t=new Nv(x,vt),te=new gv,jt=new bv(xt),Me=new Gg(x,S,Z,Rt,dt,d,l),re=new Ev(x,dt,wt),st=new Fv(E,ut,wt,Rt),oe=new Xg(E,xt,ut),De=new tx(E,xt,ut),ut.programs=Wt.programs,x.capabilities=wt,x.extensions=xt,x.properties=vt,x.renderLists=te,x.shadowMap=re,x.state=Rt,x.info=ut}se();let Ft=new th(x,E);this.xr=Ft,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let D=xt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=xt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(D){D!==void 0&&(R=D,this.setSize(k,X,!1))},this.getSize=function(D){return D.set(k,X)},this.setSize=function(D,mt,Pt=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,X=mt,e.width=Math.floor(D*R),e.height=Math.floor(mt*R),Pt===!0&&(e.style.width=D+"px",e.style.height=mt+"px"),this.setViewport(0,0,D,mt)},this.getDrawingBufferSize=function(D){return D.set(k*R,X*R).floor()},this.setDrawingBufferSize=function(D,mt,Pt){k=D,X=mt,R=Pt,e.width=Math.floor(D*Pt),e.height=Math.floor(mt*Pt),this.setViewport(0,0,D,mt)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(lt)},this.setViewport=function(D,mt,Pt,Et){D.isVector4?lt.set(D.x,D.y,D.z,D.w):lt.set(D,mt,Pt,Et),Rt.viewport(A.copy(lt).multiplyScalar(R).round())},this.getScissor=function(D){return D.copy(At)},this.setScissor=function(D,mt,Pt,Et){D.isVector4?At.set(D.x,D.y,D.z,D.w):At.set(D,mt,Pt,Et),Rt.scissor(V.copy(At).multiplyScalar(R).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(D){Rt.setScissorTest(Dt=D)},this.setOpaqueSort=function(D){j=D},this.setTransparentSort=function(D){ot=D},this.getClearColor=function(D){return D.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(D=!0,mt=!0,Pt=!0){let Et=0;if(D){let ft=!1;if(L!==null){let Kt=L.texture.format;ft=Kt===Fh||Kt===Nh||Kt===Uh}if(ft){let Kt=L.texture.type,ae=Kt===Ji||Kt===Os||Kt===go||Kt===Tr||Kt===Ph||Kt===Dh,fe=Me.getClearColor(),be=Me.getClearAlpha(),Pe=fe.r,Re=fe.g,_e=fe.b;ae?(p[0]=Pe,p[1]=Re,p[2]=_e,p[3]=be,E.clearBufferuiv(E.COLOR,0,p)):(y[0]=Pe,y[1]=Re,y[2]=_e,y[3]=be,E.clearBufferiv(E.COLOR,0,y))}else Et|=E.COLOR_BUFFER_BIT}mt&&(Et|=E.DEPTH_BUFFER_BIT),Pt&&(Et|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(Et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",de,!1),te.dispose(),jt.dispose(),vt.dispose(),S.dispose(),Z.dispose(),dt.dispose(),He.dispose(),st.dispose(),Wt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Jr),Ft.removeEventListener("sessionend",Kr),ki.stop()};function Gt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let D=ut.autoReset,mt=re.enabled,Pt=re.autoUpdate,Et=re.needsUpdate,ft=re.type;se(),ut.autoReset=D,re.enabled=mt,re.autoUpdate=Pt,re.needsUpdate=Et,re.type=ft}function de(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ue(D){let mt=D.target;mt.removeEventListener("dispose",Ue),We(mt)}function We(D){_n(D),vt.remove(D)}function _n(D){let mt=vt.get(D).programs;mt!==void 0&&(mt.forEach(function(Pt){Wt.releaseProgram(Pt)}),D.isShaderMaterial&&Wt.releaseShaderCache(D))}this.renderBufferDirect=function(D,mt,Pt,Et,ft,Kt){mt===null&&(mt=Lt);let ae=ft.isMesh&&ft.matrixWorld.determinant()<0,fe=Vo(D,mt,Pt,Et,ft);Rt.setMaterial(Et,ae);let be=Pt.index,Pe=1;if(Et.wireframe===!0){if(be=St.getWireframeAttribute(Pt),be===void 0)return;Pe=2}let Re=Pt.drawRange,_e=Pt.attributes.position,Ve=Re.start*Pe,Ke=(Re.start+Re.count)*Pe;Kt!==null&&(Ve=Math.max(Ve,Kt.start*Pe),Ke=Math.min(Ke,(Kt.start+Kt.count)*Pe)),be!==null?(Ve=Math.max(Ve,0),Ke=Math.min(Ke,be.count)):_e!=null&&(Ve=Math.max(Ve,0),Ke=Math.min(Ke,_e.count));let en=Ke-Ve;if(en<0||en===1/0)return;He.setup(ft,Et,fe,Pt,be);let Pn,Xe=oe;if(be!==null&&(Pn=bt.get(be),Xe=De,Xe.setIndex(Pn)),ft.isMesh)Et.wireframe===!0?(Rt.setLineWidth(Et.wireframeLinewidth*yt()),Xe.setMode(E.LINES)):Xe.setMode(E.TRIANGLES);else if(ft.isLine){let Ae=Et.linewidth;Ae===void 0&&(Ae=1),Rt.setLineWidth(Ae*yt()),ft.isLineSegments?Xe.setMode(E.LINES):ft.isLineLoop?Xe.setMode(E.LINE_LOOP):Xe.setMode(E.LINE_STRIP)}else ft.isPoints?Xe.setMode(E.POINTS):ft.isSprite&&Xe.setMode(E.TRIANGLES);if(ft.isBatchedMesh)if(ft._multiDrawInstances!==null)Xe.renderMultiDrawInstances(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount,ft._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let Ae=ft._multiDrawStarts,gi=ft._multiDrawCounts,qe=ft._multiDrawCount,Tn=be?bt.get(be).bytesPerElement:1,is=vt.get(Et).currentProgram.getUniforms();for(let Dn=0;Dn<qe;Dn++)is.setValue(E,"_gl_DrawID",Dn),Xe.render(Ae[Dn]/Tn,gi[Dn])}else if(ft.isInstancedMesh)Xe.renderInstances(Ve,en,ft.count);else if(Pt.isInstancedBufferGeometry){let Ae=Pt._maxInstanceCount!==void 0?Pt._maxInstanceCount:1/0,gi=Math.min(Pt.instanceCount,Ae);Xe.renderInstances(Ve,en,gi)}else Xe.render(Ve,en)};function Ye(D,mt,Pt){D.transparent===!0&&D.side===tn&&D.forceSinglePass===!1?(D.side=Hn,D.needsUpdate=!0,si(D,mt,Pt),D.side=ps,D.needsUpdate=!0,si(D,mt,Pt),D.side=tn):si(D,mt,Pt)}this.compile=function(D,mt,Pt=null){Pt===null&&(Pt=D),m=jt.get(Pt),m.init(mt),M.push(m),Pt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(mt.layers)&&(m.pushLight(ft),ft.castShadow&&m.pushShadow(ft))}),D!==Pt&&D.traverseVisible(function(ft){ft.isLight&&ft.layers.test(mt.layers)&&(m.pushLight(ft),ft.castShadow&&m.pushShadow(ft))}),m.setupLights();let Et=new Set;return D.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let Kt=ft.material;if(Kt)if(Array.isArray(Kt))for(let ae=0;ae<Kt.length;ae++){let fe=Kt[ae];Ye(fe,Pt,ft),Et.add(fe)}else Ye(Kt,Pt,ft),Et.add(Kt)}),M.pop(),m=null,Et},this.compileAsync=function(D,mt,Pt=null){let Et=this.compile(D,mt,Pt);return new Promise(ft=>{function Kt(){if(Et.forEach(function(ae){vt.get(ae).currentProgram.isReady()&&Et.delete(ae)}),Et.size===0){ft(D);return}setTimeout(Kt,10)}xt.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let Yn=null;function ii(D){Yn&&Yn(D)}function Jr(){ki.stop()}function Kr(){ki.start()}let ki=new Yf;ki.setAnimationLoop(ii),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(D){Yn=D,Ft.setAnimationLoop(D),D===null?ki.stop():ki.start()},Ft.addEventListener("sessionstart",Jr),Ft.addEventListener("sessionend",Kr),this.render=function(D,mt){if(mt!==void 0&&mt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),mt.parent===null&&mt.matrixWorldAutoUpdate===!0&&mt.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(mt),mt=Ft.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,mt,L),m=jt.get(D,M.length),m.init(mt),M.push(m),F.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),z.setFromProjectionMatrix(F),Ct=this.localClippingEnabled,$=Vt.init(this.clippingPlanes,Ct),g=te.get(D,b.length),g.init(),b.push(g),Ft.enabled===!0&&Ft.isPresenting===!0){let Kt=x.xr.getDepthSensingMesh();Kt!==null&&Js(Kt,mt,-1/0,x.sortObjects)}Js(D,mt,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(j,ot),nt=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,nt&&Me.addToRenderList(g,D),this.info.render.frame++,$===!0&&Vt.beginShadows();let Pt=m.state.shadowsArray;re.render(Pt,D,mt),$===!0&&Vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Et=g.opaque,ft=g.transmissive;if(m.setupLights(),mt.isArrayCamera){let Kt=mt.cameras;if(ft.length>0)for(let ae=0,fe=Kt.length;ae<fe;ae++){let be=Kt[ae];zo(Et,ft,D,be)}nt&&Me.render(D);for(let ae=0,fe=Kt.length;ae<fe;ae++){let be=Kt[ae];ko(g,D,be,be.viewport)}}else ft.length>0&&zo(Et,ft,D,mt),nt&&Me.render(D),ko(g,D,mt);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),D.isScene===!0&&D.onAfterRender(x,D,mt),He.resetDefaultState(),w=-1,v=null,M.pop(),M.length>0?(m=M[M.length-1],$===!0&&Vt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Js(D,mt,Pt,Et){if(D.visible===!1)return;if(D.layers.test(mt.layers)){if(D.isGroup)Pt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(mt);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||z.intersectsSprite(D)){Et&&_t.setFromMatrixPosition(D.matrixWorld).applyMatrix4(F);let ae=dt.update(D),fe=D.material;fe.visible&&g.push(D,ae,fe,Pt,_t.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||z.intersectsObject(D))){let ae=dt.update(D),fe=D.material;if(Et&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),_t.copy(D.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),_t.copy(ae.boundingSphere.center)),_t.applyMatrix4(D.matrixWorld).applyMatrix4(F)),Array.isArray(fe)){let be=ae.groups;for(let Pe=0,Re=be.length;Pe<Re;Pe++){let _e=be[Pe],Ve=fe[_e.materialIndex];Ve&&Ve.visible&&g.push(D,ae,Ve,Pt,_t.z,_e)}}else fe.visible&&g.push(D,ae,fe,Pt,_t.z,null)}}let Kt=D.children;for(let ae=0,fe=Kt.length;ae<fe;ae++)Js(Kt[ae],mt,Pt,Et)}function ko(D,mt,Pt,Et){let ft=D.opaque,Kt=D.transmissive,ae=D.transparent;m.setupLightsView(Pt),$===!0&&Vt.setGlobalState(x.clippingPlanes,Pt),Et&&Rt.viewport(A.copy(Et)),ft.length>0&&In(ft,mt,Pt),Kt.length>0&&In(Kt,mt,Pt),ae.length>0&&In(ae,mt,Pt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function zo(D,mt,Pt,Et){if((Pt.isScene===!0?Pt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Et.id]===void 0&&(m.state.transmissionRenderTarget[Et.id]=new un(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Nn:Ji,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));let Kt=m.state.transmissionRenderTarget[Et.id],ae=Et.viewport||A;Kt.setSize(ae.z,ae.w);let fe=x.getRenderTarget();x.setRenderTarget(Kt),x.getClearColor(U),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),nt&&Me.render(Pt);let be=x.toneMapping;x.toneMapping=li;let Pe=Et.viewport;if(Et.viewport!==void 0&&(Et.viewport=void 0),m.setupLightsView(Et),$===!0&&Vt.setGlobalState(x.clippingPlanes,Et),In(D,Pt,Et),T.updateMultisampleRenderTarget(Kt),T.updateRenderTargetMipmap(Kt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let _e=0,Ve=mt.length;_e<Ve;_e++){let Ke=mt[_e],en=Ke.object,Pn=Ke.geometry,Xe=Ke.material,Ae=Ke.group;if(Xe.side===tn&&en.layers.test(Et.layers)){let gi=Xe.side;Xe.side=Hn,Xe.needsUpdate=!0,ws(en,Pt,Et,Pn,Xe,Ae),Xe.side=gi,Xe.needsUpdate=!0,Re=!0}}Re===!0&&(T.updateMultisampleRenderTarget(Kt),T.updateRenderTargetMipmap(Kt))}x.setRenderTarget(fe),x.setClearColor(U,N),Pe!==void 0&&(Et.viewport=Pe),x.toneMapping=be}function In(D,mt,Pt){let Et=mt.isScene===!0?mt.overrideMaterial:null;for(let ft=0,Kt=D.length;ft<Kt;ft++){let ae=D[ft],fe=ae.object,be=ae.geometry,Pe=Et===null?ae.material:Et,Re=ae.group;fe.layers.test(Pt.layers)&&ws(fe,mt,Pt,be,Pe,Re)}}function ws(D,mt,Pt,Et,ft,Kt){D.onBeforeRender(x,mt,Pt,Et,ft,Kt),D.modelViewMatrix.multiplyMatrices(Pt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ft.onBeforeRender(x,mt,Pt,Et,D,Kt),ft.transparent===!0&&ft.side===tn&&ft.forceSinglePass===!1?(ft.side=Hn,ft.needsUpdate=!0,x.renderBufferDirect(Pt,mt,Et,ft,D,Kt),ft.side=ps,ft.needsUpdate=!0,x.renderBufferDirect(Pt,mt,Et,ft,D,Kt),ft.side=tn):x.renderBufferDirect(Pt,mt,Et,ft,D,Kt),D.onAfterRender(x,mt,Pt,Et,ft,Kt)}function si(D,mt,Pt){mt.isScene!==!0&&(mt=Lt);let Et=vt.get(D),ft=m.state.lights,Kt=m.state.shadowsArray,ae=ft.state.version,fe=Wt.getParameters(D,ft.state,Kt,mt,Pt),be=Wt.getProgramCacheKey(fe),Pe=Et.programs;Et.environment=D.isMeshStandardMaterial?mt.environment:null,Et.fog=mt.fog,Et.envMap=(D.isMeshStandardMaterial?Z:S).get(D.envMap||Et.environment),Et.envMapRotation=Et.environment!==null&&D.envMap===null?mt.environmentRotation:D.envMapRotation,Pe===void 0&&(D.addEventListener("dispose",Ue),Pe=new Map,Et.programs=Pe);let Re=Pe.get(be);if(Re!==void 0){if(Et.currentProgram===Re&&Et.lightsStateVersion===ae)return Ks(D,fe),Re}else fe.uniforms=Wt.getUniforms(D),D.onBeforeCompile(fe,x),Re=Wt.acquireProgram(fe,be),Pe.set(be,Re),Et.uniforms=fe.uniforms;let _e=Et.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(_e.clippingPlanes=Vt.uniform),Ks(D,fe),Et.needsLights=Go(D),Et.lightsStateVersion=ae,Et.needsLights&&(_e.ambientLightColor.value=ft.state.ambient,_e.lightProbe.value=ft.state.probe,_e.directionalLights.value=ft.state.directional,_e.directionalLightShadows.value=ft.state.directionalShadow,_e.spotLights.value=ft.state.spot,_e.spotLightShadows.value=ft.state.spotShadow,_e.rectAreaLights.value=ft.state.rectArea,_e.ltc_1.value=ft.state.rectAreaLTC1,_e.ltc_2.value=ft.state.rectAreaLTC2,_e.pointLights.value=ft.state.point,_e.pointLightShadows.value=ft.state.pointShadow,_e.hemisphereLights.value=ft.state.hemi,_e.directionalShadowMap.value=ft.state.directionalShadowMap,_e.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,_e.spotShadowMap.value=ft.state.spotShadowMap,_e.spotLightMatrix.value=ft.state.spotLightMatrix,_e.spotLightMap.value=ft.state.spotLightMap,_e.pointShadowMap.value=ft.state.pointShadowMap,_e.pointShadowMatrix.value=ft.state.pointShadowMatrix),Et.currentProgram=Re,Et.uniformsList=null,Re}function Ho(D){if(D.uniformsList===null){let mt=D.currentProgram.getUniforms();D.uniformsList=br.seqWithValue(mt.seq,D.uniforms)}return D.uniformsList}function Ks(D,mt){let Pt=vt.get(D);Pt.outputColorSpace=mt.outputColorSpace,Pt.batching=mt.batching,Pt.batchingColor=mt.batchingColor,Pt.instancing=mt.instancing,Pt.instancingColor=mt.instancingColor,Pt.instancingMorph=mt.instancingMorph,Pt.skinning=mt.skinning,Pt.morphTargets=mt.morphTargets,Pt.morphNormals=mt.morphNormals,Pt.morphColors=mt.morphColors,Pt.morphTargetsCount=mt.morphTargetsCount,Pt.numClippingPlanes=mt.numClippingPlanes,Pt.numIntersection=mt.numClipIntersection,Pt.vertexAlphas=mt.vertexAlphas,Pt.vertexTangents=mt.vertexTangents,Pt.toneMapping=mt.toneMapping}function Vo(D,mt,Pt,Et,ft){mt.isScene!==!0&&(mt=Lt),T.resetTextureUnits();let Kt=mt.fog,ae=Et.isMeshStandardMaterial?mt.environment:null,fe=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ur,be=(Et.isMeshStandardMaterial?Z:S).get(Et.envMap||ae),Pe=Et.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,Re=!!Pt.attributes.tangent&&(!!Et.normalMap||Et.anisotropy>0),_e=!!Pt.morphAttributes.position,Ve=!!Pt.morphAttributes.normal,Ke=!!Pt.morphAttributes.color,en=li;Et.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(en=x.toneMapping);let Pn=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,Xe=Pn!==void 0?Pn.length:0,Ae=vt.get(Et),gi=m.state.lights;if($===!0&&(Ct===!0||D!==v)){let _=D===v&&Et.id===w;Vt.setState(Et,D,_)}let qe=!1;Et.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==gi.state.version||Ae.outputColorSpace!==fe||ft.isBatchedMesh&&Ae.batching===!1||!ft.isBatchedMesh&&Ae.batching===!0||ft.isBatchedMesh&&Ae.batchingColor===!0&&ft.colorTexture===null||ft.isBatchedMesh&&Ae.batchingColor===!1&&ft.colorTexture!==null||ft.isInstancedMesh&&Ae.instancing===!1||!ft.isInstancedMesh&&Ae.instancing===!0||ft.isSkinnedMesh&&Ae.skinning===!1||!ft.isSkinnedMesh&&Ae.skinning===!0||ft.isInstancedMesh&&Ae.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Ae.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Ae.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Ae.instancingMorph===!1&&ft.morphTexture!==null||Ae.envMap!==be||Et.fog===!0&&Ae.fog!==Kt||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Vt.numPlanes||Ae.numIntersection!==Vt.numIntersection)||Ae.vertexAlphas!==Pe||Ae.vertexTangents!==Re||Ae.morphTargets!==_e||Ae.morphNormals!==Ve||Ae.morphColors!==Ke||Ae.toneMapping!==en||Ae.morphTargetsCount!==Xe)&&(qe=!0):(qe=!0,Ae.__version=Et.version);let Tn=Ae.currentProgram;qe===!0&&(Tn=si(Et,mt,ft));let is=!1,Dn=!1,zi=!1,Qe=Tn.getUniforms(),$n=Ae.uniforms;if(Rt.useProgram(Tn.program)&&(is=!0,Dn=!0,zi=!0),Et.id!==w&&(w=Et.id,Dn=!0),is||v!==D){Rt.buffers.depth.getReversed()?(G.copy(D.projectionMatrix),Gp(G),Wp(G),Qe.setValue(E,"projectionMatrix",G)):Qe.setValue(E,"projectionMatrix",D.projectionMatrix),Qe.setValue(E,"viewMatrix",D.matrixWorldInverse);let B=Qe.map.cameraPosition;B!==void 0&&B.setValue(E,et.setFromMatrixPosition(D.matrixWorld)),wt.logarithmicDepthBuffer&&Qe.setValue(E,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Et.isMeshPhongMaterial||Et.isMeshToonMaterial||Et.isMeshLambertMaterial||Et.isMeshBasicMaterial||Et.isMeshStandardMaterial||Et.isShaderMaterial)&&Qe.setValue(E,"isOrthographic",D.isOrthographicCamera===!0),v!==D&&(v=D,Dn=!0,zi=!0)}if(ft.isSkinnedMesh){Qe.setOptional(E,ft,"bindMatrix"),Qe.setOptional(E,ft,"bindMatrixInverse");let _=ft.skeleton;_&&(_.boneTexture===null&&_.computeBoneTexture(),Qe.setValue(E,"boneTexture",_.boneTexture,T))}ft.isBatchedMesh&&(Qe.setOptional(E,ft,"batchingTexture"),Qe.setValue(E,"batchingTexture",ft._matricesTexture,T),Qe.setOptional(E,ft,"batchingIdTexture"),Qe.setValue(E,"batchingIdTexture",ft._indirectTexture,T),Qe.setOptional(E,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Qe.setValue(E,"batchingColorTexture",ft._colorsTexture,T));let Ts=Pt.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&ye.update(ft,Pt,Tn),(Dn||Ae.receiveShadow!==ft.receiveShadow)&&(Ae.receiveShadow=ft.receiveShadow,Qe.setValue(E,"receiveShadow",ft.receiveShadow)),Et.isMeshGouraudMaterial&&Et.envMap!==null&&($n.envMap.value=be,$n.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),Et.isMeshStandardMaterial&&Et.envMap===null&&mt.environment!==null&&($n.envMapIntensity.value=mt.environmentIntensity),Dn&&(Qe.setValue(E,"toneMappingExposure",x.toneMappingExposure),Ae.needsLights&&Es($n,zi),Kt&&Et.fog===!0&&$t.refreshFogUniforms($n,Kt),$t.refreshMaterialUniforms($n,Et,R,X,m.state.transmissionRenderTarget[D.id]),br.upload(E,Ho(Ae),$n,T)),Et.isShaderMaterial&&Et.uniformsNeedUpdate===!0&&(br.upload(E,Ho(Ae),$n,T),Et.uniformsNeedUpdate=!1),Et.isSpriteMaterial&&Qe.setValue(E,"center",ft.center),Qe.setValue(E,"modelViewMatrix",ft.modelViewMatrix),Qe.setValue(E,"normalMatrix",ft.normalMatrix),Qe.setValue(E,"modelMatrix",ft.matrixWorld),Et.isShaderMaterial||Et.isRawShaderMaterial){let _=Et.uniformsGroups;for(let B=0,W=_.length;B<W;B++){let q=_[B];st.update(q,Tn),st.bind(q,Tn)}}return Tn}function Es(D,mt){D.ambientLightColor.needsUpdate=mt,D.lightProbe.needsUpdate=mt,D.directionalLights.needsUpdate=mt,D.directionalLightShadows.needsUpdate=mt,D.pointLights.needsUpdate=mt,D.pointLightShadows.needsUpdate=mt,D.spotLights.needsUpdate=mt,D.spotLightShadows.needsUpdate=mt,D.rectAreaLights.needsUpdate=mt,D.hemisphereLights.needsUpdate=mt}function Go(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(D,mt,Pt){vt.get(D.texture).__webglTexture=mt,vt.get(D.depthTexture).__webglTexture=Pt;let Et=vt.get(D);Et.__hasExternalTextures=!0,Et.__autoAllocateDepthBuffer=Pt===void 0,Et.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,mt){let Pt=vt.get(D);Pt.__webglFramebuffer=mt,Pt.__useDefaultFramebuffer=mt===void 0},this.setRenderTarget=function(D,mt=0,Pt=0){L=D,C=mt,P=Pt;let Et=!0,ft=null,Kt=!1,ae=!1;if(D){let be=vt.get(D);if(be.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(E.FRAMEBUFFER,null),Et=!1;else if(be.__webglFramebuffer===void 0)T.setupRenderTarget(D);else if(be.__hasExternalTextures)T.rebindTextures(D,vt.get(D.texture).__webglTexture,vt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let _e=D.depthTexture;if(be.__boundDepthTexture!==_e){if(_e!==null&&vt.has(_e)&&(D.width!==_e.image.width||D.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(D)}}let Pe=D.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ae=!0);let Re=vt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Re[mt])?ft=Re[mt][Pt]:ft=Re[mt],Kt=!0):D.samples>0&&T.useMultisampledRTT(D)===!1?ft=vt.get(D).__webglMultisampledFramebuffer:Array.isArray(Re)?ft=Re[Pt]:ft=Re,A.copy(D.viewport),V.copy(D.scissor),O=D.scissorTest}else A.copy(lt).multiplyScalar(R).floor(),V.copy(At).multiplyScalar(R).floor(),O=Dt;if(Rt.bindFramebuffer(E.FRAMEBUFFER,ft)&&Et&&Rt.drawBuffers(D,ft),Rt.viewport(A),Rt.scissor(V),Rt.setScissorTest(O),Kt){let be=vt.get(D.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+mt,be.__webglTexture,Pt)}else if(ae){let be=vt.get(D.texture),Pe=mt||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,be.__webglTexture,Pt||0,Pe)}w=-1},this.readRenderTargetPixels=function(D,mt,Pt,Et,ft,Kt,ae){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=vt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ae!==void 0&&(fe=fe[ae]),fe){Rt.bindFramebuffer(E.FRAMEBUFFER,fe);try{let be=D.texture,Pe=be.format,Re=be.type;if(!wt.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}mt>=0&&mt<=D.width-Et&&Pt>=0&&Pt<=D.height-ft&&E.readPixels(mt,Pt,Et,ft,Ie.convert(Pe),Ie.convert(Re),Kt)}finally{let be=L!==null?vt.get(L).__webglFramebuffer:null;Rt.bindFramebuffer(E.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(D,mt,Pt,Et,ft,Kt,ae){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=vt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ae!==void 0&&(fe=fe[ae]),fe){let be=D.texture,Pe=be.format,Re=be.type;if(!wt.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(mt>=0&&mt<=D.width-Et&&Pt>=0&&Pt<=D.height-ft){Rt.bindFramebuffer(E.FRAMEBUFFER,fe);let _e=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,_e),E.bufferData(E.PIXEL_PACK_BUFFER,Kt.byteLength,E.STREAM_READ),E.readPixels(mt,Pt,Et,ft,Ie.convert(Pe),Ie.convert(Re),0);let Ve=L!==null?vt.get(L).__webglFramebuffer:null;Rt.bindFramebuffer(E.FRAMEBUFFER,Ve);let Ke=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Vp(E,Ke,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,_e),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Kt),E.deleteBuffer(_e),E.deleteSync(Ke),Kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,mt=null,Pt=0){D.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),mt=arguments[0]||null,D=arguments[1]);let Et=Math.pow(2,-Pt),ft=Math.floor(D.image.width*Et),Kt=Math.floor(D.image.height*Et),ae=mt!==null?mt.x:0,fe=mt!==null?mt.y:0;T.setTexture2D(D,0),E.copyTexSubImage2D(E.TEXTURE_2D,Pt,0,0,ae,fe,ft,Kt),Rt.unbindTexture()},this.copyTextureToTexture=function(D,mt,Pt=null,Et=null,ft=0){D.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),Et=arguments[0]||null,D=arguments[1],mt=arguments[2],ft=arguments[3]||0,Pt=null);let Kt,ae,fe,be,Pe,Re,_e,Ve,Ke,en=D.isCompressedTexture?D.mipmaps[ft]:D.image;Pt!==null?(Kt=Pt.max.x-Pt.min.x,ae=Pt.max.y-Pt.min.y,fe=Pt.isBox3?Pt.max.z-Pt.min.z:1,be=Pt.min.x,Pe=Pt.min.y,Re=Pt.isBox3?Pt.min.z:0):(Kt=en.width,ae=en.height,fe=en.depth||1,be=0,Pe=0,Re=0),Et!==null?(_e=Et.x,Ve=Et.y,Ke=Et.z):(_e=0,Ve=0,Ke=0);let Pn=Ie.convert(mt.format),Xe=Ie.convert(mt.type),Ae;mt.isData3DTexture?(T.setTexture3D(mt,0),Ae=E.TEXTURE_3D):mt.isDataArrayTexture||mt.isCompressedArrayTexture?(T.setTexture2DArray(mt,0),Ae=E.TEXTURE_2D_ARRAY):(T.setTexture2D(mt,0),Ae=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,mt.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mt.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,mt.unpackAlignment);let gi=E.getParameter(E.UNPACK_ROW_LENGTH),qe=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Tn=E.getParameter(E.UNPACK_SKIP_PIXELS),is=E.getParameter(E.UNPACK_SKIP_ROWS),Dn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,en.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,en.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,be),E.pixelStorei(E.UNPACK_SKIP_ROWS,Pe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Re);let zi=D.isDataArrayTexture||D.isData3DTexture,Qe=mt.isDataArrayTexture||mt.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let $n=vt.get(D),Ts=vt.get(mt),_=vt.get($n.__renderTarget),B=vt.get(Ts.__renderTarget);Rt.bindFramebuffer(E.READ_FRAMEBUFFER,_.__webglFramebuffer),Rt.bindFramebuffer(E.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let W=0;W<fe;W++)zi&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,vt.get(D).__webglTexture,ft,Re+W),D.isDepthTexture?(Qe&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,vt.get(mt).__webglTexture,ft,Ke+W),E.blitFramebuffer(be,Pe,Kt,ae,_e,Ve,Kt,ae,E.DEPTH_BUFFER_BIT,E.NEAREST)):Qe?E.copyTexSubImage3D(Ae,ft,_e,Ve,Ke+W,be,Pe,Kt,ae):E.copyTexSubImage2D(Ae,ft,_e,Ve,Ke+W,be,Pe,Kt,ae);Rt.bindFramebuffer(E.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Qe?D.isDataTexture||D.isData3DTexture?E.texSubImage3D(Ae,ft,_e,Ve,Ke,Kt,ae,fe,Pn,Xe,en.data):mt.isCompressedArrayTexture?E.compressedTexSubImage3D(Ae,ft,_e,Ve,Ke,Kt,ae,fe,Pn,en.data):E.texSubImage3D(Ae,ft,_e,Ve,Ke,Kt,ae,fe,Pn,Xe,en):D.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ft,_e,Ve,Kt,ae,Pn,Xe,en.data):D.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ft,_e,Ve,en.width,en.height,Pn,en.data):E.texSubImage2D(E.TEXTURE_2D,ft,_e,Ve,Kt,ae,Pn,Xe,en);E.pixelStorei(E.UNPACK_ROW_LENGTH,gi),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,qe),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Tn),E.pixelStorei(E.UNPACK_SKIP_ROWS,is),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Dn),ft===0&&mt.generateMipmaps&&E.generateMipmap(Ae),Rt.unbindTexture()},this.copyTextureToTexture3D=function(D,mt,Pt=null,Et=null,ft=0){return D.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Pt=arguments[0]||null,Et=arguments[1]||null,D=arguments[2],mt=arguments[3],ft=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,mt,Pt,Et,ft)},this.initRenderTarget=function(D){vt.get(D).__webglFramebuffer===void 0&&T.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?T.setTextureCube(D,0):D.isData3DTexture?T.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?T.setTexture2DArray(D,0):T.setTexture2D(D,0),Rt.unbindTexture()},this.resetState=function(){C=0,P=0,L=null,Rt.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}},Ir=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ba=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new J,Mo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bo=class extends vs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fr,no=new J,dr=new J,pr=new J,mr=new Ht,io=new Ht,jf=new Oe,fa=new J,so=new J,da=new J,pf=new Ht,Jl=new Ht,mf=new Ht,Oa=class extends fn{constructor(t=new bo){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ba(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Mo(n,3,0,!1)),fr.setAttribute("uv",new Mo(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new Ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;pa(fa.set(-.5,-.5,0),pr,o,dr,s,r),pa(so.set(.5,-.5,0),pr,o,dr,s,r),pa(da.set(.5,.5,0),pr,o,dr,s,r),pf.set(0,0),Jl.set(1,0),mf.set(1,1);let a=t.ray.intersectTriangle(fa,so,da,!1,no);if(a===null&&(pa(so.set(-.5,.5,0),pr,o,dr,s,r),Jl.set(0,1),a=t.ray.intersectTriangle(fa,da,so,!1,no),a===null))return;let l=t.ray.origin.distanceTo(no);l<t.near||l>t.far||e.push({distance:l,point:no.clone(),uv:fs.getInterpolation(no,fa,so,da,pf,Jl,mf,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pa(i,t,e,n,s,r){mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(io.x=r*mr.x-s*mr.y,io.y=s*mr.x+r*mr.y):io.copy(mr),i.copy(t),i.x+=io.x,i.y+=io.y,i.applyMatrix4(jf)}var ma=new J,gf=new J,ka=class extends fn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){ma.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(ma);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ma.setFromMatrixPosition(t.matrixWorld),gf.setFromMatrixPosition(this.matrixWorld);let n=ma.distanceTo(gf)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var eh=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=jn,h=jn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new Oe,xf=new Oe,ga=[],vf=new Ki,Bv=new Oe,ro=new Ne,oo=new ji,Gn=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),vf.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),oo.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),t.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),xf.multiplyMatrices(n,gr),ro.matrixWorld=xf,ro.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){let l=ga[o];l.instanceId=r,l.object=this,e.push(l)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new eh(new Float32Array(s*this.count),s,this.count,Lh,Ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wn=class extends Mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ht:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new J,s=[],r=[],o=[],a=new J,l=new Oe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new J)}r[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(An(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(An(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},So=class extends ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nh=class extends So{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xa=new J,Kl=new zh,jl=new zh,Ql=new zh,ih=class extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xa.subVectors(s[0],s[1]).add(s[0]),c=xa);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Kl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,y,g),jl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,y,g),Ql.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),jl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ql.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Kl.calc(l),jl.calc(l),Ql.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ov(i,t){let e=1-i;return e*e*t}function kv(i,t){return 2*(1-i)*i*t}function zv(i,t){return i*i*t}function fo(i,t,e,n){return Ov(i,t)+kv(i,e)+zv(i,n)}function Hv(i,t){let e=1-i;return e*e*e*t}function Vv(i,t){let e=1-i;return 3*e*e*i*t}function Gv(i,t){return 3*(1-i)*i*i*t}function Wv(i,t){return i*i*i*t}function po(i,t,e,n,s){return Hv(i,t)+Vv(i,e)+Gv(i,n)+Wv(i,s)}var za=class extends ci{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sh=class extends ci{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y),po(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends ci{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rh=class extends ci{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends ci{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oh=class extends ci{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y),fo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(yf(a,l.x,c.x,h.x,f.x),yf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},ah=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:ih,CubicBezierCurve:za,CubicBezierCurve3:sh,EllipseCurve:So,LineCurve:Ha,LineCurve3:rh,QuadraticBezierCurve:Va,QuadraticBezierCurve3:oh,SplineCurve:Ga}),lh=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ah[s.type]().fromJSON(s))}return this}},Wa=class extends lh{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ha(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Va(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new za(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new So(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var wo=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new J,h=new Ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qn=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,y=[],g=n/2,m=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function b(){let x=new J,I=new J,C=0,P=(e-t)/n;for(let L=0;L<=r;L++){let w=[],v=L/r,A=v*(e-t)+t;for(let V=0;V<=s;V++){let O=V/s,U=O*l+a,N=Math.sin(U),k=Math.cos(U);I.x=A*N,I.y=-v*n+g,I.z=A*k,f.push(I.x,I.y,I.z),x.set(N,P,k).normalize(),u.push(x.x,x.y,x.z),d.push(O,1-v),w.push(p++)}y.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){let v=y[w][L],A=y[w+1][L],V=y[w+1][L+1],O=y[w][L+1];(t>0||w!==0)&&(h.push(v,A,O),C+=3),(e>0||w!==r-1)&&(h.push(A,V,O),C+=3)}c.addGroup(m,C,0),m+=C}function M(x){let I=p,C=new Ht,P=new J,L=0,w=x===!0?t:e,v=x===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,g*v,0),u.push(0,v,0),d.push(.5,.5),p++;let A=p;for(let V=0;V<=s;V++){let U=V/s*l+a,N=Math.cos(U),k=Math.sin(U);P.x=w*k,P.y=g*v,P.z=w*N,f.push(P.x,P.y,P.z),u.push(0,v,0),C.x=N*.5+.5,C.y=k*.5*v+.5,d.push(C.x,C.y),p++}for(let V=0;V<s;V++){let O=I+V,U=A+V;x===!0?h.push(U,U+1,O):h.push(U+1,U,O),L+=3}c.addGroup(m,L,x===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xa=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new J,x=new J,I=new J;for(let C=0;C<e.length;C+=3)d(e[C+0],M),d(e[C+1],x),d(e[C+2],I),l(M,x,I,b)}function l(b,M,x,I){let C=I+1,P=[];for(let L=0;L<=C;L++){P[L]=[];let w=b.clone().lerp(x,L/C),v=M.clone().lerp(x,L/C),A=C-L;for(let V=0;V<=A;V++)V===0&&L===C?P[L][V]=w:P[L][V]=w.clone().lerp(v,V/A)}for(let L=0;L<C;L++)for(let w=0;w<2*(C-L)-1;w++){let v=Math.floor(w/2);w%2===0?(u(P[L][v+1]),u(P[L+1][v]),u(P[L][v])):(u(P[L][v+1]),u(P[L+1][v+1]),u(P[L+1][v]))}}function c(b){let M=new J;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let b=new J;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let x=g(b)/2/Math.PI+.5,I=m(b)/Math.PI+.5;o.push(x,1-I)}p(),f()}function f(){for(let b=0;b<o.length;b+=6){let M=o[b+0],x=o[b+2],I=o[b+4],C=Math.max(M,x,I),P=Math.min(M,x,I);C>.9&&P<.1&&(M<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,M){let x=b*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function p(){let b=new J,M=new J,x=new J,I=new J,C=new Ht,P=new Ht,L=new Ht;for(let w=0,v=0;w<r.length;w+=9,v+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),C.set(o[v+0],o[v+1]),P.set(o[v+2],o[v+3]),L.set(o[v+4],o[v+5]),I.copy(b).add(M).add(x).divideScalar(3);let A=g(I);y(C,v+0,b,A),y(P,v+2,M,A),y(L,v+4,x,A)}}function y(b,M,x,I){I<0&&b.x===1&&(o[M]=b.x-1),x.x===0&&x.z===0&&(o[M]=I/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},qa=class i extends Xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var hi=class extends Wa{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wa().fromJSON(s))}return this}},Xv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=Jv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)f=i[p],u=i[p+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Eo(r,o,e,a,l,d,0),o}};function Qf(i,t,e,n,s){let r,o;if(s===ay(i,t,e,n)>0)for(r=t;r<e;r+=n)o=_f(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=_f(r,i[r],i[r+1],o);return o&&sl(o,o.next)&&(Ao(o),o=o.next),o}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sl(e,e.next)||hn(e.prev,e,e.next)===0)){if(Ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Eo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ey(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Yv(i,n,s,r):qv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$v(zs(i),t,e),Eo(i,t,e,n,s,r,2)):o===2&&Zv(i,t,e,n,s,r):Eo(zs(i),t,e,n,s,r,1);break}}}function qv(i){let t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&vr(s,a,r,l,o,c,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Yv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(hn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<f?h<u?h:u:f<u?f:u,y=a>l?a>c?a:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,m=ch(d,p,t,e,n),b=ch(y,g,t,e,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=b;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&vr(a,h,l,f,c,u,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&vr(a,h,l,f,c,u,x.x,x.y)&&hn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&vr(a,h,l,f,c,u,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&vr(a,h,l,f,c,u,x.x,x.y)&&hn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $v(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!sl(s,r)&&td(s,n,n.next,r)&&To(s,r)&&To(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ao(n),Ao(n.next),n=i=r),n=n.next}while(n!==i);return zs(n)}function Zv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sy(o,a)){let l=ed(o,a);o=zs(o,o.next),l=zs(l,l.next),Eo(o,t,e,n,s,r,0),Eo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Jv(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Qf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(iy(c));for(s.sort(Kv),r=0;r<s.length;r++)e=jv(s[r],e);return e}function Kv(i,t){return i.x-t.x}function jv(i,t){let e=Qv(i,t);if(!e)return t;let n=ed(e,i);return zs(n,n.next),zs(e,e.next)}function Qv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&vr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),To(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&ty(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function ty(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function ey(i,t,e,n){let s=i;do s.z===0&&(s.z=ch(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ny(s)}function ny(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function ch(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function iy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function sy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ry(i,t)&&(To(i,t)&&To(t,i)&&oy(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||sl(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sl(i,t){return i.x===t.x&&i.y===t.y}function td(i,t,e,n){let s=ya(hn(i,t,e)),r=ya(hn(i,t,n)),o=ya(hn(e,n,i)),a=ya(hn(e,n,t));return!!(s!==r&&o!==a||s===0&&va(i,e,t)||r===0&&va(i,n,t)||o===0&&va(e,i,n)||a===0&&va(e,t,n))}function va(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ya(i){return i>0?1:i<0?-1:0}function ry(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function To(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function oy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ed(i,t){let e=new hh(i.i,i.x,i.y),n=new hh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _f(i,t,e,n){let s=new hh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ay(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mf(t),bf(n,t);let o=t.length;e.forEach(Mf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,bf(n,e[l]);let a=Xv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Mf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ya=class i extends Ge{constructor(t=new hi([new Ht(.5,.5),new Ht(-.5,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ly,M,x=!1,I,C,P,L;m&&(M=m.getSpacedPoints(h),x=!0,u=!1,I=m.computeFrenetFrames(h,!1),C=new J,P=new J,L=new J),u||(g=0,d=0,p=0,y=0);let w=a.extractPoints(c),v=w.shape,A=w.holes;if(!ds.isClockWise(v)){v=v.reverse();for(let nt=0,yt=A.length;nt<yt;nt++){let E=A[nt];ds.isClockWise(E)&&(A[nt]=E.reverse())}}let O=ds.triangulateShape(v,A),U=v;for(let nt=0,yt=A.length;nt<yt;nt++){let E=A[nt];v=v.concat(E)}function N(nt,yt,E){return yt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(yt,E)}let k=v.length,X=O.length;function R(nt,yt,E){let Ut,xt,wt,Rt=nt.x-yt.x,ut=nt.y-yt.y,vt=E.x-nt.x,T=E.y-nt.y,S=Rt*Rt+ut*ut,Z=Rt*T-ut*vt;if(Math.abs(Z)>Number.EPSILON){let bt=Math.sqrt(S),St=Math.sqrt(vt*vt+T*T),dt=yt.x-ut/bt,Wt=yt.y+Rt/bt,$t=E.x-T/St,te=E.y+vt/St,jt=(($t-dt)*T-(te-Wt)*vt)/(Rt*T-ut*vt);Ut=dt+Rt*jt-nt.x,xt=Wt+ut*jt-nt.y;let Vt=Ut*Ut+xt*xt;if(Vt<=2)return new Ht(Ut,xt);wt=Math.sqrt(Vt/2)}else{let bt=!1;Rt>Number.EPSILON?vt>Number.EPSILON&&(bt=!0):Rt<-Number.EPSILON?vt<-Number.EPSILON&&(bt=!0):Math.sign(ut)===Math.sign(T)&&(bt=!0),bt?(Ut=-ut,xt=Rt,wt=Math.sqrt(S)):(Ut=Rt,xt=ut,wt=Math.sqrt(S/2))}return new Ht(Ut/wt,xt/wt)}let j=[];for(let nt=0,yt=U.length,E=yt-1,Ut=nt+1;nt<yt;nt++,E++,Ut++)E===yt&&(E=0),Ut===yt&&(Ut=0),j[nt]=R(U[nt],U[E],U[Ut]);let ot=[],lt,At=j.concat();for(let nt=0,yt=A.length;nt<yt;nt++){let E=A[nt];lt=[];for(let Ut=0,xt=E.length,wt=xt-1,Rt=Ut+1;Ut<xt;Ut++,wt++,Rt++)wt===xt&&(wt=0),Rt===xt&&(Rt=0),lt[Ut]=R(E[Ut],E[wt],E[Rt]);ot.push(lt),At=At.concat(lt)}for(let nt=0;nt<g;nt++){let yt=nt/g,E=d*Math.cos(yt*Math.PI/2),Ut=p*Math.sin(yt*Math.PI/2)+y;for(let xt=0,wt=U.length;xt<wt;xt++){let Rt=N(U[xt],j[xt],Ut);G(Rt.x,Rt.y,-E)}for(let xt=0,wt=A.length;xt<wt;xt++){let Rt=A[xt];lt=ot[xt];for(let ut=0,vt=Rt.length;ut<vt;ut++){let T=N(Rt[ut],lt[ut],Ut);G(T.x,T.y,-E)}}}let Dt=p+y;for(let nt=0;nt<k;nt++){let yt=u?N(v[nt],At[nt],Dt):v[nt];x?(P.copy(I.normals[0]).multiplyScalar(yt.x),C.copy(I.binormals[0]).multiplyScalar(yt.y),L.copy(M[0]).add(P).add(C),G(L.x,L.y,L.z)):G(yt.x,yt.y,0)}for(let nt=1;nt<=h;nt++)for(let yt=0;yt<k;yt++){let E=u?N(v[yt],At[yt],Dt):v[yt];x?(P.copy(I.normals[nt]).multiplyScalar(E.x),C.copy(I.binormals[nt]).multiplyScalar(E.y),L.copy(M[nt]).add(P).add(C),G(L.x,L.y,L.z)):G(E.x,E.y,f/h*nt)}for(let nt=g-1;nt>=0;nt--){let yt=nt/g,E=d*Math.cos(yt*Math.PI/2),Ut=p*Math.sin(yt*Math.PI/2)+y;for(let xt=0,wt=U.length;xt<wt;xt++){let Rt=N(U[xt],j[xt],Ut);G(Rt.x,Rt.y,f+E)}for(let xt=0,wt=A.length;xt<wt;xt++){let Rt=A[xt];lt=ot[xt];for(let ut=0,vt=Rt.length;ut<vt;ut++){let T=N(Rt[ut],lt[ut],Ut);x?G(T.x,T.y+M[h-1].y,M[h-1].x+E):G(T.x,T.y,f+E)}}}z(),$();function z(){let nt=s.length/3;if(u){let yt=0,E=k*yt;for(let Ut=0;Ut<X;Ut++){let xt=O[Ut];F(xt[2]+E,xt[1]+E,xt[0]+E)}yt=h+g*2,E=k*yt;for(let Ut=0;Ut<X;Ut++){let xt=O[Ut];F(xt[0]+E,xt[1]+E,xt[2]+E)}}else{for(let yt=0;yt<X;yt++){let E=O[yt];F(E[2],E[1],E[0])}for(let yt=0;yt<X;yt++){let E=O[yt];F(E[0]+k*h,E[1]+k*h,E[2]+k*h)}}n.addGroup(nt,s.length/3-nt,0)}function $(){let nt=s.length/3,yt=0;Ct(U,yt),yt+=U.length;for(let E=0,Ut=A.length;E<Ut;E++){let xt=A[E];Ct(xt,yt),yt+=xt.length}n.addGroup(nt,s.length/3-nt,1)}function Ct(nt,yt){let E=nt.length;for(;--E>=0;){let Ut=E,xt=E-1;xt<0&&(xt=nt.length-1);for(let wt=0,Rt=h+g*2;wt<Rt;wt++){let ut=k*wt,vt=k*(wt+1),T=yt+Ut+ut,S=yt+xt+ut,Z=yt+xt+vt,bt=yt+Ut+vt;et(T,S,Z,bt)}}}function G(nt,yt,E){l.push(nt),l.push(yt),l.push(E)}function F(nt,yt,E){_t(nt),_t(yt),_t(E);let Ut=s.length/3,xt=b.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Lt(xt[0]),Lt(xt[1]),Lt(xt[2])}function et(nt,yt,E,Ut){_t(nt),_t(yt),_t(Ut),_t(yt),_t(E),_t(Ut);let xt=s.length/3,wt=b.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);Lt(wt[0]),Lt(wt[1]),Lt(wt[3]),Lt(wt[1]),Lt(wt[2]),Lt(wt[3])}function _t(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Lt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ah[s.type]().fromJSON(s)),new i(n,t.options)}},ly={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ht(r,o),new Ht(a,l),new Ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ht(o,1-l),new Ht(c,1-f),new Ht(u,1-p),new Ht(y,1-m)]:[new Ht(a,1-l),new Ht(h,1-f),new Ht(d,1-p),new Ht(g,1-m)]}};function cy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hs=class i extends Xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vs=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new J,p=new Ht;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,x=b+n+1,I=b+n+2,C=b+1;a.push(M,x,C),a.push(x,I,C)}}this.setIndex(a),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ts=class i extends Ge{constructor(t=new hi([new Ht(0,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;ds.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];ds.isClockWise(b)===!0&&(p[g]=b.reverse())}let y=ds.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];d=d.concat(b)}for(let g=0,m=d.length;g<m;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=y.length;g<m;g++){let b=y[g],M=b[0]+f,x=b[1]+f,I=b[2]+f;n.push(M,x,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hy(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function hy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Gs=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new J,u=new J,d=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){let C=I/e;f.x=-t*Math.cos(s+C*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+C*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(C+x,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],x=h[m][b],I=h[m+1][b],C=h[m+1][b+1];(m!==0||o>0)&&d.push(M,x,C),(m!==n-1||l<Math.PI)&&d.push(x,I,C)}this.setIndex(d),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(y,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $a=class extends sn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Ze=class extends vs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hf,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uh=class extends Pr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vu:r=t,a=2*e-n;break;case yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:o=t,l=2*n-e;break;case yu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*y+.5*p,x=d*g-d*y;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+b*o[c+I]+M*o[l+I]+x*o[f+I];return r}},fh=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},dh=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_a(e,this.TimeBufferType),this.values=_a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_a(t.times,Array),values:_a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ta:e=this.InterpolantFactoryMethodDiscrete;break;case Oc:e=this.InterpolantFactoryMethodLinear;break;case Sl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&uy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Oc;var Ws=class extends Si{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ta;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends Si{};ph.prototype.ValueTypeName="color";var mh=class extends Si{};mh.prototype.ValueTypeName="number";var gh=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Li.slerpFlat(r,0,o,c-a,o,c,l);return r}},Za=class extends Si{InterpolantFactoryMethodLinear(t){return new gh(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Si{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ta;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Si{};xh.prototype.ValueTypeName="vector";var Sf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},vh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},fy=new vh,Ro=class{constructor(t){this.manager=t!==void 0?t:fy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var yh=class extends Ro{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Sf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=vo("img");function l(){h(),Sf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ja=class extends Ro{constructor(t){super(t)}load(t,e,n,s){let r=new Mn,o=new yh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ka=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ja=class extends Ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tc=new Oe,wf=new J,Ef=new J,_h=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mh=class extends _h{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Qa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Tf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Tf(){return performance.now()}var Hh="\\[\\]\\.:\\/",dy=new RegExp("["+Hh+"]","g"),Vh="[^"+Hh+"]",py="[^"+Hh.replace("\\.","")+"]",my=/((?:WC+[\/:])*)/.source.replace("WC",Vh),gy=/(WCOD+)?/.source.replace("WCOD",py),xy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),yy=new RegExp("^"+my+gy+xy+vy+"$"),_y=["material","materials","bones","map"],bh=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dy,"")}static parseTrackName(t){let e=yy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_y.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=bh;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);var Af=new Oe,tl=class{constructor(t,e,n=0,s=1/0){this.ray=new Ia(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Af),this}intersectObject(t,e=!0,n=[]){return Sh(t,this,n,e),n.sort(Rf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,n,e);return n.sort(Rf),n}};function Rf(i,t){return i.distance-t.distance}function Sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var rl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},My=new Ni(-1,1,1,-1,0,1),Gh=class extends Ge{constructor(){super(),this.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new we([0,2,0,0,2,0],2))}},by=new Gh,Ms=class{constructor(t){this._mesh=new Ne(by,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,My)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Br=class extends ti{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof sn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_s.clone(t.uniforms),this.material=new sn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ms(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Co=class extends ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ol=class extends ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var al=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ht);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Br(rl),this.copyPass.material.blending=Pi,this.clock=new Qa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Co!==void 0&&(o instanceof Co?n=!0:o instanceof ol&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ll=class extends ti{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var nd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Or=class i extends ti{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ht(t.x,t.y):new Ht(256,256),this.clearColor=new ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,o,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new un(r,o,{type:Nn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new un(r,o,{type:Nn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=nd;this.highPassUniforms=_s.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=rl;this.copyUniforms=_s.clone(h.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ms,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ve,this.oldClearAlpha=1,this.basic=new xn,this.fsQuad=new Ms(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new sn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ht(.5,.5)},direction:{value:new Ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};Or.BlurDirectionX=new Ht(1,0);Or.BlurDirectionY=new Ht(0,1);var id={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var cl=class extends ti{constructor(){super();let t=id;this.uniforms=_s.clone(t.uniforms),this.material=new $a({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Eh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ah?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ch&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function kr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ge,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=sd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let p=sd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function sd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new nn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);a.setComponent(u+f,p,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Io(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let x=a[b],I=i.attributes[x];l[x]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let C=i.morphAttributes[x];C&&(c[x]||(c[x]=[]),C.forEach((P,L)=>{let w=new P.array.constructor(P.count*P.itemSize);c[x][L]=new P.constructor(w,P.itemSize,P.normalized)}))}let d=t*.5,p=Math.log10(1/t),y=Math.pow(10,p),g=d*y;for(let b=0;b<r;b++){let M=n?n.getX(b):b,x="";for(let I=0,C=a.length;I<C;I++){let P=a[I],L=i.getAttribute(P),w=L.itemSize;for(let v=0;v<w;v++)x+=`${~~(L[f[v]](M)*y+g)},`}if(x in e)h.push(e[x]);else{for(let I=0,C=a.length;I<C;I++){let P=a[I],L=i.getAttribute(P),w=i.morphAttributes[P],v=L.itemSize,A=l[P],V=c[P];for(let O=0;O<v;O++){let U=f[O],N=u[O];if(A[N](o,L[U](M)),w)for(let k=0,X=w.length;k<X;k++)V[k][N](o,w[k][U](M))}}e[x]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let M=l[b];if(m.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let x=0;x<c[b].length;x++){let I=c[b][x];m.morphAttributes[b][x]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return m.setIndex(h),m}function Je(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var zr=(i,t=2)=>Math.round(i*10**t)/10**t;function Fn(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function es(i,t){let e=[...i].sort((x,I)=>x[0]-I[0]||x[1]-I[1]),n=(x,I,C)=>(I[0]-x[0])*(C[1]-x[1])-(I[1]-x[1])*(C[0]-x[0]),s=[],r=[];for(let x of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],x)<=0;)s.pop();s.push(x)}for(let x of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],x)<=0;)r.pop();r.push(x)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let x=0;x<o.length;x++){let I=o[x],C=o[(x+1)%o.length],P=Math.hypot(C[0]-I[0],C[1]-I[1]);if(P<1e-6)continue;let L=(C[0]-I[0])/P,w=(C[1]-I[1])/P,v=1e9,A=-1e9,V=1e9,O=-1e9;for(let[N,k]of o){let X=N*L+k*w,R=-N*w+k*L;X<v&&(v=X),X>A&&(A=X),R<V&&(V=R),R>O&&(O=R)}let U=(A-v)*(O-V);(!a||U<a.A)&&(a={A:U,ux:L,uy:w,s0:v,s1:A,t0:V,t1:O})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:f,t0:u,t1:d}=a,p=f-h,y=d-u,g=(h+f)/2,m=(u+d)/2,b=g*l-m*c,M=g*c+m*l;return p<y&&([l,c]=[-c,l],[p,y]=[y,p]),p<.5||y<.5?null:{c:[zr(b),zr(M)],u:[zr(l,4),zr(c,4)],a:zr(p/2),b:zr(y/2),fill:t/Math.max(1,p*y)}}var zn=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let f=0;f<h.length;f++){let u=h[f],d=h[(f+1)%h.length];u[1]>l!=d[1]>l&&c.push(u[0]+(l-u[1])/(d[1]-u[1])*(d[0]-u[0]))}c.sort((h,f)=>h-f);for(let h=0;h+1<c.length;h+=2)for(let f=Math.max(0,Math.round(c[h]+n));f<Math.min(e,Math.round(c[h+1]+n));f++)s[a*e+f]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],f=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<f;u++){let d=c[0]+(h[0]-c[0])*u/f,p=c[1]+(h[1]-c[1])*u/f,y=c[0]+(h[0]-c[0])*(u+1)/f,g=c[1]+(h[1]-c[1])*(u+1)/f,m=Math.max(0,Math.floor(Math.min(d,y)-e+r)),b=Math.min(s-1,Math.floor(Math.max(d,y)+e+r)),M=Math.max(0,Math.floor(Math.min(p,g)-e+r)),x=Math.min(s-1,Math.floor(Math.max(p,g)+e+r));for(let I=M;I<=x;I++)for(let C=m;C<=b;C++)!o[I*s+C]&&Fn(C-r+.5,I-r+.5,d,p,y,g)<=e&&(o[I*s+C]=1)}}}};var Hr=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},wi=(i,t,e)=>i+(t-i)*e,od=i=>[i>>16&255,i>>8&255,i&255],yn=(i,t=1)=>`rgba(${od(i).join(",")},${t})`;function rd(i){let t=Je(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,f=a-c,u=h*h*(3-2*h),d=f*f*(3-2*f);return wi(wi(s(l,c),s(l+1,c),u),wi(s(l,c+1),s(l+1,c+1),u),d)};return(o,a,l=4)=>{let c=0,h=.5,f=0;for(let u=0;u<l;u++)c+=r(o,a)*h,f+=h,o*=2.03,a*=2.03,h*=.5;return c/f}}var Sy={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function wy(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=R=>(R+o)*a,f=R=>(o-R)*a,u=rd(11),d=rd(29),p=Je(5),y=e==="apocalypse";{let j=c.createImageData(1024,1024),ot=t.ground.map(od);for(let At=0;At<1024;At++)for(let Dt=0;Dt<1024;Dt++){let z=u(Dt/90,At/90,5),$=d(Dt/28,At/28,4),Ct=d(Dt/260+9,At/260+3,3),G=Math.min(1,Math.max(0,(z-.3)*2.2)),F=G<.5?ot[0].map((nt,yt)=>wi(nt,ot[1][yt],G*2)):ot[1].map((nt,yt)=>wi(nt,ot[2][yt],(G-.5)*2)),et=Math.min(1,Math.max(0,(Ct-(y?.5:.58))*6));F=F.map((nt,yt)=>wi(nt,ot[3][yt],et*(y?.85:.55)));let _t=.86+$*.28,Lt=(At*1024+Dt)*4;j.data[Lt]=F[0]*_t,j.data[Lt+1]=F[1]*_t,j.data[Lt+2]=F[2]*_t,j.data[Lt+3]=255}let lt=document.createElement("canvas");lt.width=lt.height=1024,lt.getContext("2d").putImageData(j,0,0),c.imageSmoothingQuality="high",c.drawImage(lt,0,0,r,r)}let g=R=>{c.beginPath();for(let j of R)for(let ot of j)ot.forEach(([lt,At],Dt)=>Dt?c.lineTo(h(lt),f(At)):c.moveTo(h(lt),f(At))),c.closePath()},m=(R,j)=>{let ot=Math.max(2,R),lt=Math.ceil(r/ot),At=document.createElement("canvas");At.width=At.height=lt;let Dt=At.getContext("2d");Dt.scale(1/ot,1/ot);let z=[c.beginPath,c.moveTo,c.lineTo,c.closePath];j(Dt),c.imageSmoothingEnabled=!0,c.drawImage(At,0,0,r,r)},b=(R,j)=>{R.beginPath();for(let ot of j)for(let lt of ot)lt.forEach(([At,Dt],z)=>z?R.lineTo(h(At),f(Dt)):R.moveTo(h(At),f(Dt))),R.closePath()};{let R=y?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let ot=0;ot<9e4;ot++){let lt=p()*r,At=p()*r,Dt=(.25+p()*.5)*a;c.strokeStyle=yn(R[Math.floor(p()*R.length)],.28+p()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(lt,At),c.lineTo(lt+(p()-.5)*Dt,At-Dt),c.stroke()}let j=y?[]:[15919824,15254090,11832024,14711402];for(let ot=0;ot<(y?0:420);ot++){let lt=p()*r,At=p()*r,Dt=j[Math.floor(p()*j.length)];if(!(u(lt/300,At/300,2)<.5))for(let z=0;z<26;z++)c.fillStyle=yn(Dt,.5+p()*.4),c.beginPath(),c.arc(lt+(p()-.5)*7*a,At+(p()-.5)*7*a,(.09+p()*.1)*a,0,7),c.fill()}}m(10,R=>{b(R,i.wood),R.fillStyle=yn(t.woodFloor,.78),R.fill("evenodd")});for(let R of i.lawns){let j=R.k==="pitch"?t.pitch:R.k==="play"?t.play:t.ground[2];if(m(4,ot=>{b(ot,[R.p]),ot.fillStyle=yn(j,R.k==="lawn"?.45:.95),ot.fill("evenodd")}),R.k==="pitch"){c.save(),g([R.p]),c.clip("evenodd"),c.fillStyle=yn(y?0:16777215,.05);for(let ot=-r;ot<r*2;ot+=14*a)c.save(),c.translate(ot,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=yn(y?9077350:15787720,y?.35:.6),c.lineWidth=.5*a,g([R.p]),c.stroke()}}m(8,R=>{R.fillStyle="rgba(0,0,0,0.55)",R.strokeStyle="rgba(0,0,0,0.5)",R.lineWidth=5*a,b(R,i.walls.map(j=>[j.p])),R.fill(),R.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let x=M.getContext("2d");x.lineCap=x.lineJoin=c.lineCap=c.lineJoin="round";let I=(R,j)=>{R.beginPath(),j.p.forEach(([ot,lt],At)=>At?R.lineTo(h(ot),f(lt)):R.moveTo(h(ot),f(lt)))},C=(R,j,ot=0)=>{for(let lt of j)R.lineWidth=Math.max(.2,lt.w+ot)*a,I(R,lt),R.stroke()},P=(R,j)=>{x.globalCompositeOperation="source-over",x.clearRect(0,0,r,r),x.fillStyle=x.strokeStyle="#fff",R(x),x.globalCompositeOperation="source-atop",j(x),x.globalCompositeOperation="source-over",c.drawImage(M,0,0)},L=(R,j,ot,lt,At,Dt)=>{for(let z=0;z<j;z++)R.fillStyle=yn(ot[Math.floor(p()*ot.length)],Dt*(.4+p()*.6)),R.beginPath(),R.ellipse(p()*r,p()*r,lt+p()*(At-lt),lt+p()*(At-lt),p()*3,0,7),R.fill()},w=R=>i.lines.filter(j=>j.k===R),v=w("trail");m(3,R=>{R.lineCap=R.lineJoin="round",R.strokeStyle=yn(t.trailEdge,.6),C(R,v,1.6)}),P(R=>C(R,v),R=>{R.fillStyle=yn(t.trail,.95),R.fillRect(0,0,r,r),L(R,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let A=()=>{let R=.85*a,j=Math.max(8,Math.round(60/.85)),ot=Math.round(j*R),lt=document.createElement("canvas");lt.width=lt.height=ot;let At=lt.getContext("2d"),Dt=Je(17);for(let z=0;z<j;z++)for(let $=0;$<j;$++){let Ct=Dt(),G=($+z%2*.5)*(ot/j),F=(z+.5)*(ot/j);At.fillStyle=Ct<.5?`rgba(255,244,220,${.05+Ct*.16})`:`rgba(30,22,12,${(Ct-.5)*.3})`;for(let et of[0,-ot])At.beginPath(),At.ellipse(G+et+(Dt()-.5)*2,F+(Dt()-.5)*2,R*.36,R*.3,0,0,7),At.fill()}return c.createPattern(lt,"repeat")},V=w("main"),O=[];for(let[R,j,ot]of[[w("road"),t.road,t.roadEdge],[V,t.main,t.mainEdge]])R.length&&(m(6,lt=>{lt.lineCap=lt.lineJoin="round",lt.strokeStyle=yn(ot,.75),C(lt,R,4.5)}),c.strokeStyle=yn(ot,.9),C(c,R,.45),P(lt=>C(lt,R),lt=>{if(lt.fillStyle=yn(j),lt.fillRect(0,0,r,r),y){L(lt,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),lt.strokeStyle="rgba(8,8,8,0.75)",lt.lineWidth=.16*a;for(let At=0;At<5200;At++){let Dt=p()*r,z=p()*r,$=p()*7;lt.beginPath(),lt.moveTo(Dt,z);for(let Ct=0;Ct<6;Ct++)$+=(p()-.5)*1.6,Dt+=Math.cos($)*a*1.6,z+=Math.sin($)*a*1.6,lt.lineTo(Dt,z);lt.stroke()}L(lt,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(lt.fillStyle=A(),lt.fillRect(0,0,r,r))}));if(y){c.strokeStyle=yn(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let R of i.lines)R.k==="trail"||R.w<6||(c.setLineDash([3*a,4.5*a+p()*8*a]),c.lineDashOffset=p()*40,I(c,R),c.stroke());c.setLineDash([]),c.lineCap="round"}let U=[...i.waterLines||[],...O],N=(R,j=0)=>{i.water.length&&(b(R,i.water),R.fill("evenodd"),j&&(R.globalCompositeOperation="destination-out",R.lineWidth=2*j*a,R.stroke(),R.globalCompositeOperation="source-over")),C(R,U,-2*j)};m(5,R=>{R.lineCap=R.lineJoin="round",R.fillStyle=R.strokeStyle=yn(y?1842962:2306076,.8),b(R,i.water),R.lineWidth=4*a,R.stroke(),C(R,U,4)}),P(R=>N(R),R=>{R.fillStyle=yn(t.waterRim),R.fillRect(0,0,r,r)}),P(R=>N(R,.55),R=>{R.fillStyle=yn(t.water),R.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=yn(y?2832924:4165530),c.fill("evenodd");let k=document.createElement("canvas");k.width=k.height=Math.min(r,2048);{let R=k.getContext("2d");R.fillStyle="#000",R.fillRect(0,0,k.width,k.height),R.scale(k.width/r,k.width/r),R.lineCap=R.lineJoin="round",R.fillStyle=R.strokeStyle="#fff",N(R,.2)}let X=document.createElement("canvas");X.width=X.height=1024;{let R=X.getContext("2d");R.fillStyle="#000",R.fillRect(0,0,1024,1024),R.scale(1024/r,1024/r),R.lineCap=R.lineJoin="round",R.fillStyle="#00f",b(R,i.wood),R.fill("evenodd"),R.strokeStyle="#0f0",C(R,v),R.strokeStyle="#f00",C(R,w("road")),C(R,V),R.fillStyle=R.strokeStyle="#fff",N(R)}M.width=M.height=1;for(let[R,j,ot,lt]of i.trees){let At=ot*(y?.22:.42)*a,Dt=c.createRadialGradient(h(R),f(j),0,h(R),f(j),At);Dt.addColorStop(0,`rgba(0,0,0,${lt?.42:.3})`),Dt.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Dt,c.fillRect(h(R)-At,f(j)-At,At*2,At*2)}return{canvas:l,X:h,Y:f,k:a,ctx:c,wetMask:k,kinds:X,wet:i.water.length+U.length>0}}function Ey(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=Je(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let f=l()*512,u=3+l()*22,d=o.createLinearGradient(0,0,0,120+l()*136);d.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(f,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,f]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),f){o.fillStyle="#5a4a36";for(let d=0;d<4;d++)o.save(),o.translate(h+38,112+d*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function Ty(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=Je(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function hl(i,t=!0){let e=new Wn(i);return e.colorSpace=an,e.anisotropy=8,t&&(e.wrapS=e.wrapT=gs),e}var Po=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],y=n[1]-t[1],g=n[2]-t[2];(u*g-d*y)*s[0]+(d*p-f*g)*s[1]+(f*y-u*p)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}mesh(t){let e=new Ge;e.setAttribute("position",new we(this.pos,3)),e.setAttribute("normal",new we(this.nor,3)),e.setAttribute("uv",new we(this.uv,2)),e.setAttribute("color",new we(this.col,3));let n=new Ne(e,t);return n.castShadow=n.receiveShadow=!0,n}},Vr=(i,t=1)=>{let e=new ve(i);return[e.r*t,e.g*t,e.b*t]},Gr=(i,t,e)=>[i,e,-t];function ad(i,t,e={}){let n=Sy.apocalypse,s=!0,r=new rn,o=Je(21),a=i.half,l=e.art||{},c=wy(i,n,t,e.groundSize||4096,l),h=[],f=3.2,u=3,[d,p]=Ey(t,l),y=new Ze({map:hl(d),vertexColors:!0,roughness:.92,side:tn});s||(y.emissiveMap=hl(p),y.emissive=new ve(16757338),y.emissiveIntensity=2.6);let g=new Ze({map:hl(Ty(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:tn,alphaTest:s?.5:0}),m=new Po,b=new Po,M=new Po,x=[],I=G=>s&&Hr(G*3.7+1)<.32;for(let G of i.walls){let F=G.p,et=F.length-1,_t=0;for(let xt=0;xt<et;xt++)_t+=F[xt][0]*F[xt+1][1]-F[xt+1][0]*F[xt][1];let Lt=_t>0?1:-1,nt=Vr(n.wall[Math.floor(G.t*n.wall.length)%n.wall.length],G.s?.75:1),yt=nt.map(xt=>xt*(s?.5:.62)),E=I(G.g),Ut=Math.floor(Hr(G.g+.5)*2)*f;for(let xt=0;xt<et;xt++){let[wt,Rt]=F[xt],[ut,vt]=F[xt+1],T=Math.hypot(ut-wt,vt-Rt);if(T<.15)continue;let S=(vt-Rt)/T*Lt,Z=-(ut-wt)/T*Lt,bt=[S,0,-Z];for(let Wt=1+o()*3;Wt<T-.5;Wt+=2.2+o()*5)o()<(E?.9:.42)&&x.push([wt+(ut-wt)*Wt/T+S*(.9+o()*1.4),Rt+(vt-Rt)*Wt/T+Z*(.9+o()*1.4),E]);let St=E?Math.max(1,Math.round(T/1.3)):1,dt=E?G.h*(.3+.7*Hr(wt*13.1+Rt*7.3)):G.h;for(let Wt=0;Wt<St;Wt++){let $t=Wt/St,te=(Wt+1)/St,jt=wi(wt,ut,$t),Vt=wi(Rt,vt,$t),re=wi(wt,ut,te),Me=wi(Rt,vt,te),ye=E?Wt===St-1?G.h*(.3+.7*Hr(ut*13.1+vt*7.3)):G.h*(.25+.75*o()):G.h,oe=(Ut+T*$t)/f,De=(Ut+T*te)/f,Ie=He=>nt.map((st,se)=>wi(yt[se],st,Math.min(1,He/2.2)));m.quad(Gr(jt,Vt,0),Gr(re,Me,0),Gr(re,Me,ye),Gr(jt,Vt,dt),bt,[oe,0],[De,0],[De,ye/u],[oe,dt/u],yt,yt,Ie(ye),Ie(dt)),dt=ye}Ut+=T}}for(let G of i.roofs){if(I(G.g))continue;let[F,et]=G.c,[_t,Lt]=G.u,nt=-Lt,yt=_t,E=.45,Ut=(dt,Wt,$t)=>Gr(F+_t*dt+nt*Wt,et+Lt*dt+yt*Wt,$t),xt=s?.82:1,wt=G.h+G.r*xt,Rt=G.a+(G.row?.1:E),ut=G.b+E,vt=G.h-.22,T=Vr(n.roof[Math.floor(G.t*n.roof.length)%n.roof.length]),S=T.map(dt=>dt*.8),Z=Math.hypot(ut,wt-vt),bt=!s&&l.tiles?4.6:2.4;for(let dt of[1,-1]){let Wt=Math.hypot(wt-vt,ut),$t=[nt*dt*(wt-vt)/Wt,ut/Wt,-yt*dt*(wt-vt)/Wt];b.quad(Ut(-Rt,dt*ut,vt),Ut(Rt,dt*ut,vt),Ut(Rt,0,wt),Ut(-Rt,0,wt),$t,[0,0],[2*Rt/bt,0],[2*Rt/bt,Z/bt],[0,Z/bt],S,S,T,T)}let St=Vr(n.wall[Math.floor(G.t*7.3*n.wall.length)%n.wall.length],.9);for(let dt of[1,-1]){let Wt=[_t*dt,0,-Lt*dt];m.tri(Ut(dt*G.a,-G.b,G.h),Ut(dt*G.a,G.b,G.h),Ut(dt*G.a,0,G.h+G.r*xt),Wt,[.5-G.b/f+.5,.02],[.5+G.b/f+.5,.02],[1,.02+G.r*xt/u],St)}if(!s&&G.a>3&&Hr(G.g*9.1)<.7){let dt=(Hr(G.g*2.3)-.5)*G.a*1.2,Wt=G.b*.35,$t=G.h+G.r*.4,te=wt+.9,jt=.42,Vt=Vr(8222316),re=Vr(5920078),Me=[[-jt,-jt],[jt,-jt],[jt,jt],[-jt,jt]];for(let ye=0;ye<4;ye++){let[oe,De]=Me[ye],[Ie,He]=Me[(ye+1)%4],st=(oe+Ie)/2,se=(De+He)/2,Ft=Math.hypot(st,se),Gt=[(_t*st+nt*se)/Ft,0,-(Lt*st+yt*se)/Ft];b.quad(Ut(dt+oe,Wt+De,$t),Ut(dt+Ie,Wt+He,$t),Ut(dt+Ie,Wt+He,te),Ut(dt+oe,Wt+De,te),Gt,[.5,.5],[.5,.5],[.5,.5],[.5,.5],Vt,Vt,re,re)}}}for(let G of i.flats){let F=new hi(G.p.map(([yt,E])=>new Ht(yt,E))),et=new ts(F),_t=et.getAttribute("position"),Lt=et.getIndex(),nt=Vr(s?3486510:7038556);for(let yt=0;yt<Lt.count;yt+=3){let E=[0,1,2].map(Ut=>{let xt=Lt.getX(yt+Ut);return Gr(_t.getX(xt),_t.getY(xt),G.h-(s?.4:.15))});M.tri(E[0],E[1],E[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],nt)}}r.add(m.mesh(y),b.mesh(g)),r.add(M.mesh(new Ze({vertexColors:!0,roughness:1,side:tn})));let C=(G,F,et=e.treeDetail===1?1:2)=>{let _t=Je(G),Lt=[];for(let Ut=0;Ut<F;Ut++){let xt=new Hs(1,et),wt=xt.getAttribute("position");for(let T=0;T<wt.count;T++){let S=wt.getX(T),Z=wt.getY(T),bt=wt.getZ(T),St=1+.16*Math.sin(S*5.1+G+Ut)*Math.sin(Z*4.3+Ut*2)+.1*Math.sin(bt*7.3+G*3);wt.setXYZ(T,S*St,Z*St*.85,bt*St)}let Rt=Ut===0?.5:.28+_t()*.16,ut=_t()*6.3,vt=Ut===0?0:.2+_t()*.22;xt.scale(Rt,Rt,Rt),xt.translate(Math.cos(ut)*vt,.62+(Ut===0?0:(_t()-.35)*.3),Math.sin(ut)*vt),Lt.push(xt)}let nt=Io(Wh(Lt),.001);nt.computeVertexNormals();let yt=nt.getAttribute("position"),E=new Float32Array(yt.count*3);for(let Ut=0;Ut<yt.count;Ut++){let xt=.5+Math.min(1,Math.max(0,(yt.getY(Ut)-.25)/.7))*.62;E[Ut*3]=E[Ut*3+1]=E[Ut*3+2]=xt}return nt.setAttribute("color",new nn(E,3)),nt},P=new Qn(.035,.06,.5,6);P.translate(0,.25,0);let L=G=>{let F=Je(G),et=[],_t=new Qn(.018,.06,.8,5);_t.translate(0,.4,0),et.push(_t);for(let nt=0;nt<6;nt++){let yt=.2+F()*.26,E=new Qn(.006,.02,yt,4);E.translate(0,yt/2,0),E.rotateZ(.5+F()*.7),E.rotateY(F()*6.3),E.translate(0,.32+F()*.4,0),et.push(E)}let Lt=Wh(et);return Lt.computeVertexNormals(),Lt},w=new Ze({vertexColors:!0,roughness:.95,flatShading:!1}),v=new Ze({color:n.trunk,roughness:1}),A=(G,F,et,_t={})=>({geo:C(G,F),far:e.treeDetail==="near"?C(G,F,1):null,mat:w,share:et,leafy:!0,..._t}),V=s?[{geo:L(1),mat:v,share:.4},{geo:L(2),mat:v,share:.35},A(4,2,.25,{thin:!0})]:[A(1,4,.4),A(2,5,.35),A(3,3,.25)],O=e.chunk||1e6,U=new Map;for(let G of i.trees){if(s&&o()<.42)continue;let F=o(),et=0;for(;et<V.length-1&&F>V[et].share;)F-=V[et].share,et++;let _t=`${et}:${Math.floor(G[0]/O)}:${Math.floor(G[1]/O)}`;U.has(_t)||U.set(_t,{kind:V[et],list:[],mid:e.chunk?[(Math.floor(G[0]/O)+.5)*O,(Math.floor(G[1]/O)+.5)*O]:[0,0]}),U.get(_t).list.push(G)}let N=new fn,k=new ve;for(let{kind:G,list:F,mid:et}of U.values()){let _t=new Gn(G.geo,G.mat,F.length),Lt=G.leafy?new Gn(P,v,F.length):null;F.forEach(([yt,E,Ut],xt)=>{let wt=s&&!G.leafy?(o()-.5)*.5:(o()-.5)*.08;N.position.set(yt-et[0],0,-(E-et[1])),N.rotation.set(wt,o()*6.3,wt*.6);let Rt=Ut*(G.thin?.6:1);if(N.scale.set(Rt*(.85+o()*.3),Rt,Rt*(.85+o()*.3)),N.updateMatrix(),_t.setMatrixAt(xt,N.matrix),G.leafy){let ut=o()<n.accentShare,vt=ut?n.accent:n.leaf;k.setHex(vt[Math.floor(o()*vt.length)]).multiplyScalar(.8+o()*.4),_t.setColorAt(xt,k),Lt.setMatrixAt(xt,N.matrix)}}),_t.castShadow=_t.receiveShadow=!0;let nt=new rn;if(nt.position.set(et[0],0,-et[1]),G.far){let yt=new Gn(G.far,G.mat,F.length);yt.instanceMatrix=_t.instanceMatrix,yt.instanceColor=_t.instanceColor,yt.castShadow=yt.receiveShadow=!0;let E=new ka;E.addLevel(_t,0),E.addLevel(yt,e.nearTrees||300),nt.add(E)}else nt.add(_t);Lt&&(Lt.castShadow=!0,nt.add(Lt)),r.add(nt)}{let G=s?new qa(.5,0):Io(new Hs(.5,1),.001);G.computeVertexNormals();let F=new Gn(G,new Ze({roughness:1,flatShading:s}),x.length),et=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];x.forEach(([_t,Lt,nt],yt)=>{let E=s?nt?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;N.position.set(_t,s?E*.12:E*.3,-Lt),N.rotation.set(o()*6,o()*6,o()*6),N.scale.set(E*(.8+o()*.6),E*(s?.5+o()*.5:.75),E*(.8+o()*.6)),N.updateMatrix(),F.setMatrixAt(yt,N.matrix),F.setColorAt(yt,k.setHex(et[Math.floor(o()*et.length)]).multiplyScalar(.8+o()*.4))}),F.castShadow=F.receiveShadow=!0,r.add(F)}let X=[];for(let G of i.lines){if(G.k==="trail")continue;let F=o()*20;for(let et=0;et<G.p.length-1;et++){let[_t,Lt]=G.p[et],[nt,yt]=G.p[et+1],E=Math.hypot(nt-_t,yt-Lt),Ut=(nt-_t)/E,xt=(yt-Lt)/E,wt=30;for(let Rt=F;Rt<E;Rt+=wt){let ut=o()<.5?1:-1;o()<.55&&X.push([_t+Ut*Rt-xt*ut*G.w*.22,Lt+xt*Rt+Ut*ut*G.w*.22,Math.atan2(xt,Ut)+(o()-.5)*.9])}F=(F-E)%wt,F<0&&(F+=wt)}}let R=([G,F])=>Math.abs(G)<a-4&&Math.abs(F)<a-4;{let G=X.filter(R),F=new vn(4.6,.85,1.95);F.translate(0,.68,0);let et=new vn(2.4,.7,1.75);et.translate(-.25,1.42,0);let _t=Wh([F,et]);_t.computeVertexNormals();let Lt=new Gn(_t,new Ze({roughness:.75,metalness:.35}),G.length),nt=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];G.forEach(([Ut,xt,wt],Rt)=>{N.position.set(Ut,-.12,-xt),N.rotation.set((o()-.5)*.12,wt,(o()-.5)*.16),N.scale.set(1,1,1),N.updateMatrix(),Lt.setMatrixAt(Rt,N.matrix),Lt.setColorAt(Rt,k.setHex(nt[Math.floor(o()*nt.length)])),o()<.1&&h.push([Ut,xt,7,.75,!0])}),Lt.castShadow=Lt.receiveShadow=!0,r.add(Lt);let yt=h.filter(Ut=>Ut[4]),E=new Gn(new Gs(.55,8,6),new xn({color:new ve(n.glow).multiplyScalar(5),toneMapped:!1}),yt.length);yt.forEach(([Ut,xt],wt)=>{N.rotation.set(0,0,0),N.scale.set(1,1.5,1),N.position.set(Ut,1.5,-xt),N.updateMatrix(),E.setMatrixAt(wt,N.matrix)}),r.add(E)}{let G=c.ctx,{X:F,Y:et,k:_t}=c;for(let[Lt,nt,yt,E,Ut]of h){if(Ut){let wt=G.createRadialGradient(F(Lt),et(nt),0,F(Lt),et(nt),6*_t);wt.addColorStop(0,"rgba(0,0,0,0.8)"),wt.addColorStop(1,"rgba(0,0,0,0)"),G.fillStyle=wt,G.fillRect(F(Lt)-6*_t,et(nt)-6*_t,12*_t,12*_t)}G.globalCompositeOperation="lighter";let xt=G.createRadialGradient(F(Lt),et(nt),0,F(Lt),et(nt),yt*_t);xt.addColorStop(0,yn(n.glow,E)),xt.addColorStop(.4,yn(n.glow,E*.3)),xt.addColorStop(1,yn(n.glow,0)),G.fillStyle=xt,G.fillRect(F(Lt)-yt*_t,et(nt)-yt*_t,2*yt*_t,2*yt*_t),G.globalCompositeOperation="source-over"}}let j=hl(c.canvas,!1),ot=new Ze({map:j,roughness:1});Ay(ot,n,l,c.kinds,2*a);let lt=new Ne(new Vn(2*a,2*a),ot);lt.rotation.x=-Math.PI/2,lt.receiveShadow=!0,r.add(lt);let At=new Ne(new Vn(9e3,9e3),new Ze({color:n.ground[1],roughness:1}));if(At.rotation.x=-Math.PI/2,At.position.y=-.05,At.receiveShadow=!0,r.add(At),c.wet){let G=new Wn(c.wetMask),F=new Ne(new Vn(2*a,2*a),new Ze({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:G,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));F.rotation.x=-Math.PI/2,F.position.y=.06,F.receiveShadow=!0,r.add(F)}let Dt=new Dr(n.sun,n.sunPower),z=new J(...n.sunDir).normalize();Dt.position.copy(z.multiplyScalar(900)),Dt.castShadow=!0,Dt.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let $=Dt.shadow.camera,Ct=e.shadowReach||a*1.05;return $.left=-Ct,$.right=Ct,$.top=Ct,$.bottom=-Ct,$.near=100,$.far=2e3,Dt.shadow.bias=-4e-4,Dt.shadow.normalBias=.35,Dt.shadow.radius=s?6:2.5,r.add(Dt,Dt.target,new ja(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new Ir(n.fog,n.fogDensity)}}function Ay(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new Wn(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new Mn(l);h.colorSpace=an,h.wrapS=h.wrapT=gs,h.anisotropy=4,h.needsUpdate=!0;let f=document.createElement("canvas");f.width=f.height=16;let u=f.getContext("2d");u.drawImage(l,0,0,16,16);let d=u.getImageData(0,0,16,16).data,p=g=>Math.pow(g/255,2.2),y=[0,0,0];for(let g=0;g<d.length;g+=4)for(let m=0;m<3;m++)y[m]+=p(d[g+m])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new J(...y)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function Do(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function Wh(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new Ge;return s.setAttribute("position",new we(t,3)),s.setIndex(e),s}var Wr=(i,t,e)=>Math.max(t,Math.min(e,i)),ld=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Ry(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=Je(17),r=(a,l,c,h,f,u)=>{e.save(),e.translate(a,l),e.rotate(f),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,f)=>{let u=a+n/2,d=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let p=0;p<7;p++){let y=s()*6.28;e.beginPath(),e.moveTo(u,d+n*.25),e.lineTo(u+Math.cos(y)*n*.38,d+Math.sin(y)*n*.38),e.stroke()}for(let p=0;p<c;p++){let y=s()*6.28,g=Math.sqrt(s())*n*.43,m=u+Math.cos(y)*g,b=d+Math.sin(y)*g*.9,M=30+g/(n*.43)*26-(b-d)/n*22+s()*12;r(m,b,h*(.7+s()*.6),f*(.7+s()*.5),y+(s()-.5)*1.4,Wr(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let f=0;f<40;f++){let u=s()*6.28,d=n*(.2+s()*.22),p=c+Math.cos(u)*d,y=h+Math.sin(u)*d*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(p,y),e.stroke();for(let g=0;g<40;g++){let m=s(),b=c+(p-c)*m,M=h+(y-h)*m,x=u+(s()<.5?1:-1)*(.5+s()*.6),I=n*.05*(1-m*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(x)*I,M+Math.sin(x)*I),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,f=l+s()*n,u=8+s()*60,d=50+s()*80;e.fillStyle=`rgba(${d},${d*.9},${d*.78},${.25+s()*.4})`,e.fillRect(h,f,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var cd={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},Xh={oak:{cell:"broad",cards:120,far:16,bark:[.42,.36,.3],tint:[.34,.43,.17],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.55,.52,.48],tint:[.4,.5,.2],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.92,.9,.85],tint:[.55,.62,.26],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.45,.33,.26],tint:[.22,.32,.2],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.4,.36,.3],tint:[.46,.54,.24],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.5,.46,.4],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:26,far:8,bark:[.4,.35,.3],tint:[.3,.4,.16],spread:1,base:0,top:1,lumps:3}},A1=Object.keys(Xh);function hd(i,t,e,n){let s=Xh[i],r=Je(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],f=[],u=(w,v,A,V,O,U)=>{o.push(...w),a.push(...v),l.push(...A),c.push(...V),h.push(O),f.push(U)},d=(w,v,A,V,O,U,N,k,X,R,j,ot,lt,At,Dt,z)=>{u(w,V,N,R,lt,z),u(v,O,k,j,At,z),u(A,U,X,ot,Dt,z)},[p,y]=cd.bark,g=(w,v,A,V,O,U,N)=>{let k=[v[0]-w[0],v[1]-w[1],v[2]-w[2]],X=Math.hypot(...k)||1,R=k.map($=>$/X),j=Math.abs(R[1])<.9?[0,1,0]:[1,0,0],ot=[R[1]*j[2]-R[2]*j[1],R[2]*j[0]-R[0]*j[2],R[0]*j[1]-R[1]*j[0]],lt=Math.hypot(...ot);for(let $=0;$<3;$++)ot[$]/=lt;let At=[R[1]*ot[2]-R[2]*ot[1],R[2]*ot[0]-R[0]*ot[2],R[0]*ot[1]-R[1]*ot[0]],Dt=($,Ct,G)=>{let F=G/O*Math.PI*2,et=Math.cos(F),_t=Math.sin(F),Lt=[ot[0]*et+At[0]*_t,ot[1]*et+At[1]*_t,ot[2]*et+At[2]*_t];return[[$[0]+Lt[0]*Ct,$[1]+Lt[1]*Ct,$[2]+Lt[2]*Ct],Lt]},z=s.bark;for(let $=0;$<O;$++){let[Ct,G]=Dt(w,A,$),[F,et]=Dt(w,A,$+1),[_t,Lt]=Dt(v,V,$+1),[nt,yt]=Dt(v,V,$),E=p+.02+$/O*.46,Ut=p+.02+($+1)/O*.46,xt=z.map(Rt=>Rt*.55),wt=z;d(Ct,F,_t,G,et,Lt,[E,y+.02],[Ut,y+.02],[Ut,y+.48],xt,xt,wt,U,U,N,0),d(Ct,_t,nt,G,Lt,yt,[E,y+.02],[Ut,y+.48],[E,y+.48],xt,wt,wt,U,N,N,0)}},[m,b]=cd[s.cell],M=[0,(s.base+s.top)/2+.02,0],x=(w,v,A,V=1,O=0)=>{let U=Math.abs(v[1])<.85?[0,1,0]:[1,0,0],N=[v[1]*U[2]-v[2]*U[1],v[2]*U[0]-v[0]*U[2],v[0]*U[1]-v[1]*U[0]],k=Math.hypot(...N);N=N.map(Lt=>Lt/k);let X=[v[1]*N[2]-v[2]*N[1],v[2]*N[0]-v[0]*N[2],v[0]*N[1]-v[1]*N[0]],R=r()*6.28,j=Math.cos(R),ot=Math.sin(R),lt=[N[0]*j+X[0]*ot,N[1]*j+X[1]*ot,N[2]*j+X[2]*ot],At=[X[0]*j-N[0]*ot,X[1]*j-N[1]*ot,X[2]*j-N[2]*ot];if(O){X=[0,-1,0],N=[v[2],0,-v[0]];let Lt=Math.hypot(...N)||1;N=N.map(nt=>nt/Lt),lt.splice(0,3,...N),At.splice(0,3,...X)}let Dt=A/2,z=A*V/2,$=(Lt,nt)=>[w[0]+lt[0]*Dt*Lt+At[0]*z*nt,w[1]+lt[1]*Dt*Lt+At[1]*z*nt,w[2]+lt[2]*Dt*Lt+At[2]*z*nt],Ct=[$(-1,-1),$(1,-1),$(1,1),$(-1,1)],G=Ct.map(Lt=>{let nt=[Lt[0]-M[0],(Lt[1]-M[1])*1.3,Lt[2]-M[2]],yt=Math.hypot(...nt)||1,E=[nt[0]/yt*.75+v[0]*.25,nt[1]/yt*.75+v[1]*.25,nt[2]/yt*.75+v[2]*.25],Ut=Math.hypot(...E);return E.map(xt=>xt/Ut)}),F=Ct.map(Lt=>{let nt=Math.hypot(Lt[0]-M[0],(Lt[1]-M[1])*1.2,Lt[2]-M[2])/(s.spread+.05),yt=Wr((Lt[1]-s.base)/(s.top-s.base),0,1),E=Wr(.32+.68*(.55*Wr(nt,0,1)+.45*yt),.25,1);return[E,E,E]}),et=[[m+.01,b+.01],[m+.49,b+.01],[m+.49,b+.49],[m+.01,b+.49]],_t=Ct.map(Lt=>Wr(Lt[1],.2,1));d(Ct[0],Ct[1],Ct[2],G[0],G[1],G[2],et[0],et[1],et[2],F[0],F[1],F[2],_t[0],_t[1],_t[2],1),d(Ct[0],Ct[2],Ct[3],G[0],G[2],G[3],et[0],et[2],et[3],F[0],F[2],F[3],_t[0],_t[2],_t[3],1)},I=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),C=e?4:6,P=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[P[0],1,P[2]],.016,.003,C,0,.6);for(let w=0;w<I;w++){let v=w/I,A=s.base+(s.top-s.base)*(1-Math.pow(1-v,1.2))*.95,V=(1-(A-s.base)/(s.top-s.base))*.27+.03,O=w*2.4+r()*.6,U=V*(.5+r()*.5),N=[Math.cos(O)*U+P[0]*A,A,Math.sin(O)*U+P[2]*A];x(N,[Math.cos(O)*.5,.85,Math.sin(O)*.5],(e?.3:.17)*(.8+V*2),1)}}else if(i==="bush")for(let w=0;w<I;w++){let v=r()*6.28,A=r()*1.3,V=.35+r()*.2,O=[Math.cos(v)*Math.cos(A),Math.sin(A),Math.sin(v)*Math.cos(A)];x([O[0]*V,.35+O[1]*V*.7,O[2]*V],O,e?.75:.5,1)}else{let w=s.base+.04+r()*.06,v=[P[0],w,P[2]],A=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],v,A*1.35,A,C,0,.15);let V=[],O=s.lumps+Math.floor(r()*2);for(let U=0;U<O;U++){let N=U/O*6.28+r()*.8,k=r(),X=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),R=s.base+.12+(s.top-s.base-.2)*(i==="beech"?k:.25+k*.6);V.push([Math.cos(N)*X*.7+P[0],R,Math.sin(N)*X*.7+P[2],s.spread*(.3+r()*.16)])}V.push([P[0],s.top-s.spread*.3,P[2],s.spread*.38]);for(let[U,N,k]of V){let X=[v[0]+(U-v[0])*.5+(r()-.5)*.05,v[1]+(N-v[1])*.55,v[2]+(k-v[2])*.5+(r()-.5)*.05];g(v,X,A*.75,A*.5,Math.max(4,C-2),.15,.4),e||g(X,[U*.92,N-.02,k*.92],A*.5,A*.22,4,.4,.7),i==="dead"&&g([U*.92,N-.02,k*.92],[U*1.25+(r()-.5)*.1,N+.1,k*1.25],A*.22,.003,4,.7,.9)}for(let U=0;U<I;U++){let N=V[U%V.length],k=r()*6.28,X=(r()-.3)*1.6,R=N[3]*(.45+.55*Math.sqrt(r())),j=[Math.cos(k)*Math.cos(X),Math.sin(X),Math.sin(k)*Math.cos(X)],ot=[N[0]+j[0]*R,N[1]+j[1]*R*.8,N[2]+j[2]*R],lt=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?x([ot[0]*1.08,ot[1]-.06,ot[2]*1.08],j,lt*.7,2.4,1):x(ot,j,lt,1)}}let L=new Ge;return L.setAttribute("position",new we(o,3)),L.setAttribute("normal",new we(a,3)),L.setAttribute("uv",new we(l,2)),L.setAttribute("color",new we(c,3)),L.setAttribute("wind",new we(h,1)),L.setAttribute("leaf",new we(f,1)),L.computeBoundingSphere(),L}function Cy(i,t,e){let n=new Ze({map:i,vertexColors:!0,roughness:.62,side:tn,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new ve(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var qh=["oak","beech","birch","pine","willow","dead","bush"],Xr=4,fd=2,Iy=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new J(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},Py=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function ud(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new _o({depthPacking:Bh}):new Ze({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:tn});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${qh.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${Py}`).replace("#include <begin_vertex>",`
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
      vCell = vec2(mod(float(fi), ${Xr}.0), floor(float(fi) / ${Xr}.0));
      vTint = tint; vFade = fade;
      vBasis = mat3(normalize(IM[0].xyz), normalize(IM[1].xyz), normalize(IM[2].xyz));`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tImpA, tImpN; uniform float uN;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${Xr}.0 * uN, ${fd}.0 * uN); }
      vec4 impA, impN;`);let c=`
      impA = texture2D(tImpA, impUV(vF01.xy)) * vWt.x + texture2D(tImpA, impUV(vF01.zw)) * vWt.y + texture2D(tImpA, impUV(vF2)) * vWt.z;
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vFade) discard;`;r?l.fragmentShader=l.fragmentShader.replace("#include <alphatest_fragment>",`${c}
        if (impA.a < 0.5) discard;`):l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`${c}
          impN = texture2D(tImpN, impUV(vF01.xy)) * vWt.x + texture2D(tImpN, impUV(vF01.zw)) * vWt.y + texture2D(tImpN, impUV(vF2)) * vWt.z;
          diffuseColor.rgb = impA.rgb / max(impA.a, 1e-3) * mix(vec3(1.0), vTint * 1.4, impN.a);
          diffuseColor.a = impA.a;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          { vec3 nl = normalize(impN.xyz * 2.0 - 1.0);
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function Dy(i,t,{N:e,F:n}){let s=Xr*e*n,r=fd*e*n,o={generateMipmaps:!0,minFilter:Yi,magFilter:ai,depthBuffer:!0},a=new un(s,r,{...o,colorSpace:an}),l=new un(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,x)=>new sn({uniforms:{map:{value:x}},vertexColors:!0,side:tn,vertexShader:c,fragmentShader:M}),f=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,f),d=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,f),p=new ys,y=new Ni(-1,1,1,-1,.01,10),g=[],m={rt:i.getRenderTarget(),color:i.getClearColor(new ve),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=li;let b=performance.now();for(let[M,x,I]of[[a,u,[0,0,0]],[l,d,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new ve(...I),0),i.clear(),qh.forEach((C,P)=>{let w=t.find(k=>k.fam===C).hi;w.computeBoundingSphere();let v=w.boundingSphere,A=v.radius*1.02,V=v.center;g[P]=new ln(V.x,V.y,V.z,A);let O=new Ne(w,x);p.add(O),y.left=-A,y.right=A,y.top=A,y.bottom=-A,y.near=.01,y.far=A*6,y.updateProjectionMatrix();let U=P%Xr,N=Math.floor(P/Xr);for(let k=0;k<e;k++)for(let X=0;X<e;X++){let R=Iy(X/(e-1),k/(e-1)),j=new J(R.z,0,-R.x);j.length()<1e-4&&j.set(1,0,0),j.normalize(),y.up.copy(new J().crossVectors(R,j)),y.position.copy(V).addScaledVector(R,A*3),y.lookAt(V),M.viewport.set((U*e+X)*n,(N*e+k)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(p,y)}p.remove(O)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(m.rt),i.setClearColor(m.color,m.alpha),i.autoClear=m.auto,i.toneMapping=m.tone,u.dispose(),d.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function dd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new Wn(Ry(t?512:1024));c.colorSpace=an,c.anisotropy=4;let h={value:new J},f=Cy(c,r,h),u=new rn,d=[],p=["oak","beech","birch","pine","willow","dead","bush"];for(let z of p)for(let $=0;$<(z==="dead"||z==="bush"?2:3);$++){let Ct=p.indexOf(z)*10+$;d.push({fam:z,map:c,hi:hd(z,Ct,!1,t),lo:hd(z,Ct,!0,t)})}let y=z=>d.map(($,Ct)=>$.fam===z?Ct:-1).filter($=>$>=0),g=[],m=new fn,b=Je(29),M=z=>{let $=Xh[z].tint,Ct=.78+b()*.42,G=(b()-.5)*.18,F=b()<.06?1:0;return[$[0]*Ct*(1+G+F*.6),$[1]*Ct*(1-F*.15),$[2]*Ct*(1-G)]};function x(z,$,Ct,G,F,et=s){let _t=y(z),Lt=_t[Math.floor(b()*_t.length)],nt=z==="bush"?G:Wr(G*1.55+2.5,5,19)*(z==="pine"?1.25:z==="birch"?1.1:1)*(.85+b()*.3),yt=et($,Ct);m.position.set($,yt-.05,-Ct),m.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let E=z==="bush"?1.6+b()*.8:.9+b()*.3;return m.scale.set(nt*E,nt*(z==="bush"?.8:1),nt*E*(.9+b()*.2)),m.updateMatrix(),{id:F,type:"tree",fam:z,kind:Lt,x:$,y:Ct,size:G,H:nt,z:yt,matrix:m.matrix.clone(),tint:M(z),r:nt*.35,blot:0}}i.forEach(([z,$,Ct,G],F)=>{let et=ld(z*.37+$*1.13),_t;o(z,$)&&et<.55?_t="willow":et<.03?_t="dead":G?_t=et<.42?"oak":et<.64?"beech":et<.84?"birch":"pine":_t=et<.45?"oak":et<.75?"beech":et<.9?"pine":"birch",g.push(x(_t,z,$,Ct,`t${F}`))}),n.forEach(([z,$,Ct],G)=>g.push(x("bush",z,$,Ct*1.6,`b${G}`)));let I=[];a&&a.list.forEach(([z,$,Ct],G)=>{let F=ld(z*.11+$*.7);I.push(x(F<.4?"pine":F<.75?"oak":"beech",z,$,Ct,`w${G}`,a.at))});let C=(z,$)=>(z.geometry.setAttribute("tint",new Qi(new Float32Array($*3),3)),z.geometry.setAttribute("fade",new Qi(new Float32Array($).fill(1),1)),z.count=0,z.frustumCulled=!1,z.userData.items=[],u.add(z),z),P=z=>g.filter($=>$.kind===z).length+64,L=d.map((z,$)=>{let Ct=G=>{let F=P($),et=C(new Gn(G,f,F),F);return et.castShadow=!0,et.receiveShadow=!0,et};return{hi:Ct(z.hi.clone()),lo:Ct(z.lo.clone())}}),w=null,v=null,A=t?150:230,V=t?260:420,O=30,U=new ks,N=new Oe,k=new ji,X={p:new J(1e9,0,0),q:new Li},R=!0,j=l,ot=(z,$,Ct)=>{let G=z.count++;z.instanceMatrix.array.set($.matrix.elements,G*16),z.geometry.attributes.tint.array.set($.tint,G*3),z.geometry.attributes.fade.array[G]=Ct,z.geometry.attributes.fam&&(z.geometry.attributes.fam.array[G]=qh.indexOf($.fam)),z.userData.items.push($)};function lt(z){N.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),U.setFromProjectionMatrix(N);let $=[...L.flatMap(et=>[et.hi,et.lo]),...w?[w]:[]];for(let et of $)et.count=0,et.userData.items.length=0;let Ct=z.position,G=w&&j,F=(et,_t)=>{if(et.edit?.del)return;let Lt=et.matrix.elements;if(k.center.set(Lt[12],Lt[13]+et.H*.5,Lt[14]),k.radius=et.H*.7+10,!U.intersectsSphere(k))return;let nt=Ct.distanceTo(k.center);if(_t){G&&ot(w,et,1);return}nt<A?ot(L[et.kind].hi,et,1):(!G||nt<V)&&ot(L[et.kind].lo,et,G&&nt>V-O?(V-nt)/O:1),G&&nt>V-O&&ot(w,et,nt<V?1-(V-nt)/O:1)};for(let et of g)F(et,!1);for(let et of I)F(et,!0);for(let et of $){et.instanceMatrix.needsUpdate=!0;for(let _t of["tint","fade","fam"])et.geometry.attributes[_t]&&(et.geometry.attributes[_t].needsUpdate=!0);et.visible=et.count>0}X.p.copy(Ct),X.q.copy(z.quaternion),R=!1}let At=0,Dt={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:f,stats:Dt,lod(z){h.value.copy(e).transformDirection(z.matrixWorldInverse);let $=z.position.distanceTo(X.p)>Math.max(4,z.position.y*.04)||1-Math.abs(z.quaternion.dot(X.q))>4e-4;(R||$)&&lt(z)},bake(z){if(v||!l)return;v=Dy(z,d,t?{N:8,F:64}:{N:8,F:96});let $=g.length+I.length+64;w=C(new Gn(new Vn(1,1),ud(v.atlasA,v.atlasN,8,v.boxes,r,!1),$),$),w.geometry.setAttribute("fam",new Qi(new Float32Array($),1)),w.customDepthMaterial=ud(v.atlasA,v.atlasN,8,v.boxes,r,!0),w.castShadow=!0,w.receiveShadow=!0,Dt.impostorMs=Math.round(v.ms),Dt.impostorBytes=Math.round(v.bytes),Dt.atlas=v.size,R=!0},setImpostors(z){j=z,R=!0},get baked(){return!!v},dirty(){R=!0},pickables(){return L.flatMap(z=>[z.hi,z.lo]).filter(z=>z.count>0)},add(z,$,Ct,G){let F=G?G.fam:z.startsWith("tree:")?z.slice(5):z==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],et=x(F,$,Ct,G?G.size:F==="bush"?2:6,`ta${At++}`);return G&&(et.kind=G.kind,et.tint=G.tint.slice()),g.filter(_t=>_t.kind===et.kind).length+1>=L[et.kind].hi.instanceMatrix.count?null:(g.push(et),R=!0,et)}}}var pd=i=>i*i*(3-2*i);function Ly(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=pd(i-s),a=pd(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var Yh=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*Ly(i*r,t*r,o),r*=2.03,s*=.5;return n};function md({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new rn,o=i*.92,a=9e3,l=t?48:80,c=t?96:160,h=I=>o*2.1+Math.sin(I*3)*160+Math.sin(I*7+1.3)*70,f=(I,C)=>{let P=Math.hypot(I,C),L=Yh(I/900,C/900)*150+Yh(I/230+7,C/230)*40,w=Math.max(0,(P-1500)/6e3)*380,v=Math.abs(P-h(Math.atan2(C,I))),A=Math.exp(-((v/220)**2))*70,V=Math.min(1,Math.max(0,(P-o)/300));return s-30+(L-60-A)*(.35+.65*V)+w},u=[],d=[];for(let I=0;I<=l;I++){let C=I/l,P=o*.35,L=P*Math.pow(a/P,C*C*.4+C*.6);for(let w=0;w<=c;w++){let v=w/c*Math.PI*2,A=Math.cos(v)*L,V=Math.sin(v)*L;u.push(A,f(A,V),-V)}}for(let I=0;I<l;I++)for(let C=0;C<c;C++){let P=I*(c+1)+C,L=P+c+1;d.push(P,L,P+1,P+1,L,L+1)}let p=new Ge;p.setAttribute("position",new we(u,3)),p.setIndex(d),p.computeVertexNormals();let y={tNoise:{value:e},...n},g=new Ze({roughness:1,color:16777215});g.customProgramCacheKey=()=>"wild",g.onBeforeCompile=I=>{Object.assign(I.uniforms,y),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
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
      }`)};let m=new Ne(p,g);m.receiveShadow=!1,r.add(m);let b=[];{let I=Je(55),C=t?2500:7e3;for(let P=0;P<C*3&&b.length<C;P++){let L=I()*Math.PI*2,w=o+30+Math.pow(I(),1.7)*1300,v=Math.cos(L)*w,A=Math.sin(L)*w;Yh(v/400,A/400,3)<.42||b.push([v,A,7+I()*7])}}{let I=[];for(let A=0;A<=360;A++){let V=A/360*Math.PI*2,O=h(V);I.push([Math.cos(V)*O,Math.sin(V)*O])}let P=[];for(let A=0;A<I.length-1;A++){let[V,O]=I[A],[U,N]=I[A+1],k=Math.hypot(U-V,N-O),X=-(N-O)/k,R=(U-V)/k,j=f(V,O)+3,ot=f(U,N)+3,lt=[[V-X*9,O-R*9,j],[V+X*9,O+R*9,j],[U+X*9,N+R*9,ot],[U-X*9,N-R*9,ot]];for(let At of[0,2,1,0,3,2])P.push(lt[At][0],lt[At][2],-lt[At][1])}let L=new Ge;L.setAttribute("position",new we(P,3));let w=new Float32Array(P.length);for(let A=1;A<w.length;A+=3)w[A]=1;L.setAttribute("normal",new nn(w,3));let v=new Ze({color:3820104,roughness:.22,metalness:.1,envMapIntensity:1.1,side:tn});r.add(new Ne(L,v))}let M={tNoise:{value:e},uTime:n.uTime,uColor:{value:new ve(14208962)},uFog:{value:1},uR0:{value:o}},x=new sn({uniforms:M,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1400.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 520.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w);
        float a = smoothstep(0.3, 0.95, n) * smoothstep(uR0 * 1.02, uR0 * 1.35, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.32 * uFog);
      }`});for(let I of[s-55,s-25]){let C=new Ne(new Vs(o,a*.95,96,1),x);C.rotation.x=-Math.PI/2,C.position.y=I,C.renderOrder=2,r.add(C)}return{group:r,height:f,trees:b,mist:M}}var Qt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Bi=(i,t,e)=>Math.max(t,Math.min(e,i)),qr=(i,t,e)=>i+(t-i)*e,Fi=i=>i*Math.PI/180,ei=0,qt=(i,t,e)=>[i,e+ei,-t],ee=(i,t=1)=>{let e=new ve(i);return[e.r*t,e.g*t,e.b*t]},Uy=(i,t,e)=>[qr(i[0],t[0],e),qr(i[1],t[1],e),qr(i[2],t[2],e)],Te=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ni=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},Lo=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},Ny={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function _d(i=""){let t={};return Promise.all(Object.entries(Ny).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var ui={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function Fy(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(ni(o.p));for(let c=0;c<o.p.length-1;c++)Fn(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=es(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*Qt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function By(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(ni(s.p)));return e.length?es(e,n):null}function Oy(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(p,y,g,m)=>{g=Bi(g,0,y-1.001),m=Bi(m,0,y-1.001);let b=Math.floor(g),M=Math.floor(m),x=g-b,I=m-M,C=M*y+b;return(p[C]*(1-x)+p[C+1]*x)*(1-I)+(p[C+y]*(1-x)+p[C+y+1]*x)*I},c=()=>0;if(n){let p=n.n,y=n.step,g=new Float32Array(p*p),m=new Float32Array(p*p);for(let M=0;M<p*p;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let x=0;x<p;x++)for(let I=0;I<p;I++){let C=0,P=0;for(let L=-1;L<=1;L++)for(let w=-1;w<=1;w++){let v=I+w,A=x+L;v>=0&&A>=0&&v<p&&A<p&&(C+=g[A*p+v],P++)}m[x*p+I]=C/P}[g,m]=[m,g]}let b=l(g,p,(p-1)/2,(p-1)/2);c=(M,x)=>(l(g,p,(M+s)/y,(x+s)/y)-b)*t}let h=(p,y,g,m)=>{for(let b=0;b<p.length-1;b++){let[M,x]=p[b],[I,C]=p[b+1],P=y/2+m,L=Math.max(0,Math.floor((Math.min(M,I)-P+s)/r)),w=Math.min(o-1,Math.ceil((Math.max(M,I)+P+s)/r)),v=Math.max(0,Math.floor((Math.min(x,C)-P+s)/r)),A=Math.min(o-1,Math.ceil((Math.max(x,C)+P+s)/r));for(let V=v;V<=A;V++)for(let O=L;O<=w;O++){let U=Fn(-s+O*r,-s+V*r,M,x,I,C);if(U>=P)continue;let N=U<y/2?1:1-(U-y/2)/m,k=N*N*(3-2*N),X=V*o+O;g*k>a[X]&&(a[X]=g*k)}}};for(let p of i.waterLines||[])h(p.p,p.w+1,1.5,6);for(let p of[...i.water||[],...i.pools||[]])for(let y of p){h(y,1,.9,3);let g=1e9,m=1e9,b=-1e9,M=-1e9;for(let[x,I]of y)g=Math.min(g,x),b=Math.max(b,x),m=Math.min(m,I),M=Math.max(M,I);for(let x=m;x<=M;x+=r)for(let I=g;I<=b;I+=r)if(Jh(y,I,x)){let C=Math.round((x+s)/r)*o+Math.round((I+s)/r);C>=0&&C<a.length&&(a[C]=Math.max(a[C],1.2))}}for(let p of i.lines)p.k!=="trail"&&h(p.p,p.w,.12,1.5);let f=(p,y)=>c(p,y)-l(a,o,(p+s)/r,(y+s)/r);if(!e)return{at:f,flat:!n};let u=1e9;for(let p=0;p<e.length;p++)u=Math.min(u,Fn(0,0,...e[p],...e[(p+1)%e.length]));return{at:(p,y)=>{let g=f(p,y);if(Math.hypot(p,y)<u-8)return g;let m=Zh(e,p,y);if(m>-5)return g;let b=Math.sin(p*.031+y*.017)*Math.sin(y*.027-p*.013),M=Math.sin(p*.09+1)*Math.sin(y*.083+2),x=Math.max(0,-m-5+b*10+M*4),I=Math.min(1,x/60),C=I*5+M*.3,P=C-Math.floor(C),L=(Math.floor(C)+gd(.5,1,P))/5,w=Math.min(1,L*.7+I*.3),v=gd(0,.08,I)*w,A=(Math.sin(p*.13+y*.05)*Math.sin(y*.11-p*.04)+.5*Math.sin(p*.41)*Math.sin(y*.37))*5;return g-v*(150+A*2)-Math.min(x,4)*.6+A*v-Math.min(140,Math.max(0,x-58)*1.5)},flat:!n,floor:-150}}var gd=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function ns(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Oi(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new Wn(i):new Mn(i);return e&&(s.colorSpace=an),t&&(s.wrapS=s.wrapT=gs),s.anisotropy=n,s.needsUpdate=!0,s}function ky(i=256,t=9){let e=ns(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=Je(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,f)=>{let u=h/i*l,d=f/i*l,p=Math.floor(u),y=Math.floor(d),g=u-p,m=d-y,b=(I,C)=>c[(C%l+l)%l*l+(I%l+l)%l],M=g*g*(3-2*g),x=m*m*(3-2*m);return qr(qr(b(p,y),b(p+1,y),M),qr(b(p,y+1),b(p+1,y+1),M),x)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let f=0;f<3;f++){let[u,d,p]=a[f];s.data[h+f]=Bi((u(c,l)*.55+d(c,l)*.3+p(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}function zy(i,t){let s=ns(512,512),r=s.getContext("2d"),o=Je(i.length*7+3),a=(u,d,p,y=1)=>{if(u){r.globalAlpha=y;for(let g=0;g<512;g+=p)for(let m=0;m<512;m+=d)r.drawImage(u,m,g,d,p);r.globalAlpha=1}},l=[],c=(u,d,p,y,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-p/2-4,d-y/2-4,p+8,y+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-p/2,d+y/2),r.lineTo(u-p/2,d-y/2+p/2),r.arc(u,d-y/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+y/2)):r.rect(u-p/2,d-y/2,p,y),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,d-y/2,3,y),r.fillRect(u-p/2,d-1.5,p,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-p/2-6,d+y/2+2,p+12,5),!g&&o()<.7){let m=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=m,r.fillRect(u-p/2-4-p*.48,d-y/2-2,p*.46,y+4),r.fillRect(u+p/2+4,d-y/2-2,p*.46,y+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-p/2-4-p*.48,u+p/2+4])for(let M=1;M<4;M++)r.fillRect(b,d-y/2+M*y/4,p*.46,2)}l.push([u,d,p,y,g])},h=(u,d,p)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-d/2-4,512-p-4,d+8,p+4),r.fillStyle="#4a3424",r.fillRect(u-d/2,512-p,d,p),r.fillStyle="rgba(0,0,0,0.3)";for(let y=1;y<4;y++)r.fillRect(u-d/2+y*d/4,512-p,2,p);r.fillStyle="#1c1814",r.fillRect(u+d/4,512-p/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let d=0;d<1800;d++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(d,p,y,g,m)=>{r.strokeStyle="#2e2219",r.lineWidth=m,r.beginPath(),r.moveTo(d,p),r.lineTo(y,g),r.stroke()};for(let d of[0,256]){for(let y of[5,128,256,384,507])u(y,d,y,d+256,10);u(0,d+5,512,d+5,11),u(0,d+168,512,d+168,9),u(0,d+251,512,d+251,11);let p=d?1:-1;for(let[y,g]of[[5,128],[256,384]])u(p>0?y:g,d+168,p>0?g:y,d+8,7);for(let[y,g]of[[128,256],[507,384]])u(y,d+168,g,d+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let d=0;d<768;d+=256)r.drawImage(t.wood,d-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let d=o()*512,p=4+o()*26,y=o()<.5?0:256,g=r.createLinearGradient(0,y,0,y+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(d,y,p,200)}let f=r.createLinearGradient(0,422,0,512);f.addColorStop(0,"rgba(40,32,22,0)"),f.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=f,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,d,p,y,g]of l)r.beginPath(),g?(r.moveTo(u-p/2,d+y/2),r.lineTo(u-p/2,d-y/2+p/2),r.arc(u,d-y/2+p/2,p/2,Math.PI,0),r.lineTo(u+p/2,d+y/2)):r.rect(u-p/2+2,d-y/2+2,p-4,y-4),r.fill();return r.restore(),s}function Hy(i){let t=ns(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function Vy(i,t){let s=ns(256,128),r=s.getContext("2d"),o=h=>`#${new ve(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(ui.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(ui.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(ui.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let f=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);f.addColorStop(0,"rgba(255,236,190,1)"),f.addColorStop(.08,"rgba(255,214,150,0.85)"),f.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=f,r.fillRect(0,0,256,128)}return s}var ul=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let f=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=n[0]-t[0],y=n[1]-t[1],g=n[2]-t[2],m=u*g-d*y,b=d*p-f*g,M=f*y-u*p;if(!s){let x=Math.hypot(m,b,M)||1;s=[m/x,b/x,M/x],s[1]<-.01&&(s=s.map(I=>-I))}m*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,f=h,u=h,d=h){this.tri(t,e,n,r,o,a,l,h,f,u),this.tri(t,n,s,r,o,l,c,h,u,d)}box(t,e,n,s,r,o,a,l,c=l,h=1){let f=Math.cos(a),u=Math.sin(a),d=-u,p=f,y=(m,b,M)=>qt(t+f*m+d*b,e+u*m+p*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let m=0;m<4;m++){let[b,M]=g[m],[x,I]=g[(m+1)%4],C=(b+x)/2,P=(M+I)/2,L=Math.hypot(C,P),w=[(f*C+d*P)/L,0,-(u*C+p*P)/L],v=Math.hypot(x-b,I-M)/h,A=(s-n)/h;this.quad(y(b,M,n),y(x,I,n),y(x,I,s),y(b,M,s),w,[0,0],[v,0],[v,A],[0,A],Te(l,.8),Te(l,.8),l,l)}this.quad(y(-r,-o,s),y(r,-o,s),y(r,o,s),y(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new Ge;return t.setAttribute("position",new we(this.pos,3)),t.setAttribute("normal",new we(this.nor,3)),t.setAttribute("uv",new we(this.uv,2)),t.setAttribute("color",new we(this.col,3)),t}mesh(t){let e=new Ne(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},Gy=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],$h=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function Uo(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...Gy).replace($h[0],i.isMeshBasicMaterial?$h[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):$h[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var Md=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function qs(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return Uo(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin;"+Md,...a?{"=map_fragment":`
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
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function Wy(i,t){let e=t||i.boundary;if(e&&e.length>2)return ni([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function Zh(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,Fn(t,e,a,l,c,h))}return s?n:-n}function Xy(i,t={}){let e=[],n=(i.waterLines||[]).map(s=>({...s}));return i.lines.forEach((s,r)=>{let o=t[r];if(!o?.del){if(o?.k==="water"){n.push({p:s.p,w:Math.max(2.5,(o.w??s.w)*.7),i:r});return}e.push({...s,w:o?.w??s.w,i:r})}}),{...i,lines:e,waterLines:n}}function bd(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=Xy(i,r.roads),a=o.half,l=new rn,c=Je(21),h=Wy(o,t.boundary),f=Oy(o,{exaggerate:t.exaggerate??1,area:h}),u=f.at,d=(_,B,W=0)=>Zh(h,_,B)>W,p=t.landmark??Fy(o,t.centre||[0,0]),y=t.sunAzimuth??235,g=t.sunElevation??ui.elevation,m=new J(Math.sin(Fi(y))*Math.cos(Fi(g)),Math.sin(Fi(g)),-Math.cos(Fi(y))*Math.cos(Fi(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=Oi(ky(),{srgb:!1,aniso:1}),x=new zn(a),I=new zn(a),C=[],P=[],L=[],w=[],v=[],A=new zn(a);for(let _ of o.wood)A.fill(_);{let _=new zn(a);_.fill([h]);for(let B=0;B<x.d.length;B++)_.d[B]||(x.d[B]=1);x.stroke(h,11,!0)}let V=(_,B=!0)=>e[_]?Oi(e[_],{repeat:B}):null,O=_=>e[_]?Oi(e[_],{srgb:!1}):null,U={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1}},N={};for(let _ of["timber","stone","plank"])N[_]=qs(new Ze({map:Oi(zy(_,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U});let k={clay:qs(new Ze({map:V("clay"),normalMap:O("clayN"),normalScale:new Ht(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U,noTile:!0}),slate:qs(new Ze({map:V("slate"),normalMap:O("slateN"),normalScale:new Ht(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U,noTile:!0})},X=qs(new Ze({map:Oi(Hy(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U}),R=qs(new Ze({map:V("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U,noTile:!0}),j=Uo(new xn({vertexColors:!0,toneMapped:!1}),U,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),ot=["timber","stone","plank","clay","slate","trim","masonry","glow"],lt=_=>_ in N?N[_]:_ in k?k[_]:_==="trim"?X:_==="glow"?j:R,At=128,Dt=new Map,z=[],$=new Map,Ct=()=>Object.fromEntries(ot.map(_=>[_,new ul])),G=(_,B)=>{let W=`${Math.floor(_/At)}:${Math.floor(B/At)}`;return Dt.has(W)||Dt.set(W,Ct()),Dt.get(W)},F=null,et=null;function _t(_,B,W,q,pt,at,rt){F=rt||G(W,q);let it=u(W,q),Tt=it;for(let[H,tt]of at||[]){let Q=u(H,tt);it=Math.max(it,Q),Tt=Math.min(Tt,Q)}return ei=it,et={id:_,type:B,x:W,y:q,r:pt,z:it,drop:Tt-it,T:F,start:ot.map(H=>F[H].pos.length/3)},b.types[B]=(b.types[B]||0)+1,et}function Lt(_={}){let B=Object.assign(et,_);return B.end=ot.map(W=>B.T[W].pos.length/3),z.push(B),$.set(B.id,B),et=null,ei=0,B}let nt=6.4,yt=6.4,E=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(_=>ee(_,1)),Ut=[16777215,15260875,13682876,15786184,13156532].map(_=>ee(_)),xt=[16777215,14206124,12101780,10128508].map(_=>ee(_)),wt=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],Rt=[[.85,.86,.9],[.7,.72,.77],[.6,.6,.6],[.8,.76,.72],[.55,.58,.62]],ut=(_,B)=>_[Math.floor(B*_.length)%_.length],vt=ee(13486271),T=ee(1183500),S=ee(13616046);function Z(_,B,W,q,pt=0,at={}){let rt=_.length-1,it=ni(_)>0?1:-1,Tt=F[W],H=at.jetty?Math.min(3,B-1.4):0,tt=H?xd(_,.42):_,Q=Mt=>Mt/Math.max(yt,B+.1),Y=Math.min(0,at.drop??et?.drop??0)-.25,ct=(Mt,Bt,Xt,Ot,Nt,It)=>{let kt=pt;for(let ne=0;ne<rt;ne++){let[zt,Yt]=Mt[ne],[ge,me]=Mt[ne+1],pe=Math.hypot(ge-zt,me-Yt);if(pe<.1)continue;let xe=(me-Yt)/pe*it,Zt=-(ge-zt)/pe*it,ie=kt/nt,le=(kt+pe)/nt;if(Tt.quad(qt(zt,Yt,Bt),qt(ge,me,Bt),qt(ge,me,Xt),qt(zt,Yt,Xt),[xe,0,-Zt],[ie,Q(Bt)],[le,Q(Bt)],[le,Q(Xt)],[ie,Q(Xt)],Ot,Ot,Nt,Nt),It){let Ee=W==="stone"?.02:.07,Se=W==="stone"?.25:.6;F.masonry.quad(qt(zt+xe*Ee,Yt+Zt*Ee,Y),qt(ge+xe*Ee,me+Zt*Ee,Y),qt(ge+xe*Ee,me+Zt*Ee,Se),qt(zt+xe*Ee,Yt+Zt*Ee,Se),[xe,0,-Zt],[kt/2,Y/2],[(kt+pe)/2,Y/2],[(kt+pe)/2,Se/2],[kt/2,Se/2],ee(6971476),ee(6971476),ee(10523780),ee(10523780))}kt+=pe}},K=Te(q,.5),ht=Te(q,.97),gt=Te(q,.78);if(H){ct(_,0,1,K,ht,!0),ct(_,1,H,ht,Te(q,.8)),ct(tt,H,B,Te(q,.95),gt);for(let Mt=0;Mt<rt;Mt++){let Bt=_[Mt],Xt=_[Mt+1],Ot=tt[Mt],Nt=tt[Mt+1],It=Math.hypot(Xt[0]-Bt[0],Xt[1]-Bt[1]);if(It<.1)continue;let kt=(Xt[1]-Bt[1])/It*it,ne=-(Xt[0]-Bt[0])/It*it;F.trim.quad(qt(Bt[0],Bt[1],H),qt(Xt[0],Xt[1],H),qt(Nt[0],Nt[1],H),qt(Ot[0],Ot[1],H),[0,-1,0],[0,0],[It/1.5,0],[It/1.5,.2],[0,.2],ee(2760728)),F.trim.quad(qt(Ot[0]+kt*.03,Ot[1]+ne*.03,H-.02),qt(Nt[0]+kt*.03,Nt[1]+ne*.03,H-.02),qt(Nt[0]+kt*.03,Nt[1]+ne*.03,H+.3),qt(Ot[0]+kt*.03,Ot[1]+ne*.03,H+.3),[kt,0,-ne],[0,0],[It/1.5,0],[It/1.5,.15],[0,.15],ee(4864040))}}else ct(_,0,1,K,ht,!0),ct(_,1,B,ht,gt);at.quoins&&bt(_,B,it)}function bt(_,B,W){let q=_.length-1;for(let pt=0;pt<q;pt++){let at=_[pt],rt=_[(pt-1+q)%q],it=_[pt+1],Tt=[rt[0]-at[0],rt[1]-at[1]],H=[it[0]-at[0],it[1]-at[1]],tt=Math.hypot(...Tt),Q=Math.hypot(...H);if(!(tt<1.5||Q<1.5||Math.abs((Tt[0]*H[0]+Tt[1]*H[1])/(tt*Q))>.5))for(let[Y,ct,K,ht]of[[Tt,tt,rt,at],[H,Q,at,it]]){let gt=(ht[1]-K[1])/ct*W,Mt=-(ht[0]-K[0])/ct*W,Bt=Y[0]/ct,Xt=Y[1]/ct,Ot=0;for(let Nt=.6;Nt<B-.3;Nt+=.34,Ot++){let It=(Ot%2?.32:.6)*(.9+Qt(pt+Nt)*.2),kt=at[0]+gt*.035,ne=at[1]+Mt*.035,zt=Te(ee(14866112),.85+Qt(Nt*7+pt)*.25);F.masonry.quad(qt(kt,ne,Nt),qt(kt+Bt*It,ne+Xt*It,Nt),qt(kt+Bt*It,ne+Xt*It,Nt+.3),qt(kt,ne,Nt+.3),[gt,0,-Mt],[0,Nt/2],[It/2,Nt/2],[It/2,(Nt+.3)/2],[0,(Nt+.3)/2],zt)}}}}function St(_){let[B,W]=_.c,[q,pt]=_.u,at=-pt,rt=q,it=(Yt,ge,me)=>qt(B+q*Yt+at*ge,W+pt*Yt+rt*ge,me),Tt=F[_.mat],H=_.mat==="clay"?2.6:2.2,tt=_.seed??0,Q=_.eave+_.rise,Y=_.oe??.5,ct=_.og??.3,K=_.eave-_.rise*Y/_.b,ht=_.b+Y,gt=_.a+ct,Mt=Math.hypot(ht,Q-K),Bt=Te(_.tint,.8),Xt=_.tint,Ot=_.hip?Math.max(0,gt-ht):gt,Nt=Math.max(1,Math.min(6,Math.round(gt/2.2))),It=_.sag??0,kt=Yt=>Q-It*Math.sin(Math.PI*Yt),ne=Yt=>K-It*.35*Math.sin(Math.PI*Yt);for(let Yt of[1,-1]){for(let ge=0;ge<Nt;ge++){let me=ge/Nt,pe=(ge+1)/Nt,xe=-gt+2*gt*me,Zt=-gt+2*gt*pe,ie=xe*Ot/gt,le=Zt*Ot/gt,Ee=.86+.28*Qt(tt*3.7+ge*5.1+Yt),Se=.94+.12*Qt(tt+ge*1.9-Yt),Jt=[Bt[0]*Ee*Se,Bt[1]*Ee,Bt[2]*Ee/Se],Le=[Xt[0]*Ee*Se,Xt[1]*Ee,Xt[2]*Ee/Se];Tt.quad(it(xe,Yt*ht,ne(me)),it(Zt,Yt*ht,ne(pe)),it(le,0,kt(pe)),it(ie,0,kt(me)),null,[xe/H,0],[Zt/H,0],[le/H,Mt/H],[ie/H,Mt/H],Jt,Jt,Le,Le)}F.trim.quad(it(-gt,Yt*ht,K),it(gt,Yt*ht,K),it(gt,Yt*ht,K-.22),it(-gt,Yt*ht,K-.22),[at*Yt,0,-rt*Yt],[0,0],[2*gt/1.5,0],[2*gt/1.5,.15],[0,.15],ee(4864556))}if(_.hip){let Yt=Math.hypot(gt-Ot,Q-K);for(let me of[1,-1])Tt.tri(it(me*gt,-ht,K),it(me*gt,ht,K),it(me*Ot,0,Q),null,[-ht/H,0],[ht/H,0],[0,Yt/H],Bt,Bt,Xt);let ge=Te(_.tint,.62);for(let me of[1,-1])for(let pe of[1,-1]){let xe=it(me*Ot,0,Q+.08),Zt=it(me*gt,pe*ht,K+.06),ie=[at*.12,0,-rt*.12];Tt.quad([xe[0]-ie[0],xe[1],xe[2]-ie[2]],[xe[0]+ie[0],xe[1],xe[2]+ie[2]],[Zt[0]+ie[0],Zt[1],Zt[2]+ie[2]],[Zt[0]-ie[0],Zt[1],Zt[2]-ie[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],ge)}}else for(let Yt of[1,-1]){let ge=F[_.wall],me=Yt*_.a,pe=.56;ge.tri(it(me,-_.b,_.eave),it(me,_.b,_.eave),it(me,0,Q-.05),[q*Yt,0,-pt*Yt],[0,pe],[2*_.b/nt,pe],[_.b/nt,Math.min(.98,pe+(Q-_.eave)/yt)],_.gable,_.gable,Te(_.gable,1.05));for(let xe of[1,-1])F.trim.quad(it(Yt*gt,xe*ht,K),it(Yt*gt,0,Q),it(Yt*gt,0,Q-.25),it(Yt*gt,xe*ht,K-.25),[q*Yt,0,-pt*Yt],[0,0],[1,0],[1,.1],[0,.1],ee(4075556))}if(Ot>.3){let Yt=Te(_.tint,.62);for(let ge=0;ge<Nt;ge++){let me=ge/Nt,pe=(ge+1)/Nt,xe=(-gt+2*gt*me)*Ot/gt,Zt=(-gt+2*gt*pe)*Ot/gt;for(let ie of[1,-1])Tt.quad(it(xe,0,kt(me)+.12),it(Zt,0,kt(pe)+.12),it(Zt,ie*.22,kt(pe)-.06),it(xe,ie*.22,kt(me)-.06),null,[0,.1],[(Zt-xe)/H,.1],[(Zt-xe)/H,.18],[0,.18],Yt)}}let zt=Yt=>Q-(Q-_.eave)*Yt/_.b;for(let Yt of _.dormers||[]){let{s:ge,side:me}=Yt,pe=.75,xe=_.b*.72,Zt=zt(xe)-.1,ie=Zt+1.15,le=ie+.62;if(le>Q-.3)continue;let Ee=(Q-le)*_.b/(Q-_.eave),Se=(Q-ie)*_.b/(Q-_.eave),Jt=(ce,Ce,mn)=>it(ge+ce,me*Ce,mn),Le=Uy(_.gable,[.3,.25,.2],.25);F.trim.quad(Jt(-pe,xe,Zt),Jt(pe,xe,Zt),Jt(pe,xe,ie),Jt(-pe,xe,ie),[at*me,0,-rt*me],[0,0],[1,0],[1,.7],[0,.7],Le),F.trim.tri(Jt(-pe,xe,ie),Jt(pe,xe,ie),Jt(0,xe,le),[at*me,0,-rt*me],[0,0],[1,0],[.5,.4],Le),F.glow.quad(Jt(-pe*.55,xe+.02,Zt+.2),Jt(pe*.55,xe+.02,Zt+.2),Jt(pe*.55,xe+.02,ie-.15),Jt(-pe*.55,xe+.02,ie-.15),[at*me,0,-rt*me],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let ce of[1,-1])F.trim.tri(Jt(ce*pe,xe,Zt),Jt(ce*pe,xe,ie),Jt(ce*pe,Se,ie),[q*ce,0,-pt*ce],[0,0],[0,.5],[.8,.5],Te(Le,.8));for(let ce of[1,-1])Tt.quad(Jt(ce*(pe+.18),xe+.18,ie-.1),Jt(0,xe+.18,le+.04),Jt(0,Ee,le+.04),Jt(ce*(pe+.18),Ee,ie-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],Te(_.tint,.92))}for(let Yt of _.chimneys||[]){let ge=Yt.t,me=zt(Math.abs(ge))-.6,pe=Q+.9+Yt.up,xe=Yt.big?.7:.42,Zt=B+q*Yt.s+at*ge,ie=W+pt*Yt.s+rt*ge;F.masonry.box(Zt,ie,me,pe,xe,xe*.8,Math.atan2(pt,q),ee(11839638),ee(3814448),1.6),F.masonry.box(Zt,ie,pe,pe+.14,xe+.08,xe*.8+.08,Math.atan2(pt,q),ee(9076848),ee(2499102),1.6),w.push({x:Zt,y:ie,z:pe+.2+ei,owner:et?.id,dark:!!Yt.big})}}function dt(_,B,W,q,pt={}){let at=pt.sides||14,rt=F.masonry,it=Math.min(0,et?.drop??0)-.5,Tt=pt.tint||vt;for(let H=0;H<at;H++){let tt=H/at*Math.PI*2,Q=(H+1)/at*Math.PI*2,Y=(tt+Q)/2,ct=(ht,gt,Mt=1)=>qt(_+Math.cos(ht)*W*Mt,B+Math.sin(ht)*W*Mt,gt),K=W*2*Math.PI/at/3;if(rt.quad(ct(tt,it),ct(Q,it),ct(Q,q),ct(tt,q),[Math.cos(Y),0,-Math.sin(Y)],[H*K,it/3],[(H+1)*K,it/3],[(H+1)*K,q/3],[H*K,q/3],Te(Tt,.55),Te(Tt,.55),Tt,Tt),pt.slits&&H%3===0)for(let ht of pt.slits)F.glow.quad(ct(Y-.04,ht,1.01),ct(Y+.04,ht,1.01),ct(Y+.04,ht+1.1,1.01),ct(Y-.04,ht+1.1,1.01),[Math.cos(Y),0,-Math.sin(Y)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(pt.cone){let H=pt.cone,tt=1.18,Q=pt.coneMat||"slate",Y=pt.coneTint||[.6,.6,.66];for(let ct=0;ct<at;ct++){let K=ct/at*Math.PI*2,ht=(ct+1)/at*Math.PI*2;F[Q].tri(qt(_+Math.cos(K)*W*tt,B+Math.sin(K)*W*tt,q-.3),qt(_+Math.cos(ht)*W*tt,B+Math.sin(ht)*W*tt,q-.3),qt(_,B,q+H),null,[ct*.6,0],[(ct+1)*.6,0],[(ct+.5)*.6,H/2],Te(Y,.8),Te(Y,.8),Y)}F.trim.box(_,B,q+H,q+H+1.2,.05,.05,0,ee(2762274))}else{rt.box(_,B,q,q+.3,W+.35,W+.35,0,ee(11576464),ee(9076848),1.6);let H=Math.max(8,Math.round(W*2*Math.PI/1.9));for(let tt=0;tt<H;tt+=2){let Q=tt/H*Math.PI*2;rt.box(_+Math.cos(Q)*(W+.05),B+Math.sin(Q)*(W+.05),q+.3,q+1.5,.45,.35,Q+Math.PI/2,Te(Tt,.95),Te(Tt,.8),1.6)}}}let Wt=(_,B,W,q,pt,at="lamp")=>v.push({x:_,y:B,z:W+ei,c:q,s:pt,kind:at,owner:et?.id});function $t(_,B,W,q){let[pt,at]=B.u,rt=-at,it=pt,Tt=(tt,Q)=>[B.c[0]+pt*tt+rt*Q,B.c[1]+at*tt+it*Q],H=Qt(q*2.2)<.5?1:-1;if(_==="tavern"){let[tt,Q]=Tt(B.a*.6,H*(B.b+.1)),[Y,ct]=Tt(B.a*.6,H*(B.b+1.4));F.trim.quad(qt(tt,Q,3.25),qt(Y,ct,3.25),qt(Y,ct,3.33),qt(tt,Q,3.33),[pt,0,-at],[0,0],[.5,0],[.5,.05],[0,.05],ee(1709844));let[K,ht]=Tt(B.a*.6,H*(B.b+1));F.trim.box(K,ht,2.25,3.2,.04,.45,Math.atan2(at,pt),ee(6965802),ee(6965802),.5),F.glow.box(K,ht,2.4,2.75,.06,.2,Math.atan2(at,pt),[.8,.6,.15]);let[gt,Mt]=Tt(-B.a*.3,H*(B.b+.35));F.glow.box(gt,Mt,2.4,2.75,.13,.13,0,[1.4,.9,.4]),Wt(gt,Mt,2.6,[1,.62,.3],4.5);let[Bt,Xt]=Tt(-B.a*.1,H*(B.b+.8));F.trim.box(Bt,Xt,0,.45,1.2,.2,Math.atan2(at,pt),ee(5914672),ee(8018496),.6)}else if(_==="smithy"){let[tt,Q]=Tt(B.a*.2,H*(B.b+.05)),Y=(ht,gt,Mt)=>{let[Bt,Xt]=Tt(B.a*.2+ht,H*(B.b+gt));return qt(Bt,Xt,Mt)};F.glow.quad(Y(-1.1,.06,.2),Y(1.1,.06,.2),Y(1.1,.06,1.9),Y(-1.1,.06,1.9),[rt*H,0,-it*H],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),F.clay.quad(Y(-2,-.1,2.9),Y(2,-.1,2.9),Y(2,2.2,2.2),Y(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let ht of[-1.9,1.9]){let[gt,Mt]=Tt(B.a*.2+ht,H*(B.b+2.1));F.trim.box(gt,Mt,0,2.25,.09,.09,0,ee(4864040))}let[ct,K]=Tt(B.a*.2+1.2,H*(B.b+1.4));F.masonry.box(ct,K,0,.55,.3,.2,.3,ee(3814964)),Wt(tt,Q,1,[1,.45,.12],6,"forge")}else if(_==="mill"){let tt=null,Q=1e9;for(let Bt of o.waterLines||[])for(let Xt=0;Xt<Bt.p.length-1;Xt++){let Ot=Fn(B.c[0],B.c[1],...Bt.p[Xt],...Bt.p[Xt+1]);Ot<Q&&(Q=Ot,tt=[...Bt.p[Xt],...Bt.p[Xt+1]])}let Y=tt&&Math.sign(((tt[0]+tt[2])/2-B.c[0])*rt+((tt[1]+tt[3])/2-B.c[1])*it)||1,[ct,K]=Tt(0,Y*(B.b+.7)),ht=2.6,gt=Math.atan2(at,pt),Mt=Math.max(1.2,ht-.6+Math.min(0,et.drop));for(let Bt=0;Bt<12;Bt++){let Xt=Bt/12*Math.PI*2,Ot=Math.cos(Xt),Nt=Math.sin(Xt);F.trim.box(ct+pt*Ot*ht,K+at*Ot*ht,Mt+Nt*ht-.08,Mt+Nt*ht+.5,.55,.06,gt+Math.PI/2,ee(5915696)),F.trim.box(ct+pt*Ot*ht*.5,K+at*Ot*ht*.5,Mt+Nt*ht*.5-.05,Mt+Nt*ht*.5+.05,ht*.5,.05,gt,ee(4864040))}F.trim.box(ct,K,Mt-.3,Mt+.3,.3,.6,gt,ee(3812384))}else if(_==="manor"){let[tt,Q]=Tt(B.a,H*B.b);dt(tt,Q,2.2,W+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(_==="hall"||_==="barn"){let tt=(Q,Y,ct)=>{let[K,ht]=Tt(Q,H*(B.b+Y));return qt(K,ht,ct)};F.trim.quad(tt(-1.4,.05,0),tt(1.4,.05,0),tt(1.4,.05,Math.min(3.2,W-.4)),tt(-1.4,.05,Math.min(3.2,W-.4)),[rt*H,0,-it*H],[0,0],[1.5,0],[1.5,1.5],[0,1.5],ee(3812384))}}let te=(_,B)=>_==="timber"?ut(E,Qt(B*2.2)):_==="stone"?ut(Ut,Qt(B)):ut(xt,Qt(B*3.1)),jt=_=>B=>Qt(B*_),Vt={cottage:{kind:_=>jt(1)(_)<.62?"timber":jt(1.9)(_)<.6?"stone":"plank",mat:_=>jt(4.4)(_)<.3?"slate":"clay",eave:_=>3.4+jt(5.1)(_)*1.6,pitch:50,hip:_=>jt(7.3)(_)<.2,dormers:!0,chimney:!0},townhouse:{kind:_=>jt(1)(_)<.8?"timber":"stone",mat:_=>jt(4.4)(_)<.35?"slate":"clay",eave:_=>6.2+jt(5.1)(_)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:_=>jt(1)(_)<.5?"plank":"stone",mat:_=>jt(4.4)(_)<.4?"slate":"clay",eave:_=>3.8+jt(5.1)(_)*.8,pitch:54,hip:_=>jt(7.3)(_)<.5},barn:{kind:()=>"plank",mat:_=>jt(4.4)(_)<.3?"slate":"clay",eave:_=>3.2+jt(5.1)(_)*.8,pitch:52,hip:_=>jt(7.3)(_)<.6},manor:{kind:()=>"stone",mat:_=>jt(4.4)(_)<.6?"slate":"clay",eave:_=>6.4+jt(5.1)(_),pitch:52,hip:_=>jt(7.3)(_)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:_=>5.8+jt(5.1)(_)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:_=>jt(4.4)(_)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:_=>jt(1)(_)<.6?"stone":"timber",mat:()=>"clay",eave:_=>5+jt(5.1)(_),pitch:52,hip:()=>!1},shed:{kind:_=>jt(1)(_)<.6?"plank":jt(1.9)(_)<.6?"timber":"stone",mat:_=>jt(4.4)(_)<.25?"slate":"clay",eave:_=>2.3+jt(5.1)(_),pitch:42,hip:()=>!1}},re={market(_,B){let[W,q]=_.u,pt=-q,at=W,rt=(H,tt)=>[_.c[0]+W*H+pt*tt,_.c[1]+q*H+at*tt];F.masonry.box(_.c[0],_.c[1],-.3,.35,_.a+.4,_.b+.4,Math.atan2(q,W),ee(11576464),ee(12629152),2);let it=2*_.a/Math.max(2,Math.round(_.a/2));for(let H=-_.a;H<=_.a+.01;H+=it)for(let tt of[-_.b,_.b]){let[Q,Y]=rt(H,tt);F.trim.box(Q,Y,.35,3.6,.17,.17,Math.atan2(q,W),ee(4864040))}St({c:_.c,u:_.u,a:_.a,b:_.b,eave:3.6,rise:Math.min(_.b*1.3,6),hip:!0,mat:"clay",tint:ut(wt,Qt(B)),wall:"timber",gable:vt,oe:.7,og:.6,seed:B,sag:.1});let Tt=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let H=0;H<4;H++){let[tt,Q]=rt((H-1.5)*_.a*.45,(Qt(B+H)-.5)*_.b);F.trim.box(tt,Q,.35,1.2,.8,.45,Math.atan2(q,W),ee(6966324),Te(Tt[H],.6))}},windmill(_,B){let[W,q]=_.c,pt=3.2,at=11;dt(W,q,pt,at,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let rt=Qt(B)*6.28,it=Math.cos(rt),Tt=Math.sin(rt),H=W+it*(pt+.6),tt=q+Tt*(pt+.6),Q=at+.9;F.trim.box(H,tt,Q-.35,Q+.35,.4,.35,rt,ee(3812384));for(let Y=0;Y<4;Y++){let ct=Y*Math.PI/2+.4,K=Math.cos(ct),ht=Math.sin(ct);for(let gt=.6;gt<8.5;gt+=.5)F.trim.box(H-Tt*K*gt,tt+it*K*gt,Q+ht*gt-.06,Q+ht*gt+.06,.06,gt>2?.8:.08,rt,ee(5916726))}},watchtower(_){let[B,W]=_.c,q=Math.atan2(_.u[1],_.u[0]),pt=15;F.masonry.box(B,W,Math.min(0,et.drop)-.5,pt,2.4,2.4,q,vt,ee(9076848),3),F.masonry.box(B,W,pt,pt+.4,2.8,2.8,q,ee(11576464),ee(9076848),3);for(let[at,rt]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])F.masonry.box(B+Math.cos(q)*at*2.5-Math.sin(q)*rt*2.5,W+Math.sin(q)*at*2.5+Math.cos(q)*rt*2.5,pt+.4,pt+1.6,.4,.4,q,Te(vt,.95),Te(vt,.8),3);Wt(B,W,pt+1,[1,.6,.3],5)},wizard(_){let[B,W]=_.c;dt(B,W,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:ee(13616824)}),dt(B+3.2,W+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),Wt(B,W,18.5,[.55,.7,1.4],6,"magic")},well(_){let[B,W]=_.c;for(let q=0;q<10;q++){let pt=q/10*Math.PI*2;F.masonry.box(B+Math.cos(pt)*.95,W+Math.sin(pt)*.95,-.2,.85,.32,.2,pt+Math.PI/2,Te(vt,.8+Qt(q)*.3),ee(10129020),1)}for(let q of[-1,1])F.trim.box(B+q*1,W,0,2.3,.08,.08,0,ee(4864040));F.trim.box(B,W,2,2.1,1.1,.05,0,ee(3812384));for(let q of[-1,1])F.clay.quad(qt(B-1.3,W+q*.9,2.1),qt(B+1.3,W+q*.9,2.1),qt(B+1.3,W,2.7),qt(B-1.3,W,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);F.trim.quad(qt(B-.75,W-.75,.6),qt(B+.75,W-.75,.6),qt(B+.75,W+.75,.6),qt(B-.75,W+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],ee(658444))},stones(_,B){let[W,q]=_.c,pt=9,at=6.5;for(let rt=0;rt<pt;rt++){let it=rt/pt*Math.PI*2+Qt(B+rt)*.2,Tt=2.2+Qt(B*3+rt)*1.6,H=W+Math.cos(it)*at,tt=q+Math.sin(it)*at;F.masonry.box(H,tt,-.4,Tt,.55,.32,it+Math.PI/2+(Qt(rt)-.5)*.3,Te(ee(10131084),.8+Qt(rt*7)*.3),ee(6973022),1.5),F.glow.box(H-Math.cos(it)*.34,tt-Math.sin(it)*.34,Tt*.4,Tt*.7,.12,.02,it+Math.PI/2,[.15,.3,.6])}F.masonry.box(W,q,-.3,.9,1.4,.7,Qt(B)*3,ee(9078396),ee(6973022),1.5),Wt(W,q,1.2,[.45,.65,1.3],7,"magic")},lantern(_){let[B,W]=_.c;F.trim.box(B,W,0,3.1,.07,.07,0,ee(1973274)),F.trim.box(B+.35,W,3,3.06,.38,.03,0,ee(1973274)),F.glow.box(B+.62,W,2.55,2.9,.11,.11,0,[1.5,1,.45]),Wt(B+.62,W,2.7,[1,.66,.32],5)}},Me={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},ye=(_,B,W)=>{let[q,pt,at,rt]=Me[_];return[q+B*pt,at+W*rt]};function oe(_,B,W,q,pt,at,rt,it){let Tt=Math.cos(pt),H=Math.sin(pt),tt=Math.abs(W*3.7+q*1.3)+1,Q=[[-at,-rt],[at,-rt],[at,rt],[-at,rt],[-at,-rt]].map(([kt,ne])=>[W+Tt*kt-H*ne,q+H*kt+Tt*ne]),Y={c:[W,q],u:[Tt,H],a:at,b:rt};if(_t(_,B,W,q,Math.hypot(at,rt)+(B==="windmill"?7:0),Q,it),re[B])return re[B](Y,tt),Lt({rings:[Q]});let ct=Vt[B]||Vt.cottage,K=ct.kind(tt),ht=te(K,tt),gt=ct.mat(tt),Mt=ct.eave(tt),Bt=ut(gt==="clay"?wt:Rt,Qt(tt*6.6));Z(Q,Mt,K,ht,Qt(tt)*nt,{jetty:ct.jetty&&K==="timber"&&Mt>5,quoins:s&&K==="stone"&&B!=="shed"});let Xt=Fi(ct.pitch+Qt(tt*6.2)*8),Ot=Math.min(rt*Math.tan(Xt),7.5),Nt=ct.dormers&&at>3&&Qt(tt*2.1)<.5?[{s:(Qt(tt*4.4)-.5)*at*.6,side:Qt(tt*3.3)<.5?1:-1}]:[],It=B==="smithy"?[{s:-at+.8,t:0,up:1.2,big:!0}]:ct.chimney&&Qt(tt*8.1)<.8?[{s:(Qt(tt*9.1)<.5?1:-1)*(at-.4),t:0,up:Qt(tt)*.5}]:[];return St({c:[W,q],u:[Tt,H],a:at,b:rt,eave:Mt,rise:Ot,hip:ct.hip(tt),mat:gt,tint:Bt,wall:K,gable:ht,oe:B==="shed"?.3:.45,og:.28,seed:tt,sag:s?.05+Qt(tt*8.8)*.15:.05,dormers:Nt,chimneys:It}),$t(B,Y,Mt,tt),Lt({rings:[Q]})}function De(_,B,W,q,pt,at,rt,it,Tt){let H=Qt(Tt*6.3)<.5?1:-1,tt=Bi(_.a*.3,1.5,2.6),Q=Bi((Qt(Tt*7.9)-.5)*2*(_.a-tt),-(_.a-tt-.3),_.a-tt-.3),[Y,ct]=_.u,K=-ct,ht=Y,gt=(Nt,It)=>[_.c[0]+Y*Nt+K*It,_.c[1]+ct*Nt+ht*It],Mt=1.3+Qt(Tt*8.3)*1.9;for(let Nt=Q-tt-.5;Nt<=Q+tt+.5&&Mt;Nt+=1)for(let It=_.b+.6;It<=_.b+Mt+.8;It+=1){let[kt,ne]=gt(Nt,H*It);if(x.at(kt,ne)){Mt=0;break}}let Bt=null;Mt&&(Bt=[gt(Q-tt,H*(_.b-.3)),gt(Q+tt,H*(_.b-.3)),gt(Q+tt,H*(_.b+Mt)),gt(Q-tt,H*(_.b+Mt)),gt(Q-tt,H*(_.b-.3))],Z(Bt,B,pt,at,0,{quoins:s&&pt==="stone"}),x.fill([Bt.slice(0,-1)]),I.fill([Bt.slice(0,-1)]));let Xt=Math.min(tt*Math.tan(q),W*.82),Ot=(_.b+Mt)/2;return St({c:gt(Q,H*Ot),u:[K*H,ht*H],a:Ot,b:tt,eave:B,rise:Xt,hip:!1,mat:rt,tint:Te(it,.96),wall:pt,gable:Te(at,.95),oe:.35,og:Mt?.3:.12,seed:Tt+5,sag:0}),Bt}function Ie(_,B,W,q,pt,at,rt){let it=Qt(rt*2.7)<.5?1:-1,Tt=1.9+Qt(rt*3.9)*.9,H=_.a*(.4+Qt(rt*4.7)*.4),[tt,Q]=_.u,Y=-Q,ct=tt,K=(Qt(rt*5.3)-.5)*(_.a-H),ht=(It,kt)=>[_.c[0]+tt*It+Y*kt,_.c[1]+Q*It+ct*kt];for(let It=K-H;It<=K+H;It+=1)for(let kt=_.b+.6;kt<=_.b+Tt+.6;kt+=1){let[ne,zt]=ht(It,it*kt);if(x.at(ne,zt))return null}let gt=Math.min(B-.35,3.3),Mt=Math.max(1.9,gt-Tt*.6),Bt=[ht(K-H,it*_.b),ht(K+H,it*_.b),ht(K+H,it*(_.b+Tt)),ht(K-H,it*(_.b+Tt)),ht(K-H,it*_.b)];Z(Bt,Mt,W,q,0);for(let It of[-1,1]){let[kt,ne]=ht(K+It*H,it*_.b),[zt,Yt]=ht(K+It*H,it*(_.b+Tt));F[W].tri(qt(kt,ne,Mt),qt(zt,Yt,Mt),qt(kt,ne,gt),[tt*It,0,-Q*It],[0,.3],[Tt/nt,.3],[0,.3+(gt-Mt)/yt],Te(q,.8))}let Xt=pt==="clay"?2.6:2.2,Ot=Math.hypot(Tt+.4,gt-Mt),Nt=(It,kt,ne)=>{let[zt,Yt]=ht(It,it*kt);return qt(zt,Yt,ne)};return F[pt].quad(Nt(K-H-.2,_.b-.05,gt+.12),Nt(K+H+.2,_.b-.05,gt+.12),Nt(K+H+.2,_.b+Tt+.35,Mt-.12),Nt(K-H-.2,_.b+Tt+.35,Mt-.12),null,[0,Ot/Xt],[2*H/Xt,Ot/Xt],[2*H/Xt,0],[0,0],Te(at,.95),Te(at,.95),Te(at,.78),Te(at,.78)),x.fill([Bt.slice(0,-1)]),I.fill([Bt.slice(0,-1)]),Bt}function He(_,B,W){let q=new hi(_.slice(0,-1).map(([it,Tt])=>new Ht(it,Tt))),pt=new ts(q),at=pt.getAttribute("position"),rt=pt.getIndex();for(let it=0;it<rt.count;it+=3){let Tt=[0,1,2].map(H=>{let tt=rt.getX(it+H);return qt(at.getX(tt),at.getY(tt),B)});F.trim.tri(Tt[0],Tt[1],Tt[2],[0,1,0],[0,0],[.3,0],[0,.3],W)}pt.dispose()}for(let _ of o.lines)x.stroke(_.p,_.k==="trail"?_.w/2+.3:_.w/2+.8);for(let _ of o.waterLines||[])x.stroke(_.p,_.w/2+1.2);for(let _ of[...o.water,...o.pools])x.fill(_);let st=null;{let _=p>=0?By(o,p):null;if(_&&d(_.c[0],_.c[1],25)){let B=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([W,q])=>[_.c[0]+_.u[0]*W*_.a-_.u[1]*q*_.b,_.c[1]+_.u[1]*W*_.a+_.u[0]*q*_.b]);_t("church","church",_.c[0],_.c[1],Math.hypot(_.a,_.b)+4,B),st=Ks(_),Lt({rings:[st.yard.concat([st.yard[0]])]}),x.fill([st.yard])}}let se=_=>_.s?2.7:Bi(.5+(_.h>=9?2.4:_.h>=6.4?1.9:1.5)*2.75+(Qt(_.g*3.1)-.5)*.7+_.h%1*.3,3.4,7.6),Ft=new Map;for(let _ of o.roofs)Ft.has(_.g)||Ft.set(_.g,[]),Ft.get(_.g).push(_);let Gt=(_,B)=>Fi((B==="slate"?54:50)+Qt(_*5.3)*8),ue=o.walls.map(_=>{let[B,W]=Lo(_.p);return d(B,W,14)});o.walls.forEach((_,B)=>{ue[B]&&(x.fill([_.p.slice(0,-1)]),I.fill([_.p.slice(0,-1)]))});let de=(_,B,W,q)=>o.lines.some(pt=>W(pt)&&pt.p.some((at,rt)=>rt&&Fn(_,B,...pt.p[rt-1],...at)<q+pt.w/2)),Ue=(_,B,W)=>(o.waterLines||[]).some(q=>q.p.some((pt,at)=>at&&Fn(_,B,...q.p[at-1],...pt)<W)),We=0,_n=-1,Ye=["timber","stone","plank"],Yn=420,ii=1700,Jr=new Set;{let _=o.walls.map((q,pt)=>[pt,Math.abs(ni(q.p)),Lo(q.p)]).filter(([,q])=>q>=ii).sort((q,pt)=>pt[1]-q[1]),B=[],W=Math.max(1,Math.round(a*a/8e4));for(let[q,,pt]of _)B.length<W&&B.every(at=>Math.hypot(at[0]-pt[0],at[1]-pt[1])>320)&&(B.push(pt),Jr.add(q))}let Kr=[ee(10103328),ee(2768778),ee(11569712),ee(2779706)];function ki(_,B,W,q){let pt=_.length,at=vt;for(let rt=0;rt<pt;rt++){let[it,Tt]=_[rt],[H,tt]=_[(rt+1)%pt],Q=Math.hypot(H-it,tt-Tt);if(Q<.5)continue;let Y=(it+H)/2,ct=(Tt+tt)/2,K=Math.atan2(tt-Tt,H-it),ht=(tt-Tt)/Q*q,gt=-(H-it)/Q*q;F.masonry.box(Y,ct,Math.min(0,et.drop)-.5,B,Q/2+.05,W/2,K,at,ee(10129020),3);for(let Mt=-Q/2+.6;Mt<Q/2-.3;Mt+=1.9)F.masonry.box(Y+Math.cos(K)*Mt+ht*(W/2-.3),ct+Math.sin(K)*Mt+gt*(W/2-.3),B,B+1.1,.5,.3,K,Te(at,.92+Qt(Mt+Y)*.12),Te(at,.75),1.6)}}function Js(_,B){let W=[];for(let q=0;q<_.length-1;q++){let pt=_[q];(!W.length||Math.hypot(pt[0]-W[W.length-1][0],pt[1]-W[W.length-1][1])>B)&&W.push(pt)}return W}function ko(_,B,W,q,pt,at,rt){_t(_,"castle",W,q,pt,B);let it=ni(B)>0?1:-1,Tt=xd(B,-1.6),H=Js(Tt,2.5),tt=9+Qt(rt)*3;ki(H,tt,2.6,it);let Q=[];for(let Ot=0;Ot<H.length;Ot++){let Nt=H[(Ot-1+H.length)%H.length],It=H[Ot],kt=H[(Ot+1)%H.length],ne=Math.atan2(It[1]-Nt[1],It[0]-Nt[0]),zt=Math.atan2(kt[1]-It[1],kt[0]-It[0]),Yt=Math.abs(zt-ne);Yt>Math.PI&&(Yt=2*Math.PI-Yt),Yt>.5&&Q.every(ge=>Math.hypot(ge[0]-It[0],ge[1]-It[1])>14)&&Q.push(It)}for(let Ot=0;Ot<H.length&&Q.length<16;Ot++){let Nt=H[Ot];Q.every(It=>Math.hypot(It[0]-Nt[0],It[1]-Nt[1])>34)&&Q.push(Nt)}Q.slice(0,16).forEach(([Ot,Nt],It)=>{let kt=Qt(rt+It*1.7)<.5;if(dt(Ot,Nt,3.4,tt+4.5,kt?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),It%2===0){let ne=Kr[Math.floor(Qt(rt)*4)];F.trim.box(Ot,Nt,tt+5.5,tt+(kt?12.5:9),.04,.04,0,ee(2762274)),F.trim.quad(qt(Ot,Nt,tt+(kt?12:8.5)),qt(Ot+1.6,Nt,tt+(kt?12:8.5)),qt(Ot+1.6,Nt,tt+(kt?11:7.5)),qt(Ot,Nt,tt+(kt?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],ne)}});let Y=0,ct=1e9;for(let Ot=0;Ot<H.length;Ot++){let Nt=H[Ot],It=H[(Ot+1)%H.length],kt=(Nt[0]+It[0])/2,ne=(Nt[1]+It[1])/2;for(let zt of o.lines)for(let Yt=1;Yt<zt.p.length;Yt++){let ge=Fn(kt,ne,...zt.p[Yt-1],...zt.p[Yt]);ge<ct&&(ct=ge,Y=Ot)}}{let Ot=H[Y],Nt=H[(Y+1)%H.length],It=(Ot[0]+Nt[0])/2,kt=(Ot[1]+Nt[1])/2,ne=Math.hypot(Nt[0]-Ot[0],Nt[1]-Ot[1])||1,zt=(Nt[0]-Ot[0])/ne,Yt=(Nt[1]-Ot[1])/ne,ge=Math.atan2(Yt,zt);for(let xe of[-1,1])dt(It+zt*xe*4.6,kt+Yt*xe*4.6,2.9,tt+6,{slits:[5,9,12],sides:12});F.masonry.box(It,kt,tt-3,tt+3,4.2,2.2,ge,vt,ee(10129020),3);let me=Yt*it,pe=-zt*it;F.trim.quad(qt(It-zt*1.9+me*2.25,kt-Yt*1.9+pe*2.25,0),qt(It+zt*1.9+me*2.25,kt+Yt*1.9+pe*2.25,0),qt(It+zt*1.9+me*2.25,kt+Yt*1.9+pe*2.25,5),qt(It-zt*1.9+me*2.25,kt-Yt*1.9+pe*2.25,5),[me,0,-pe],[0,0],[0,0],[0,0],[0,0],ee(920586));for(let xe of[-1,1])Wt(It+zt*xe*2.4+me*2.6,kt+Yt*xe*2.4+pe*2.6,4.5,[1,.6,.28],5,"torch")}let K=W,ht=q;Jh(B,K,ht)||(K=(B[0][0]+B[Math.floor(B.length/2)][0])/2,ht=(B[0][1]+B[Math.floor(B.length/2)][1])/2);let gt=1e9;for(let Ot=0;Ot<H.length;Ot++)gt=Math.min(gt,Fn(K,ht,...H[Ot],...H[(Ot+1)%H.length]));let Mt=Bi(Math.min(gt-6,Math.sqrt(at)*.18),5,11),Bt=tt+12+Qt(rt*3)*6,Xt=Math.atan2(H[1][1]-H[0][1],H[1][0]-H[0][0]);if(gt>9){F.masonry.box(K,ht,Math.min(0,et.drop)-.5,Bt,Mt,Mt,Xt,vt,ee(10129020),3);for(let Nt=0;Nt<4;Nt++){let It=Xt+Nt*Math.PI/2;for(let kt=-Mt+.6;kt<Mt-.3;kt+=1.9)F.masonry.box(K+Math.cos(It)*kt-Math.sin(It)*(Mt-.3),ht+Math.sin(It)*kt+Math.cos(It)*(Mt-.3),Bt,Bt+1.2,.5,.3,It,vt,Te(vt,.8),1.6)}for(let[Nt,It]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let kt=K+Math.cos(Xt)*Nt*Mt-Math.sin(Xt)*It*Mt,ne=ht+Math.sin(Xt)*Nt*Mt+Math.cos(Xt)*It*Mt;ei+=Bt-3,dt(kt,ne,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),ei-=Bt-3}for(let Nt=0;Nt<4;Nt++){let It=Xt+Nt*Math.PI/2,kt=Math.cos(It),ne=Math.sin(It);for(let zt of[Bt*.45,Bt*.7]){let Yt=K+kt*(Mt+.02),ge=ht+ne*(Mt+.02);F.glow.quad(qt(Yt-ne*.35,ge+kt*.35,zt),qt(Yt+ne*.35,ge-kt*.35,zt),qt(Yt+ne*.35,ge-kt*.35,zt+1.6),qt(Yt-ne*.35,ge+kt*.35,zt+1.6),[kt,0,-ne],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let Ot=Kr[Math.floor(Qt(rt*7)*4)];F.trim.box(K,ht,Bt,Bt+7,.06,.06,0,ee(2762274)),F.trim.quad(qt(K,ht,Bt+6.8),qt(K+2.6,ht,Bt+6.5),qt(K+2.6,ht,Bt+5),qt(K,ht,Bt+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],Ot),w.push({x:K+Mt*.5,y:ht,z:Bt+1+ei,owner:_})}return b.castles=(b.castles||0)+1,Lt({rings:[B]})}function zo(_,B,W,q,pt,at,rt,it){let Tt=rt.a/Math.max(rt.b,.5),H=Qt(it*1.91),Q=Tt>1.7?H<.4?"chapel":H<.7?"greathall":"tithebarn":H<.45?"courtyard":H<.72?"covered":"guildhall";if(_t(_,Q,W,q,pt,B),Q==="chapel"){let gt=Ks({...rt,a:Math.min(rt.a,17),b:Bi(rt.b,5.5,7)},!0);return b.big=(b.big||0)+1,Lt({rings:[B,gt.yard.concat([gt.yard[0]])]})}if(Q==="covered")return re.market({c:rt.c,u:rt.u,a:rt.a*.92,b:rt.b*.92},it),b.big=(b.big||0)+1,Lt({rings:[B]});let Y=Q==="guildhall"||Q==="courtyard"?"stone":"timber",ct=te(Y,it),K=Q==="tithebarn"?"clay":Qt(it*2.2)<.5?"slate":"clay",ht=ut(K==="clay"?wt:Rt,Qt(it*3.3));if(Q==="courtyard"){let gt=Js(B,4),Mt=ni(B)>0?1:-1,Bt=3.6,Xt=6+Qt(it)*1.5;for(let Ot=0;Ot<gt.length;Ot++){let[Nt,It]=gt[Ot],[kt,ne]=gt[(Ot+1)%gt.length],zt=Math.hypot(kt-Nt,ne-It);if(zt<6)continue;let Yt=(kt-Nt)/zt,ge=(ne-It)/zt,me=-ge*Mt,pe=Yt*Mt,xe=[(Nt+kt)/2+me*Bt,(It+ne)/2+pe*Bt],Zt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([ie,le])=>[xe[0]+Yt*ie*zt/2-ge*le*Bt,xe[1]+ge*ie*zt/2+Yt*le*Bt]);Z(Zt,Xt,Ot%3?Y:"timber",ct,Ot*2.1,{quoins:s}),St({c:xe,u:[Yt,ge],a:zt/2+.3,b:Bt,eave:Xt,rise:Bt*1.1,hip:!1,mat:K,tint:ht,wall:Y,gable:ct,oe:.4,og:.25,seed:it+Ot,sag:.08,dormers:zt>14?[{s:0,side:1}]:[],chimneys:Qt(it+Ot)<.5?[{s:zt/2-1,t:0,up:.6}]:[]})}re.well({c:rt.c,u:rt.u,a:1.3,b:1.3},it)}else{let gt=Q==="guildhall"?8.5:Q==="greathall"?7.5:5.5;Z(B,gt,Y,ct,Qt(it)*nt,{quoins:s&&Y==="stone"});for(let Mt of vd(B))St({c:Mt.c,u:Mt.u,a:Mt.a,b:Mt.b,eave:gt,rise:Math.min(Mt.b*1.25,11),hip:Q!=="tithebarn"&&Qt(it+Mt.a)<.5,mat:K,tint:ht,wall:Y,gable:ct,oe:.5,og:.3,seed:it+Mt.a,sag:Q==="tithebarn"?.25:.1,dormers:[],chimneys:Q==="tithebarn"?[]:[{s:Mt.a*.6,t:0,up:1}]});if(Q==="guildhall"){let[Mt,Bt]=rt.u,Xt=rt.c[0]+Mt*(rt.a+.5)-Bt*(rt.b*.5),Ot=rt.c[1]+Bt*(rt.a+.5)+Mt*(rt.b*.5);dt(Xt,Ot,2.6,gt+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(Q==="tithebarn"){let[Mt,Bt]=rt.u;for(let Xt of[-1,1]){let Ot=rt.c[0]-Bt*Xt*(rt.b+.05),Nt=rt.c[1]+Mt*Xt*(rt.b+.05);F.trim.quad(qt(Ot-Mt*2,Nt-Bt*2,0),qt(Ot+Mt*2,Nt+Bt*2,0),qt(Ot+Mt*2,Nt+Bt*2,4.5),qt(Ot-Mt*2,Nt-Bt*2,4.5),[-Bt*Xt,0,-Mt*Xt],[0,0],[0,0],[0,0],[0,0],ee(2760728))}}}return b.big=(b.big||0)+1,Lt({rings:[B]})}o.walls.forEach((_,B)=>{let W=_.p,q=Math.floor(_.g/64);if(q===p||!ue[B])return;{let zt=Math.abs(ni(W)),Yt=t.home&&Math.hypot(W[0][0]-t.home[0],W[0][1]-t.home[1])<70;if(zt>=Yn&&!_.s&&!Yt){let[ge,me]=Lo(W),pe=0;for(let[Zt,ie]of W)pe=Math.max(pe,Math.hypot(Zt-ge,ie-me));let xe=es(W.slice(0,-1),zt);if(zt>=ii&&Jr.has(B)){ko(`w${B}`,W,ge,me,pe,zt,_.g*1.37+3);return}if(xe){zo(`w${B}`,W,ge,me,pe,zt,xe,_.g*1.37+3);return}}}q!==_n?(We=0,_n=q):We++,b.buildings++;let[pt,at]=Lo(W),rt=Math.abs(ni(W)),it=es(W.slice(0,-1),rt),Tt=0;for(let[zt,Yt]of W)Tt=Math.max(Tt,Math.hypot(zt-pt,Yt-at));let H=Ft.get(_.g),tt=!!(H&&H.some(zt=>zt.row)),Q=it?it.a/Math.max(it.b,.5):1,Y=Qt(_.g*2.71+.13),ct="house";_.s||rt<32?ct="shed":!tt&&rt<320&&Ue(pt,at,18)?ct="mill":!tt&&rt>230&&Q<2.2&&Y<.55?ct="manor":!tt&&Q>2.5&&rt>100?ct=Y<.5?"hall":"barn":rt>60&&rt<260&&Y<.14&&de(pt,at,zt=>zt.k!=="trail"&&zt.w>=5,9)?ct="tavern":!tt&&rt<110&&Y>.93&&(ct="smithy"),_t(`w${B}`,ct==="house"?tt?"townhouse":"cottage":ct,pt,at,Tt,W);let K=ct==="house"?null:Vt[ct],ht=ct==="shed"?2.7:K?Math.min(K.eave(_.g),se(_)+1.5):se(_),gt=K&&ct!=="shed"?K.kind(_.g):_.s?"plank":tt?Ye[(Math.floor(Qt(q*1.7)*3)+We)%3]:Qt(q*1.7+.3)<.62?"timber":Qt(q*2.9)<.6?"stone":"plank",Mt=te(gt,_.g*.37+q+We),Bt=K?K.mat(_.g):Qt(q*4.1+.7)<.3!=(We%3===2)?"slate":"clay",Xt=Bt==="clay"?ut(wt,Qt(_.g*2.3+.1)+We*.37):ut(Rt,Qt(_.g*2.3+.1)+We*.41),Ot=[],Nt=[],It=0;if(H&&H.length)for(let zt of H)zt.row&&zt.a>1.8&&zt.a<4.6&&Qt(_.g*6.1+.4)<.38?(Ot.push({c:zt.c,u:[-zt.u[1],zt.u[0]],a:zt.b,b:zt.a,row:!0,front:!0}),It=.9):Ot.push({c:zt.c,u:zt.u,a:zt.a,b:zt.b,row:!!zt.row});else for(let zt of vd(W))Ot.push(zt);ht+=It+(tt?(Qt(_.g*1.3+We)-.5)*1.2:0);let kt=(ct==="house"||ct==="tavern")&&gt==="timber"&&ht>5&&Qt(q*3.3+We*.7)<.75;Z(W,ht,gt,Mt,Qt(_.g)*nt,{jetty:kt,quoins:s&&gt==="stone"});let ne=0;for(let zt of Ot){ne+=4*zt.a*zt.b;let Yt=zt.b>10?Math.min(3,Math.ceil(zt.b/7)):1;for(let ge=0;ge<Yt;ge++){let me=zt.b/Yt,pe=-zt.b+me*(2*ge+1),xe=[zt.c[0]-zt.u[1]*pe,zt.c[1]+zt.u[0]*pe],Zt=K?Fi(K.pitch+Qt(_.g+ge)*6):Gt(_.g+ge+We,Bt),ie=Math.min(me*Math.tan(Zt),7.5),le=_.g*7.7+ge,Ee=zt.a*me>120,Se=K?K.hip(le):!zt.row&&Yt===1&&(Ee||Qt(le*1.3)<.32&&zt.a<me*2.4),Jt=[];if((!K||K.dormers)&&zt.a>3.2&&me>2.6&&Qt(le*2.1)<(zt.row?.42:.55)){let Ce=zt.a>7?2:1,mn=Qt(le*3.3)<.5?1:-1;for(let wn=0;wn<Ce;wn++)Jt.push({s:Ce===1?(Qt(le*4.4)-.5)*zt.a*.6:(wn?1:-1)*zt.a*.45,side:mn});Qt(le*5.5)<.3&&Jt.push({s:(Qt(le*6.6)-.5)*zt.a*.5,side:-mn})}let Le=[];ct==="smithy"?Le.push({s:-zt.a+.8,t:0,up:1.2,big:!0}):K&&!K.chimney||(zt.row?Qt(le*8.8)<.65&&Le.push({s:(Qt(le*9.1)<.5?1:-1)*(zt.a-.35),t:0,up:Qt(le)*.6}):Qt(le*8.8)<.7&&zt.a>2.5&&Le.push({s:(Qt(le*9.1)-.5)*zt.a*1.2,t:(Qt(le*9.9)-.5)*me*.7,up:Qt(le)*.8}));let ce=s?(.04+Qt(le*7.1)*.2)*Math.min(1,zt.a/6):.06;if(St({c:xe,u:zt.u,a:zt.a,b:me,eave:ht,rise:ie,hip:Se,mat:Bt,tint:Xt,wall:gt,gable:Te(Mt,.95),oe:zt.front?.05:kt?.8:.5,og:zt.front?.45:zt.row?.04:.32,dormers:zt.front?[]:Jt,chimneys:Le,seed:le,sag:ce}),ct==="house"&&!zt.row&&Yt===1&&!Ee&&Ot.length===1){if(zt.a>3.8&&me>2.4&&Qt(le*4.9)<.5){let Ce=De({...zt,b:me},ht,ie,Zt,gt,Mt,Bt,Xt,le);Ce&&Nt.push(Ce)}else if(zt.a>2.8&&Qt(le*5.9)<.45){let Ce=Ie({...zt,b:me},ht,gt,Mt,Bt,Xt,le);Ce&&Nt.push(Ce)}}}}ct!=="house"&&ct!=="shed"&&Ot[0]&&$t(ct,Ot[0],ht,_.g),(!H||ne<rt*.98)&&He(W,ht+.05,ee(Bt==="clay"?6964784:4868684)),Lt({rings:[W,...Nt]})});let In=(_,B,W,q,pt,at,rt)=>{for(let it=-pt-rt;it<=pt+rt;it+=1)for(let Tt=-at-rt;Tt<=at+rt;Tt+=1){let H=_+W*it-q*Tt,tt=B+q*it+W*Tt;if(x.at(H,tt)||A.at(H,tt))return!1}return!0},ws=_=>{for(let B of _.rings)x.fill([B.slice(0,-1)]),I.fill([B.slice(0,-1)])},si=new zn(a);o.walls.forEach((_,B)=>{ue[B]&&si.stroke(_.p,40,!0)});{let _=Je(303),B=(Q,Y)=>{for(let ct=0;ct<Q;ct++){let K=(_()-.5)*2*a,ht=(_()-.5)*2*a;if(Y(K,ht))return[K,ht]}return null},W=(Q,Y,ct=_()*Math.PI)=>{if(!Y)return;let[K,ht]=ye(Q,.5,.5),gt=Math.cos(ct),Mt=Math.sin(ct);In(Y[0],Y[1],gt,Mt,K,ht,1)&&ws(oe(`k${Q}${z.length}`,Q,Y[0],Y[1],ct,K,ht))},q=null,pt=-1e9;for(let Q=0;Q<1500;Q++){let Y=(_()-.5)*2*a,ct=(_()-.5)*2*a;if(!d(Y,ct,30)||x.at(Y,ct)||A.at(Y,ct))continue;let K=u(Y,ct);K>pt&&In(Y,ct,1,0,4,4,2)&&(pt=K,q=[Y,ct])}W("windmill",q);let at=new zn(a);for(let Q of o.wood)at.stroke(Q[0],12,!0);W("wizard",B(4e3,(Q,Y)=>d(Q,Y,40)&&at.at(Q,Y)&&!A.at(Q,Y)&&In(Q,Y,1,0,5,5,2))),W("stones",B(4e3,(Q,Y)=>d(Q,Y,40)&&!si.at(Q,Y)&&In(Q,Y,1,0,8,8,1))||B(4e3,(Q,Y)=>d(Q,Y,40)&&In(Q,Y,1,0,8,8,1)));let rt=null,it=0;for(let Q of o.lawns){if(Q.k==="play")continue;let[Y,ct]=Lo(Q.p[0]),K=Math.abs(ni(Q.p[0])),ht=K*Math.exp(-Math.hypot(Y,ct)/250);K>150&&ht>it&&d(Y,ct,30)&&(it=ht,rt=[Y,ct])}W("market",rt||B(4e3,(Q,Y)=>d(Q,Y,30)&&si.at(Q,Y)&&In(Q,Y,1,0,7,4.5,1.5)),.3);for(let Q=0;Q<2;Q++)W("watchtower",B(4e3,(Y,ct)=>d(Y,ct,20)&&Zh(h,Y,ct)<90&&si.at(Y,ct)&&In(Y,ct,1,0,3,3,1)));let Tt=new Map;for(let Q of o.lines)for(let Y of[Q.p[0],Q.p[Q.p.length-1]]){let ct=`${Math.round(Y[0]/4)}:${Math.round(Y[1]/4)}`;Tt.set(ct,(Tt.get(ct)||[]).concat([Y]))}let H=0;for(let Q of Tt.values()){if(Q.length<3||H>=(n?5:9))continue;let[Y,ct]=Q[0];for(let K of[.8,2.4,4,5.5]){let ht=Y+Math.cos(K)*7,gt=ct+Math.sin(K)*7;if(si.at(ht,gt)&&In(ht,gt,1,0,1.4,1.4,.5)){ws(oe(`well${H++}`,"well",ht,gt,0,1.3,1.3));break}}}let tt=0;for(let Q of o.lines){if(Q.k==="trail"||Q.w<5)continue;let Y=_()*20;for(let ct=0;ct<Q.p.length-1;ct++){let[K,ht]=Q.p[ct],[gt,Mt]=Q.p[ct+1],Bt=Math.hypot(gt-K,Mt-ht),Xt=(gt-K)/Bt,Ot=(Mt-ht)/Bt;for(let Nt=Y;Nt<Bt&&tt<(n?50:120);Nt+=32){let It=tt%2*2-1,kt=K+Xt*Nt-Ot*It*(Q.w/2+1.2),ne=ht+Ot*Nt+Xt*It*(Q.w/2+1.2);si.at(kt,ne)&&!x.at(kt,ne)&&(oe(`lamp${tt++}`,"lantern",kt,ne,Math.atan2(Ot,Xt)+(It>0?Math.PI/2:-Math.PI/2),.4,.4),x.stroke([[kt,ne],[kt,ne]],1))}Y=0}}}{let _=Je(77),B=n?420:900,W=0,q=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let pt of o.lines)if(!(pt.k==="trail"||W>=B))for(let at of[1,-1]){let rt=_()*6;for(let it=0;it<pt.p.length-1&&W<B;it++){let[Tt,H]=pt.p[it],[tt,Q]=pt.p[it+1],Y=Math.hypot(tt-Tt,Q-H);if(Y<4)continue;let ct=(tt-Tt)/Y,K=(Q-H)/Y,ht=Math.atan2(K,ct),gt=rt;for(;gt<Y-2;){let Mt=_()<.9?q[Math.floor(_()*7)]:q[7+Math.floor(_()*3)],[Bt,Xt]=ye(Mt,_(),_()),Ot=pt.w/2+1.8+Xt+_()*1.2,Nt=Tt+ct*(gt+Bt)-K*at*Ot,It=H+K*(gt+Bt)+ct*at*Ot;si.at(Nt,It)&&In(Nt,It,ct,K,Bt,Xt,.6)?(ws(oe(`f${W}`,Mt,Nt,It,ht+(at<0?Math.PI:0),Bt,Xt)),W++,gt+=2*Bt+.15+(_()<.25?2+_()*7:0)):gt+=2.5}rt=Math.max(0,gt-Y)}}b.infill=W}{let _=new Map,B=12;for(let H of o.roofs)_.set(`${Math.floor(H.c[0]/B)}:${Math.floor(H.c[1]/B)}`,Math.atan2(H.u[1],H.u[0]));let W=(H,tt)=>{let Q=Math.floor(H/B),Y=Math.floor(tt/B);for(let ct=0;ct<3;ct++)for(let K=-ct;K<=ct;K++)for(let ht=-ct;ht<=ct;ht++){let gt=_.get(`${Q+K}:${Y+ht}`);if(gt!==void 0)return gt}return null},q=new zn(a);o.walls.forEach((H,tt)=>{ue[tt]&&q.stroke(H.p,20,!0)});let pt=n?420:1e3,at=5,rt=Je(55),it=[];for(let H=-a+8;H<a-8;H+=at)for(let tt=-a+8;tt<a-8;tt+=at)it.push([H+(rt()-.5)*3,tt+(rt()-.5)*3,rt()]);it.sort((H,tt)=>H[2]-tt[2]);let Tt=0;for(let[H,tt]of it){if(Tt>=pt)break;let Q=rt();if(!q.at(H,tt)||A.at(H,tt)||x.at(H,tt))continue;let Y=W(H,tt)??rt()*Math.PI,ct=Math.cos(Y),K=Math.sin(Y);if(Q>.55){Q>.86&&!x.at(H+2,tt)&&!x.at(H-2,tt)?C.push([H,tt,4.5+rt()*3.5,1]):Q>.7&&P.push([H,tt,.9+rt()*1.4]);continue}if(Q<.08){let Bt=3+rt()*3,Xt=2.4+rt()*1.8;if(In(H,tt,ct,K,Bt,Xt,.8)){L.push({c:[H,tt],u:[ct,K],a:Bt,b:Xt});let Ot=[[-Bt,-Xt],[Bt,-Xt],[Bt,Xt],[-Bt,Xt]].map(([Nt,It])=>[H+ct*Nt-K*It,tt+K*Nt+ct*It]);x.fill([Ot])}continue}let ht=Q<.11?"barn":Q<.14?"hall":Q<.2?"cottage":"shed",[gt,Mt]=ye(ht,rt(),rt());In(H,tt,ct,K,gt,Mt,ht==="shed"?.7:1)&&(ws(oe(`s${Tt}`,ht,H,tt,Y,gt,Mt)),Tt++)}b.sheds=Tt}let Ho=(()=>{let _=Ct();F=_,ei=0;let B=h.length,W=12,q=4.4,pt=F.masonry,at=vt,rt=[];for(let Y of o.lines)if(Y.k!=="trail")for(let ct=0;ct<Y.p.length-1;ct++){let[K,ht]=Y.p[ct],[gt,Mt]=Y.p[ct+1];if(d(K,ht)===d(gt,Mt))continue;let Bt=0,Xt=1;for(let It=0;It<20;It++){let kt=(Bt+Xt)/2;d(K+(gt-K)*kt,ht+(Mt-ht)*kt)===d(K,ht)?Bt=kt:Xt=kt}let Ot=K+(gt-K)*Bt,Nt=ht+(Mt-ht)*Bt;rt.every(It=>Math.hypot(It.x-Ot,It.y-Nt)>140)&&rt.push({x:Ot,y:Nt,w:Y.w,score:Y.w+(Y.k==="main"?10:0)})}rt.sort((Y,ct)=>ct.score-Y.score),rt.length=Math.min(rt.length,4);let it=[];for(let Y=0;Y<B;Y++){let ct=h[Y],K=h[(Y+1)%B],ht=Math.hypot(K[0]-ct[0],K[1]-ct[1]),gt=Math.max(1,Math.round(ht/6));for(let Mt=0;Mt<gt;Mt++)it.push([ct[0]+(K[0]-ct[0])*Mt/gt,ct[1]+(K[1]-ct[1])*Mt/gt])}let Tt=(Y,ct)=>rt.find(K=>Math.hypot(K.x-Y,K.y-ct)<K.w/2+4.5),H=0,tt=30,Q=[];for(let Y=0;Y<it.length;Y++){let[ct,K]=it[Y],[ht,gt]=it[(Y+1)%it.length],Mt=Math.hypot(ht-ct,gt-K),Bt=(gt-K)/Mt,Xt=-(ht-ct)/Mt,Ot=(ct+ht)/2,Nt=(K+gt)/2;if(H+=Mt,tt+=Mt,Tt(Ot,Nt))continue;let It=Math.min(u(ct,K),u(ht,gt)),kt=Math.max(u(ct,K),u(ht,gt))+W,ne=(Jt,Le,ce)=>[Jt+Bt*ce,Le+Xt*ce],[zt,Yt]=ne(ct,K,q/2),[ge,me]=ne(ht,gt,q/2),[pe,xe]=ne(ct,K,-q/2),[Zt,ie]=ne(ht,gt,-q/2),le=H/4.5,Ee=(H+Mt)/4.5,Se=It-7;pt.quad(qt(zt,Yt,Se),qt(ge,me,Se),qt(ge,me,kt+1.5),qt(zt,Yt,kt+1.5),[Bt,0,-Xt],[le,Se/4.5],[Ee,Se/4.5],[Ee,(kt+1.5)/4.5],[le,(kt+1.5)/4.5],Te(at,.4),Te(at,.4),at,at),pt.quad(qt(Zt,ie,It-1),qt(pe,xe,It-1),qt(pe,xe,kt),qt(Zt,ie,kt),[-Bt,0,Xt],[Ee,0],[le,0],[le,W/3.1],[Ee,W/3.1],Te(at,.5),Te(at,.5),Te(at,.92),Te(at,.92)),pt.quad(qt(pe,xe,kt),qt(zt,Yt,kt),qt(ge,me,kt),qt(Zt,ie,kt),[0,1,0],[le,0],[le,1.4],[Ee,1.4],[Ee,0],ee(10129020)),pt.box(...ne(Ot,Nt,-q/2+.2),kt,kt+.7,Mt/2,.2,Math.atan2(gt-K,ht-ct),Te(at,.85),Te(at,.7),1.6);for(let Jt=-Mt/2+.7;Jt<Mt/2-.4;Jt+=2.2){let Le=Ot+(ht-ct)/Mt*Jt,ce=Nt+(gt-K)/Mt*Jt,[Ce,mn]=ne(Le,ce,q/2-.35);pt.box(Ce,mn,kt+1.5,kt+2.7,.6,.35,Math.atan2(gt-K,ht-ct),Te(at,.9+Qt(Le)*.15),Te(at,.75),1.6)}tt>72&&(Q.push([Ot,Nt,Bt,Xt]),tt=0)}for(let[Y,ct,K,ht]of Q)ei=u(Y,ct),et={drop:-8},dt(Y+K*2,ct+ht*2,5.4,18+Qt(Y)*4,Qt(ct)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),et=null;for(let Y of rt){ei=u(Y.x,Y.y);let ct=1e9,K=[1,0];for(let Mt=0;Mt<B;Mt++){let Bt=h[Mt],Xt=h[(Mt+1)%B],Ot=Fn(Y.x,Y.y,...Bt,...Xt);if(Ot<ct){ct=Ot;let Nt=Math.hypot(Xt[0]-Bt[0],Xt[1]-Bt[1]);K=[(Xt[0]-Bt[0])/Nt,(Xt[1]-Bt[1])/Nt]}}let ht=Y.w/2+4.5,gt=Math.atan2(K[1],K[0]);et={drop:-8};for(let Mt of[-1,1])dt(Y.x+K[0]*Mt*(ht+2),Y.y+K[1]*Mt*(ht+2),4.6,20,{sides:12,slits:[6,12,16]});F.masonry.box(Y.x,Y.y,6.5,17,ht+1,q/2+1,gt,at,ee(10129020),3);for(let Mt=-ht;Mt<=ht;Mt+=2.2)F.masonry.box(Y.x+K[0]*Mt-K[1]*(q/2+.7),Y.y+K[1]*Mt+K[0]*(q/2+.7),17,18.2,.6,.35,gt,Te(at,.9),Te(at,.75),1.6);for(let Mt of[-1,1]){let Bt=-K[1]*Mt,Xt=K[0]*Mt,Ot=(Nt,It)=>qt(Y.x+K[0]*Nt+Bt*(q/2+1.02),Y.y+K[1]*Nt+Xt*(q/2+1.02),It);F.trim.quad(Ot(-Y.w/2-.6,0),Ot(Y.w/2+.6,0),Ot(Y.w/2+.6,6.5),Ot(-Y.w/2-.6,6.5),[Bt,0,-Xt],[0,0],[0,0],[0,0],[0,0],ee(920586));for(let Nt=-Y.w/2;Nt<=Y.w/2;Nt+=.5)F.trim.box(Y.x+K[0]*Nt+Bt*(q/2+1.1),Y.y+K[1]*Nt+Xt*(q/2+1.1),5,6.4,.04,.04,gt,ee(1841688))}for(let Mt of[-1,1])Wt(Y.x-K[1]*Mt*(q/2+2),Y.y+K[0]*Mt*(q/2+2),5.5,[1,.6,.28],6,"torch");et=null}ei=0;for(let Y of ot)if(_[Y].count){let ct=_[Y].mesh(lt(Y));Y==="glow"&&(ct.castShadow=!1),l.add(ct)}return{gates:rt,towers:Q}})();function Ks(_,B=!1){let[W,q]=_.u,pt=-q,at=W,rt=Math.min(_.a,B?17:24),it=Bi(_.b,5.5,8),Tt=Bi(it*1.45,7.5,10.5),H=rt-Tt/2,tt=(2*rt-Tt)/2-.5,Q=-rt+tt,Y=(Zt,ie)=>[_.c[0]+W*Zt+pt*ie,_.c[1]+q*Zt+at*ie],ct=Math.min(0,et?.drop??0)-.3,K=(Zt,ie,le,Ee,Se,Jt,Le=F.masonry,ce=ee(14208960))=>{let Ce=[Y(Zt,le),Y(ie,le),Y(ie,Ee),Y(Zt,Ee),Y(Zt,le)],mn=ni(Ce)>0?1:-1,wn=Se===0?ct:Se;for(let Zn=0;Zn<4;Zn++){let[ri,Ri]=Ce[Zn],[ss,As]=Ce[Zn+1],Wo=Math.hypot(ss-ri,As-Ri),Wd=(As-Ri)/Wo*mn,Xd=-(ss-ri)/Wo*mn;Le.quad(qt(ri,Ri,wn),qt(ss,As,wn),qt(ss,As,Jt),qt(ri,Ri,Jt),[Wd,0,-Xd],[0,wn/4.5],[Wo/4.5,wn/4.5],[Wo/4.5,Jt/4.5],[0,Jt/4.5],Te(ce,.55),Te(ce,.55),ce,ce)}Le.quad(qt(...Ce[0],Jt),qt(...Ce[1],Jt),qt(...Ce[2],Jt),qt(...Ce[3],Jt),[0,1,0],[0,0],[1,0],[1,1],[0,1],Te(ce,.7))},ht=ee(15789284),gt=(Zt,ie,le,Ee,Se,Jt,Le=!0)=>{let ce=(mn,wn,Zn)=>{let[ri,Ri]=Le?Y(Zt+mn,ie+le*Zn):Y(Zt+le*Zn,ie+mn);return qt(ri,Ri,wn)},Ce=Le?[pt*le,0,-at*le]:[W*le,0,-q*le];F.masonry.quad(ce(-Jt-.22,Ee-.25,.06),ce(Jt+.22,Ee-.25,.06),ce(Jt+.22,Se,.06),ce(-Jt-.22,Se,.06),Ce,[0,0],[.3,0],[.3,1],[0,1],S),F.masonry.tri(ce(-Jt-.22,Se,.06),ce(Jt+.22,Se,.06),ce(0,Se+Jt*1.6+.3,.06),Ce,[0,0],[.3,0],[.15,.4],S),F.masonry.quad(ce(-Jt-.3,Ee-.3,.2),ce(Jt+.3,Ee-.3,.2),ce(Jt+.3,Ee-.15,.2),ce(-Jt-.3,Ee-.15,.2),Ce,[0,0],[.3,0],[.3,.05],[0,.05],Te(S,1.1)),F.glow.quad(ce(-Jt,Ee,.1),ce(Jt,Ee,.1),ce(Jt,Se,.1),ce(-Jt,Se,.1),Ce,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),F.glow.tri(ce(-Jt,Se,.1),ce(Jt,Se,.1),ce(0,Se+Jt*1.5,.1),Ce,[0,0],[0,0],[0,0],[.8,.5,.25])},Mt=10.5;K(Q-tt,Q+tt,-it,it,0,Mt,F.masonry,ht),K(Q-tt-.12,Q+tt+.12,-it-.12,it+.12,Mt-.7,Mt-.4,F.masonry,ee(12102808));for(let Zt=Q-tt+4.8;Zt<Q+tt-2;Zt+=4.6)for(let ie of[-1,1])gt(Zt,ie*it,ie,3,7.6,.62);St({c:Y(Q,0),u:_.u,a:tt,b:it,eave:Mt,rise:Math.min(it*Math.tan(Fi(56)),11),hip:!1,mat:"slate",tint:[.5,.52,.56],wall:"stone",gable:ht,oe:.4,og:.3,seed:3,sag:.08,dormers:[{s:-tt*.45,side:1},{s:tt*.3,side:1},{s:-tt*.1,side:-1}]});for(let Zt=Q-tt+2.5;Zt<Q+tt-1.5;Zt+=4.6)for(let ie of[-it-.45,it+.45]){let le=Math.sign(ie);K(Zt-.42,Zt+.42,ie-.45,ie+.45,0,4.2,F.masonry,Te(ht,.92)),K(Zt-.36,Zt+.36,ie-.3*le-.3,ie-.3*le+.3,4.2,7.8+Qt(Zt)*.6,F.masonry,Te(ht,.9))}let Bt=3.2,Xt=it*.72,Ot=Q-tt-Bt+.2;K(Ot-Bt,Ot+Bt,-Xt,Xt,0,7.5,F.masonry,ht),gt(Ot-Bt,0,-1,2.6,5.6,.75,!1),St({c:Y(Ot,0),u:_.u,a:Bt,b:Xt,eave:7.5,rise:Xt*Math.tan(Fi(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:ht,oe:.35,og:.2,seed:4});let Nt=Q+tt*.2;K(Nt-1.8,Nt+1.8,it,it+3.6,0,3.6,F.masonry,ht),St({c:Y(Nt,it+1.9),u:[pt,at],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:ht,oe:.3,og:.3,seed:5});{let Zt=(le,Ee,Se)=>{let[Jt,Le]=Y(Nt+le,Ee);return qt(Jt,Le,Se)},ie=[pt,0,-at];F.trim.quad(Zt(-.7,it+3.62,0),Zt(.7,it+3.62,0),Zt(.7,it+3.62,2.6),Zt(-.7,it+3.62,2.6),ie,[0,0],[.1,0],[.1,.1],[0,.1],T),K(Nt-1.4,Nt+1.4,it+3.6,it+4.4,0,.18,F.masonry,ee(11576464)),K(Nt-1.2,Nt+1.2,it+3.6,it+4,.18,.36,F.masonry,ee(12102808))}let It=Tt/2,kt=B?12:21,ne=B?17:31;K(H-It,H+It,-It,It,0,kt,F.masonry,ht),K(H-It*.92,H+It*.92,-It*.92,It*.92,kt,ne,F.masonry,Te(ht,.95));for(let Zt of[7,14])K(H-It-.12,H+It+.12,-It-.12,It+.12,Zt,Zt+.3,F.masonry,ee(12102808));K(H-It-.25,H+It+.25,-It-.25,It+.25,kt-.6,kt,F.masonry,ee(11576464)),K(H-It*.92-.3,H+It*.92+.3,-It*.92-.3,It*.92+.3,ne,ne+.7,F.masonry,ee(11576464));for(let Zt of[-1,1])for(let ie of[-1,1])K(H+Zt*It-.65,H+Zt*It+.65,ie*It-.65,ie*It+.65,0,9,F.masonry,Te(ht,.9)),K(H+Zt*It-.5,H+Zt*It+.5,ie*It-.5,ie*It+.5,9,kt-2,F.masonry,Te(ht,.88));let zt=It*.92;for(let Zt=0;Zt<4;Zt++){let ie=Zt*Math.PI/2,le=Math.cos(ie),Ee=Math.sin(ie),Se=[W*le-pt*Ee,0,-(q*le-at*Ee)];for(let Le of[-.42,.42]){let ce=(Ce,mn,wn)=>{let Zn=H+le*(zt+wn)-Ee*(Le*zt+Ce),ri=Ee*(zt+wn)+le*(Le*zt+Ce),[Ri,ss]=Y(Zn,ri);return qt(Ri,ss,mn)};F.masonry.quad(ce(-.8,kt+2.7,.04),ce(.8,kt+2.7,.04),ce(.8,kt+7.6,.04),ce(-.8,kt+7.6,.04),Se,[0,0],[.4,0],[.4,1],[0,1],S),F.masonry.tri(ce(-.8,kt+7.6,.04),ce(.8,kt+7.6,.04),ce(0,kt+8.6,.04),Se,[0,0],[.4,0],[.2,.3],S),F.trim.quad(ce(-.55,kt+3,.08),ce(.55,kt+3,.08),ce(.55,kt+7.4,.08),ce(-.55,kt+7.4,.08),Se,[0,0],[.1,0],[.1,.1],[0,.1],T),F.trim.tri(ce(-.55,kt+7.4,.08),ce(.55,kt+7.4,.08),ce(0,kt+8.1,.08),Se,[0,0],[.1,0],[0,.1],T);for(let Ce=kt+3.4;Ce<kt+7.2;Ce+=.55)F.trim.quad(ce(-.5,Ce,.14),ce(.5,Ce,.14),ce(.5,Ce+.12,.1),ce(-.5,Ce+.12,.1),[Se[0],.5,Se[2]],[0,0],[.2,0],[.2,.05],[0,.05],ee(3812900))}let Jt=(Le,ce,Ce)=>{let mn=H+le*(It+Ce)-Ee*Le,wn=Ee*(It+Ce)+le*Le,[Zn,ri]=Y(mn,wn);return qt(Zn,ri,ce)};F.masonry.quad(Jt(-.7,8.7,.04),Jt(.7,8.7,.04),Jt(.7,13.2,.04),Jt(-.7,13.2,.04),Se,[0,0],[.3,0],[.3,1],[0,1],S),F.trim.quad(Jt(-.45,9,.08),Jt(.45,9,.08),Jt(.45,13,.08),Jt(-.45,13,.08),Se,[0,0],[.1,0],[.1,.1],[0,.1],T);for(let Le=0;Le<12;Le++){let ce=Le/12*Math.PI*2,Ce=(Le+1)/12*Math.PI*2;F.masonry.tri(Jt(0,17,.05),Jt(Math.cos(ce),17+Math.sin(ce),.05),Jt(Math.cos(Ce),17+Math.sin(Ce),.05),Se,[0,0],[.1,0],[0,.1],ee(15722192))}}let Yt=(Zt,ie,le,Ee,Se,Jt,Le,ce)=>{for(let Ce=0;Ce<Jt;Ce++){let mn=Ce/Jt*Math.PI*2+Math.PI/Jt,wn=(Ce+1)/Jt*Math.PI*2+Math.PI/Jt,Zn=qt(Zt+Math.cos(mn)*Se,ie+Math.sin(mn)*Se,le),ri=qt(Zt+Math.cos(wn)*Se,ie+Math.sin(wn)*Se,le),Ri=qt(Zt,ie,Ee),ss=Math.hypot(Se,Ee-le),As=2*Se*Math.sin(Math.PI/Jt);F[Le].tri(Zn,ri,Ri,null,[0,0],[As/2.4,0],[As/4.8,ss/2.4],Te(ce,.85),Te(ce,.85),ce)}};for(let Zt of[-1,1])for(let ie of[-1,1]){let[le,Ee]=Y(H+Zt*(It*.92+.05),ie*(It*.92+.05));F.masonry.box(le,Ee,ne,ne+1.6,.45,.45,Math.atan2(q,W),ee(13155238),ee(13155238),1.6),Yt(le,Ee,ne+1.6,ne+5.2,.5,4,"masonry",ee(12628636))}let[ge,me]=Y(H,0),pe=Tt*(B?1:2.35);Yt(ge,me,ne+.6,ne+.6+pe,It,8,"slate",[.5,.52,.56]);for(let Zt=0;Zt<4;Zt++){let ie=Zt*Math.PI/2+Math.atan2(q,W),le=Math.cos(ie),Ee=Math.sin(ie),Se=It*.62,Jt=ne+.6+pe*.28,Le=(ce,Ce,mn)=>qt(ge+le*ce-Ee*Ce,me+Ee*ce+le*Ce,mn);F.trim.quad(Le(Se,-.5,Jt),Le(Se,.5,Jt),Le(Se,.5,Jt+1.3),Le(Se,-.5,Jt+1.3),[le,0,-Ee],[0,0],[.1,0],[.1,.1],[0,.1],ee(1380622));for(let ce of[1,-1])F.slate.quad(Le(Se+.3,ce*.7,Jt+1.2),Le(Se+.3,0,Jt+1.9),Le(Se-.9,0,Jt+1.9),Le(Se-.9,ce*.7,Jt+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}F.trim.box(ge,me,ne+.6+pe,ne+2.4+pe,.06,.06,0,ee(2762274)),F.trim.box(ge,me,ne+1.6+pe,ne+1.75+pe,.5,.05,Math.atan2(q,W),ee(2762274));let xe=[Y(-rt-6,-it-6),Y(rt+4,-it-6),Y(rt+4,it+6),Y(-rt-6,it+6)];return{centre:Y(H,0),top:ne+.6+pe+ei,yard:xe,ring:[Y(-rt-7,-it-2),Y(rt,-it-2),Y(rt,it+4),Y(-rt-7,it+4)]}}let Vo=new rn,Es=[];l.add(Vo);function Go(_,B){let W={};for(let q of ot){let pt=_[q];if(!pt.count)continue;let at=pt.mesh(lt(q));q==="glow"&&(at.castShadow=!1),at.userData.ranges=[],B.add(at),Es.push(at),W[q]=at}for(let q of z)q.T===_&&(q.ranges=[],ot.forEach((pt,at)=>{let rt=q.end[at]-q.start[at];if(rt>0){let it={mesh:W[pt],start:q.start[at],count:rt};q.ranges.push(it),W[pt].userData.ranges.push([it.start,it.start+rt,q])}}),delete q.T,delete q.start,delete q.end);for(let q of ot)_[q]=null;return W}for(let _ of Dt.values())Go(_,Vo);b.buildings+=b.infill+(b.sheds||0);let D=md({half:a,phone:n,noiseTex:M,U,floor:f.floor??-150});l.add(D.group);let mt=z.filter(_=>_.rings).flatMap(_=>_.rings),Pt=o.trees.filter(([_,B])=>!I.at(_,B)&&d(_,B,8)).concat(C),Et=dd(Pt,{phone:n,sunDir:m,bushes:P.filter(([_,B])=>d(_,B,8)),hAt:u,U,nearWater:(_,B)=>Ue(_,B,14),wild:{list:D.trees,at:D.height},impostors:t.impostors!==!1});l.add(Et.group),b.trees=Et.count;let ft=n_(o,{occ:x,houses:I,r:c,art:e,noiseTex:M,church:st,phone:n,plots:L,hAt:u,U,inside:d,rings:mt});l.add(ft.group),b.clutter=ft.count;for(let _ of[...Et.items,...ft.items])z.push(_),$.set(_.id,_);Es.push(...ft.pickables);let Kt=()=>({rings:z.filter(_=>_.rings&&!_.edit?.del).flatMap(_=>_.edit?_.rings.map(B=>B.map(W=>Tn(_,W))):_.rings),trees:z.filter(_=>_.type==="tree"&&!_.edit?.del).map(_=>{let[B,W]=_.edit?Tn(_,[_.x,_.y]):[_.x,_.y];return[B,W,_.H*.6*(_.edit?.s??1)]}),blots:z.filter(_=>_.blot&&!_.edit?.del).map(_=>{let[B,W]=_.edit?Tn(_,[_.x,_.y]):[_.x,_.y];return[B,W,_.blot*(_.edit?.s??1)]})}),ae=i_(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:st,half:a,plots:L,hAt:u,phone:n,U,...Kt()});l.add(ae.mesh),ae.water&&l.add(ae.water);let fe=new Dr(ui.sun,ui.sunPower);fe.castShadow=!0;let be=t.shadowSize||(n?2048:4096);fe.shadow.mapSize.set(be,be),fe.shadow.bias=-3e-4,fe.shadow.normalBias=.25,fe.shadow.camera.near=1,fe.shadow.camera.far=1800,l.add(fe,fe.target);let Pe=Oi(Vy(y,g),{repeat:!1,aniso:1});Pe.mapping=mo;let Re=null,_e=new tl,Ve=new _i(new J(0,1,0),0),Ke=new J;function en(_,B){_.updateMatrixWorld();let W=1e9,q=1e9,pt=-1e9,at=-1e9;for(let[Y,ct]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){_e.setFromCamera(new Ht(Y,ct),_);let K=_e.ray.direction,ht;K.y<-.05&&_e.ray.intersectPlane(Ve,Ke)?ht=Ke.clone():ht=_e.ray.origin.clone().addScaledVector(new J(K.x,0,K.z).normalize(),900);let gt=_e.ray.origin;ht.distanceTo(gt)>1100&&(ht=gt.clone().add(ht.sub(gt).setLength(1100))),W=Math.min(W,ht.x),pt=Math.max(pt,ht.x),q=Math.min(q,ht.z),at=Math.max(at,ht.z)}let rt=(W+pt)/2,it=(q+at)/2,Tt=Math.max(40,Math.hypot(pt-W,at-q)/2)*1.1+30;if(Tt=Math.min(Tt,n?380:520),!B&&Re&&Math.hypot(Re.x-rt,Re.z-it)<Re.R*.22&&Tt<Re.R*1&&Tt>Re.R*.6)return!1;Tt=Math.ceil(Tt/20)*20;let H=2*Tt/be,tt=Y=>Math.round(Y/H)*H;Re={x:tt(rt),z:tt(it),R:Tt};let Q=fe.shadow.camera;return Q.left=-Tt,Q.right=Tt,Q.top=Tt,Q.bottom=-Tt,Q.updateProjectionMatrix(),fe.target.position.set(Re.x,u(Re.x,-Re.z),Re.z),fe.position.copy(fe.target.position).addScaledVector(m,800),fe.target.updateMatrixWorld(),fe.updateMatrixWorld(),!0}let Pn=new Oe,Xe=new Oe,Ae=new Oe,gi=new Oe,qe=new Oe;function Tn(_,[B,W]){let q=_.edit||{},pt=Math.cos(q.rot||0),at=Math.sin(q.rot||0),rt=q.s??1,it=B-_.x,Tt=W-_.y;return[_.x+(q.dx||0)+rt*(pt*it-at*Tt),_.y+(q.dy||0)+rt*(at*it+pt*Tt)]}function is(_,B,W){let q=B.del?1e-4:B.s??1,pt=_.x+(B.dx||0),at=_.y+(B.dy||0),rt=u(pt,at)-u(_.x,_.y)+(B.lift||0);return W.makeTranslation(pt,_.z0+rt,-at),W.multiply(Xe.makeRotationY(B.rot||0)).multiply(Ae.makeScale(q,q,q)).multiply(gi.makeTranslation(-_.x,-_.z0,_.y)),W}function Dn(_){_.z0===void 0&&(_.z0=_.z??u(_.x,_.y));let B=_.edit||{},W=is(_,B,Pn),q=W.elements,pt=Math.cos(B.rot||0),at=Math.sin(B.rot||0);for(let rt of _.ranges||[]){let it=rt.mesh.geometry,Tt=it.attributes.position,H=it.attributes.normal,tt=rt.start*3,Q=(rt.start+rt.count)*3;rt.base||(rt.base={p:Tt.array.slice(tt,Q),n:H.array.slice(tt,Q)});let Y=rt.base.p,ct=rt.base.n,K=Tt.array,ht=H.array;for(let gt=0;gt<Y.length;gt+=3){let Mt=Y[gt],Bt=Y[gt+1],Xt=Y[gt+2];K[tt+gt]=q[0]*Mt+q[4]*Bt+q[8]*Xt+q[12],K[tt+gt+1]=q[1]*Mt+q[5]*Bt+q[9]*Xt+q[13],K[tt+gt+2]=q[2]*Mt+q[6]*Bt+q[10]*Xt+q[14];let Ot=ct[gt],Nt=ct[gt+2];ht[tt+gt]=pt*Ot+at*Nt,ht[tt+gt+1]=ct[gt+1],ht[tt+gt+2]=-at*Ot+pt*Nt}Tt.addUpdateRange(tt,Q-tt),Tt.needsUpdate=!0,H.addUpdateRange(tt,Q-tt),H.needsUpdate=!0,rt.mesh.userData.dirty=!0}if(_.inst){let[rt,it]=_.inst;_.baseM||(_.baseM=new Oe,rt.getMatrixAt(it,_.baseM)),rt.setMatrixAt(it,qe.multiplyMatrices(W,_.baseM)),rt.instanceMatrix.needsUpdate=!0,rt.userData.dirty=!0}_.matrix&&(_.baseM||(_.baseM=_.matrix.clone()),_.matrix.multiplyMatrices(W,_.baseM),Et.dirty())}let zi=new rn;l.add(zi);function Qe(_){let{id:B,x:W,y:q}=_;if($.has(B))return $.get(B);let pt=null;if(_.from){let at=$.get(_.from);if(!at)return null;if(at.ranges){pt={id:B,type:at.type,x:W,y:q,r:at.r,z:u(W,q),ranges:[],rings:at.rings&&at.rings.map(H=>H.map(([tt,Q])=>[tt+W-at.x,Q+q-at.y]))};let rt=pt.z-(at.z0??at.z),it=W-at.x,Tt=q-at.y;for(let H of at.ranges){let tt=H.mesh.geometry,Q=H.start*3,Y=(H.start+H.count)*3,ct=new Ge,K=(H.base?H.base.p:tt.attributes.position.array.slice(Q,Y)).slice();for(let gt=0;gt<K.length;gt+=3)K[gt]+=it,K[gt+1]+=rt,K[gt+2]-=Tt;ct.setAttribute("position",new nn(K,3)),ct.setAttribute("normal",new nn((H.base?H.base.n:tt.attributes.normal.array.slice(Q,Y)).slice(),3)),ct.setAttribute("uv",new nn(tt.attributes.uv.array.slice(H.start*2,(H.start+H.count)*2),2)),ct.setAttribute("color",new nn(tt.attributes.color.array.slice(Q,Y),3));let ht=new Ne(ct,H.mesh.material);ht.castShadow=H.mesh.castShadow,ht.receiveShadow=!0,ht.userData.ranges=[[0,H.count,pt]],zi.add(ht),Es.push(ht),pt.ranges.push({mesh:ht,start:0,count:H.count})}}else at.type==="tree"?pt=Et.add(at.kind,W,q,at):at.inst&&(pt=ft.add(at.kind,W,q,at))}else if(Me[_.type]||_.type==="church"){let at=Ct(),rt=_.rot0??0;if(_.type==="church"){let Tt={c:[W,q],u:[Math.cos(rt),Math.sin(rt)],a:17,b:6.5,fill:1},H=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([Q,Y])=>[W+Tt.u[0]*Q-Tt.u[1]*Y,q+Tt.u[1]*Q+Tt.u[0]*Y]);_t(B,"church",W,q,22,H,at);let tt=Ks(Tt);pt=Lt({rings:[tt.yard.concat([tt.yard[0]])]})}else{let[Tt,H]=ye(_.type,.5,.5);pt=oe(B,_.type,W,q,rt,Tt,H,at)}z.pop(),$.delete(B),pt.T=at;let it=z.length;z.push(pt),Go(at,zi),z.length=it}else _.type==="tree"||_.type==="bush"||_.type.startsWith("tree:")?pt=Et.add(_.type,W,q,null):pt=ft.add(_.type,W,q,null);return pt?(pt.id=B,pt.added=!0,z.push(pt),$.set(B,pt),pt):null}for(let _ of r.added||[])Qe(_);for(let[_,B]of Object.entries(r.objects||{})){let W=$.get(_);W&&(W.edit=B,Dn(W))}let $n=()=>{for(let _ of Es)_.userData.dirty&&(_.geometry.computeBoundingSphere(),_.isInstancedMesh&&_.computeBoundingSphere(),_.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&($n(),ae.repaint(Kt()));let Ts=(_,B)=>{let W=_.userData.ranges,q=0,pt=W.length-1;for(;q<=pt;){let at=q+pt>>1;if(B<W[at][0])pt=at-1;else if(B>=W[at][1])q=at+1;else return W[at][2]}return null};return{root:l,sun:fe,sunDir:m,sky:Pe,stats:b,church:st,scene:o,objects:z,byId:$,hAt:u,ground:ae,U,smoke:w,glows:v,area:h,wall:Ho,inside:d,trees:Et,wild:D,land:f,fog:new Ir(ui.fog,ui.fogDensity),background:new ve(ui.fog),update(_,B=!1){return Et.lod(_),en(_,B)},setSun(_){m.copy(_),Re=null},materials:[Et.material],pick(_){let B=_.intersectObjects([...Es,...Et.pickables()],!1);for(let it of B){let Tt=it.object.userData.ranges?Ts(it.object,it.faceIndex*3):it.object.userData.items?.[it.instanceId];if(Tt&&!Tt.edit?.del)return{object:Tt,point:it.point}}let W=_.intersectObject(ae.mesh,!1)[0];if(!W)return null;let q=W.point.x,pt=-W.point.z,at=null,rt=1e9;for(let it of[...o.lines,...o.waterLines||[]])if(it.i!==void 0)for(let Tt=0;Tt<it.p.length-1;Tt++){let H=Fn(q,pt,...it.p[Tt],...it.p[Tt+1])-it.w/2;H<rt&&(rt=H,at=it)}return{point:W.point,line:rt<1.5?at:null}},groundAt(_){let B=_.intersectObject(ae.mesh,!1)[0];return B?B.point:null},onBuilding(_,B){return I.at(_,B)===1},edit(_,B){_.edit=B,Dn(_)},add:Qe,commit({ground:_=!0}={}){$n(),_&&ae.repaint(Kt())},smokeNow(){return w.map(_=>{let B=_.owner&&$.get(_.owner);if(!B||!B.edit)return _;if(B.edit.del)return null;let[W,q]=Tn(B,[_.x,_.y]);return{..._,x:W,y:q,z:_.z+u(W,q)-u(_.x,_.y)}}).filter(Boolean)},glowsNow(){return v.map(_=>{let B=_.owner&&$.get(_.owner);if(!B||!B.edit)return _;if(B.edit.del)return null;let[W,q]=Tn(B,[_.x,_.y]);return{..._,x:W,y:q,z:_.z+u(W,q)-u(_.x,_.y)}}).filter(Boolean)}}}function xd(i,t){let e=i.length-1,n=ni(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),f=r(l,c),u=1+h[0]*f[0]+h[1]*f[1],d=t/Math.max(u,.3);s.push([l[0]+(h[0]+f[0])*d,l[1]+(h[1]+f[1])*d])}return s.push(s[0]),s}function Jh(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function vd(i){let t=i.slice(0,-1),e=Math.abs(ni(i)),n=es(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),f=t.map(([y,g])=>[(y-n.c[0])*s+(g-n.c[1])*r,(y-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let y=0;y<h;y++){let g=-n.b+(y+.5)*l,m=[];for(let b=0;b<f.length;b++){let M=f[b],x=f[(b+1)%f.length];M[1]>g!=x[1]>g&&m.push(M[0]+(g-M[1])/(x[1]-M[1])*(x[0]-M[0]))}m.sort((b,M)=>b-M);for(let b=0;b+1<m.length;b+=2)for(let M=Math.max(0,Math.ceil((m[b]+n.a)/l-.5));M<Math.min(c,Math.floor((m[b+1]+n.a)/l+.5));M++)u[y*c+M]=1}let d=[],p=new Int32Array(c);for(let y=0;y<5;y++){let g=null;p.fill(0);for(let C=0;C<h;C++){for(let L=0;L<c;L++)p[L]=u[C*c+L]?p[L]+1:0;let P=[];for(let L=0;L<=c;L++){let w=L<c?p[L]:0,v=L;for(;P.length&&P[P.length-1][1]>=w;){let[A,V]=P.pop(),O=V*(L-A);V>0&&(!g||O>g.area)&&(g={area:O,i0:A,i1:L,j0:C-V+1,j1:C+1}),v=A}P.push([v,w])}}if(!g)break;let m=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(m,b)<2.6||m*b<14)break;for(let C=g.j0;C<g.j1;C++)for(let P=g.i0;P<g.i1;P++)u[C*c+P]=0;let M=-n.a+(g.i0+g.i1)/2*l,x=-n.b+(g.j0+g.j1)/2*l,I=[n.c[0]+s*M+o*x,n.c[1]+r*M+a*x];d.push(m>=b?{c:I,u:[s,r],a:m/2,b:b/2}:{c:I,u:[o,a],a:b/2,b:m/2})}return d}function Rn(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new nn(n,3)),i.index?i.toNonIndexed():i}function qy(){let i=new Qn(.32,.32,.92,12,4),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new nn(n,3)),i.toNonIndexed()}function Yy(){let i=[],t=new vn(2.3,.18,1.25);t.translate(0,.72,0),i.push(Rn(t,[1,1,1]));for(let s of[-.6,.6]){let r=new vn(2.3,.4,.07);r.translate(0,.98,s),i.push(Rn(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new vn(.07,.4,1.25);r.translate(s,.98,0),i.push(Rn(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new Qn(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(Rn(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new vn(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(Rn(r,[.8,.8,.8]))}let e=new vn(1.4,.4,.9);e.translate(-.2,1,0),i.push(Rn(e,[1.3,1.15,.8]));let n=kr(i);return n.computeVertexNormals(),n}function $y(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new Qn(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(Rn(r,[.85+s%2*.15,.8,.72]))}return kr(i)}function yd(i){let t=new Hs(.5,0),e=t.getAttribute("position"),n=Je(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=Io(t,.001);return s.computeVertexNormals(),Rn(s.toNonIndexed(),[1,1,1])}function Zy(){return Rn(new vn(.8,.7,.8).translate(0,.35,0),[1,1,1])}function Jy(){let i=new Gs(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),Rn(i,[1.5,1.35,1.05])}function Ky(i){let t=Je(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,f=.25+t()*.35,u=.025+t()*.02,d=.1+t()*.18,p=a+(t()-.5),y=c+Math.cos(p)*d,g=h+Math.sin(p)*d,m=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-m,0,h-b,c+m,0,h+b,y,f,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new Ge;s.setAttribute("position",new we(e,3)),s.setAttribute("color",new we(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function jy(){let i=[],t=new vn(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(Rn(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new vn(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(Rn(s,[1,1,1]))}return kr(i)}function Qy(){let i=[];for(let t=0;t<5;t++){let e=new Qn(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(Rn(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new vn(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(Rn(e,[.95-t%2*.12,.92,.85]))}return kr(i)}function t_(){let i=new Gs(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let e=0;e<t.count;e++){let n=1+Math.sin(t.getX(e)*7+t.getY(e)*5)*.04;t.setXYZ(e,t.getX(e)*n,t.getY(e),t.getZ(e)*n)}return i.translate(0,-.35,0),i.computeVertexNormals(),Rn(i,[1.6,1.35,.8])}function e_(){let i=[],t=new vn(2,.5,.7);t.translate(0,.35,0),i.push(Rn(t,[.9,.9,.9]));let e=new vn(1.85,.05,.55);return e.translate(0,.58,0),i.push(Rn(e,[.18,.2,.2])),kr(i)}function n_(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:f,rings:u}){let d=s.wood?Oi(s.wood):null,p=qs(new Ze({map:d,vertexColors:!0,roughness:.9}),r,{key:"prop",U:h}),y=qs(new Ze({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),g=Uo(new Ze({vertexColors:!0,roughness:1,side:tn,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),m={barrel:{geo:qy(),mat:p,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:Zy(),mat:p,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:Yy(),mat:p,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:$y(),mat:p,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:jy(),mat:p,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:Qy(),mat:p,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:Jy(),mat:y,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:yd(3),mat:y,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:t_(),mat:y,list:[],pal:[13150312,12097624,11045456],blot:1.6},trough:{geo:e_(),mat:p,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:yd(7),mat:y,list:[],pal:[9077364,8024678,10130050,6972506],small:!0},tuft:{geo:Ky(5),mat:g,list:[],pal:[10135640,9083464,11579488,8030784,10525272],small:!0,noShadow:!0}},b=(U,N,k=.6)=>f(U,N,6)&&!t.at(U,N)&&!t.at(U+k,N)&&!t.at(U-k,N)&&!t.at(U,N+k)&&!t.at(U,N-k),M=new zn(i.half);for(let U of u)M.stroke(U,9,!0);let x=(U,N,k,X,R=1,j=0)=>{m[U].list.push([N,k,X,R,j])},I=a?.65:1;for(let U of i.lines){if(U.k==="trail"&&n()<.5)continue;let N=n()*8;for(let k=0;k<U.p.length-1;k++){let[X,R]=U.p[k],[j,ot]=U.p[k+1],lt=Math.hypot(j-X,ot-R),At=(j-X)/lt,Dt=(ot-R)/lt,z=Math.atan2(Dt,At);for(let $=N;$<lt;$+=5+n()*9){if(n()>I)continue;let Ct=n()<.5?1:-1,G=U.w/2+1.2+n()*2.2,F=X+At*$-Dt*Ct*G,et=R+Dt*$+At*Ct*G;if(!b(F,et,.9))continue;let _t=M.at(F,et),Lt=n();if(!_t){Lt<.25?x("rock",F,et,n()*6.3,.5+n()*.7):Lt<.36?x("fence",F,et,z+(n()-.5)*.2):Lt<.42&&x("haystack",F,et,n()*6.3,.8+n()*.4);continue}if(Lt<.06&&U.k!=="trail")x("cart",F,et,z+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(Lt<.3){let nt=1+Math.floor(n()*4);for(let yt=0;yt<nt;yt++)x("barrel",F+(n()-.5)*1.6,et+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(Lt<.5){let nt=1+Math.floor(n()*3);for(let yt=0;yt<nt;yt++){let E=F+(n()-.5)*1.8,Ut=et+(n()-.5)*1.8,xt=z+(n()-.5)*.6;x("crate",E,Ut,xt,.85+n()*.35),n()<.35&&x("crate",E,Ut,xt+(n()-.5)*.5,.75,.7)}}else if(Lt<.62)x("woodpile",F,et,z+(n()-.5)*.3,.9+n()*.3);else if(Lt<.72){let nt=2+Math.floor(n()*4);for(let yt=0;yt<nt;yt++)x("sack",F+(n()-.5)*1.4,et+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else Lt<.78?x("trough",F,et,z+(n()-.5)*.2):Lt<.92?x("fence",F,et,z+(n()-.5)*.15):x("rock",F,et,n()*6.3,.6+n()*.6)}N=0}}for(let{c:[U,N],u:[k,X],a:R,b:j}of l){let ot=Math.atan2(X,k),lt=Math.floor(n()*4);[[R,j,0],[j,R,Math.PI/2],[R,j,Math.PI],[j,R,-Math.PI/2]].forEach(([At,Dt,z],$)=>{let Ct=Math.cos(ot+z),G=Math.sin(ot+z),F=-G,et=Ct;for(let _t=-At+1;_t<=At-1+.001;_t+=2)$===lt&&Math.abs(_t)<1.1||x("wattle",U+Ct*_t-F*Dt,N+G*_t-et*Dt,ot+z+(n()-.5)*.05)})}for(let U of i.lines)for(let N=0;N<U.p.length-1;N++){let[k,X]=U.p[N],[R,j]=U.p[N+1],ot=Math.hypot(R-k,j-X),lt=(R-k)/ot,At=(j-X)/ot;for(let Dt=n()*2;Dt<ot;Dt+=(a?2.6:1.5)+n()*2){let z=(n()-.5)*(U.w+4),$=k+lt*Dt-At*z,Ct=X+At*Dt+lt*z;e.at($,Ct)||!f($,Ct,6)||o&&Jh(o.yard,$,Ct)||x("pebble",$,Ct,n()*6.3,.22+n()*.4)}for(let Dt=n()*3;Dt<ot;Dt+=(a?2.2:1.1)+n()*1.5){let z=n()<.5?1:-1,$=U.w/2+.2+n()*1.8,Ct=k+lt*Dt-At*z*$,G=X+At*Dt+lt*z*$;if(t.at(Ct,G)||!f(Ct,G,6))continue;let F=1+Math.floor(n()*3);for(let et=0;et<F;et++)x("tuft",Ct+(n()-.5)*.8,G+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let U=Je(91),N=a?3500:9e3;for(let k=0;k<N;k++){let X=(U()-.5)*2*i.half,R=(U()-.5)*2*i.half;if(!M.at(X,R)||t.at(X,R)||!f(X,R,6))continue;let j=U();j<.4?x("pebble",X,R,U()*6.3,.25+U()*.45):j<.75?x("tuft",X,R,U()*6.3,.7+U()*.9):j<.84?x("rock",X,R,U()*6.3,.4+U()*.5):j<.9?x("barrel",X,R,U()*6.3,.9+U()*.2):j<.95?x("crate",X,R,U()*6.3,.8+U()*.3):j<.98?x("sack",X,R,U()*6.3,1):x("haystack",X,R,U()*6.3,.7+U()*.3)}}let C=new rn,P=new fn,L=new ve,w=[],v=[],A=0,V={};for(let[U,N]of Object.entries(m)){let k=N.small?0:48;if(!N.list.length&&!k)continue;let X=new Gn(N.geo,N.mat,N.list.length+k);X.userData.items=[],N.list.forEach(([R,j,ot,lt,At],Dt)=>{let z=c(R,j);if(P.position.set(R,z+At-.03,-j),P.rotation.set(U==="rock"||U==="pebble"?n()*.5:0,ot,0),P.scale.setScalar(lt),P.updateMatrix(),X.setMatrixAt(Dt,P.matrix),X.setColorAt(Dt,L.setHex(N.pal[Math.floor(n()*N.pal.length)]).multiplyScalar(.85+n()*.3)),!N.small){let $={id:`p${U}${Dt}`,type:"prop",kind:U,x:R,y:j,z,r:(N.blot||.6)*lt*1.3,blot:At?0:N.blot*lt,inst:[X,Dt]};w.push($),X.userData.items[Dt]=$}}),X.count=N.list.length,X.instanceColor||X.setColorAt(0,L.set(1,1,1)),X.castShadow=!N.noShadow&&U!=="pebble",X.receiveShadow=!0,X.computeBoundingSphere(),C.add(X),V[U]=X,N.small||v.push(X),A+=N.list.length}let O=0;return{group:C,count:A,items:w,pickables:v,add(U,N,k,X){let R=X?X.kind:U,j=V[R];if(!j||j.count>=j.instanceMatrix.count)return null;let ot=j.count++,lt=c(N,k);if(X){let Dt=new Oe;X.inst[0].getMatrixAt(X.inst[1],Dt),Dt.elements[12]=N,Dt.elements[13]=lt-.03,Dt.elements[14]=-k,j.setMatrixAt(ot,Dt),X.inst[0].getColorAt(X.inst[1],L)}else P.position.set(N,lt-.03,-k),P.rotation.set(0,n()*6.3,0),P.scale.setScalar(1),P.updateMatrix(),j.setMatrixAt(ot,P.matrix),L.setHex(m[R].pal[0]);j.setColorAt(ot,L),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,j.userData.dirty=!0;let At={id:`pa${O++}`,type:"prop",kind:R,x:N,y:k,z:lt,r:m[R].blot*1.3,blot:m[R].blot,inst:[j,ot]};return j.userData.items[ot]=At,w.push(At),At}}}function i_(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:f,blots:u}){let d=e,p=d/(2*r),y=E=>(E+r)*p,g=E=>(r-E)*p,m=ns(d),b=m.getContext("2d"),M=ns(d),x=M.getContext("2d"),I=Math.min(d,2048),C=I/(2*r),P=ns(I),L=P.getContext("2d"),w=E=>(E+r)*C,v=E=>(r-E)*C,A=(E,Ut,xt=y,wt=g)=>{E.beginPath();for(let Rt of Ut)for(let ut of Rt)ut.forEach(([vt,T],S)=>S?E.lineTo(xt(vt),wt(T)):E.moveTo(xt(vt),wt(T))),E.closePath()},V=(E,Ut)=>{E.beginPath(),Ut.forEach(([xt,wt],Rt)=>Rt?E.lineTo(y(xt),g(wt)):E.moveTo(y(xt),g(wt)))},O=(E,Ut)=>{let xt=Math.ceil(d/E),wt=ns(xt),Rt=wt.getContext("2d");Rt.lineCap=Rt.lineJoin="round",Rt.scale(1/E,1/E),Ut(Rt),x.imageSmoothingEnabled=!0,x.drawImage(wt,0,0,d,d)},U=E=>{x.globalCompositeOperation="multiply",x.fillStyle=E,x.fillRect(0,0,d,d),x.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",x.fillStyle="#000",x.fillRect(0,0,d,d)},N=i.lines.filter(E=>E.k!=="trail"),k=i.lines.filter(E=>E.k==="trail"),X=i.waterLines||[],R=(E,Ut,xt,wt)=>{let Rt=Je(wt),ut=[],vt=0;for(let T=0;T<E.length;T++){let S=E[Math.max(0,T-1)],Z=E[Math.min(E.length-1,T+1)],bt=Math.hypot(Z[0]-S[0],Z[1]-S[1])||1,St=-(Z[1]-S[1])/bt,dt=(Z[0]-S[0])/bt;T&&(vt+=Math.hypot(E[T][0]-E[T-1][0],E[T][1]-E[T-1][1]));let Wt=Ut+Math.sin(vt/9+wt)*xt+(Rt()-.5)*xt*.5;ut.push([E[T][0]+St*Wt,E[T][1]+dt*Wt])}return ut},j=(E,Ut=2.5)=>{let xt=[E[0]];for(let wt=1;wt<E.length;wt++){let[Rt,ut]=E[wt-1],[vt,T]=E[wt],S=Math.max(1,Math.ceil(Math.hypot(vt-Rt,T-ut)/Ut));for(let Z=1;Z<=S;Z++)xt.push([Rt+(vt-Rt)*Z/S,ut+(T-ut)*Z/S])}return xt},ot=(E,Ut,xt,wt,Rt)=>{let ut=j(Ut.p,3),vt=Je(wt);E.strokeStyle=`rgba(255,255,255,${Rt})`;for(let T=0;T<ut.length-1;T++){let S=(Ut.w+xt)*(.8+.5*vt())*(1+.3*Math.sin(T*.7+wt));E.lineWidth=Math.max(1,S*p),E.beginPath(),E.moveTo(y(ut[T][0]),g(ut[T][1])),E.lineTo(y(ut[T+1][0]),g(ut[T+1][1])),E.stroke()}},lt=(E,Ut=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([xt,wt])=>[E.c[0]+E.u[0]*xt*(E.a-Ut)-E.u[1]*wt*(E.b-Ut),E.c[1]+E.u[1]*xt*(E.a-Ut)+E.u[0]*wt*(E.b-Ut)]),At=null,Dt=null;function z({rings:E,trees:Ut,blots:xt}){let wt=Je(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,d,d),x.lineCap=x.lineJoin="round",x.fillStyle="rgb(150,150,150)",x.fillRect(0,0,d,d),x.fillStyle="#fff",A(x,i.wood),x.fill("evenodd");for(let ut of i.lawns)x.fillStyle=ut.k==="play"?"#000":"rgb(175,175,175)",A(x,[ut.p]),x.fill("evenodd");O(6,ut=>{ut.strokeStyle="rgba(0,0,0,0.9)";for(let vt of N)ut.lineWidth=(vt.w+7)*p,V(ut,vt.p),ut.stroke();for(let vt of k)ut.lineWidth=(vt.w+2.5)*p,V(ut,vt.p),ut.stroke();ut.lineWidth=6*p,ut.fillStyle="rgba(0,0,0,0.85)",A(ut,E.map(vt=>[vt])),ut.stroke(),ut.fill();for(let vt of o)A(ut,[[lt(vt)]]),ut.fill();s&&(ut.fillStyle="#000",A(ut,[[s.yard]]),ut.fill())}),U("#00ff00"),O(4,ut=>{ut.strokeStyle="rgba(255,255,255,0.35)";for(let vt of N)ut.lineWidth=(vt.w+6)*p,V(ut,vt.p),ut.stroke();ut.strokeStyle="rgba(255,255,255,0.4)",ut.lineWidth=5*p,A(ut,E.map(vt=>[vt])),ut.stroke(),s&&(ut.fillStyle="rgba(255,255,255,0.55)",A(ut,[[s.yard]]),ut.fill());for(let vt of N)for(let T of[vt.p[0],vt.p[vt.p.length-1]]){let S=(vt.w+4)*p,Z=ut.createRadialGradient(y(T[0]),g(T[1]),0,y(T[0]),g(T[1]),S);Z.addColorStop(0,"rgba(255,255,255,0.7)"),Z.addColorStop(1,"rgba(255,255,255,0)"),ut.fillStyle=Z,ut.fillRect(y(T[0])-S,g(T[1])-S,2*S,2*S)}}),N.forEach((ut,vt)=>ot(x,ut,.8,vt*13+1,1)),k.forEach((ut,vt)=>ot(x,ut,.2,vt*7+3,.75)),x.fillStyle="rgba(255,255,255,0.9)";for(let ut of o)A(x,[[lt(ut,.3)]]),x.fill();U("#ff0000");let Rt=[];i.lines.forEach((ut,vt)=>{let T=j(ut.p),S=ut.k==="trail"?.45:Math.min(ut.w/2-.3,.9);if((ut.k==="trail"?[-S,S]:[-S,S,(wt()-.5)*2.4,(wt()-.5)*1.6]).forEach((bt,St)=>{x.strokeStyle=`rgba(255,255,255,${(ut.k==="trail"?.3:.5)*(St<2?1:.6)})`,x.lineWidth=(St<2?.45:.32)*p,St>=2&&(x.setLineDash([(6+wt()*14)*p,(1+wt()*6)*p]),x.lineDashOffset=wt()*50*p),V(x,R(T,bt,St<2?.22:.8,vt*7+St)),x.stroke(),x.setLineDash([])}),ut.k!=="trail")for(let bt=0;bt<T.length;bt++){if(wt()>.14)continue;let St=T[Math.max(0,bt-1)],dt=T[Math.min(T.length-1,bt+1)],Wt=Math.hypot(dt[0]-St[0],dt[1]-St[1])||1;if(a(T[bt][0],T[bt][1])-(a(St[0],St[1])+a(dt[0],dt[1]))/2>.05&&wt()<.6)continue;let te=Math.atan2(dt[1]-St[1],dt[0]-St[0]),jt=-(dt[1]-St[1])/Wt,Vt=(dt[0]-St[0])/Wt,re=wt()<.6?wt()<.5?-S:S:(wt()-.5)*ut.w*.8;Rt.push([T[bt][0]+jt*re,T[bt][1]+Vt*re,.8+wt()*2.8,.4+wt()*.8,te])}});for(let[ut,vt,T,S,Z]of Rt){x.save(),x.translate(y(ut),g(vt)),x.rotate(-Z);let bt=2+Math.floor(wt()*4);for(let St=0;St<bt;St++){let dt=(wt()-.5)*T*1.6*p,Wt=(wt()-.5)*S*.9*p,$t=T*(.35+wt()*.5)*p,te=S*(.6+wt()*.6)*p,jt=x.createRadialGradient(dt,Wt,0,dt,Wt,$t);jt.addColorStop(0,"rgba(255,255,255,1)"),jt.addColorStop(.7,"rgba(255,255,255,0.9)"),jt.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=jt,x.save(),x.translate(dt,Wt),x.scale(1,te/$t),x.translate(-dt,-Wt),x.beginPath(),x.arc(dt,Wt,$t,0,7),x.fill(),x.restore()}x.restore()}x.strokeStyle="rgba(255,255,255,0.35)",x.lineWidth=.25*p;for(let ut of o)for(let vt=-ut.b+.6;vt<ut.b-.4;vt+=.7){let T=ut.a-.5;V(x,[[ut.c[0]-ut.u[0]*T-ut.u[1]*vt,ut.c[1]-ut.u[1]*T+ut.u[0]*vt],[ut.c[0]+ut.u[0]*T-ut.u[1]*vt,ut.c[1]+ut.u[1]*T+ut.u[0]*vt]]),x.stroke()}O(4,ut=>{ut.strokeStyle="rgba(255,255,255,0.5)";for(let vt of X)ut.lineWidth=(vt.w+6)*p,V(ut,vt.p),ut.stroke()}),x.strokeStyle="#fff";for(let ut of X)x.lineWidth=(ut.w+.6)*p,V(x,ut.p),x.stroke();x.fillStyle="#fff",A(x,i.water),x.fill("evenodd"),A(x,i.pools),x.fill("evenodd"),U("#0000ff"),L.fillStyle="#fff",L.fillRect(0,0,I,I);{let vt=Math.ceil(I/3),T=ns(vt),S=T.getContext("2d");S.fillStyle="#fff",S.fillRect(0,0,vt,vt),S.scale(1/3,1/3),S.strokeStyle="rgba(40,30,20,0.6)",S.fillStyle="rgba(40,30,20,0.85)",S.lineWidth=2.4*C,S.lineJoin="round",A(S,E.map(Z=>[Z]),w,v),S.stroke(),S.fill(),L.drawImage(T,0,0,I,I)}for(let[ut,vt,T]of Ut){let S=Math.max(2,T*.55*C),Z=L.createRadialGradient(w(ut),v(vt),0,w(ut),v(vt),S);Z.addColorStop(0,"rgba(30,26,16,0.5)"),Z.addColorStop(1,"rgba(30,26,16,0)"),L.fillStyle=Z,L.fillRect(w(ut)-S,v(vt)-S,2*S,2*S)}for(let[ut,vt,T]of xt){let S=Math.max(1.2,T*1.7*C),Z=L.createRadialGradient(w(ut),v(vt),0,w(ut),v(vt),S);Z.addColorStop(0,"rgba(30,22,14,0.6)"),Z.addColorStop(1,"rgba(30,22,14,0)"),L.fillStyle=Z,L.fillRect(w(ut)-S,v(vt)-S,2*S,2*S)}At&&(At.needsUpdate=!0,Dt.needsUpdate=!0)}z({rings:h,trees:f,blots:u}),At=Oi(m,{repeat:!1,srgb:!1,aniso:4}),Dt=Oi(P,{repeat:!1,srgb:!1,aniso:4});let $=E=>t[E]?Oi(t[E]):null,Ct={tMask:{value:At},tAO:{value:Dt},tNoise:{value:n},uHalf:{value:r},tRoad:{value:$("road")},tYard:{value:$("yard")},tGrass:{value:$("grass")},tMeadow:{value:$("meadow")},tRock:{value:$("stone")},uRoad:{value:new ve(14207150)},uYard:{value:new ve(9073760)},uSky:{value:new ve(13157564)},...c},G=Uo(new Ze({roughness:.95,color:16777215}),Ct,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky; float gWet, gPud;"+Md,map_fragment:`{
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
    }`},"ground"),F=l?4:2.5,et=Math.round(2*r/F),_t=new Vn(2*r,2*r,et,et);_t.rotateX(-Math.PI/2);let Lt=_t.attributes.position;for(let E=0;E<Lt.count;E++)Lt.setY(E,a(Lt.getX(E),-Lt.getZ(E)));_t.computeVertexNormals(),_t.computeBoundingSphere(),_t.computeBoundingBox();let nt=new Ne(_t,G);nt.receiveShadow=!0;let yt=null;if(X.length||i.water.length||i.pools.length){let E=new ul,Ut=[1,1,1];for(let wt of X){let Rt=j(wt.p,3),ut=wt.w*.45,vt=Rt.map(([S,Z])=>a(S,Z)),T=vt.map((S,Z)=>{let bt=1e9;for(let St=Math.max(0,Z-4);St<=Math.min(vt.length-1,Z+4);St++)bt=Math.min(bt,vt[St]);return bt+.35});for(let S=0;S<Rt.length-1;S++){let[Z,bt]=Rt[S],[St,dt]=Rt[S+1],Wt=Math.hypot(St-Z,dt-bt)||1,$t=-(dt-bt)/Wt,te=(St-Z)/Wt;if(vt[S]<-40||vt[S+1]<-40)continue;let jt=ut*(.85+.3*Qt(S+Z)),Vt=ut*(.85+.3*Qt(S+1+St)),re=T[S],Me=T[S+1];E.quad(qt(Z-$t*jt,bt-te*jt,re),qt(Z+$t*jt,bt+te*jt,re),qt(St+$t*Vt,dt+te*Vt,Me),qt(St-$t*Vt,dt-te*Vt,Me),[0,1,0],[0,0],[1,0],[1,1],[0,1],Ut);for(let ye=0;ye<6;ye++){let oe=ye/6*Math.PI*2,De=(ye+1)/6*Math.PI*2;E.tri(qt(St,dt,Me),qt(St+Math.cos(oe)*Vt,dt+Math.sin(oe)*Vt,Me),qt(St+Math.cos(De)*Vt,dt+Math.sin(De)*Vt,Me),[0,1,0],[0,0],[0,0],[0,0],Ut)}}}for(let wt of[...i.water,...i.pools]){let Rt=1e9;for(let[Z,bt]of wt[0]){let St=a(Z,bt);St>-40&&(Rt=Math.min(Rt,St))}if(Rt>1e8)continue;let ut=new hi(wt[0].map(([Z,bt])=>new Ht(Z,bt))),vt=new ts(ut),T=vt.getAttribute("position"),S=vt.getIndex();for(let Z=0;Z<S.count;Z+=3){let bt=[0,1,2].map(St=>{let dt=S.getX(Z+St);return qt(T.getX(dt),T.getY(dt),Rt-.15)});E.tri(bt[0],bt[1],bt[2],[0,1,0],[0,0],[0,0],[0,0],Ut)}}let xt=Uo(new Ze({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");yt=new Ne(E.geometry(),xt),yt.receiveShadow=!0}return{mesh:nt,water:yt,repaint:z,material:G}}var Kh="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fl=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new un(4,4,{type:Nn,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new un(4,4,{type:Nn,depthBuffer:!1})),this.quad=new Ne(new Vn(2,2)),this.quad.frustumCulled=!1,this.flat=new ys,this.flat.add(this.quad),this.cam=new Ni(-1,1,1,-1,0,1),this.sunUV=new Ht(.2,1.4),this.bright=new sn({uniforms:{tScene:{value:null}},vertexShader:Kh,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new sn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:Kh,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new sn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new ve(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new Ht(1,1)}},vertexShader:Kh,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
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
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new J).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=Gf.clamp((t.getWorldDirection(new J).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var s_=12,r_=32,wd=new TextDecoder,o_=0,a_=1,Sd=2,l_=5,dl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,c_(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?s_:r_)?wd.decode(this.buf.subarray(e,t)):h_(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Sd?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===o_)for(;this.buf[this.pos++]>127;);else if(e===Sd)this.pos=this.readVarint()+this.pos;else if(e===l_)this.pos+=4;else if(e===a_)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function c_(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Yr(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Yr(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function h_(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return wd.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function Ei(i,t){this.x=i,this.y=t}Ei.prototype={clone(){return new Ei(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Ei};Ei.convert=function(i){if(i instanceof Ei)return i;if(Array.isArray(i))return new Ei(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Ei(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var pl=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Ei(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Ei(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let f=t.readVarint();if(n=f&7,s=f>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let p of a)u.push(p[0]);let d=c(u);h=u.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=u_(a),d=[];for(let p of u)d.push(p.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};pl.types=["Unknown","Point","LineString","Polygon"];function u_(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=f_(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function f_(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var jh=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(d_(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new pl(this._pbf,e,this.extent,this._keys,this._values)}};function d_(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var ml=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new jh(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var p_="https://tiles.openfreemap.org/planet",Ad="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",gl=14,$r=6371e3,fi=Math.PI/180,Qh=["building","transportation","water","waterway","landcover","landuse","park"],Ed=i=>(i+180)/360*2**gl,Td=i=>(1-Math.log(Math.tan(i*fi)+1/Math.cos(i*fi))/Math.PI)/2*2**gl;function m_(i,t,e){let n=e/$r/fi,s=e/($r*Math.cos(t*fi))/fi,r=Math.floor(Ed(i-s)),o=Math.floor(Ed(i+s)),a=Math.floor(Td(t+n)),l=Math.floor(Td(t-n)),c=[];for(let h=r;h<=o;h++)for(let f=a;f<=l;f++)c.push({z:gl,x:h,y:f});return c}function g_(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],f=n[(c+1)%n.length],u=l(h),d=l(f);if(u&&a.push(h),u!==d){let p=(r-h[s])/(f[s]-h[s]);a.push([h[0]+(f[0]-h[0])*p,h[1]+(f[1]-h[1])*p])}}if(n=a,n.length<3)return[]}return n}function xl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],f=c[1]-l[1],u=0,d=1,p=!0;for(let[m,b]of[[-h,l[0]-t],[h,n-l[0]],[-f,l[1]-e],[f,s-l[1]]])if(m===0)b<0&&(p=!1);else{let M=b/m;m<0?M>d?p=!1:M>u&&(u=M):M<u?p=!1:M<d&&(d=M)}if(!p||u>=d){o=null;continue}let y=[l[0]+h*u,l[1]+f*u],g=[l[0]+h*d,l[1]+f*d];o&&u===0?o.push(g):(o=[y,g],r.push(o)),d<1&&(o=null)}return r}var x_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function v_(i,{x:t,y:e},n,s=[0,0]){let r=new ml(new dl(new Uint8Array(i))),o=$r*fi*Math.cos(n.lat*fi),a=$r*fi,l=2**gl,c={};for(let h of Qh){let f=r.layers[h],u=c[h]=[];if(!f)continue;let d=f.extent,p=([y,g])=>{let m=(t+y/d)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/d)/l)))/fi;return[(m-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let y=0;y<f.length;y++){let g=f.feature(y),m=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===2)for(let b of m)for(let M of xl(b,0,0,d,d))u.push({line:M.map(p),props:g.properties});else if(g.type===3){let b=0,M=null;for(let x of m){x.length>1&&x[0][0]===x[x.length-1][0]&&x[0][1]===x[x.length-1][1]&&x.pop();let I=x_(x);b||(b=Math.sign(I));let C=g_(x,0,d).map(p);Math.sign(I)===b?(M=C.length?[C]:null,M&&u.push({poly:M,props:g.properties})):M&&C.length&&M.push(C)}}}}return c}async function tu(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/$r/fi,lng:i.lng+n[0]/($r*Math.cos(i.lat*fi))/fi},o=(await(await e(p_)).json()).tiles[0],a=m_(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let f=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(f.status===204||f.status===404)return null;if(!f.ok)throw new Error(`map data: ${f.status}`);return v_(await f.arrayBuffer(),h,i,n)})),c=Object.fromEntries(Qh.map(h=>[h,[]]));for(let h of l)if(h)for(let f of Qh)c[f].push(...h[f]);return c}var cn=(i,t=2)=>Math.round(i*10**t)/10**t,y_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},No=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function __(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||Fn(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var M_={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function eu(i,t=400,{canopy:e=null}={}){let n=Je(7),s=(v,A=0)=>v[2]>-t-A&&v[0]<t+A&&v[3]>-t-A&&v[1]<t+A,r=v=>v.map(([A,V])=>[cn(A),cn(V)]),o=[];for(let v of i.transportation){if(!v.line||v.props.brunnel==="tunnel")continue;let A=M_[v.props.class];if(!A)continue;let[V,O]=A;v.props.class==="path"&&v.props.subclass==="pedestrian"&&(O=3),v.props.class==="path"&&v.props.subclass==="cycleway"&&(O=2.2);for(let U of xl(v.line,-t,-t,t,t)){let N=0;for(let k=1;k<U.length;k++)N+=Math.hypot(U[k][0]-U[k-1][0],U[k][1]-U[k-1][1]);N>4&&o.push({k:V,w:O,p:r(U)})}}let a=[],l=[],c=[];for(let v of i.water)!v.poly||v.props.brunnel==="tunnel"||!s(No(v.poly[0]))||(v.props.class==="swimming_pool"?l:a).push(v.poly.map(r));for(let v of i.waterway)if(!(!v.line||v.props.brunnel==="tunnel"))for(let A of xl(v.line,-t,-t,t,t))c.push({w:v.props.class==="river"?6.4:4.4,p:r(A)});let h=[];for(let v of i.building){if(!v.poly||v.props.hide_3d)continue;let A=__(v.poly[0]),V=Math.abs(y_(A));if(A.length<3||V<6)continue;let O=No(A);if(!s([(O[0]+O[2])/2,(O[1]+O[3])/2,(O[0]+O[2])/2,(O[1]+O[3])/2]))continue;let U=+v.props.render_height;h.push({ring:A,A:V,b:O,h:U&&U!==5?U:0})}let f=h.map((v,A)=>A),u=v=>{for(;f[v]!==v;)f[v]=f[f[v]],v=f[v];return v};{let A=new Map;h.forEach((O,U)=>{for(let N=Math.floor((O.b[0]-1)/40);N<=Math.floor((O.b[2]+1)/40);N++)for(let k=Math.floor((O.b[1]-1)/40);k<=Math.floor((O.b[3]+1)/40);k++){let X=N*100003+k;A.has(X)||A.set(X,[]),A.get(X).push(U)}});let V=(O,U)=>{if(O.b[0]>U.b[2]+.45||U.b[0]>O.b[2]+.45||O.b[1]>U.b[3]+.45||U.b[1]>O.b[3]+.45)return!1;for(let[N,k]of[[O.ring,U.ring],[U.ring,O.ring]])for(let[X,R]of N)for(let j=0;j<k.length;j++){let ot=k[j],lt=k[(j+1)%k.length];if(Fn(X,R,ot[0],ot[1],lt[0],lt[1])<.45)return!0}return!1};for(let O of A.values())for(let U=0;U<O.length;U++)for(let N=U+1;N<O.length;N++){let k=u(O[U]),X=u(O[N]);k!==X&&V(h[O[U]],h[O[N]])&&(f[Math.max(k,X)]=Math.min(k,X))}}let d=new Map;h.forEach((v,A)=>{let V=u(A);d.has(V)||d.set(V,[]),d.get(V).push(v)});let p=[],y=[],g=[],m=0;for(let v of d.values()){let A=v.map(lt=>lt.h).filter(Boolean).sort((lt,At)=>lt-At),V=v.reduce((lt,At)=>lt+At.A,0),O=v.every(lt=>lt.A<28),U=V>900||A.length&&A[A.length>>1]>13,N=Math.max(2.4,A.length?A[A.length>>1]:O?2.6:U?9.5:6.4+n()*1.6),k=n(),X=U?null:es(v.flatMap(lt=>lt.ring),V),R=!!X&&X.fill>.72&&X.b<9,j=0,ot=0;R&&(j=Math.min(4.2,Math.max(1.2,X.b*.62)),ot=Math.max(2.2,N-j*.55)),v.forEach((lt,At)=>{let Dt=R||U?null:es(lt.ring,lt.A),z=!!Dt&&Dt.fill>.7&&Dt.b<9,$=R?ot:N,Ct=m*64+At%64;if(R){let F=1e9,et=-1e9;for(let[_t,Lt]of lt.ring){let nt=(_t-X.c[0])*X.u[0]+(Lt-X.c[1])*X.u[1];nt<F&&(F=nt),nt>et&&(et=nt)}if(F=Math.max(-X.a,F),et=Math.min(X.a,et),et-F>1){let _t=(F+et)/2;$=ot+(n()-.5)*1.1;let Lt=n()<.8?k:n();y.push({c:[cn(X.c[0]+X.u[0]*_t),cn(X.c[1]+X.u[1]*_t)],u:X.u,a:cn((et-F)/2),b:X.b,h:cn($),r:cn(j*(.9+n()*.25)),t:cn(Lt,3),g:Ct,row:1})}}if(z){let F=Math.min(4.2,Math.max(1,Dt.b*.62));$=Math.max(2.2,N-F*.55),y.push({c:Dt.c,u:Dt.u,a:Dt.a,b:Dt.b,h:cn($),r:cn(F),t:cn(k,3),g:Ct})}let G=r([...lt.ring,lt.ring[0]]);p.push({p:G,h:cn($),t:cn((k+n()*.25)%1,3),s:O?1:0,g:Ct}),!R&&!z&&g.push({p:G,h:cn($),t:cn(k,3),g:m})}),m++}let b=[],M=[];for(let v of i.landcover)!v.poly||!s(No(v.poly[0]))||(v.props.class==="wood"?b.push(v.poly.map(r)):v.props.class==="grass"&&M.push({k:"lawn",p:v.poly.map(r)}));for(let v of i.landuse){if(!v.poly||!s(No(v.poly[0])))continue;let A=v.props.class==="pitch"||v.props.class==="stadium"?"pitch":v.props.class==="playground"?"play":v.props.class==="cemetery"?"lawn":null;A&&M.push({k:A,p:v.poly.map(r)})}for(let v of i.park)v.poly&&s(No(v.poly[0]))&&M.push({k:"lawn",p:v.poly.map(r)});let x=new zn(t),I=new zn(t),C=new zn(t);for(let v of o)x.stroke(v.p,v.w/2+(v.k==="trail"?.6:2));for(let v of p)x.fill([v.p]),x.stroke(v.p,3.2),C.stroke(v.p,18);for(let v of a)x.fill(v),x.stroke(v[0],.8,!0);for(let v of c)x.stroke(v.p,v.w/2+.8);for(let v of l)x.fill(v);for(let v of M)v.k!=="lawn"&&x.fill(v.p);for(let v of b)I.fill(v);let P=[],L=6.5,w=Math.floor(2*t/L);for(let v=0;v<w;v++)for(let A=0;A<w;A++){let V=-t+(v+.5+(n()-.5)*.9)*L,O=-t+(A+.5+(n()-.5)*.9)*L,U=n(),N=n();if(x.at(V,O))continue;let k=I.at(V,O);e?e(V,O)&&U<.9&&P.push([cn(V,1),cn(O,1),cn((k?5.5:4.5)+N*4.5,1),k?0:1]):k?U<.86&&P.push([cn(V,1),cn(O,1),cn(5.5+N*4.5,1),0]):U<(C.at(V,O)?.17:.06)&&P.push([cn(V,1),cn(O,1),cn(4+N*3.5,1),1])}return{half:t,walls:p,roofs:y,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:P}}var b_="https://nominatim.openstreetmap.org/search";var S_="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",Rd=6371e3,Fo=Math.PI/180;function w_(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var Cd=0;async function Id(i,t=fetch){let e=w_(i);if(e)return e;let n=Cd+1100-Date.now();n>0&&await new Promise(l=>setTimeout(l,n)),Cd=Date.now();let s=`${b_}?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,r=await t(s,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`search: ${r.status}`);let o=await r.json();if(!o.length)return null;let a=o.find(l=>l.category==="place")||o.find(l=>l.category!=="boundary")||o[0];return{lat:+a.lat,lng:+a.lon,name:E_(a.display_name||i)}}var E_=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function Pd(i,t,e=fetch,n=8){let o=Rd*Fo*Math.cos(i.lat*Fo),a=Rd*Fo,l=N=>(N+180)/360*8388608,c=N=>(1-Math.log(Math.tan(N*Fo)+1/Math.cos(N*Fo))/Math.PI)/2*8388608,h=l(i.lng-t/o),f=l(i.lng+t/o),u=c(i.lat+t/a),d=c(i.lat-t/a),p=Math.floor(h/256),y=Math.floor(f/256),g=Math.floor(u/256),m=Math.floor(d/256),b=(y-p+1)*256,M=(m-g+1)*256,I=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(b,M):Object.assign(document.createElement("canvas"),{width:b,height:M})).getContext("2d",{willReadFrequently:!0}),C=[];for(let N=p;N<=y;N++)for(let k=g;k<=m;k++)C.push((async()=>{let X=await e(`${S_}/15/${N}/${k}.png`,{mode:"cors"});if(!X.ok)throw new Error(`heights: ${X.status}`);let R=await createImageBitmap(await X.blob());I.drawImage(R,(N-p)*256,(k-g)*256)})());try{await Promise.all(C)}catch{return null}let P;try{P=I.getImageData(0,0,b,M).data}catch{return null}let L=(N,k)=>{let X=(Math.min(M-1,Math.max(0,k))*b+Math.min(b-1,Math.max(0,N)))*4;return P[X]*256+P[X+1]+P[X+2]/256-32768},w=Math.floor(2*t/n)+1,v=new Array(w*w);for(let N=0;N<w;N++)for(let k=0;k<w;k++){let X=-t+k*n,R=-t+N*n,j=l(i.lng+X/o)-p*256,ot=c(i.lat+R/a)-g*256,lt=Math.floor(j),At=Math.floor(ot),Dt=j-lt,z=ot-At;v[N*w+k]=(L(lt,At)*(1-Dt)+L(lt+1,At)*Dt)*(1-z)+(L(lt,At+1)*(1-Dt)+L(lt+1,At+1)*Dt)*z}let A=v.filter(N=>N>-100);if(!A.length)return null;let V=Math.min(...A);for(let N=0;N<v.length;N++)v[N]<V&&(v[N]=V);let O=V,U=.1;return{n:w,step:n,min:Math.round(O*10)/10,q:U,d:v.map(N=>Math.round((N-O)/U))}}var ou=400,T_=230,au=i=>i!=="waste",Oo={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},A_=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],lu=38,Ml=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},Bo=i=>i*Math.PI/180,Ss=(i,t=1)=>new ve(i).multiplyScalar(t),pn,Ai,_l,Xn,pi,$s,vl,bs=null,Cn=null,dn=null,cu=[0,0],hu=!1,uu=!1,Ys=null,Dd="",Zs=0,fu=!1,ke={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},qn={pins:new Map,rings:new Map,lines:new Map},Zr=new Map,mi,di,Ti;function Bd(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,vl.ratio);if(pn.setPixelRatio(e),pn.setSize(i,t),Ai&&(Ai.setPixelRatio(e),Ai.setSize(i,t)),bs){let n=pn.getDrawingBufferSize(new Ht);bs.setSize(n.x,n.y)}pi.aspect=i/t,pi.updateProjectionMatrix(),Zs=performance.now()+500}function du(i){$s=i,vl=Oo[i],Ai=null,bs&&(bs.dispose(),bs=null),Cn&&au(Cn.theme)?bs=new fl(pn,{samples:i==="low"?0:2,rays:vl.rays}):vl.bloom&&(Ai=new al(pn,new un(4,4,{type:Nn,samples:4})),Ai.addPass(new ll(Xn,pi)),_l=new Or(new Ht(256,256),dn?dn.theme.bloom:.5,.7,.9),Ai.addPass(_l),Ai.addPass(new cl),Ai.addPass(new Br({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),Bd(),Ml({t:"tier",tier:i})}function R_(){pn||(pn=new Fa({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),pn.info.autoReset=!1,pn.shadowMap.enabled=!0,pn.shadowMap.type=wh,pn.shadowMap.autoUpdate=!1,pn.toneMapping=Lr,Xn=new ys,pi=new kn(lu,1,2,6e3),mi=new rn,Xn.add(mi),pn.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),Od("The graphics were taken away.")}),addEventListener("resize",Bd),requestAnimationFrame(Gd))}function Od(i){uu||(uu=!0,Ml({t:"failed",why:String(i)}))}var C_=["ash","mud","cracked","asphalt","stained","rust"],Ld=null,Ud=null;function I_(){let i={};return Promise.all(C_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function P_(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return Pd(s,ou).catch(()=>null)}async function nu(i){hu=!0;let t=performance.now();try{let e=Cn.scene;if(!e){let[o,a]=await Promise.all([tu(Cn.origin,ou,fetch,i),au(Cn.theme)?P_(Cn.origin,i):null]);e=eu(o,ou),a&&(e.height=a)}let n=au(Cn.theme);n?Ud||=await _d():Ld||=await I_();let s=performance.now(),r=null;for(let o of Object.keys(Oo).slice(Object.keys(Oo).indexOf($s)))try{let a=Oo[o];if(n){let l=bd(e,{art:Ud,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:ui.fog,exposure:1,bloom:0}}}else r=ad(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:Ld});o!==$s&&du(o);break}catch(a){if(o==="low")throw a}if(dn&&(Xn.remove(dn.root),Do(dn.root)),dn=r,cu=i,dn.root.position.set(i[0],0,-i[1]),Xn.add(dn.root),Xn.fog=dn.fog,Xn.background=new ve(dn.theme.fog),pn.toneMappingExposure=dn.theme.exposure,pn.toneMapping=n?li:Lr,n){let o=new Cr(pn);Xn.environment&&Xn.environment.dispose(),Xn.environment=o.fromEquirectangular(dn.town.sky).texture,Xn.environmentIntensity=ui.envPower,o.dispose(),dn.town.trees.bake(pn)}else Xn.environment=null;_l&&(_l.strength=dn.theme.bloom),pn.shadowMap.needsUpdate=!0,Zs=performance.now()+1500,Ml({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:$s,credit:Ad})}catch(e){dn||Od(e&&e.message?e.message:e)}hu=!1}function kd(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new Wn(i);return n.colorSpace=an,n}var zd;function Hd(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let f=i[h],u=i[(h+1)%i.length],d=r.length/3;r.push(f[0],0,-f[1],u[0],0,-u[1],u[0],t,-u[1],f[0],t,-f[1]),o.push(0,0,1,0,1,1,0,1),a.push(d,d+1,d+2,d,d+2,d+3)}let c=new Ge;return c.setAttribute("position",new we(r,3)),c.setAttribute("uv",new we(o,2)),c.setIndex(a),new Ne(c,new xn({map:zd||=kd(),color:Ss(e,1.6*s),transparent:!0,blending:ms,side:tn,depthWrite:!1,toneMapped:!1,fog:!1}))}function yl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let f=i[h],u=i[(h+1)%i.length],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1,p=-(u[1]-f[1])/d*t/2,y=(u[0]-f[0])/d*t/2,g=r.length/3;r.push(f[0]-p,0,-(f[1]-y),f[0]+p,0,-(f[1]+y),u[0]+p,0,-(u[1]+y),u[0]-p,0,-(u[1]-y)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new Ge;l.setAttribute("position",new we(r,3)),l.setIndex(o);let c=new Ne(l,new xn({color:Ss(e,1.5),transparent:!0,opacity:s,side:tn,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function D_(){Ti&&(mi.remove(Ti),Do(Ti)),Ti=new rn;let i=Cn.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new hi(e.map(([a,l])=>new Ht(a,l))),r=new ts(s);r.rotateX(-Math.PI/2);let o=new Ne(r,new xn({color:Ss(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,Ti.add(o,yl(e,.45,i.colors[n]??16777215,!0,.4))});let t=yl(i.boundary,4,i.edge??15779434,!0);Ti.userData.wide=t,Ti.add(Hd(i.boundary,9,i.edge??15779434,!0),yl(i.boundary,.7,i.edge??15779434,!0),t)}mi.add(Ti)}function L_(){let i=new rn,t=new hi;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new Ne(new Ya(t,{depth:.28,bevelEnabled:!1}),new xn({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new Ne(new Vs(2.05,2.3,64),new xn({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:tn}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Ne(new wo(5,48),new xn({map:new Wn(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:ms}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function U_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new ve(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new Wn(e);return r.colorSpace=an,r}function N_(){let i=new Qn(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var F_;function Nd(i){let t=new Set;for(let e of i){t.add(e.id);let n=qn.pins.get(e.id);if(!n){let r=new Oa(new bo({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new Ne(F_||=N_(),new xn({map:zd||=kd(),transparent:!0,blending:ms,depthWrite:!1,toneMapped:!1,side:tn,fog:!1}));n={group:new rn,sprite:r,beam:o,art:null},n.group.add(o,r),mi.add(n.group),qn.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=Zr.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(Zr.has(s)||Zr.set(s,{tex:U_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=Zr.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(Ss(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of qn.pins)t.has(e)||(mi.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),qn.pins.delete(e))}var B_,O_;function k_(i){let t=new Set;for(let e of i){t.add(e.id);let n=qn.rings.get(e.id);if(!n){let s=new Ne(B_||=new wo(1,64),new xn({transparent:!0,depthWrite:!1,toneMapped:!1,side:tn})),r=new Ne(O_||=new Vs(.955,1,96),new xn({transparent:!0,depthWrite:!1,toneMapped:!1,side:tn}));n=new rn,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},mi.add(n),qn.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(Ss(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(Ss(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of qn.rings)t.has(e)||(mi.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),qn.rings.delete(e))}function z_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=qn.lines.get(e.id);if(s&&s.key===n)continue;s&&(mi.remove(s.group),Do(s.group));let r=new rn;r.add(yl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(Hd(e.pts,2.4,e.tint,!1,1.4)),mi.add(r),qn.lines.set(e.id,{key:n,group:r})}for(let[e,n]of qn.lines)t.has(e)||(mi.remove(n.group),Do(n.group),qn.lines.delete(e))}var iu=0,su=0,ru=0,Fd=0,Vd=0;function Gd(i){requestAnimationFrame(Gd);let t=Math.min(.1,(i-iu)/1e3);if(i-Fd<30||fu||!dn||!Ys){(fu||!dn||!Ys)&&(iu=i);return}iu=i;let e=Ys.me,n=Ys.zoom|0,s=n===2&&Cn.field?1:0,r=A_[Math.min(n,1)],o=ke.set?1-Math.exp(-t*5):1,a=ke.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,f=(((s?0:e.h)-ke.h)%360+540)%360-180,u=ke.x+ke.y+ke.h+ke.dist+ke.pitch;ke.x+=(l-ke.x)*o,ke.y+=(c-ke.y)*o,ke.h+=f*o;let p=(Cn.field?Cn.field.radius*2.7:300)/(2*Math.tan(Bo(lu)/2)*Math.min(1,pi.aspect));if(ke.dist+=((s?p:r.dist)-ke.dist)*a,ke.pitch+=((s?.5:r.pitch)-ke.pitch)*a,ke.ahead+=((s?0:r.ahead)-ke.ahead)*a,ke.set=!0,Math.abs(ke.x+ke.y+ke.h+ke.dist+ke.pitch-u)>.002&&(Zs=Math.max(Zs,i+250)),i>Zs&&!window.__keep)return;Fd=i;let y=Bo(ke.h),g=Math.sin(y),m=-Math.cos(y),b=Bo(ke.pitch),M=ke.x+g*ke.ahead,x=-ke.y+m*ke.ahead;pi.position.set(M-g*ke.dist*Math.sin(b),ke.dist*Math.cos(b),x-m*ke.dist*Math.sin(b)),pi.up.set(g,0,m),pi.lookAt(M,0,x),Ti&&Ti.userData.wide&&(Ti.userData.wide.visible=ke.dist>420);let I=ke.dist/150;if(di.visible=!!e.show,e.show){di.position.set(e.x,0,-e.y),di.rotation.y=-Bo(e.h),di.scale.setScalar(Math.max(1.5,I*1.5));let P=Ss(e.tint,1.9);di.userData.arrow.material.color.copy(P),di.userData.halo.material.color.copy(P),di.userData.pool.material.color.copy(Ss(e.tint)),di.userData.arrow.material.opacity=e.faded?.4:1,di.userData.halo.material.opacity=e.faded?.3:.8}let C=2*Math.tan(Bo(lu)/2)/innerHeight;for(let P of qn.pins.values()){let L=Zr.get(P.art),w=P.pin.kind==="ping"?1.5:7*I;P.sprite.position.y=w,P.sprite.scale.set(L.w*C,L.h*C,1),P.beam.scale.set(I,w,I)}if(pn.info.reset(),Vd++,dn.town){let P=dn.town,L=pi.clone();L.position.x-=dn.root.position.x,L.position.z-=dn.root.position.z,L.updateMatrixWorld(),P.update(L)&&(pn.shadowMap.needsUpdate=!0),bs.aim(pi,P.sunDir),bs.render(Xn,pi)}else Ai?Ai.render():pn.render(Xn,pi);ru++,t>.055&&su++,ru>=90&&(su>55&&$s!=="low"&&!window.__keep&&du($s==="high"?"mid":"low"),ru=su=0)}window.LayrWorld={async goTo(i){return!Cn||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(Cn={...Cn,origin:{lat:+i.lat,lng:+i.lng},scene:null},await nu([0,0]),i)},async goToAddress(i){let t=await Id(i);return t?this.goTo(t):null},start(i){Cn=i,uu=!1,R_(),di||(di=L_(),mi.add(di)),du(Oo[i.tier]?i.tier:"mid"),D_(),nu(i.centre||[0,0])},update(i){if(!Cn)return;let t=JSON.stringify(i);t!==Dd&&(Dd=t,Ys=i,fu=!!i.hidden,Nd(i.pins||[]),k_(i.rings||[]),z_(i.lines||[]),Zs=performance.now()+400,!Cn.scene&&dn&&!hu&&Math.hypot(i.me.x-cu[0],i.me.y-cu[1])>T_&&nu([i.me.x,i.me.y]))},stats(){let i=pn.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:$s,frames:Vd}},art(i,t,e,n){new Ja().load(t,s=>{s.colorSpace=an,Zr.set(i,{tex:s,w:e,h:n});for(let r of qn.pins.values())r.pin.art===i&&(r.art=null);Ys&&Nd(Ys.pins||[]),Zs=performance.now()+400})}};Ml({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
