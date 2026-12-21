(()=>{var k0=0,Qu=1,z0=2;var pd=1,eu=2,ys=3,zs=0,yi=1,mn=2,is=0,qr=1,Hs=2,tf=3,ef=4,H0=5,rr=100,V0=101,G0=102,W0=103,X0=104,q0=200,Y0=201,$0=202,Z0=203,Dc=204,Lc=205,J0=206,K0=207,j0=208,Q0=209,tp=210,ep=211,np=212,ip=213,sp=214,Nc=0,Uc=1,Fc=2,Jr=3,Bc=4,Oc=5,kc=6,zc=7,md=0,rp=1,op=2,Ni=0,nu=1,iu=2,su=3,ho=4,ap=5,ru=6,ou=7;var gd=300,Kr=301,jr=302,Yo=303,Hc=304,El=306,Vs=1e3,ar=1001,Vc=1002,Ai=1003,lp=1004;var va=1005;var Li=1006,Ql=1007;var vs=1008;var bs=1009,xd=1010,yd=1011,$o=1012,au=1013,lr=1014,ns=1015,oi=1016,lu=1017,cu=1018,Qr=1020,vd=35902,_d=1021,Md=1022,Yi=1023,bd=1024,wd=1025,Yr=1026,to=1027,hu=1028,uu=1029,Sd=1030,fu=1031;var du=1033,Za=33776,Ja=33777,Ka=33778,ja=33779,Gc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,$c=37492,Zc=37496,Jc=37808,Kc=37809,jc=37810,Qc=37811,th=37812,eh=37813,nh=37814,ih=37815,sh=37816,rh=37817,oh=37818,ah=37819,lh=37820,ch=37821,Qa=36492,hh=36494,uh=36495,Ed=36283,fh=36284,dh=36285,ph=36286;var tl=2300,mh=2301,tc=2302,nf=2400,sf=2401,rf=2402;var cp=3200,pu=3201;var Td=0,hp=1,Bs="",Tn="srgb",uo="srgb-linear",Tl="linear",pn="srgb";var Er=7680;var of=519,up=512,fp=513,dp=514,Ad=515,pp=516,mp=517,gp=518,xp=519,gh=35044;var af="300 es",_s=2e3,el=2001,Gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,Vo=Math.PI/180,Zo=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function Qn(i,t,e){return Math.max(t,Math.min(e,i))}function mu(i,t){return(i%t+t)%t}function yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function vp(i,t,e){return i!==t?(e-i)/(t-i):0}function Go(i,t,e){return(1-e)*i+e*t}function _p(i,t,e,n){return Go(i,t,1-Math.exp(-e*n))}function Mp(i,t=1){return t-Math.abs(mu(i,t*2)-t)}function bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Sp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ep(i,t){return i+Math.random()*(t-i)}function Tp(i){return i*(.5-Math.random())}function Ap(i){i!==void 0&&(lf=i);let t=lf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rp(i){return i*Vo}function Cp(i){return i*Zo}function Pp(i){return(i&i-1)===0&&i!==0}function Ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rd={DEG2RAD:Vo,RAD2DEG:Zo,generateUUID:ss,clamp:Qn,euclideanModulo:mu,mapLinear:yp,inverseLerp:vp,lerp:Go,damp:_p,pingpong:Mp,smoothstep:bp,smootherstep:wp,randInt:Sp,randFloat:Ep,randFloatSpread:Tp,seededRandom:Ap,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:Pp,ceilPowerOfTwo:Ip,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Lp,normalize:xn,denormalize:qi},se=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],y=s[0],g=s[3],p=s[6],b=s[1],M=s[4],v=s[7],I=s[2],E=s[5],T=s[8];return r[0]=o*y+a*b+l*I,r[3]=o*g+a*M+l*E,r[6]=o*p+a*v+l*T,r[1]=c*y+h*b+d*I,r[4]=c*g+h*M+d*E,r[7]=c*p+h*v+d*T,r[2]=u*y+f*b+m*I,r[5]=u*g+f*M+m*E,r[8]=u*p+f*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new $e;function Cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Np(){let i=Jo("canvas");return i.style.display="block",i}var cf={};function zo(i){i in cf||(cf[i]=!0,console.warn(i))}function Up(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var nn={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pn&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pn&&(i.r=$r(i.r),i.g=$r(i.g),i.b=$r(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bs?Tl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hf=[.64,.33,.3,.6,.15,.06],uf=[.2126,.7152,.0722],ff=[.3127,.329],df=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nn.define({[uo]:{primaries:hf,whitePoint:ff,transfer:Tl,toXYZ:df,fromXYZ:pf,luminanceCoefficients:uf,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:hf,whitePoint:ff,transfer:pn,toXYZ:df,fromXYZ:pf,luminanceCoefficients:uf,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}});var Tr,xh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Tr===void 0&&(Tr=Jo("canvas")),Tr.width=t.width,Tr.height=t.height;let n=Tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,nl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nc(s[o].image)):r.push(nc(s[o]))}else r=nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,Xn=class i extends Gs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ar,s=ar,r=Li,o=vs,a=Yi,l=bs,c=i.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ss(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=gd;Xn.DEFAULT_ANISOTROPY=1;var An=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,I=(p+1)/2,E=(h+u)/4,T=(d+y)/4,P=(m+g)/4;return M>v&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=T/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=P/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=T/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yh=class extends Gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new An(0,0,t,e),this.scissorTest=!1,this.viewport=new An(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new nl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends yh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},il=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vh=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=y;return}if(d!==y||l!==u||c!==f||h!==m){let g=1-a,p=l*u+c*f+h*m+d*y,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),E=Math.atan2(I,p*b);g=Math.sin(g*E)/I,a=Math.sin(a*E)/I}let v=a*b;if(l=l*g+u*v,c=c*g+f*v,h=h*g+m*v,d=d*g+y*v,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ht=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new ht,mf=new rs,ws=class{constructor(t=new ht(1/0,1/0,1/0),e=new ht(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),Ma.subVectors(this.max,Io),Ar.subVectors(t.a,Io),Rr.subVectors(t.b,Io),Cr.subVectors(t.c,Io),Is.subVectors(Rr,Ar),Ds.subVectors(Cr,Rr),js.subVectors(Ar,Cr);let e=[0,-Is.z,Is.y,0,-Ds.z,Ds.y,0,-js.z,js.y,Is.z,0,-Is.x,Ds.z,0,-Ds.x,js.z,0,-js.x,-Is.y,Is.x,0,-Ds.y,Ds.x,0,-js.y,js.x,0];return!sc(e,Ar,Rr,Cr,Ma)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,Ar,Rr,Cr,Ma))?!1:(ba.crossVectors(Is,Ds),e=[ba.x,ba.y,ba.z],sc(e,Ar,Rr,Cr,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ds=[new ht,new ht,new ht,new ht,new ht,new ht,new ht,new ht],Vi=new ht,_a=new ws,Ar=new ht,Rr=new ht,Cr=new ht,Is=new ht,Ds=new ht,js=new ht,Io=new ht,Ma=new ht,ba=new ht,Qs=new ht;function sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qs.fromArray(i,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zp=new ws,Do=new ht,rc=new ht,Ss=class{constructor(t=new ht,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(rc)),this.expandByPoint(Do.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ps=new ht,oc=new ht,wa=new ht,Ls=new ht,ac=new ht,Sa=new ht,lc=new ht,sl=class{constructor(t=new ht,e=new ht(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Ls.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wa),a=Ls.dot(this.direction),l=-Ls.dot(wa),c=Ls.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oc).addScaledVector(wa,u),f}intersectSphere(t,e){ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){ac.subVectors(e,t),Sa.subVectors(n,t),lc.crossVectors(ac,Sa);let o=this.direction.dot(lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ls.subVectors(this.origin,t);let l=a*this.direction.dot(Sa.crossVectors(Ls,Sa));if(l<0)return null;let c=a*this.direction.dot(ac.cross(Ls));if(c<0||l+c>o)return null;let h=-a*Ls.dot(lc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,y,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u+y*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u-y*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,y=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-y*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hp,t,Vp)}lookAt(t,e,n){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Ns.crossVectors(n,Ei),Ns.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Ns.crossVectors(n,Ei)),Ns.normalize(),Ea.crossVectors(Ei,Ns),s[0]=Ns.x,s[4]=Ea.x,s[8]=Ei.x,s[1]=Ns.y,s[5]=Ea.y,s[9]=Ei.y,s[2]=Ns.z,s[6]=Ea.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],y=n[6],g=n[10],p=n[14],b=n[3],M=n[7],v=n[11],I=n[15],E=s[0],T=s[4],P=s[8],S=s[12],_=s[1],R=s[5],$=s[9],L=s[13],q=s[2],W=s[6],N=s[10],tt=s[14],A=s[3],Z=s[7],rt=s[11],ot=s[15];return r[0]=o*E+a*_+l*q+c*A,r[4]=o*T+a*R+l*W+c*Z,r[8]=o*P+a*$+l*N+c*rt,r[12]=o*S+a*L+l*tt+c*ot,r[1]=h*E+d*_+u*q+f*A,r[5]=h*T+d*R+u*W+f*Z,r[9]=h*P+d*$+u*N+f*rt,r[13]=h*S+d*L+u*tt+f*ot,r[2]=m*E+y*_+g*q+p*A,r[6]=m*T+y*R+g*W+p*Z,r[10]=m*P+y*$+g*N+p*rt,r[14]=m*S+y*L+g*tt+p*ot,r[3]=b*E+M*_+v*q+I*A,r[7]=b*T+M*R+v*W+I*Z,r[11]=b*P+M*$+v*N+I*rt,r[15]=b*S+M*L+v*tt+I*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],y=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+y*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],y=t[13],g=t[14],p=t[15],b=d*g*c-y*u*c+y*l*f-a*g*f-d*l*p+a*u*p,M=m*u*c-h*g*c-m*l*f+o*g*f+h*l*p-o*u*p,v=h*y*c-m*d*c+m*a*f-o*y*f-h*a*p+o*d*p,I=m*d*l-h*y*l-m*a*u+o*y*u+h*a*g-o*d*g,E=e*b+n*M+s*v+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=b*T,t[1]=(y*u*r-d*g*r-y*s*f+n*g*f+d*s*p-n*u*p)*T,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*p+n*l*p)*T,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*T,t[4]=M*T,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*T,t[8]=v*T,t[9]=(m*d*r-h*y*r-m*n*f+e*y*f+h*n*p-e*d*p)*T,t[10]=(o*y*r-m*a*r+m*n*c-e*y*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*T,t[12]=I*T,t[13]=(h*y*s-m*d*s+m*n*u-e*y*u-h*n*g+e*d*g)*T,t[14]=(m*a*s-o*y*s-m*n*l+e*y*l+o*n*g-e*a*g)*T,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,y=o*h,g=o*d,p=a*d,b=l*c,M=l*h,v=l*d,I=n.x,E=n.y,T=n.z;return s[0]=(1-(y+p))*I,s[1]=(f+v)*I,s[2]=(m-M)*I,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(u+p))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(m+M)*T,s[9]=(g-b)*T,s[10]=(1-(u+y))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gi.copy(this);let c=1/r,h=1/o,d=1/a;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,e.setFromRotationMatrix(Gi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_s){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,m;if(a===_s)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===el)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_s){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,m,y;if(a===_s)m=(o+r)*d,y=-2*d;else if(a===el)m=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pr=new ht,Gi=new je,Hp=new ht(0,0,0),Vp=new ht(1,1,1),Ns=new ht,Ea=new ht,Ei=new ht,gf=new je,xf=new rs,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,yf=new ht,Ir=new rs,ms=new je,Ta=new ht,Lo=new ht,Wp=new ht,Xp=new rs,vf=new ht(1,0,0),_f=new ht(0,1,0),Mf=new ht(0,0,1),bf={type:"added"},qp={type:"removed"},Dr={type:"childadded",child:null},cc={type:"childremoved",child:null},Rn=class i extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ht,e=new os,n=new rs,s=new ht(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new $e}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Lo,Ta,this.up):ms.lookAt(Ta,Lo,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(ms),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new ht(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=new ht,gs=new ht,hc=new ht,xs=new ht,Lr=new ht,Nr=new ht,wf=new ht,uc=new ht,fc=new ht,dc=new ht,pc=new An,mc=new An,gc=new An,Os=class i{constructor(t=new ht,e=new ht,n=new ht){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wi.subVectors(t,e),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wi.subVectors(s,e),gs.subVectors(n,e),hc.subVectors(t,e);let o=Wi.dot(Wi),a=Wi.dot(gs),l=Wi.dot(hc),c=gs.dot(gs),h=gs.dot(hc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pc,r.x),o.addScaledVector(mc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(t,e,n,s){return Wi.subVectors(n,e),gs.subVectors(t,e),Wi.cross(gs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Wi.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Nr.subVectors(r,n),uc.subVectors(t,n);let l=Lr.dot(uc),c=Nr.dot(uc);if(l<=0&&c<=0)return e.copy(n);fc.subVectors(t,s);let h=Lr.dot(fc),d=Nr.dot(fc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Lr,o);dc.subVectors(t,r);let f=Lr.dot(dc),m=Nr.dot(dc);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Nr,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return wf.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(wf,a);let p=1/(g+y+u);return o=y*p,a=u*p,e.copy(n).addScaledVector(Lr,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,nn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=nn.workingColorSpace){return this.r=t,this.g=e,this.b=n,nn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=nn.workingColorSpace){if(t=mu(t,1),e=Qn(e,0,1),n=Qn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return nn.toWorkingColorSpace(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=Pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return nn.fromWorkingColorSpace(si.copy(this),t),Math.round(Qn(si.r*255,0,255))*65536+Math.round(Qn(si.g*255,0,255))*256+Math.round(Qn(si.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=nn.workingColorSpace){nn.fromWorkingColorSpace(si.copy(this),e);let n=si.r,s=si.g,r=si.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=nn.workingColorSpace){return nn.fromWorkingColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=Tn){nn.fromWorkingColorSpace(si.copy(this),t);let e=si.r,n=si.g,s=si.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(Aa);let n=Go(Us.h,Aa.h,e),s=Go(Us.s,Aa.s,e),r=Go(Us.l,Aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Ie;Ie.NAMES=Pd;var Yp=0,Ws=class extends Gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ss(),this.name="",this.blending=qr,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Lc,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==zs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dc&&(n.blendSrc=this.blendSrc),this.blendDst!==Lc&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==of&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vn=class extends Ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Hn=new ht,Ra=new se,cn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=ns,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix3(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gh&&(t.usage=this.usage),t}};var eo=class extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},$p=0,Di=new je,yc=new Rn,Ur=new ht,Ti=new ws,No=new ws,Zn=new ht,Je=class i extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?no:eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,n){return Di.makeTranslation(t,e,n),this.applyMatrix4(Di),this}scale(t,e,n){return Di.makeScale(t,e,n),this.applyMatrix4(Di),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ht(-1/0,-1/0,-1/0),new ht(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Zn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Zn),Zn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Zn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ht,1/0);return}if(t){let n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(Zn.addVectors(Ti.min,No.min),Ti.expandByPoint(Zn),Zn.addVectors(Ti.max,No.max),Ti.expandByPoint(Zn)):(Ti.expandByPoint(No.min),Ti.expandByPoint(No.max))}Ti.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zn.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(t,c),Zn.add(Ur)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new ht,l[P]=new ht;let c=new ht,h=new ht,d=new ht,u=new se,f=new se,m=new se,y=new ht,g=new ht;function p(P,S,_){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,_),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[P].add(y),a[S].add(y),a[_].add(y),l[P].add(g),l[S].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,S=b.length;P<S;++P){let _=b[P],R=_.start,$=_.count;for(let L=R,q=R+$;L<q;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new ht,v=new ht,I=new ht,E=new ht;function T(P){I.fromBufferAttribute(s,P),E.copy(I);let S=a[P];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),v.crossVectors(E,S);let R=v.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,S=b.length;P<S;++P){let _=b[P],R=_.start,$=_.count;for(let L=R,q=R+$;L<q;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new ht,r=new ht,o=new ht,a=new ht,l=new ht,c=new ht,h=new ht,d=new ht;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new cn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new je,tr=new sl,Ca=new Ss,Ef=new ht,Pa=new ht,Ia=new ht,Da=new ht,vc=new ht,La=new ht,Tf=new ht,Na=new ht,Ye=class extends Rn{constructor(t=new Je,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(vc.fromBufferAttribute(d,t),o?La.addScaledVector(vc,h):La.addScaledVector(vc.sub(e),h))}e.add(La)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(Ca.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Ca,Ef)===null||tr.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),tr.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,I=M;v<I;v+=3){let E=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);s=Ua(this,p,t,n,c,h,d,E,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let b=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Ua(this,o,t,n,c,h,d,b,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,I=M;v<I;v+=3){let E=v,T=v+1,P=v+2;s=Ua(this,p,t,n,c,h,d,E,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let b=g,M=g+1,v=g+2;s=Ua(this,o,t,n,c,h,d,b,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zp(i,t,e,n,s,r,o,a){let l;if(t.side===yi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zs,a),l===null)return null;Na.copy(a),Na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Na);return c<e.near||c>e.far?null:{distance:c,point:Na.clone(),object:i}}function Ua(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Pa),i.getVertexPosition(l,Ia),i.getVertexPosition(c,Da);let h=Zp(i,t,e,n,Pa,Ia,Da,Tf);if(h){let d=new ht;Os.getBarycoord(Tf,Pa,Ia,Da,d),s&&(h.uv=Os.getInterpolatedAttribute(s,a,l,c,d,new se)),r&&(h.uv1=Os.getInterpolatedAttribute(r,a,l,c,d,new se)),o&&(h.normal=Os.getInterpolatedAttribute(o,a,l,c,d,new ht),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new ht,materialIndex:0};Os.getNormal(Pa,Ia,Da,u.normal),h.face=u,h.barycoord=d}return h}var Un=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function m(y,g,p,b,M,v,I,E,T,P,S){let _=v/T,R=I/P,$=v/2,L=I/2,q=E/2,W=T+1,N=P+1,tt=0,A=0,Z=new ht;for(let rt=0;rt<N;rt++){let ot=rt*R-L;for(let Rt=0;Rt<W;Rt++){let Bt=Rt*_-$;Z[y]=Bt*b,Z[g]=ot*M,Z[p]=q,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[g]=0,Z[p]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(Rt/T),d.push(1-rt/P),tt+=1}}for(let rt=0;rt<P;rt++)for(let ot=0;ot<T;ot++){let Rt=u+ot+W*rt,Bt=u+ot+W*(rt+1),ut=u+(ot+1)+W*(rt+1),Y=u+(ot+1)+W*rt;l.push(Rt,Bt,Y),l.push(Bt,ut,Y),A+=6}a.addGroup(f,A,S),f+=A,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function io(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ui(i){let t={};for(let e=0;e<i.length;e++){let n=io(i[e]);for(let s in n)t[s]=n[s]}return t}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Id(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nn.workingColorSpace}var Ys={clone:io,merge:ui},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=_s}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new ht,Af=new se,Rf=new se,fi=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Rf),e.subVectors(Rf,Af)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fr=-90,Br=1,_h=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fi(Fr,Br,t,e);s.layers=this.layers,this.add(s);let r=new fi(Fr,Br,t,e);r.layers=this.layers,this.add(r);let o=new fi(Fr,Br,t,e);o.layers=this.layers,this.add(o);let a=new fi(Fr,Br,t,e);a.layers=this.layers,this.add(a);let l=new fi(Fr,Br,t,e);l.layers=this.layers,this.add(l);let c=new fi(Fr,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===_s)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===el)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ol=class extends Xn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Kr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mh=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yi,blending:is});r.uniforms.tEquirect.value=e;let o=new Ye(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=Li),new _h(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_c=new ht,Qp=new ht,tm=new $e,Xi=class{constructor(t=new ht(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_c.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tm.getNormalMatrix(t),s=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Ss,Fa=new ht,cr=class{constructor(t=new Xi,e=new Xi,n=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_s){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],y=s[10],g=s[11],p=s[12],b=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,g-f,v-p).normalize(),n[1].setComponents(l+r,u+c,g+f,v+p).normalize(),n[2].setComponents(l+o,u+h,g+m,v+b).normalize(),n[3].setComponents(l-o,u-h,g-m,v-b).normalize(),n[4].setComponents(l-a,u-d,g-y,v-M).normalize(),e===_s)n[5].setComponents(l+a,u+d,g+y,v+M).normalize();else if(e===el)n[5].setComponents(a,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function em(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],y=d[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var di=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let b=p*u-o;for(let M=0;M<c;M++){let v=M*d-r;m.push(v,-b,0),y.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let M=b+c*p,v=b+c*(p+1),I=b+1+c*(p+1),E=b+1+c*p;f.push(M,v,E),f.push(v,I,E)}this.setIndex(f),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,tg=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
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
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:fm,beginnormal_vertex:dm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:vm,clipping_planes_vertex:_m,color_fragment:Mm,color_pars_fragment:bm,color_pars_vertex:wm,color_vertex:Sm,common:Em,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Dm,colorspace_pars_fragment:Lm,envmap_fragment:Nm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Fm,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:$m,envmap_vertex:Om,fog_vertex:km,fog_pars_vertex:zm,fog_fragment:Hm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Zm,lights_toon_pars_fragment:Jm,lights_phong_fragment:Km,lights_phong_pars_fragment:jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:ag,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:fg,metalnessmap_pars_fragment:dg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:xg,morphtarget_vertex:yg,normal_fragment_begin:vg,normal_fragment_maps:_g,normal_pars_fragment:Mg,normal_pars_vertex:bg,normal_vertex:wg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Pg,premultiplied_alpha_fragment:Ig,project_vertex:Dg,dithering_fragment:Lg,dithering_pars_fragment:Ng,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:Og,shadowmap_vertex:kg,shadowmask_pars_fragment:zg,skinbase_vertex:Hg,skinning_pars_vertex:Vg,skinning_vertex:Gg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:$g,transmission_fragment:Zg,transmission_pars_fragment:Jg,uv_pars_fragment:Kg,uv_pars_vertex:jg,uv_vertex:Qg,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ox,depth_vert:ax,depth_frag:lx,distanceRGBA_vert:cx,distanceRGBA_frag:hx,equirect_vert:ux,equirect_frag:fx,linedashed_vert:dx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:xx,meshlambert_frag:yx,meshmatcap_vert:vx,meshmatcap_frag:_x,meshnormal_vert:Mx,meshnormal_frag:bx,meshphong_vert:wx,meshphong_frag:Sx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Rx,points_vert:Cx,points_frag:Px,shadow_vert:Ix,shadow_frag:Dx,sprite_vert:Lx,sprite_frag:Nx},Pe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},es={basic:{uniforms:ui([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ui([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ui([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ui([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ui([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ui([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ui([Pe.points,Pe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ui([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ui([Pe.common,Pe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ui([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ui([Pe.sprite,Pe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:ui([Pe.common,Pe.displacementmap,{referencePosition:{value:new ht},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:ui([Pe.lights,Pe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};es.physical={uniforms:ui([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ba={r:0,b:0,g:0},nr=new os,Ux=new je;function Fx(i,t,e,n,s,r,o){let a=new Ie(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function y(b){let M=!1,v=m(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let v=m(M);v&&(v.isCubeTexture||v.mapping===El)?(h===void 0&&(h=new Ye(new Un(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:io(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(M.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(nr)),h.material.toneMapped=nn.getTransfer(v.colorSpace)!==pn,(d!==v||u!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ye(new di(2,2),new bn({name:"BackgroundMaterial",uniforms:io(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=nn.getTransfer(v.colorSpace)!==pn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Ba,Id(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:y,addToRenderList:g}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,R,$,L,q){let W=!1,N=d(L,$,R);r!==N&&(r=N,c(r.object)),W=f(_,L,$,q),W&&m(_,L,$,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(_,R,$,L),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,R,$){let L=$.wireframe===!0,q=n[_.id];q===void 0&&(q={},n[_.id]=q);let W=q[R.id];W===void 0&&(W={},q[R.id]=W);let N=W[L];return N===void 0&&(N=u(l()),W[L]=N),N}function u(_){let R=[],$=[],L=[];for(let q=0;q<e;q++)R[q]=0,$[q]=0,L[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:$,attributeDivisors:L,object:_,attributes:{},index:null}}function f(_,R,$,L){let q=r.attributes,W=R.attributes,N=0,tt=$.getAttributes();for(let A in tt)if(tt[A].location>=0){let rt=q[A],ot=W[A];if(ot===void 0&&(A==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),A==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor)),rt===void 0||rt.attribute!==ot||ot&&rt.data!==ot.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function m(_,R,$,L){let q={},W=R.attributes,N=0,tt=$.getAttributes();for(let A in tt)if(tt[A].location>=0){let rt=W[A];rt===void 0&&(A==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),A==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor));let ot={};ot.attribute=rt,rt&&rt.data&&(ot.data=rt.data),q[A]=ot,N++}r.attributes=q,r.attributesNum=N,r.index=L}function y(){let _=r.newAttributes;for(let R=0,$=_.length;R<$;R++)_[R]=0}function g(_){p(_,0)}function p(_,R){let $=r.newAttributes,L=r.enabledAttributes,q=r.attributeDivisors;$[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),q[_]!==R&&(i.vertexAttribDivisor(_,R),q[_]=R)}function b(){let _=r.newAttributes,R=r.enabledAttributes;for(let $=0,L=R.length;$<L;$++)R[$]!==_[$]&&(i.disableVertexAttribArray($),R[$]=0)}function M(_,R,$,L,q,W,N){N===!0?i.vertexAttribIPointer(_,R,$,q,W):i.vertexAttribPointer(_,R,$,L,q,W)}function v(_,R,$,L){y();let q=L.attributes,W=$.getAttributes(),N=R.defaultAttributeValues;for(let tt in W){let A=W[tt];if(A.location>=0){let Z=q[tt];if(Z===void 0&&(tt==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),tt==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){let rt=Z.normalized,ot=Z.itemSize,Rt=t.get(Z);if(Rt===void 0)continue;let Bt=Rt.buffer,ut=Rt.type,Y=Rt.bytesPerElement,ft=ut===i.INT||ut===i.UNSIGNED_INT||Z.gpuType===au;if(Z.isInterleavedBufferAttribute){let V=Z.data,at=V.stride,Pt=Z.offset;if(V.isInstancedInterleavedBuffer){for(let lt=0;lt<A.locationSize;lt++)p(A.location+lt,V.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let lt=0;lt<A.locationSize;lt++)g(A.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let lt=0;lt<A.locationSize;lt++)M(A.location+lt,ot/A.locationSize,ut,rt,at*Y,(Pt+ot/A.locationSize*lt)*Y,ft)}else{if(Z.isInstancedBufferAttribute){for(let V=0;V<A.locationSize;V++)p(A.location+V,Z.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let V=0;V<A.locationSize;V++)g(A.location+V);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let V=0;V<A.locationSize;V++)M(A.location+V,ot/A.locationSize,ut,rt,ot*Y,ot/A.locationSize*V*Y,ft)}}else if(N!==void 0){let rt=N[tt];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(A.location,rt);break;case 3:i.vertexAttrib3fv(A.location,rt);break;case 4:i.vertexAttrib4fv(A.location,rt);break;default:i.vertexAttrib1fv(A.location,rt)}}}}b()}function I(){P();for(let _ in n){let R=n[_];for(let $ in R){let L=R[$];for(let q in L)h(L[q].object),delete L[q];delete R[$]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let $ in R){let L=R[$];for(let q in L)h(L[q].object),delete L[q];delete R[$]}delete n[_.id]}function T(_){for(let R in n){let $=n[R];if($[_.id]===void 0)continue;let L=$[_.id];for(let q in L)h(L[q].object),delete L[q];delete $[_.id]}}function P(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Ox(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let y=0;y<d;y++)m+=h[y]*u[y];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Yi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==bs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ns&&!P)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:I,maxSamples:E}}function zx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,v=p.clippingState||null;l.value=v,v=h(m,u,M,f);for(let I=0;I!==M;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=f+y*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==y;++M,v+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Hx(i){let t=new WeakMap;function e(o,a){return a===Yo?o.mapping=Kr:a===Hc&&(o.mapping=jr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yo||a===Hc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Mh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var as=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wr=4,Cf=[.125,.215,.35,.446,.526,.582],or=20,Mc=new as,Pf=new Ie,bc=null,wc=0,Sc=0,Ec=!1,sr=(1+Math.sqrt(5))/2,Or=1/sr,If=[new ht(-sr,Or,0),new ht(sr,Or,0),new ht(-Or,0,sr),new ht(Or,0,sr),new ht(0,sr,-Or),new ht(0,sr,Or),new ht(-1,1,-1),new ht(1,1,-1),new ht(-1,1,1),new ht(1,1,1)],so=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,wc,Sc),this._renderer.xr.enabled=Ec,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Kr||t.mapping===jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:oi,format:Yi,colorSpace:uo,depthBuffer:!1},s=Df(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(r)),this._blurMaterial=Gx(r,t,e)}return s}_compileMaterial(t){let e=new Ye(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,n,s){let a=new fi(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Pf),h.toneMapping=Ni,h.autoClear=!1;let f=new Vn({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1}),m=new Ye(new Un,f),y=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,y=!0):(f.color.copy(Pf),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;Oa(s,b*M,p>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Kr||t.mapping===jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=If[(s-r-1)%If.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ye(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*or-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):or;g>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);let p=[],b=0;for(let T=0;T<or;++T){let P=T/y,S=Math.exp(-P*P/2);p.push(S),T===0?b+=S:T<g&&(b+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;let v=this._sizeLods[s],I=3*v*(s>M-Wr?s-M+Wr:0),E=4*(this._cubeSize-v);Oa(e,I,E,3*v,2*v),l.setRenderTarget(e),l.render(d,Mc)}};function Vx(i){let t=[],e=[],n=[],s=i,r=i-Wr+1+Cf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Wr?l=Cf[o-i+Wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,y=3,g=2,p=1,b=new Float32Array(y*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,P=E>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];b.set(S,y*m*E),M.set(u,g*m*E);let _=[E,E,E,E,E,E];v.set(_,p*m*E)}let I=new Je;I.setAttribute("position",new cn(b,y)),I.setAttribute("uv",new cn(M,g)),I.setAttribute("faceIndex",new cn(v,p)),t.push(I),s>Wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Df(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=El,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gx(i,t,e){let n=new Float32Array(or),s=new ht(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Lf(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Nf(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function Wx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yo||l===Hc,h=l===Kr||l===jr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new so(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new so(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qx(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let y=u.morphAttributes[m];for(let g=0,p=y.length;g<p;g++)t.remove(y[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let y=f[m];for(let g=0,p=y.length;g<p;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,m=d.attributes.position,y=0;if(f!==null){let b=f.array;y=f.version;for(let M=0,v=b.length;M<v;M+=3){let I=b[M+0],E=b[M+1],T=b[M+2];u.push(I,E,E,T,T,I)}}else if(m!==void 0){let b=m.array;y=m.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let I=M+0,E=M+1,T=M+2;u.push(I,E,E,T,T,I)}}else return;let g=new(Cd(u)?no:eo)(u,1);g.version=y;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Yx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,y,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*y[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function $x(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zx(i,t,e){let n=new WeakMap,s=new An;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*I*4*d),T=new il(E,v,I,d);T.type=ns,T.needsUpdate=!0;let P=M*4;for(let _=0;_<d;_++){let R=g[_],$=p[_],L=b[_],q=v*I*4*_;for(let W=0;W<R.count;W++){let N=W*P;f===!0&&(s.fromBufferAttribute(R,W),E[q+N+0]=s.x,E[q+N+1]=s.y,E[q+N+2]=s.z,E[q+N+3]=0),m===!0&&(s.fromBufferAttribute($,W),E[q+N+4]=s.x,E[q+N+5]=s.y,E[q+N+6]=s.z,E[q+N+7]=0),y===!0&&(s.fromBufferAttribute(L,W),E[q+N+8]=s.x,E[q+N+9]=s.y,E[q+N+10]=s.z,E[q+N+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new se(v,I)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Jx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var al=class extends Xn{constructor(t,e,n,s,r,o,a,l,c,h=Yr){if(h!==Yr&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yr&&(n=lr),n===void 0&&h===to&&(n=Qr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ai,this.minFilter=l!==void 0?l:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ld=new Xn,Uf=new al(1,1),Nd=new il,Ud=new vh,Fd=new ol,Ff=[],Bf=[],Of=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qn(e,t))return;i.uniform2fv(this.addr,t),Yn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qn(e,t))return;i.uniform3fv(this.addr,t),Yn(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qn(e,t))return;i.uniform4fv(this.addr,t),Yn(e,t)}}function e1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Yn(e,t)}else{if(qn(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Yn(e,n)}}function n1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Yn(e,t)}else{if(qn(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),Yn(e,n)}}function i1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Yn(e,t)}else{if(qn(e,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),Yn(e,n)}}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qn(e,t))return;i.uniform2iv(this.addr,t),Yn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qn(e,t))return;i.uniform3iv(this.addr,t),Yn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qn(e,t))return;i.uniform4iv(this.addr,t),Yn(e,t)}}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qn(e,t))return;i.uniform2uiv(this.addr,t),Yn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qn(e,t))return;i.uniform3uiv(this.addr,t),Yn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qn(e,t))return;i.uniform4uiv(this.addr,t),Yn(e,t)}}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=Ad,r=Uf):r=Ld,e.setTexture2D(t||r,s)}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ud,s)}function p1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fd,s)}function m1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nd,s)}function g1(i){switch(i){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}function x1(i,t){i.uniform1fv(this.addr,t)}function y1(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function v1(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function _1(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function M1(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b1(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w1(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S1(i,t){i.uniform1iv(this.addr,t)}function E1(i,t){i.uniform2iv(this.addr,t)}function T1(i,t){i.uniform3iv(this.addr,t)}function A1(i,t){i.uniform4iv(this.addr,t)}function R1(i,t){i.uniform1uiv(this.addr,t)}function C1(i,t){i.uniform2uiv(this.addr,t)}function P1(i,t){i.uniform3uiv(this.addr,t)}function I1(i,t){i.uniform4uiv(this.addr,t)}function D1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);qn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ld,r[o])}function L1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);qn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ud,r[o])}function N1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);qn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Fd,r[o])}function U1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);qn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nd,r[o])}function F1(i){switch(i){case 5126:return x1;case 35664:return y1;case 35665:return v1;case 35666:return _1;case 35674:return M1;case 35675:return b1;case 35676:return w1;case 5124:case 35670:return S1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return U1}}var bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g1(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F1(e.type)}},Sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function B1(i,t,e){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),o=Tc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hf(e,c===void 0?new bh(a,i,t):new wh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Sh(a),Hf(e,d)),e=d}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);B1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O1=37297,k1=0;function z1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gf=new $e;function H1(i){nn._getMatrix(Gf,nn.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(nn.getTransfer(i)){case Tl:return[t,"LinearTransferOETF"];case pn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+z1(i.getShaderSource(t),o)}else return s}function V1(i,t){let e=H1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G1(i,t){let e;switch(t){case nu:e="Linear";break;case iu:e="Reinhard";break;case su:e="Cineon";break;case ho:e="ACESFilmic";break;case ru:e="AgX";break;case ou:e="Neutral";break;case ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ka=new ht;function W1(){nn.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function q1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ho(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace($1,J1)}var Z1=new Map;function J1(i,t){let e=Ze[t];if(e===void 0){let n=Z1.get(t);if(n!==void 0)e=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eh(e)}var K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(K1,j1)}function j1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Q1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===eu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ys&&(t="SHADOWMAP_TYPE_VSM"),t}function ty(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Kr:case jr:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ey(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===jr&&(t="ENVMAP_MODE_REFRACTION"),t}function ny(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case md:t="ENVMAP_BLENDING_MULTIPLY";break;case rp:t="ENVMAP_BLENDING_MIX";break;case op:t="ENVMAP_BLENDING_ADD";break}return t}function iy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q1(e),c=ty(e),h=ey(e),d=ny(e),u=iy(e),f=X1(e),m=q1(r),y=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ho).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(g=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Ze.tonemapping_pars_fragment:"",e.toneMapping!==Ni?G1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,V1("linearToOutputTexel",e.outputColorSpace),W1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),o=Eh(o),o=Xf(o,e),o=qf(o,e),a=Eh(a),a=Xf(a,e),a=qf(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+g+o,v=b+p+a,I=Vf(s,s.VERTEX_SHADER,M),E=Vf(s,s.FRAGMENT_SHADER,v);s.attachShader(y,I),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(R){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(y).trim(),L=s.getShaderInfoLog(I).trim(),q=s.getShaderInfoLog(E).trim(),W=!0,N=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,E);else{let tt=Wf(s,I,"vertex"),A=Wf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+$+`
`+tt+`
`+A)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(L===""||q==="")&&(N=!1);N&&(R.diagnostics={runnable:W,programLog:$,vertexShader:{log:L,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(I),s.deleteShader(E),P=new Zr(s,y),S=Y1(s,y)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,O1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=E,this}var ry=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ah(t),e.set(t,n)),n}},Ah=class{constructor(t){this.id=ry++,this.code=t,this.usedTimes=0}};function oy(i,t,e,n,s,r,o){let a=new Ko,l=new Th,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,_,R,$,L){let q=$.fog,W=L.geometry,N=S.isMeshStandardMaterial?$.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),A=tt&&tt.mapping===El?tt.image.height:null,Z=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=rt!==void 0?rt.length:0,Rt=0;W.morphAttributes.position!==void 0&&(Rt=1),W.morphAttributes.normal!==void 0&&(Rt=2),W.morphAttributes.color!==void 0&&(Rt=3);let Bt,ut,Y,ft;if(Z){let Ke=es[Z];Bt=Ke.vertexShader,ut=Ke.fragmentShader}else Bt=S.vertexShader,ut=S.fragmentShader,l.update(S),Y=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);let V=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,lt=L.isBatchedMesh===!0,Ct=!!S.map,D=!!S.matcap,ct=!!tt,U=!!S.aoMap,kt=!!S.lightMap,Mt=!!S.bumpMap,jt=!!S.normalMap,Jt=!!S.displacementMap,ve=!!S.emissiveMap,ue=!!S.metalnessMap,z=!!S.roughnessMap,w=S.anisotropy>0,dt=S.clearcoat>0,wt=S.dispersion>0,At=S.iridescence>0,bt=S.sheen>0,ne=S.transmission>0,pt=w&&!!S.anisotropyMap,_t=dt&&!!S.clearcoatMap,Yt=dt&&!!S.clearcoatNormalMap,xt=dt&&!!S.clearcoatRoughnessMap,Xt=At&&!!S.iridescenceMap,oe=At&&!!S.iridescenceThicknessMap,ae=bt&&!!S.sheenColorMap,le=bt&&!!S.sheenRoughnessMap,me=!!S.specularMap,Fe=!!S.specularColorMap,Ge=!!S.specularIntensityMap,mt=ne&&!!S.transmissionMap,fe=ne&&!!S.thicknessMap,Ot=!!S.gradientMap,te=!!S.alphaMap,Se=S.alphaTest>0,we=!!S.alphaHash,Xe=!!S.extensions,yn=Ni;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(yn=i.toneMapping);let Nn={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:ut,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:lt,batchingColor:lt&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:uo,alphaToCoverage:!!S.alphaToCoverage,map:Ct,matcap:D,envMap:ct,envMapMode:ct&&tt.mapping,envMapCubeUVHeight:A,aoMap:U,lightMap:kt,bumpMap:Mt,normalMap:jt,displacementMap:u&&Jt,emissiveMap:ve,normalMapObjectSpace:jt&&S.normalMapType===hp,normalMapTangentSpace:jt&&S.normalMapType===Td,metalnessMap:ue,roughnessMap:z,anisotropy:w,anisotropyMap:pt,clearcoat:dt,clearcoatMap:_t,clearcoatNormalMap:Yt,clearcoatRoughnessMap:xt,dispersion:wt,iridescence:At,iridescenceMap:Xt,iridescenceThicknessMap:oe,sheen:bt,sheenColorMap:ae,sheenRoughnessMap:le,specularMap:me,specularColorMap:Fe,specularIntensityMap:Ge,transmission:ne,transmissionMap:mt,thicknessMap:fe,gradientMap:Ot,opaque:S.transparent===!1&&S.blending===qr&&S.alphaToCoverage===!1,alphaMap:te,alphaTest:Se,alphaHash:we,combine:S.combine,mapUv:Ct&&y(S.map.channel),aoMapUv:U&&y(S.aoMap.channel),lightMapUv:kt&&y(S.lightMap.channel),bumpMapUv:Mt&&y(S.bumpMap.channel),normalMapUv:jt&&y(S.normalMap.channel),displacementMapUv:Jt&&y(S.displacementMap.channel),emissiveMapUv:ve&&y(S.emissiveMap.channel),metalnessMapUv:ue&&y(S.metalnessMap.channel),roughnessMapUv:z&&y(S.roughnessMap.channel),anisotropyMapUv:pt&&y(S.anisotropyMap.channel),clearcoatMapUv:_t&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:le&&y(S.sheenRoughnessMap.channel),specularMapUv:me&&y(S.specularMap.channel),specularColorMapUv:Fe&&y(S.specularColorMap.channel),specularIntensityMapUv:Ge&&y(S.specularIntensityMap.channel),transmissionMapUv:mt&&y(S.transmissionMap.channel),thicknessMapUv:fe&&y(S.thicknessMap.channel),alphaMapUv:te&&y(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(jt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(Ct||te),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:at,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Rt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:yn,decodeVideoTexture:Ct&&S.map.isVideoTexture===!0&&nn.getTransfer(S.map.colorSpace)===pn,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&nn.getTransfer(S.emissiveMap.colorSpace)===pn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mn,flipSided:S.side===yi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Nn.vertexUv1s=c.has(1),Nn.vertexUv2s=c.has(2),Nn.vertexUv3s=c.has(3),c.clear(),Nn}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)_.push(R),_.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(_,S),M(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function b(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function M(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let _=m[S.type],R;if(_){let $=es[_];R=Ys.clone($.uniforms)}else R=S.uniforms;return R}function I(S,_){let R;for(let $=0,L=h.length;$<L;$++){let q=h[$];if(q.cacheKey===_){R=q,++R.usedTimes;break}}return R===void 0&&(R=new sy(i,_,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:P}}function ay(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,m,y,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:y,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=y,p.group=g),t++,p}function a(d,u,f,m,y,g){let p=o(d,u,f,m,y,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,m,y,g){let p=o(d,u,f,m,y,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||ly),n.length>1&&n.sort(u||Zf),s.length>1&&s.sort(u||Zf)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jf,i.set(n,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ht,color:new Ie};break;case"SpotLight":e={position:new ht,direction:new ht,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ht,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ht,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":e={color:new Ie,position:new ht,halfWidth:new ht,halfHeight:new ht};break}return i[t.id]=e,e}}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fy=0;function dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function py(i){let t=new hy,e=uy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ht);let s=new ht,r=new je,o=new je;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,b=0,M=0,v=0,I=0,E=0,T=0;c.sort(dy);for(let S=0,_=c.length;S<_;S++){let R=c[S],$=R.color,L=R.intensity,q=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=$.r*L,d+=$.g*L,u+=$.b*L;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],L);T++}else if(R.isDirectionalLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,A=e.get(R);A.shadowIntensity=tt.intensity,A.shadowBias=tt.bias,A.shadowNormalBias=tt.normalBias,A.shadowRadius=tt.radius,A.shadowMapSize=tt.mapSize,n.directionalShadow[f]=A,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=R.shadow.matrix,b++}n.directional[f]=N,f++}else if(R.isSpotLight){let N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy($).multiplyScalar(L),N.distance=q,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[y]=N;let tt=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,tt.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[y]=tt.matrix,R.castShadow){let A=e.get(R);A.shadowIntensity=tt.intensity,A.shadowBias=tt.bias,A.shadowNormalBias=tt.normalBias,A.shadowRadius=tt.radius,A.shadowMapSize=tt.mapSize,n.spotShadow[y]=A,n.spotShadowMap[y]=W,v++}y++}else if(R.isRectAreaLight){let N=t.get(R);N.color.copy($).multiplyScalar(L),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=N,g++}else if(R.isPointLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let tt=R.shadow,A=e.get(R);A.shadowIntensity=tt.intensity,A.shadowBias=tt.bias,A.shadowNormalBias=tt.normalBias,A.shadowRadius=tt.radius,A.shadowMapSize=tt.mapSize,A.shadowCameraNear=tt.camera.near,A.shadowCameraFar=tt.camera.far,n.pointShadow[m]=A,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=N,m++}else if(R.isHemisphereLight){let N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(L),N.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=N,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==I||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,P.directionalLength=f,P.pointLength=m,P.spotLength=y,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=I,P.numLightProbes=T,n.version=fy++)}function l(c,h){let d=0,u=0,f=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function Kf(i){let t=new py(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function my(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kf(i),t.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var jo=class extends Ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rh=class extends Ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`;function yy(i,t,e){let n=new cr,s=new se,r=new se,o=new An,a=new jo({depthPacking:pu}),l=new Rh,c={},h=e.maxTextureSize,d={[zs]:yi,[yi]:zs,[mn]:mn},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:gy,fragmentShader:xy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ye(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pd;let p=this.type;this.render=function(E,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),$=i.state;$.setBlending(is),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let L=p!==ys&&this.type===ys,q=p===ys&&this.type!==ys;for(let W=0,N=E.length;W<N;W++){let tt=E[W],A=tt.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let Z=A.getFrameExtents();if(s.multiply(Z),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,A.mapSize.y=r.y)),A.map===null||L===!0||q===!0){let ot=this.type!==ys?{minFilter:Ai,magFilter:Ai}:{};A.map!==null&&A.map.dispose(),A.map=new Ln(s.x,s.y,ot),A.map.texture.name=tt.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let rt=A.getViewportCount();for(let ot=0;ot<rt;ot++){let Rt=A.getViewport(ot);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),$.viewport(o),A.updateMatrices(tt,ot),n=A.getFrustum(),v(T,P,A.camera,tt,this.type)}A.isPointLightShadow!==!0&&this.type===ys&&b(A,P),A.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,_,R)};function b(E,T){let P=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ln(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,P,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,P,f,y,null)}function M(E,T,P,S){let _=null,R=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)_=R;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let $=_.uuid,L=T.uuid,q=c[$];q===void 0&&(q={},c[$]=q);let W=q[L];W===void 0&&(W=_.clone(),q[L]=W,T.addEventListener("dispose",I)),_=W}if(_.visible=T.visible,_.wireframe=T.wireframe,S===ys?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:d[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let $=i.properties.get(_);$.light=P}return _}function v(E,T,P,S,_){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===ys)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let L=t.update(E),q=E.material;if(Array.isArray(q)){let W=L.groups;for(let N=0,tt=W.length;N<tt;N++){let A=W[N],Z=q[A.materialIndex];if(Z&&Z.visible){let rt=M(E,Z,S,_);E.onBeforeShadow(i,E,T,P,L,rt,A),i.renderBufferDirect(P,null,L,rt,E,A),E.onAfterShadow(i,E,T,P,L,rt,A)}}}else if(q.visible){let W=M(E,q,S,_);E.onBeforeShadow(i,E,T,P,L,W,null),i.renderBufferDirect(P,null,L,W,E,null),E.onAfterShadow(i,E,T,P,L,W,null)}}let $=E.children;for(let L=0,q=$.length;L<q;L++)v($[L],T,P,S,_)}function I(E){E.target.removeEventListener("dispose",I);for(let P in c){let S=c[P],_=E.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var vy={[Nc]:Uc,[Fc]:kc,[Bc]:zc,[Jr]:Oc,[Uc]:Nc,[kc]:Fc,[zc]:Bc,[Oc]:Jr};function _y(i,t){function e(){let mt=!1,fe=new An,Ot=null,te=new An(0,0,0,0);return{setMask:function(Se){Ot!==Se&&!mt&&(i.colorMask(Se,Se,Se,Se),Ot=Se)},setLocked:function(Se){mt=Se},setClear:function(Se,we,Xe,yn,Nn){Nn===!0&&(Se*=yn,we*=yn,Xe*=yn),fe.set(Se,we,Xe,yn),te.equals(fe)===!1&&(i.clearColor(Se,we,Xe,yn),te.copy(fe))},reset:function(){mt=!1,Ot=null,te.set(-1,0,0,0)}}}function n(){let mt=!1,fe=!1,Ot=null,te=null,Se=null;return{setReversed:function(we){if(fe!==we){let Xe=t.get("EXT_clip_control");fe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let yn=Se;Se=null,this.setClear(yn)}fe=we},getReversed:function(){return fe},setTest:function(we){we?V(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(we){Ot!==we&&!mt&&(i.depthMask(we),Ot=we)},setFunc:function(we){if(fe&&(we=vy[we]),te!==we){switch(we){case Nc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=we}},setLocked:function(we){mt=we},setClear:function(we){Se!==we&&(fe&&(we=1-we),i.clearDepth(we),Se=we)},reset:function(){mt=!1,Ot=null,te=null,Se=null,fe=!1}}}function s(){let mt=!1,fe=null,Ot=null,te=null,Se=null,we=null,Xe=null,yn=null,Nn=null;return{setTest:function(Ke){mt||(Ke?V(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Ke){fe!==Ke&&!mt&&(i.stencilMask(Ke),fe=Ke)},setFunc:function(Ke,pi,mi){(Ot!==Ke||te!==pi||Se!==mi)&&(i.stencilFunc(Ke,pi,mi),Ot=Ke,te=pi,Se=mi)},setOp:function(Ke,pi,mi){(we!==Ke||Xe!==pi||yn!==mi)&&(i.stencilOp(Ke,pi,mi),we=Ke,Xe=pi,yn=mi)},setLocked:function(Ke){mt=Ke},setClear:function(Ke){Nn!==Ke&&(i.clearStencil(Ke),Nn=Ke)},reset:function(){mt=!1,fe=null,Ot=null,te=null,Se=null,we=null,Xe=null,yn=null,Nn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,y=!1,g=null,p=null,b=null,M=null,v=null,I=null,E=null,T=new Ie(0,0,0),P=0,S=!1,_=null,R=null,$=null,L=null,q=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,tt=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(A)[1]),N=tt>=1):A.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),N=tt>=2);let Z=null,rt={},ot=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Bt=new An().fromArray(ot),ut=new An().fromArray(Rt);function Y(mt,fe,Ot,te){let Se=new Uint8Array(4),we=i.createTexture();i.bindTexture(mt,we),i.texParameteri(mt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(mt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Ot;Xe++)mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(fe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return we}let ft={};ft[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Jr),Mt(!1),jt(Qu),V(i.CULL_FACE),U(is);function V(mt){h[mt]!==!0&&(i.enable(mt),h[mt]=!0)}function at(mt){h[mt]!==!1&&(i.disable(mt),h[mt]=!1)}function Pt(mt,fe){return d[mt]!==fe?(i.bindFramebuffer(mt,fe),d[mt]=fe,mt===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=fe),mt===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function lt(mt,fe){let Ot=f,te=!1;if(mt){Ot=u.get(fe),Ot===void 0&&(Ot=[],u.set(fe,Ot));let Se=mt.textures;if(Ot.length!==Se.length||Ot[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Xe=Se.length;we<Xe;we++)Ot[we]=i.COLOR_ATTACHMENT0+we;Ot.length=Se.length,te=!0}}else Ot[0]!==i.BACK&&(Ot[0]=i.BACK,te=!0);te&&i.drawBuffers(Ot)}function Ct(mt){return m!==mt?(i.useProgram(mt),m=mt,!0):!1}let D={[rr]:i.FUNC_ADD,[V0]:i.FUNC_SUBTRACT,[G0]:i.FUNC_REVERSE_SUBTRACT};D[W0]=i.MIN,D[X0]=i.MAX;let ct={[q0]:i.ZERO,[Y0]:i.ONE,[$0]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[tp]:i.SRC_ALPHA_SATURATE,[j0]:i.DST_COLOR,[J0]:i.DST_ALPHA,[Z0]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Q0]:i.ONE_MINUS_DST_COLOR,[K0]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(mt,fe,Ot,te,Se,we,Xe,yn,Nn,Ke){if(mt===is){y===!0&&(at(i.BLEND),y=!1);return}if(y===!1&&(V(i.BLEND),y=!0),mt!==H0){if(mt!==g||Ke!==S){if((p!==rr||v!==rr)&&(i.blendEquation(i.FUNC_ADD),p=rr,v=rr),Ke)switch(mt){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",mt);break}else switch(mt){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",mt);break}b=null,M=null,I=null,E=null,T.set(0,0,0),P=0,g=mt,S=Ke}return}Se=Se||fe,we=we||Ot,Xe=Xe||te,(fe!==p||Se!==v)&&(i.blendEquationSeparate(D[fe],D[Se]),p=fe,v=Se),(Ot!==b||te!==M||we!==I||Xe!==E)&&(i.blendFuncSeparate(ct[Ot],ct[te],ct[we],ct[Xe]),b=Ot,M=te,I=we,E=Xe),(yn.equals(T)===!1||Nn!==P)&&(i.blendColor(yn.r,yn.g,yn.b,Nn),T.copy(yn),P=Nn),g=mt,S=!1}function kt(mt,fe){mt.side===mn?at(i.CULL_FACE):V(i.CULL_FACE);let Ot=mt.side===yi;fe&&(Ot=!Ot),Mt(Ot),mt.blending===qr&&mt.transparent===!1?U(is):U(mt.blending,mt.blendEquation,mt.blendSrc,mt.blendDst,mt.blendEquationAlpha,mt.blendSrcAlpha,mt.blendDstAlpha,mt.blendColor,mt.blendAlpha,mt.premultipliedAlpha),o.setFunc(mt.depthFunc),o.setTest(mt.depthTest),o.setMask(mt.depthWrite),r.setMask(mt.colorWrite);let te=mt.stencilWrite;a.setTest(te),te&&(a.setMask(mt.stencilWriteMask),a.setFunc(mt.stencilFunc,mt.stencilRef,mt.stencilFuncMask),a.setOp(mt.stencilFail,mt.stencilZFail,mt.stencilZPass)),ve(mt.polygonOffset,mt.polygonOffsetFactor,mt.polygonOffsetUnits),mt.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(mt){_!==mt&&(mt?i.frontFace(i.CW):i.frontFace(i.CCW),_=mt)}function jt(mt){mt!==k0?(V(i.CULL_FACE),mt!==R&&(mt===Qu?i.cullFace(i.BACK):mt===z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),R=mt}function Jt(mt){mt!==$&&(N&&i.lineWidth(mt),$=mt)}function ve(mt,fe,Ot){mt?(V(i.POLYGON_OFFSET_FILL),(L!==fe||q!==Ot)&&(i.polygonOffset(fe,Ot),L=fe,q=Ot)):at(i.POLYGON_OFFSET_FILL)}function ue(mt){mt?V(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function z(mt){mt===void 0&&(mt=i.TEXTURE0+W-1),Z!==mt&&(i.activeTexture(mt),Z=mt)}function w(mt,fe,Ot){Ot===void 0&&(Z===null?Ot=i.TEXTURE0+W-1:Ot=Z);let te=rt[Ot];te===void 0&&(te={type:void 0,texture:void 0},rt[Ot]=te),(te.type!==mt||te.texture!==fe)&&(Z!==Ot&&(i.activeTexture(Ot),Z=Ot),i.bindTexture(mt,fe||ft[mt]),te.type=mt,te.texture=fe)}function dt(){let mt=rt[Z];mt!==void 0&&mt.type!==void 0&&(i.bindTexture(mt.type,null),mt.type=void 0,mt.texture=void 0)}function wt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function At(){try{i.compressedTexImage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function bt(){try{i.texSubImage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function ne(){try{i.texSubImage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function Xt(){try{i.texImage2D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function oe(){try{i.texImage3D.apply(i,arguments)}catch(mt){console.error("THREE.WebGLState:",mt)}}function ae(mt){Bt.equals(mt)===!1&&(i.scissor(mt.x,mt.y,mt.z,mt.w),Bt.copy(mt))}function le(mt){ut.equals(mt)===!1&&(i.viewport(mt.x,mt.y,mt.z,mt.w),ut.copy(mt))}function me(mt,fe){let Ot=c.get(fe);Ot===void 0&&(Ot=new WeakMap,c.set(fe,Ot));let te=Ot.get(mt);te===void 0&&(te=i.getUniformBlockIndex(fe,mt.name),Ot.set(mt,te))}function Fe(mt,fe){let te=c.get(fe).get(mt);l.get(fe)!==te&&(i.uniformBlockBinding(fe,te,mt.__bindingPointIndex),l.set(fe,te))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,rt={},d={},u=new WeakMap,f=[],m=null,y=!1,g=null,p=null,b=null,M=null,v=null,I=null,E=null,T=new Ie(0,0,0),P=0,S=!1,_=null,R=null,$=null,L=null,q=null,Bt.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:at,bindFramebuffer:Pt,drawBuffers:lt,useProgram:Ct,setBlending:U,setMaterial:kt,setFlipSided:Mt,setCullFace:jt,setLineWidth:Jt,setPolygonOffset:ve,setScissorTest:ue,activeTexture:z,bindTexture:w,unbindTexture:dt,compressedTexImage2D:wt,compressedTexImage3D:At,texImage2D:Xt,texImage3D:oe,updateUBOMapping:me,uniformBlockBinding:Fe,texStorage2D:Yt,texStorage3D:xt,texSubImage2D:bt,texSubImage3D:ne,compressedTexSubImage2D:pt,compressedTexSubImage3D:_t,scissor:ae,viewport:le,reset:Ge}}function jf(i,t,e,n){let s=My(n);switch(e){case _d:return i*t;case bd:return i*t;case wd:return i*t*2;case hu:return i*t/s.components*s.byteLength;case uu:return i*t/s.components*s.byteLength;case Sd:return i*t*2/s.components*s.byteLength;case fu:return i*t*2/s.components*s.byteLength;case Md:return i*t*3/s.components*s.byteLength;case Yi:return i*t*4/s.components*s.byteLength;case du:return i*t*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:case qc:return Math.max(i,16)*Math.max(t,8)/4;case Gc:case Xc:return Math.max(i,8)*Math.max(t,8)/2;case Yc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qa:case hh:case uh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ed:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function My(i){switch(i){case bs:case xd:return{byteLength:1,components:1};case $o:case yd:case oi:return{byteLength:2,components:1};case lu:case cu:return{byteLength:2,components:4};case lr:case au:case ns:return{byteLength:4,components:1};case vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function by(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,w){return f?new OffscreenCanvas(z,w):Jo("canvas")}function y(z,w,dt){let wt=1,At=ue(z);if((At.width>dt||At.height>dt)&&(wt=dt/Math.max(At.width,At.height)),wt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let bt=Math.floor(wt*At.width),ne=Math.floor(wt*At.height);d===void 0&&(d=m(bt,ne));let pt=w?m(bt,ne):d;return pt.width=bt,pt.height=ne,pt.getContext("2d").drawImage(z,0,0,bt,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+bt+"x"+ne+")."),pt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),z;return z}function g(z){return z.generateMipmaps}function p(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,w,dt,wt,At=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let bt=w;if(w===i.RED&&(dt===i.FLOAT&&(bt=i.R32F),dt===i.HALF_FLOAT&&(bt=i.R16F),dt===i.UNSIGNED_BYTE&&(bt=i.R8)),w===i.RED_INTEGER&&(dt===i.UNSIGNED_BYTE&&(bt=i.R8UI),dt===i.UNSIGNED_SHORT&&(bt=i.R16UI),dt===i.UNSIGNED_INT&&(bt=i.R32UI),dt===i.BYTE&&(bt=i.R8I),dt===i.SHORT&&(bt=i.R16I),dt===i.INT&&(bt=i.R32I)),w===i.RG&&(dt===i.FLOAT&&(bt=i.RG32F),dt===i.HALF_FLOAT&&(bt=i.RG16F),dt===i.UNSIGNED_BYTE&&(bt=i.RG8)),w===i.RG_INTEGER&&(dt===i.UNSIGNED_BYTE&&(bt=i.RG8UI),dt===i.UNSIGNED_SHORT&&(bt=i.RG16UI),dt===i.UNSIGNED_INT&&(bt=i.RG32UI),dt===i.BYTE&&(bt=i.RG8I),dt===i.SHORT&&(bt=i.RG16I),dt===i.INT&&(bt=i.RG32I)),w===i.RGB_INTEGER&&(dt===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),dt===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),dt===i.UNSIGNED_INT&&(bt=i.RGB32UI),dt===i.BYTE&&(bt=i.RGB8I),dt===i.SHORT&&(bt=i.RGB16I),dt===i.INT&&(bt=i.RGB32I)),w===i.RGBA_INTEGER&&(dt===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),dt===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),dt===i.UNSIGNED_INT&&(bt=i.RGBA32UI),dt===i.BYTE&&(bt=i.RGBA8I),dt===i.SHORT&&(bt=i.RGBA16I),dt===i.INT&&(bt=i.RGBA32I)),w===i.RGB&&dt===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),w===i.RGBA){let ne=At?Tl:nn.getTransfer(wt);dt===i.FLOAT&&(bt=i.RGBA32F),dt===i.HALF_FLOAT&&(bt=i.RGBA16F),dt===i.UNSIGNED_BYTE&&(bt=ne===pn?i.SRGB8_ALPHA8:i.RGBA8),dt===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),dt===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function v(z,w){let dt;return z?w===null||w===lr||w===Qr?dt=i.DEPTH24_STENCIL8:w===ns?dt=i.DEPTH32F_STENCIL8:w===$o&&(dt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===lr||w===Qr?dt=i.DEPTH_COMPONENT24:w===ns?dt=i.DEPTH_COMPONENT32F:w===$o&&(dt=i.DEPTH_COMPONENT16),dt}function I(z,w){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ai&&z.minFilter!==Li?Math.log2(Math.max(w.width,w.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?w.mipmaps.length:1}function E(z){let w=z.target;w.removeEventListener("dispose",E),P(w),w.isVideoTexture&&h.delete(w)}function T(z){let w=z.target;w.removeEventListener("dispose",T),_(w)}function P(z){let w=n.get(z);if(w.__webglInit===void 0)return;let dt=z.source,wt=u.get(dt);if(wt){let At=wt[w.__cacheKey];At.usedTimes--,At.usedTimes===0&&S(z),Object.keys(wt).length===0&&u.delete(dt)}n.remove(z)}function S(z){let w=n.get(z);i.deleteTexture(w.__webglTexture);let dt=z.source,wt=u.get(dt);delete wt[w.__cacheKey],o.memory.textures--}function _(z){let w=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(w.__webglFramebuffer[wt]))for(let At=0;At<w.__webglFramebuffer[wt].length;At++)i.deleteFramebuffer(w.__webglFramebuffer[wt][At]);else i.deleteFramebuffer(w.__webglFramebuffer[wt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[wt])}else{if(Array.isArray(w.__webglFramebuffer))for(let wt=0;wt<w.__webglFramebuffer.length;wt++)i.deleteFramebuffer(w.__webglFramebuffer[wt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let wt=0;wt<w.__webglColorRenderbuffer.length;wt++)w.__webglColorRenderbuffer[wt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[wt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let dt=z.textures;for(let wt=0,At=dt.length;wt<At;wt++){let bt=n.get(dt[wt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(dt[wt])}n.remove(z)}let R=0;function $(){R=0}function L(){let z=R;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),R+=1,z}function q(z){let w=[];return w.push(z.wrapS),w.push(z.wrapT),w.push(z.wrapR||0),w.push(z.magFilter),w.push(z.minFilter),w.push(z.anisotropy),w.push(z.internalFormat),w.push(z.format),w.push(z.type),w.push(z.generateMipmaps),w.push(z.premultiplyAlpha),w.push(z.flipY),w.push(z.unpackAlignment),w.push(z.colorSpace),w.join()}function W(z,w){let dt=n.get(z);if(z.isVideoTexture&&Jt(z),z.isRenderTargetTexture===!1&&z.version>0&&dt.__version!==z.version){let wt=z.image;if(wt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(dt,z,w);return}}e.bindTexture(i.TEXTURE_2D,dt.__webglTexture,i.TEXTURE0+w)}function N(z,w){let dt=n.get(z);if(z.version>0&&dt.__version!==z.version){ut(dt,z,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,dt.__webglTexture,i.TEXTURE0+w)}function tt(z,w){let dt=n.get(z);if(z.version>0&&dt.__version!==z.version){ut(dt,z,w);return}e.bindTexture(i.TEXTURE_3D,dt.__webglTexture,i.TEXTURE0+w)}function A(z,w){let dt=n.get(z);if(z.version>0&&dt.__version!==z.version){Y(dt,z,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture,i.TEXTURE0+w)}let Z={[Vs]:i.REPEAT,[ar]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},rt={[Ai]:i.NEAREST,[lp]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Li]:i.LINEAR,[Ql]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},ot={[up]:i.NEVER,[xp]:i.ALWAYS,[fp]:i.LESS,[Ad]:i.LEQUAL,[dp]:i.EQUAL,[gp]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function Rt(z,w){if(w.type===ns&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Li||w.magFilter===Ql||w.magFilter===va||w.magFilter===vs||w.minFilter===Li||w.minFilter===Ql||w.minFilter===va||w.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Z[w.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Z[w.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Z[w.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,rt[w.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ai||w.minFilter!==va&&w.minFilter!==vs||w.type===ns&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Bt(z,w){let dt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,w.addEventListener("dispose",E));let wt=w.source,At=u.get(wt);At===void 0&&(At={},u.set(wt,At));let bt=q(w);if(bt!==z.__cacheKey){At[bt]===void 0&&(At[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,dt=!0),At[bt].usedTimes++;let ne=At[z.__cacheKey];ne!==void 0&&(At[z.__cacheKey].usedTimes--,ne.usedTimes===0&&S(w)),z.__cacheKey=bt,z.__webglTexture=At[bt].texture}return dt}function ut(z,w,dt){let wt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(wt=i.TEXTURE_3D);let At=Bt(z,w),bt=w.source;e.bindTexture(wt,z.__webglTexture,i.TEXTURE0+dt);let ne=n.get(bt);if(bt.version!==ne.__version||At===!0){e.activeTexture(i.TEXTURE0+dt);let pt=nn.getPrimaries(nn.workingColorSpace),_t=w.colorSpace===Bs?null:nn.getPrimaries(w.colorSpace),Yt=w.colorSpace===Bs||pt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let xt=y(w.image,!1,s.maxTextureSize);xt=ve(w,xt);let Xt=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),ae=M(w.internalFormat,Xt,oe,w.colorSpace,w.isVideoTexture);Rt(wt,w);let le,me=w.mipmaps,Fe=w.isVideoTexture!==!0,Ge=ne.__version===void 0||At===!0,mt=bt.dataReady,fe=I(w,xt);if(w.isDepthTexture)ae=v(w.format===to,w.type),Ge&&(Fe?e.texStorage2D(i.TEXTURE_2D,1,ae,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,ae,xt.width,xt.height,0,Xt,oe,null));else if(w.isDataTexture)if(me.length>0){Fe&&Ge&&e.texStorage2D(i.TEXTURE_2D,fe,ae,me[0].width,me[0].height);for(let Ot=0,te=me.length;Ot<te;Ot++)le=me[Ot],Fe?mt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,le.width,le.height,Xt,oe,le.data):e.texImage2D(i.TEXTURE_2D,Ot,ae,le.width,le.height,0,Xt,oe,le.data);w.generateMipmaps=!1}else Fe?(Ge&&e.texStorage2D(i.TEXTURE_2D,fe,ae,xt.width,xt.height),mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Xt,oe,xt.data)):e.texImage2D(i.TEXTURE_2D,0,ae,xt.width,xt.height,0,Xt,oe,xt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Fe&&Ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ae,me[0].width,me[0].height,xt.depth);for(let Ot=0,te=me.length;Ot<te;Ot++)if(le=me[Ot],w.format!==Yi)if(Xt!==null)if(Fe){if(mt)if(w.layerUpdates.size>0){let Se=jf(le.width,le.height,w.format,w.type);for(let we of w.layerUpdates){let Xe=le.data.subarray(we*Se/le.data.BYTES_PER_ELEMENT,(we+1)*Se/le.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,we,le.width,le.height,1,Xt,Xe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,le.width,le.height,xt.depth,Xt,le.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,ae,le.width,le.height,xt.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,le.width,le.height,xt.depth,Xt,oe,le.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,ae,le.width,le.height,xt.depth,0,Xt,oe,le.data)}else{Fe&&Ge&&e.texStorage2D(i.TEXTURE_2D,fe,ae,me[0].width,me[0].height);for(let Ot=0,te=me.length;Ot<te;Ot++)le=me[Ot],w.format!==Yi?Xt!==null?Fe?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,le.width,le.height,Xt,le.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,ae,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?mt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,le.width,le.height,Xt,oe,le.data):e.texImage2D(i.TEXTURE_2D,Ot,ae,le.width,le.height,0,Xt,oe,le.data)}else if(w.isDataArrayTexture)if(Fe){if(Ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ae,xt.width,xt.height,xt.depth),mt)if(w.layerUpdates.size>0){let Ot=jf(xt.width,xt.height,w.format,w.type);for(let te of w.layerUpdates){let Se=xt.data.subarray(te*Ot/xt.data.BYTES_PER_ELEMENT,(te+1)*Ot/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,xt.width,xt.height,1,Xt,oe,Se)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Xt,oe,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,xt.width,xt.height,xt.depth,0,Xt,oe,xt.data);else if(w.isData3DTexture)Fe?(Ge&&e.texStorage3D(i.TEXTURE_3D,fe,ae,xt.width,xt.height,xt.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Xt,oe,xt.data)):e.texImage3D(i.TEXTURE_3D,0,ae,xt.width,xt.height,xt.depth,0,Xt,oe,xt.data);else if(w.isFramebufferTexture){if(Ge)if(Fe)e.texStorage2D(i.TEXTURE_2D,fe,ae,xt.width,xt.height);else{let Ot=xt.width,te=xt.height;for(let Se=0;Se<fe;Se++)e.texImage2D(i.TEXTURE_2D,Se,ae,Ot,te,0,Xt,oe,null),Ot>>=1,te>>=1}}else if(me.length>0){if(Fe&&Ge){let Ot=ue(me[0]);e.texStorage2D(i.TEXTURE_2D,fe,ae,Ot.width,Ot.height)}for(let Ot=0,te=me.length;Ot<te;Ot++)le=me[Ot],Fe?mt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Xt,oe,le):e.texImage2D(i.TEXTURE_2D,Ot,ae,Xt,oe,le);w.generateMipmaps=!1}else if(Fe){if(Ge){let Ot=ue(xt);e.texStorage2D(i.TEXTURE_2D,fe,ae,Ot.width,Ot.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,oe,xt)}else e.texImage2D(i.TEXTURE_2D,0,ae,Xt,oe,xt);g(w)&&p(wt),ne.__version=bt.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function Y(z,w,dt){if(w.image.length!==6)return;let wt=Bt(z,w),At=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+dt);let bt=n.get(At);if(At.version!==bt.__version||wt===!0){e.activeTexture(i.TEXTURE0+dt);let ne=nn.getPrimaries(nn.workingColorSpace),pt=w.colorSpace===Bs?null:nn.getPrimaries(w.colorSpace),_t=w.colorSpace===Bs||ne===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Yt=w.isCompressedTexture||w.image[0].isCompressedTexture,xt=w.image[0]&&w.image[0].isDataTexture,Xt=[];for(let te=0;te<6;te++)!Yt&&!xt?Xt[te]=y(w.image[te],!0,s.maxCubemapSize):Xt[te]=xt?w.image[te].image:w.image[te],Xt[te]=ve(w,Xt[te]);let oe=Xt[0],ae=r.convert(w.format,w.colorSpace),le=r.convert(w.type),me=M(w.internalFormat,ae,le,w.colorSpace),Fe=w.isVideoTexture!==!0,Ge=bt.__version===void 0||wt===!0,mt=At.dataReady,fe=I(w,oe);Rt(i.TEXTURE_CUBE_MAP,w);let Ot;if(Yt){Fe&&Ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,me,oe.width,oe.height);for(let te=0;te<6;te++){Ot=Xt[te].mipmaps;for(let Se=0;Se<Ot.length;Se++){let we=Ot[Se];w.format!==Yi?ae!==null?Fe?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,we.width,we.height,ae,we.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,me,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,we.width,we.height,ae,le,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,me,we.width,we.height,0,ae,le,we.data)}}}else{if(Ot=w.mipmaps,Fe&&Ge){Ot.length>0&&fe++;let te=ue(Xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,me,te.width,te.height)}for(let te=0;te<6;te++)if(xt){Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Xt[te].width,Xt[te].height,ae,le,Xt[te].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,me,Xt[te].width,Xt[te].height,0,ae,le,Xt[te].data);for(let Se=0;Se<Ot.length;Se++){let Xe=Ot[Se].image[te].image;Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,Xe.width,Xe.height,ae,le,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,me,Xe.width,Xe.height,0,ae,le,Xe.data)}}else{Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ae,le,Xt[te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,me,ae,le,Xt[te]);for(let Se=0;Se<Ot.length;Se++){let we=Ot[Se];Fe?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,ae,le,we.image[te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,me,ae,le,we.image[te])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),bt.__version=At.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function ft(z,w,dt,wt,At,bt){let ne=r.convert(dt.format,dt.colorSpace),pt=r.convert(dt.type),_t=M(dt.internalFormat,ne,pt,dt.colorSpace),Yt=n.get(w),xt=n.get(dt);if(xt.__renderTarget=w,!Yt.__hasExternalTextures){let Xt=Math.max(1,w.width>>bt),oe=Math.max(1,w.height>>bt);At===i.TEXTURE_3D||At===i.TEXTURE_2D_ARRAY?e.texImage3D(At,bt,_t,Xt,oe,w.depth,0,ne,pt,null):e.texImage2D(At,bt,_t,Xt,oe,0,ne,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,At,xt.__webglTexture,0,Mt(w)):(At===i.TEXTURE_2D||At>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,At,xt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(z,w,dt){if(i.bindRenderbuffer(i.RENDERBUFFER,z),w.depthBuffer){let wt=w.depthTexture,At=wt&&wt.isDepthTexture?wt.type:null,bt=v(w.stencilBuffer,At),ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Mt(w);jt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,bt,w.width,w.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,bt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,bt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,z)}else{let wt=w.textures;for(let At=0;At<wt.length;At++){let bt=wt[At],ne=r.convert(bt.format,bt.colorSpace),pt=r.convert(bt.type),_t=M(bt.internalFormat,ne,pt,bt.colorSpace),Yt=Mt(w);dt&&jt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,_t,w.width,w.height):jt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,_t,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_t,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(z,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let wt=n.get(w.depthTexture);wt.__renderTarget=w,(!wt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);let At=wt.__webglTexture,bt=Mt(w);if(w.depthTexture.format===Yr)jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,At,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,At,0);else if(w.depthTexture.format===to)jt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,At,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function Pt(z){let w=n.get(z),dt=z.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==z.depthTexture){let wt=z.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),wt){let At=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,wt.removeEventListener("dispose",At)};wt.addEventListener("dispose",At),w.__depthDisposeCallback=At}w.__boundDepthTexture=wt}if(z.depthTexture&&!w.__autoAllocateDepthBuffer){if(dt)throw new Error("target.depthTexture not supported in Cube render targets");at(w.__webglFramebuffer,z)}else if(dt){w.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[wt]),w.__webglDepthbuffer[wt]===void 0)w.__webglDepthbuffer[wt]=i.createRenderbuffer(),V(w.__webglDepthbuffer[wt],z,!1);else{let At=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=w.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,bt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),V(w.__webglDepthbuffer,z,!1);else{let wt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(z,w,dt){let wt=n.get(z);w!==void 0&&ft(wt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),dt!==void 0&&Pt(z)}function Ct(z){let w=z.texture,dt=n.get(z),wt=n.get(w);z.addEventListener("dispose",T);let At=z.textures,bt=z.isWebGLCubeRenderTarget===!0,ne=At.length>1;if(ne||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=w.version,o.memory.textures++),bt){dt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){dt.__webglFramebuffer[pt]=[];for(let _t=0;_t<w.mipmaps.length;_t++)dt.__webglFramebuffer[pt][_t]=i.createFramebuffer()}else dt.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){dt.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)dt.__webglFramebuffer[pt]=i.createFramebuffer()}else dt.__webglFramebuffer=i.createFramebuffer();if(ne)for(let pt=0,_t=At.length;pt<_t;pt++){let Yt=n.get(At[pt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&jt(z)===!1){dt.__webglMultisampledFramebuffer=i.createFramebuffer(),dt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer);for(let pt=0;pt<At.length;pt++){let _t=At[pt];dt.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,dt.__webglColorRenderbuffer[pt]);let Yt=r.convert(_t.format,_t.colorSpace),xt=r.convert(_t.type),Xt=M(_t.internalFormat,Yt,xt,_t.colorSpace,z.isXRRenderTarget===!0),oe=Mt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Xt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(dt.__webglDepthRenderbuffer=i.createRenderbuffer(),V(dt.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)ft(dt.__webglFramebuffer[pt][_t],z,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else ft(dt.__webglFramebuffer[pt],z,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ne){for(let pt=0,_t=At.length;pt<_t;pt++){let Yt=At[pt],xt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),Rt(i.TEXTURE_2D,Yt),ft(dt.__webglFramebuffer,z,Yt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),g(Yt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,wt.__webglTexture),Rt(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)ft(dt.__webglFramebuffer[_t],z,w,i.COLOR_ATTACHMENT0,pt,_t);else ft(dt.__webglFramebuffer,z,w,i.COLOR_ATTACHMENT0,pt,0);g(w)&&p(pt),e.unbindTexture()}z.depthBuffer&&Pt(z)}function D(z){let w=z.textures;for(let dt=0,wt=w.length;dt<wt;dt++){let At=w[dt];if(g(At)){let bt=b(z),ne=n.get(At).__webglTexture;e.bindTexture(bt,ne),p(bt),e.unbindTexture()}}}let ct=[],U=[];function kt(z){if(z.samples>0){if(jt(z)===!1){let w=z.textures,dt=z.width,wt=z.height,At=i.COLOR_BUFFER_BIT,bt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(z),pt=w.length>1;if(pt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(At|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(At|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[_t]);let Yt=n.get(w[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,dt,wt,0,0,dt,wt,At,i.NEAREST),l===!0&&(ct.length=0,U.length=0,ct.push(i.COLOR_ATTACHMENT0+_t),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ct.push(bt),U.push(bt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,ne.__webglColorRenderbuffer[_t]);let Yt=n.get(w[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let w=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Mt(z){return Math.min(s.maxSamples,z.samples)}function jt(z){let w=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Jt(z){let w=o.render.frame;h.get(z)!==w&&(h.set(z,w),z.update())}function ve(z,w){let dt=z.colorSpace,wt=z.format,At=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||dt!==uo&&dt!==Bs&&(nn.getTransfer(dt)===pn?(wt!==Yi||At!==bs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",dt)),w}function ue(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=$,this.setTexture2D=W,this.setTexture2DArray=N,this.setTexture3D=tt,this.setTextureCube=A,this.rebindTextures=lt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=jt}function wy(i,t){function e(n,s=Bs){let r,o=nn.getTransfer(s);if(n===bs)return i.UNSIGNED_BYTE;if(n===lu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return i.BYTE;if(n===yd)return i.SHORT;if(n===$o)return i.UNSIGNED_SHORT;if(n===au)return i.INT;if(n===lr)return i.UNSIGNED_INT;if(n===ns)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===Md)return i.RGB;if(n===Yi)return i.RGBA;if(n===bd)return i.LUMINANCE;if(n===wd)return i.LUMINANCE_ALPHA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===hu)return i.RED;if(n===uu)return i.RED_INTEGER;if(n===Sd)return i.RG;if(n===fu)return i.RG_INTEGER;if(n===du)return i.RGBA_INTEGER;if(n===Za||n===Ja||n===Ka||n===ja)if(o===pn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===$c||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===$c)return o===pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===th)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nh)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ih)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sh)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rh)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oh)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lh)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ch)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===hh||n===uh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ed||n===fh||n===dh||n===ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ch=class extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},wn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sy={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ht,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ht),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ht,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ht),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:Ey,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Gs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,y=new Ph,g=e.getContextAttributes(),p=null,b=null,M=[],v=[],I=new se,E=null,T=new fi;T.viewport=new An;let P=new fi;P.viewport=new An;let S=[T,P],_=new Ch,R=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Y=M[ut];return Y===void 0&&(Y=new Wo,M[ut]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(ut){let Y=M[ut];return Y===void 0&&(Y=new Wo,M[ut]=Y),Y.getGripSpace()},this.getHand=function(ut){let Y=M[ut];return Y===void 0&&(Y=new Wo,M[ut]=Y),Y.getHandSpace()};function L(ut){let Y=v.indexOf(ut.inputSource);if(Y===-1)return;let ft=M[Y];ft!==void 0&&(ft.update(ut.inputSource,ut.frame,c||o),ft.dispatchEvent({type:ut.type,data:ut.inputSource}))}function q(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",W);for(let ut=0;ut<M.length;ut++){let Y=v[ut];Y!==null&&(v[ut]=null,M[ut].disconnect(Y))}R=null,$=null,y.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,b=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",q),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Yi,type:bs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,ft=null,V=null;g.depth&&(V=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=g.stencil?to:Yr,ft=g.stencil?Qr:lr);let at={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(at),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ln(u.textureWidth,u.textureHeight,{format:Yi,type:bs,depthTexture:new al(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(ut){for(let Y=0;Y<ut.removed.length;Y++){let ft=ut.removed[Y],V=v.indexOf(ft);V>=0&&(v[V]=null,M[V].disconnect(ft))}for(let Y=0;Y<ut.added.length;Y++){let ft=ut.added[Y],V=v.indexOf(ft);if(V===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=v.length){v.push(ft),V=Pt;break}else if(v[Pt]===null){v[Pt]=ft,V=Pt;break}if(V===-1)break}let at=M[V];at&&at.connect(ft)}}let N=new ht,tt=new ht;function A(ut,Y,ft){N.setFromMatrixPosition(Y.matrixWorld),tt.setFromMatrixPosition(ft.matrixWorld);let V=N.distanceTo(tt),at=Y.projectionMatrix.elements,Pt=ft.projectionMatrix.elements,lt=at[14]/(at[10]-1),Ct=at[14]/(at[10]+1),D=(at[9]+1)/at[5],ct=(at[9]-1)/at[5],U=(at[8]-1)/at[0],kt=(Pt[8]+1)/Pt[0],Mt=lt*U,jt=lt*kt,Jt=V/(-U+kt),ve=Jt*-U;if(Y.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(ve),ut.translateZ(Jt),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),at[10]===-1)ut.projectionMatrix.copy(Y.projectionMatrix),ut.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let ue=lt+Jt,z=Ct+Jt,w=Mt-ve,dt=jt+(V-ve),wt=D*Ct/z*ue,At=ct*Ct/z*ue;ut.projectionMatrix.makePerspective(w,dt,wt,At,ue,z),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function Z(ut,Y){Y===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Y.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let Y=ut.near,ft=ut.far;y.texture!==null&&(y.depthNear>0&&(Y=y.depthNear),y.depthFar>0&&(ft=y.depthFar)),_.near=P.near=T.near=Y,_.far=P.far=T.far=ft,(R!==_.near||$!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,$=_.far),T.layers.mask=ut.layers.mask|2,P.layers.mask=ut.layers.mask|4,_.layers.mask=T.layers.mask|P.layers.mask;let V=ut.parent,at=_.cameras;Z(_,V);for(let Pt=0;Pt<at.length;Pt++)Z(at[Pt],V);at.length===2?A(_,T,P):_.projectionMatrix.copy(T.projectionMatrix),rt(ut,_,V)};function rt(ut,Y,ft){ft===null?ut.matrix.copy(Y.matrixWorld):(ut.matrix.copy(ft.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Y.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Y.projectionMatrix),ut.projectionMatrixInverse.copy(Y.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Zo*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ut){l=ut,u!==null&&(u.fixedFoveation=ut),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ut)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let ot=null;function Rt(ut,Y){if(h=Y.getViewerPose(c||o),m=Y,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let V=!1;ft.length!==_.cameras.length&&(_.cameras.length=0,V=!0);for(let Pt=0;Pt<ft.length;Pt++){let lt=ft[Pt],Ct=null;if(f!==null)Ct=f.getViewport(lt);else{let ct=d.getViewSubImage(u,lt);Ct=ct.viewport,Pt===0&&(t.setRenderTargetTextures(b,ct.colorTexture,u.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(b))}let D=S[Pt];D===void 0&&(D=new fi,D.layers.enable(Pt),D.viewport=new An,S[Pt]=D),D.matrix.fromArray(lt.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(lt.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Pt===0&&(_.matrix.copy(D.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),V===!0&&_.cameras.push(D)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let Pt=d.getDepthInformation(ft[0]);Pt&&Pt.isValid&&Pt.texture&&y.init(t,Pt,s.renderState)}}for(let ft=0;ft<M.length;ft++){let V=v[ft],at=M[ft];V!==null&&at!==void 0&&at.update(V,Y,c||o)}ot&&ot(ut,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let Bt=new Dd;Bt.setAnimationLoop(Rt),this.setAnimationLoop=function(ut){ot=ut},this.dispose=function(){}}},ir=new os,Ay=new je;function Ry(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Id(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,v=b.envMapRotation;M&&(g.envMap.value=M,ir.copy(v),ir.x*=-1,ir.y*=-1,ir.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(ir)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let I=M.program;n.updateUBOMapping(b,I);let E=t.render.frame;r[b.id]!==E&&(u(b),r[b.id]=E)}function h(b){let M=d();b.__bindingPointIndex=M;let v=i.createBuffer(),I=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],v=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,T=v.length;E<T;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,_=P.length;S<_;S++){let R=P[S];if(f(R,E,S,I)===!0){let $=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],q=0;for(let W=0;W<L.length;W++){let N=L[W],tt=y(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,$+q,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,q),q+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,v,I){let E=b.value,T=M+"_"+v;if(I[T]===void 0)return typeof E=="number"||typeof E=="boolean"?I[T]=E:I[T]=E.clone(),!0;{let P=I[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return I[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(b){let M=b.uniforms,v=0,I=16;for(let T=0,P=M.length;T<P;T++){let S=Array.isArray(M[T])?M[T]:[M[T]];for(let _=0,R=S.length;_<R;_++){let $=S[_],L=Array.isArray($.value)?$.value:[$.value];for(let q=0,W=L.length;q<W;q++){let N=L[q],tt=y(N),A=v%I,Z=A%tt.boundary,rt=A+Z;v+=Z,rt!==0&&I-rt<tt.storage&&(v+=I-rt),$.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=tt.storage}}}let E=v%I;return E>0&&(v+=I-E),b.__size=v,b.__cache={},this}function y(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ll=class{constructor(t={}){let{canvas:e=Np(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=Ni,this.toneMappingExposure=1;let v=this,I=!1,E=0,T=0,P=null,S=-1,_=null,R=new An,$=new An,L=null,q=new Ie(0),W=0,N=e.width,tt=e.height,A=1,Z=null,rt=null,ot=new An(0,0,N,tt),Rt=new An(0,0,N,tt),Bt=!1,ut=new cr,Y=!1,ft=!1,V=new je,at=new je,Pt=new ht,lt=new An,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function ct(){return P===null?A:1}let U=n;function kt(F,St){return e.getContext(F,St)}try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",we,!1),U===null){let St="webgl2";if(U=kt(St,F),U===null)throw kt(St)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Mt,jt,Jt,ve,ue,z,w,dt,wt,At,bt,ne,pt,_t,Yt,xt,Xt,oe,ae,le,me,Fe,Ge,mt;function fe(){Mt=new Xx(U),Mt.init(),Fe=new wy(U,Mt),jt=new kx(U,Mt,t,Fe),Jt=new _y(U,Mt),jt.reverseDepthBuffer&&u&&Jt.buffers.depth.setReversed(!0),ve=new $x(U),ue=new ay,z=new by(U,Mt,Jt,ue,jt,Fe,ve),w=new Hx(v),dt=new Wx(v),wt=new em(U),Ge=new Bx(U,wt),At=new qx(U,wt,ve,Ge),bt=new Jx(U,At,wt,ve),ae=new Zx(U,jt,z),xt=new zx(ue),ne=new oy(v,w,dt,Mt,jt,Ge,xt),pt=new Ry(v,ue),_t=new cy,Yt=new my(Mt),oe=new Fx(v,w,dt,Jt,bt,f,l),Xt=new yy(v,bt,jt),mt=new Cy(U,ve,jt,Jt),le=new Ox(U,Mt,ve),me=new Yx(U,Mt,ve),ve.programs=ne.programs,v.capabilities=jt,v.extensions=Mt,v.properties=ue,v.renderLists=_t,v.shadowMap=Xt,v.state=Jt,v.info=ve}fe();let Ot=new Ih(v,U);this.xr=Ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let F=Mt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Mt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(F){F!==void 0&&(A=F,this.setSize(N,tt,!1))},this.getSize=function(F){return F.set(N,tt)},this.setSize=function(F,St,Ht=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=F,tt=St,e.width=Math.floor(F*A),e.height=Math.floor(St*A),Ht===!0&&(e.style.width=F+"px",e.style.height=St+"px"),this.setViewport(0,0,F,St)},this.getDrawingBufferSize=function(F){return F.set(N*A,tt*A).floor()},this.setDrawingBufferSize=function(F,St,Ht){N=F,tt=St,A=Ht,e.width=Math.floor(F*Ht),e.height=Math.floor(St*Ht),this.setViewport(0,0,F,St)},this.getCurrentViewport=function(F){return F.copy(R)},this.getViewport=function(F){return F.copy(ot)},this.setViewport=function(F,St,Ht,Vt){F.isVector4?ot.set(F.x,F.y,F.z,F.w):ot.set(F,St,Ht,Vt),Jt.viewport(R.copy(ot).multiplyScalar(A).round())},this.getScissor=function(F){return F.copy(Rt)},this.setScissor=function(F,St,Ht,Vt){F.isVector4?Rt.set(F.x,F.y,F.z,F.w):Rt.set(F,St,Ht,Vt),Jt.scissor($.copy(Rt).multiplyScalar(A).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(F){Jt.setScissorTest(Bt=F)},this.setOpaqueSort=function(F){Z=F},this.setTransparentSort=function(F){rt=F},this.getClearColor=function(F){return F.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(F=!0,St=!0,Ht=!0){let Vt=0;if(F){let Et=!1;if(P!==null){let ge=P.texture.format;Et=ge===du||ge===fu||ge===uu}if(Et){let ge=P.texture.type,_e=ge===bs||ge===lr||ge===$o||ge===Qr||ge===lu||ge===cu,Be=oe.getClearColor(),Ue=oe.getClearAlpha(),We=Be.r,qe=Be.g,ke=Be.b;_e?(m[0]=We,m[1]=qe,m[2]=ke,m[3]=Ue,U.clearBufferuiv(U.COLOR,0,m)):(y[0]=We,y[1]=qe,y[2]=ke,y[3]=Ue,U.clearBufferiv(U.COLOR,0,y))}else Vt|=U.COLOR_BUFFER_BIT}St&&(Vt|=U.DEPTH_BUFFER_BIT),Ht&&(Vt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",we,!1),_t.dispose(),Yt.dispose(),ue.dispose(),w.dispose(),dt.dispose(),bt.dispose(),Ge.dispose(),mt.dispose(),ne.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ma),Ot.removeEventListener("sessionend",Ks),Pi.stop()};function te(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let F=ve.autoReset,St=Xt.enabled,Ht=Xt.autoUpdate,Vt=Xt.needsUpdate,Et=Xt.type;fe(),ve.autoReset=F,Xt.enabled=St,Xt.autoUpdate=Ht,Xt.needsUpdate=Vt,Xt.type=Et}function we(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Xe(F){let St=F.target;St.removeEventListener("dispose",Xe),yn(St)}function yn(F){Nn(F),ue.remove(F)}function Nn(F){let St=ue.get(F).programs;St!==void 0&&(St.forEach(function(Ht){ne.releaseProgram(Ht)}),F.isShaderMaterial&&ne.releaseShaderCache(F))}this.renderBufferDirect=function(F,St,Ht,Vt,Et,ge){St===null&&(St=Ct);let _e=Et.isMesh&&Et.matrixWorld.determinant()<0,Be=$l(F,St,Ht,Vt,Et);Jt.setMaterial(Vt,_e);let Ue=Ht.index,We=1;if(Vt.wireframe===!0){if(Ue=At.getWireframeAttribute(Ht),Ue===void 0)return;We=2}let qe=Ht.drawRange,ke=Ht.attributes.position,en=qe.start*We,rn=(qe.start+qe.count)*We;ge!==null&&(en=Math.max(en,ge.start*We),rn=Math.min(rn,(ge.start+ge.count)*We)),Ue!==null?(en=Math.max(en,0),rn=Math.min(rn,Ue.count)):ke!=null&&(en=Math.max(en,0),rn=Math.min(rn,ke.count));let vn=rn-en;if(vn<0||vn===1/0)return;Ge.setup(Et,Vt,Be,Ht,Ue);let Kn,on=le;if(Ue!==null&&(Kn=wt.get(Ue),on=me,on.setIndex(Kn)),Et.isMesh)Vt.wireframe===!0?(Jt.setLineWidth(Vt.wireframeLinewidth*ct()),on.setMode(U.LINES)):on.setMode(U.TRIANGLES);else if(Et.isLine){let He=Vt.linewidth;He===void 0&&(He=1),Jt.setLineWidth(He*ct()),Et.isLineSegments?on.setMode(U.LINES):Et.isLineLoop?on.setMode(U.LINE_LOOP):on.setMode(U.LINE_STRIP)}else Et.isPoints?on.setMode(U.POINTS):Et.isSprite&&on.setMode(U.TRIANGLES);if(Et.isBatchedMesh)if(Et._multiDrawInstances!==null)on.renderMultiDrawInstances(Et._multiDrawStarts,Et._multiDrawCounts,Et._multiDrawCount,Et._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))on.renderMultiDraw(Et._multiDrawStarts,Et._multiDrawCounts,Et._multiDrawCount);else{let He=Et._multiDrawStarts,xi=Et._multiDrawCounts,an=Et._multiDrawCount,kn=Ue?wt.get(Ue).bytesPerElement:1,ni=ue.get(Vt).currentProgram.getUniforms();for(let jn=0;jn<an;jn++)ni.setValue(U,"_gl_DrawID",jn),on.render(He[jn]/kn,xi[jn])}else if(Et.isInstancedMesh)on.renderInstances(en,vn,Et.count);else if(Ht.isInstancedBufferGeometry){let He=Ht._maxInstanceCount!==void 0?Ht._maxInstanceCount:1/0,xi=Math.min(Ht.instanceCount,He);on.renderInstances(en,vn,xi)}else on.render(en,vn)};function Ke(F,St,Ht){F.transparent===!0&&F.side===mn&&F.forceSinglePass===!1?(F.side=yi,F.needsUpdate=!0,As(F,St,Ht),F.side=zs,F.needsUpdate=!0,As(F,St,Ht),F.side=mn):As(F,St,Ht)}this.compile=function(F,St,Ht=null){Ht===null&&(Ht=F),p=Yt.get(Ht),p.init(St),M.push(p),Ht.traverseVisible(function(Et){Et.isLight&&Et.layers.test(St.layers)&&(p.pushLight(Et),Et.castShadow&&p.pushShadow(Et))}),F!==Ht&&F.traverseVisible(function(Et){Et.isLight&&Et.layers.test(St.layers)&&(p.pushLight(Et),Et.castShadow&&p.pushShadow(Et))}),p.setupLights();let Vt=new Set;return F.traverse(function(Et){if(!(Et.isMesh||Et.isPoints||Et.isLine||Et.isSprite))return;let ge=Et.material;if(ge)if(Array.isArray(ge))for(let _e=0;_e<ge.length;_e++){let Be=ge[_e];Ke(Be,Ht,Et),Vt.add(Be)}else Ke(ge,Ht,Et),Vt.add(ge)}),M.pop(),p=null,Vt},this.compileAsync=function(F,St,Ht=null){let Vt=this.compile(F,St,Ht);return new Promise(Et=>{function ge(){if(Vt.forEach(function(_e){ue.get(_e).currentProgram.isReady()&&Vt.delete(_e)}),Vt.size===0){Et(F);return}setTimeout(ge,10)}Mt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let pi=null;function mi(F){pi&&pi(F)}function ma(){Pi.stop()}function Ks(){Pi.start()}let Pi=new Dd;Pi.setAnimationLoop(mi),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(F){pi=F,Ot.setAnimationLoop(F),F===null?Pi.stop():Pi.start()},Ot.addEventListener("sessionstart",ma),Ot.addEventListener("sessionend",Ks),this.render=function(F,St){if(St!==void 0&&St.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),St.parent===null&&St.matrixWorldAutoUpdate===!0&&St.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(St),St=Ot.getCamera()),F.isScene===!0&&F.onBeforeRender(v,F,St,P),p=Yt.get(F,M.length),p.init(St),M.push(p),at.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),ut.setFromProjectionMatrix(at),ft=this.localClippingEnabled,Y=xt.init(this.clippingPlanes,ft),g=_t.get(F,b.length),g.init(),b.push(g),Ot.enabled===!0&&Ot.isPresenting===!0){let ge=v.xr.getDepthSensingMesh();ge!==null&&br(ge,St,-1/0,v.sortObjects)}br(F,St,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,rt),D=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,D&&oe.addToRenderList(g,F),this.info.render.frame++,Y===!0&&xt.beginShadows();let Ht=p.state.shadowsArray;Xt.render(Ht,F,St),Y===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Vt=g.opaque,Et=g.transmissive;if(p.setupLights(),St.isArrayCamera){let ge=St.cameras;if(Et.length>0)for(let _e=0,Be=ge.length;_e<Be;_e++){let Ue=ge[_e];Ro(Vt,Et,F,Ue)}D&&oe.render(F);for(let _e=0,Be=ge.length;_e<Be;_e++){let Ue=ge[_e];ga(g,F,Ue,Ue.viewport)}}else Et.length>0&&Ro(Vt,Et,F,St),D&&oe.render(F),ga(g,F,St);P!==null&&(z.updateMultisampleRenderTarget(P),z.updateRenderTargetMipmap(P)),F.isScene===!0&&F.onAfterRender(v,F,St),Ge.resetDefaultState(),S=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],Y===!0&&xt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function br(F,St,Ht,Vt){if(F.visible===!1)return;if(F.layers.test(St.layers)){if(F.isGroup)Ht=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(St);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ut.intersectsSprite(F)){Vt&&lt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(at);let _e=bt.update(F),Be=F.material;Be.visible&&g.push(F,_e,Be,Ht,lt.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ut.intersectsObject(F))){let _e=bt.update(F),Be=F.material;if(Vt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),lt.copy(F.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),lt.copy(_e.boundingSphere.center)),lt.applyMatrix4(F.matrixWorld).applyMatrix4(at)),Array.isArray(Be)){let Ue=_e.groups;for(let We=0,qe=Ue.length;We<qe;We++){let ke=Ue[We],en=Be[ke.materialIndex];en&&en.visible&&g.push(F,_e,en,Ht,lt.z,ke)}}else Be.visible&&g.push(F,_e,Be,Ht,lt.z,null)}}let ge=F.children;for(let _e=0,Be=ge.length;_e<Be;_e++)br(ge[_e],St,Ht,Vt)}function ga(F,St,Ht,Vt){let Et=F.opaque,ge=F.transmissive,_e=F.transparent;p.setupLightsView(Ht),Y===!0&&xt.setGlobalState(v.clippingPlanes,Ht),Vt&&Jt.viewport(R.copy(Vt)),Et.length>0&&us(Et,St,Ht),ge.length>0&&us(ge,St,Ht),_e.length>0&&us(_e,St,Ht),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function Ro(F,St,Ht,Vt){if((Ht.isScene===!0?Ht.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Vt.id]===void 0&&(p.state.transmissionRenderTarget[Vt.id]=new Ln(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?oi:bs,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nn.workingColorSpace}));let ge=p.state.transmissionRenderTarget[Vt.id],_e=Vt.viewport||R;ge.setSize(_e.z,_e.w);let Be=v.getRenderTarget();v.setRenderTarget(ge),v.getClearColor(q),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),D&&oe.render(Ht);let Ue=v.toneMapping;v.toneMapping=Ni;let We=Vt.viewport;if(Vt.viewport!==void 0&&(Vt.viewport=void 0),p.setupLightsView(Vt),Y===!0&&xt.setGlobalState(v.clippingPlanes,Vt),us(F,Ht,Vt),z.updateMultisampleRenderTarget(ge),z.updateRenderTargetMipmap(ge),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ke=0,en=St.length;ke<en;ke++){let rn=St[ke],vn=rn.object,Kn=rn.geometry,on=rn.material,He=rn.group;if(on.side===mn&&vn.layers.test(Vt.layers)){let xi=on.side;on.side=yi,on.needsUpdate=!0,xa(vn,Ht,Vt,Kn,on,He),on.side=xi,on.needsUpdate=!0,qe=!0}}qe===!0&&(z.updateMultisampleRenderTarget(ge),z.updateRenderTargetMipmap(ge))}v.setRenderTarget(Be),v.setClearColor(q,W),We!==void 0&&(Vt.viewport=We),v.toneMapping=Ue}function us(F,St,Ht){let Vt=St.isScene===!0?St.overrideMaterial:null;for(let Et=0,ge=F.length;Et<ge;Et++){let _e=F[Et],Be=_e.object,Ue=_e.geometry,We=Vt===null?_e.material:Vt,qe=_e.group;Be.layers.test(Ht.layers)&&xa(Be,St,Ht,Ue,We,qe)}}function xa(F,St,Ht,Vt,Et,ge){F.onBeforeRender(v,St,Ht,Vt,Et,ge),F.modelViewMatrix.multiplyMatrices(Ht.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Et.onBeforeRender(v,St,Ht,Vt,F,ge),Et.transparent===!0&&Et.side===mn&&Et.forceSinglePass===!1?(Et.side=yi,Et.needsUpdate=!0,v.renderBufferDirect(Ht,St,Vt,Et,F,ge),Et.side=zs,Et.needsUpdate=!0,v.renderBufferDirect(Ht,St,Vt,Et,F,ge),Et.side=mn):v.renderBufferDirect(Ht,St,Vt,Et,F,ge),F.onAfterRender(v,St,Ht,Vt,Et,ge)}function As(F,St,Ht){St.isScene!==!0&&(St=Ct);let Vt=ue.get(F),Et=p.state.lights,ge=p.state.shadowsArray,_e=Et.state.version,Be=ne.getParameters(F,Et.state,ge,St,Ht),Ue=ne.getProgramCacheKey(Be),We=Vt.programs;Vt.environment=F.isMeshStandardMaterial?St.environment:null,Vt.fog=St.fog,Vt.envMap=(F.isMeshStandardMaterial?dt:w).get(F.envMap||Vt.environment),Vt.envMapRotation=Vt.environment!==null&&F.envMap===null?St.environmentRotation:F.envMapRotation,We===void 0&&(F.addEventListener("dispose",Xe),We=new Map,Vt.programs=We);let qe=We.get(Ue);if(qe!==void 0){if(Vt.currentProgram===qe&&Vt.lightsStateVersion===_e)return Co(F,Be),qe}else Be.uniforms=ne.getUniforms(F),F.onBeforeCompile(Be,v),qe=ne.acquireProgram(Be,Ue),We.set(Ue,qe),Vt.uniforms=Be.uniforms;let ke=Vt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(ke.clippingPlanes=xt.uniform),Co(F,Be),Vt.needsLights=ya(F),Vt.lightsStateVersion=_e,Vt.needsLights&&(ke.ambientLightColor.value=Et.state.ambient,ke.lightProbe.value=Et.state.probe,ke.directionalLights.value=Et.state.directional,ke.directionalLightShadows.value=Et.state.directionalShadow,ke.spotLights.value=Et.state.spot,ke.spotLightShadows.value=Et.state.spotShadow,ke.rectAreaLights.value=Et.state.rectArea,ke.ltc_1.value=Et.state.rectAreaLTC1,ke.ltc_2.value=Et.state.rectAreaLTC2,ke.pointLights.value=Et.state.point,ke.pointLightShadows.value=Et.state.pointShadow,ke.hemisphereLights.value=Et.state.hemi,ke.directionalShadowMap.value=Et.state.directionalShadowMap,ke.directionalShadowMatrix.value=Et.state.directionalShadowMatrix,ke.spotShadowMap.value=Et.state.spotShadowMap,ke.spotLightMatrix.value=Et.state.spotLightMatrix,ke.spotLightMap.value=Et.state.spotLightMap,ke.pointShadowMap.value=Et.state.pointShadowMap,ke.pointShadowMatrix.value=Et.state.pointShadowMatrix),Vt.currentProgram=qe,Vt.uniformsList=null,qe}function gi(F){if(F.uniformsList===null){let St=F.currentProgram.getUniforms();F.uniformsList=Zr.seqWithValue(St.seq,F.uniforms)}return F.uniformsList}function Co(F,St){let Ht=ue.get(F);Ht.outputColorSpace=St.outputColorSpace,Ht.batching=St.batching,Ht.batchingColor=St.batchingColor,Ht.instancing=St.instancing,Ht.instancingColor=St.instancingColor,Ht.instancingMorph=St.instancingMorph,Ht.skinning=St.skinning,Ht.morphTargets=St.morphTargets,Ht.morphNormals=St.morphNormals,Ht.morphColors=St.morphColors,Ht.morphTargetsCount=St.morphTargetsCount,Ht.numClippingPlanes=St.numClippingPlanes,Ht.numIntersection=St.numClipIntersection,Ht.vertexAlphas=St.vertexAlphas,Ht.vertexTangents=St.vertexTangents,Ht.toneMapping=St.toneMapping}function $l(F,St,Ht,Vt,Et){St.isScene!==!0&&(St=Ct),z.resetTextureUnits();let ge=St.fog,_e=Vt.isMeshStandardMaterial?St.environment:null,Be=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:uo,Ue=(Vt.isMeshStandardMaterial?dt:w).get(Vt.envMap||_e),We=Vt.vertexColors===!0&&!!Ht.attributes.color&&Ht.attributes.color.itemSize===4,qe=!!Ht.attributes.tangent&&(!!Vt.normalMap||Vt.anisotropy>0),ke=!!Ht.morphAttributes.position,en=!!Ht.morphAttributes.normal,rn=!!Ht.morphAttributes.color,vn=Ni;Vt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(vn=v.toneMapping);let Kn=Ht.morphAttributes.position||Ht.morphAttributes.normal||Ht.morphAttributes.color,on=Kn!==void 0?Kn.length:0,He=ue.get(Vt),xi=p.state.lights;if(Y===!0&&(ft===!0||F!==_)){let li=F===_&&Vt.id===S;xt.setState(Vt,F,li)}let an=!1;Vt.version===He.__version?(He.needsLights&&He.lightsStateVersion!==xi.state.version||He.outputColorSpace!==Be||Et.isBatchedMesh&&He.batching===!1||!Et.isBatchedMesh&&He.batching===!0||Et.isBatchedMesh&&He.batchingColor===!0&&Et.colorTexture===null||Et.isBatchedMesh&&He.batchingColor===!1&&Et.colorTexture!==null||Et.isInstancedMesh&&He.instancing===!1||!Et.isInstancedMesh&&He.instancing===!0||Et.isSkinnedMesh&&He.skinning===!1||!Et.isSkinnedMesh&&He.skinning===!0||Et.isInstancedMesh&&He.instancingColor===!0&&Et.instanceColor===null||Et.isInstancedMesh&&He.instancingColor===!1&&Et.instanceColor!==null||Et.isInstancedMesh&&He.instancingMorph===!0&&Et.morphTexture===null||Et.isInstancedMesh&&He.instancingMorph===!1&&Et.morphTexture!==null||He.envMap!==Ue||Vt.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==xt.numPlanes||He.numIntersection!==xt.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==qe||He.morphTargets!==ke||He.morphNormals!==en||He.morphColors!==rn||He.toneMapping!==vn||He.morphTargetsCount!==on)&&(an=!0):(an=!0,He.__version=Vt.version);let kn=He.currentProgram;an===!0&&(kn=As(Vt,St,Et));let ni=!1,jn=!1,Rs=!1,_n=kn.getUniforms(),Si=He.uniforms;if(Jt.useProgram(kn.program)&&(ni=!0,jn=!0,Rs=!0),Vt.id!==S&&(S=Vt.id,jn=!0),ni||_!==F){Jt.buffers.depth.getReversed()?(V.copy(F.projectionMatrix),Fp(V),Bp(V),_n.setValue(U,"projectionMatrix",V)):_n.setValue(U,"projectionMatrix",F.projectionMatrix),_n.setValue(U,"viewMatrix",F.matrixWorldInverse);let Qi=_n.map.cameraPosition;Qi!==void 0&&Qi.setValue(U,Pt.setFromMatrixPosition(F.matrixWorld)),jt.logarithmicDepthBuffer&&_n.setValue(U,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Vt.isMeshPhongMaterial||Vt.isMeshToonMaterial||Vt.isMeshLambertMaterial||Vt.isMeshBasicMaterial||Vt.isMeshStandardMaterial||Vt.isShaderMaterial)&&_n.setValue(U,"isOrthographic",F.isOrthographicCamera===!0),_!==F&&(_=F,jn=!0,Rs=!0)}if(Et.isSkinnedMesh){_n.setOptional(U,Et,"bindMatrix"),_n.setOptional(U,Et,"bindMatrixInverse");let li=Et.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),_n.setValue(U,"boneTexture",li.boneTexture,z))}Et.isBatchedMesh&&(_n.setOptional(U,Et,"batchingTexture"),_n.setValue(U,"batchingTexture",Et._matricesTexture,z),_n.setOptional(U,Et,"batchingIdTexture"),_n.setValue(U,"batchingIdTexture",Et._indirectTexture,z),_n.setOptional(U,Et,"batchingColorTexture"),Et._colorsTexture!==null&&_n.setValue(U,"batchingColorTexture",Et._colorsTexture,z));let Cs=Ht.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&ae.update(Et,Ht,kn),(jn||He.receiveShadow!==Et.receiveShadow)&&(He.receiveShadow=Et.receiveShadow,_n.setValue(U,"receiveShadow",Et.receiveShadow)),Vt.isMeshGouraudMaterial&&Vt.envMap!==null&&(Si.envMap.value=Ue,Si.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Vt.isMeshStandardMaterial&&Vt.envMap===null&&St.environment!==null&&(Si.envMapIntensity.value=St.environmentIntensity),jn&&(_n.setValue(U,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&Zl(Si,Rs),ge&&Vt.fog===!0&&pt.refreshFogUniforms(Si,ge),pt.refreshMaterialUniforms(Si,Vt,A,tt,p.state.transmissionRenderTarget[F.id]),Zr.upload(U,gi(He),Si,z)),Vt.isShaderMaterial&&Vt.uniformsNeedUpdate===!0&&(Zr.upload(U,gi(He),Si,z),Vt.uniformsNeedUpdate=!1),Vt.isSpriteMaterial&&_n.setValue(U,"center",Et.center),_n.setValue(U,"modelViewMatrix",Et.modelViewMatrix),_n.setValue(U,"normalMatrix",Et.normalMatrix),_n.setValue(U,"modelMatrix",Et.matrixWorld),Vt.isShaderMaterial||Vt.isRawShaderMaterial){let li=Vt.uniformsGroups;for(let Qi=0,Wn=li.length;Qi<Wn;Qi++){let ts=li[Qi];mt.update(ts,kn),mt.bind(ts,kn)}}return kn}function Zl(F,St){F.ambientLightColor.needsUpdate=St,F.lightProbe.needsUpdate=St,F.directionalLights.needsUpdate=St,F.directionalLightShadows.needsUpdate=St,F.pointLights.needsUpdate=St,F.pointLightShadows.needsUpdate=St,F.spotLights.needsUpdate=St,F.spotLightShadows.needsUpdate=St,F.rectAreaLights.needsUpdate=St,F.hemisphereLights.needsUpdate=St}function ya(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(F,St,Ht){ue.get(F.texture).__webglTexture=St,ue.get(F.depthTexture).__webglTexture=Ht;let Vt=ue.get(F);Vt.__hasExternalTextures=!0,Vt.__autoAllocateDepthBuffer=Ht===void 0,Vt.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Vt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,St){let Ht=ue.get(F);Ht.__webglFramebuffer=St,Ht.__useDefaultFramebuffer=St===void 0},this.setRenderTarget=function(F,St=0,Ht=0){P=F,E=St,T=Ht;let Vt=!0,Et=null,ge=!1,_e=!1;if(F){let Ue=ue.get(F);if(Ue.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer(U.FRAMEBUFFER,null),Vt=!1;else if(Ue.__webglFramebuffer===void 0)z.setupRenderTarget(F);else if(Ue.__hasExternalTextures)z.rebindTextures(F,ue.get(F.texture).__webglTexture,ue.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let ke=F.depthTexture;if(Ue.__boundDepthTexture!==ke){if(ke!==null&&ue.has(ke)&&(F.width!==ke.image.width||F.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(F)}}let We=F.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(_e=!0);let qe=ue.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(qe[St])?Et=qe[St][Ht]:Et=qe[St],ge=!0):F.samples>0&&z.useMultisampledRTT(F)===!1?Et=ue.get(F).__webglMultisampledFramebuffer:Array.isArray(qe)?Et=qe[Ht]:Et=qe,R.copy(F.viewport),$.copy(F.scissor),L=F.scissorTest}else R.copy(ot).multiplyScalar(A).floor(),$.copy(Rt).multiplyScalar(A).floor(),L=Bt;if(Jt.bindFramebuffer(U.FRAMEBUFFER,Et)&&Vt&&Jt.drawBuffers(F,Et),Jt.viewport(R),Jt.scissor($),Jt.setScissorTest(L),ge){let Ue=ue.get(F.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ue.__webglTexture,Ht)}else if(_e){let Ue=ue.get(F.texture),We=St||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.__webglTexture,Ht||0,We)}S=-1},this.readRenderTargetPixels=function(F,St,Ht,Vt,Et,ge,_e){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ue.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&_e!==void 0&&(Be=Be[_e]),Be){Jt.bindFramebuffer(U.FRAMEBUFFER,Be);try{let Ue=F.texture,We=Ue.format,qe=Ue.type;if(!jt.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}St>=0&&St<=F.width-Vt&&Ht>=0&&Ht<=F.height-Et&&U.readPixels(St,Ht,Vt,Et,Fe.convert(We),Fe.convert(qe),ge)}finally{let Ue=P!==null?ue.get(P).__webglFramebuffer:null;Jt.bindFramebuffer(U.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(F,St,Ht,Vt,Et,ge,_e){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ue.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&_e!==void 0&&(Be=Be[_e]),Be){let Ue=F.texture,We=Ue.format,qe=Ue.type;if(!jt.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(St>=0&&St<=F.width-Vt&&Ht>=0&&Ht<=F.height-Et){Jt.bindFramebuffer(U.FRAMEBUFFER,Be);let ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),U.readPixels(St,Ht,Vt,Et,Fe.convert(We),Fe.convert(qe),0);let en=P!==null?ue.get(P).__webglFramebuffer:null;Jt.bindFramebuffer(U.FRAMEBUFFER,en);let rn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Up(U,rn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.deleteBuffer(ke),U.deleteSync(rn),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,St=null,Ht=0){F.isTexture!==!0&&(zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),St=arguments[0]||null,F=arguments[1]);let Vt=Math.pow(2,-Ht),Et=Math.floor(F.image.width*Vt),ge=Math.floor(F.image.height*Vt),_e=St!==null?St.x:0,Be=St!==null?St.y:0;z.setTexture2D(F,0),U.copyTexSubImage2D(U.TEXTURE_2D,Ht,0,0,_e,Be,Et,ge),Jt.unbindTexture()},this.copyTextureToTexture=function(F,St,Ht=null,Vt=null,Et=0){F.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture function signature has changed."),Vt=arguments[0]||null,F=arguments[1],St=arguments[2],Et=arguments[3]||0,Ht=null);let ge,_e,Be,Ue,We,qe,ke,en,rn,vn=F.isCompressedTexture?F.mipmaps[Et]:F.image;Ht!==null?(ge=Ht.max.x-Ht.min.x,_e=Ht.max.y-Ht.min.y,Be=Ht.isBox3?Ht.max.z-Ht.min.z:1,Ue=Ht.min.x,We=Ht.min.y,qe=Ht.isBox3?Ht.min.z:0):(ge=vn.width,_e=vn.height,Be=vn.depth||1,Ue=0,We=0,qe=0),Vt!==null?(ke=Vt.x,en=Vt.y,rn=Vt.z):(ke=0,en=0,rn=0);let Kn=Fe.convert(St.format),on=Fe.convert(St.type),He;St.isData3DTexture?(z.setTexture3D(St,0),He=U.TEXTURE_3D):St.isDataArrayTexture||St.isCompressedArrayTexture?(z.setTexture2DArray(St,0),He=U.TEXTURE_2D_ARRAY):(z.setTexture2D(St,0),He=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,St.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,St.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,St.unpackAlignment);let xi=U.getParameter(U.UNPACK_ROW_LENGTH),an=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kn=U.getParameter(U.UNPACK_SKIP_PIXELS),ni=U.getParameter(U.UNPACK_SKIP_ROWS),jn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,vn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ue),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);let Rs=F.isDataArrayTexture||F.isData3DTexture,_n=St.isDataArrayTexture||St.isData3DTexture;if(F.isRenderTargetTexture||F.isDepthTexture){let Si=ue.get(F),Cs=ue.get(St),li=ue.get(Si.__renderTarget),Qi=ue.get(Cs.__renderTarget);Jt.bindFramebuffer(U.READ_FRAMEBUFFER,li.__webglFramebuffer),Jt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let Wn=0;Wn<Be;Wn++)Rs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(F).__webglTexture,Et,qe+Wn),F.isDepthTexture?(_n&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(St).__webglTexture,Et,rn+Wn),U.blitFramebuffer(Ue,We,ge,_e,ke,en,ge,_e,U.DEPTH_BUFFER_BIT,U.NEAREST)):_n?U.copyTexSubImage3D(He,Et,ke,en,rn+Wn,Ue,We,ge,_e):U.copyTexSubImage2D(He,Et,ke,en,rn+Wn,Ue,We,ge,_e);Jt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Jt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _n?F.isDataTexture||F.isData3DTexture?U.texSubImage3D(He,Et,ke,en,rn,ge,_e,Be,Kn,on,vn.data):St.isCompressedArrayTexture?U.compressedTexSubImage3D(He,Et,ke,en,rn,ge,_e,Be,Kn,vn.data):U.texSubImage3D(He,Et,ke,en,rn,ge,_e,Be,Kn,on,vn):F.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Et,ke,en,ge,_e,Kn,on,vn.data):F.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Et,ke,en,vn.width,vn.height,Kn,vn.data):U.texSubImage2D(U.TEXTURE_2D,Et,ke,en,ge,_e,Kn,on,vn);U.pixelStorei(U.UNPACK_ROW_LENGTH,xi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,an),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ni),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jn),Et===0&&St.generateMipmaps&&U.generateMipmap(He),Jt.unbindTexture()},this.copyTextureToTexture3D=function(F,St,Ht=null,Vt=null,Et=0){return F.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Ht=arguments[0]||null,Vt=arguments[1]||null,F=arguments[2],St=arguments[3],Et=arguments[4]||0),zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,St,Ht,Vt,Et)},this.initRenderTarget=function(F){ue.get(F).__webglFramebuffer===void 0&&z.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?z.setTextureCube(F,0):F.isData3DTexture?z.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?z.setTexture2DArray(F,0):z.setTexture2D(F,0),Jt.unbindTexture()},this.resetState=function(){E=0,T=0,P=null,Jt.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _s}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=nn._getDrawingBufferColorSpace(t),e.unpackColorSpace=nn._getUnpackColorSpace()}},ro=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xs=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},cl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new ht,Qo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ta=class extends Ws{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kr,Uo=new ht,zr=new ht,Hr=new ht,Vr=new se,Fo=new se,Bd=new je,za=new ht,Bo=new ht,Ha=new ht,Qf=new se,Ac=new se,td=new se,hl=class extends Rn{constructor(t=new ta){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new Je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cl(e,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new Qo(n,3,0,!1)),kr.setAttribute("uv",new Qo(n,2,3,!1))}this.geometry=kr,this.material=t,this.center=new se(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),Bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Va(za.set(-.5,-.5,0),Hr,o,zr,s,r),Va(Bo.set(.5,-.5,0),Hr,o,zr,s,r),Va(Ha.set(.5,.5,0),Hr,o,zr,s,r),Qf.set(0,0),Ac.set(1,0),td.set(1,1);let a=t.ray.intersectTriangle(za,Bo,Ha,!1,Uo);if(a===null&&(Va(Bo.set(-.5,.5,0),Hr,o,zr,s,r),Ac.set(0,1),a=t.ray.intersectTriangle(za,Ha,Bo,!1,Uo),a===null))return;let l=t.ray.origin.distanceTo(Uo);l<t.near||l>t.far||e.push({distance:l,point:Uo.clone(),uv:Os.getInterpolation(Uo,za,Bo,Ha,Qf,Ac,td,new se),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Va(i,t,e,n,s,r){Vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fo.x=r*Vr.x-s*Vr.y,Fo.y=s*Vr.x+r*Vr.y):Fo.copy(Vr),i.copy(t),i.x+=Fo.x,i.y+=Fo.y,i.applyMatrix4(Bd)}var Ga=new ht,ed=new ht,ul=class extends Rn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ga.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Ga);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ga.setFromMatrixPosition(t.matrixWorld),ed.setFromMatrixPosition(this.matrixWorld);let n=Ga.distanceTo(ed)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Dh=class extends Xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ai,h=Ai,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class extends cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new je,nd=new je,Wa=[],id=new ws,Py=new je,Oo=new Ye,ko=new Ss,ri=class extends Ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Py)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),id.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),ko.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),nd.multiplyMatrices(n,Gr),Oo.matrixWorld=nd,Oo.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let l=Wa[o];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dh(new Float32Array(s*this.count),s,this.count,hu,ns));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var vi=class extends Xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new se:new ht);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new ht,s=[],r=[],o=[],a=new ht,l=new je;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new ht)}r[0]=new ht,o[0]=new ht;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ea=class extends Ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new se){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lh=class extends ea{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xa=new ht,Rc=new xu,Cc=new xu,Pc=new xu,Nh=class extends Ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ht){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),c=Xa);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Rc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,y,g),Cc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,y,g),Pc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Cc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Pc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Rc.calc(l),Cc.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Iy(i,t){let e=1-i;return e*e*t}function Dy(i,t){return 2*(1-i)*i*t}function Ly(i,t){return i*i*t}function Xo(i,t,e,n){return Iy(i,t)+Dy(i,e)+Ly(i,n)}function Ny(i,t){let e=1-i;return e*e*e*t}function Uy(i,t){let e=1-i;return 3*e*e*i*t}function Fy(i,t){return 3*(1-i)*i*i*t}function By(i,t){return i*i*i*t}function qo(i,t,e,n,s){return Ny(i,t)+Uy(i,e)+Fy(i,n)+By(i,s)}var fl=class extends Ui{constructor(t=new se,e=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new se){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uh=class extends Ui{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(t,s.x,r.x,o.x,a.x),qo(t,s.y,r.y,o.y,a.y),qo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Ui{constructor(t=new se,e=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new se){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new se){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fh=class extends Ui{constructor(t=new ht,e=new ht){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Ui{constructor(t=new se,e=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new se){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(t,s.x,r.x,o.x),Xo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bh=class extends Ui{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(t,s.x,r.x,o.x),Xo(t,s.y,r.y,o.y),Xo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new se){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(sd(a,l.x,c.x,h.x,d.x),sd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new se().fromArray(s))}return this}},Oh=Object.freeze({__proto__:null,ArcCurve:Lh,CatmullRomCurve3:Nh,CubicBezierCurve:fl,CubicBezierCurve3:Uh,EllipseCurve:ea,LineCurve:dl,LineCurve3:Fh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:Bh,SplineCurve:ml}),kh=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oh[s.type]().fromJSON(s))}return this}},gl=class extends kh{constructor(t){super(),this.type="Path",this.currentPoint=new se,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new dl(this.currentPoint.clone(),new se(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pl(this.currentPoint.clone(),new se(t,e),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fl(this.currentPoint.clone(),new se(t,e),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ml(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ea(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var qs=class i extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ht,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fn=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,y=[],g=n/2,p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function b(){let v=new ht,I=new ht,E=0,T=(e-t)/n;for(let P=0;P<=r;P++){let S=[],_=P/r,R=_*(e-t)+t;for(let $=0;$<=s;$++){let L=$/s,q=L*l+a,W=Math.sin(q),N=Math.cos(q);I.x=R*W,I.y=-_*n+g,I.z=R*N,d.push(I.x,I.y,I.z),v.set(W,T,N).normalize(),u.push(v.x,v.y,v.z),f.push(L,1-_),S.push(m++)}y.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let _=y[S][P],R=y[S+1][P],$=y[S+1][P+1],L=y[S][P+1];(t>0||S!==0)&&(h.push(_,R,L),E+=3),(e>0||S!==r-1)&&(h.push(R,$,L),E+=3)}c.addGroup(p,E,0),p+=E}function M(v){let I=m,E=new se,T=new ht,P=0,S=v===!0?t:e,_=v===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),m++;let R=m;for(let $=0;$<=s;$++){let q=$/s*l+a,W=Math.cos(q),N=Math.sin(q);T.x=S*N,T.y=g*_,T.z=S*W,d.push(T.x,T.y,T.z),u.push(0,_,0),E.x=W*.5+.5,E.y=N*.5*_+.5,f.push(E.x,E.y),m++}for(let $=0;$<s;$++){let L=I+$,q=R+$;v===!0?h.push(q,q+1,L):h.push(q+1,q,L),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xl=class i extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new ht,v=new ht,I=new ht;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],v),f(e[E+2],I),l(M,v,I,b)}function l(b,M,v,I){let E=I+1,T=[];for(let P=0;P<=E;P++){T[P]=[];let S=b.clone().lerp(v,P/E),_=M.clone().lerp(v,P/E),R=E-P;for(let $=0;$<=R;$++)$===0&&P===E?T[P][$]=S:T[P][$]=S.clone().lerp(_,$/R)}for(let P=0;P<E;P++)for(let S=0;S<2*(E-P)-1;S++){let _=Math.floor(S/2);S%2===0?(u(T[P][_+1]),u(T[P+1][_]),u(T[P][_])):(u(T[P][_+1]),u(T[P+1][_+1]),u(T[P+1][_]))}}function c(b){let M=new ht;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let b=new ht;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let v=g(b)/2/Math.PI+.5,I=p(b)/Math.PI+.5;o.push(v,1-I)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){let M=o[b+0],v=o[b+2],I=o[b+4],E=Math.max(M,v,I),T=Math.min(M,v,I);E>.9&&T<.1&&(M<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,M){let v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){let b=new ht,M=new ht,v=new ht,I=new ht,E=new se,T=new se,P=new se;for(let S=0,_=0;S<r.length;S+=9,_+=6){b.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(o[_+0],o[_+1]),T.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),I.copy(b).add(M).add(v).divideScalar(3);let R=g(I);y(E,_+0,b,R),y(T,_+2,M,R),y(P,_+4,v,R)}}function y(b,M,v,I){I<0&&b.x===1&&(o[M]=b.x-1),v.x===0&&v.z===0&&(o[M]=I/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},oo=class i extends xl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fi=class extends gl{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gl().fromJSON(s))}return this}},Oy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Od(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=Gy(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)d=i[m],u=i[m+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return na(r,o,e,a,l,f,0),o}};function Od(i,t,e,n,s){let r,o;if(s===tv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=rd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=rd(r,i[r],i[r+1],o);return o&&Rl(o,o.next)&&(sa(o),o=o.next),o}function hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rl(e,e.next)||Dn(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function na(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$y(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?zy(i,n,s,r):ky(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),sa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hy(hr(i),t,e),na(i,t,e,n,s,r,2)):o===2&&Vy(i,t,e,n,s,r):na(hr(i),t,e,n,s,r,1);break}}}function ky(i){let t=i.prev,e=i,n=i.next;if(Dn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Xr(s,a,r,l,o,c,m.x,m.y)&&Dn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function zy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,y=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,p=zh(f,m,t,e,n),b=zh(y,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Xr(a,h,l,d,c,u,M.x,M.y)&&Dn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Xr(a,h,l,d,c,u,v.x,v.y)&&Dn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Xr(a,h,l,d,c,u,M.x,M.y)&&Dn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Xr(a,h,l,d,c,u,v.x,v.y)&&Dn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Rl(s,r)&&kd(s,n,n.next,r)&&ia(s,r)&&ia(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),sa(n),sa(n.next),n=i=r),n=n.next}while(n!==i);return hr(n)}function Vy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ky(o,a)){let l=zd(o,a);o=hr(o,o.next),l=hr(l,l.next),na(o,t,e,n,s,r,0),na(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gy(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Od(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Jy(c));for(s.sort(Wy),r=0;r<s.length;r++)e=Xy(s[r],e);return e}function Wy(i,t){return i.x-t.x}function Xy(i,t){let e=qy(i,t);if(!e)return t;let n=zd(e,i);return hr(n,n.next),hr(e,e.next)}function qy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),ia(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Yy(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Yy(i,t){return Dn(i.prev,i,t.prev)<0&&Dn(t.next,i,i.next)<0}function $y(i,t,e,n){let s=i;do s.z===0&&(s.z=zh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zy(s)}function Zy(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function zh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ky(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jy(i,t)&&(ia(i,t)&&ia(t,i)&&Qy(i,t)&&(Dn(i.prev,i,t.prev)||Dn(i,t.prev,t))||Rl(i,t)&&Dn(i.prev,i,i.next)>0&&Dn(t.prev,t,t.next)>0)}function Dn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rl(i,t){return i.x===t.x&&i.y===t.y}function kd(i,t,e,n){let s=Ya(Dn(i,t,e)),r=Ya(Dn(i,t,n)),o=Ya(Dn(e,n,i)),a=Ya(Dn(e,n,t));return!!(s!==r&&o!==a||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||o===0&&qa(e,i,n)||a===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function jy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ia(i,t){return Dn(i.prev,i,i.next)<0?Dn(i,t,i.next)>=0&&Dn(i,i.prev,t)>=0:Dn(i,t,i.prev)<0||Dn(i,i.next,t)<0}function Qy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zd(i,t){let e=new Hh(i.i,i.x,i.y),n=new Hh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rd(i,t,e,n){let s=new Hh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];od(t),ad(n,t);let o=t.length;e.forEach(od);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ad(n,e[l]);let a=Oy.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function od(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yl=class i extends Je{constructor(t=new Fi([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ev,M,v=!1,I,E,T,P;p&&(M=p.getSpacedPoints(h),v=!0,u=!1,I=p.computeFrenetFrames(h,!1),E=new ht,T=new ht,P=new ht),u||(g=0,f=0,m=0,y=0);let S=a.extractPoints(c),_=S.shape,R=S.holes;if(!ks.isClockWise(_)){_=_.reverse();for(let D=0,ct=R.length;D<ct;D++){let U=R[D];ks.isClockWise(U)&&(R[D]=U.reverse())}}let L=ks.triangulateShape(_,R),q=_;for(let D=0,ct=R.length;D<ct;D++){let U=R[D];_=_.concat(U)}function W(D,ct,U){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(ct,U)}let N=_.length,tt=L.length;function A(D,ct,U){let kt,Mt,jt,Jt=D.x-ct.x,ve=D.y-ct.y,ue=U.x-D.x,z=U.y-D.y,w=Jt*Jt+ve*ve,dt=Jt*z-ve*ue;if(Math.abs(dt)>Number.EPSILON){let wt=Math.sqrt(w),At=Math.sqrt(ue*ue+z*z),bt=ct.x-ve/wt,ne=ct.y+Jt/wt,pt=U.x-z/At,_t=U.y+ue/At,Yt=((pt-bt)*z-(_t-ne)*ue)/(Jt*z-ve*ue);kt=bt+Jt*Yt-D.x,Mt=ne+ve*Yt-D.y;let xt=kt*kt+Mt*Mt;if(xt<=2)return new se(kt,Mt);jt=Math.sqrt(xt/2)}else{let wt=!1;Jt>Number.EPSILON?ue>Number.EPSILON&&(wt=!0):Jt<-Number.EPSILON?ue<-Number.EPSILON&&(wt=!0):Math.sign(ve)===Math.sign(z)&&(wt=!0),wt?(kt=-ve,Mt=Jt,jt=Math.sqrt(w)):(kt=Jt,Mt=ve,jt=Math.sqrt(w/2))}return new se(kt/jt,Mt/jt)}let Z=[];for(let D=0,ct=q.length,U=ct-1,kt=D+1;D<ct;D++,U++,kt++)U===ct&&(U=0),kt===ct&&(kt=0),Z[D]=A(q[D],q[U],q[kt]);let rt=[],ot,Rt=Z.concat();for(let D=0,ct=R.length;D<ct;D++){let U=R[D];ot=[];for(let kt=0,Mt=U.length,jt=Mt-1,Jt=kt+1;kt<Mt;kt++,jt++,Jt++)jt===Mt&&(jt=0),Jt===Mt&&(Jt=0),ot[kt]=A(U[kt],U[jt],U[Jt]);rt.push(ot),Rt=Rt.concat(ot)}for(let D=0;D<g;D++){let ct=D/g,U=f*Math.cos(ct*Math.PI/2),kt=m*Math.sin(ct*Math.PI/2)+y;for(let Mt=0,jt=q.length;Mt<jt;Mt++){let Jt=W(q[Mt],Z[Mt],kt);V(Jt.x,Jt.y,-U)}for(let Mt=0,jt=R.length;Mt<jt;Mt++){let Jt=R[Mt];ot=rt[Mt];for(let ve=0,ue=Jt.length;ve<ue;ve++){let z=W(Jt[ve],ot[ve],kt);V(z.x,z.y,-U)}}}let Bt=m+y;for(let D=0;D<N;D++){let ct=u?W(_[D],Rt[D],Bt):_[D];v?(T.copy(I.normals[0]).multiplyScalar(ct.x),E.copy(I.binormals[0]).multiplyScalar(ct.y),P.copy(M[0]).add(T).add(E),V(P.x,P.y,P.z)):V(ct.x,ct.y,0)}for(let D=1;D<=h;D++)for(let ct=0;ct<N;ct++){let U=u?W(_[ct],Rt[ct],Bt):_[ct];v?(T.copy(I.normals[D]).multiplyScalar(U.x),E.copy(I.binormals[D]).multiplyScalar(U.y),P.copy(M[D]).add(T).add(E),V(P.x,P.y,P.z)):V(U.x,U.y,d/h*D)}for(let D=g-1;D>=0;D--){let ct=D/g,U=f*Math.cos(ct*Math.PI/2),kt=m*Math.sin(ct*Math.PI/2)+y;for(let Mt=0,jt=q.length;Mt<jt;Mt++){let Jt=W(q[Mt],Z[Mt],kt);V(Jt.x,Jt.y,d+U)}for(let Mt=0,jt=R.length;Mt<jt;Mt++){let Jt=R[Mt];ot=rt[Mt];for(let ve=0,ue=Jt.length;ve<ue;ve++){let z=W(Jt[ve],ot[ve],kt);v?V(z.x,z.y+M[h-1].y,M[h-1].x+U):V(z.x,z.y,d+U)}}}ut(),Y();function ut(){let D=s.length/3;if(u){let ct=0,U=N*ct;for(let kt=0;kt<tt;kt++){let Mt=L[kt];at(Mt[2]+U,Mt[1]+U,Mt[0]+U)}ct=h+g*2,U=N*ct;for(let kt=0;kt<tt;kt++){let Mt=L[kt];at(Mt[0]+U,Mt[1]+U,Mt[2]+U)}}else{for(let ct=0;ct<tt;ct++){let U=L[ct];at(U[2],U[1],U[0])}for(let ct=0;ct<tt;ct++){let U=L[ct];at(U[0]+N*h,U[1]+N*h,U[2]+N*h)}}n.addGroup(D,s.length/3-D,0)}function Y(){let D=s.length/3,ct=0;ft(q,ct),ct+=q.length;for(let U=0,kt=R.length;U<kt;U++){let Mt=R[U];ft(Mt,ct),ct+=Mt.length}n.addGroup(D,s.length/3-D,1)}function ft(D,ct){let U=D.length;for(;--U>=0;){let kt=U,Mt=U-1;Mt<0&&(Mt=D.length-1);for(let jt=0,Jt=h+g*2;jt<Jt;jt++){let ve=N*jt,ue=N*(jt+1),z=ct+kt+ve,w=ct+Mt+ve,dt=ct+Mt+ue,wt=ct+kt+ue;Pt(z,w,dt,wt)}}}function V(D,ct,U){l.push(D),l.push(ct),l.push(U)}function at(D,ct,U){lt(D),lt(ct),lt(U);let kt=s.length/3,Mt=b.generateTopUV(n,s,kt-3,kt-2,kt-1);Ct(Mt[0]),Ct(Mt[1]),Ct(Mt[2])}function Pt(D,ct,U,kt){lt(D),lt(ct),lt(kt),lt(ct),lt(U),lt(kt);let Mt=s.length/3,jt=b.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);Ct(jt[0]),Ct(jt[1]),Ct(jt[3]),Ct(jt[1]),Ct(jt[2]),Ct(jt[3])}function lt(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function Ct(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oh[s.type]().fromJSON(s)),new i(n,t.options)}},ev={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new se(r,o),new se(a,l),new se(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-d),new se(u,1-m),new se(y,1-p)]:[new se(a,1-l),new se(h,1-d),new se(f,1-m),new se(g,1-p)]}};function nv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ur=class i extends xl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var fr=class i extends Je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new ht,m=new se;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let p=0;p<n;p++){let b=p+g,M=b,v=b+n+1,I=b+n+2,E=b+1;a.push(M,v,E),a.push(v,I,E)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ts=class i extends Je{constructor(t=new Fi([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;ks.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];ks.isClockWise(b)===!0&&(m[g]=b.reverse())}let y=ks.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];f=f.concat(b)}for(let g=0,p=f.length;g<p;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=y.length;g<p;g++){let b=y[g],M=b[0]+d,v=b[1]+d,I=b[2]+d;n.push(M,v,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return iv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function iv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var dr=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new ht,u=new ht,f=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let b=[],M=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let E=I/e;d.x=-t*Math.cos(s+E*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+E*r)*Math.sin(o+M*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(E+v,1-M),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let M=h[p][b+1],v=h[p][b],I=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&f.push(M,v,E),(p!==n-1||l<Math.PI)&&f.push(v,I,E)}this.setIndex(f),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vl=class extends bn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},hn=class extends Ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Td,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ao=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vh=class extends ao{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sf:r=t,a=2*e-n;break;case rf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sf:o=t,l=2*n-e;break;case rf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,p=-u*g+2*u*y-u*m,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,M=(-1-f)*g+(1.5+f)*y+.5*m,v=f*g-f*y;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+b*o[c+I]+M*o[l+I]+v*o[d+I];return r}},Gh=class extends ao{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Wh=class extends ao{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$a(e,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$a(t.times,Array),values:$a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tl:e=this.InterpolantFactoryMethodDiscrete;break;case mh:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return mh;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let y=e[d+m];if(y!==e[u+m]||y!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=mh;var pr=class extends $i{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=tl;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends $i{};Xh.prototype.ValueTypeName="color";var qh=class extends $i{};qh.prototype.ValueTypeName="number";var Yh=class extends ao{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)rs.slerpFlat(r,0,o,c-a,o,c,l);return r}},_l=class extends $i{InterpolantFactoryMethodLinear(t){return new Yh(this.times,this.values,this.getValueSize(),t)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends $i{constructor(t,e,n){super(t,e,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=tl;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var $h=class extends $i{};$h.prototype.ValueTypeName="vector";var ld={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Zh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},rv=new Zh,ra=class{constructor(t){this.manager=t!==void 0?t:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jh=class extends ra{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ld.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Jo("img");function l(){h(),ld.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ml=class extends ra{constructor(t){super(t)}load(t,e,n,s){let r=new Xn,o=new Jh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},bl=class extends Rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},lo=class extends bl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ic=new je,cd=new ht,hd=new ht,Kh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new An(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(cd),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jh=class extends Kh{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new jh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ud(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ud();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ud(){return performance.now()}var yu="\\[\\]\\.:\\/",ov=new RegExp("["+yu+"]","g"),vu="[^"+yu+"]",av="[^"+yu.replace("\\.","")+"]",lv=/((?:WC+[\/:])*)/.source.replace("WC",vu),cv=/(WCOD+)?/.source.replace("WCOD",av),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),fv=new RegExp("^"+lv+cv+hv+uv+"$"),dv=["material","materials","bones","map"],Qh=class{constructor(t,e,n){let s=n||En.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},En=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(t){let e=fv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};En.Composite=Qh;En.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};En.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};En.prototype.GetterByBindingType=[En.prototype._getValue_direct,En.prototype._getValue_array,En.prototype._getValue_arrayElement,En.prototype._getValue_toArray];En.prototype.SetterByBindingTypeAndVersioning=[[En.prototype._setValue_direct,En.prototype._setValue_direct_setNeedsUpdate,En.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[En.prototype._setValue_array,En.prototype._setValue_array_setNeedsUpdate,En.prototype._setValue_array_setMatrixWorldNeedsUpdate],[En.prototype._setValue_arrayElement,En.prototype._setValue_arrayElement_setNeedsUpdate,En.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[En.prototype._setValue_fromArray,En.prototype._setValue_fromArray_setNeedsUpdate,En.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var fd=new je,Sl=class{constructor(t,e,n=0,s=1/0){this.ray=new sl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(dd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(dd),n}};function dd(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)tu(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Cl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},pv=new as(-1,1,1,-1,0,1),_u=class extends Je{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}},mv=new _u,$s=class{constructor(t){this._mesh=new Ye(mv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var mo=class extends Ri{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof bn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ys.clone(t.uniforms),this.material=new bn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $s(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var oa=class extends Ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Pl=class extends Ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Il=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new se);this._width=n.width,this._height=n.height,e=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mo(Cl),this.copyPass.material.blending=is,this.clock=new wl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}oa!==void 0&&(o instanceof oa?n=!0:o instanceof Pl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends Ri{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ie}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Hd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var go=class i extends Ri{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new se(t.x,t.y):new se(256,256),this.clearColor=new Ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Ln(r,o,{type:oi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ln(r,o,{type:oi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Hd;this.highPassUniforms=Ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ht(1,1,1),new ht(1,1,1),new ht(1,1,1),new ht(1,1,1),new ht(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Cl;this.copyUniforms=Ys.clone(h.uniforms),this.blendMaterial=new bn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ie,this.oldClearAlpha=1,this.basic=new Vn,this.fsQuad=new $s(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new bn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new bn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};go.BlurDirectionX=new se(1,0);go.BlurDirectionY=new se(0,1);var Vd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ll=class extends Ri{constructor(){super();let t=Vd;this.uniforms=Ys.clone(t.uniforms),this.material=new vl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},nn.getTransfer(this._outputColorSpace)===pn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===su?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ou&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Jn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Je,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Gd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][u]);let m=Gd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Gd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new cn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let y=h.getComponent(u,m);a.setComponent(u+d,m,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function aa(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,M=a.length;b<M;b++){let v=a[b],I=i.attributes[v];l[v]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let E=i.morphAttributes[v];E&&(c[v]||(c[v]=[]),E.forEach((T,P)=>{let S=new T.array.constructor(T.count*T.itemSize);c[v][P]=new T.constructor(S,T.itemSize,T.normalized)}))}let f=t*.5,m=Math.log10(1/t),y=Math.pow(10,m),g=f*y;for(let b=0;b<r;b++){let M=n?n.getX(b):b,v="";for(let I=0,E=a.length;I<E;I++){let T=a[I],P=i.getAttribute(T),S=P.itemSize;for(let _=0;_<S;_++)v+=`${~~(P[d[_]](M)*y+g)},`}if(v in e)h.push(e[v]);else{for(let I=0,E=a.length;I<E;I++){let T=a[I],P=i.getAttribute(T),S=i.morphAttributes[T],_=P.itemSize,R=l[T],$=c[T];for(let L=0;L<_;L++){let q=d[L],W=u[L];if(R[W](o,P[q](M)),S)for(let N=0,tt=S.length;N<tt;N++)$[N][W](o,S[N][q](M))}}e[v]=o,h.push(o),o++}}let p=i.clone();for(let b in i.attributes){let M=l[b];if(p.setAttribute(b,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),b in c)for(let v=0;v<c[b].length;v++){let I=c[b][v];p.morphAttributes[b][v]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return p.setIndex(h),p}function sn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var xo=(i,t=2)=>Math.round(i*10**t)/10**t;function zn(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l?Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)):0;return Math.hypot(i-e-o*c,t-n-a*c)}function ls(i,t){let e=[...i].sort((v,I)=>v[0]-I[0]||v[1]-I[1]),n=(v,I,E)=>(I[0]-v[0])*(E[1]-v[1])-(I[1]-v[1])*(E[0]-v[0]),s=[],r=[];for(let v of e){for(;s.length>=2&&n(s[s.length-2],s[s.length-1],v)<=0;)s.pop();s.push(v)}for(let v of e.reverse()){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],v)<=0;)r.pop();r.push(v)}let o=s.slice(0,-1).concat(r.slice(0,-1)),a=null;for(let v=0;v<o.length;v++){let I=o[v],E=o[(v+1)%o.length],T=Math.hypot(E[0]-I[0],E[1]-I[1]);if(T<1e-6)continue;let P=(E[0]-I[0])/T,S=(E[1]-I[1])/T,_=1e9,R=-1e9,$=1e9,L=-1e9;for(let[W,N]of o){let tt=W*P+N*S,A=-W*S+N*P;tt<_&&(_=tt),tt>R&&(R=tt),A<$&&($=A),A>L&&(L=A)}let q=(R-_)*(L-$);(!a||q<a.A)&&(a={A:q,ux:P,uy:S,s0:_,s1:R,t0:$,t1:L})}if(!a)return null;let{ux:l,uy:c,s0:h,s1:d,t0:u,t1:f}=a,m=d-h,y=f-u,g=(h+d)/2,p=(u+f)/2,b=g*l-p*c,M=g*c+p*l;return m<y&&([l,c]=[-c,l],[m,y]=[y,m]),m<.5||y<.5?null:{c:[xo(b),xo(M)],u:[xo(l,4),xo(c,4)],a:xo(m/2),b:xo(y/2),fill:t/Math.max(1,m*y)}}var ai=class{constructor(t){this.half=t,this.n=Math.ceil(2*t),this.d=new Uint8Array(this.n*this.n)}at(t,e){let n=Math.floor(t+this.half),s=Math.floor(e+this.half);return n>=0&&s>=0&&n<this.n&&s<this.n?this.d[s*this.n+n]:0}fill(t){let{n:e,half:n,d:s}=this,r=1e9,o=-1e9;for(let a of t)for(let l of a)l[1]<r&&(r=l[1]),l[1]>o&&(o=l[1]);for(let a=Math.max(0,Math.floor(r+n));a<=Math.min(e-1,Math.floor(o+n));a++){let l=a-n+.5,c=[];for(let h of t)for(let d=0;d<h.length;d++){let u=h[d],f=h[(d+1)%h.length];u[1]>l!=f[1]>l&&c.push(u[0]+(l-u[1])/(f[1]-u[1])*(f[0]-u[0]))}c.sort((h,d)=>h-d);for(let h=0;h+1<c.length;h+=2)for(let d=Math.max(0,Math.round(c[h]+n));d<Math.min(e,Math.round(c[h+1]+n));d++)s[a*e+d]=1}}stroke(t,e,n=!1){let{n:s,half:r,d:o}=this,a=n?t.length:t.length-1;for(let l=0;l<a;l++){let c=t[l],h=t[(l+1)%t.length],d=Math.max(1,Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let u=0;u<d;u++){let f=c[0]+(h[0]-c[0])*u/d,m=c[1]+(h[1]-c[1])*u/d,y=c[0]+(h[0]-c[0])*(u+1)/d,g=c[1]+(h[1]-c[1])*(u+1)/d,p=Math.max(0,Math.floor(Math.min(f,y)-e+r)),b=Math.min(s-1,Math.floor(Math.max(f,y)+e+r)),M=Math.max(0,Math.floor(Math.min(m,g)-e+r)),v=Math.min(s-1,Math.floor(Math.max(m,g)+e+r));for(let I=M;I<=v;I++)for(let E=p;E<=b;E++)!o[I*s+E]&&zn(E-r+.5,I-r+.5,f,m,y,g)<=e&&(o[I*s+E]=1)}}}};var yo=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Zi=(i,t,e)=>i+(t-i)*e,Xd=i=>[i>>16&255,i>>8&255,i&255],Gn=(i,t=1)=>`rgba(${Xd(i).join(",")},${t})`;function Wd(i){let t=sn(i),e=256,n=new Float32Array(e*e);for(let o=0;o<n.length;o++)n[o]=t();let s=(o,a)=>n[(a&255)<<8|o&255],r=(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,d=a-c,u=h*h*(3-2*h),f=d*d*(3-2*d);return Zi(Zi(s(l,c),s(l+1,c),u),Zi(s(l,c+1),s(l+1,c+1),u),f)};return(o,a,l=4)=>{let c=0,h=.5,d=0;for(let u=0;u<l;u++)c+=r(o,a)*h,d+=h,o*=2.03,a*=2.03,h*=.5;return c/d}}var gv={apocalypse:{sun:15786672,sunPower:3.6,sunDir:[-.45,.66,.42],skyLight:11186320,groundLight:3814698,ambient:2.1,fog:9277807,fogDensity:.0012,exposure:1.25,ground:[6051655,8024665,9537636,2762274],woodFloor:3815215,pitch:6772794,play:6112822,trail:5524797,trailEdge:2499357,road:3355442,roadEdge:1776152,main:3815992,mainEdge:1907738,water:4155938,waterRim:10935356,waterGlow:5213978,wall:[9407616,8025964,10130564,7104348,8747626],roof:[3815734,5913900,4473404,3026219,5064248],trunk:2827810,leaf:[5065260,5919282,4144424],accent:[6965802],accentShare:.1,glow:16742954,bloom:.45,detail:{grass:["ash",11],wood:["mud",10],trail:["cracked",7],road:["asphalt",13]}}};function xv(i,t,e,n,s={}){let r=n,o=i.half,a=r/(2*o),l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=A=>(A+o)*a,d=A=>(o-A)*a,u=Wd(11),f=Wd(29),m=sn(5),y=e==="apocalypse";{let Z=c.createImageData(1024,1024),rt=t.ground.map(Xd);for(let Rt=0;Rt<1024;Rt++)for(let Bt=0;Bt<1024;Bt++){let ut=u(Bt/90,Rt/90,5),Y=f(Bt/28,Rt/28,4),ft=f(Bt/260+9,Rt/260+3,3),V=Math.min(1,Math.max(0,(ut-.3)*2.2)),at=V<.5?rt[0].map((D,ct)=>Zi(D,rt[1][ct],V*2)):rt[1].map((D,ct)=>Zi(D,rt[2][ct],(V-.5)*2)),Pt=Math.min(1,Math.max(0,(ft-(y?.5:.58))*6));at=at.map((D,ct)=>Zi(D,rt[3][ct],Pt*(y?.85:.55)));let lt=.86+Y*.28,Ct=(Rt*1024+Bt)*4;Z.data[Ct]=at[0]*lt,Z.data[Ct+1]=at[1]*lt,Z.data[Ct+2]=at[2]*lt,Z.data[Ct+3]=255}let ot=document.createElement("canvas");ot.width=ot.height=1024,ot.getContext("2d").putImageData(Z,0,0),c.imageSmoothingQuality="high",c.drawImage(ot,0,0,r,r)}let g=A=>{c.beginPath();for(let Z of A)for(let rt of Z)rt.forEach(([ot,Rt],Bt)=>Bt?c.lineTo(h(ot),d(Rt)):c.moveTo(h(ot),d(Rt))),c.closePath()},p=(A,Z)=>{let rt=Math.max(2,A),ot=Math.ceil(r/rt),Rt=document.createElement("canvas");Rt.width=Rt.height=ot;let Bt=Rt.getContext("2d");Bt.scale(1/rt,1/rt);let ut=[c.beginPath,c.moveTo,c.lineTo,c.closePath];Z(Bt),c.imageSmoothingEnabled=!0,c.drawImage(Rt,0,0,r,r)},b=(A,Z)=>{A.beginPath();for(let rt of Z)for(let ot of rt)ot.forEach(([Rt,Bt],ut)=>ut?A.lineTo(h(Rt),d(Bt)):A.moveTo(h(Rt),d(Bt))),A.closePath()};{let A=y?[1841686,8024400,2762272,9077864]:[8824906,3103274,11124060,4091440];for(let rt=0;rt<9e4;rt++){let ot=m()*r,Rt=m()*r,Bt=(.25+m()*.5)*a;c.strokeStyle=Gn(A[Math.floor(m()*A.length)],.28+m()*.3),c.lineWidth=.09*a,c.beginPath(),c.moveTo(ot,Rt),c.lineTo(ot+(m()-.5)*Bt,Rt-Bt),c.stroke()}let Z=y?[]:[15919824,15254090,11832024,14711402];for(let rt=0;rt<(y?0:420);rt++){let ot=m()*r,Rt=m()*r,Bt=Z[Math.floor(m()*Z.length)];if(!(u(ot/300,Rt/300,2)<.5))for(let ut=0;ut<26;ut++)c.fillStyle=Gn(Bt,.5+m()*.4),c.beginPath(),c.arc(ot+(m()-.5)*7*a,Rt+(m()-.5)*7*a,(.09+m()*.1)*a,0,7),c.fill()}}p(10,A=>{b(A,i.wood),A.fillStyle=Gn(t.woodFloor,.78),A.fill("evenodd")});for(let A of i.lawns){let Z=A.k==="pitch"?t.pitch:A.k==="play"?t.play:t.ground[2];if(p(4,rt=>{b(rt,[A.p]),rt.fillStyle=Gn(Z,A.k==="lawn"?.45:.95),rt.fill("evenodd")}),A.k==="pitch"){c.save(),g([A.p]),c.clip("evenodd"),c.fillStyle=Gn(y?0:16777215,.05);for(let rt=-r;rt<r*2;rt+=14*a)c.save(),c.translate(rt,0),c.rotate(.5),c.fillRect(0,-r,7*a,r*3),c.restore();c.restore(),c.strokeStyle=Gn(y?9077350:15787720,y?.35:.6),c.lineWidth=.5*a,g([A.p]),c.stroke()}}p(8,A=>{A.fillStyle="rgba(0,0,0,0.55)",A.strokeStyle="rgba(0,0,0,0.5)",A.lineWidth=5*a,b(A,i.walls.map(Z=>[Z.p])),A.fill(),A.stroke()});let M=document.createElement("canvas");M.width=M.height=r;let v=M.getContext("2d");v.lineCap=v.lineJoin=c.lineCap=c.lineJoin="round";let I=(A,Z)=>{A.beginPath(),Z.p.forEach(([rt,ot],Rt)=>Rt?A.lineTo(h(rt),d(ot)):A.moveTo(h(rt),d(ot)))},E=(A,Z,rt=0)=>{for(let ot of Z)A.lineWidth=Math.max(.2,ot.w+rt)*a,I(A,ot),A.stroke()},T=(A,Z)=>{v.globalCompositeOperation="source-over",v.clearRect(0,0,r,r),v.fillStyle=v.strokeStyle="#fff",A(v),v.globalCompositeOperation="source-atop",Z(v),v.globalCompositeOperation="source-over",c.drawImage(M,0,0)},P=(A,Z,rt,ot,Rt,Bt)=>{for(let ut=0;ut<Z;ut++)A.fillStyle=Gn(rt[Math.floor(m()*rt.length)],Bt*(.4+m()*.6)),A.beginPath(),A.ellipse(m()*r,m()*r,ot+m()*(Rt-ot),ot+m()*(Rt-ot),m()*3,0,7),A.fill()},S=A=>i.lines.filter(Z=>Z.k===A),_=S("trail");p(3,A=>{A.lineCap=A.lineJoin="round",A.strokeStyle=Gn(t.trailEdge,.6),E(A,_,1.6)}),T(A=>E(A,_),A=>{A.fillStyle=Gn(t.trail,.95),A.fillRect(0,0,r,r),P(A,9e3,[t.trailEdge,t.ground[2]],.15*a,.5*a,.5)});let R=()=>{let A=.85*a,Z=Math.max(8,Math.round(60/.85)),rt=Math.round(Z*A),ot=document.createElement("canvas");ot.width=ot.height=rt;let Rt=ot.getContext("2d"),Bt=sn(17);for(let ut=0;ut<Z;ut++)for(let Y=0;Y<Z;Y++){let ft=Bt(),V=(Y+ut%2*.5)*(rt/Z),at=(ut+.5)*(rt/Z);Rt.fillStyle=ft<.5?`rgba(255,244,220,${.05+ft*.16})`:`rgba(30,22,12,${(ft-.5)*.3})`;for(let Pt of[0,-rt])Rt.beginPath(),Rt.ellipse(V+Pt+(Bt()-.5)*2,at+(Bt()-.5)*2,A*.36,A*.3,0,0,7),Rt.fill()}return c.createPattern(ot,"repeat")},$=S("main"),L=[];for(let[A,Z,rt]of[[S("road"),t.road,t.roadEdge],[$,t.main,t.mainEdge]])A.length&&(p(6,ot=>{ot.lineCap=ot.lineJoin="round",ot.strokeStyle=Gn(rt,.75),E(ot,A,4.5)}),c.strokeStyle=Gn(rt,.9),E(c,A,.45),T(ot=>E(ot,A),ot=>{if(ot.fillStyle=Gn(Z),ot.fillRect(0,0,r,r),y){P(ot,26e3,[1710617,4473664,3814699],.2*a,1.6*a,.55),ot.strokeStyle="rgba(8,8,8,0.75)",ot.lineWidth=.16*a;for(let Rt=0;Rt<5200;Rt++){let Bt=m()*r,ut=m()*r,Y=m()*7;ot.beginPath(),ot.moveTo(Bt,ut);for(let ft=0;ft<6;ft++)Y+=(m()-.5)*1.6,Bt+=Math.cos(Y)*a*1.6,ut+=Math.sin(Y)*a*1.6,ot.lineTo(Bt,ut);ot.stroke()}P(ot,5e3,[4868650,5920306],.3*a,1.1*a,.5)}else s.cobbles||(ot.fillStyle=R(),ot.fillRect(0,0,r,r))}));if(y){c.strokeStyle=Gn(10130034,.42),c.lineWidth=.18*a,c.lineCap="butt";for(let A of i.lines)A.k==="trail"||A.w<6||(c.setLineDash([3*a,4.5*a+m()*8*a]),c.lineDashOffset=m()*40,I(c,A),c.stroke());c.setLineDash([]),c.lineCap="round"}let q=[...i.waterLines||[],...L],W=(A,Z=0)=>{i.water.length&&(b(A,i.water),A.fill("evenodd"),Z&&(A.globalCompositeOperation="destination-out",A.lineWidth=2*Z*a,A.stroke(),A.globalCompositeOperation="source-over")),E(A,q,-2*Z)};p(5,A=>{A.lineCap=A.lineJoin="round",A.fillStyle=A.strokeStyle=Gn(y?1842962:2306076,.8),b(A,i.water),A.lineWidth=4*a,A.stroke(),E(A,q,4)}),T(A=>W(A),A=>{A.fillStyle=Gn(t.waterRim),A.fillRect(0,0,r,r)}),T(A=>W(A,.55),A=>{A.fillStyle=Gn(t.water),A.fillRect(0,0,r,r)}),g(i.pools),c.fillStyle=Gn(y?2832924:4165530),c.fill("evenodd");let N=document.createElement("canvas");N.width=N.height=Math.min(r,2048);{let A=N.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,N.width,N.height),A.scale(N.width/r,N.width/r),A.lineCap=A.lineJoin="round",A.fillStyle=A.strokeStyle="#fff",W(A,.2)}let tt=document.createElement("canvas");tt.width=tt.height=1024;{let A=tt.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,1024,1024),A.scale(1024/r,1024/r),A.lineCap=A.lineJoin="round",A.fillStyle="#00f",b(A,i.wood),A.fill("evenodd"),A.strokeStyle="#0f0",E(A,_),A.strokeStyle="#f00",E(A,S("road")),E(A,$),A.fillStyle=A.strokeStyle="#fff",W(A)}M.width=M.height=1;for(let[A,Z,rt,ot]of i.trees){let Rt=rt*(y?.22:.42)*a,Bt=c.createRadialGradient(h(A),d(Z),0,h(A),d(Z),Rt);Bt.addColorStop(0,`rgba(0,0,0,${ot?.42:.3})`),Bt.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=Bt,c.fillRect(h(A)-Rt,d(Z)-Rt,Rt*2,Rt*2)}return{canvas:l,X:h,Y:d,k:a,ctx:c,wetMask:N,kinds:tt,wet:i.water.length+q.length>0}}function yv(i,t={}){let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=256;let o=s.getContext("2d"),a=r.getContext("2d"),l=sn(3);a.fillStyle="#000",a.fillRect(0,0,512,256);{o.fillStyle="#e8e6de",o.fillRect(0,0,512,256),t.stained&&(o.drawImage(t.stained,0,0,256,256),o.drawImage(t.stained,256,0,256,256),o.fillStyle="rgba(232,230,222,0.3)",o.fillRect(0,0,512,256));for(let h=0;h<256;h+=16)o.fillStyle=`rgba(0,0,0,${.06+l()*.08})`,o.fillRect(0,h,512,2);for(let h=0;h<90;h++){let d=l()*512,u=3+l()*22,f=o.createLinearGradient(0,0,0,120+l()*136);f.addColorStop(0,`rgba(${30+l()*50},${22+l()*25},10,${.25+l()*.3})`),f.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=f,o.fillRect(d,0,u,256)}for(let h=0;h<1800;h++)o.fillStyle=`rgba(0,0,0,${l()*.16})`,o.fillRect(l()*512,l()*256,1+l()*9,1+l()*9);let c=o.createLinearGradient(0,166,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(18,16,12,0.75)"),o.fillStyle=c,o.fillRect(0,166,512,90);for(let[h,d]of[[90,!1],[346,!0]]){if(o.fillStyle="#1b1a18",o.fillRect(h-5,96,86,96),o.fillStyle="#050505",o.fillRect(h,101,76,86),d){o.fillStyle="#5a4a36";for(let f=0;f<4;f++)o.save(),o.translate(h+38,112+f*22),o.rotate((l()-.5)*.25),o.fillRect(-46,-7,92,13),o.restore()}else o.strokeStyle="rgba(190,200,200,0.35)",o.lineWidth=2,o.beginPath(),o.moveTo(h,187),o.lineTo(h+22,150),o.lineTo(h+40,176),o.lineTo(h+60,140),o.lineTo(h+76,187),o.stroke();let u=o.createLinearGradient(0,30,0,100);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=u,o.fillRect(h-12,30,100,70)}}return[s,r]}function vv(i,t={}){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=sn(8);{s.fillStyle="#b8b4aa",s.fillRect(0,0,256,256),t.rust&&(s.drawImage(t.rust,0,0,256,256),s.fillStyle="rgba(210,200,185,0.45)",s.fillRect(0,0,256,256));for(let o=0;o<256;o+=32)s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(o,0,3,256),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+3,0,3,256);for(let o=0;o<500;o++)s.fillStyle=`rgba(${90+r()*70},${40+r()*30},${15+r()*15},${r()*.4})`,s.beginPath(),s.ellipse(r()*256,r()*256,2+r()*22,2+r()*12,r()*3,0,7),s.fill();s.globalCompositeOperation="destination-out";for(let o=0;o<7;o++){let a=r()*256,l=r()*256;s.beginPath();for(let c=0;c<7;c+=.5){let h=10+r()*26;s.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h*.8)}s.closePath(),s.fill()}s.globalCompositeOperation="source-over"}return n}function Nl(i,t=!0){let e=new vi(i);return e.colorSpace=Tn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Vs),e}var la=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}tri(t,e,n,s,r,o,a,l,c=l,h=l){let d=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],m=n[0]-t[0],y=n[1]-t[1],g=n[2]-t[2];(u*g-f*y)*s[0]+(f*m-d*g)*s[1]+(d*y-u*m)*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,d=h,u=h,f=h){this.tri(t,e,n,r,o,a,l,h,d,u),this.tri(t,n,s,r,o,l,c,h,u,f)}mesh(t){let e=new Je;e.setAttribute("position",new Ne(this.pos,3)),e.setAttribute("normal",new Ne(this.nor,3)),e.setAttribute("uv",new Ne(this.uv,2)),e.setAttribute("color",new Ne(this.col,3));let n=new Ye(e,t);return n.castShadow=n.receiveShadow=!0,n}},vo=(i,t=1)=>{let e=new Ie(i);return[e.r*t,e.g*t,e.b*t]},_o=(i,t,e)=>[i,e,-t];function qd(i,t,e={}){let n=gv.apocalypse,s=!0,r=new wn,o=sn(21),a=i.half,l=e.art||{},c=xv(i,n,t,e.groundSize||4096,l),h=[],d=3.2,u=3,[f,m]=yv(t,l),y=new hn({map:Nl(f),vertexColors:!0,roughness:.92,side:mn});s||(y.emissiveMap=Nl(m),y.emissive=new Ie(16757338),y.emissiveIntensity=2.6);let g=new hn({map:Nl(vv(t,l)),vertexColors:!0,roughness:s?.8:.72,metalness:s?.25:0,side:mn,alphaTest:s?.5:0}),p=new la,b=new la,M=new la,v=[],I=V=>s&&yo(V*3.7+1)<.32;for(let V of i.walls){let at=V.p,Pt=at.length-1,lt=0;for(let Mt=0;Mt<Pt;Mt++)lt+=at[Mt][0]*at[Mt+1][1]-at[Mt+1][0]*at[Mt][1];let Ct=lt>0?1:-1,D=vo(n.wall[Math.floor(V.t*n.wall.length)%n.wall.length],V.s?.75:1),ct=D.map(Mt=>Mt*(s?.5:.62)),U=I(V.g),kt=Math.floor(yo(V.g+.5)*2)*d;for(let Mt=0;Mt<Pt;Mt++){let[jt,Jt]=at[Mt],[ve,ue]=at[Mt+1],z=Math.hypot(ve-jt,ue-Jt);if(z<.15)continue;let w=(ue-Jt)/z*Ct,dt=-(ve-jt)/z*Ct,wt=[w,0,-dt];for(let ne=1+o()*3;ne<z-.5;ne+=2.2+o()*5)o()<(U?.9:.42)&&v.push([jt+(ve-jt)*ne/z+w*(.9+o()*1.4),Jt+(ue-Jt)*ne/z+dt*(.9+o()*1.4),U]);let At=U?Math.max(1,Math.round(z/1.3)):1,bt=U?V.h*(.3+.7*yo(jt*13.1+Jt*7.3)):V.h;for(let ne=0;ne<At;ne++){let pt=ne/At,_t=(ne+1)/At,Yt=Zi(jt,ve,pt),xt=Zi(Jt,ue,pt),Xt=Zi(jt,ve,_t),oe=Zi(Jt,ue,_t),ae=U?ne===At-1?V.h*(.3+.7*yo(ve*13.1+ue*7.3)):V.h*(.25+.75*o()):V.h,le=(kt+z*pt)/d,me=(kt+z*_t)/d,Fe=Ge=>D.map((mt,fe)=>Zi(ct[fe],mt,Math.min(1,Ge/2.2)));p.quad(_o(Yt,xt,0),_o(Xt,oe,0),_o(Xt,oe,ae),_o(Yt,xt,bt),wt,[le,0],[me,0],[me,ae/u],[le,bt/u],ct,ct,Fe(ae),Fe(bt)),bt=ae}kt+=z}}for(let V of i.roofs){if(I(V.g))continue;let[at,Pt]=V.c,[lt,Ct]=V.u,D=-Ct,ct=lt,U=.45,kt=(bt,ne,pt)=>_o(at+lt*bt+D*ne,Pt+Ct*bt+ct*ne,pt),Mt=s?.82:1,jt=V.h+V.r*Mt,Jt=V.a+(V.row?.1:U),ve=V.b+U,ue=V.h-.22,z=vo(n.roof[Math.floor(V.t*n.roof.length)%n.roof.length]),w=z.map(bt=>bt*.8),dt=Math.hypot(ve,jt-ue),wt=!s&&l.tiles?4.6:2.4;for(let bt of[1,-1]){let ne=Math.hypot(jt-ue,ve),pt=[D*bt*(jt-ue)/ne,ve/ne,-ct*bt*(jt-ue)/ne];b.quad(kt(-Jt,bt*ve,ue),kt(Jt,bt*ve,ue),kt(Jt,0,jt),kt(-Jt,0,jt),pt,[0,0],[2*Jt/wt,0],[2*Jt/wt,dt/wt],[0,dt/wt],w,w,z,z)}let At=vo(n.wall[Math.floor(V.t*7.3*n.wall.length)%n.wall.length],.9);for(let bt of[1,-1]){let ne=[lt*bt,0,-Ct*bt];p.tri(kt(bt*V.a,-V.b,V.h),kt(bt*V.a,V.b,V.h),kt(bt*V.a,0,V.h+V.r*Mt),ne,[.5-V.b/d+.5,.02],[.5+V.b/d+.5,.02],[1,.02+V.r*Mt/u],At)}if(!s&&V.a>3&&yo(V.g*9.1)<.7){let bt=(yo(V.g*2.3)-.5)*V.a*1.2,ne=V.b*.35,pt=V.h+V.r*.4,_t=jt+.9,Yt=.42,xt=vo(8222316),Xt=vo(5920078),oe=[[-Yt,-Yt],[Yt,-Yt],[Yt,Yt],[-Yt,Yt]];for(let ae=0;ae<4;ae++){let[le,me]=oe[ae],[Fe,Ge]=oe[(ae+1)%4],mt=(le+Fe)/2,fe=(me+Ge)/2,Ot=Math.hypot(mt,fe),te=[(lt*mt+D*fe)/Ot,0,-(Ct*mt+ct*fe)/Ot];b.quad(kt(bt+le,ne+me,pt),kt(bt+Fe,ne+Ge,pt),kt(bt+Fe,ne+Ge,_t),kt(bt+le,ne+me,_t),te,[.5,.5],[.5,.5],[.5,.5],[.5,.5],xt,xt,Xt,Xt)}}}for(let V of i.flats){let at=new Fi(V.p.map(([ct,U])=>new se(ct,U))),Pt=new Ts(at),lt=Pt.getAttribute("position"),Ct=Pt.getIndex(),D=vo(s?3486510:7038556);for(let ct=0;ct<Ct.count;ct+=3){let U=[0,1,2].map(kt=>{let Mt=Ct.getX(ct+kt);return _o(lt.getX(Mt),lt.getY(Mt),V.h-(s?.4:.15))});M.tri(U[0],U[1],U[2],[0,1,0],[.5,.5],[.5,.5],[.5,.5],D)}}r.add(p.mesh(y),b.mesh(g)),r.add(M.mesh(new hn({vertexColors:!0,roughness:1,side:mn})));let E=(V,at,Pt=e.treeDetail===1?1:2)=>{let lt=sn(V),Ct=[];for(let kt=0;kt<at;kt++){let Mt=new ur(1,Pt),jt=Mt.getAttribute("position");for(let z=0;z<jt.count;z++){let w=jt.getX(z),dt=jt.getY(z),wt=jt.getZ(z),At=1+.16*Math.sin(w*5.1+V+kt)*Math.sin(dt*4.3+kt*2)+.1*Math.sin(wt*7.3+V*3);jt.setXYZ(z,w*At,dt*At*.85,wt*At)}let Jt=kt===0?.5:.28+lt()*.16,ve=lt()*6.3,ue=kt===0?0:.2+lt()*.22;Mt.scale(Jt,Jt,Jt),Mt.translate(Math.cos(ve)*ue,.62+(kt===0?0:(lt()-.35)*.3),Math.sin(ve)*ue),Ct.push(Mt)}let D=aa(Mu(Ct),.001);D.computeVertexNormals();let ct=D.getAttribute("position"),U=new Float32Array(ct.count*3);for(let kt=0;kt<ct.count;kt++){let Mt=.5+Math.min(1,Math.max(0,(ct.getY(kt)-.25)/.7))*.62;U[kt*3]=U[kt*3+1]=U[kt*3+2]=Mt}return D.setAttribute("color",new cn(U,3)),D},T=new Fn(.035,.06,.5,6);T.translate(0,.25,0);let P=V=>{let at=sn(V),Pt=[],lt=new Fn(.018,.06,.8,5);lt.translate(0,.4,0),Pt.push(lt);for(let D=0;D<6;D++){let ct=.2+at()*.26,U=new Fn(.006,.02,ct,4);U.translate(0,ct/2,0),U.rotateZ(.5+at()*.7),U.rotateY(at()*6.3),U.translate(0,.32+at()*.4,0),Pt.push(U)}let Ct=Mu(Pt);return Ct.computeVertexNormals(),Ct},S=new hn({vertexColors:!0,roughness:.95,flatShading:!1}),_=new hn({color:n.trunk,roughness:1}),R=(V,at,Pt,lt={})=>({geo:E(V,at),far:e.treeDetail==="near"?E(V,at,1):null,mat:S,share:Pt,leafy:!0,...lt}),$=s?[{geo:P(1),mat:_,share:.4},{geo:P(2),mat:_,share:.35},R(4,2,.25,{thin:!0})]:[R(1,4,.4),R(2,5,.35),R(3,3,.25)],L=e.chunk||1e6,q=new Map;for(let V of i.trees){if(s&&o()<.42)continue;let at=o(),Pt=0;for(;Pt<$.length-1&&at>$[Pt].share;)at-=$[Pt].share,Pt++;let lt=`${Pt}:${Math.floor(V[0]/L)}:${Math.floor(V[1]/L)}`;q.has(lt)||q.set(lt,{kind:$[Pt],list:[],mid:e.chunk?[(Math.floor(V[0]/L)+.5)*L,(Math.floor(V[1]/L)+.5)*L]:[0,0]}),q.get(lt).list.push(V)}let W=new Rn,N=new Ie;for(let{kind:V,list:at,mid:Pt}of q.values()){let lt=new ri(V.geo,V.mat,at.length),Ct=V.leafy?new ri(T,_,at.length):null;at.forEach(([ct,U,kt],Mt)=>{let jt=s&&!V.leafy?(o()-.5)*.5:(o()-.5)*.08;W.position.set(ct-Pt[0],0,-(U-Pt[1])),W.rotation.set(jt,o()*6.3,jt*.6);let Jt=kt*(V.thin?.6:1);if(W.scale.set(Jt*(.85+o()*.3),Jt,Jt*(.85+o()*.3)),W.updateMatrix(),lt.setMatrixAt(Mt,W.matrix),V.leafy){let ve=o()<n.accentShare,ue=ve?n.accent:n.leaf;N.setHex(ue[Math.floor(o()*ue.length)]).multiplyScalar(.8+o()*.4),lt.setColorAt(Mt,N),Ct.setMatrixAt(Mt,W.matrix)}}),lt.castShadow=lt.receiveShadow=!0;let D=new wn;if(D.position.set(Pt[0],0,-Pt[1]),V.far){let ct=new ri(V.far,V.mat,at.length);ct.instanceMatrix=lt.instanceMatrix,ct.instanceColor=lt.instanceColor,ct.castShadow=ct.receiveShadow=!0;let U=new ul;U.addLevel(lt,0),U.addLevel(ct,e.nearTrees||300),D.add(U)}else D.add(lt);Ct&&(Ct.castShadow=!0,D.add(Ct)),r.add(D)}{let V=s?new oo(.5,0):aa(new ur(.5,1),.001);V.computeVertexNormals();let at=new ri(V,new hn({roughness:1,flatShading:s}),v.length),Pt=s?[4867904,6051660,3749167,6971474]:[2906666,4027444,2377770,5933628,8014442];v.forEach(([lt,Ct,D],ct)=>{let U=s?D?.8+o()*1.8:.4+o()*.7:1.1+o()*1.5;W.position.set(lt,s?U*.12:U*.3,-Ct),W.rotation.set(o()*6,o()*6,o()*6),W.scale.set(U*(.8+o()*.6),U*(s?.5+o()*.5:.75),U*(.8+o()*.6)),W.updateMatrix(),at.setMatrixAt(ct,W.matrix),at.setColorAt(ct,N.setHex(Pt[Math.floor(o()*Pt.length)]).multiplyScalar(.8+o()*.4))}),at.castShadow=at.receiveShadow=!0,r.add(at)}let tt=[];for(let V of i.lines){if(V.k==="trail")continue;let at=o()*20;for(let Pt=0;Pt<V.p.length-1;Pt++){let[lt,Ct]=V.p[Pt],[D,ct]=V.p[Pt+1],U=Math.hypot(D-lt,ct-Ct),kt=(D-lt)/U,Mt=(ct-Ct)/U,jt=30;for(let Jt=at;Jt<U;Jt+=jt){let ve=o()<.5?1:-1;o()<.55&&tt.push([lt+kt*Jt-Mt*ve*V.w*.22,Ct+Mt*Jt+kt*ve*V.w*.22,Math.atan2(Mt,kt)+(o()-.5)*.9])}at=(at-U)%jt,at<0&&(at+=jt)}}let A=([V,at])=>Math.abs(V)<a-4&&Math.abs(at)<a-4;{let V=tt.filter(A),at=new Un(4.6,.85,1.95);at.translate(0,.68,0);let Pt=new Un(2.4,.7,1.75);Pt.translate(-.25,1.42,0);let lt=Mu([at,Pt]);lt.computeVertexNormals();let Ct=new ri(lt,new hn({roughness:.75,metalness:.35}),V.length),D=[9062956,5591628,10117688,3815477,6715500,10239786,11569738];V.forEach(([kt,Mt,jt],Jt)=>{W.position.set(kt,-.12,-Mt),W.rotation.set((o()-.5)*.12,jt,(o()-.5)*.16),W.scale.set(1,1,1),W.updateMatrix(),Ct.setMatrixAt(Jt,W.matrix),Ct.setColorAt(Jt,N.setHex(D[Math.floor(o()*D.length)])),o()<.1&&h.push([kt,Mt,7,.75,!0])}),Ct.castShadow=Ct.receiveShadow=!0,r.add(Ct);let ct=h.filter(kt=>kt[4]),U=new ri(new dr(.55,8,6),new Vn({color:new Ie(n.glow).multiplyScalar(5),toneMapped:!1}),ct.length);ct.forEach(([kt,Mt],jt)=>{W.rotation.set(0,0,0),W.scale.set(1,1.5,1),W.position.set(kt,1.5,-Mt),W.updateMatrix(),U.setMatrixAt(jt,W.matrix)}),r.add(U)}{let V=c.ctx,{X:at,Y:Pt,k:lt}=c;for(let[Ct,D,ct,U,kt]of h){if(kt){let jt=V.createRadialGradient(at(Ct),Pt(D),0,at(Ct),Pt(D),6*lt);jt.addColorStop(0,"rgba(0,0,0,0.8)"),jt.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=jt,V.fillRect(at(Ct)-6*lt,Pt(D)-6*lt,12*lt,12*lt)}V.globalCompositeOperation="lighter";let Mt=V.createRadialGradient(at(Ct),Pt(D),0,at(Ct),Pt(D),ct*lt);Mt.addColorStop(0,Gn(n.glow,U)),Mt.addColorStop(.4,Gn(n.glow,U*.3)),Mt.addColorStop(1,Gn(n.glow,0)),V.fillStyle=Mt,V.fillRect(at(Ct)-ct*lt,Pt(D)-ct*lt,2*ct*lt,2*ct*lt),V.globalCompositeOperation="source-over"}}let Z=Nl(c.canvas,!1),rt=new hn({map:Z,roughness:1});_v(rt,n,l,c.kinds,2*a);let ot=new Ye(new di(2*a,2*a),rt);ot.rotation.x=-Math.PI/2,ot.receiveShadow=!0,r.add(ot);let Rt=new Ye(new di(9e3,9e3),new hn({color:n.ground[1],roughness:1}));if(Rt.rotation.x=-Math.PI/2,Rt.position.y=-.05,Rt.receiveShadow=!0,r.add(Rt),c.wet){let V=new vi(c.wetMask),at=new Ye(new di(2*a,2*a),new hn({color:n.water,roughness:.12,metalness:.1,transparent:!0,opacity:.7,alphaMap:V,depthWrite:!1,emissive:n.waterGlow,emissiveIntensity:s?1.6:0}));at.rotation.x=-Math.PI/2,at.position.y=.06,at.receiveShadow=!0,r.add(at)}let Bt=new co(n.sun,n.sunPower),ut=new ht(...n.sunDir).normalize();Bt.position.copy(ut.multiplyScalar(900)),Bt.castShadow=!0,Bt.shadow.mapSize.set(e.shadowSize||4096,e.shadowSize||4096);let Y=Bt.shadow.camera,ft=e.shadowReach||a*1.05;return Y.left=-ft,Y.right=ft,Y.top=ft,Y.bottom=-ft,Y.near=100,Y.far=2e3,Bt.shadow.bias=-4e-4,Bt.shadow.normalBias=.35,Bt.shadow.radius=s?6:2.5,r.add(Bt,Bt.target,new lo(n.skyLight,n.groundLight,n.ambient)),{root:r,theme:n,fog:new ro(n.fog,n.fogDensity)}}function _v(i,t,e,n,s){let r=Object.entries(t.detail||{}).map(([a,[l,c]])=>[a,e[l],c]);if(r.some(([,a])=>!a))return;let o={dKinds:{value:new vi(n)},dSize:{value:s}};for(let[a,l,c]of r){let h=new Xn(l);h.colorSpace=Tn,h.wrapS=h.wrapT=Vs,h.anisotropy=4,h.needsUpdate=!0;let d=document.createElement("canvas");d.width=d.height=16;let u=d.getContext("2d");u.drawImage(l,0,0,16,16);let f=u.getImageData(0,0,16,16).data,m=g=>Math.pow(g/255,2.2),y=[0,0,0];for(let g=0;g<f.length;g+=4)for(let p=0;p<3;p++)y[p]+=m(f[g+p])/256;o[`d_${a}`]={value:h},o[`m_${a}`]={value:new ht(...y)},o[`s_${a}`]={value:c}}i.userData.detail=o,i.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)}}function ca(i){i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[])){for(let n of Object.values(e))n&&n.isTexture&&n.dispose();e.dispose()}t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}function Mu(i){let t=[],e=[],n=0;for(let r of i){let o=r.getAttribute("position"),a=r.getIndex();for(let l=0;l<o.count;l++)t.push(o.getX(l),o.getY(l),o.getZ(l));if(a)for(let l=0;l<a.count;l++)e.push(n+a.getX(l));else for(let l=0;l<o.count;l++)e.push(n+l);n+=o.count}let s=new Je;return s.setAttribute("position",new Ne(t,3)),s.setIndex(e),s}var Mo=(i,t,e)=>Math.max(t,Math.min(e,i)),Yd=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Mv(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=i/2,s=sn(17),r=(a,l,c,h,d,u)=>{e.save(),e.translate(a,l),e.rotate(d),e.fillStyle=`hsl(${86+s()*30}, ${22+s()*18}%, ${u*.82}%)`,e.beginPath(),e.moveTo(-c/2,0),e.quadraticCurveTo(0,-h,c/2,0),e.quadraticCurveTo(0,h,-c/2,0),e.fill(),e.strokeStyle="rgba(30,40,10,0.35)",e.lineWidth=Math.max(1,h*.12),e.beginPath(),e.moveTo(-c/2,0),e.lineTo(c/2,0),e.stroke(),e.restore()},o=(a,l,c,h,d)=>{let u=a+n/2,f=l+n/2;e.save(),e.beginPath(),e.rect(a+2,l+2,n-4,n-4),e.clip(),e.strokeStyle="#3a2a1c",e.lineWidth=i/300;for(let m=0;m<7;m++){let y=s()*6.28;e.beginPath(),e.moveTo(u,f+n*.25),e.lineTo(u+Math.cos(y)*n*.38,f+Math.sin(y)*n*.38),e.stroke()}for(let m=0;m<c;m++){let y=s()*6.28,g=Math.sqrt(s())*n*.43,p=u+Math.cos(y)*g,b=f+Math.sin(y)*g*.9,M=30+g/(n*.43)*26-(b-f)/n*22+s()*12;r(p,b,h*(.7+s()*.6),d*(.7+s()*.5),y+(s()-.5)*1.4,Mo(M,18,64))}e.restore()};e.clearRect(0,0,i,i),o(0,0,650,i*.034,i*.015),o(n,0,1e3,i*.021,i*.01);{let l=n,c=0+n/2,h=l+n/2;e.save(),e.beginPath(),e.rect(2,l+2,n-4,n-4),e.clip();for(let d=0;d<40;d++){let u=s()*6.28,f=n*(.2+s()*.22),m=c+Math.cos(u)*f,y=h+Math.sin(u)*f*.7;e.strokeStyle="#2a2016",e.lineWidth=i/400,e.beginPath(),e.moveTo(c,h),e.lineTo(m,y),e.stroke();for(let g=0;g<40;g++){let p=s(),b=c+(m-c)*p,M=h+(y-h)*p,v=u+(s()<.5?1:-1)*(.5+s()*.6),I=n*.05*(1-p*.5);e.strokeStyle=`hsl(${120+s()*30}, ${22+s()*15}%, ${16+s()*22}%)`,e.lineWidth=i/500,e.beginPath(),e.moveTo(b,M),e.lineTo(b+Math.cos(v)*I,M+Math.sin(v)*I),e.stroke()}}e.restore()}{let a=n,l=n;e.fillStyle="#6e6458",e.fillRect(a,l,n,n);for(let c=0;c<900;c++){let h=a+s()*n,d=l+s()*n,u=8+s()*60,f=50+s()*80;e.fillStyle=`rgba(${f},${f*.9},${f*.78},${.25+s()*.4})`,e.fillRect(h,d,1+s()*4,u)}for(let c=0;c<160;c++)e.fillStyle=`rgba(20,16,12,${.3+s()*.4})`,e.fillRect(a+s()*n,l+s()*n,1+s()*2,20+s()*90)}return t}var $d={broad:[0,.5],small:[.5,.5],needle:[0,0],bark:[.5,0]},bu={oak:{cell:"broad",cards:120,far:16,bark:[.24,.2,.17],tint:[.29,.33,.14],spread:.62,base:.34,top:.98,lumps:6},beech:{cell:"broad",cards:100,far:14,bark:[.4,.39,.37],tint:[.34,.37,.14],spread:.42,base:.3,top:1,lumps:5},birch:{cell:"small",cards:44,far:10,bark:[.85,.83,.78],tint:[.42,.45,.2],spread:.3,base:.42,top:1,lumps:4},pine:{cell:"needle",cards:54,far:12,bark:[.3,.21,.16],tint:[.15,.2,.14],spread:.3,base:.22,top:1,lumps:0},willow:{cell:"small",cards:100,far:14,bark:[.26,.23,.19],tint:[.37,.41,.21],spread:.6,base:.3,top:.85,lumps:6},dead:{cell:"broad",cards:8,far:4,bark:[.36,.33,.29],tint:[.42,.4,.22],spread:.55,base:.3,top:.95,lumps:5},bush:{cell:"broad",cards:60,far:8,bark:[.3,.26,.22],tint:[.25,.29,.12],spread:1,base:0,top:1,lumps:3}},kM=Object.keys(bu);function Zd(i,t,e,n){let s=bu[i],r=sn(t*7+(e?1:0)*0+3),o=[],a=[],l=[],c=[],h=[],d=[],u=(S,_,R,$,L,q)=>{o.push(...S),a.push(..._),l.push(...R),c.push(...$),h.push(L),d.push(q)},f=(S,_,R,$,L,q,W,N,tt,A,Z,rt,ot,Rt,Bt,ut)=>{u(S,$,W,A,ot,ut),u(_,L,N,Z,Rt,ut),u(R,q,tt,rt,Bt,ut)},[m,y]=$d.bark,g=(S,_,R,$,L,q,W)=>{let N=[_[0]-S[0],_[1]-S[1],_[2]-S[2]],tt=Math.hypot(...N)||1,A=N.map(Y=>Y/tt),Z=Math.abs(A[1])<.9?[0,1,0]:[1,0,0],rt=[A[1]*Z[2]-A[2]*Z[1],A[2]*Z[0]-A[0]*Z[2],A[0]*Z[1]-A[1]*Z[0]],ot=Math.hypot(...rt);for(let Y=0;Y<3;Y++)rt[Y]/=ot;let Rt=[A[1]*rt[2]-A[2]*rt[1],A[2]*rt[0]-A[0]*rt[2],A[0]*rt[1]-A[1]*rt[0]],Bt=(Y,ft,V)=>{let at=V/L*Math.PI*2,Pt=Math.cos(at),lt=Math.sin(at),Ct=[rt[0]*Pt+Rt[0]*lt,rt[1]*Pt+Rt[1]*lt,rt[2]*Pt+Rt[2]*lt];return[[Y[0]+Ct[0]*ft,Y[1]+Ct[1]*ft,Y[2]+Ct[2]*ft],Ct]},ut=s.bark;for(let Y=0;Y<L;Y++){let[ft,V]=Bt(S,R,Y),[at,Pt]=Bt(S,R,Y+1),[lt,Ct]=Bt(_,$,Y+1),[D,ct]=Bt(_,$,Y),U=m+.02+Y/L*.46,kt=m+.02+(Y+1)/L*.46,Mt=ut.map(Jt=>Jt*.55),jt=ut;f(ft,at,lt,V,Pt,Ct,[U,y+.02],[kt,y+.02],[kt,y+.48],Mt,Mt,jt,q,q,W,0),f(ft,lt,D,V,Ct,ct,[U,y+.02],[kt,y+.48],[U,y+.48],Mt,jt,jt,q,W,W,0)}},[p,b]=$d[s.cell],M=[0,(s.base+s.top)/2+.02,0],v=(S,_,R,$=1,L=0)=>{let q=Math.abs(_[1])<.85?[0,1,0]:[1,0,0],W=[_[1]*q[2]-_[2]*q[1],_[2]*q[0]-_[0]*q[2],_[0]*q[1]-_[1]*q[0]],N=Math.hypot(...W);W=W.map(Ct=>Ct/N);let tt=[_[1]*W[2]-_[2]*W[1],_[2]*W[0]-_[0]*W[2],_[0]*W[1]-_[1]*W[0]],A=r()*6.28,Z=Math.cos(A),rt=Math.sin(A),ot=[W[0]*Z+tt[0]*rt,W[1]*Z+tt[1]*rt,W[2]*Z+tt[2]*rt],Rt=[tt[0]*Z-W[0]*rt,tt[1]*Z-W[1]*rt,tt[2]*Z-W[2]*rt];if(L){tt=[0,-1,0],W=[_[2],0,-_[0]];let Ct=Math.hypot(...W)||1;W=W.map(D=>D/Ct),ot.splice(0,3,...W),Rt.splice(0,3,...tt)}let Bt=R/2,ut=R*$/2,Y=(Ct,D)=>[S[0]+ot[0]*Bt*Ct+Rt[0]*ut*D,S[1]+ot[1]*Bt*Ct+Rt[1]*ut*D,S[2]+ot[2]*Bt*Ct+Rt[2]*ut*D],ft=[Y(-1,-1),Y(1,-1),Y(1,1),Y(-1,1)],V=ft.map(Ct=>{let D=[Ct[0]-M[0],(Ct[1]-M[1])*1.3,Ct[2]-M[2]],ct=Math.hypot(...D)||1,U=[D[0]/ct*.75+_[0]*.25,D[1]/ct*.75+_[1]*.25,D[2]/ct*.75+_[2]*.25],kt=Math.hypot(...U);return U.map(Mt=>Mt/kt)}),at=ft.map(Ct=>{let D=Math.hypot(Ct[0]-M[0],(Ct[1]-M[1])*1.2,Ct[2]-M[2])/(s.spread+.05),ct=Mo((Ct[1]-s.base)/(s.top-s.base),0,1),U=Mo(.14+.86*Math.pow(.55*Mo(D,0,1)+.45*ct,1.35),.12,1)*(.62+.38*(_[1]*.5+.5));return[U,U*.98,U*.94]}),Pt=[[p+.01,b+.01],[p+.49,b+.01],[p+.49,b+.49],[p+.01,b+.49]],lt=ft.map(Ct=>Mo(Ct[1],.2,1));f(ft[0],ft[1],ft[2],V[0],V[1],V[2],Pt[0],Pt[1],Pt[2],at[0],at[1],at[2],lt[0],lt[1],lt[2],1),f(ft[0],ft[2],ft[3],V[0],V[2],V[3],Pt[0],Pt[2],Pt[3],at[0],at[2],at[3],lt[0],lt[2],lt[3],1)},I=Math.max(4,Math.round((e?s.far:s.cards)*(n&&!e?.62:1))),E=e?4:6,T=[(r()-.5)*.06,0,(r()-.5)*.06];if(i==="pine"){g([0,0,0],[T[0],1,T[2]],.016,.003,E,0,.6);for(let S=0;S<I;S++){let _=S/I,R=s.base+(s.top-s.base)*(1-Math.pow(1-_,1.2))*.95,$=(1-(R-s.base)/(s.top-s.base))*.27+.03,L=S*2.4+r()*.6,q=$*(.5+r()*.5),W=[Math.cos(L)*q+T[0]*R,R,Math.sin(L)*q+T[2]*R];v(W,[Math.cos(L)*.5,.85,Math.sin(L)*.5],(e?.3:.17)*(.8+$*2),1)}}else if(i==="bush"){let S=3+Math.floor(r()*3),_=[];for(let $=0;$<S;$++){let L=$/S*6.28+r()*.9,q=$===0?.05:.22+r()*.18;_.push([Math.cos(L)*q,.28+r()*.3+($===0?.12:0),Math.sin(L)*q,.2+r()*.16])}if(!e)for(let[$,L,q]of _)g([$*.2,-.02,q*.2],[$*.8,L-.1,q*.8],.018,.008,4,0,.5);let R=n&&!e?Math.round(s.cards*.27):I;for(let $=0;$<R;$++){let L=_[$%S],q=r()*6.28,W=(r()-.15)*1.5,N=L[3]*(.55+.45*Math.sqrt(r())),tt=[Math.cos(q)*Math.cos(W),Math.sin(W),Math.sin(q)*Math.cos(W)];v([L[0]+tt[0]*N,L[1]+tt[1]*N*.85,L[2]+tt[2]*N],tt,(e?.62:.27)*(.8+r()*.4),1)}}else{let S=s.base+.04+r()*.06,_=[T[0],S,T[2]],R=i==="birch"?.011:i==="dead"?.026:.02;g([0,-.05,0],_,R*1.35,R,E,0,.15);let $=[],L=s.lumps+Math.floor(r()*2);for(let q=0;q<L;q++){let W=q/L*6.28+r()*.8,N=r(),tt=s.spread*(.45+r()*.4)*(i==="beech"||i==="birch"?.75:1),A=s.base+.12+(s.top-s.base-.2)*(i==="beech"?N:.25+N*.6);$.push([Math.cos(W)*tt*.7+T[0],A,Math.sin(W)*tt*.7+T[2],s.spread*(.3+r()*.16)])}$.push([T[0],s.top-s.spread*.3,T[2],s.spread*.38]);for(let[q,W,N]of $){let tt=[_[0]+(q-_[0])*.5+(r()-.5)*.05,_[1]+(W-_[1])*.55,_[2]+(N-_[2])*.5+(r()-.5)*.05];g(_,tt,R*.75,R*.5,Math.max(4,E-2),.15,.4),e||g(tt,[q*.92,W-.02,N*.92],R*.5,R*.22,4,.4,.7),i==="dead"&&g([q*.92,W-.02,N*.92],[q*1.25+(r()-.5)*.1,W+.1,N*1.25],R*.22,.003,4,.7,.9)}for(let q=0;q<I;q++){let W=$[q%$.length],N=r()*6.28,tt=(r()-.3)*1.6,A=W[3]*(.45+.55*Math.sqrt(r())),Z=[Math.cos(N)*Math.cos(tt),Math.sin(tt),Math.sin(N)*Math.cos(tt)],rt=[W[0]+Z[0]*A,W[1]+Z[1]*A*.8,W[2]+Z[2]*A],ot=(e?.42:.19)*(i==="birch"?.8:1)*(.85+r()*.3);i==="willow"?v([rt[0]*1.08,rt[1]-.06,rt[2]*1.08],Z,ot*.7,2.4,1):v(rt,Z,ot,1)}}let P=new Je;return P.setAttribute("position",new Ne(o,3)),P.setAttribute("normal",new Ne(a,3)),P.setAttribute("uv",new Ne(l,2)),P.setAttribute("color",new Ne(c,3)),P.setAttribute("wind",new Ne(h,1)),P.setAttribute("leaf",new Ne(d,1)),P.computeBoundingSphere(),P}function bv(i,t,e){let n=new hn({map:i,vertexColors:!0,roughness:.62,side:mn,alphaTest:.42,envMapIntensity:.5});return n.alphaToCoverage=!0,n.customProgramCacheKey=()=>"forest",n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{uSunView:e,uSun:{value:new Ie(16767144)}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}var wu=["oak","beech","birch","pine","willow","dead","bush"],bo=4,Kd=2,wv=(i,t)=>{let e=i*2-1,n=t*2-1,s=(e+n)/2,r=(e-n)/2;return new ht(s,Math.max(0,1-Math.abs(s)-Math.abs(r)),r).normalize()},Sv=`
  vec2 hemiEnc(vec3 d) {
    d.y = max(d.y, 0.0);
    d /= abs(d.x) + abs(d.y) + abs(d.z);
    return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
  }
  vec3 impRight(vec3 v) { vec3 r = vec3(v.z, 0.0, -v.x); float l = length(r); return l < 1e-4 ? vec3(1.0, 0.0, 0.0) : r / l; }`;function Jd(i,t,e,n,s,r){let o={tImpA:{value:i},tImpN:{value:t},uBox:{value:n},uN:{value:e},uTime:s.uTime,uWind:s.uWind},a=r?new jo({depthPacking:pu}):new hn({roughness:.8,envMapIntensity:.45,alphaTest:.5,side:mn});return r||(a.alphaToCoverage=!0),a.customProgramCacheKey=()=>r?"imp-depth":"imp",a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 tint; attribute float fam; attribute float fade;
      uniform vec4 uBox[${wu.length}]; uniform float uN, uTime, uWind;
      varying vec2 vQ; varying vec4 vF01; varying vec2 vF2; varying vec3 vWt; varying vec3 vTint; varying float vFade; varying vec2 vCell; varying mat3 vBasis;
      ${Sv}`).replace("#include <begin_vertex>",`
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
      vec2 impUV(vec2 f) { return (vCell * uN + f + clamp(vQ, 0.01, 0.99)) / vec2(${bo}.0 * uN, ${Kd}.0 * uN); }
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
            normal = normalize((viewMatrix * vec4(vBasis * nl, 0.0)).xyz); nonPerturbedNormal = normal; }`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>")},a}function Ev(i,t,{N:e,F:n}){let s=bo*e*n,r=Kd*e*n,o={generateMipmaps:!0,minFilter:vs,magFilter:Li,depthBuffer:!0},a=new Ln(s,r,{...o,colorSpace:Tn}),l=new Ln(s,r,o),c=`attribute float leaf; varying vec2 vUv; varying vec3 vCol; varying vec3 vN; varying float vLeaf;
    void main() { vUv = uv; vCol = color; vN = normal; vLeaf = leaf; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=(M,v)=>new bn({uniforms:{map:{value:v}},vertexColors:!0,side:mn,vertexShader:c,fragmentShader:M}),d=t[0].map,u=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vCol; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(t.rgb * vCol * mix(1.0, 0.85, vLeaf), 1.0); }`,d),f=h(`uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying float vLeaf;
    void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.42) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vLeaf); }`,d),m=new Xs,y=new as(-1,1,1,-1,.01,10),g=[],p={rt:i.getRenderTarget(),color:i.getClearColor(new Ie),alpha:i.getClearAlpha(),auto:i.autoClear,tone:i.toneMapping};i.autoClear=!1,i.toneMapping=Ni;let b=performance.now();for(let[M,v,I]of[[a,u,[0,0,0]],[l,f,[.5,1,.5]]])i.setRenderTarget(M),i.setClearColor(new Ie(...I),0),i.clear(),wu.forEach((E,T)=>{let S=t.find(N=>N.fam===E).hi;S.computeBoundingSphere();let _=S.boundingSphere,R=_.radius*1.02,$=_.center;g[T]=new An($.x,$.y,$.z,R);let L=new Ye(S,v);m.add(L),y.left=-R,y.right=R,y.top=R,y.bottom=-R,y.near=.01,y.far=R*6,y.updateProjectionMatrix();let q=T%bo,W=Math.floor(T/bo);for(let N=0;N<e;N++)for(let tt=0;tt<e;tt++){let A=wv(tt/(e-1),N/(e-1)),Z=new ht(A.z,0,-A.x);Z.length()<1e-4&&Z.set(1,0,0),Z.normalize(),y.up.copy(new ht().crossVectors(A,Z)),y.position.copy($).addScaledVector(A,R*3),y.lookAt($),M.viewport.set((q*e+tt)*n,(W*e+N)*n,n,n),M.scissor.copy(M.viewport),M.scissorTest=!0,i.setRenderTarget(M),i.render(m,y)}m.remove(L)}),M.scissorTest=!1,M.viewport.set(0,0,s,r),M.scissor.set(0,0,s,r);return i.setRenderTarget(p.rt),i.setClearColor(p.color,p.alpha),i.autoClear=p.auto,i.toneMapping=p.tone,u.dispose(),f.dispose(),{atlasA:a.texture,atlasN:l.texture,boxes:g,ms:performance.now()-b,bytes:s*r*4*2*4/3,size:[s,r]}}function jd(i,{phone:t,sunDir:e,bushes:n=[],hAt:s,U:r,nearWater:o,wild:a=null,impostors:l=!0}){let c=new vi(Mv(t?512:1024));c.colorSpace=Tn,c.anisotropy=4;let h={value:new ht},d=bv(c,r,h),u=new wn,f=[],m=["oak","beech","birch","pine","willow","dead","bush"];for(let Y of m)for(let ft=0;ft<(Y==="dead"||Y==="bush"?2:3);ft++){let V=m.indexOf(Y)*10+ft;f.push({fam:Y,map:c,hi:Zd(Y,V,!1,t),lo:Zd(Y,V,!0,t)})}let y=Y=>f.map((ft,V)=>ft.fam===Y?V:-1).filter(ft=>ft>=0),g=[],p=new Rn,b=sn(29),M=(Y,ft)=>{let V=(U,kt)=>{let Mt=Math.sin(U*127.1+kt*311.7)*43758.5453;return Mt-Math.floor(Mt)},at=Math.floor(Y),Pt=Math.floor(ft),lt=Y-at,Ct=ft-Pt,D=lt*lt*(3-2*lt),ct=Ct*Ct*(3-2*Ct);return(V(at,Pt)*(1-D)+V(at+1,Pt)*D)*(1-ct)+(V(at,Pt+1)*(1-D)+V(at+1,Pt+1)*D)*ct},v=(Y,ft=0,V=0)=>{let at=M(ft/130+4.2,V/130-2.6),Pt=M(ft/210-1.3,V/210+5.1)-.5,lt=bu[Y].tint,Ct=(.78+b()*.42)*(.66+.5*at),D=(b()-.5)*.18+Pt*.22,ct=b()<.06?1:0;return[lt[0]*Ct*(1+D+ct*.6),lt[1]*Ct*(1-ct*.15),lt[2]*Ct*(1-D)]};function I(Y,ft,V,at,Pt,lt=s){let Ct=y(Y),D=Ct[Math.floor(b()*Ct.length)],ct=Y==="bush"?at:Mo(at*1.55+2.5,5,19)*(Y==="pine"?1.25:Y==="birch"?1.1:1)*(.85+b()*.3),U=lt(ft,V);p.position.set(ft,U-.05,-V),p.rotation.set((b()-.5)*.08,b()*6.3,(b()-.5)*.08);let kt=Y==="bush"?1.6+b()*.8:.9+b()*.3;return p.scale.set(ct*kt,ct*(Y==="bush"?.8:1),ct*kt*(.9+b()*.2)),p.updateMatrix(),{id:Pt,type:"tree",fam:Y,kind:D,x:ft,y:V,size:at,H:ct,z:U,matrix:p.matrix.clone(),tint:v(Y,ft,V),r:ct*.35,blot:0}}i.forEach(([Y,ft,V,at],Pt)=>{let lt=Yd(Y*.37+ft*1.13),Ct;o(Y,ft)&&lt<.55?Ct="willow":lt<.03?Ct="dead":at?Ct=lt<.42?"oak":lt<.64?"beech":lt<.84?"birch":"pine":Ct=lt<.45?"oak":lt<.75?"beech":lt<.9?"pine":"birch",g.push(I(Ct,Y,ft,V,`t${Pt}`))}),n.forEach(([Y,ft,V],at)=>g.push(I("bush",Y,ft,V*1.6,`b${at}`)));let E=[];a&&a.list.forEach(([Y,ft,V],at)=>{let Pt=Yd(Y*.11+ft*.7);E.push(I(Pt<.4?"pine":Pt<.75?"oak":"beech",Y,ft,V,`w${at}`,a.at))});let T=(Y,ft)=>(Y.geometry.setAttribute("tint",new Es(new Float32Array(ft*3),3)),Y.geometry.setAttribute("fade",new Es(new Float32Array(ft).fill(1),1)),Y.count=0,Y.frustumCulled=!1,Y.userData.items=[],u.add(Y),Y),P=Y=>g.filter(ft=>ft.kind===Y).length+64,S=f.map((Y,ft)=>{let V=at=>{let Pt=P(ft),lt=T(new ri(at,d,Pt),Pt);return lt.castShadow=!0,lt.receiveShadow=!0,lt};return{hi:V(Y.hi.clone()),lo:V(Y.lo.clone())}}),_=null,R=null,$=t?150:230,L=t?260:420,q=30,W=new cr,N=new je,tt=new Ss,A={p:new ht(1e9,0,0),q:new rs},Z=!0,rt=l,ot=(Y,ft,V)=>{let at=Y.count++;Y.instanceMatrix.array.set(ft.matrix.elements,at*16),Y.geometry.attributes.tint.array.set(ft.tint,at*3),Y.geometry.attributes.fade.array[at]=V,Y.geometry.attributes.fam&&(Y.geometry.attributes.fam.array[at]=wu.indexOf(ft.fam)),Y.userData.items.push(ft)};function Rt(Y){N.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),W.setFromProjectionMatrix(N);let ft=[...S.flatMap(lt=>[lt.hi,lt.lo]),..._?[_]:[]];for(let lt of ft)lt.count=0,lt.userData.items.length=0;let V=Y.position,at=_&&rt,Pt=(lt,Ct)=>{if(lt.edit?.del)return;let D=lt.matrix.elements;if(tt.center.set(D[12],D[13]+lt.H*.5,D[14]),tt.radius=lt.H*.7+10,!W.intersectsSphere(tt))return;let ct=V.distanceTo(tt.center);if(Ct){at&&ot(_,lt,1);return}ct<$?ot(S[lt.kind].hi,lt,1):(!at||ct<L)&&ot(S[lt.kind].lo,lt,at&&ct>L-q?(L-ct)/q:1),at&&ct>L-q&&ot(_,lt,ct<L?1-(L-ct)/q:1)};for(let lt of g)Pt(lt,!1);for(let lt of E)Pt(lt,!0);for(let lt of ft){lt.instanceMatrix.needsUpdate=!0;for(let Ct of["tint","fade","fam"])lt.geometry.attributes[Ct]&&(lt.geometry.attributes[Ct].needsUpdate=!0);lt.visible=lt.count>0}A.p.copy(V),A.q.copy(Y.quaternion),Z=!1}let Bt=0,ut={impostorMs:0,impostorBytes:0,atlas:null};return{group:u,count:g.length,items:g,material:d,stats:ut,lod(Y){h.value.copy(e).transformDirection(Y.matrixWorldInverse);let ft=Y.position.distanceTo(A.p)>Math.max(4,Y.position.y*.04)||1-Math.abs(Y.quaternion.dot(A.q))>4e-4;(Z||ft)&&Rt(Y)},bake(Y){if(R||!l)return;R=Ev(Y,f,t?{N:8,F:64}:{N:8,F:96});let ft=g.length+E.length+64;_=T(new ri(new di(1,1),Jd(R.atlasA,R.atlasN,8,R.boxes,r,!1),ft),ft),_.geometry.setAttribute("fam",new Es(new Float32Array(ft),1)),_.customDepthMaterial=Jd(R.atlasA,R.atlasN,8,R.boxes,r,!0),_.castShadow=!0,_.receiveShadow=!0,ut.impostorMs=Math.round(R.ms),ut.impostorBytes=Math.round(R.bytes),ut.atlas=R.size,Z=!0},setImpostors(Y){rt=Y,Z=!0},get baked(){return!!R},dirty(){Z=!0},pickables(){return S.flatMap(Y=>[Y.hi,Y.lo]).filter(Y=>Y.count>0)},add(Y,ft,V,at){let Pt=at?at.fam:Y.startsWith("tree:")?Y.slice(5):Y==="bush"?"bush":["oak","beech","birch","pine"][Math.floor(b()*4)],lt=I(Pt,ft,V,at?at.size:Pt==="bush"?2:6,`ta${Bt++}`);return at&&(lt.kind=at.kind,lt.tint=at.tint.slice()),g.filter(Ct=>Ct.kind===lt.kind).length+1>=S[lt.kind].hi.instanceMatrix.count?null:(g.push(lt),Z=!0,lt)}}}var Su=i=>i*i*(3-2*i),Tv=(i,t,e)=>Su(Math.min(1,Math.max(0,(e-i)/(t-i))));function Av(i,t,e=0){let n=(l,c)=>{let h=Math.sin(l*127.1+c*311.7+e*74.7)*43758.5453;return h-Math.floor(h)},s=Math.floor(i),r=Math.floor(t),o=Su(i-s),a=Su(t-r);return(n(s,r)*(1-o)+n(s+1,r)*o)*(1-a)+(n(s,r+1)*(1-o)+n(s+1,r+1)*o)*a}var Ul=(i,t,e=5)=>{let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*Av(i*r,t*r,o),r*=2.03,s*=.5;return n};function Qd({half:i,phone:t,noiseTex:e,U:n,floor:s=-150}){let r=new wn,o=i*.92,a=9e3,l=t?56:96,c=t?112:192,h=T=>o*2.1+Math.sin(T*3)*160+Math.sin(T*7+1.3)*70,d=(T,P)=>{let S=Math.hypot(T,P),_=Ul(T/900,P/900)*150+Ul(T/230+7,P/230)*40,R=Math.max(0,(S-1500)/6e3)*380,$=Math.abs(S-h(Math.atan2(P,T))),L=Math.exp(-(($/260)**2))*70,q=Math.min(1,Math.max(0,(S-o)/300));return s-30+(_-60-L)*(.35+.65*q)+R},u=(T,P)=>{let S=Math.hypot(T,P),_=Math.abs(S-h(Math.atan2(P,T))),R=6,$=Math.hypot(d(T+R,P)-d(T-R,P),d(T,P+R)-d(T,P-R))/(2*R),L=Ul(T/1300+3.1,P/1300-1.7,4)*.9+Ul(T/330,P/330,3)*.35+$*1.6;return L+=(d(T,P)-s)/900,L-=Math.exp(-((_/650)**2))*.32,L+=Math.exp(-(((S-o)/220)**2))*.5,Tv(.55,.63,L)},f=[],m=[],y=[];for(let T=0;T<=l;T++){let P=T/l,S=o*.35,_=S*Math.pow(a/S,P*P*.4+P*.6);for(let R=0;R<=c;R++){let $=R/c*Math.PI*2,L=Math.cos($)*_,q=Math.sin($)*_;f.push(L,d(L,q),-q),y.push(_<o?1:u(L,q))}}for(let T=0;T<l;T++)for(let P=0;P<c;P++){let S=T*(c+1)+P,_=S+c+1;m.push(S,_,S+1,S+1,_,_+1)}let g=new Je;g.setAttribute("position",new Ne(f,3)),g.setAttribute("wood",new Ne(y,1)),g.setIndex(m),g.computeVertexNormals();let p={tNoise:{value:e},uR0:{value:o},...n},b=new hn({roughness:1,color:16777215});b.customProgramCacheKey=()=>"wild2",b.onBeforeCompile=T=>{Object.assign(T.uniforms,p),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute float wood; varying vec3 vW; varying vec3 vN; varying float vWood;`).replace("#include <project_vertex>",`#include <project_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normal; vWood = wood;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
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
      }`)};let M=new Ye(g,b);M.receiveShadow=!1,r.add(M);let v=[];{let T=sn(55),P=t?3e3:9e3;for(let S=0;S<P*4&&v.length<P;S++){let _=T()*Math.PI*2,R=o+20+Math.pow(T(),1.8)*950,$=Math.cos(_)*R,L=Math.sin(_)*R;u($,L)<.55+T()*.3||v.push([$,L,7+T()*7])}for(let S=0;S<(t?120:360);S++){let _=T()*Math.PI*2,R=o+200+T()*900,$=Math.cos(_)*R,L=Math.sin(_)*R;u($,L)>.3||v.push([$,L,8+T()*6])}}{let T=[];for(let L=0;L<=360;L++){let q=L/360*Math.PI*2,W=h(q);T.push([Math.cos(q)*W,Math.sin(q)*W])}let S=[];for(let L=0;L<T.length-1;L++){let[q,W]=T[L],[N,tt]=T[L+1],A=Math.hypot(N-q,tt-W),Z=-(tt-W)/A,rt=(N-q)/A,ot=14*(.8+.4*Math.sin(L*.37)),Rt=14*(.8+.4*Math.sin((L+1)*.37)),Bt=d(q,W)+3,ut=d(N,tt)+3,Y=[[q-Z*ot,W-rt*ot,Bt],[q+Z*ot,W+rt*ot,Bt],[N+Z*Rt,tt+rt*Rt,ut],[N-Z*Rt,tt-rt*Rt,ut]];for(let ft of[0,2,1,0,3,2])S.push(Y[ft][0],Y[ft][2],-Y[ft][1])}let _=new Je;_.setAttribute("position",new Ne(S,3));let R=new Float32Array(S.length);for(let L=1;L<R.length;L+=3)R[L]=1;_.setAttribute("normal",new cn(R,3));let $=new hn({color:1713190,roughness:.06,metalness:0,envMapIntensity:2.2,side:mn});r.add(new Ye(_,$))}let I={tNoise:{value:e},uTime:n.uTime,uColor:{value:new Ie(14208962)},uFog:{value:1},uR0:{value:o}},E=new bn({uniforms:I,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D tNoise; uniform float uTime, uFog, uR0; uniform vec3 uColor; varying vec3 vW;
      void main() {
        vec2 w = vW.xz;
        float n = texture2D(tNoise, w / 1900.0 + vec2(uTime * 0.002, uTime * 0.0013)).r * 0.6 + texture2D(tNoise, w / 700.0 - vec2(uTime * 0.003, 0.0)).g * 0.4;
        float r = length(w), ang = atan(-w.y, w.x);
        float riv = uR0 * 2.1 + sin(ang * 3.0) * 160.0 + sin(ang * 7.0 + 1.3) * 70.0;
        float valley = exp(-pow((r - riv) / 520.0, 2.0));
        float a = smoothstep(0.32, 0.8, n) * (0.25 + 0.75 * valley) * smoothstep(uR0 * 1.02, uR0 * 1.4, r) * (1.0 - smoothstep(5000.0, 8500.0, r));
        gl_FragColor = vec4(uColor, a * 0.18 * uFog);
      }`});for(let T of[s-55,s-25]){let P=new Ye(new fr(o,a*.95,96,1),E);P.rotation.x=-Math.PI/2,P.position.y=T,P.renderOrder=2,r.add(P)}return{group:r,height:d,trees:v,mist:I}}var Zt=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},ti=(i,t,e)=>Math.max(t,Math.min(e,i)),yr=(i,t,e)=>i+(t-i)*e,Ci=i=>i*Math.PI/180,_i=0,qt=(i,t,e)=>[i,e+_i,-t],Qt=(i,t=1)=>{let e=new Ie(i);return[e.r*t,e.g*t,e.b*t]},Rv=(i,t,e)=>[yr(i[0],t[0],e),yr(i[1],t[1],e),yr(i[2],t[2],e)],ye=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Mi=i=>{let t=0;for(let e=0;e<i.length-1;e++)t+=i[e][0]*i[e+1][1]-i[e+1][0]*i[e][1];return t/2},wo=i=>{let t=0,e=0,n=i.length-1;for(let s=0;s<n;s++)t+=i[s][0],e+=i[s][1];return[t/n,e/n]},Cv={clay:"town-clay.jpg",clayN:"town-clay-n.jpg",slate:"town-slate.jpg",slateN:"town-slate-n.jpg",road:"town-road.jpg",yard:"town-yard.jpg",grass:"town-grass.jpg",meadow:"town-meadow.jpg",stone:"town-stone.jpg",wood:"town-wood.jpg",plaster:"plaster.jpg"};function i0(i=""){let t={};return Promise.all(Object.entries(Cv).map(([e,n])=>new Promise(s=>{let r=new Image;r.onload=()=>{t[e]=r,s()},r.onerror=()=>s(),r.src=i+n}))).then(()=>t)}var Bi={sun:16765858,sunPower:3.6,elevation:22,sky:11056320,horizon:15912856,below:6114102,envPower:.62,fog:13217416,fogDensity:.0011};function Pv(i,t=[0,0]){if(Number.isInteger(i.landmark)&&i.walls[i.landmark])return Math.floor(i.walls[i.landmark].g/64);let e=new Map,n=new Set;for(let o of i.walls){let a=Math.floor(o.g/64);e.has(a)||e.set(a,{pts:[],A:0});let l=e.get(a);l.pts.push(...o.p.slice(0,-1)),l.A+=Math.abs(Mi(o.p));for(let c=0;c<o.p.length-1;c++)zn(t[0],t[1],...o.p[c],...o.p[c+1])<10&&n.add(a)}let s=-1,r=-1;for(let[o,a]of e){if(a.A<180||n.has(o))continue;let l=ls(a.pts,a.A);if(!l||l.fill<.6||l.a>32||l.b<4)continue;let c=Math.hypot(l.c[0]-t[0],l.c[1]-t[1]),h=Math.min(a.A,600)*Math.exp(-c/70)*(.8+.4*Zt(o*1.37+.2));h>r&&(r=h,s=o)}return s}function t0(i,t){let e=[],n=0;for(let s of i.walls)Math.floor(s.g/64)===t&&(e.push(...s.p.slice(0,-1)),n+=Math.abs(Mi(s.p)));return e.length?ls(e,n):null}function Iv(i,{exaggerate:t=1,area:e=null}={}){let n=i.height,s=i.half,r=2,o=Math.ceil(2*s/r)+1,a=new Float32Array(o*o),l=(m,y,g,p)=>{g=ti(g,0,y-1.001),p=ti(p,0,y-1.001);let b=Math.floor(g),M=Math.floor(p),v=g-b,I=p-M,E=M*y+b;return(m[E]*(1-v)+m[E+1]*v)*(1-I)+(m[E+y]*(1-v)+m[E+y+1]*v)*I},c=()=>0;if(n){let m=n.n,y=n.step,g=new Float32Array(m*m),p=new Float32Array(m*m);for(let M=0;M<m*m;M++)g[M]=n.min+n.d[M]*n.q;for(let M=0;M<2;M++){for(let v=0;v<m;v++)for(let I=0;I<m;I++){let E=0,T=0;for(let P=-1;P<=1;P++)for(let S=-1;S<=1;S++){let _=I+S,R=v+P;_>=0&&R>=0&&_<m&&R<m&&(E+=g[R*m+_],T++)}p[v*m+I]=E/T}[g,p]=[p,g]}let b=l(g,m,(m-1)/2,(m-1)/2);c=(M,v)=>(l(g,m,(M+s)/y,(v+s)/y)-b)*t}let h=(m,y,g,p)=>{for(let b=0;b<m.length-1;b++){let[M,v]=m[b],[I,E]=m[b+1],T=y/2+p,P=Math.max(0,Math.floor((Math.min(M,I)-T+s)/r)),S=Math.min(o-1,Math.ceil((Math.max(M,I)+T+s)/r)),_=Math.max(0,Math.floor((Math.min(v,E)-T+s)/r)),R=Math.min(o-1,Math.ceil((Math.max(v,E)+T+s)/r));for(let $=_;$<=R;$++)for(let L=P;L<=S;L++){let q=zn(-s+L*r,-s+$*r,M,v,I,E);if(q>=T)continue;let W=q<y/2?1:1-(q-y/2)/p,N=W*W*(3-2*W),tt=$*o+L;g*N>a[tt]&&(a[tt]=g*N)}}};for(let m of i.waterLines||[])h(m.p,m.w+1,1.5,6);for(let m of[...i.water||[],...i.pools||[]])for(let y of m){h(y,1,.9,3);let g=1e9,p=1e9,b=-1e9,M=-1e9;for(let[v,I]of y)g=Math.min(g,v),b=Math.max(b,v),p=Math.min(p,I),M=Math.max(M,I);for(let v=p;v<=M;v+=r)for(let I=g;I<=b;I+=r)if(ha(y,I,v)){let E=Math.round((v+s)/r)*o+Math.round((I+s)/r);E>=0&&E<a.length&&(a[E]=Math.max(a[E],1.2))}}for(let m of i.lines)m.k!=="trail"&&h(m.p,m.w,.12,1.5);let d=(m,y)=>c(m,y)-l(a,o,(m+s)/r,(y+s)/r);if(!e)return{at:d,flat:!n,carve:h};let u=1e9;for(let m=0;m<e.length;m++)u=Math.min(u,zn(0,0,...e[m],...e[(m+1)%e.length]));return{at:(m,y)=>{let g=d(m,y);if(Math.hypot(m,y)<u-8)return g;let p=Tu(e,m,y);if(p>-5)return g;let b=Math.sin(m*.031+y*.017)*Math.sin(y*.027-m*.013),M=(xr(m*.06+1,y*.055+2)-.5)*2,v=Math.max(0,-p-5+b*10+M*4),I=Math.min(1,v/60),E=Math.sin(m*.0041+y*.0027)*.9+Math.sin(y*.011-m*.007)*.35,T=Fl(.55,.85,Math.sin(m*.057+y*.021+b*2)*Math.sin(y*.049-m*.033)*.5+.5),P=I*5+E+M*.3,S=P-Math.floor(P),_=(Math.floor(P)-E+yr(Fl(.5,1,S),S,T))/5,R=ti(_*.7+I*.3,0,1),$=Fl(0,.08,I)*R,L=((xr(m*.045+y*.012,y*.05-m*.01)-.5)*1.6+(xr(m*.17+3.1,y*.15-m*.06)-.5)*.9+(xr(m*.43-y*.2,y*.39+5.7)-.5)*.4)*6;return g-$*(150+L*2)-Math.min(v,4)*.6+L*$-Math.min(140,Math.max(0,v-58)*1.5)},flat:!n,floor:-150,carve:h}}function xr(i,t){let e=(c,h)=>{let d=Math.sin(c*127.1+h*311.7)*43758.5453;return d-Math.floor(d)},n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return(e(n,s)*(1-a)+e(n+1,s)*a)*(1-l)+(e(n,s+1)*(1-a)+e(n+1,s+1)*a)*l}var Fl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function cs(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function hs(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){let s=i instanceof HTMLCanvasElement?new vi(i):new Xn(i);return e&&(s.colorSpace=Tn),t&&(s.wrapS=s.wrapT=Vs),s.anisotropy=n,s.needsUpdate=!0,s}function Dv(i=256,t=9){let e=cs(i),n=e.getContext("2d"),s=n.createImageData(i,i),r=sn(t),o=l=>{let c=new Float32Array(l*l);for(let h=0;h<c.length;h++)c[h]=r();return(h,d)=>{let u=h/i*l,f=d/i*l,m=Math.floor(u),y=Math.floor(f),g=u-m,p=f-y,b=(I,E)=>c[(E%l+l)%l*l+(I%l+l)%l],M=g*g*(3-2*g),v=p*p*(3-2*p);return yr(yr(b(m,y),b(m+1,y),M),yr(b(m,y+1),b(m+1,y+1),M),v)}},a=[[o(4),o(8),o(16)],[o(8),o(16),o(32)],[o(16),o(32),o(64)]];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(l*i+c)*4;for(let d=0;d<3;d++){let[u,f,m]=a[d];s.data[h+d]=ti((u(c,l)*.55+f(c,l)*.3+m(c,l)*.15)*255,0,255)}s.data[h+3]=255}return n.putImageData(s,0,0),e}var Lv=(()=>{let t=(n,s,r,o,a={})=>({x:n/512,y:1-s/512,w:r/512,h:o/512,...a}),e=(n,s,r)=>({x:n/512,y:r/2/512,w:s/512,h:r/512,door:!0});return{timber:[t(66,88,48,56),t(320,88,48,56),t(192,214,44,46),t(448,214,44,46),t(66,344,48,56),t(448,344,48,56),e(260,46,150)],stone:[t(128,110,34,64,{arch:!0}),t(384,110,34,64,{arch:!0}),t(100,370,34,64,{arch:!0}),e(330,52,150)],plank:[t(150,100,40,40),t(400,110,40,40),t(120,360,40,40),e(330,60,160)]}})();function Nv(i,t){let s=cs(512,512),r=s.getContext("2d"),o=sn(i.length*7+3),a=(u,f,m,y=1)=>{if(u){r.globalAlpha=y;for(let g=0;g<512;g+=m)for(let p=0;p<512;p+=f)r.drawImage(u,p,g,f,m);r.globalAlpha=1}},l=[],c=(u,f,m,y,g=!1)=>{if(r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-m/2-4,f-y/2-4,m+8,y+8),r.fillStyle="#0e0c0b",r.beginPath(),g?(r.moveTo(u-m/2,f+y/2),r.lineTo(u-m/2,f-y/2+m/2),r.arc(u,f-y/2+m/2,m/2,Math.PI,0),r.lineTo(u+m/2,f+y/2)):r.rect(u-m/2,f-y/2,m,y),r.fill(),r.fillStyle="rgba(70,52,36,0.9)",r.fillRect(u-1.5,f-y/2,3,y),r.fillRect(u-m/2,f-1.5,m,3),r.fillStyle="rgba(150,140,120,0.55)",r.fillRect(u-m/2-6,f+y/2+2,m+12,5),!g&&o()<.7){let p=["#3f5a4a","#5a3f30","#44505e","#6a5a3a","#4a3a2a"][Math.floor(o()*5)];r.fillStyle=p,r.fillRect(u-m/2-4-m*.48,f-y/2-2,m*.46,y+4),r.fillRect(u+m/2+4,f-y/2-2,m*.46,y+4),r.fillStyle="rgba(0,0,0,0.25)";for(let b of[u-m/2-4-m*.48,u+m/2+4])for(let M=1;M<4;M++)r.fillRect(b,f-y/2+M*y/4,m*.46,2)}l.push([u,f,m,y,g])},h=(u,f,m)=>{r.fillStyle="rgba(38,28,20,0.95)",r.fillRect(u-f/2-4,512-m-4,f+8,m+4),r.fillStyle="#4a3424",r.fillRect(u-f/2,512-m,f,m),r.fillStyle="rgba(0,0,0,0.3)";for(let y=1;y<4;y++)r.fillRect(u-f/2+y*f/4,512-m,2,m);r.fillStyle="#1c1814",r.fillRect(u+f/4,512-m/2,4,4)};if(i==="timber"){r.fillStyle="#e9e2d2",r.fillRect(0,0,512,512),a(t.plaster,256,256,.75);for(let f=0;f<1800;f++)r.fillStyle=`rgba(${80+o()*50},${62+o()*40},${40+o()*30},${o()*.08})`,r.fillRect(o()*512,o()*512,3+o()*30,2+o()*12);let u=(f,m,y,g,p)=>{r.strokeStyle="#2e2219",r.lineWidth=p,r.beginPath(),r.moveTo(f,m),r.lineTo(y,g),r.stroke()};for(let f of[0,256]){for(let y of[5,128,256,384,507])u(y,f,y,f+256,10);u(0,f+5,512,f+5,11),u(0,f+168,512,f+168,9),u(0,f+251,512,f+251,11);let m=f?1:-1;for(let[y,g]of[[5,128],[256,384]])u(m>0?y:g,f+168,m>0?g:y,f+8,7);for(let[y,g]of[[128,256],[507,384]])u(y,f+168,g,f+8,7)}t.wood&&(r.save(),r.globalCompositeOperation="multiply",r.globalAlpha=.35,a(t.wood,128,128),r.restore()),c(66,88,48,56),c(320,88,48,56),c(192,214,44,46),c(448,214,44,46),c(66,344,48,56),c(448,344,48,56),h(260,46,150)}else if(i==="stone")r.fillStyle="#b8ab98",r.fillRect(0,0,512,512),a(t.stone,256,256),c(128,110,34,64,!0),c(384,110,34,64,!0),c(100,370,34,64,!0),h(330,52,150);else{if(r.fillStyle="#7a6650",r.fillRect(0,0,512,512),t.wood){r.save(),r.translate(512,0),r.rotate(Math.PI/2);for(let u=0;u<512;u+=256)for(let f=0;f<768;f+=256)r.drawImage(t.wood,f-128,u,256,256);r.restore()}r.fillStyle="rgba(255,235,200,0.16)",r.fillRect(0,0,512,512),c(150,100,40,40),c(400,110,40,40),c(120,360,40,40),h(330,60,160)}for(let u=0;u<120;u++){let f=o()*512,m=4+o()*26,y=o()<.5?0:256,g=r.createLinearGradient(0,y,0,y+60+o()*120);g.addColorStop(0,`rgba(40,30,20,${.08+o()*.15})`),g.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=g,r.fillRect(f,y,m,200)}let d=r.createLinearGradient(0,422,0,512);d.addColorStop(0,"rgba(40,32,22,0)"),d.addColorStop(1,"rgba(40,32,22,0.35)"),r.fillStyle=d,r.fillRect(0,422,512,90),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.55)";for(let[u,f,m,y,g]of l)r.beginPath(),g?(r.moveTo(u-m/2,f+y/2),r.lineTo(u-m/2,f-y/2+m/2),r.arc(u,f-y/2+m/2,m/2,Math.PI,0),r.lineTo(u+m/2,f+y/2)):r.rect(u-m/2+2,f-y/2+2,m-4,y-4),r.fill();return r.restore(),s}function Uv(i){let t=cs(256),e=t.getContext("2d");return e.fillStyle="#6a5440",e.fillRect(0,0,256,256),i.wood&&e.drawImage(i.wood,0,0,256,256),t}function Fv(i,t){let s=cs(256,128),r=s.getContext("2d"),o=h=>`#${new Ie(h).getHexString()}`,a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,o(Bi.sky)),a.addColorStop(.42,o(14206632)),a.addColorStop(.5,o(Bi.horizon)),a.addColorStop(.52,o(9074008)),a.addColorStop(1,o(Bi.below)),r.fillStyle=a,r.fillRect(0,0,256,128);let l=((-i+90)/360%1+1)%1,c=.5-t/180;for(let h of[-256,0,256]){let d=r.createRadialGradient(l*256+h,c*128,0,l*256+h,c*128,56.32);d.addColorStop(0,"rgba(255,236,190,1)"),d.addColorStop(.08,"rgba(255,214,150,0.85)"),d.addColorStop(1,"rgba(255,190,120,0)"),r.fillStyle=d,r.fillRect(0,0,256,128)}return s}var Bl=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[]}get count(){return this.pos.length/9}tri(t,e,n,s,r,o,a,l,c=l,h=l){let d=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],m=n[0]-t[0],y=n[1]-t[1],g=n[2]-t[2],p=u*g-f*y,b=f*m-d*g,M=d*y-u*m;if(!s){let v=Math.hypot(p,b,M)||1;s=[p/v,b/v,M/v],s[1]<-.01&&(s=s.map(I=>-I))}p*s[0]+b*s[1]+M*s[2]<0&&([e,n]=[n,e],[o,a]=[a,o],[c,h]=[h,c]),this.pos.push(...t,...e,...n),this.nor.push(...s,...s,...s),this.uv.push(...r,...o,...a),this.col.push(...l,...c,...h)}quad(t,e,n,s,r,o,a,l,c,h,d=h,u=h,f=h){this.tri(t,e,n,r,o,a,l,h,d,u),this.tri(t,n,s,r,o,l,c,h,u,f)}box(t,e,n,s,r,o,a,l,c=l,h=1){let d=Math.cos(a),u=Math.sin(a),f=-u,m=d,y=(p,b,M)=>qt(t+d*p+f*b,e+u*p+m*b,M),g=[[-r,-o],[r,-o],[r,o],[-r,o]];for(let p=0;p<4;p++){let[b,M]=g[p],[v,I]=g[(p+1)%4],E=(b+v)/2,T=(M+I)/2,P=Math.hypot(E,T),S=[(d*E+f*T)/P,0,-(u*E+m*T)/P],_=Math.hypot(v-b,I-M)/h,R=(s-n)/h;this.quad(y(b,M,n),y(v,I,n),y(v,I,s),y(b,M,s),S,[0,0],[_,0],[_,R],[0,R],ye(l,.8),ye(l,.8),l,l)}this.quad(y(-r,-o,s),y(r,-o,s),y(r,o,s),y(-r,o,s),[0,1,0],[0,0],[2*r/h,0],[2*r/h,2*o/h],[0,2*o/h],c)}geometry(){let t=new Je;return t.setAttribute("position",new Ne(this.pos,3)),t.setAttribute("normal",new Ne(this.nor,3)),t.setAttribute("uv",new Ne(this.uv,2)),t.setAttribute("color",new Ne(this.col,3)),t}mesh(t){let e=new Ye(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},Bv=["#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;`],Eu=["#include <project_vertex>",`#include <project_vertex>
  { vec4 wp = vec4(transformed, 1.0);
    vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
    vWorld = (modelMatrix * wp).xyz; vWorldN = normalize(mat3(modelMatrix) * wn); }`];function So(i,t,e,n){return i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace(...Bv).replace(Eu[0],i.isMeshBasicMaterial?Eu[1].replace("objectNormal","vec3(0.0, 1.0, 0.0)"):Eu[1]),e.vhead&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e.vhead)),e.vertex&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vertex)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld; varying vec3 vWorldN;
`+(e.head||""));for(let[r,o]of Object.entries(e))r==="head"||r==="vhead"||r==="vertex"||(r[0]==="="?s.fragmentShader=s.fragmentShader.replace(`#include <${r.slice(1)}>`,o):s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,`#include <${r}>
${o}`))},i}var s0=`
  vec4 noTile(sampler2D t, vec2 uv, vec2 w, float scale) {
    float k = texture2D(tNoise, w / scale).r * 8.0;
    float i = floor(k), f = fract(k);
    vec2 oa = sin(vec2(3.0, 7.0) * i), ob = sin(vec2(3.0, 7.0) * (i + 1.0));
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec4 a = textureGrad(t, uv + oa, dx, dy), b = textureGrad(t, uv + ob, dx, dy);
    return mix(a, b, smoothstep(0.2, 0.8, f - 0.1 * dot(a.rgb - b.rgb, vec3(1.0))));
  }`;function gr(i,t,{roof:e=!1,tiles:n=8,key:s,windows:r=!1,U:o={},noTile:a=!1}){return So(i,{tNoise:{value:t},...o},{head:"uniform sampler2D tNoise; uniform float uNight, uWet; float gWin; float gThatch = 0.0;"+s0,[a?"=map_fragment":"map_fragment"]:(a?`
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
      { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(vec3(l) * vec3(0.78, 0.85, 1.0), diffuseColor.rgb, 0.25) * 0.62; }
      if (step(5.0, vColor.r) < 0.5) {
        // Big slate roofs never read as one sheet: courses of differing slate (by the metre, so it
        // survives the distance), patches re-slated in a bluer or browner slate, slipped and
        // missing slates in small dark groups, moss and gold lichen on the north slope.
        vec2 rm = vMapUv * 2.2;
        float crs = floor(rm.y / 0.9), ch = fract(sin(crs * 17.13 + floor(rm.x / 13.0) * 3.7) * 43758.5);
        diffuseColor.rgb *= 0.8 + 0.36 * ch;
        // Runs down the slope a metre or two wide, and damp low on the roof by the eave.
        float run = fract(sin(floor(rm.x / 1.3 + texture2D(tNoise, rm / 37.0).r * 2.0) * 31.7) * 43758.5);
        diffuseColor.rgb *= mix(1.0, 0.72 + 0.5 * run, 0.6) * mix(0.72, 1.0, smoothstep(0.0, 5.0, rm.y));
        vec2 pc = floor(rm / vec2(3.1, 1.8)), ph = fract(sin(vec2(dot(pc, vec2(12.9, 78.2)), dot(pc, vec2(39.3, 11.1)))) * 43758.5);
        float patchS = step(0.74, ph.x) * smoothstep(0.0, 0.25, min(fract(rm.x / 3.1), 1.0 - fract(rm.x / 3.1)) * 3.1) ;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(0.95, 1.02, 1.18), vec3(1.15, 1.0, 0.86), ph.y), patchS * 0.8);
        vec2 sc = floor(rm / vec2(0.55, 0.32)), sh2 = fract(sin(vec2(dot(sc, vec2(27.1, 61.7)), dot(sc, vec2(91.3, 17.9)))) * 43758.5);
        float grp = step(0.93, fract(sin(dot(floor(rm / 2.4), vec2(5.1, 9.7))) * 43758.5));
        diffuseColor.rgb *= 1.0 - step(0.82, sh2.x) * grp * 0.75 - step(0.997, sh2.y) * 0.6;
        float north = smoothstep(-0.1, 0.6, -vWorldN.z);
        float mossN = smoothstep(0.55, 0.95, texture2D(tNoise, vWorld.xz / 5.3).g * 0.6 + texture2D(tNoise, vWorld.xz / 1.3).b * 0.4 + north * 0.2 - rm.y * 0.02);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.7, 0.78, 0.55), mossN * north * 0.6);
      }`:""}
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
        // (Offset by place, not by the vertex shade: the shade differs per roof segment, and as an
        // offset it cut the streaks into blocks.)
        float runs = texture2D(tNoise, vec2(tu.x * 0.45, tu.y * 0.035) + vWorld.xz * 0.003).g, runs2 = texture2D(tNoise, vec2(tu.x * 0.11, tu.y * 0.012) + vWorld.xz * 0.001).r;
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
        diffuseColor.rgb = th * mix(1.0, vColor.g, 0.5) * (1.0 - uWet * 0.3);
      }
      #endif`,normal_fragment_maps:"if (gThatch > 0.5) normal = normalize(mix(normal, nonPerturbedNormal, 0.9));",roughnessmap_fragment:"roughnessFactor *= 1.0 - uWet * 0.45; roughnessFactor = mix(roughnessFactor, 0.97, gThatch);"}:{roughnessmap_fragment:"roughnessFactor *= 1.0 - uWet * 0.45;"},emissivemap_fragment:r?`{
      vec2 cell = floor(vMapUv * vec2(4.0, 2.0)) + floor(vWorld.xz / 5.0);
      float on = step(0.35, fract(sin(dot(cell, vec2(17.1, 91.7))) * 43758.5453));
      totalEmissiveRadiance += vec3(1.0, 0.58, 0.24) * smoothstep(0.2, 0.5, gWin) * on * uNight * 2.6;
    }`:""},s+(a?"-nt":"")+(r?"-w":""))}function Ov(i,t){let e=t||i.boundary;if(e&&e.length>2)return Mi([...e,e[0]])<0?[...e].reverse():e.slice();let n=i.half-58,s=4.2,r=[];for(let o=0;o<112;o++){let a=o/112*Math.PI*2,l=Math.cos(a),c=Math.sin(a),h=n/Math.pow(Math.abs(l)**s+Math.abs(c)**s,1/s);r.push([Math.round(l*h*10)/10,Math.round(c*h*10)/10])}return r}function Tu(i,t,e){let n=1e9,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s),n=Math.min(n,zn(t,e,a,l,c,h))}return s?n:-n}function kv(i,t={},e=[]){let n=[],s=(i.waterLines||[]).map(u=>({...u})),r=[...i.water||[]],o=(u,f)=>{let m=t[f];if(!m?.del){if(m?.k==="water"){s.push({p:u.p,w:Math.max(2.5,(m.w??u.w)*.7),i:f});return}n.push({...u,w:m?.w??u.w,i:f})}};i.lines.forEach(o),e.forEach((u,f)=>{!u?.p||u.p.length<2||(u.k==="road"?o({k:"road",w:u.w||5,p:u.p,drawn:f},`d${f}`):u.k==="river"?s.push({p:u.p,w:u.w||6,i:`d${f}`,drawn:f}):u.k==="lake"&&u.p.length>2&&r.push([[...u.p,u.p[0]]]))});let a=n.filter(u=>u.k!=="trail").map(u=>{let f=1e9,m=1e9,y=-1e9,g=-1e9;for(let[p,b]of u.p)f=Math.min(f,p),y=Math.max(y,p),m=Math.min(m,b),g=Math.max(g,b);return{l:u,x0:f,y0:m,x1:y,y1:g,m:u.w/2+8}}),l=u=>{let f=0,m=0;for(let y=1;y<u.p.length;y++){let[g,p]=u.p[y-1],[b,M]=u.p[y],v=Math.max(1,Math.ceil(Math.hypot(b-g,M-p)/3));for(let I=0;I<v;I++){let E=g+(b-g)*I/v,T=p+(M-p)*I/v;f++,a.some(P=>E>P.x0-P.m&&E<P.x1+P.m&&T>P.y0-P.m&&T<P.y1+P.m&&P.l.p.some((S,_)=>_>0&&zn(E,T,...P.l.p[_-1],...S)<P.m))&&m++}}return f>0&&m/f>.7},c=n.filter(u=>u.k!=="trail"||u.drawn!==void 0||!l(u)),h=u=>{let f=u.slice(0,-1);for(let m=0;m<2;m++){let y=[];for(let g=0;g<f.length;g++){let p=f[g],b=f[(g+1)%f.length];y.push([p[0]*.75+b[0]*.25,p[1]*.75+b[1]*.25],[p[0]*.25+b[0]*.75,p[1]*.25+b[1]*.75])}f=y}return[...f,f[0]]},d=(i.pools||[]).map(u=>[h(u[0]),...u.slice(1)]);return{...i,lines:c,waterLines:s,water:r,pools:d}}function r0(i,t={}){let e=t.art||{},n=t.tier==="phone",s=!n,r=t.edits||{},o=kv(i,r.roads,r.drawn),a=o.half,l=new wn,c=sn(21),h=Ov(o,t.boundary),d=Iv(o,{exaggerate:t.exaggerate??1,area:h}),u=d.at,f=(x,C,B=0)=>Tu(h,x,C)>B,m=t.landmark??Pv(o,t.centre||[0,0]),y=t.sunAzimuth??235,g=t.sunElevation??Bi.elevation,p=new ht(Math.sin(Ci(y))*Math.cos(Ci(g)),Math.sin(Ci(g)),-Math.cos(Ci(y))*Math.cos(Ci(g))).normalize(),b={buildings:0,trees:0,clutter:0,infill:0,types:{}},M=hs(Dv(),{srgb:!1,aniso:1}),v=new ai(a),I=new ai(a),E=[],T=[],P=[],S=[],_=[],R=[],$=new ai(a);for(let x of o.wood)$.fill(x);{let x=new ai(a);x.fill([h]);for(let C=0;C<v.d.length;C++)x.d[C]||(v.d[C]=1);v.stroke(h,11,!0)}let L=(x,C=!0)=>e[x]?hs(e[x],{repeat:C}):null,q=x=>e[x]?hs(e[x],{srgb:!1}):null,W={uNight:{value:0},uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1},uSkyC:{value:new Ie(9414082)},uCloudSh:{value:1}},N={};for(let x of["timber","stone","plank"])N[x]=gr(new hn({map:hs(Nv(x,e)),vertexColors:!0,roughness:.93}),M,{key:"wall",windows:!0,U:W});let tt={clay:gr(new hn({map:L("clay"),normalMap:q("clayN"),normalScale:new se(2.4,2.4),vertexColors:!0,roughness:.78}),M,{roof:!0,tiles:8,key:"clay",U:W,noTile:!0}),slate:gr(new hn({map:L("slate"),normalMap:q("slateN"),normalScale:new se(1.3,1.3),vertexColors:!0,roughness:.7}),M,{roof:!0,tiles:24,key:"slate",U:W,noTile:!0})},A=gr(new hn({map:hs(Uv(e)),vertexColors:!0,roughness:.9}),M,{key:"trim",U:W}),Z=gr(new hn({map:L("stone"),vertexColors:!0,roughness:.95}),M,{key:"stone",U:W,noTile:!0}),rt=So(new Vn({vertexColors:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),W,{head:"uniform float uNight;",color_fragment:"diffuseColor.rgb = mix(vec3(0.03, 0.026, 0.022), diffuseColor.rgb * 2.2, uNight) + diffuseColor.rgb * 0.06;"},"glow"),ot=["timber","stone","plank","clay","slate","trim","masonry","glow","detail","near","nearS"],Rt=new Set(["near","nearS"]),Bt=x=>x in N?N[x]:x in tt?tt[x]:x==="trim"||x==="detail"||x==="near"?A:x==="glow"?rt:Z,ut=128,Y=24,ft=new Map,V=[],at=new Map,Pt=[.035,.03,.026],lt=()=>{let x=Object.fromEntries(ot.map(B=>[B,new Bl])),C=x.glow.tri.bind(x.glow);return x.glow.tri=(B,k,j,Q,K,O,yt,H,et,J)=>{C(B,k,j,Q,K,O,yt,H,et,J),x.trim.tri(B,k,j,Q,K,O,yt,Pt)},x},Ct=(x,C)=>{let B=`${Math.floor(x/ut)}:${Math.floor(C/ut)}`;return ft.has(B)||ft.set(B,lt()),ft.get(B)},D=null,ct=null;function U(x,C,B,k,j,Q,K){D=K||Ct(B,k);let O=u(B,k),yt=O;for(let[H,et]of Q||[]){let J=u(H,et);O=Math.max(O,J),yt=Math.min(yt,J)}return _i=O,ct={id:x,type:C,x:B,y:k,r:j,z:O,drop:yt-O,T:D,start:ot.map(H=>D[H].pos.length/3)},b.types[C]=(b.types[C]||0)+1,ct}function kt(x={}){let C=Object.assign(ct,x);return C.end=ot.map(B=>C.T[B].pos.length/3),V.push(C),at.set(C.id,C),ct=null,_i=0,C}let Mt=6.4,jt=6.4,Jt=[15853263,15259316,15722972,14468768,15127232,14077368,13615784].map(x=>Qt(x,1)),ve=[16777215,15260875,13682876,15786184,13156532].map(x=>Qt(x)),ue=[16777215,14206124,12101780,10128508].map(x=>Qt(x)),z=[[1.35,1,.82],[1.2,1.02,.9],[1.05,.86,.74],[1.4,1,.74],[.9,.8,.7],[1.25,.92,.78],[.8,.72,.64],[1.15,.78,.6]],w=[[.56,.6,.68],[.46,.5,.57],[.52,.52,.55],[.62,.58,.56],[.4,.44,.5]],dt=(x,C)=>x[Math.floor(C*x.length)%x.length],wt=Qt(13486271),At=Qt(1183500),bt=Qt(13616046);function ne(x,C,B,k,j=0,Q={}){let K=x.length-1,O=Mi(x)>0?1:-1,yt=D[B],H=Q.jetty?Math.min(3,C-1.4):0,et=H?e0(x,.42):x,J=Dt=>Dt/Math.max(jt,C+.1),G=Math.min(0,Q.drop??ct?.drop??0)-.25,nt=(Dt,vt,It,Lt,ie,pe)=>{let Ut=j;for(let Tt=0;Tt<K;Tt++){let[$t,Ft]=Dt[Tt],[Gt,Wt]=Dt[Tt+1],re=Math.hypot(Gt-$t,Wt-Ft);if(re<.1)continue;let ce=(Wt-Ft)/re*O,ee=-(Gt-$t)/re*O,zt=Ut/Mt,xe=(Ut+re)/Mt;if(yt.quad(qt($t,Ft,vt),qt(Gt,Wt,vt),qt(Gt,Wt,It),qt($t,Ft,It),[ce,0,-ee],[zt,J(vt)],[xe,J(vt)],[xe,J(It)],[zt,J(It)],Lt,Lt,ie,ie),B==="timber"&&it($t,Ft,(Gt-$t)/re,(Wt-Ft)/re,ce,ee,re,Ut,vt,It),pe){let de=B==="stone"?.02:.07,Me=B==="stone"?.25:.6;D.masonry.quad(qt($t+ce*de,Ft+ee*de,G),qt(Gt+ce*de,Wt+ee*de,G),qt(Gt+ce*de,Wt+ee*de,Me),qt($t+ce*de,Ft+ee*de,Me),[ce,0,-ee],[Ut/2,G/2],[(Ut+re)/2,G/2],[(Ut+re)/2,Me/2],[Ut/2,Me/2],Qt(6971476),Qt(6971476),Qt(10523780),Qt(10523780));{let Ae=B==="stone"?.08:.1,Ee=Qt(9076848);D.nearS.quad(qt($t,Ft,Me),qt(Gt,Wt,Me),qt(Gt+ce*Ae,Wt+ee*Ae,Me),qt($t+ce*Ae,Ft+ee*Ae,Me),[0,1,0],[Ut/2,0],[(Ut+re)/2,0],[(Ut+re)/2,.05],[Ut/2,.05],Ee),D.nearS.quad(qt($t+ce*Ae,Ft+ee*Ae,G+.3),qt(Gt+ce*Ae,Wt+ee*Ae,G+.3),qt(Gt+ce*Ae,Wt+ee*Ae,Me),qt($t+ce*Ae,Ft+ee*Ae,Me),[ce,0,-ee],[Ut/2,G/2],[(Ut+re)/2,G/2],[(Ut+re)/2,Me/2],[Ut/2,Me/2],Qt(6182218),Qt(6182218),Qt(10129022),Qt(10129022))}}Ut+=re}},st=Math.max(jt,C+.1),X=[.42,.36,.3];function it(Dt,vt,It,Lt,ie,pe,Ut,Tt,$t,Ft){let Gt=(Ae,Ee,De)=>qt(Dt+It*Ae+ie*Ee,vt+Lt*Ae+pe*Ee,De),Wt=[It,0,-Lt],re=[ie,0,-pe],ce=D.near,ee=Math.max($t,.62),zt=.045;Ft-=.35;let xe=Ae=>(1-Ae/512)*st,de=Math.floor(Tt/Mt),Me=Math.floor((Tt+Ut)/Mt);for(let Ae=de;Ae<=Me;Ae++){for(let[Ee,De]of[[0,.2],[128,.125],[256,.125],[384,.125]]){let Qe=(Ae+Ee/512)*Mt-Tt;if(Qe-De/2<.2||Qe+De/2>Ut-.2)continue;let he=Ee===256?Math.max(ee,xe(362)):ee;he<Ft-.1&&_t(ce,Gt,Qe-De/2,Qe+De/2,he,Ft,0,zt,X,Wt,re,7)}for(let[Ee,De,Qe]of[[424,.12,!0],[256,.3,!1],[168,.11,!1],[5,.13,!1]]){let he=xe(Ee);if(!(he-De/2<ee||he+De/2>Ft-.02))for(let[Oe,Ce]of[[0,128],[128,256],[256,384],[384,512]]){if(Qe&&Oe>=128&&Ce<=384)continue;let Le=Math.max(.2,(Ae+Oe/512)*Mt-Tt+(Oe?.0625:.1)),Re=Math.min(Ut-.2,(Ae+Ce/512)*Mt-Tt-(Ce===512?.1:.0625));Re-Le>.05&&_t(ce,Gt,Le,Re,he-De/2,he+De/2,0,zt*.9,X,Wt,re,25)}}}_t(ce,Gt,0,.2,ee,Ft,0,zt*1.2,X,Wt,re,3),_t(ce,Gt,Ut-.2,Ut,ee,Ft,0,zt*1.2,X,Wt,re,5)}let gt=ye(k,.5),Nt=ye(k,.97),Kt=ye(k,.78);if(H){nt(x,0,1,gt,Nt,!0),nt(x,1,H,Nt,ye(k,.8));let Dt=.9;nt(et,H,C-Dt,ye(k,.95),Kt);for(let vt=0;vt<K;vt++){let It=x[vt],Lt=x[vt+1],ie=et[vt],pe=et[vt+1],Ut=Math.hypot(Lt[0]-It[0],Lt[1]-It[1]);if(Ut<.1)continue;let Tt=(Lt[1]-It[1])/Ut*O,$t=-(Lt[0]-It[0])/Ut*O;yt.quad(qt(ie[0],ie[1],C-Dt),qt(pe[0],pe[1],C-Dt),qt(Lt[0],Lt[1],C),qt(It[0],It[1],C),[Tt*.9,.42,-$t*.9],[0,J(C-Dt)],[Ut/Mt,J(C-Dt)],[Ut/Mt,J(C)],[0,J(C)],Kt)}for(let vt=0;vt<K;vt++){let It=x[vt],Lt=x[vt+1],ie=et[vt],pe=et[vt+1],Ut=Math.hypot(Lt[0]-It[0],Lt[1]-It[1]);if(Ut<.1)continue;let Tt=(Lt[1]-It[1])/Ut*O,$t=-(Lt[0]-It[0])/Ut*O;D.trim.quad(qt(It[0],It[1],H),qt(Lt[0],Lt[1],H),qt(pe[0],pe[1],H),qt(ie[0],ie[1],H),[0,-1,0],[0,0],[Ut/1.5,0],[Ut/1.5,.2],[0,.2],Qt(2760728)),D.trim.quad(qt(ie[0]+Tt*.03,ie[1]+$t*.03,H-.02),qt(pe[0]+Tt*.03,pe[1]+$t*.03,H-.02),qt(pe[0]+Tt*.03,pe[1]+$t*.03,H+.3),qt(ie[0]+Tt*.03,ie[1]+$t*.03,H+.3),[Tt,0,-$t],[0,0],[Ut/1.5,0],[Ut/1.5,.15],[0,.15],Qt(4864040));{let Ft=(Lt[0]-It[0])/Ut,Gt=(Lt[1]-It[1])/Ut,Wt=(re,ce,ee)=>qt(It[0]+Ft*re+Tt*ce,It[1]+Gt*re+$t*ce,ee);for(let re=.35;re<Ut-.3;re+=.5)_t(D.near,Wt,re-.06,re+.06,H-.17,H-.01,0,.44,[.36,.3,.24],[Ft,0,-Gt],[Tt,0,-$t],23)}}}else nt(x,0,1,gt,Nt,!0),nt(x,1,C,Nt,Kt);Q.quoins&&Yt(x,C,O),(s||Q.detail)&&pt(H?[[x,0,H],[et,H,C]]:[[x,0,C]],B,j,O,C)}function pt(x,C,B,k,j){let Q=Lv[C];if(!Q)return;let K=Math.max(jt,j+.1),O=D.detail,yt=Math.abs(B*13.7+j*3.1),H=[Qt(11024938),Qt(14200896),Qt(9067168),Qt(15261904),Qt(12081770)],et=[Qt(3820092),Qt(5913130),Qt(4081232),Qt(5917748),Qt(4864554),Qt(6960166)];for(let[J,G,nt]of x){let st=B;for(let X=0;X<J.length-1;X++){let[it,gt]=J[X],[Nt,Kt]=J[X+1],Dt=Math.hypot(Nt-it,Kt-gt);if(Dt<.1)continue;let vt=(Nt-it)/Dt,It=(Kt-gt)/Dt,Lt=It*k,ie=-vt*k;for(let pe of Q){let Ut=pe.y*K,Tt=Ut+pe.h*K/2,$t=Ut-pe.h*K/2;if(!($t<G+.2||Tt>nt-.15))for(let Ft=Math.floor((st-B)/Mt)-1;Ft*Mt+B<st+Dt+Mt;Ft++){let Gt=(Ft+pe.x)*Mt+B-st,Wt=pe.w*Mt/2;if(Gt-Wt<.45||Gt+Wt>Dt-.45)continue;let re=Zt(yt+Ft*7.1+pe.x*31+X*3.3),ce=it+vt*Gt,ee=gt+It*Gt,zt=(de,Me,Ae)=>qt(ce+vt*de+Lt*Me,ee+It*de+ie*Me,Ae),xe=[Lt,0,-ie];if(pe.door){let de=Wt+.25,Me=Tt+.12,Ae=.65;O.quad(zt(-de,.02,Me+.35),zt(de,.02,Me+.35),zt(de,Ae,Me),zt(-de,Ae,Me),[Lt*.5,.86,-ie*.5],[0,0],[1,0],[1,.3],[0,.3],Qt(6961704));for(let Ee of[-1,1])O.tri(zt(Ee*de,.02,Me+.35),zt(Ee*de,Ae,Me),zt(Ee*de,.02,Me-.3),[vt*Ee,0,-It*Ee],[0,0],[.2,0],[0,.2],Qt(3811870));{let Ee=[vt,0,-It],De=[.4,.33,.26],Qe=C==="stone"?Qt(11839632):De,he=C==="stone"?D.nearS:D.near;_t(D.near,zt,-Wt-.13,-Wt,.6,Tt,0,.12,De,Ee,xe,7),_t(D.near,zt,Wt,Wt+.13,.6,Tt,0,.12,De,Ee,xe,7),_t(he,zt,-Wt-.2,Wt+.2,Tt,Tt+.2,0,.13,Qe,Ee,xe,31),_t(D.nearS,zt,-Wt-.15,Wt+.15,0,.2,.05,.45,Qt(10129536),Ee,xe,15)}continue}{let de=C==="stone",Me=Qt(de?11576462:4863526),Ae=Math.atan2(It,vt),Ee=Wt+.14,De=.13;O.quad(zt(-Ee,De,$t-.16),zt(Ee,De,$t-.16),zt(Ee,De,$t-.02),zt(-Ee,De,$t-.02),xe,[0,0],[.2,0],[.2,.05],[0,.05],ye(Me,.75)),de&&O.quad(zt(-Ee-.06,.05,Tt+.02),zt(Ee+.06,.05,Tt+.02),zt(Ee+.06,.05,Tt+.2),zt(-Ee-.06,.05,Tt+.2),xe,[0,0],[.2,0],[.2,.05],[0,.05],ye(Me,.95))}{let de=C==="stone",Me=[vt,0,-It],Ae=de?.15:.09,Ee=de?.11:.08,De=de?Qt(11576462):[.42,.35,.28],Qe=de?D.nearS:D.near;_t(Qe,zt,-Wt-Ee,-Wt,$t-.02,Tt,0,Ae,De,Me,xe,7),_t(Qe,zt,Wt,Wt+Ee,$t-.02,Tt,0,Ae,De,Me,xe,7),_t(Qe,zt,-Wt-Ee,Wt+Ee,Tt,Tt+Ee,0,Ae,De,Me,xe,31),_t(D.nearS,zt,-Wt-.14,Wt+.14,$t-.16,$t-.02,0,.13,Qt(de?10523776:9076332),Me,xe,14)}if(!pe.arch){if(re<.8){let de=Wt*.95,Me=1.2+Zt(re*9.1)*.9,Ae=et[Math.floor(Zt(re*3.7)*6)];for(let Ee of[-1,1]){let De=Ee*(Wt+.04),Qe=Math.cos(Me),he=Math.sin(Me),Oe=De+Ee*de*Qe,Ce=.04+de*he,Le=[vt*Ee*he-Lt*Qe,0,-(It*Ee*he-ie*Qe)];for(let Re=0;Re<2;Re++){let Te=Re/2+.015,Ve=(Re+1)/2-.015,be=De+(Oe-De)*Te,ze=De+(Oe-De)*Ve,dn=.04+(Ce-.04)*Te+.005,ln=.04+(Ce-.04)*Ve+.005;O.quad(zt(be,dn,$t-.02),zt(ze,ln,$t-.02),zt(ze,ln,Tt+.02),zt(be,dn,Tt+.02),Le,[0,0],[.25,0],[.25,.5],[0,.5],ye(Ae,.62+.22*Zt(re*11.3+Re+Ee)))}O.quad(zt(Oe,Ce,$t-.02),zt(De,.04,$t-.02),zt(De,.04,Tt+.02),zt(Oe,Ce,Tt+.02),[-vt*Ee*he,0,It*Ee*he],[0,0],[.25,0],[.25,.5],[0,.5],ye(Ae,.7))}}if(re>.45&&$t>1.6){let de=Wt+.05,Me=$t-.05;O.box(ce+Lt*.14,ee+ie*.14,Me-.2,Me,de,.12,Math.atan2(It,vt),Qt(4863012),Qt(3811868),.5);let Ae=H[Math.floor(Zt(re*5.3)*5)];O.box(ce+Lt*.16,ee+ie*.16,Me,Me+.16,de*.92,.13,Math.atan2(It,vt),ye(Qt(3824170),.9),Ae,.5)}}}}st+=Dt}}}function _t(x,C,B,k,j,Q,K,O,yt,H,et,J=31){let G=ye(yt,.82),nt=(st,X)=>[st*.5,X*.5];J&1&&x.quad(C(B,O,j),C(k,O,j),C(k,O,Q),C(B,O,Q),et,nt(B,j),nt(k,j),nt(k,Q),nt(B,Q),yt),J&2&&x.quad(C(B,K,j),C(B,O,j),C(B,O,Q),C(B,K,Q),[-H[0],0,-H[2]],nt(0,j),nt(.1,j),nt(.1,Q),nt(0,Q),G),J&4&&x.quad(C(k,O,j),C(k,K,j),C(k,K,Q),C(k,O,Q),H,nt(0,j),nt(.1,j),nt(.1,Q),nt(0,Q),G),J&8&&x.quad(C(B,O,Q),C(k,O,Q),C(k,K,Q),C(B,K,Q),[0,1,0],nt(B,0),nt(k,0),nt(k,.1),nt(B,.1),ye(yt,1.08)),J&16&&x.quad(C(B,K,j),C(k,K,j),C(k,O,j),C(B,O,j),[0,-1,0],nt(B,0),nt(k,0),nt(k,.1),nt(B,.1),ye(yt,.5))}function Yt(x,C,B){let k=x.length-1;for(let j=0;j<k;j++){let Q=x[j],K=x[(j-1+k)%k],O=x[j+1],yt=[K[0]-Q[0],K[1]-Q[1]],H=[O[0]-Q[0],O[1]-Q[1]],et=Math.hypot(...yt),J=Math.hypot(...H);if(!(et<1.5||J<1.5||Math.abs((yt[0]*H[0]+yt[1]*H[1])/(et*J))>.5))for(let[G,nt,st,X]of[[yt,et,K,Q],[H,J,Q,O]]){let it=(X[1]-st[1])/nt*B,gt=-(X[0]-st[0])/nt*B,Nt=G[0]/nt,Kt=G[1]/nt,Dt=0;for(let vt=.6;vt<C-.3;vt+=.34,Dt++){let It=(Dt%2?.32:.6)*(.9+Zt(j+vt)*.2),Lt=Q[0]+it*.035,ie=Q[1]+gt*.035,pe=ye(Qt(14866112),.85+Zt(vt*7+j)*.25);D.masonry.quad(qt(Lt,ie,vt),qt(Lt+Nt*It,ie+Kt*It,vt),qt(Lt+Nt*It,ie+Kt*It,vt+.3),qt(Lt,ie,vt+.3),[it,0,-gt],[0,vt/2],[It/2,vt/2],[It/2,(vt+.3)/2],[0,(vt+.3)/2],pe);let Ut=(Tt,$t,Ft)=>qt(Q[0]+Nt*Tt+it*$t,Q[1]+Kt*Tt+gt*$t,Ft);_t(D.nearS,Ut,0,It,vt+.01,vt+.29,0,.07,pe,[Nt,0,-Kt],[it,0,-gt],29)}}}}function xt(x){let[C,B]=x.c,[k,j]=x.u,Q=-j,K=k,O=(Ut,Tt,$t)=>qt(C+k*Ut+Q*Tt,B+j*Ut+K*Tt,$t),yt=D[x.mat],H=x.mat==="clay"?2.6:2.2,et=x.seed??0,J=x.eave+x.rise,G=x.oe??.5,nt=x.og??.3,st=x.eave-x.rise*G/x.b,X=x.b+G,it=x.a+nt,gt=Math.hypot(X,J-st),Nt=ye(x.tint,.8),Kt=x.tint,Dt=x.hip?Math.max(0,it-X):it,vt=Math.max(1,Math.min(6,Math.round(it/2.2))),It=x.sag??0,Lt=Ut=>J-It*Math.sin(Math.PI*Ut),ie=Ut=>st-It*.35*Math.sin(Math.PI*Ut);for(let Ut of[1,-1]){for(let Tt=0;Tt<vt;Tt++){let $t=Tt/vt,Ft=(Tt+1)/vt,Gt=-it+2*it*$t,Wt=-it+2*it*Ft,re=Gt*Dt/it,ce=Wt*Dt/it,ee=.86+.28*Zt(et*3.7+Tt*5.1+Ut),zt=.94+.12*Zt(et+Tt*1.9-Ut),xe=[Nt[0]*ee*zt,Nt[1]*ee,Nt[2]*ee/zt],de=[Kt[0]*ee*zt,Kt[1]*ee,Kt[2]*ee/zt];yt.quad(O(Gt,Ut*X,ie($t)),O(Wt,Ut*X,ie(Ft)),O(ce,0,Lt(Ft)),O(re,0,Lt($t)),null,[Gt/H,0],[Wt/H,0],[ce/H,gt/H],[re/H,gt/H],xe,xe,de,de)}if(D.trim.quad(O(-it,Ut*X,st),O(it,Ut*X,st),O(it,Ut*X,st-.22),O(-it,Ut*X,st-.22),[Q*Ut,0,-K*Ut],[0,0],[2*it/1.5,0],[2*it/1.5,.15],[0,.15],Qt(4864556)),X-x.b>.12){let Tt=[Q*Ut*.25,-.97,-K*Ut*.25];for(let Wt=0;Wt<vt;Wt++){let re=Wt/vt,ce=(Wt+1)/vt,ee=-it+2*it*re,zt=-it+2*it*ce,xe=ie(re)-.2,de=ie(ce)-.2;D.near.quad(O(ee,Ut*(x.b-.05),x.eave-.2),O(zt,Ut*(x.b-.05),x.eave-.2),O(zt,Ut*X,de),O(ee,Ut*X,xe),Tt,[0,0],[1,0],[1,.3],[0,.3],[.2,.16,.13])}let $t=(Wt,re,ce)=>O(Wt,Ut*re,ce),Ft=[k,0,-j],Gt=[0,-1,0];for(let Wt=-it+.3;Wt<it-.25;Wt+=.6){let re=(Wt+it)/(2*it),ce=ie(re)-.2,ee=x.eave-.22-It*.4;D.near.quad($t(Wt-.05,x.b,ee-.1),$t(Wt+.05,x.b,ee-.1),$t(Wt+.05,X-.05,ce-.12),$t(Wt-.05,X-.05,ce-.12),Gt,[0,0],[.1,0],[.1,.3],[0,.3],[.24,.19,.15]);for(let zt of[-1,1])D.near.quad($t(Wt+zt*.05,x.b,ee-.1),$t(Wt+zt*.05,X-.05,ce-.12),$t(Wt+zt*.05,X-.05,ce-.02),$t(Wt+zt*.05,x.b,ee),[k*zt,0,-j*zt],[0,0],[.1,0],[.1,.3],[0,.3],[.3,.24,.19])}}}if(x.tint[0]>5){let Ut=ye(x.tint,1),Tt=[x.tint[0],x.tint[1]*.85,x.tint[2]*.85],$t=(Ft,Gt)=>[[Ft-.55,Gt+(J-st)*(.55/X)+.04],[Ft+.12,Gt+.26],[Ft+.3,Gt-.02],[Ft+.12,Gt-.32],[Ft-.25,Gt-.36]];for(let Ft of[1,-1])for(let Gt=0;Gt<vt;Gt++){let Wt=Gt/vt,re=(Gt+1)/vt,ce=-it+2*it*Wt,ee=-it+2*it*re,zt=$t(X,ie(Wt)),xe=$t(X,ie(re));for(let de=0;de<zt.length-1;de++){let Me=[O(ce,Ft*zt[de][0],zt[de][1]),O(ee,Ft*xe[de][0],xe[de][1]),O(ee,Ft*xe[de+1][0],xe[de+1][1]),O(ce,Ft*zt[de+1][0],zt[de+1][1])],Ae=zt[de+1][0]-zt[de][0],Ee=zt[de+1][1]-zt[de][1],De=Math.hypot(Ae,Ee)||1,Qe=-Ee/De,he=Ae/De;yt.quad(...Me,[Q*Ft*Qe,he,-K*Ft*Qe],[ce/H,0],[ee/H,0],[ee/H,.05],[ce/H,.05],Ut)}}if(x.hip)for(let Ft of[1,-1]){let Gt=$t(it,st);for(let Wt=0;Wt<Gt.length-1;Wt++){let re=Gt[Wt+1][0]-Gt[Wt][0],ce=Gt[Wt+1][1]-Gt[Wt][1],ee=Math.hypot(re,ce)||1,zt=-ce/ee,xe=re/ee;yt.quad(O(Ft*Gt[Wt][0],-X,Gt[Wt][1]),O(Ft*Gt[Wt][0],X,Gt[Wt][1]),O(Ft*Gt[Wt+1][0],X,Gt[Wt+1][1]),O(Ft*Gt[Wt+1][0],-X,Gt[Wt+1][1]),[k*Ft*zt,xe,-j*Ft*zt],[-X/H,0],[X/H,0],[X/H,.05],[-X/H,.05],Ut)}}if(Dt>.3){let Ft=[[-.6,-.28],[-.36,.14],[0,.3],[.36,.14],[.6,-.28]];for(let Gt=0;Gt<vt;Gt++){let Wt=Gt/vt,re=(Gt+1)/vt,ce=(-it+2*it*Wt)*Dt/it,ee=(-it+2*it*re)*Dt/it;for(let zt=0;zt<Ft.length-1;zt++){let xe=Ft[zt+1][0]-Ft[zt][0],de=Ft[zt+1][1]-Ft[zt][1],Me=Math.hypot(xe,de),Ae=-de/Me,Ee=xe/Me;yt.quad(O(ce,Ft[zt+1][0],Lt(Wt)+Ft[zt+1][1]),O(ee,Ft[zt+1][0],Lt(re)+Ft[zt+1][1]),O(ee,Ft[zt][0],Lt(re)+Ft[zt][1]),O(ce,Ft[zt][0],Lt(Wt)+Ft[zt][1]),[Q*Ae,Ee,-K*Ae],[ce/H,1.2],[ee/H,1.2],[ee/H,1.3],[ce/H,1.3],Tt)}}}}if(x.hip){let Ut=Math.hypot(it-Dt,J-st);for(let $t of[1,-1])yt.tri(O($t*it,-X,st),O($t*it,X,st),O($t*Dt,0,J),null,[-X/H,0],[X/H,0],[0,Ut/H],Nt,Nt,Kt);let Tt=ye(x.tint,.62);if(x.tint[0]<5)for(let $t of[1,-1])for(let Ft of[1,-1]){let Gt=O($t*Dt,0,J+.08),Wt=O($t*it,Ft*X,st+.06),re=[Q*.12,0,-K*.12];yt.quad([Gt[0]-re[0],Gt[1],Gt[2]-re[2]],[Gt[0]+re[0],Gt[1],Gt[2]+re[2]],[Wt[0]+re[0],Wt[1],Wt[2]+re[2]],[Wt[0]-re[0],Wt[1],Wt[2]-re[2]],null,[0,.1],[.1,.1],[.1,.2],[0,.2],Tt)}}else for(let Ut of[1,-1]){let Tt=D[x.wall],$t=Ut*x.a,Ft=.56;Tt.tri(O($t,-x.b,x.eave),O($t,x.b,x.eave),O($t,0,J-.05),[k*Ut,0,-j*Ut],[0,Ft],[2*x.b/Mt,Ft],[x.b/Mt,Math.min(.98,Ft+(J-x.eave)/jt)],x.gable,x.gable,ye(x.gable,1.05));for(let Gt of[1,-1])D.trim.quad(O(Ut*it,Gt*X,st),O(Ut*it,0,J),O(Ut*it,0,J-.25),O(Ut*it,Gt*X,st-.25),[k*Ut,0,-j*Ut],[0,0],[1,0],[1,.1],[0,.1],Qt(4075556))}if(Dt>.3){let Ut=ye(x.tint,.62);for(let Tt=0;Tt<vt;Tt++){let $t=Tt/vt,Ft=(Tt+1)/vt,Gt=(-it+2*it*$t)*Dt/it,Wt=(-it+2*it*Ft)*Dt/it;for(let re of[1,-1])yt.quad(O(Gt,0,Lt($t)+.12),O(Wt,0,Lt(Ft)+.12),O(Wt,re*.22,Lt(Ft)-.06),O(Gt,re*.22,Lt($t)-.06),null,[0,.1],[(Wt-Gt)/H,.1],[(Wt-Gt)/H,.18],[0,.18],Ut)}if(x.tint[0]<5){let Tt=x.mat==="clay"?[.3,.12,.065]:[.11,.105,.1],$t=[[-.2,-.04],[-.15,.08],[0,.15],[.15,.08],[.2,-.04]];for(let Ft=-Dt;Ft<Dt-.05;Ft+=.42){let Gt=Math.min(Dt,Ft+.44),Wt=(Ft+it)/(2*it),re=(Gt+it)/(2*it),ce=.85+.3*Zt(Ft*3.1+et),ee=Lt(Wt)+.1,zt=Lt(re)+.08,xe=ye(Tt,ce);for(let de=0;de<$t.length-1;de++){let[Me,Ae]=$t[de],[Ee,De]=$t[de+1],Qe=Ee-Me,he=De-Ae,Oe=Math.hypot(Qe,he),Ce=-he/Oe,Le=Qe/Oe;D.nearS.quad(O(Ft,Me*1.08,ee+Ae*1.08),O(Gt,Me,zt+Ae),O(Gt,Ee,zt+De),O(Ft,Ee*1.08,ee+De*1.08),[Q*Ce,Le,-K*Ce],[Ft,0],[Gt,0],[Gt,.2],[Ft,.2],xe)}for(let de=0;de<$t.length-1;de++){let[Me,Ae]=$t[de],[Ee,De]=$t[de+1];D.nearS.tri(O(Ft,Me*1.08,ee+Ae*1.08),O(Ft,Ee*1.08,ee+De*1.08),O(Ft,0,ee-.05),[-k,0,j],[0,0],[.1,0],[.05,.1],ye(xe,.4))}}}}let pe=Ut=>J-(J-x.eave)*Ut/x.b;for(let Ut of x.dormers||[]){let{s:Tt,side:$t}=Ut,Ft=.75,Gt=x.b*.72,Wt=pe(Gt)-.1,re=Wt+1.15,ce=re+.62;if(ce>J-.3)continue;let ee=(J-ce)*x.b/(J-x.eave),zt=(J-re)*x.b/(J-x.eave),xe=(Me,Ae,Ee)=>O(Tt+Me,$t*Ae,Ee),de=Rv(x.gable,[.3,.25,.2],.25);D.trim.quad(xe(-Ft,Gt,Wt),xe(Ft,Gt,Wt),xe(Ft,Gt,re),xe(-Ft,Gt,re),[Q*$t,0,-K*$t],[0,0],[1,0],[1,.7],[0,.7],de),D.trim.tri(xe(-Ft,Gt,re),xe(Ft,Gt,re),xe(0,Gt,ce),[Q*$t,0,-K*$t],[0,0],[1,0],[.5,.4],de),D.glow.quad(xe(-Ft*.55,Gt+.02,Wt+.2),xe(Ft*.55,Gt+.02,Wt+.2),xe(Ft*.55,Gt+.02,re-.15),xe(-Ft*.55,Gt+.02,re-.15),[Q*$t,0,-K*$t],[0,0],[.1,0],[.1,.1],[0,.1],[.9,.55,.22]);for(let Me of[1,-1])D.trim.tri(xe(Me*Ft,Gt,Wt),xe(Me*Ft,Gt,re),xe(Me*Ft,zt,re),[k*Me,0,-j*Me],[0,0],[0,.5],[.8,.5],ye(de,.8));for(let Me of[1,-1])yt.quad(xe(Me*(Ft+.18),Gt+.18,re-.1),xe(0,Gt+.18,ce+.04),xe(0,ee,ce+.04),xe(Me*(Ft+.18),ee,re-.1),null,[0,0],[.4,0],[.4,.6],[0,.6],ye(x.tint,.92))}for(let Ut of x.chimneys||[]){let Tt=Ut.t,$t=pe(Math.abs(Tt))-.6,Ft=J+.9+Ut.up,Gt=Ut.big?.7:.42,Wt=C+k*Ut.s+Q*Tt,re=B+j*Ut.s+K*Tt;D.masonry.box(Wt,re,$t,Ft,Gt,Gt*.8,Math.atan2(j,k),Qt(11839638),Qt(3814448),1.6),D.masonry.box(Wt,re,Ft,Ft+.14,Gt+.08,Gt*.8+.08,Math.atan2(j,k),Qt(9076848),Qt(2499102),1.6);{let ce=1+Math.floor(Zt(Wt*1.3+re*.7)*(Ut.big?3:2)),ee=[Qt(9062962),Qt(8012852),Qt(10115642)][Math.floor(Zt(Wt+re)*3)];for(let zt=0;zt<ce;zt++){let xe=ce===1?0:(zt/(ce-1)-.5)*Gt*1.1,de=Wt+k*xe,Me=re+j*xe,Ae=.3+Zt(zt*7.7+Wt)*.35,Ee=.1+Zt(zt*3.3+re)*.04,De=Ft+.14;for(let Qe=0;Qe<6;Qe++){let he=Qe/6*Math.PI*2,Oe=(Qe+1)/6*Math.PI*2,Ce=(he+Oe)/2,Le=(Re,Te,Ve)=>qt(de+Math.cos(Re)*Ve,Me+Math.sin(Re)*Ve,Te);D.near.quad(Le(he,De,Ee*1.15),Le(Oe,De,Ee*1.15),Le(Oe,De+Ae,Ee),Le(he,De+Ae,Ee),[Math.cos(Ce),.1,-Math.sin(Ce)],[0,0],[.1,0],[.1,.3],[0,.3],ee,ee,ye(ee,.7),ye(ee,.7)),D.near.tri(Le(he,De+Ae,Ee),Le(Oe,De+Ae,Ee),qt(de,Me,De+Ae-.05),[0,1,0],[0,0],[.1,0],[.05,.1],[.02,.018,.016])}}}S.push({x:Wt,y:re,z:Ft+.2+_i,owner:ct?.id,dark:!!Ut.big})}}function Xt(x,C,B,k,j={}){let Q=j.sides||14,K=D.masonry,O=Math.min(0,ct?.drop??0)-.5,yt=j.tint||wt;for(let H=0;H<Q;H++){let et=H/Q*Math.PI*2,J=(H+1)/Q*Math.PI*2,G=(et+J)/2,nt=(X,it,gt=1)=>qt(x+Math.cos(X)*B*gt,C+Math.sin(X)*B*gt,it),st=B*2*Math.PI/Q/3;if(K.quad(nt(et,O),nt(J,O),nt(J,k),nt(et,k),[Math.cos(G),0,-Math.sin(G)],[H*st,O/3],[(H+1)*st,O/3],[(H+1)*st,k/3],[H*st,k/3],ye(yt,.55),ye(yt,.55),yt,yt),j.slits&&H%3===0)for(let X of j.slits)D.glow.quad(nt(G-.04,X,1.01),nt(G+.04,X,1.01),nt(G+.04,X+1.1,1.01),nt(G-.04,X+1.1,1.01),[Math.cos(G),0,-Math.sin(G)],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}if(j.cone){let H=j.cone,et=1.18,J=j.coneMat||"slate",G=j.coneTint||[.6,.6,.66];for(let nt=0;nt<Q;nt++){let st=nt/Q*Math.PI*2,X=(nt+1)/Q*Math.PI*2;D[J].tri(qt(x+Math.cos(st)*B*et,C+Math.sin(st)*B*et,k-.3),qt(x+Math.cos(X)*B*et,C+Math.sin(X)*B*et,k-.3),qt(x,C,k+H),null,[nt*.6,0],[(nt+1)*.6,0],[(nt+.5)*.6,H/2],ye(G,.8),ye(G,.8),G)}D.trim.box(x,C,k+H,k+H+1.2,.05,.05,0,Qt(2762274))}else{K.box(x,C,k,k+.3,B+.35,B+.35,0,Qt(11576464),Qt(9076848),1.6);let H=Math.max(8,Math.round(B*2*Math.PI/1.9));for(let et=0;et<H;et+=2){let J=et/H*Math.PI*2;K.box(x+Math.cos(J)*(B+.05),C+Math.sin(J)*(B+.05),k+.3,k+1.5,.45,.35,J+Math.PI/2,ye(yt,.95),ye(yt,.8),1.6)}}}let oe=(x,C,B,k,j,Q="lamp")=>_.push({x,y:C,z:B+_i,c:k,s:j,kind:Q,owner:ct?.id});function ae(x,C,B,k){let[j,Q]=C.u,K=-Q,O=j,yt=(et,J)=>[C.c[0]+j*et+K*J,C.c[1]+Q*et+O*J],H=Zt(k*2.2)<.5?1:-1;if(x==="tavern"){let[et,J]=yt(C.a*.6,H*(C.b+.1)),[G,nt]=yt(C.a*.6,H*(C.b+1.4));D.trim.quad(qt(et,J,3.25),qt(G,nt,3.25),qt(G,nt,3.33),qt(et,J,3.33),[j,0,-Q],[0,0],[.5,0],[.5,.05],[0,.05],Qt(1709844));let[st,X]=yt(C.a*.6,H*(C.b+1));D.trim.box(st,X,2.25,3.2,.04,.45,Math.atan2(Q,j),Qt(6965802),Qt(6965802),.5),D.glow.box(st,X,2.4,2.75,.06,.2,Math.atan2(Q,j),[.8,.6,.15]);let[it,gt]=yt(-C.a*.3,H*(C.b+.35));D.glow.box(it,gt,2.4,2.75,.13,.13,0,[1.4,.9,.4]),oe(it,gt,2.6,[1,.62,.3],4.5);let[Nt,Kt]=yt(-C.a*.1,H*(C.b+.8));D.trim.box(Nt,Kt,0,.45,1.2,.2,Math.atan2(Q,j),Qt(5914672),Qt(8018496),.6)}else if(x==="smithy"){let[et,J]=yt(C.a*.2,H*(C.b+.05)),G=(X,it,gt)=>{let[Nt,Kt]=yt(C.a*.2+X,H*(C.b+it));return qt(Nt,Kt,gt)};D.glow.quad(G(-1.1,.06,.2),G(1.1,.06,.2),G(1.1,.06,1.9),G(-1.1,.06,1.9),[K*H,0,-O*H],[0,0],[0,0],[0,0],[0,0],[1.6,.55,.12],[1.6,.55,.12],[.5,.15,.03],[.5,.15,.03]),D.clay.quad(G(-2,-.1,2.9),G(2,-.1,2.9),G(2,2.2,2.2),G(-2,2.2,2.2),null,[0,1],[1.5,1],[1.5,0],[0,0],[.9,.75,.62]);for(let X of[-1.9,1.9]){let[it,gt]=yt(C.a*.2+X,H*(C.b+2.1));D.trim.box(it,gt,0,2.25,.09,.09,0,Qt(4864040))}let[nt,st]=yt(C.a*.2+1.2,H*(C.b+1.4));D.masonry.box(nt,st,0,.55,.3,.2,.3,Qt(3814964)),oe(et,J,1,[1,.45,.12],6,"forge")}else if(x==="mill"){let et=null,J=1e9;for(let Nt of o.waterLines||[])for(let Kt=0;Kt<Nt.p.length-1;Kt++){let Dt=zn(C.c[0],C.c[1],...Nt.p[Kt],...Nt.p[Kt+1]);Dt<J&&(J=Dt,et=[...Nt.p[Kt],...Nt.p[Kt+1]])}let G=et&&Math.sign(((et[0]+et[2])/2-C.c[0])*K+((et[1]+et[3])/2-C.c[1])*O)||1,[nt,st]=yt(0,G*(C.b+.7)),X=2.6,it=Math.atan2(Q,j),gt=Math.max(1.2,X-.6+Math.min(0,ct.drop));if(J<30&&et&&d.carve){let Nt=(Ft,Gt)=>{let Wt=null,re=1e9;for(let ce of o.waterLines||[])if(ce.k!=="leat")for(let ee=0;ee<ce.p.length-1;ee++){let[zt,xe]=ce.p[ee],[de,Me]=ce.p[ee+1],Ae=de-zt,Ee=Me-xe,De=Ae*Ae+Ee*Ee||1,Qe=ti(((Ft-zt)*Ae+(Gt-xe)*Ee)/De,0,1),he=zt+Ae*Qe,Oe=xe+Ee*Qe,Ce=Math.hypot(Ft-he,Gt-Oe);Ce<re&&(re=Ce,Wt=[he,Oe])}return Wt},[Kt,Dt]=yt(0,G*(C.b+1)),vt=C.a+3,It=[Kt-j*vt,Dt-Q*vt],Lt=[Kt+j*vt,Dt+Q*vt],ie=Nt(...It),pe=Nt(...Lt);if(ie&&pe){let Ft=[ie,It,[Kt-j*2,Dt-Q*2],[Kt+j*2,Dt+Q*2],Lt,pe];d.carve(Ft,2,1.4,1.2),o.waterLines.push({k:"leat",w:2.4,p:Ft})}let Ut=ct.z,Tt=u(nt,st)-Ut,$t=Math.max(Tt+X-.1,.9);R.push({x:nt,y:st,z:$t+_i,ang:it,R:X,owner:ct?.id}),D.trim.box(nt,st,$t-.3,$t+.3,.3,.6,it,Qt(3812384));return}if(J>=30)return;for(let Nt=0;Nt<12;Nt++){let Kt=Nt/12*Math.PI*2,Dt=Math.cos(Kt),vt=Math.sin(Kt);D.trim.box(nt+j*Dt*X,st+Q*Dt*X,gt+vt*X-.08,gt+vt*X+.5,.55,.06,it+Math.PI/2,Qt(5915696)),D.trim.box(nt+j*Dt*X*.5,st+Q*Dt*X*.5,gt+vt*X*.5-.05,gt+vt*X*.5+.05,X*.5,.05,it,Qt(4864040))}D.trim.box(nt,st,gt-.3,gt+.3,.3,.6,it,Qt(3812384))}else if(x==="manor"){let[et,J]=yt(C.a,H*C.b);Xt(et,J,2.2,B+3.5,{cone:5.5,sides:12,coneTint:[.55,.56,.62],slits:[3,6]})}else if(x==="hall"||x==="barn"){let et=(J,G,nt)=>{let[st,X]=yt(J,H*(C.b+G));return qt(st,X,nt)};D.trim.quad(et(-1.4,.05,0),et(1.4,.05,0),et(1.4,.05,Math.min(3.2,B-.4)),et(-1.4,.05,Math.min(3.2,B-.4)),[K*H,0,-O*H],[0,0],[1.5,0],[1.5,1.5],[0,1.5],Qt(3812384))}}let le=(x,C)=>x==="timber"?dt(Jt,Zt(C*2.2)):x==="stone"?dt(ve,Zt(C)):dt(ue,Zt(C*3.1)),me=x=>C=>Zt(C*x),Fe={cottage:{kind:x=>me(1)(x)<.62?"timber":me(1.9)(x)<.6?"stone":"plank",mat:x=>me(4.4)(x)<.3?"slate":"clay",eave:x=>3.4+me(5.1)(x)*1.6,pitch:50,hip:x=>me(7.3)(x)<.2,dormers:!0,chimney:!0},townhouse:{kind:x=>me(1)(x)<.8?"timber":"stone",mat:x=>me(4.4)(x)<.35?"slate":"clay",eave:x=>6.2+me(5.1)(x)*1.2,pitch:56,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},hall:{kind:x=>me(1)(x)<.5?"plank":"stone",mat:x=>me(4.4)(x)<.4?"slate":"clay",eave:x=>3.8+me(5.1)(x)*.8,pitch:54,hip:x=>me(7.3)(x)<.5},barn:{kind:()=>"plank",mat:x=>me(4.4)(x)<.3?"slate":"clay",eave:x=>3.2+me(5.1)(x)*.8,pitch:52,hip:x=>me(7.3)(x)<.6},manor:{kind:()=>"stone",mat:x=>me(4.4)(x)<.6?"slate":"clay",eave:x=>6.4+me(5.1)(x),pitch:52,hip:x=>me(7.3)(x)<.6,dormers:!0,chimney:!0},tavern:{kind:()=>"timber",mat:()=>"clay",eave:x=>5.8+me(5.1)(x)*.8,pitch:54,hip:()=>!1,dormers:!0,chimney:!0,jetty:!0},smithy:{kind:()=>"stone",mat:x=>me(4.4)(x)<.5?"slate":"clay",eave:()=>3,pitch:44,hip:()=>!1},mill:{kind:x=>me(1)(x)<.6?"stone":"timber",mat:()=>"clay",eave:x=>5+me(5.1)(x),pitch:52,hip:()=>!1},shed:{kind:x=>me(1)(x)<.6?"plank":me(1.9)(x)<.6?"timber":"stone",mat:x=>me(4.4)(x)<.25?"slate":"clay",eave:x=>2.3+me(5.1)(x),pitch:42,hip:()=>!1}},Ge={market(x,C){let[B,k]=x.u,j=-k,Q=B,K=(H,et)=>[x.c[0]+B*H+j*et,x.c[1]+k*H+Q*et];D.masonry.box(x.c[0],x.c[1],-.3,.35,x.a+.4,x.b+.4,Math.atan2(k,B),Qt(11576464),Qt(12629152),2);let O=2*x.a/Math.max(2,Math.round(x.a/2));for(let H=-x.a;H<=x.a+.01;H+=O)for(let et of[-x.b,x.b]){let[J,G]=K(H,et);D.trim.box(J,G,.35,3.6,.17,.17,Math.atan2(k,B),Qt(4864040))}xt({c:x.c,u:x.u,a:x.a,b:x.b,eave:3.6,rise:Math.min(x.b*1.3,6),hip:!0,mat:"clay",tint:dt(z,Zt(C)),wall:"timber",gable:wt,oe:.7,og:.6,seed:C,sag:.1});let yt=[[1.2,.5,.35],[.4,.5,.75],[.9,.8,.45],[.4,.6,.4]];for(let H=0;H<4;H++){let[et,J]=K((H-1.5)*x.a*.45,(Zt(C+H)-.5)*x.b);D.trim.box(et,J,.35,1.2,.8,.45,Math.atan2(k,B),Qt(6966324),ye(yt[H],.6))}},windmill(x,C){let[B,k]=x.c,j=3.2,Q=11;Xt(B,k,j,Q,{cone:3.2,sides:10,coneTint:[.62,.5,.42],coneMat:"clay",slits:[3,7]});let K=Zt(C)*6.28,O=Math.cos(K),yt=Math.sin(K),H=B+O*(j+.6),et=k+yt*(j+.6),J=Q+.9;D.trim.box(H,et,J-.35,J+.35,.4,.35,K,Qt(3812384));for(let G=0;G<4;G++){let nt=G*Math.PI/2+.4,st=Math.cos(nt),X=Math.sin(nt);for(let it=.6;it<8.5;it+=.5)D.trim.box(H-yt*st*it,et+O*st*it,J+X*it-.06,J+X*it+.06,.06,it>2?.8:.08,K,Qt(5916726))}},watchtower(x){let[C,B]=x.c,k=Math.atan2(x.u[1],x.u[0]),j=15;D.masonry.box(C,B,Math.min(0,ct.drop)-.5,j,2.4,2.4,k,wt,Qt(9076848),3),D.masonry.box(C,B,j,j+.4,2.8,2.8,k,Qt(11576464),Qt(9076848),3);for(let[Q,K]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])D.masonry.box(C+Math.cos(k)*Q*2.5-Math.sin(k)*K*2.5,B+Math.sin(k)*Q*2.5+Math.cos(k)*K*2.5,j+.4,j+1.6,.4,.4,k,ye(wt,.95),ye(wt,.8),3);oe(C,B,j+1,[1,.6,.3],5)},wizard(x){let[C,B]=x.c;Xt(C,B,3.4,20,{cone:11,sides:16,coneTint:[.42,.42,.55],slits:[4,9,14,18],tint:Qt(13616824)}),Xt(C+3.2,B+1.2,1.4,14,{cone:5,sides:10,coneTint:[.42,.42,.55]}),oe(C,B,18.5,[.55,.7,1.4],6,"magic")},well(x){let[C,B]=x.c;for(let k=0;k<10;k++){let j=k/10*Math.PI*2;D.masonry.box(C+Math.cos(j)*.95,B+Math.sin(j)*.95,-.2,.85,.32,.2,j+Math.PI/2,ye(wt,.8+Zt(k)*.3),Qt(10129020),1)}for(let k of[-1,1])D.trim.box(C+k*1,B,0,2.3,.08,.08,0,Qt(4864040));D.trim.box(C,B,2,2.1,1.1,.05,0,Qt(3812384));for(let k of[-1,1])D.clay.quad(qt(C-1.3,B+k*.9,2.1),qt(C+1.3,B+k*.9,2.1),qt(C+1.3,B,2.7),qt(C-1.3,B,2.7),null,[0,0],[1,0],[1,.5],[0,.5],[1.1,.85,.7]);D.trim.quad(qt(C-.75,B-.75,.6),qt(C+.75,B-.75,.6),qt(C+.75,B+.75,.6),qt(C-.75,B+.75,.6),[0,1,0],[0,0],[0,0],[0,0],[0,0],Qt(658444))},stones(x,C){let[B,k]=x.c,j=9,Q=6.5;for(let K=0;K<j;K++){let O=K/j*Math.PI*2+Zt(C+K)*.2,yt=2.2+Zt(C*3+K)*1.6,H=B+Math.cos(O)*Q,et=k+Math.sin(O)*Q;D.masonry.box(H,et,-.4,yt,.55,.32,O+Math.PI/2+(Zt(K)-.5)*.3,ye(Qt(10131084),.8+Zt(K*7)*.3),Qt(6973022),1.5),D.glow.box(H-Math.cos(O)*.34,et-Math.sin(O)*.34,yt*.4,yt*.7,.12,.02,O+Math.PI/2,[.15,.3,.6])}D.masonry.box(B,k,-.3,.9,1.4,.7,Zt(C)*3,Qt(9078396),Qt(6973022),1.5),oe(B,k,1.2,[.45,.65,1.3],7,"magic")},lantern(x){let[C,B]=x.c;D.trim.box(C,B,0,3.1,.07,.07,0,Qt(1973274)),D.trim.box(C+.35,B,3,3.06,.38,.03,0,Qt(1973274)),D.glow.box(C+.62,B,2.55,2.9,.11,.11,0,[1.5,1,.45]),oe(C+.62,B,2.7,[1,.66,.32],5)}},mt={shed:[1.6,2.6,1.4,1.3],cottage:[2.8,2.4,2.4,1.2],townhouse:[3.2,1.4,3,1],barn:[5.5,3,4,1.5],hall:[7,4,3.6,1],manor:[7,3,5,1.5],tavern:[5,2,3.4,.8],smithy:[3,1,2.6,.6],mill:[4,1.5,3.2,.8],market:[6,2,3.5,1],windmill:[3.4,0,3.4,0],watchtower:[2.8,0,2.8,0],wizard:[4.5,0,4.5,0],well:[1.3,0,1.3,0],stones:[7.5,0,7.5,0],lantern:[.8,0,.8,0]},fe=(x,C,B)=>{let[k,j,Q,K]=mt[x];return[k+C*j,Q+B*K]};function Ot(x,C,B,k,j,Q,K,O){let yt=Math.cos(j),H=Math.sin(j),et=Math.abs(B*3.7+k*1.3)+1,J=[[-Q,-K],[Q,-K],[Q,K],[-Q,K],[-Q,-K]].map(([pe,Ut])=>[B+yt*pe-H*Ut,k+H*pe+yt*Ut]),G={c:[B,k],u:[yt,H],a:Q,b:K};if(U(x,C,B,k,Math.hypot(Q,K)+(C==="windmill"?7:0),J,O),Ge[C])return Ge[C](G,et),kt({rings:[J]});let nt=Fe[C]||Fe.cottage,st=nt.kind(et),X=le(st,et),it=nt.mat(et),gt=nt.eave(et),Nt=Ro(C,B,k,et,it,dt(it==="clay"?z:w,Zt(et*6.6))),Kt=Nt.mat,Dt=Nt.rtint;ne(J,gt,st,X,Zt(et)*Mt,{jetty:nt.jetty&&st==="timber"&&gt>5,quoins:s&&st==="stone"&&C!=="shed"});let vt=Ci(nt.pitch+Zt(et*6.2)*8+(Nt.thatch?6:0)),It=Math.min(K*Math.tan(vt),7.5),Lt=nt.dormers&&Q>3&&Zt(et*2.1)<.5?[{s:(Zt(et*4.4)-.5)*Q*.6,side:Zt(et*3.3)<.5?1:-1}]:[],ie=C==="smithy"?[{s:-Q+.8,t:0,up:1.2,big:!0}]:nt.chimney&&Zt(et*8.1)<.8?[{s:(Zt(et*9.1)<.5?1:-1)*(Q-.4),t:0,up:Zt(et)*.5}]:[];return xt({c:[B,k],u:[yt,H],a:Q,b:K,eave:gt,rise:It,hip:nt.hip(et)||Nt.thatch&&Zt(et*4.1)<.4,mat:Kt,tint:Dt,wall:st,gable:X,oe:Nt.thatch?.7:C==="shed"?.3:.45,og:.28,seed:et,sag:s?.05+Zt(et*8.8)*.15:.05,dormers:Lt,chimneys:ie}),ae(C,G,gt,et),kt({rings:[J]})}function te(x,C,B,k,j,Q,K,O,yt){let H=Zt(yt*6.3)<.5?1:-1,et=ti(x.a*.3,1.5,2.6),J=ti((Zt(yt*7.9)-.5)*2*(x.a-et),-(x.a-et-.3),x.a-et-.3),[G,nt]=x.u,st=-nt,X=G,it=(vt,It)=>[x.c[0]+G*vt+st*It,x.c[1]+nt*vt+X*It],gt=1.3+Zt(yt*8.3)*1.9;for(let vt=J-et-.5;vt<=J+et+.5&&gt;vt+=1)for(let It=x.b+.6;It<=x.b+gt+.8;It+=1){let[Lt,ie]=it(vt,H*It);if(v.at(Lt,ie)){gt=0;break}}let Nt=null;gt&&(Nt=[it(J-et,H*(x.b-.3)),it(J+et,H*(x.b-.3)),it(J+et,H*(x.b+gt)),it(J-et,H*(x.b+gt)),it(J-et,H*(x.b-.3))],ne(Nt,C,j,Q,0,{quoins:s&&j==="stone"}),v.fill([Nt.slice(0,-1)]),I.fill([Nt.slice(0,-1)]));let Kt=Math.min(et*Math.tan(k),B*.82),Dt=(x.b+gt)/2;return xt({c:it(J,H*Dt),u:[st*H,X*H],a:Dt,b:et,eave:C,rise:Kt,hip:!1,mat:K,tint:ye(O,.96),wall:j,gable:ye(Q,.95),oe:.35,og:gt?.3:.12,seed:yt+5,sag:0}),Nt}function Se(x,C,B,k,j,Q,K){let O=Zt(K*2.7)<.5?1:-1,yt=1.9+Zt(K*3.9)*.9,H=x.a*(.4+Zt(K*4.7)*.4),[et,J]=x.u,G=-J,nt=et,st=(Zt(K*5.3)-.5)*(x.a-H),X=(It,Lt)=>[x.c[0]+et*It+G*Lt,x.c[1]+J*It+nt*Lt];for(let It=st-H;It<=st+H;It+=1)for(let Lt=x.b+.6;Lt<=x.b+yt+.6;Lt+=1){let[ie,pe]=X(It,O*Lt);if(v.at(ie,pe))return null}let it=Math.min(C-.35,3.3),gt=Math.max(1.9,it-yt*.6),Nt=[X(st-H,O*x.b),X(st+H,O*x.b),X(st+H,O*(x.b+yt)),X(st-H,O*(x.b+yt)),X(st-H,O*x.b)];ne(Nt,gt,B,k,0);for(let It of[-1,1]){let[Lt,ie]=X(st+It*H,O*x.b),[pe,Ut]=X(st+It*H,O*(x.b+yt));D[B].tri(qt(Lt,ie,gt),qt(pe,Ut,gt),qt(Lt,ie,it),[et*It,0,-J*It],[0,.3],[yt/Mt,.3],[0,.3+(it-gt)/jt],ye(k,.8))}let Kt=j==="clay"?2.6:2.2,Dt=Math.hypot(yt+.4,it-gt),vt=(It,Lt,ie)=>{let[pe,Ut]=X(It,O*Lt);return qt(pe,Ut,ie)};return D[j].quad(vt(st-H-.2,x.b-.05,it+.12),vt(st+H+.2,x.b-.05,it+.12),vt(st+H+.2,x.b+yt+.35,gt-.12),vt(st-H-.2,x.b+yt+.35,gt-.12),null,[0,Dt/Kt],[2*H/Kt,Dt/Kt],[2*H/Kt,0],[0,0],ye(Q,.95),ye(Q,.95),ye(Q,.78),ye(Q,.78)),v.fill([Nt.slice(0,-1)]),I.fill([Nt.slice(0,-1)]),Nt}function we(x,C,B){let k=new Fi(x.slice(0,-1).map(([O,yt])=>new se(O,yt))),j=new Ts(k),Q=j.getAttribute("position"),K=j.getIndex();for(let O=0;O<K.count;O+=3){let yt=[0,1,2].map(H=>{let et=K.getX(O+H);return qt(Q.getX(et),Q.getY(et),C)});D.trim.tri(yt[0],yt[1],yt[2],[0,1,0],[0,0],[.3,0],[0,.3],B)}j.dispose()}for(let x of o.lines)v.stroke(x.p,x.k==="trail"?x.w/2+.3:x.w/2+.8);for(let x of o.waterLines||[])v.stroke(x.p,x.w/2+1.2);let Xe=(r.drawn||[]).filter(x=>x?.k==="wall"&&x.p?.length>1);for(let x of Xe)v.stroke(x.p,2.6);let yn=(r.drawn||[]).filter(x=>x?.p?.length>1),Nn=x=>yn.some(C=>{let B=C.k==="wall"?2.2:C.k==="lake"?0:(C.w||5)/2+.6;return C.k==="lake"?x.some(([k,j])=>ha([...C.p,C.p[0]],k,j)):x.some(([k,j])=>C.p.some((Q,K)=>K&&zn(k,j,...C.p[K-1],...Q)<B))||C.p.some(([k,j])=>ha(x,k,j))});for(let x of[...o.water,...o.pools])v.fill(x);let Ke=null;{let x=m>=0?t0(o,m):null;if(x&&f(x.c[0],x.c[1],25)){let C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([B,k])=>[x.c[0]+x.u[0]*B*x.a-x.u[1]*k*x.b,x.c[1]+x.u[1]*B*x.a+x.u[0]*k*x.b]);U("church","church",x.c[0],x.c[1],Math.hypot(x.a,x.b)+4,C),Ke=ke(x),kt({rings:[Ke.yard.concat([Ke.yard[0]])]}),v.fill([Ke.yard])}}let pi=x=>x.s?2.7:ti(.5+(x.h>=9?2.4:x.h>=6.4?1.9:1.5)*2.75+(Zt(x.g*3.1)-.5)*.7+x.h%1*.3,3.4,7.6),mi=new Map;for(let x of o.roofs)mi.has(x.g)||mi.set(x.g,[]),mi.get(x.g).push(x);let ma=(x,C)=>Ci((C==="slate"?54:50)+Zt(x*5.3)*8),Ks=(()=>{let x=m>=0?t0(o,m):null;return x?x.c:[0,0]})(),Pi=0;for(let[x,C]of h)Pi=Math.max(Pi,Math.hypot(x-Ks[0],C-Ks[1]));let br=(x,C)=>1-Fl(Pi*.12,Pi*.8,Math.hypot(x-Ks[0],C-Ks[1])),ga={cottage:1,shed:1,barn:1,smithy:.8,mill:.7,hall:.4,townhouse:.3};function Ro(x,C,B,k,j,Q){let K=ga[x]||0,O=K*Math.pow(1-br(C,B),1.6)*.6;if(Zt(k*13.7+.21)<O){b.thatch=(b.thatch||0)+1;let yt=.8+Zt(k*3.1)*.35;return{mat:"slate",rtint:[10,yt,yt],thatch:!0}}return j==="clay"&&Zt(k*5.9)<br(C,B)*.2?{mat:"slate",rtint:dt(w,Zt(k*2.2))}:{mat:j,rtint:Q}}let us=o.walls.map(x=>{let[C,B]=wo(x.p);return f(C,B,14)});o.walls.forEach((x,C)=>{us[C]&&(v.fill([x.p.slice(0,-1)]),I.fill([x.p.slice(0,-1)]))});let xa=(x,C,B,k)=>o.lines.some(j=>B(j)&&j.p.some((Q,K)=>K&&zn(x,C,...j.p[K-1],...Q)<k+j.w/2)),As=(x,C,B)=>(o.waterLines||[]).some(k=>k.p.some((j,Q)=>Q&&zn(x,C,...k.p[Q-1],...j)<B)),gi=0,Co=-1,$l=["timber","stone","plank"],Zl=420,ya=1700,F=new Set;{let x=o.walls.map((k,j)=>[j,Math.abs(Mi(k.p)),wo(k.p)]).filter(([,k])=>k>=ya).sort((k,j)=>j[1]-k[1]),C=[],B=Math.max(1,Math.round(a*a/8e4));for(let[k,,j]of x)C.length<B&&C.every(Q=>Math.hypot(Q[0]-j[0],Q[1]-j[1])>320)&&(C.push(j),F.add(k))}let St=[Qt(10103328),Qt(2768778),Qt(11569712),Qt(2779706)];function Ht(x,C,B,k,j=!0){let Q=x.length,K=wt;for(let O=0;O<(j?Q:Q-1);O++){let[yt,H]=x[O],[et,J]=x[(O+1)%Q],G=Math.hypot(et-yt,J-H);if(G<.5)continue;let nt=(yt+et)/2,st=(H+J)/2,X=Math.atan2(J-H,et-yt),it=(J-H)/G*k,gt=-(et-yt)/G*k;D.masonry.box(nt,st,Math.min(0,ct.drop)-.5,C,G/2+.05,B/2,X,K,Qt(10129020),3);for(let Nt=-G/2+.6;Nt<G/2-.3;Nt+=1.9)D.masonry.box(nt+Math.cos(X)*Nt+it*(B/2-.3),st+Math.sin(X)*Nt+gt*(B/2-.3),C,C+1.1,.5,.3,X,ye(K,.92+Zt(Nt+nt)*.12),ye(K,.75),1.6)}}function Vt(x,C){let B=[];for(let k=0;k<x.length-1;k++){let j=x[k];(!B.length||Math.hypot(j[0]-B[B.length-1][0],j[1]-B[B.length-1][1])>C)&&B.push(j)}return B}function Et(x,C,B,k,j,Q,K){U(x,"castle",B,k,j,C);let O=Mi(C)>0?1:-1,yt=e0(C,-1.6),H=Vt(yt,2.5),et=9+Zt(K)*3;Ht(H,et,2.6,O);let J=[];for(let Dt=0;Dt<H.length;Dt++){let vt=H[(Dt-1+H.length)%H.length],It=H[Dt],Lt=H[(Dt+1)%H.length],ie=Math.atan2(It[1]-vt[1],It[0]-vt[0]),pe=Math.atan2(Lt[1]-It[1],Lt[0]-It[0]),Ut=Math.abs(pe-ie);Ut>Math.PI&&(Ut=2*Math.PI-Ut),Ut>.5&&J.every(Tt=>Math.hypot(Tt[0]-It[0],Tt[1]-It[1])>14)&&J.push(It)}for(let Dt=0;Dt<H.length&&J.length<16;Dt++){let vt=H[Dt];J.every(It=>Math.hypot(It[0]-vt[0],It[1]-vt[1])>34)&&J.push(vt)}J.slice(0,16).forEach(([Dt,vt],It)=>{let Lt=Zt(K+It*1.7)<.5;if(Xt(Dt,vt,3.4,et+4.5,Lt?{cone:6,coneTint:[.5,.52,.58],slits:[4,8,11]}:{slits:[4,8,11]}),It%2===0){let ie=St[Math.floor(Zt(K)*4)];D.trim.box(Dt,vt,et+5.5,et+(Lt?12.5:9),.04,.04,0,Qt(2762274)),D.trim.quad(qt(Dt,vt,et+(Lt?12:8.5)),qt(Dt+1.6,vt,et+(Lt?12:8.5)),qt(Dt+1.6,vt,et+(Lt?11:7.5)),qt(Dt,vt,et+(Lt?11:7.5)),[0,0,1],[0,0],[0,0],[0,0],[0,0],ie)}});let G=0,nt=1e9;for(let Dt=0;Dt<H.length;Dt++){let vt=H[Dt],It=H[(Dt+1)%H.length],Lt=(vt[0]+It[0])/2,ie=(vt[1]+It[1])/2;for(let pe of o.lines)for(let Ut=1;Ut<pe.p.length;Ut++){let Tt=zn(Lt,ie,...pe.p[Ut-1],...pe.p[Ut]);Tt<nt&&(nt=Tt,G=Dt)}}{let Dt=H[G],vt=H[(G+1)%H.length],It=(Dt[0]+vt[0])/2,Lt=(Dt[1]+vt[1])/2,ie=Math.hypot(vt[0]-Dt[0],vt[1]-Dt[1])||1,pe=(vt[0]-Dt[0])/ie,Ut=(vt[1]-Dt[1])/ie,Tt=Math.atan2(Ut,pe);for(let Gt of[-1,1])Xt(It+pe*Gt*4.6,Lt+Ut*Gt*4.6,2.9,et+6,{slits:[5,9,12],sides:12});D.masonry.box(It,Lt,et-3,et+3,4.2,2.2,Tt,wt,Qt(10129020),3);let $t=Ut*O,Ft=-pe*O;D.trim.quad(qt(It-pe*1.9+$t*2.25,Lt-Ut*1.9+Ft*2.25,0),qt(It+pe*1.9+$t*2.25,Lt+Ut*1.9+Ft*2.25,0),qt(It+pe*1.9+$t*2.25,Lt+Ut*1.9+Ft*2.25,5),qt(It-pe*1.9+$t*2.25,Lt-Ut*1.9+Ft*2.25,5),[$t,0,-Ft],[0,0],[0,0],[0,0],[0,0],Qt(920586));for(let Gt of[-1,1])oe(It+pe*Gt*2.4+$t*2.6,Lt+Ut*Gt*2.4+Ft*2.6,4.5,[1,.6,.28],5,"torch")}let st=B,X=k;ha(C,st,X)||(st=(C[0][0]+C[Math.floor(C.length/2)][0])/2,X=(C[0][1]+C[Math.floor(C.length/2)][1])/2);let it=1e9;for(let Dt=0;Dt<H.length;Dt++)it=Math.min(it,zn(st,X,...H[Dt],...H[(Dt+1)%H.length]));let gt=ti(Math.min(it-6,Math.sqrt(Q)*.18),5,11),Nt=et+12+Zt(K*3)*6,Kt=Math.atan2(H[1][1]-H[0][1],H[1][0]-H[0][0]);if(it>9){D.masonry.box(st,X,Math.min(0,ct.drop)-.5,Nt,gt,gt,Kt,wt,Qt(10129020),3);for(let vt=0;vt<4;vt++){let It=Kt+vt*Math.PI/2;for(let Lt=-gt+.6;Lt<gt-.3;Lt+=1.9)D.masonry.box(st+Math.cos(It)*Lt-Math.sin(It)*(gt-.3),X+Math.sin(It)*Lt+Math.cos(It)*(gt-.3),Nt,Nt+1.2,.5,.3,It,wt,ye(wt,.8),1.6)}for(let[vt,It]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Lt=st+Math.cos(Kt)*vt*gt-Math.sin(Kt)*It*gt,ie=X+Math.sin(Kt)*vt*gt+Math.cos(Kt)*It*gt;_i+=Nt-3,Xt(Lt,ie,1.8,6,{cone:4,coneTint:[.5,.52,.58],sides:10}),_i-=Nt-3}for(let vt=0;vt<4;vt++){let It=Kt+vt*Math.PI/2,Lt=Math.cos(It),ie=Math.sin(It);for(let pe of[Nt*.45,Nt*.7]){let Ut=st+Lt*(gt+.02),Tt=X+ie*(gt+.02);D.glow.quad(qt(Ut-ie*.35,Tt+Lt*.35,pe),qt(Ut+ie*.35,Tt-Lt*.35,pe),qt(Ut+ie*.35,Tt-Lt*.35,pe+1.6),qt(Ut-ie*.35,Tt+Lt*.35,pe+1.6),[Lt,0,-ie],[0,0],[0,0],[0,0],[0,0],[.9,.55,.22])}}let Dt=St[Math.floor(Zt(K*7)*4)];D.trim.box(st,X,Nt,Nt+7,.06,.06,0,Qt(2762274)),D.trim.quad(qt(st,X,Nt+6.8),qt(st+2.6,X,Nt+6.5),qt(st+2.6,X,Nt+5),qt(st,X,Nt+5.2),[0,0,1],[0,0],[0,0],[0,0],[0,0],Dt),S.push({x:st+gt*.5,y:X,z:Nt+1+_i,owner:x})}return b.castles=(b.castles||0)+1,kt({rings:[C]})}function ge(x,C,B,k,j,Q,K,O){let yt=K.a/Math.max(K.b,.5),H=Zt(O*1.91),J=yt>1.7?H<.4?"chapel":H<.7?"greathall":"tithebarn":H<.45?"courtyard":H<.72?"covered":"guildhall";if(U(x,J,B,k,j,C),J==="chapel"){let it=ke({...K,a:Math.min(K.a,17),b:ti(K.b,5.5,7)},!0);return b.big=(b.big||0)+1,kt({rings:[C,it.yard.concat([it.yard[0]])]})}if(J==="covered")return Ge.market({c:K.c,u:K.u,a:K.a*.92,b:K.b*.92},O),b.big=(b.big||0)+1,kt({rings:[C]});let G=J==="guildhall"||J==="courtyard"?"stone":"timber",nt=le(G,O),st=J==="tithebarn"?"clay":Zt(O*2.2)<.5?"slate":"clay",X=dt(st==="clay"?z:w,Zt(O*3.3));if(J==="courtyard"){let it=Vt(C,4),gt=Mi(C)>0?1:-1,Nt=3.6,Kt=6+Zt(O)*1.5;for(let Dt=0;Dt<it.length;Dt++){let[vt,It]=it[Dt],[Lt,ie]=it[(Dt+1)%it.length],pe=Math.hypot(Lt-vt,ie-It);if(pe<6)continue;let Ut=(Lt-vt)/pe,Tt=(ie-It)/pe,$t=-Tt*gt,Ft=Ut*gt,Gt=[(vt+Lt)/2+$t*Nt,(It+ie)/2+Ft*Nt],Wt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([re,ce])=>[Gt[0]+Ut*re*pe/2-Tt*ce*Nt,Gt[1]+Tt*re*pe/2+Ut*ce*Nt]);ne(Wt,Kt,Dt%3?G:"timber",nt,Dt*2.1,{quoins:s}),xt({c:Gt,u:[Ut,Tt],a:pe/2+.3,b:Nt,eave:Kt,rise:Nt*1.1,hip:!1,mat:st,tint:X,wall:G,gable:nt,oe:.4,og:.25,seed:O+Dt,sag:.08,dormers:pe>14?[{s:0,side:1}]:[],chimneys:Zt(O+Dt)<.5?[{s:pe/2-1,t:0,up:.6}]:[]})}Ge.well({c:K.c,u:K.u,a:1.3,b:1.3},O)}else{let it=J==="guildhall"?8.5:J==="greathall"?7.5:5.5;ne(C,it,G,nt,Zt(O)*Mt,{quoins:s&&G==="stone"});for(let gt of n0(C)){let Nt=Math.min(gt.b*1.25,11),Kt=J!=="tithebarn"&&Zt(O+gt.a)<.5,Dt={b:gt.b,mat:st,wall:G,gable:nt,oe:.5,og:.3,dormers:[]};if(gt.a>7){let[vt,It]=gt.u,Lt=.2+Zt(O*4.1)*.35,ie=-gt.a+2*gt.a*Lt,pe=(ie+gt.a)/2,Ut=(gt.a-ie)/2,Tt=[gt.c[0]+vt*(ie-pe),gt.c[1]+It*(ie-pe)],$t=[gt.c[0]+vt*(ie+Ut),gt.c[1]+It*(ie+Ut)],Ft=Zt(O*5.7)<.5,Gt=.7+Zt(O*6.1)*.9;xt({...Dt,c:Tt,u:gt.u,a:pe+.15,eave:it-(Ft?Gt:0),rise:Nt*(Ft?.86:1),hip:Kt&&Zt(O*2.9)<.5,tint:ye(X,.9+Zt(O*7.3)*.2),seed:O+gt.a,sag:J==="tithebarn"?.3:.14,chimneys:[]}),xt({...Dt,c:$t,u:gt.u,a:Ut+.15,eave:it-(Ft?0:Gt),rise:Nt*(Ft?1:.86),hip:Kt,tint:ye(X,.92+Zt(O*8.9)*.18),seed:O+gt.a+3,sag:J==="tithebarn"?.2:.08,chimneys:J==="tithebarn"?[]:[{s:Ut*.5,t:0,up:1}]}),te({...gt,c:gt.c},it-.4,Nt,Ci(52),G,nt,st,X,O*1.7),Zt(O*9.1)<.75&&Se(gt,it,G,nt,st,ye(X,.95),O*2.3)}else xt({...Dt,c:gt.c,u:gt.u,a:gt.a,eave:it,rise:Nt,hip:Kt,tint:X,seed:O+gt.a,sag:J==="tithebarn"?.25:.1,chimneys:J==="tithebarn"?[]:[{s:gt.a*.6,t:0,up:1}]})}if(J==="guildhall"){let[gt,Nt]=K.u,Kt=K.c[0]+gt*(K.a+.5)-Nt*(K.b*.5),Dt=K.c[1]+Nt*(K.a+.5)+gt*(K.b*.5);Xt(Kt,Dt,2.6,it+9,{cone:6,coneTint:[.5,.52,.58],slits:[4,8,12]})}if(J==="tithebarn"){let[gt,Nt]=K.u;for(let Kt of[-1,1]){let Dt=K.c[0]-Nt*Kt*(K.b+.05),vt=K.c[1]+gt*Kt*(K.b+.05);D.trim.quad(qt(Dt-gt*2,vt-Nt*2,0),qt(Dt+gt*2,vt+Nt*2,0),qt(Dt+gt*2,vt+Nt*2,4.5),qt(Dt-gt*2,vt-Nt*2,4.5),[-Nt*Kt,0,-gt*Kt],[0,0],[0,0],[0,0],[0,0],Qt(2760728))}}}return b.big=(b.big||0)+1,kt({rings:[C]})}o.walls.forEach((x,C)=>{let B=x.p,k=Math.floor(x.g/64);if(k===m||!us[C]||yn.length&&Nn(B))return;{let Tt=Math.abs(Mi(B)),$t=t.home&&Math.hypot(B[0][0]-t.home[0],B[0][1]-t.home[1])<70;if(Tt>=Zl&&!x.s&&!$t){let[Ft,Gt]=wo(B),Wt=0;for(let[ce,ee]of B)Wt=Math.max(Wt,Math.hypot(ce-Ft,ee-Gt));let re=ls(B.slice(0,-1),Tt);if(Tt>=ya&&F.has(C)){Et(`w${C}`,B,Ft,Gt,Wt,Tt,x.g*1.37+3);return}if(re){ge(`w${C}`,B,Ft,Gt,Wt,Tt,re,x.g*1.37+3);return}}}k!==Co?(gi=0,Co=k):gi++,b.buildings++;let[j,Q]=wo(B),K=Math.abs(Mi(B)),O=ls(B.slice(0,-1),K),yt=0;for(let[Tt,$t]of B)yt=Math.max(yt,Math.hypot(Tt-j,$t-Q));let H=mi.get(x.g),et=!!(H&&H.some(Tt=>Tt.row)),J=O?O.a/Math.max(O.b,.5):1,G=Zt(x.g*2.71+.13),nt="house";x.s||K<32?nt="shed":!et&&K<320&&As(j,Q,18)?nt="mill":!et&&K>230&&J<2.2&&G<.55?nt="manor":!et&&J>2.5&&K>100?nt=G<.5?"hall":"barn":K>60&&K<260&&G<.14&&xa(j,Q,Tt=>Tt.k!=="trail"&&Tt.w>=5,9)?nt="tavern":!et&&K<110&&G>.93&&(nt="smithy"),U(`w${C}`,nt==="house"?et?"townhouse":"cottage":nt,j,Q,yt,B);let st=nt==="house"?null:Fe[nt],X=nt==="shed"?2.7:st?Math.min(st.eave(x.g),pi(x)+1.5):pi(x),it=st&&nt!=="shed"?st.kind(x.g):x.s?"plank":et?$l[(Math.floor(Zt(k*1.7)*3)+gi)%3]:Zt(k*1.7+.3)<.62?"timber":Zt(k*2.9)<.6?"stone":"plank",gt=le(it,x.g*.37+k+gi),Nt=st?st.mat(x.g):Zt(k*4.1+.7)<.3!=(gi%3===2)?"slate":"clay",Kt=Ro(nt==="house"?et?"townhouse":"cottage":nt,j,Q,x.g*1.7+gi,Nt,Nt==="clay"?dt(z,Zt(x.g*2.3+.1)+gi*.37):dt(w,Zt(x.g*2.3+.1)+gi*.41)),Dt=Kt.mat,vt=Kt.rtint,It=[],Lt=[],ie=0;if(H&&H.length)for(let Tt of H)Tt.row&&Tt.a>1.8&&Tt.a<4.6&&Zt(x.g*6.1+.4)<.38?(It.push({c:Tt.c,u:[-Tt.u[1],Tt.u[0]],a:Tt.b,b:Tt.a,row:!0,front:!0}),ie=.9):It.push({c:Tt.c,u:Tt.u,a:Tt.a,b:Tt.b,row:!!Tt.row});else for(let Tt of n0(B))It.push(Tt);X+=ie+(et?(Zt(x.g*1.3+gi)-.5)*1.2:0);let pe=(nt==="house"||nt==="tavern")&&it==="timber"&&X>5&&Zt(k*3.3+gi*.7)<.75;ne(B,X,it,gt,Zt(x.g)*Mt,{jetty:pe,quoins:s&&it==="stone"});let Ut=0;for(let Tt of It){Ut+=4*Tt.a*Tt.b;let $t=Tt.b>10?Math.min(3,Math.ceil(Tt.b/7)):1;for(let Ft=0;Ft<$t;Ft++){let Gt=Tt.b/$t,Wt=-Tt.b+Gt*(2*Ft+1),re=[Tt.c[0]-Tt.u[1]*Wt,Tt.c[1]+Tt.u[0]*Wt],ce=(st?Ci(st.pitch+Zt(x.g+Ft)*6):ma(x.g+Ft+gi,Dt))+(Kt.thatch?Ci(5):0),ee=Math.min(Gt*Math.tan(ce),7.5),zt=x.g*7.7+Ft,xe=Tt.a*Gt>120,de=st?st.hip(zt):!Tt.row&&$t===1&&(xe||Zt(zt*1.3)<.32&&Tt.a<Gt*2.4),Me=[];if((!st||st.dormers||Tt.a>12)&&Tt.a>3.2&&Gt>2.6&&(Tt.a>12||Zt(zt*2.1)<(Tt.row?.42:.55))){let De=Tt.a>12?Math.min(6,Math.floor(Tt.a/4.5)):Tt.a>7?2:1,Qe=Zt(zt*3.3)<.5?1:-1;for(let he=0;he<De;he++)Me.push({s:De===1?(Zt(zt*4.4)-.5)*Tt.a*.6:De===2?(he?1:-1)*Tt.a*.45:-Tt.a*.75+1.5*Tt.a*he/(De-1)+(Zt(zt+he)-.5)*1.2,side:De>2&&Zt(zt*7.7+he)<.35?-Qe:Qe});Zt(zt*5.5)<.3&&Me.push({s:(Zt(zt*6.6)-.5)*Tt.a*.5,side:-Qe})}let Ae=[];nt==="smithy"?Ae.push({s:-Tt.a+.8,t:0,up:1.2,big:!0}):st&&!st.chimney||(Tt.row?Zt(zt*8.8)<.65&&Ae.push({s:(Zt(zt*9.1)<.5?1:-1)*(Tt.a-.35),t:0,up:Zt(zt)*.6}):Zt(zt*8.8)<.7&&Tt.a>2.5&&Ae.push({s:(Zt(zt*9.1)-.5)*Tt.a*1.2,t:(Zt(zt*9.9)-.5)*Gt*.7,up:Zt(zt)*.8}));let Ee=s?(.04+Zt(zt*7.1)*.2)*Math.min(2.2,Tt.a/6):.06;if(xt({c:re,u:Tt.u,a:Tt.a,b:Gt,eave:X,rise:ee,hip:de,mat:Dt,tint:vt,wall:it,gable:ye(gt,.95),oe:Tt.front?.05:pe?.8:Kt.thatch?.7:.5,og:Tt.front?.45:Tt.row?.04:.32,dormers:Tt.front?[]:Me,chimneys:Ae,seed:zt,sag:Ee}),nt==="house"&&!Tt.row&&$t===1&&!xe&&It.length===1){if(Tt.a>3.8&&Gt>2.4&&Zt(zt*4.9)<.5){let De=te({...Tt,b:Gt},X,ee,ce,it,gt,Dt,vt,zt);De&&Lt.push(De)}else if(Tt.a>2.8&&Zt(zt*5.9)<.45){let De=Se({...Tt,b:Gt},X,it,gt,Dt,vt,zt);De&&Lt.push(De)}}}}nt!=="house"&&nt!=="shed"&&It[0]&&ae(nt,It[0],X,x.g),(!H||Ut<K*.98)&&we(B,X+.05,Qt(Dt==="clay"?6964784:4868684)),kt({rings:[B,...Lt]})});let _e=(x,C,B,k,j,Q,K)=>{for(let O=-j-K;O<=j+K;O+=1)for(let yt=-Q-K;yt<=Q+K;yt+=1){let H=x+B*O-k*yt,et=C+k*O+B*yt;if(v.at(H,et)||$.at(H,et))return!1}return!0},Be=x=>{for(let C of x.rings)v.fill([C.slice(0,-1)]),I.fill([C.slice(0,-1)])},Ue=new ai(a);o.walls.forEach((x,C)=>{us[C]&&Ue.stroke(x.p,40,!0)});let We=t.infill===!0;{let x=sn(303),C=(J,G)=>{for(let nt=0;nt<J;nt++){let st=(x()-.5)*2*a,X=(x()-.5)*2*a;if(G(st,X))return[st,X]}return null},B=(J,G,nt=x()*Math.PI)=>{if(!G||!We&&J!=="stones")return;let[st,X]=fe(J,.5,.5),it=Math.cos(nt),gt=Math.sin(nt);_e(G[0],G[1],it,gt,st,X,1)&&Be(Ot(`k${J}${V.length}`,J,G[0],G[1],nt,st,X))},k=null,j=-1e9;for(let J=0;J<1500;J++){let G=(x()-.5)*2*a,nt=(x()-.5)*2*a;if(!f(G,nt,30)||v.at(G,nt)||$.at(G,nt))continue;let st=u(G,nt);st>j&&_e(G,nt,1,0,4,4,2)&&(j=st,k=[G,nt])}B("windmill",k);let Q=new ai(a);for(let J of o.wood)Q.stroke(J[0],12,!0);B("wizard",C(4e3,(J,G)=>f(J,G,40)&&Q.at(J,G)&&!$.at(J,G)&&_e(J,G,1,0,5,5,2))),B("stones",C(4e3,(J,G)=>f(J,G,40)&&!Ue.at(J,G)&&_e(J,G,1,0,8,8,1))||C(4e3,(J,G)=>f(J,G,40)&&_e(J,G,1,0,8,8,1)));let K=null,O=0;for(let J of o.lawns){if(J.k==="play")continue;let[G,nt]=wo(J.p[0]),st=Math.abs(Mi(J.p[0])),X=st*Math.exp(-Math.hypot(G,nt)/250);st>150&&X>O&&f(G,nt,30)&&(O=X,K=[G,nt])}B("market",K||C(4e3,(J,G)=>f(J,G,30)&&Ue.at(J,G)&&_e(J,G,1,0,7,4.5,1.5)),.3);for(let J=0;J<2;J++)B("watchtower",C(4e3,(G,nt)=>f(G,nt,20)&&Tu(h,G,nt)<90&&Ue.at(G,nt)&&_e(G,nt,1,0,3,3,1)));let yt=new Map;for(let J of o.lines)for(let G of[J.p[0],J.p[J.p.length-1]]){let nt=`${Math.round(G[0]/4)}:${Math.round(G[1]/4)}`;yt.set(nt,(yt.get(nt)||[]).concat([G]))}let H=0;for(let J of yt.values()){if(J.length<3||H>=(n?5:9))continue;let[G,nt]=J[0];for(let st of[.8,2.4,4,5.5]){let X=G+Math.cos(st)*7,it=nt+Math.sin(st)*7;if(Ue.at(X,it)&&_e(X,it,1,0,1.4,1.4,.5)){Be(Ot(`well${H++}`,"well",X,it,0,1.3,1.3));break}}}let et=0;for(let J of o.lines){if(J.k==="trail"||J.w<5)continue;let G=x()*20;for(let nt=0;nt<J.p.length-1;nt++){let[st,X]=J.p[nt],[it,gt]=J.p[nt+1],Nt=Math.hypot(it-st,gt-X),Kt=(it-st)/Nt,Dt=(gt-X)/Nt;for(let vt=G;vt<Nt&&et<(n?50:120);vt+=32){let It=et%2*2-1,Lt=st+Kt*vt-Dt*It*(J.w/2+1.2),ie=X+Dt*vt+Kt*It*(J.w/2+1.2);Ue.at(Lt,ie)&&!v.at(Lt,ie)&&(Ot(`lamp${et++}`,"lantern",Lt,ie,Math.atan2(Dt,Kt)+(It>0?Math.PI/2:-Math.PI/2),.4,.4),v.stroke([[Lt,ie],[Lt,ie]],1))}G=0}}}{let x=sn(77),C=n?420:900,B=0,k=["cottage","cottage","townhouse","cottage","smithy","cottage","townhouse","tavern","cottage","hall"];for(let j of o.lines)if(!(!We||j.k==="trail"||B>=C))for(let Q of[1,-1]){let K=x()*6;for(let O=0;O<j.p.length-1&&B<C;O++){let[yt,H]=j.p[O],[et,J]=j.p[O+1],G=Math.hypot(et-yt,J-H);if(G<4)continue;let nt=(et-yt)/G,st=(J-H)/G,X=Math.atan2(st,nt),it=K;for(;it<G-2;){let gt=x()<.9?k[Math.floor(x()*7)]:k[7+Math.floor(x()*3)],[Nt,Kt]=fe(gt,x(),x()),Dt=j.w/2+1.8+Kt+x()*1.2,vt=yt+nt*(it+Nt)-st*Q*Dt,It=H+st*(it+Nt)+nt*Q*Dt;Ue.at(vt,It)&&_e(vt,It,nt,st,Nt,Kt,.6)?(Be(Ot(`f${B}`,gt,vt,It,X+(Q<0?Math.PI:0),Nt,Kt)),B++,it+=2*Nt+.15+(x()<.25?2+x()*7:0)):it+=2.5}K=Math.max(0,it-G)}}b.infill=B}{let x=new Map,C=12;for(let H of o.roofs)x.set(`${Math.floor(H.c[0]/C)}:${Math.floor(H.c[1]/C)}`,Math.atan2(H.u[1],H.u[0]));let B=(H,et)=>{let J=Math.floor(H/C),G=Math.floor(et/C);for(let nt=0;nt<3;nt++)for(let st=-nt;st<=nt;st++)for(let X=-nt;X<=nt;X++){let it=x.get(`${J+st}:${G+X}`);if(it!==void 0)return it}return null},k=new ai(a);o.walls.forEach((H,et)=>{us[et]&&k.stroke(H.p,20,!0)});let j=n?420:1e3,Q=5,K=sn(55),O=[];for(let H=-a+8;H<a-8;H+=Q)for(let et=-a+8;et<a-8;et+=Q)O.push([H+(K()-.5)*3,et+(K()-.5)*3,K()]);O.sort((H,et)=>H[2]-et[2]);let yt=0;for(let[H,et]of O){if(yt>=j)break;let J=K();if(!k.at(H,et)||$.at(H,et)||v.at(H,et))continue;let G=B(H,et)??K()*Math.PI,nt=Math.cos(G),st=Math.sin(G);if(J>.55){J>.86&&!v.at(H+2,et)&&!v.at(H-2,et)?E.push([H,et,4.5+K()*3.5,1]):J>.7&&T.push([H,et,.9+K()*1.4]);continue}if(J<.08){let Nt=3+K()*3,Kt=2.4+K()*1.8;if(_e(H,et,nt,st,Nt,Kt,.8)){P.push({c:[H,et],u:[nt,st],a:Nt,b:Kt});let Dt=[[-Nt,-Kt],[Nt,-Kt],[Nt,Kt],[-Nt,Kt]].map(([vt,It])=>[H+nt*vt-st*It,et+st*vt+nt*It]);v.fill([Dt])}continue}if(!We)continue;let X=J<.11?"barn":J<.14?"hall":J<.2?"cottage":"shed",[it,gt]=fe(X,K(),K());_e(H,et,nt,st,it,gt,X==="shed"?.7:1)&&(Be(Ot(`s${yt}`,X,H,et,G,it,gt)),yt++)}b.sheds=yt}{let x=(k,j,Q,K)=>{let O=[j[0]-k[0],j[1]-k[1]],yt=[K[0]-Q[0],K[1]-Q[1]],H=O[0]*yt[1]-O[1]*yt[0];if(Math.abs(H)<1e-9)return null;let et=((Q[0]-k[0])*yt[1]-(Q[1]-k[1])*yt[0])/H,J=((Q[0]-k[0])*O[1]-(Q[1]-k[1])*O[0])/H;return et>=0&&et<=1&&J>=0&&J<=1?[k[0]+O[0]*et,k[1]+O[1]*et]:null},C=0,B=[];for(let k of o.lines)for(let j=1;j<k.p.length;j++)for(let Q of o.waterLines||[])for(let K=1;K<Q.p.length;K++){let O=x(k.p[j-1],k.p[j],Q.p[K-1],Q.p[K]);if(!O||!f(O[0],O[1],4)||B.some(Lt=>Math.hypot(Lt[0]-O[0],Lt[1]-O[1])<8))continue;B.push(O);let yt=k.p[j][0]-k.p[j-1][0],H=k.p[j][1]-k.p[j-1][1],et=Math.hypot(yt,H)||1,J=yt/et,G=H/et,nt=Q.w+5,st=k.w/2+.4,X=Math.atan2(G,J),it=k.k==="main",gt=u(O[0]-J*nt/2,O[1]-G*nt/2),Nt=u(O[0]+J*nt/2,O[1]+G*nt/2),Kt=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([Lt,ie])=>[O[0]+J*Lt*nt/2-G*ie*st,O[1]+G*Lt*nt/2+J*ie*st]);U(`br${C++}`,"bridge",O[0],O[1],nt/2+2,Kt);let Dt=Math.max(gt,Nt)-ct.z+.45,vt=it?D.masonry:D.trim,It=it?wt:Qt(9071178);vt.box(O[0],O[1],Dt-(it?1.4:.35),Dt,nt/2,st,X,It,ye(It,.9),it?3:1.2);for(let Lt of[-1,1]){let ie=O[0]-G*Lt*(st-.15),pe=O[1]+J*Lt*(st-.15);if(it)vt.box(ie,pe,Dt,Dt+.9,nt/2,.22,X,It,ye(It,.85),3);else{D.trim.box(ie,pe,Dt+.85,Dt+.95,nt/2,.06,X,Qt(5915696));for(let Ut=-nt/2;Ut<=nt/2+.01;Ut+=1.6)D.trim.box(ie+J*Ut,pe+G*Ut,Dt-.3,Dt+.95,.07,.07,X,Qt(4864040))}}if(it)for(let Lt of[-nt/4,nt/4])D.masonry.box(O[0]+J*Lt,O[1]+G*Lt,Math.min(0,ct.drop)-1.5,Dt-1.4,.7,st-.2,X,ye(wt,.8),wt,3);else for(let Lt of[-nt/3,0,nt/3])for(let ie of[-1,1])D.trim.box(O[0]+J*Lt-G*ie*(st-.5),O[1]+G*Lt+J*ie*(st-.5),Math.min(0,ct.drop)-1.5,Dt-.3,.12,.12,X,Qt(3812384));kt({rings:[Kt]})}b.bridges=C}(r.drawn||[]).forEach((x,C)=>{if(x?.k!=="wall"||!x.p||x.p.length<2)return;let B=[],k=[];for(let X=1;X<x.p.length;X++){let[it,gt]=x.p[X-1],[Nt,Kt]=x.p[X],Dt=Math.hypot(Nt-it,Kt-gt),vt=Math.max(1,Math.ceil(Dt/2));for(let It=X===1?0:1;It<=vt;It++)B.push([it+(Nt-it)*It/vt,gt+(Kt-gt)*It/vt])}let j=(X,it)=>o.lines.some(gt=>gt.p.some((Nt,Kt)=>Kt&&zn(X,it,...gt.p[Kt-1],...Nt)<gt.w/2+1.2)),Q=0,K=0;for(let[X,it]of B)Q+=X,K+=it;Q/=B.length,K/=B.length;let O=0;for(let[X,it]of B)O=Math.max(O,Math.hypot(X-Q,it-K));U(`dw${C}`,"wall",Q,K,O+4,B);let yt=x.h||8,H=2.2,et=[],J=()=>{et.length>1&&Ht(et,yt,H,1,!1),et=[]},G=!1;for(let X of B){let it=j(...X);it&&!G&&(et.length&&k.push(et[et.length-1]),J(),G=!0),!it&&G&&(k.push(X),G=!1),it||et.push(X)}J();let nt=[B[0],B[B.length-1],...k],st=0;for(let X=1;X<B.length-1;X++){st+=Math.hypot(B[X][0]-B[X-1][0],B[X][1]-B[X-1][1]);let it=Math.atan2(B[X][1]-B[X-1][1],B[X][0]-B[X-1][0]),gt=Math.atan2(B[X+1][1]-B[X][1],B[X+1][0]-B[X][0]),Nt=Math.abs(gt-it);Nt>Math.PI&&(Nt=2*Math.PI-Nt),(Nt>.6||st>34)&&nt.every(Kt=>Math.hypot(Kt[0]-B[X][0],Kt[1]-B[X][1])>10)&&(nt.push(B[X]),st=0)}nt.forEach(([X,it],gt)=>Xt(X,it,2.8,yt+4,Zt(X+it+gt)<.4?{cone:5,coneTint:[.5,.52,.58],slits:[3,7]}:{slits:[3,7]}));for(let X of k)oe(X[0],X[1],4.5,[1,.6,.28],5,"torch");kt({rings:[]})});let qe=(()=>{let x=lt();D=x,_i=0;let C=h.length,B=12,k=4.4,j=D.masonry,Q=wt,K=[];for(let G of o.lines)if(G.k!=="trail")for(let nt=0;nt<G.p.length-1;nt++){let[st,X]=G.p[nt],[it,gt]=G.p[nt+1];if(f(st,X)===f(it,gt))continue;let Nt=0,Kt=1;for(let It=0;It<20;It++){let Lt=(Nt+Kt)/2;f(st+(it-st)*Lt,X+(gt-X)*Lt)===f(st,X)?Nt=Lt:Kt=Lt}let Dt=st+(it-st)*Nt,vt=X+(gt-X)*Nt;K.every(It=>Math.hypot(It.x-Dt,It.y-vt)>140)&&K.push({x:Dt,y:vt,w:G.w,score:G.w+(G.k==="main"?10:0)})}K.sort((G,nt)=>nt.score-G.score),K.length=Math.min(K.length,4);let O=[];for(let G=0;G<C;G++){let nt=h[G],st=h[(G+1)%C],X=Math.hypot(st[0]-nt[0],st[1]-nt[1]),it=Math.max(1,Math.round(X/6));for(let gt=0;gt<it;gt++)O.push([nt[0]+(st[0]-nt[0])*gt/it,nt[1]+(st[1]-nt[1])*gt/it])}let yt=(G,nt)=>K.find(st=>Math.hypot(st.x-G,st.y-nt)<st.w/2+4.5),H=0,et=30,J=[];for(let G=0;G<O.length;G++){let[nt,st]=O[G],[X,it]=O[(G+1)%O.length],gt=Math.hypot(X-nt,it-st),Nt=(it-st)/gt,Kt=-(X-nt)/gt,Dt=(nt+X)/2,vt=(st+it)/2;if(H+=gt,et+=gt,yt(Dt,vt))continue;let It=Math.min(u(nt,st),u(X,it)),Lt=Math.max(u(nt,st),u(X,it))+B,ie=(xe,de,Me)=>[xe+Nt*Me,de+Kt*Me],[pe,Ut]=ie(nt,st,k/2),[Tt,$t]=ie(X,it,k/2),[Ft,Gt]=ie(nt,st,-k/2),[Wt,re]=ie(X,it,-k/2),ce=H/4.5,ee=(H+gt)/4.5,zt=It-7;j.quad(qt(pe,Ut,zt),qt(Tt,$t,zt),qt(Tt,$t,Lt+1.5),qt(pe,Ut,Lt+1.5),[Nt,0,-Kt],[ce,zt/4.5],[ee,zt/4.5],[ee,(Lt+1.5)/4.5],[ce,(Lt+1.5)/4.5],ye(Q,.4),ye(Q,.4),Q,Q),j.quad(qt(Wt,re,It-1),qt(Ft,Gt,It-1),qt(Ft,Gt,Lt),qt(Wt,re,Lt),[-Nt,0,Kt],[ee,0],[ce,0],[ce,B/3.1],[ee,B/3.1],ye(Q,.5),ye(Q,.5),ye(Q,.92),ye(Q,.92)),j.quad(qt(Ft,Gt,Lt),qt(pe,Ut,Lt),qt(Tt,$t,Lt),qt(Wt,re,Lt),[0,1,0],[ce,0],[ce,1.4],[ee,1.4],[ee,0],Qt(10129020)),j.box(...ie(Dt,vt,-k/2+.2),Lt,Lt+.7,gt/2,.2,Math.atan2(it-st,X-nt),ye(Q,.85),ye(Q,.7),1.6);for(let xe=-gt/2+.7;xe<gt/2-.4;xe+=2.2){let de=Dt+(X-nt)/gt*xe,Me=vt+(it-st)/gt*xe,[Ae,Ee]=ie(de,Me,k/2-.35);j.box(Ae,Ee,Lt+1.5,Lt+2.7,.6,.35,Math.atan2(it-st,X-nt),ye(Q,.9+Zt(de)*.15),ye(Q,.75),1.6)}et>72&&(J.push([Dt,vt,Nt,Kt]),et=0)}for(let[G,nt,st,X]of J)_i=u(G,nt),ct={drop:-8},Xt(G+st*2,nt+X*2,5.4,18+Zt(G)*4,Zt(nt)<.35?{cone:9,coneTint:[.5,.52,.58],slits:[5,10,15]}:{slits:[5,10,15]}),ct=null;for(let G of K){_i=u(G.x,G.y);let nt=1e9,st=[1,0];for(let gt=0;gt<C;gt++){let Nt=h[gt],Kt=h[(gt+1)%C],Dt=zn(G.x,G.y,...Nt,...Kt);if(Dt<nt){nt=Dt;let vt=Math.hypot(Kt[0]-Nt[0],Kt[1]-Nt[1]);st=[(Kt[0]-Nt[0])/vt,(Kt[1]-Nt[1])/vt]}}let X=G.w/2+4.5,it=Math.atan2(st[1],st[0]);ct={drop:-8};for(let gt of[-1,1])Xt(G.x+st[0]*gt*(X+2),G.y+st[1]*gt*(X+2),4.6,20,{sides:12,slits:[6,12,16]});D.masonry.box(G.x,G.y,6.5,17,X+1,k/2+1,it,Q,Qt(10129020),3);for(let gt=-X;gt<=X;gt+=2.2)D.masonry.box(G.x+st[0]*gt-st[1]*(k/2+.7),G.y+st[1]*gt+st[0]*(k/2+.7),17,18.2,.6,.35,it,ye(Q,.9),ye(Q,.75),1.6);for(let gt of[-1,1]){let Nt=-st[1]*gt,Kt=st[0]*gt,Dt=(vt,It)=>qt(G.x+st[0]*vt+Nt*(k/2+1.02),G.y+st[1]*vt+Kt*(k/2+1.02),It);D.trim.quad(Dt(-G.w/2-.6,0),Dt(G.w/2+.6,0),Dt(G.w/2+.6,6.5),Dt(-G.w/2-.6,6.5),[Nt,0,-Kt],[0,0],[0,0],[0,0],[0,0],Qt(920586));for(let vt=-G.w/2;vt<=G.w/2;vt+=.5)D.trim.box(G.x+st[0]*vt+Nt*(k/2+1.1),G.y+st[1]*vt+Kt*(k/2+1.1),5,6.4,.04,.04,it,Qt(1841688))}for(let gt of[-1,1])oe(G.x-st[1]*gt*(k/2+2),G.y+st[0]*gt*(k/2+2),5.5,[1,.6,.28],6,"torch");ct=null}_i=0;for(let G of ot)if(x[G].count&&!Rt.has(G)){let nt=x[G].mesh(Bt(G));G==="glow"&&(nt.castShadow=!1),l.add(nt)}return{gates:K,towers:J}})();function ke(x,C=!1){let[B,k]=x.u,j=-k,Q=B,K=Math.min(x.a,C?17:24),O=ti(x.b,5.5,8),yt=ti(O*1.45,7.5,10.5),H=K-yt/2,et=(2*K-yt)/2-.5,J=-K+et,G=(he,Oe)=>[x.c[0]+B*he+j*Oe,x.c[1]+k*he+Q*Oe],nt=Math.min(0,ct?.drop??0)-.3,st=(he,Oe,Ce,Le,Re,Te,Ve=D.masonry,be=Qt(14208960))=>{let ze=[G(he,Ce),G(Oe,Ce),G(Oe,Le),G(he,Le),G(he,Ce)],dn=Mi(ze)>0?1:-1,ln=Re===0?nt:Re;for(let Mn=0;Mn<4;Mn++){let[gn,Pn]=ze[Mn],[fn,In]=ze[Mn+1],$n=Math.hypot(fn-gn,In-Pn),Ps=(In-Pn)/$n*dn,Sr=-(fn-gn)/$n*dn;Ve.quad(qt(gn,Pn,ln),qt(fn,In,ln),qt(fn,In,Te),qt(gn,Pn,Te),[Ps,0,-Sr],[0,ln/4.5],[$n/4.5,ln/4.5],[$n/4.5,Te/4.5],[0,Te/4.5],ye(be,.55),ye(be,.55),be,be)}Ve.quad(qt(...ze[0],Te),qt(...ze[1],Te),qt(...ze[2],Te),qt(...ze[3],Te),[0,1,0],[0,0],[1,0],[1,1],[0,1],ye(be,.7))},X=Qt(15789284),it=(he,Oe,Ce,Le,Re,Te,Ve=!0)=>{let be=(dn,ln,Mn)=>{let[gn,Pn]=Ve?G(he+dn,Oe+Ce*Mn):G(he+Ce*Mn,Oe+dn);return qt(gn,Pn,ln)},ze=Ve?[j*Ce,0,-Q*Ce]:[B*Ce,0,-k*Ce];D.masonry.quad(be(-Te-.22,Le-.25,.06),be(Te+.22,Le-.25,.06),be(Te+.22,Re,.06),be(-Te-.22,Re,.06),ze,[0,0],[.3,0],[.3,1],[0,1],bt),D.masonry.tri(be(-Te-.22,Re,.06),be(Te+.22,Re,.06),be(0,Re+Te*1.6+.3,.06),ze,[0,0],[.3,0],[.15,.4],bt),D.masonry.quad(be(-Te-.3,Le-.3,.2),be(Te+.3,Le-.3,.2),be(Te+.3,Le-.15,.2),be(-Te-.3,Le-.15,.2),ze,[0,0],[.3,0],[.3,.05],[0,.05],ye(bt,1.1)),D.glow.quad(be(-Te,Le,.1),be(Te,Le,.1),be(Te,Re,.1),be(-Te,Re,.1),ze,[0,0],[0,0],[0,0],[0,0],[.8,.5,.25]),D.glow.tri(be(-Te,Re,.1),be(Te,Re,.1),be(0,Re+Te*1.5,.1),ze,[0,0],[0,0],[0,0],[.8,.5,.25])},gt=10.5,Nt=C?0:3.2,Kt=Nt>0,Dt=5,vt=8,It=O+(Kt?Nt:0);st(J-et,J+et,-O,O,0,gt,D.masonry,X),st(J-et-.12,J+et+.12,-O-.12,O+.12,gt-.7,gt-.4,D.masonry,Qt(12102808));let Lt=J+et*(.12+Zt(x.c[0]*.37)*.2),ie=2.4+(C?0:.6);if(Kt)for(let he of[-1,1]){st(J-et+.4,J+et-.4,he>0?O:-O-Nt,he>0?O+Nt:-O,0,Dt,D.masonry,ye(X,.96));let Oe=[.47,.49,.53],Ce=2.2;for(let[Le,Re,Te]of[[J-et+.1,Lt,0],[Lt,J+et-.1,.25]]){let Ve=Dt-.25-Te*.4,be=vt+Te,ze=he*(O+Nt+.45),dn=he*O,ln=(fn,In,$n)=>{let[Ps,Sr]=G(fn,In);return qt(Ps,Sr,$n)},Mn=Math.hypot(Nt+.45,be-Ve),gn=.9+.2*Zt(Le*1.3+he),Pn=he>0?[ln(Le,ze,Ve),ln(Re,ze,Ve),ln(Re,dn,be),ln(Le,dn,be)]:[ln(Re,ze,Ve),ln(Le,ze,Ve),ln(Le,dn,be),ln(Re,dn,be)];D.slate.quad(...Pn,null,[0,0],[(Re-Le)/Ce,0],[(Re-Le)/Ce,Mn/Ce],[0,Mn/Ce],ye(Oe,.8*gn),ye(Oe,.8*gn),ye(Oe,gn),ye(Oe,gn));for(let fn of[Le,Re])if(fn===J-et+.1||fn===J+et-.1){let[In,$n]=G(fn,ze),[Ps,Sr]=G(fn,dn),ju=fn<Lt?-1:1;D.masonry.tri(qt(In,$n,Ve),qt(Ps,Sr,Ve),qt(Ps,Sr,be),[B*ju,0,-k*ju],[0,0],[.5,0],[.5,.5],ye(X,.9))}}for(let Le=J-et+3.2;Le<J+et-2;Le+=4.4+Zt(Le*3.1)*1.4)Math.abs(Le-Lt)>ie+1.4&&(it(Le,he*(O+Nt),he,1.7,3.6,.5),it(Le+.4,he*O,he,vt+.7,gt-1.3,.38))}else for(let he=J-et+4.8;he<J+et-2;he+=4.6)for(let Oe of[-1,1])Math.abs(he-Lt)>ie+1.2&&it(he,Oe*O,Oe,3,7.6,.62);let pe=Lt,Ut=(pe-(J-et))/2,Tt=(J+et-pe)/2,$t=Math.min(O*Math.tan(Ci(56)),11);xt({c:G(J-et+Ut,0),u:x.u,a:Ut,b:O,eave:gt,rise:$t,hip:!1,mat:"slate",tint:[.47,.49,.53],wall:"stone",gable:X,oe:.4,og:.1,seed:3,sag:.35,dormers:Ut>6?[{s:-Ut*.5,side:1},{s:-Ut*.05,side:-1},{s:Ut*.45,side:1}]:[]}),xt({c:G(pe+Tt,0),u:x.u,a:Tt,b:O,eave:gt,rise:$t-.35,hip:!1,mat:"slate",tint:[.58,.56,.55],wall:"stone",gable:X,oe:.4,og:.3,seed:7,sag:.18,dormers:Tt>6?[{s:-Tt*.3,side:1},{s:Tt*.3,side:-1}]:[]});{let he=It+2.2,Oe=gt-1.2,Ce=Math.min(ie*Math.tan(Ci(58)),$t-.8);st(Lt-ie,Lt+ie,-he,he,0,Oe,D.masonry,ye(X,.97)),xt({c:G(Lt,0),u:[j,Q],a:he,b:ie,eave:Oe,rise:Ce,hip:!1,mat:"slate",tint:[.5,.51,.55],wall:"stone",gable:X,oe:.35,og:.3,seed:11,sag:.1});{let Le=[.3,.31,.32],Re=O+.4,Te=gt-$t*.4/O,Ve=gt+$t-.2,be=ie+.35,ze=Oe-Ce*.35/ie,dn=Oe+Ce,ln=gn=>(Ve-gn)*Re/(Ve-Te),Mn=(gn,Pn,fn)=>{let[In,$n]=G(gn,Pn);return qt(In,$n,fn+.06)};if(dn<Ve&&ze>Te)for(let gn of[-1,1])for(let Pn of[-1,1]){let fn=[Lt+gn*be,Pn*ln(ze),ze],In=[Lt,Pn*ln(dn),dn],$n=.28;D.masonry.quad(Mn(fn[0]-$n,fn[1],fn[2]),Mn(fn[0]+$n,fn[1],fn[2]),Mn(In[0]+$n*.4,In[1],In[2]),Mn(In[0]-$n*.4,In[1],In[2]),null,[0,0],[.1,0],[.1,1],[0,1],Le)}if(Kt)for(let gn of[-1,1]){let Pn=gn*O,fn=gn*(O+.35);D.masonry.quad(Mn(J-et+.1,Pn,vt+.1),Mn(J+et-.1,Pn,vt+.1),Mn(J+et-.1,fn,vt-.1),Mn(J-et+.1,fn,vt-.1),null,[0,0],[1,0],[1,.1],[0,.1],Le)}}for(let Le of[-1,1])it(Lt,Le*he,Le,2.4,Oe-1.6,.9)}{let he=It+.45,Oe=Kt?Dt-.4:7.4;for(let Ce=J-et+1.6+Zt(x.c[1])*1.2,Le=0;Ce<J+et-1.2;Ce+=3.6+Zt(Ce*7.7+Le)*2.6,Le++)if(!(Math.abs(Ce-Lt)<ie+.9))for(let Re of[-1,1]){if(Zt(Ce*1.7+Re*3.3)<.18)continue;let Te=Re*he,Ve=.36+Zt(Ce+Re)*.14,be=.42+Zt(Ce*2.3+Re)*.2,ze=Oe-Zt(Ce*5.1+Re)*.9;st(Ce-Ve,Ce+Ve,Te-be,Te+be,0,ze*.55,D.masonry,ye(X,.88+Zt(Ce)*.08)),st(Ce-Ve*.8,Ce+Ve*.8,Te-be*.55-Re*.15,Te+be*.55-Re*.15,ze*.55,ze,D.masonry,ye(X,.86));let[dn,ln]=G(Ce-Ve*.8,Te+Re*be*.4),[Mn,gn]=G(Ce+Ve*.8,Te+Re*be*.4),[Pn,fn]=G(Ce+Ve*.8,Te-Re*be*.7),[In,$n]=G(Ce-Ve*.8,Te-Re*be*.7),Ps=Re>0?[qt(dn,ln,ze),qt(Mn,gn,ze),qt(Pn,fn,ze+.7),qt(In,$n,ze+.7)]:[qt(Mn,gn,ze),qt(dn,ln,ze),qt(In,$n,ze+.7),qt(Pn,fn,ze+.7)];D.masonry.quad(...Ps,null,[0,0],[.2,0],[.2,.2],[0,.2],ye(X,.8))}}let Ft=3.2,Gt=O*.72,Wt=J-et-Ft+.2;st(Wt-Ft,Wt+Ft,-Gt,Gt,0,7.5,D.masonry,X),it(Wt-Ft,0,-1,2.6,5.6,.75,!1),xt({c:G(Wt,0),u:x.u,a:Ft,b:Gt,eave:7.5,rise:Gt*Math.tan(Ci(54)),hip:!0,mat:"slate",tint:[.48,.5,.53],wall:"stone",gable:X,oe:.35,og:.2,seed:4});let re=ti(Lt+(Lt<J?1:-1)*(ie+3.2),J-et+2.2,J+et-2.2),ce=It;st(re-1.8,re+1.8,ce,ce+3.6,0,3.6,D.masonry,X),xt({c:G(re,ce+1.9),u:[j,Q],a:1.9,b:1.8,eave:3.6,rise:2.4,hip:!1,mat:"slate",tint:[.52,.54,.58],wall:"stone",gable:X,oe:.3,og:.3,seed:5});{let he=(Ce,Le,Re)=>{let[Te,Ve]=G(re+Ce,Le);return qt(Te,Ve,Re)},Oe=[j,0,-Q];D.trim.quad(he(-.7,ce+3.62,0),he(.7,ce+3.62,0),he(.7,ce+3.62,2.6),he(-.7,ce+3.62,2.6),Oe,[0,0],[.1,0],[.1,.1],[0,.1],At),st(re-1.4,re+1.4,ce+3.6,ce+4.4,0,.18,D.masonry,Qt(11576464)),st(re-1.2,re+1.2,ce+3.6,ce+4,.18,.36,D.masonry,Qt(12102808))}let ee=yt/2,zt=C?12:21,xe=C?17:31;st(H-ee,H+ee,-ee,ee,0,zt,D.masonry,X),st(H-ee*.92,H+ee*.92,-ee*.92,ee*.92,zt,xe,D.masonry,ye(X,.95));for(let he of[7,14])st(H-ee-.12,H+ee+.12,-ee-.12,ee+.12,he,he+.3,D.masonry,Qt(12102808));st(H-ee-.25,H+ee+.25,-ee-.25,ee+.25,zt-.6,zt,D.masonry,Qt(11576464)),st(H-ee*.92-.3,H+ee*.92+.3,-ee*.92-.3,ee*.92+.3,xe,xe+.7,D.masonry,Qt(11576464));for(let he of[-1,1])for(let Oe of[-1,1])st(H+he*ee-.65,H+he*ee+.65,Oe*ee-.65,Oe*ee+.65,0,9,D.masonry,ye(X,.9)),st(H+he*ee-.5,H+he*ee+.5,Oe*ee-.5,Oe*ee+.5,9,zt-2,D.masonry,ye(X,.88));let de=ee*.92;for(let he=0;he<4;he++){let Oe=he*Math.PI/2,Ce=Math.cos(Oe),Le=Math.sin(Oe),Re=[B*Ce-j*Le,0,-(k*Ce-Q*Le)];for(let Ve of[-.42,.42]){let be=(ze,dn,ln)=>{let Mn=H+Ce*(de+ln)-Le*(Ve*de+ze),gn=Le*(de+ln)+Ce*(Ve*de+ze),[Pn,fn]=G(Mn,gn);return qt(Pn,fn,dn)};D.masonry.quad(be(-.8,zt+2.7,.04),be(.8,zt+2.7,.04),be(.8,zt+7.6,.04),be(-.8,zt+7.6,.04),Re,[0,0],[.4,0],[.4,1],[0,1],bt),D.masonry.tri(be(-.8,zt+7.6,.04),be(.8,zt+7.6,.04),be(0,zt+8.6,.04),Re,[0,0],[.4,0],[.2,.3],bt),D.trim.quad(be(-.55,zt+3,.08),be(.55,zt+3,.08),be(.55,zt+7.4,.08),be(-.55,zt+7.4,.08),Re,[0,0],[.1,0],[.1,.1],[0,.1],At),D.trim.tri(be(-.55,zt+7.4,.08),be(.55,zt+7.4,.08),be(0,zt+8.1,.08),Re,[0,0],[.1,0],[0,.1],At);for(let ze=zt+3.4;ze<zt+7.2;ze+=.55)D.trim.quad(be(-.5,ze,.14),be(.5,ze,.14),be(.5,ze+.12,.1),be(-.5,ze+.12,.1),[Re[0],.5,Re[2]],[0,0],[.2,0],[.2,.05],[0,.05],Qt(3812900))}let Te=(Ve,be,ze)=>{let dn=H+Ce*(ee+ze)-Le*Ve,ln=Le*(ee+ze)+Ce*Ve,[Mn,gn]=G(dn,ln);return qt(Mn,gn,be)};D.masonry.quad(Te(-.7,8.7,.04),Te(.7,8.7,.04),Te(.7,13.2,.04),Te(-.7,13.2,.04),Re,[0,0],[.3,0],[.3,1],[0,1],bt),D.trim.quad(Te(-.45,9,.08),Te(.45,9,.08),Te(.45,13,.08),Te(-.45,13,.08),Re,[0,0],[.1,0],[.1,.1],[0,.1],At);for(let Ve=0;Ve<12;Ve++){let be=Ve/12*Math.PI*2,ze=(Ve+1)/12*Math.PI*2;D.masonry.tri(Te(0,17,.05),Te(Math.cos(be),17+Math.sin(be),.05),Te(Math.cos(ze),17+Math.sin(ze),.05),Re,[0,0],[.1,0],[0,.1],Qt(15722192))}}let Me=(he,Oe,Ce,Le,Re,Te,Ve,be)=>{for(let ze=0;ze<Te;ze++){let dn=ze/Te*Math.PI*2+Math.PI/Te,ln=(ze+1)/Te*Math.PI*2+Math.PI/Te,Mn=qt(he+Math.cos(dn)*Re,Oe+Math.sin(dn)*Re,Ce),gn=qt(he+Math.cos(ln)*Re,Oe+Math.sin(ln)*Re,Ce),Pn=qt(he,Oe,Le),fn=Math.hypot(Re,Le-Ce),In=2*Re*Math.sin(Math.PI/Te);D[Ve].tri(Mn,gn,Pn,null,[0,0],[In/2.4,0],[In/4.8,fn/2.4],ye(be,.85),ye(be,.85),be)}};for(let he of[-1,1])for(let Oe of[-1,1]){let[Ce,Le]=G(H+he*(ee*.92+.05),Oe*(ee*.92+.05));D.masonry.box(Ce,Le,xe,xe+1.6,.45,.45,Math.atan2(k,B),Qt(13155238),Qt(13155238),1.6),Me(Ce,Le,xe+1.6,xe+5.2,.5,4,"masonry",Qt(12628636))}let[Ae,Ee]=G(H,0),De=yt*(C?1:2.35);Me(Ae,Ee,xe+.6,xe+.6+De,ee,8,"slate",[.5,.52,.56]);for(let he=0;he<4;he++){let Oe=he*Math.PI/2+Math.atan2(k,B),Ce=Math.cos(Oe),Le=Math.sin(Oe),Re=ee*.62,Te=xe+.6+De*.28,Ve=(be,ze,dn)=>qt(Ae+Ce*be-Le*ze,Ee+Le*be+Ce*ze,dn);D.trim.quad(Ve(Re,-.5,Te),Ve(Re,.5,Te),Ve(Re,.5,Te+1.3),Ve(Re,-.5,Te+1.3),[Ce,0,-Le],[0,0],[.1,0],[.1,.1],[0,.1],Qt(1380622));for(let be of[1,-1])D.slate.quad(Ve(Re+.3,be*.7,Te+1.2),Ve(Re+.3,0,Te+1.9),Ve(Re-.9,0,Te+1.9),Ve(Re-.9,be*.7,Te+1.2),null,[0,0],[.3,0],[.3,.4],[0,.4],[.55,.56,.6])}D.trim.box(Ae,Ee,xe+.6+De,xe+2.4+De,.06,.06,0,Qt(2762274)),D.trim.box(Ae,Ee,xe+1.6+De,xe+1.75+De,.5,.05,Math.atan2(k,B),Qt(2762274));let Qe=[G(-K-6,-O-6),G(K+4,-O-6),G(K+4,O+6),G(-K-6,O+6)];return{centre:G(H,0),top:xe+.6+De+_i,yard:Qe,ring:[G(-K-7,-It-2.5),G(K,-It-2.5),G(K,It+4),G(-K-7,It+4)]}}let en=new wn,rn=[];l.add(en);function vn(x,C){let B={};for(let j of ot){let Q=x[j];if(!Q.count||Rt.has(j))continue;let K=Q.mesh(Bt(j));if(j==="glow"&&(K.castShadow=!1,on.push(K),K.visible=W.uNight.value>.02),K.userData.ranges=[],C.add(K),rn.push(K),B[j]=K,j==="detail"){K.castShadow=!0,K.geometry.computeBoundingSphere();let O=K.geometry.boundingSphere.center;K.userData.centre=[O.x,O.y,O.z],Kn.push(K)}}let k=new Map;for(let j of V)j.T===x&&(j.ranges=[],ot.forEach((Q,K)=>{let O=j.end[K]-j.start[K];if(O<=0)return;if(Rt.has(Q)){let H=`${Q}:${Math.floor(j.x/Y)}:${Math.floor(j.y/Y)}`;k.has(H)||k.set(H,{k:Q,parts:[]}),k.get(H).parts.push([j,j.start[K],O]);return}let yt={mesh:B[Q],start:j.start[K],count:O};j.ranges.push(yt),B[Q].userData.ranges.push([yt.start,yt.start+O,j])}));for(let{k:j,parts:Q}of k.values()){let K=x[j],O=Q.reduce((it,gt)=>it+gt[2],0),yt=new Float32Array(O*3),H=new Float32Array(O*3),et=new Float32Array(O*2),J=new Float32Array(O*3),G=0;for(let[,it,gt]of Q)yt.set(K.pos.slice(it*3,(it+gt)*3),G*3),H.set(K.nor.slice(it*3,(it+gt)*3),G*3),et.set(K.uv.slice(it*2,(it+gt)*2),G*2),J.set(K.col.slice(it*3,(it+gt)*3),G*3),G+=gt;let nt=new Je;nt.setAttribute("position",new cn(yt,3)),nt.setAttribute("normal",new cn(H,3)),nt.setAttribute("uv",new cn(et,2)),nt.setAttribute("color",new cn(J,3));let st=new Ye(nt,Bt(j));st.castShadow=st.receiveShadow=!0,st.visible=!1,nt.computeBoundingSphere();let X=nt.boundingSphere.center;st.userData.centre=[X.x,X.y,X.z],st.userData.rad=nt.boundingSphere.radius,st.userData.ranges=[],G=0;for(let[it,,gt]of Q){let Nt={mesh:st,start:G,count:gt};it.ranges.push(Nt),st.userData.ranges.push([G,G+gt,it]),G+=gt}C.add(st),rn.push(st),He.push(st)}for(let j of V)j.T===x&&(delete j.T,delete j.start,delete j.end);for(let j of ot)x[j]=null;return B}let Kn=[],on=[],He=[];for(let x of ft.values())vn(x,en);b.buildings+=b.infill+(b.sheds||0);let xi=Qd({half:a,phone:n,noiseTex:M,U:W,floor:d.floor??-150});l.add(xi.group);let an=V.filter(x=>x.rings).flatMap(x=>x.rings),kn=5,ni=Math.ceil(2*a/kn),jn=new Float32Array(ni*ni).fill(1e9);for(let x of V)if(x.rings&&x.r){let C=Math.max(0,Math.floor((x.x-x.r-45+a)/kn)),B=Math.min(ni-1,Math.floor((x.x+x.r+45+a)/kn)),k=Math.max(0,Math.floor((x.y-x.r-45+a)/kn)),j=Math.min(ni-1,Math.floor((x.y+x.r+45+a)/kn));for(let Q=k;Q<=j;Q++)for(let K=C;K<=B;K++){let O=Math.hypot(K*kn-a+2.5-x.x,Q*kn-a+2.5-x.y)-x.r;O<jn[Q*ni+K]&&(jn[Q*ni+K]=O)}}let Rs=(x,C)=>{let B=Math.floor((x+a)/kn),k=Math.floor((C+a)/kn);return B>=0&&k>=0&&B<ni&&k<ni?jn[k*ni+B]:1e9},_n={at:(x,C)=>Rs(x,C)<20},Si={at:(x,C)=>Rs(x,C)<45},Cs=(x,C)=>xr(x/85+3.1,C/85-1.7)*.75+xr(x/31-7.3,C/31+2.2)*.25,li=o.trees.filter(([x,C,,B])=>{if(I.at(x,C)||!f(x,C,8))return!1;if(B)return!0;let k=Zt(x*.71+C*1.37),j=Cs(x,C);return j<.4?k<.06:_n.at(x,C)?k<.5+(j-.4)*.8:Si.at(x,C)?k<.8:!0});if(s||n)for(let x=-a;x<a;x+=7)for(let C=-a;C<a;C+=7){let B=C+(Zt(x*.13)-.5)*2,k=x+(Zt(C*.17)-.5)*1.2;Cs(B,k)>.34||!Si.at(B,k)||_n.at(B,k)&&Zt(B+k)<.5||xr(B/60+9.1,k/60)<.45||!f(B,k,10)||v.at(B,k)||I.at(B,k)||As(B,k,6)||li.push([B,k,1.6+Zt(B*3.1+k)*.8,1])}let Qi=li.concat(E),Wn=jd(Qi,{phone:n,sunDir:p,bushes:T.filter(([x,C])=>f(x,C,8)),hAt:u,U:W,nearWater:(x,C)=>As(x,C,14),wild:{list:xi.trees,at:xi.height},impostors:t.impostors!==!1});l.add(Wn.group),b.trees=Wn.count;let ts=c_(o,{occ:v,houses:I,r:c,art:e,noiseTex:M,church:Ke,phone:n,plots:P,hAt:u,U:W,inside:f,rings:an,markets:V.filter(x=>x.type==="market"||x.type==="covered"),gates:qe?.gates||[]});l.add(ts.group),b.clutter=ts.count;for(let x of[...Wn.items,...ts.items])V.push(x),at.set(x.id,x);rn.push(...ts.pickables);let Jl=()=>({rings:V.filter(x=>x.rings&&!x.edit?.del).flatMap(x=>x.edit?x.rings.map(C=>C.map(B=>wr(x,B))):x.rings),trees:V.filter(x=>x.type==="tree"&&!x.edit?.del).map(x=>{let[C,B]=x.edit?wr(x,[x.x,x.y]):[x.x,x.y];return[C,B,x.H*.6*(x.edit?.s??1)]}),blots:V.filter(x=>x.blot&&!x.edit?.del).map(x=>{let[C,B]=x.edit?wr(x,[x.x,x.y]):[x.x,x.y];return[C,B,x.blot*(x.edit?.s??1)]})}),fs=u_(o,{art:e,size:t.groundSize||(n?2048:4096),noiseTex:M,church:Ke,half:a,plots:P,hAt:u,phone:n,U:W,...Jl()});l.add(fs.mesh),fs.water&&l.add(fs.water);let Xu=h_({ground:fs,hAt:u,half:a,phone:n,onBuilding:(x,C)=>I.at(x,C)===1,inside:f,mats:ts.mats});l.add(Xu.group);let ci=new co(Bi.sun,Bi.sunPower);ci.castShadow=!0;let Kl=t.shadowSize||(n?2048:4096);ci.shadow.mapSize.set(Kl,Kl),ci.shadow.bias=-3e-4,ci.shadow.normalBias=.25,ci.shadow.camera.near=1,ci.shadow.camera.far=1800;let qu=new lo(9345248,6968384,.5);l.add(ci,ci.target,qu);let Yu=hs(Fv(y,g),{repeat:!1,aniso:1});Yu.mapping=Yo;let Ii=null,Po=new Sl,P0=new Xi(new ht(0,1,0),0),$u=new ht;function I0(x,C){x.updateMatrixWorld();let B=1e9,k=1e9,j=-1e9,Q=-1e9;for(let[G,nt]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){Po.setFromCamera(new se(G,nt),x);let st=Po.ray.direction,X;st.y<-.05&&Po.ray.intersectPlane(P0,$u)?X=$u.clone():X=Po.ray.origin.clone().addScaledVector(new ht(st.x,0,st.z).normalize(),900);let it=Po.ray.origin;X.distanceTo(it)>1100&&(X=it.clone().add(X.sub(it).setLength(1100))),B=Math.min(B,X.x),j=Math.max(j,X.x),k=Math.min(k,X.z),Q=Math.max(Q,X.z)}let K=(B+j)/2,O=(k+Q)/2,yt=Math.max(40,Math.hypot(j-B,Q-k)/2)*1.1+30;if(yt=Math.min(yt,n?380:520),!C&&Ii&&Math.hypot(Ii.x-K,Ii.z-O)<Ii.R*.22&&yt<Ii.R*1&&yt>Ii.R*.6)return!1;yt=Math.ceil(yt/20)*20;let H=2*yt/Kl,et=G=>Math.round(G/H)*H;Ii={x:et(K),z:et(O),R:yt};let J=ci.shadow.camera;return J.left=-yt,J.right=yt,J.top=yt,J.bottom=-yt,J.updateProjectionMatrix(),ci.target.position.set(Ii.x,u(Ii.x,-Ii.z),Ii.z),ci.position.copy(ci.target.position).addScaledVector(p,800),ci.target.updateMatrixWorld(),ci.updateMatrixWorld(),!0}let D0=new je,L0=new je,N0=new je,U0=new je,F0=new je;function wr(x,[C,B]){let k=x.edit||{},j=Math.cos(k.rot||0),Q=Math.sin(k.rot||0),K=k.s??1,O=C-x.x,yt=B-x.y;return[x.x+(k.dx||0)+K*(j*O-Q*yt),x.y+(k.dy||0)+K*(Q*O+j*yt)]}function B0(x,C,B){let k=C.del?1e-4:C.s??1,j=x.x+(C.dx||0),Q=x.y+(C.dy||0),K=u(j,Q)-u(x.x,x.y)+(C.lift||0);return B.makeTranslation(j,x.z0+K,-Q),B.multiply(L0.makeRotationY(C.rot||0)).multiply(N0.makeScale(k,k,k)).multiply(U0.makeTranslation(-x.x,-x.z0,x.y)),B}function Zu(x){x.z0===void 0&&(x.z0=x.z??u(x.x,x.y));let C=x.edit||{},B=B0(x,C,D0),k=B.elements,j=Math.cos(C.rot||0),Q=Math.sin(C.rot||0);for(let K of x.ranges||[]){let O=K.mesh.geometry,yt=O.attributes.position,H=O.attributes.normal,et=K.start*3,J=(K.start+K.count)*3;K.base||(K.base={p:yt.array.slice(et,J),n:H.array.slice(et,J)});let G=K.base.p,nt=K.base.n,st=yt.array,X=H.array;for(let it=0;it<G.length;it+=3){let gt=G[it],Nt=G[it+1],Kt=G[it+2];st[et+it]=k[0]*gt+k[4]*Nt+k[8]*Kt+k[12],st[et+it+1]=k[1]*gt+k[5]*Nt+k[9]*Kt+k[13],st[et+it+2]=k[2]*gt+k[6]*Nt+k[10]*Kt+k[14];let Dt=nt[it],vt=nt[it+2];X[et+it]=j*Dt+Q*vt,X[et+it+1]=nt[it+1],X[et+it+2]=-Q*Dt+j*vt}yt.addUpdateRange(et,J-et),yt.needsUpdate=!0,H.addUpdateRange(et,J-et),H.needsUpdate=!0,K.mesh.userData.dirty=!0}if(x.inst){let[K,O]=x.inst;x.baseM||(x.baseM=new je,K.getMatrixAt(O,x.baseM)),K.setMatrixAt(O,F0.multiplyMatrices(B,x.baseM)),K.instanceMatrix.needsUpdate=!0,K.userData.dirty=!0}x.matrix&&(x.baseM||(x.baseM=x.matrix.clone()),x.matrix.multiplyMatrices(B,x.baseM),Wn.dirty())}let jl=new wn;l.add(jl);function Ju(x){let{id:C,x:B,y:k}=x;if(at.has(C))return at.get(C);let j=null;if(x.from){let Q=at.get(x.from);if(!Q)return null;if(Q.ranges){j={id:C,type:Q.type,x:B,y:k,r:Q.r,z:u(B,k),ranges:[],rings:Q.rings&&Q.rings.map(H=>H.map(([et,J])=>[et+B-Q.x,J+k-Q.y]))};let K=j.z-(Q.z0??Q.z),O=B-Q.x,yt=k-Q.y;for(let H of Q.ranges){let et=H.mesh.geometry,J=H.start*3,G=(H.start+H.count)*3,nt=new Je,st=(H.base?H.base.p:et.attributes.position.array.slice(J,G)).slice();for(let it=0;it<st.length;it+=3)st[it]+=O,st[it+1]+=K,st[it+2]-=yt;nt.setAttribute("position",new cn(st,3)),nt.setAttribute("normal",new cn((H.base?H.base.n:et.attributes.normal.array.slice(J,G)).slice(),3)),nt.setAttribute("uv",new cn(et.attributes.uv.array.slice(H.start*2,(H.start+H.count)*2),2)),nt.setAttribute("color",new cn(et.attributes.color.array.slice(J,G),3));let X=new Ye(nt,H.mesh.material);X.castShadow=H.mesh.castShadow,X.receiveShadow=!0,X.userData.ranges=[[0,H.count,j]],jl.add(X),rn.push(X),j.ranges.push({mesh:X,start:0,count:H.count})}}else Q.type==="tree"?j=Wn.add(Q.kind,B,k,Q):Q.inst&&(j=ts.add(Q.kind,B,k,Q))}else if(mt[x.type]||x.type==="church"){let Q=lt(),K=x.rot0??0;if(x.type==="church"){let yt={c:[B,k],u:[Math.cos(K),Math.sin(K)],a:17,b:6.5,fill:1},H=[[-17,-6.5],[17,-6.5],[17,6.5],[-17,6.5]].map(([J,G])=>[B+yt.u[0]*J-yt.u[1]*G,k+yt.u[1]*J+yt.u[0]*G]);U(C,"church",B,k,22,H,Q);let et=ke(yt);j=kt({rings:[et.yard.concat([et.yard[0]])]})}else{let[yt,H]=fe(x.type,.5,.5);j=Ot(C,x.type,B,k,K,yt,H,Q)}V.pop(),at.delete(C),j.T=Q;let O=V.length;V.push(j),vn(Q,jl),V.length=O}else x.type==="tree"||x.type==="bush"||x.type.startsWith("tree:")?j=Wn.add(x.type,B,k,null):j=ts.add(x.type,B,k,null);return j?(j.id=C,j.added=!0,V.push(j),at.set(C,j),j):null}for(let x of r.added||[])Ju(x);for(let[x,C]of Object.entries(r.objects||{})){let B=at.get(x);B&&(B.edit=C,Zu(B))}let Ku=()=>{for(let x of rn)x.userData.dirty&&(x.geometry.computeBoundingSphere(),x.isInstancedMesh&&x.computeBoundingSphere(),x.userData.dirty=!1)};(Object.keys(r.objects||{}).length||(r.added||[]).length)&&(Ku(),fs.repaint(Jl()));let O0=(x,C)=>{let B=x.userData.ranges,k=0,j=B.length-1;for(;k<=j;){let Q=k+j>>1;if(C<B[Q][0])j=Q-1;else if(C>=B[Q][1])k=Q+1;else return B[Q][2]}return null};return{root:l,sun:ci,fill:qu,sunDir:p,sky:Yu,stats:b,church:Ke,scene:o,objects:V,plots:P,byId:at,hAt:u,ground:fs,U:W,smoke:S,glows:_,area:h,wall:qe,inside:f,trees:Wn,wild:xi,land:d,fog:new ro(Bi.fog,Bi.fogDensity),background:new Ie(Bi.fog),update(x,C=!1){Wn.lod(x),Xu.update(x);let B=n?80:100,k=W.uNight.value>.02;for(let K of on)K.visible=k;for(let K of Kn){let O=K.userData.centre;K.visible=Math.hypot(x.position.x-O[0],x.position.y-O[1],x.position.z-O[2])<B+ut*.71}let j=!1,Q=n?34:48;for(let K of He){let O=K.userData.centre,yt=Math.hypot(x.position.x-O[0],x.position.y-O[1],x.position.z-O[2])<Q+K.userData.rad;yt!==K.visible&&(K.visible=yt,j=!0)}return I0(x,C||j)},setSun(x){p.copy(x),Ii=null},materials:[Wn.material],pick(x){let C=x.intersectObjects([...rn,...Wn.pickables()],!1);for(let O of C){let yt=O.object.userData.ranges?O0(O.object,O.faceIndex*3):O.object.userData.items?.[O.instanceId];if(yt&&!yt.edit?.del)return{object:yt,point:O.point}}let B=x.intersectObject(fs.mesh,!1)[0];if(!B)return null;let k=B.point.x,j=-B.point.z,Q=null,K=1e9;for(let O of[...o.lines,...o.waterLines||[]])if(O.i!==void 0)for(let yt=0;yt<O.p.length-1;yt++){let H=zn(k,j,...O.p[yt],...O.p[yt+1])-O.w/2;H<K&&(K=H,Q=O)}return{point:B.point,line:K<1.5?Q:null}},groundAt(x){let C=x.intersectObject(fs.mesh,!1)[0];return C?C.point:null},onBuilding(x,C){return I.at(x,C)===1},edit(x,C){x.edit=C,Zu(x)},add:Ju,commit({ground:x=!0}={}){Ku(),x&&fs.repaint(Jl())},smokeNow(){return S.map(x=>{let C=x.owner&&at.get(x.owner);if(!C||!C.edit)return x;if(C.edit.del)return null;let[B,k]=wr(C,[x.x,x.y]);return{...x,x:B,y:k,z:x.z+u(B,k)-u(x.x,x.y)}}).filter(Boolean)},wheelsNow(){return R.map(x=>{let C=x.owner&&at.get(x.owner);if(!C||!C.edit)return x;if(C.edit.del)return null;let[B,k]=wr(C,[x.x,x.y]);return{...x,x:B,y:k,z:x.z+u(B,k)-u(x.x,x.y),ang:x.ang+(C.edit.rot||0),R:x.R*(C.edit.s??1)}}).filter(Boolean)},glowsNow(){return _.map(x=>{let C=x.owner&&at.get(x.owner);if(!C||!C.edit)return x;if(C.edit.del)return null;let[B,k]=wr(C,[x.x,x.y]);return{...x,x:B,y:k,z:x.z+u(B,k)-u(x.x,x.y)}}).filter(Boolean)}}}function e0(i,t){let e=i.length-1,n=Mi(i)>0?1:-1,s=[],r=(o,a)=>{let l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;return[(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n]};for(let o=0;o<e;o++){let a=i[(o-1+e)%e],l=i[o],c=i[o+1],h=r(a,l),d=r(l,c),u=1+h[0]*d[0]+h[1]*d[1],f=t/Math.max(u,.3);s.push([l[0]+(h[0]+d[0])*f,l[1]+(h[1]+d[1])*f])}return s.push(s[0]),s}function ha(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function n0(i){let t=i.slice(0,-1),e=Math.abs(Mi(i)),n=ls(t,e);if(!n)return[];if(n.fill>.9||e<40)return[{c:n.c,u:n.u,a:n.a,b:n.b}];let[s,r]=n.u,o=-r,a=s,l=.5,c=Math.ceil(2*n.a/l),h=Math.ceil(2*n.b/l),d=t.map(([y,g])=>[(y-n.c[0])*s+(g-n.c[1])*r,(y-n.c[0])*o+(g-n.c[1])*a]),u=new Uint8Array(c*h);for(let y=0;y<h;y++){let g=-n.b+(y+.5)*l,p=[];for(let b=0;b<d.length;b++){let M=d[b],v=d[(b+1)%d.length];M[1]>g!=v[1]>g&&p.push(M[0]+(g-M[1])/(v[1]-M[1])*(v[0]-M[0]))}p.sort((b,M)=>b-M);for(let b=0;b+1<p.length;b+=2)for(let M=Math.max(0,Math.ceil((p[b]+n.a)/l-.5));M<Math.min(c,Math.floor((p[b+1]+n.a)/l+.5));M++)u[y*c+M]=1}let f=[],m=new Int32Array(c);for(let y=0;y<5;y++){let g=null;m.fill(0);for(let E=0;E<h;E++){for(let P=0;P<c;P++)m[P]=u[E*c+P]?m[P]+1:0;let T=[];for(let P=0;P<=c;P++){let S=P<c?m[P]:0,_=P;for(;T.length&&T[T.length-1][1]>=S;){let[R,$]=T.pop(),L=$*(P-R);$>0&&(!g||L>g.area)&&(g={area:L,i0:R,i1:P,j0:E-$+1,j1:E+1}),_=R}T.push([_,S])}}if(!g)break;let p=(g.i1-g.i0)*l,b=(g.j1-g.j0)*l;if(Math.min(p,b)<2.6||p*b<14)break;for(let E=g.j0;E<g.j1;E++)for(let T=g.i0;T<g.i1;T++)u[E*c+T]=0;let M=-n.a+(g.i0+g.i1)/2*l,v=-n.b+(g.j0+g.j1)/2*l,I=[n.c[0]+s*M+o*v,n.c[1]+r*M+a*v];f.push(p>=b?{c:I,u:[s,r],a:p/2,b:b/2}:{c:I,u:[o,a],a:b/2,b:p/2})}return f}function un(i,t){let e=i.getAttribute("position").count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t[0],n[s*3+1]=t[1],n[s*3+2]=t[2];return i.setAttribute("color",new cn(n,3)),i.index?i.toNonIndexed():i}function zv(){let i=new Fn(.32,.32,.92,9,3),t=i.getAttribute("position"),e=t.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.getY(s),o=1+.12*Math.cos(r/.46*Math.PI*.5);t.setX(s,t.getX(s)*o),t.setZ(s,t.getZ(s)*o);let a=Math.abs(Math.abs(r)-.3)<.05||Math.abs(r)>.44?.45:1;n[s*3]=n[s*3+1]=n[s*3+2]=a}return i.translate(0,.46,0),i.computeVertexNormals(),i.setAttribute("color",new cn(n,3)),i.toNonIndexed()}function Hv(){let i=[],t=new Un(2.3,.18,1.25);t.translate(0,.72,0),i.push(un(t,[1,1,1]));for(let s of[-.6,.6]){let r=new Un(2.3,.4,.07);r.translate(0,.98,s),i.push(un(r,[.9,.9,.9]))}for(let s of[-1.12,1.12]){let r=new Un(.07,.4,1.25);r.translate(s,.98,0),i.push(un(r,[.9,.9,.9]))}for(let s of[-.72,.72]){let r=new Fn(.55,.55,.09,14);r.rotateX(Math.PI/2),r.translate(.15,.55,s),i.push(un(r,[.5,.45,.4]))}for(let s of[-.35,.35]){let r=new Un(1.9,.08,.08);r.rotateZ(.28),r.translate(2,.42,s),i.push(un(r,[.8,.8,.8]))}let e=new Un(1.4,.4,.9);e.translate(-.2,1,0),i.push(un(e,[1.3,1.15,.8]));let n=Jn(i);return n.computeVertexNormals(),n}function Vv(){let i=[],t=[[4,0],[3,1],[2,2]];for(let[e,n]of t)for(let s=0;s<e;s++){let r=new Fn(.13,.13,1.6,7);r.rotateX(Math.PI/2),r.translate((s-(e-1)/2)*.27,.13+n*.23,0),i.push(un(r,[.85+s%2*.15,.8,.72]))}return Jn(i)}function Au(i){let t=new ur(.5,0),e=t.getAttribute("position"),n=sn(i);for(let r=0;r<e.count;r++){let o=.75+n()*.4;e.setXYZ(r,e.getX(r)*o,e.getY(r)*o*.6,e.getZ(r)*o)}let s=aa(t,.001);return s.computeVertexNormals(),un(s.toNonIndexed(),[1,1,1])}function Gv(){return un(new Un(.8,.7,.8).translate(0,.35,0),[1,1,1])}function Wv(){let i=new dr(.32,8,6);return i.scale(1,.75,.8),i.translate(0,.22,0),un(i,[1.5,1.35,1.05])}function o0(i){let t=sn(i),e=[],n=[];for(let o=0;o<9;o++){let a=t()*6.28,l=t()*.12,c=Math.cos(a)*l,h=Math.sin(a)*l,d=.25+t()*.35,u=.025+t()*.02,f=.1+t()*.18,m=a+(t()-.5),y=c+Math.cos(m)*f,g=h+Math.sin(m)*f,p=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-p,0,h-b,c+p,0,h+b,y,d,g);let M=.75+t()*.5;n.push(.35,.35,.3,.35,.35,.3,M,M,M*.9)}let s=new Je;s.setAttribute("position",new Ne(e,3)),s.setAttribute("color",new Ne(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function Xv(){let i=[],t=new Un(.11,1.05,.11);t.translate(-1.25,.52,0),i.push(un(t,[.8,.8,.8]));for(let[e,n]of[[.42,.02],[.82,-.03]]){let s=new Un(2.55,.07,.05);s.rotateZ(n),s.translate(0,e,0),i.push(un(s,[1,1,1]))}return Jn(i)}function qv(){let i=[];for(let t=0;t<5;t++){let e=new Fn(.03,.035,.9,4);e.translate(-1+t*.5,.45,0),i.push(un(e.toNonIndexed(),[.7,.7,.7]))}for(let t=0;t<6;t++){let e=new Un(2,.09,.07);e.translate(0,.12+t*.13,t%2?.02:-.02),i.push(un(e,[.95-t%2*.12,.92,.85]))}return Jn(i)}function Yv(){let i=new dr(1.3,10,7,0,Math.PI*2,0,Math.PI*.62);i.scale(1,1.25,1);let t=i.attributes.position;for(let n=0;n<t.count;n++){let s=1+Math.sin(t.getX(n)*7+t.getY(n)*5)*.04;t.setXYZ(n,t.getX(n)*s,t.getY(n),t.getZ(n)*s)}i.translate(0,-.35,0),i.computeVertexNormals();let e=[];for(let n=0;n<t.count;n++){let s=t.getY(n),r=.55+.45*Math.min(1,Math.max(0,(s+.35)/1.6)),o=.9+.2*Math.sin(t.getX(n)*13+t.getZ(n)*11);e.push(.95*r*o,.8*r*o,.52*r*o)}return i.setAttribute("color",new Ne(e,3)),i.index?i.toNonIndexed():i}function $v(){let i=[],t=new Un(2,.5,.7);t.translate(0,.35,0),i.push(un(t,[.9,.9,.9]));let e=new Un(1.85,.05,.55);return e.translate(0,.58,0),i.push(un(e,[.18,.2,.2])),Jn(i)}function Sn(i,t,e,n,s,r,o,a=0,l=0){let c=new Un(i,t,e);return a&&c.rotateX(a),l&&c.rotateZ(l),c.translate(n,s,r),un(c,o)}function Zv(){let i=[],t=Math.atan2(.9,3.8);for(let e of[-.22,.22])i.push(Sn(.06,3.9,.06,e,1.95,.5,[.9,.85,.75],t));for(let e=0;e<11;e++){let n=.3+e*.33;i.push(Sn(.5,.04,.04,0,n,.95-n/3.9*.9,[.8,.75,.66]))}return Jn(i)}function Jv(){return Jn([Sn(1.6,.07,.34,0,.45,.35,[1,.95,.85]),Sn(.08,.45,.3,-.65,.22,.35,[.8,.75,.68]),Sn(.08,.45,.3,.65,.22,.35,[.8,.75,.68])])}function Kv(i){let t=sn(i),e=[],n=[],s=[];for(let o=0;o<52;o++){let a=Math.pow(t(),1.3)*4.4,l=(t()-.5)*(2.4-a*.35),c=.16+t()*.2,h=.05+t()*.12,d=t()*6.3,u=.4+t()*.45;for(let f=0;f<3;f++){let m=d+f*2.09+(t()-.5)*.9,y=c*(.6+t()*.7);n.push(l+Math.cos(m)*y,a+.15+Math.sin(m)*y,h+(t()-.5)*.08),s.push(.06*u,.095*u,.035*u)}}let r=new Je;return r.setAttribute("position",new Ne(n,3)),r.setAttribute("color",new Ne(s,3)),r.setAttribute("uv",new Ne(new Array(n.length/3*2).fill(.5),2)),r.computeVertexNormals(),r}function jv(i){let t=sn(i),e=[],n=[];for(let o=0;o<16;o++){let a=t()*6.28,l=t()*.35,c=Math.cos(a)*l,h=Math.sin(a)*l,d=.9+t()*.9,u=.02+t()*.015,f=a+(t()-.5),m=.08+t()*.25,y=c+Math.cos(f)*m,g=h+Math.sin(f)*m,p=-Math.sin(a)*u,b=Math.cos(a)*u;e.push(c-p,0,h-b,c+p,0,h+b,y,d,g);let M=.7+t()*.4,v=t()<.3;if(n.push(.3,.32,.22,.3,.32,.22,v?.9*M:.55*M,v?.75*M:.62*M,v?.45*M:.32*M),o%5===0){let I=d*.82,E=d*.97,T=.035;for(let[P,S]of[[T,0],[0,T]])e.push(y*.85-P,I,g*.85-S,y*.85+P,I,g*.85+S,y*.9,E,g*.9),n.push(.22,.14,.08,.22,.14,.08,.26,.17,.1)}}let s=new Je;s.setAttribute("position",new Ne(e,3)),s.setAttribute("color",new Ne(n,3)),s.computeVertexNormals();let r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,r.getX(o)*.3,1,r.getZ(o)*.3);return s}function Qv(){let i=new Un(2.4,1.6,1.2);i.translate(0,.8,0);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)>1&&s.getZ(r)>0&&s.setZ(r,s.getZ(r)-.7)}i.computeVertexNormals();let t=new Fn(.55,.55,.3,12);t.rotateX(Math.PI/2-.35),t.translate(0,.95,.42);let e=new qs(.2,10);e.rotateX(-.35),e.translate(0,.98,.6);let n=new qs(.07,8);return n.rotateX(-.35),n.translate(0,.98,.61),Jn([un(i.toNonIndexed(),[.32,.36,.18]),un(t.toNonIndexed(),[.9,.75,.45]),un(e.toNonIndexed(),[1.3,1.3,1.25]),un(n.toNonIndexed(),[.08,.06,.05])])}function t_(){let i=[Sn(1.3,.8,1,0,.75,0,[1,.92,.8]),Sn(1.5,.06,1.25,0,1.25,0,[.7,.6,.5],.25),Sn(.3,.04,1,.55,.2,.75,[.85,.8,.7],-.45)];for(let[t,e]of[[-.55,-.4],[.55,-.4],[-.55,.4],[.55,.4]])i.push(Sn(.07,.4,.07,t,.18,e,[.7,.65,.58]));return Jn(i)}function e_(){let i=[],t=[],e=sn(41),n=(l,c,h,d)=>{i.push(...l,...c,...h),t.push(...d,...d,...d)},s=[.3,.21,.14],r=[.2,.14,.09];for(let l=0;l<5;l++){let c=-1.1+l*.55,h=[0,1,0,2,1][l],d=1.7,u=.24,f=.13;n([-d,0,c-u],[d,0,c-u],[d,f,c],r),n([-d,0,c-u],[d,f,c],[-d,f,c],r),n([-d,f,c],[d,f,c],[d,0,c+u],s),n([-d,f,c],[d,0,c+u],[-d,0,c+u],s);for(let m=0;m<8;m++){let y=-1.5+m*.43+(e()-.5)*.08,g=.8+e()*.4;if(h===0){let p=[.13,.2,.12],b=[.17,.26,.13],M=f,v=e()*6.28;for(let I=0;I<4;I++){let E=v+I/4*6.28,T=E+1.2,P=.2*g;n([y,M+.02,c],[y+Math.cos(E)*P,M+.06,c+Math.sin(E)*P],[y+Math.cos(T)*P,M+.08,c+Math.sin(T)*P],b)}for(let I=0;I<3;I++){let E=v+I/3*6.28,T=E+2.1,P=.09*g;n([y,M+.17*g,c],[y+Math.cos(E)*P,M+.05,c+Math.sin(E)*P],[y+Math.cos(T)*P,M+.05,c+Math.sin(T)*P],p)}}else if(h===1){let p=[.2,.3,.13];for(let b=0;b<3;b++){let M=e()*6.28,v=y+Math.cos(M)*.08,I=c+Math.sin(M)*.08,E=.022;n([y-E,f,c],[y+E,f,c],[v,f+.32*g,I],p)}}else{let p=[.3,.24,.17],b=[.16,.25,.11];n([y-.015,f,c],[y+.015,f,c],[y,f+1.3,c],p),n([y,f,c-.015],[y,f,c+.015],[y,f+1.3,c],p);for(let M=0;M<4;M++){let v=f+.25+M*.25,I=e()*6.28;n([y,v,c],[y+Math.cos(I)*.16,v+.1,c+Math.sin(I)*.16],[y+Math.cos(I+1)*.14,v-.06,c+Math.sin(I+1)*.14],b)}}}}let o=new Je;o.setAttribute("position",new Ne(i,3)),o.setAttribute("color",new Ne(t,3)),o.computeVertexNormals();let a=o.attributes.normal;for(let l=0;l<a.count;l++){let c=Math.abs(a.getY(l));a.setXYZ(l,a.getX(l)*.5,c+.6,a.getZ(l)*.5)}return o}function n_(){let i=[Sn(.08,2.2,.08,-2.4,1.1,0,[.7,.62,.52]),Sn(.08,2.2,.08,2.4,1.1,0,[.7,.62,.52]),Sn(4.8,.015,.015,0,2.05,0,[.5,.48,.45])],t=[[.44,.41,.36],[.4,.36,.3],[.36,.15,.1],[.38,.37,.36],[.17,.2,.3]];for(let e=0;e<5;e++){let n=.5+e%3*.2,s=.6+e%2*.35,r=new di(n,s);r.translate(-1.8+e*.9,2.04-s/2,0),i.push(un(r,t[e]))}return Jn(i)}function i_(){let i=[];for(let t=0;t<9;t++){let e=t/9*Math.PI*2,n=new oo(.17,0);n.scale(1.2,.7,1),n.translate(Math.cos(e)*.62,.08,Math.sin(e)*.62),i.push(un(n,[.26+t%3*.04,.24,.22]))}for(let t=0;t<3;t++){let e=new Fn(.06,.07,.9,5);e.rotateZ(Math.PI/2-.25),e.rotateY(t/3*Math.PI*2),e.translate(0,.16,0),i.push(un(e,[.12,.09,.07]))}i.push(un(new Fn(.4,.45,.05,8).translate(0,.03,0),[.08,.06,.05]));for(let t=0;t<3;t++){let e=t/3*Math.PI*2+.5,n=new Fn(.025,.03,1.5,4);n.rotateX(.32),n.translate(0,.72,.24),n.rotateY(e),i.push(un(n,[.42,.34,.26]))}return i.push(un(new Fn(.2,.15,.24,8).translate(0,.6,0),[.16,.15,.15])),Jn(i.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))}function s_(){let i=[];for(let e=0;e<3;e++){let n=e/3*Math.PI*2,s=new Fn(.025,.03,.95,4);s.rotateZ(.18),s.translate(.18,.47,0),s.rotateY(n),i.push(un(s,[.14,.13,.13]))}let t=new Fn(.36,.2,.26,10,1,!0);return t.translate(0,1,0),i.push(un(t,[.16,.14,.13])),i.push(un(new Fn(.33,.33,.04,10).translate(0,1.08,0),[.35,.12,.05])),Jn(i.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute("uv"),e)))}function r_(){let i=[];for(let[n,s]of[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]])i.push(Sn(.08,s<0?2.5:2.1,.08,n,(s<0?2.5:2.1)/2,s,[.5,.42,.34]));let t=[[.5,.46,.38],[.5,.2,.13]];for(let n=0;n<6;n++){let s=new di(.44,1.9);s.rotateX(-Math.PI/2+.21),s.translate(-1.1+n*.44,2.33,0),i.push(un(s,t[n%2]))}i.push(Sn(2.4,.06,1,0,.85,.25,[.75,.62,.48]));for(let n of[-1,1])i.push(Sn(.06,.85,.9,n,.42,.25,[.45,.38,.3]));let e=[[.9,.55,.25],[.55,.62,.3],[.95,.85,.6],[.7,.32,.22],[.6,.5,.35]];for(let n=0;n<7;n++){let s=new Fn(.15,.12,.14+n%3*.05,6);s.translate(-.95+n*.32,.95,.15+n%2*.25),i.push(un(s,e[n%5]))}return i.push(Sn(.5,.35,.4,-.6,.17,.9,[.85,.75,.58]),Sn(.4,.3,.4,.7,.15,.95,[.8,.72,.55])),Jn(i.map(n=>n.index?n.toNonIndexed():n).map(n=>(n.getAttribute("uv")&&n.deleteAttribute("uv"),n)))}function o_(){return Jn([Sn(.06,.06,1,0,3.3,.5,[.35,.3,.26]),Sn(.04,.5,.04,0,3.05,.95,[.35,.3,.26]),Sn(.05,.55,.75,0,2.6,.75,[1.1,.9,.6])])}function a_(){return Jn([Sn(.12,1.1,.12,-.9,.55,0,[.8,.72,.62]),Sn(.12,1.1,.12,.9,.55,0,[.8,.72,.62]),Sn(2,.09,.09,0,1,0,[.9,.82,.7])])}function l_(){let i=[];for(let t=0;t<3;t++)i.push(Sn(3.2,.06,.28,(t-1)*.05,.05,(t-1)*.31,[.95-t*.07,.85,.72]));return i.push(Sn(.2,.08,1,-1.3,.02,0,[.6,.55,.48]),Sn(.2,.08,1,1.3,.02,0,[.6,.55,.48])),Jn(i)}function c_(i,{occ:t,houses:e,r:n,art:s,noiseTex:r,church:o,phone:a,plots:l=[],hAt:c,U:h,inside:d,rings:u,markets:f=[],gates:m=[]}){let y=s.wood?hs(s.wood):null,g=gr(new hn({map:y,vertexColors:!0,roughness:.9,color:new Ie(2.3,2.15,2)}),r,{key:"prop",U:h}),p=gr(new hn({vertexColors:!0,roughness:.95}),r,{key:"rock",U:h}),b=So(new hn({vertexColors:!0,roughness:1,side:mn,color:9083472}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); transformed.xz += vec2(sin(uTime * 1.7 + ip.x * 0.3), cos(uTime * 1.3 + ip.z * 0.3)) * 0.05 * uWind * position.y; }"},"tuft"),M={barrel:{geo:zv(),mat:g,list:[],pal:[10516560,9071176,11569760],blot:.7},crate:{geo:Gv(),mat:g,list:[],pal:[13149304,11045476,14203018],blot:.7},cart:{geo:Hv(),mat:g,list:[],pal:[10123864,8808522],blot:1.8},woodpile:{geo:Vv(),mat:g,list:[],pal:[12095592,10517076],blot:1.1},fence:{geo:Xv(),mat:g,list:[],pal:[9075300,10126440,8022614],blot:.8},wattle:{geo:qv(),mat:g,list:[],pal:[10126432,9074262],blot:.6},sack:{geo:Wv(),mat:p,list:[],pal:[12101768,11049080,13154456],blot:.5},rock:{geo:Au(3),mat:p,list:[],pal:[9077880,10261640,7104094,11577496],blot:.6},haystack:{geo:Yv(),mat:p,list:[],pal:[10521184,9337944,8154188],blot:1.6},trough:{geo:$v(),mat:g,list:[],pal:[9075300,8022614],blot:1},pebble:{geo:Au(7),mat:p,list:[],pal:[5919816,5130302,6445644,4538426],small:!0},ladder:{geo:Zv(),mat:g,list:[],pal:[10123864,9071176],blot:.5},bench:{geo:Jv(),mat:g,list:[],pal:[10123864,9071176,10518624],blot:.6},coop:{geo:t_(),mat:g,list:[],pal:[10520680,9073752],blot:.9},veg:{geo:e_(),mat:new hn({vertexColors:!0,roughness:.9,side:mn}),list:[],pal:[16777215,15266016,15788248],blot:0},washing:{geo:n_(),mat:p,list:[],pal:[16777215,16052198],blot:.3},hitch:{geo:a_(),mat:g,list:[],pal:[9075300,8022614],blot:.5},walkway:{geo:l_(),mat:g,list:[],pal:[11049608,10128506,11576464],blot:0},ivy:{geo:Kv(3),mat:p,list:[],pal:[16777215,15266016,14213320],small:!0,noShadow:!0},sign:{geo:o_(),mat:g,list:[],pal:[11567168,9067066,6978186,10107434],small:!0},tuft:{geo:o0(5),mat:b,list:[],pal:[8029256,6978112,9079376,5925432,8419912],small:!0,noShadow:!0},reed:{geo:jv(9),mat:b,list:[],pal:[10132080,9079392,11051128],small:!0,noShadow:!0},butts:{geo:Qv(),mat:p,list:[],pal:[16777215,15789280],blot:1.4},fire:{geo:i_(),mat:p,list:[],pal:[16777215,15261912],blot:.9},brazier:{geo:s_(),mat:p,list:[],pal:[16777215],blot:.4},stall:{geo:r_(),mat:p,list:[],pal:[16777215,15266047,16773336,14745568],blot:1.8}};M.washing.mat=So(new hn({vertexColors:!0,roughness:.95,side:mn}),h,{vhead:"uniform float uTime, uWind;",vertex:"{ vec3 ip = vec3(instanceMatrix[3]); float hang = abs(position.x) < 2.2 ? max(0.0, 2.04 - position.y) : 0.0; float w = sin(uTime * 2.3 + ip.x * 0.7 + position.x * 1.7) * 0.6 + sin(uTime * 4.1 + position.x * 3.1) * 0.25 + 0.5; transformed.z += hang * w * 0.32 * min(uWind, 2.5); transformed.y += hang * abs(w) * 0.06 * min(uWind, 2.5); }"},"wash");let v=(N,tt,A=.6)=>d(N,tt,6)&&!t.at(N,tt)&&!t.at(N+A,tt)&&!t.at(N-A,tt)&&!t.at(N,tt+A)&&!t.at(N,tt-A),I=new ai(i.half);for(let N of u)I.stroke(N,9,!0);let E=(N,tt,A,Z,rt=1,ot=0)=>{M[N].list.push([tt,A,Z,rt,ot])},T=a?.65:1;for(let N of i.lines){if(N.k==="trail"&&n()<.5)continue;let tt=n()*8;for(let A=0;A<N.p.length-1;A++){let[Z,rt]=N.p[A],[ot,Rt]=N.p[A+1],Bt=Math.hypot(ot-Z,Rt-rt),ut=(ot-Z)/Bt,Y=(Rt-rt)/Bt,ft=Math.atan2(Y,ut);for(let V=tt;V<Bt;V+=5+n()*9){if(n()>T)continue;let at=n()<.5?1:-1,Pt=N.w/2+1.2+n()*2.2,lt=Z+ut*V-Y*at*Pt,Ct=rt+Y*V+ut*at*Pt;if(!v(lt,Ct,.9))continue;let D=I.at(lt,Ct),ct=n();if(!D){ct<.25?E("rock",lt,Ct,n()*6.3,.5+n()*.7):ct<.36?E("fence",lt,Ct,ft+(n()-.5)*.2):ct<.42&&E("haystack",lt,Ct,n()*6.3,.8+n()*.4);continue}if(ct<.06&&N.k!=="trail")E("cart",lt,Ct,ft+(n()<.5?0:Math.PI)+(n()-.5)*.4);else if(ct<.3){let U=1+Math.floor(n()*4);for(let kt=0;kt<U;kt++)E("barrel",lt+(n()-.5)*1.6,Ct+(n()-.5)*1.6,n()*6.3,.9+n()*.25)}else if(ct<.5){let U=1+Math.floor(n()*3);for(let kt=0;kt<U;kt++){let Mt=lt+(n()-.5)*1.8,jt=Ct+(n()-.5)*1.8,Jt=ft+(n()-.5)*.6;E("crate",Mt,jt,Jt,.85+n()*.35),n()<.35&&E("crate",Mt,jt,Jt+(n()-.5)*.5,.75,.7)}}else if(ct<.62)E("woodpile",lt,Ct,ft+(n()-.5)*.3,.9+n()*.3);else if(ct<.72){let U=2+Math.floor(n()*4);for(let kt=0;kt<U;kt++)E("sack",lt+(n()-.5)*1.4,Ct+(n()-.5)*1.4,n()*6.3,.9+n()*.3)}else ct<.78?E("trough",lt,Ct,ft+(n()-.5)*.2):ct<.92?E("fence",lt,Ct,ft+(n()-.5)*.15):E("rock",lt,Ct,n()*6.3,.6+n()*.6)}tt=0}}for(let{c:[N,tt],u:[A,Z],a:rt,b:ot}of l){let Rt=Math.atan2(Z,A),Bt=Math.floor(n()*4);[[rt,ot,0],[ot,rt,Math.PI/2],[rt,ot,Math.PI],[ot,rt,-Math.PI/2]].forEach(([ut,Y,ft],V)=>{let at=Math.cos(Rt+ft),Pt=Math.sin(Rt+ft),lt=-Pt,Ct=at;for(let D=-ut+1;D<=ut-1+.001;D+=2)V===Bt&&Math.abs(D)<1.1||E("wattle",N+at*D-lt*Y,tt+Pt*D-Ct*Y,Rt+ft+(n()-.5)*.05)})}{let N=sn(91);for(let tt of[...i.pools||[],...i.water||[]]){let A=tt[0];for(let Z=0;Z<A.length-1;Z++){let[rt,ot]=A[Z],[Rt,Bt]=A[Z+1],ut=Math.hypot(Rt-rt,Bt-ot);for(let Y=N()*1.5;Y<ut;Y+=.9+N()*1.6){if(N()<.25)continue;let ft=Y/ut,V=(N()-.3)*1.2,at=-(Bt-ot)/ut,Pt=(Rt-rt)/ut,lt=rt+(Rt-rt)*ft+at*V,Ct=ot+(Bt-ot)*ft+Pt*V;d(lt,Ct,6)&&!e.at(lt,Ct)&&E("reed",lt,Ct,N()*6.3,.8+N()*.6)}}}for(let tt of i.lawns){if(tt.k!=="pitch")continue;let A=tt.p[0].slice(0,-1),Z=Math.abs(Mi(tt.p[0])),rt=Z>300?ls(A,Z):null;if(!rt||!d(rt.c[0],rt.c[1],10))continue;let[ot,Rt]=rt.u,Bt=ti(Math.floor(rt.b/6),1,4);for(let ut=0;ut<Bt;ut++){let Y=(ut-(Bt-1)/2)*6,ft=rt.c[0]+ot*(rt.a-3)-Rt*Y,V=rt.c[1]+Rt*(rt.a-3)+ot*Y;e.at(ft,V)||E("butts",ft,V,Math.atan2(-Rt,-ot)+Math.PI/2,1)}}}{let N=sn(77),tt=new ai(i.half);for(let A of i.lines)(A.k==="main"||A.k==="road")&&tt.stroke(A.p,A.w/2+6);for(let A of u){let Z=A.length-1;if(Z<3)continue;let rt=0;for(let Bt=0;Bt<Z;Bt++)rt+=A[Bt][0]*A[Bt+1][1]-A[Bt+1][0]*A[Bt][1];if(Math.abs(rt/2)>700||Math.abs(rt/2)<25)continue;let ot=rt>0?1:-1,Rt=N()<.3;for(let Bt=0;Bt<Z;Bt++){let[ut,Y]=A[Bt],[ft,V]=A[Bt+1],at=Math.hypot(ft-ut,V-Y);if(at<3)continue;let Pt=(ft-ut)/at,lt=(V-Y)/at,Ct=lt*ot,D=-Pt*ot,ct=Math.atan2(D,Ct)+Math.PI/2;for(let U=.9+N()*1.5;U<at-.8;U+=2.2+N()*2.5){let kt=ut+Pt*U+Ct*.05,Mt=Y+lt*U+D*.05,jt=kt+Ct*.8,Jt=Mt+D*.8;if(e.at(jt,Jt)||!d(jt,Jt,4))continue;let ve=N();Rt&&ve<.4?E("ivy",kt,Mt,ct,.8+N()*.6):ve<.07?E("ladder",kt,Mt,ct,1):ve<.17?E("bench",kt,Mt,ct,1):ve<.27?E("barrel",kt+Ct*.4,Mt+D*.4,N()*6.3,.95):ve<.36&&tt.at(jt,Jt)&&E("sign",kt,Mt,ct,1)}}}for(let A=0;A<(a?900:2200);A++){let Z=(N()-.5)*2*i.half,rt=(N()-.5)*2*i.half;if(!I.at(Z,rt)||!v(Z,rt,2.2))continue;let ot=N(),Rt=N()*6.3;ot<.035&&v(Z,rt,3)?E("fire",Z,rt,Rt,.9+N()*.2):ot<.25?E("coop",Z,rt,Rt,.9+N()*.2):ot<.6?E("veg",Z,rt,Rt,.8+N()*.4):ot<.85?E("washing",Z,rt,Rt,.9+N()*.2):E("hitch",Z,rt,Rt,1)}for(let A of i.lines)if(A.k!=="trail")for(let Z=1;Z<A.p.length;Z++){let[rt,ot]=A.p[Z-1],[Rt,Bt]=A.p[Z],ut=Math.hypot(Rt-rt,Bt-ot),Y=(Rt-rt)/ut,ft=(Bt-ot)/ut;for(let V=N()*20;V<ut;V+=18+N()*30){let at=N()<.5?1:-1,Pt=A.w/2-.6,lt=rt+Y*V-ft*at*Pt,Ct=ot+ft*V+Y*at*Pt;I.at(lt,Ct)&&!e.at(lt,Ct)&&E("walkway",lt,Ct,Math.atan2(ft,Y)+(N()-.5)*.15,1)}}}for(let N of i.lines)for(let tt=0;tt<N.p.length-1;tt++){let[A,Z]=N.p[tt],[rt,ot]=N.p[tt+1],Rt=Math.hypot(rt-A,ot-Z),Bt=(rt-A)/Rt,ut=(ot-Z)/Rt;for(let Y=n()*2;Y<Rt;Y+=(a?2.6:1.5)+n()*2){let ft=(n()-.5)*(N.w+4),V=A+Bt*Y-ut*ft,at=Z+ut*Y+Bt*ft;e.at(V,at)||!d(V,at,6)||o&&ha(o.yard,V,at)||E("pebble",V,at,n()*6.3,.22+n()*.4)}for(let Y=n()*3;Y<Rt;Y+=(a?2.2:1.1)+n()*1.5){let ft=n()<.5?1:-1,V=N.w/2+.2+n()*1.8,at=A+Bt*Y-ut*ft*V,Pt=Z+ut*Y+Bt*ft*V;if(t.at(at,Pt)||!d(at,Pt,6))continue;let lt=1+Math.floor(n()*3);for(let Ct=0;Ct<lt;Ct++)E("tuft",at+(n()-.5)*.8,Pt+(n()-.5)*.8,n()*6.3,.7+n()*.8)}}{let N=sn(91),tt=a?3500:9e3;for(let A=0;A<tt;A++){let Z=(N()-.5)*2*i.half,rt=(N()-.5)*2*i.half;if(!I.at(Z,rt)||t.at(Z,rt)||!d(Z,rt,6))continue;let ot=N();ot<.4?E("pebble",Z,rt,N()*6.3,.25+N()*.45):ot<.75?E("tuft",Z,rt,N()*6.3,.7+N()*.9):ot<.84?E("rock",Z,rt,N()*6.3,.4+N()*.5):ot<.9?E("barrel",Z,rt,N()*6.3,.9+N()*.2):ot<.95?E("crate",Z,rt,N()*6.3,.8+N()*.3):ot<.98?E("sack",Z,rt,N()*6.3,1):E("haystack",Z,rt,N()*6.3,.7+N()*.3)}}let P=new wn,S=new Rn,_=new Ie,R=[],$=[],L=0;for(let N of f){let[tt,A]=[N.x,N.y],Z=(N.r||8)+2.5,rt=0;for(let ot=0;ot<40&&rt<(a?4:7);ot++){let Rt=ot*2.399%(Math.PI*2),Bt=Z+ot%3*2.2,ut=tt+Math.cos(Rt)*Bt,Y=A+Math.sin(Rt)*Bt;if(v(ut,Y,1.9)&&(E("stall",ut,Y,Math.atan2(A-Y,tt-ut)+Math.PI/2,1),t.fill([[[ut-1.6,Y-1.6],[ut+1.6,Y-1.6],[ut+1.6,Y+1.6],[ut-1.6,Y+1.6]]]),rt++,rt%3===1)){let ft=ut+Math.cos(Rt+.5)*2.4,V=Y+Math.sin(Rt+.5)*2.4;v(ft,V,.6)&&E("brazier",ft,V,0,1)}}}for(let N of m)for(let tt of[-1,1]){let A=N.x+tt*(N.w/2+2.2),Z=N.y+3;v(A,Z,.5)&&E("brazier",A,Z,0,1)}let q={};for(let[N,tt]of Object.entries(M)){let A=tt.small?0:48;if(!tt.list.length&&!A)continue;let Z=new ri(tt.geo,tt.mat,tt.list.length+A);Z.userData.items=[],tt.list.forEach(([rt,ot,Rt,Bt,ut],Y)=>{let ft=c(rt,ot);if(S.position.set(rt,ft+ut-.03,-ot),S.rotation.set(N==="rock"||N==="pebble"?n()*.5:0,Rt,0),S.scale.setScalar(Bt),S.updateMatrix(),Z.setMatrixAt(Y,S.matrix),Z.setColorAt(Y,_.setHex(tt.pal[Math.floor(n()*tt.pal.length)]).multiplyScalar(.85+n()*.3)),!tt.small){let V={id:`p${N}${Y}`,type:"prop",kind:N,x:rt,y:ot,z:ft,r:(tt.blot||.6)*Bt*1.3,blot:ut?0:tt.blot*Bt,inst:[Z,Y]};R.push(V),Z.userData.items[Y]=V}}),Z.count=tt.list.length,Z.instanceColor||Z.setColorAt(0,_.set(1,1,1)),Z.castShadow=!tt.noShadow&&N!=="pebble",Z.receiveShadow=!0,Z.computeBoundingSphere(),P.add(Z),q[N]=Z,tt.small||$.push(Z),L+=tt.list.length}let W=0;return{group:P,count:L,items:R,pickables:$,mats:{rock:p,grass:b},add(N,tt,A,Z){let rt=Z?Z.kind:N,ot=q[rt];if(!ot||ot.count>=ot.instanceMatrix.count)return null;let Rt=ot.count++,Bt=c(tt,A);if(Z){let Y=new je;Z.inst[0].getMatrixAt(Z.inst[1],Y),Y.elements[12]=tt,Y.elements[13]=Bt-.03,Y.elements[14]=-A,ot.setMatrixAt(Rt,Y),Z.inst[0].getColorAt(Z.inst[1],_)}else S.position.set(tt,Bt-.03,-A),S.rotation.set(0,n()*6.3,0),S.scale.setScalar(1),S.updateMatrix(),ot.setMatrixAt(Rt,S.matrix),_.setHex(M[rt].pal[0]);ot.setColorAt(Rt,_),ot.instanceMatrix.needsUpdate=!0,ot.instanceColor.needsUpdate=!0,ot.userData.dirty=!0;let ut={id:`pa${W++}`,type:"prop",kind:rt,x:tt,y:A,z:Bt,r:M[rt].blot*1.3,blot:M[rt].blot,inst:[ot,Rt]};return ot.userData.items[Rt]=ut,R.push(ut),ut}}}function h_({ground:i,hAt:t,half:e,phone:n,onBuilding:s,inside:r,mats:o}){let a=new wn,l=2,c=n?18:26,h=n?700:1600,d=n?900:2200,u=Jn([0,1,2].map(I=>{let E=Au(11+I),T=[.22,.15,.11][I];return E.scale(T,T,T),E.translate((I-1)*.13,0,I%2*.1-.04),E})),f=new ri(u,o.rock,h),m=new ri(o0(23),o.grass,d);for(let I of[f,m])I.count=0,I.frustumCulled=!1,I.receiveShadow=!0,I.castShadow=!1,I.visible=!1,I.setColorAt(0,new Ie(1,1,1)),a.add(I);let y=new Rn,g=new Ie,p=new ht,b=null,M=(I,E,T)=>{let P=Math.sin(I*127.1+E*311.7+T*74.7)*43758.5453;return P-Math.floor(P)};function v(I){let E=t(I.position.x,-I.position.z),T=I.position.y-E,P=T<(n?30:42);if(f.visible=m.visible=P,!P)return;I.getWorldDirection(p);let S=Math.hypot(p.x,p.z)||1,_=Math.min(c*.7,T*Math.hypot(p.x,p.z)/Math.max(.2,-p.y)),R=I.position.x+p.x/S*_,$=-(I.position.z+p.z/S*_);if(b&&Math.hypot(b[0]-R,b[1]-$)<3)return;b=[R,$];let L=0,q=0;for(let W=Math.floor((R-c)/l);W<=Math.floor((R+c)/l);W++)for(let N=Math.floor(($-c)/l);N<=Math.floor(($+c)/l);N++){let tt=W*l,A=N*l;if(Math.hypot(tt+1-R,A+1-$)>c||Math.abs(tt)>e||Math.abs(A)>e)continue;let[Z,rt,ot,Rt]=i.sample(tt+1,A+1);if(ot>.55||!r(tt+1,A+1,4))continue;let Bt=Math.floor((Z*(1-rt)*(Z>.7?1.2:2.6)+Rt*3)*M(W,N,1)*2.2);for(let ft=0;ft<Bt&&L<h;ft++){let V=tt+M(W,N,10+ft)*l,at=A+M(W,N,20+ft)*l;if(s(V,at))continue;let Pt=.25+M(W,N,30+ft)**2*.9;y.position.set(V,t(V,at)-.02*Pt,-at),y.rotation.set(M(W,N,40+ft)*.6,M(W,N,50+ft)*6.3,0),y.scale.set(Pt,Pt*(.6+M(W,N,60+ft)*.5),Pt),y.updateMatrix(),f.setMatrixAt(L,y.matrix);let lt=.06+M(W,N,70+ft)*.08;f.setColorAt(L,g.setRGB(lt*1.08,lt,lt*.86)),L++}let ut=rt*(1-rt)*4,Y=Math.floor((ut*4+Rt*2.5+rt*.6)*(1-Math.max(0,Z-.6)*2)*M(W,N,2)*2.4);for(let ft=0;ft<Y&&q<d;ft++){let V=tt+M(W,N,80+ft)*l,at=A+M(W,N,90+ft)*l;if(s(V,at))continue;let Pt=.5+M(W,N,100+ft)*.9;y.position.set(V,t(V,at)-.03,-at),y.rotation.set(0,M(W,N,110+ft)*6.3,0),y.scale.set(Pt,Pt*(.7+M(W,N,120+ft)*.8),Pt),y.updateMatrix(),m.setMatrixAt(q,y.matrix);let lt=M(W,N,130+ft);m.setColorAt(q,g.setHex(lt<.3?6975544:lt<.6?5924400:lt<.85?8025152:9075272)),q++}}f.count=L,m.count=q;for(let W of[f,m])W.instanceMatrix.needsUpdate=!0,W.instanceColor.needsUpdate=!0}return{group:a,update:v}}function u_(i,{art:t,size:e,noiseTex:n,church:s,half:r,plots:o=[],hAt:a,phone:l,U:c,rings:h,trees:d,blots:u}){let f=e,m=f/(2*r),y=w=>(w+r)*m,g=w=>(r-w)*m,p=cs(f),b=p.getContext("2d"),M=cs(f),v=M.getContext("2d"),I=Math.min(f,2048),E=I/(2*r),T=cs(I),P=T.getContext("2d"),S=w=>(w+r)*E,_=w=>(r-w)*E,R=(w,dt,wt=y,At=g)=>{w.beginPath();for(let bt of dt)for(let ne of bt)ne.forEach(([pt,_t],Yt)=>Yt?w.lineTo(wt(pt),At(_t)):w.moveTo(wt(pt),At(_t))),w.closePath()},$=(w,dt)=>{w.beginPath(),dt.forEach(([wt,At],bt)=>bt?w.lineTo(y(wt),g(At)):w.moveTo(y(wt),g(At)))},L=(w,dt)=>{let wt=Math.ceil(f/w),At=cs(wt),bt=At.getContext("2d");bt.lineCap=bt.lineJoin="round",bt.scale(1/w,1/w),dt(bt),v.imageSmoothingEnabled=!0,v.drawImage(At,0,0,f,f)},q=w=>{v.globalCompositeOperation="multiply",v.fillStyle=w,v.fillRect(0,0,f,f),v.globalCompositeOperation="source-over",b.globalCompositeOperation="lighter",b.drawImage(M,0,0),b.globalCompositeOperation="source-over",v.fillStyle="#000",v.fillRect(0,0,f,f)},W=i.lines.filter(w=>w.k!=="trail"),N=i.lines.filter(w=>w.k==="trail"),tt=i.waterLines||[],A=(w,dt,wt,At)=>{let bt=sn(At),ne=[],pt=0;for(let _t=0;_t<w.length;_t++){let Yt=w[Math.max(0,_t-1)],xt=w[Math.min(w.length-1,_t+1)],Xt=Math.hypot(xt[0]-Yt[0],xt[1]-Yt[1])||1,oe=-(xt[1]-Yt[1])/Xt,ae=(xt[0]-Yt[0])/Xt;_t&&(pt+=Math.hypot(w[_t][0]-w[_t-1][0],w[_t][1]-w[_t-1][1]));let le=dt+Math.sin(pt/9+At)*wt+(bt()-.5)*wt*.5;ne.push([w[_t][0]+oe*le,w[_t][1]+ae*le])}return ne},Z=(w,dt=2.5)=>{let wt=[w[0]];for(let At=1;At<w.length;At++){let[bt,ne]=w[At-1],[pt,_t]=w[At],Yt=Math.max(1,Math.ceil(Math.hypot(pt-bt,_t-ne)/dt));for(let xt=1;xt<=Yt;xt++)wt.push([bt+(pt-bt)*xt/Yt,ne+(_t-ne)*xt/Yt])}return wt},rt=(w,dt,wt,At,bt)=>{let ne=Z(dt.p,3),pt=sn(At);w.strokeStyle=`rgba(255,255,255,${bt})`;for(let _t=0;_t<ne.length-1;_t++){let Yt=(dt.w+wt)*(.8+.5*pt())*(1+.3*Math.sin(_t*.7+At));w.lineWidth=Math.max(1,Yt*m),w.beginPath(),w.moveTo(y(ne[_t][0]),g(ne[_t][1])),w.lineTo(y(ne[_t+1][0]),g(ne[_t+1][1])),w.stroke()}},ot=(w,dt=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([wt,At])=>[w.c[0]+w.u[0]*wt*(w.a-dt)-w.u[1]*At*(w.b-dt),w.c[1]+w.u[1]*wt*(w.a-dt)+w.u[0]*At*(w.b-dt)]),Rt=null,Bt=null;function ut({rings:w,trees:dt,blots:wt}){let At=sn(77);b.globalCompositeOperation="source-over",b.fillStyle="#000",b.fillRect(0,0,f,f),v.lineCap=v.lineJoin="round",v.fillStyle="rgb(165,165,165)",v.fillRect(0,0,f,f),v.fillStyle="#fff",R(v,i.wood),v.fill("evenodd");for(let pt of i.lawns)v.fillStyle=pt.k==="play"?"rgb(120,120,120)":pt.k==="pitch"?"rgb(200,200,200)":"rgb(175,175,175)",R(v,[pt.p]),v.fill("evenodd");L(6,pt=>{pt.strokeStyle="rgba(0,0,0,0.9)";for(let _t of W)pt.lineWidth=(_t.w+4)*m,$(pt,_t.p),pt.stroke();for(let _t of N)pt.lineWidth=(_t.w+1.5)*m,$(pt,_t.p),pt.stroke();pt.lineWidth=3*m,pt.fillStyle="rgba(0,0,0,0.85)",R(pt,w.map(_t=>[_t])),pt.stroke(),pt.fill();for(let _t of o)R(pt,[[ot(_t)]]),pt.fill();s&&(pt.fillStyle="#000",R(pt,[[s.yard]]),pt.fill())}),q("#00ff00"),L(4,pt=>{pt.strokeStyle="rgba(255,255,255,0.35)";for(let _t of W)pt.lineWidth=(_t.w+6)*m,$(pt,_t.p),pt.stroke();pt.strokeStyle="rgba(255,255,255,0.4)",pt.lineWidth=5*m,R(pt,w.map(_t=>[_t])),pt.stroke(),s&&(pt.fillStyle="rgba(255,255,255,0.55)",R(pt,[[s.yard]]),pt.fill());for(let _t of W)for(let Yt of[_t.p[0],_t.p[_t.p.length-1]]){let xt=(_t.w+4)*m,Xt=pt.createRadialGradient(y(Yt[0]),g(Yt[1]),0,y(Yt[0]),g(Yt[1]),xt);Xt.addColorStop(0,"rgba(255,255,255,0.7)"),Xt.addColorStop(1,"rgba(255,255,255,0)"),pt.fillStyle=Xt,pt.fillRect(y(Yt[0])-xt,g(Yt[1])-xt,2*xt,2*xt)}}),W.forEach((pt,_t)=>rt(v,pt,.8,_t*13+1,1)),L(2,pt=>{pt.strokeStyle="rgba(255,255,255,0.55)",pt.lineWidth=1.5*m;for(let _t of w){let[Yt,xt]=wo(_t),Xt=null;for(let le of W)for(let me=1;me<le.p.length;me++){let[Fe,Ge]=le.p[me-1],[mt,fe]=le.p[me],Ot=mt-Fe,te=fe-Ge,Se=Ot*Ot+te*te||1,we=ti(((Yt-Fe)*Ot+(xt-Ge)*te)/Se,0,1),Xe=Fe+Ot*we,yn=Ge+te*we,Nn=Math.hypot(Xe-Yt,yn-xt);Nn<30&&(!Xt||Nn<Xt.d)&&(Xt={d:Nn,px:Xe,py:yn})}if(!Xt)continue;let oe=(Yt+Xt.px)/2+(Zt(Yt)-.5)*2,ae=(xt+Xt.py)/2+(Zt(xt)-.5)*2;pt.beginPath(),pt.moveTo(y(Yt),g(xt)),pt.quadraticCurveTo(y(oe),g(ae),y(Xt.px),g(Xt.py)),pt.stroke()}}),N.forEach((pt,_t)=>rt(v,pt,.2,_t*7+3,.75)),v.fillStyle="rgba(255,255,255,0.9)";for(let pt of o)R(v,[[ot(pt,.3)]]),v.fill();q("#ff0000");let bt=[],ne=[];i.lines.forEach((pt,_t)=>{let Yt=Z(pt.p),xt=pt.k==="trail"?.45:Math.min(pt.w/2-.3,.9);if((pt.k==="trail"?[-xt,xt]:[-xt,xt,(At()-.5)*2.4,(At()-.5)*1.6]).forEach((oe,ae)=>{ne.push({a:(pt.k==="trail"?.3:.5)*(ae<2?1:.6),w:ae<2?.8:.55,dash:ae>=2?[(6+At()*14)*m,(1+At()*6)*m,At()*50*m]:null,pts:A(Yt,oe,ae<2?.22:.8,_t*7+ae)})}),pt.k!=="trail")for(let oe=0;oe<Yt.length;oe++){if(At()>.14)continue;let ae=Yt[Math.max(0,oe-1)],le=Yt[Math.min(Yt.length-1,oe+1)],me=Math.hypot(le[0]-ae[0],le[1]-ae[1])||1;if(a(Yt[oe][0],Yt[oe][1])-(a(ae[0],ae[1])+a(le[0],le[1]))/2>.05&&At()<.6)continue;let Ge=Math.atan2(le[1]-ae[1],le[0]-ae[0]),mt=-(le[1]-ae[1])/me,fe=(le[0]-ae[0])/me,Ot=At()<.6?At()<.5?-xt:xt:(At()-.5)*pt.w*.8;bt.push([Yt[oe][0]+mt*Ot,Yt[oe][1]+fe*Ot,.8+At()*2.8,.4+At()*.8,Ge])}}),L(2,pt=>{for(let _t of ne)pt.strokeStyle=`rgba(255,255,255,${_t.a})`,pt.lineWidth=_t.w*m,_t.dash&&(pt.setLineDash([_t.dash[0],_t.dash[1]]),pt.lineDashOffset=_t.dash[2]),$(pt,_t.pts),pt.stroke(),pt.setLineDash([])});for(let[pt,_t,Yt,xt,Xt]of bt){v.save(),v.translate(y(pt),g(_t)),v.rotate(-Xt);let oe=3+Math.floor(At()*5),ae=-Yt*.8*m;for(let le=0;le<oe;le++){ae+=(.25+At()*.5)*Yt*.55*m;let me=(At()-.5)*xt*.5*m,Fe=(.3+At()*.6)*m*Math.min(1.4,Yt*.5),Ge=(.18+At()*.3)*m*Math.min(1.3,xt*1.1),mt=v.createRadialGradient(ae,me,0,ae,me,Fe);mt.addColorStop(0,"rgba(255,255,255,1)"),mt.addColorStop(.7,"rgba(255,255,255,0.9)"),mt.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=mt,v.save(),v.translate(ae,me),v.scale(1,Ge/Fe),v.translate(-ae,-me),v.beginPath(),v.arc(ae,me,Fe,0,7),v.fill(),v.restore()}v.restore()}v.strokeStyle="rgba(255,255,255,0.35)",v.lineWidth=.25*m;for(let pt of o)for(let _t=-pt.b+.6;_t<pt.b-.4;_t+=.7){let Yt=pt.a-.5;$(v,[[pt.c[0]-pt.u[0]*Yt-pt.u[1]*_t,pt.c[1]-pt.u[1]*Yt+pt.u[0]*_t],[pt.c[0]+pt.u[0]*Yt-pt.u[1]*_t,pt.c[1]+pt.u[1]*Yt+pt.u[0]*_t]]),v.stroke()}L(4,pt=>{pt.strokeStyle="rgba(255,255,255,0.5)";for(let _t of tt)pt.lineWidth=(_t.w+6)*m,$(pt,_t.p),pt.stroke()}),v.strokeStyle="#fff";for(let pt of tt)v.lineWidth=(pt.w+.6)*m,$(v,pt.p),v.stroke();v.fillStyle="#fff",R(v,i.water),v.fill("evenodd"),R(v,i.pools),v.fill("evenodd"),q("#0000ff"),P.fillStyle="#fff",P.fillRect(0,0,I,I);{let _t=Math.ceil(I/3),Yt=cs(_t),xt=Yt.getContext("2d");xt.fillStyle="#fff",xt.fillRect(0,0,_t,_t),xt.scale(1/3,1/3),xt.strokeStyle="rgba(40,30,255,0.6)",xt.fillStyle="rgba(40,30,255,0.85)",xt.lineWidth=2.4*E,xt.lineJoin="round",R(xt,w.map(Xt=>[Xt]),S,_),xt.stroke(),xt.fill(),xt.globalCompositeOperation="multiply",xt.strokeStyle="rgba(255,255,0,0.85)",xt.lineWidth=2.6*E,R(xt,w.map(Xt=>[Xt]),S,_),xt.stroke(),xt.globalCompositeOperation="source-over",P.drawImage(Yt,0,0,I,I)}for(let[pt,_t,Yt]of dt){let xt=Math.max(2,Yt*.55*E),Xt=P.createRadialGradient(S(pt),_(_t),0,S(pt),_(_t),xt);Xt.addColorStop(0,"rgba(30,26,255,0.5)"),Xt.addColorStop(1,"rgba(30,26,255,0)"),P.fillStyle=Xt,P.fillRect(S(pt)-xt,_(_t)-xt,2*xt,2*xt)}for(let[pt,_t,Yt]of wt){let xt=Math.max(1.2,Yt*1.7*E),Xt=P.createRadialGradient(S(pt),_(_t),0,S(pt),_(_t),xt);Xt.addColorStop(0,"rgba(30,22,255,0.6)"),Xt.addColorStop(1,"rgba(30,22,255,0)"),P.fillStyle=Xt,P.fillRect(S(pt)-xt,_(_t)-xt,2*xt,2*xt)}Rt&&(Rt.needsUpdate=!0,Bt.needsUpdate=!0)}ut({rings:h,trees:d,blots:u}),Rt=hs(p,{repeat:!1,srgb:!1,aniso:4}),Bt=hs(T,{repeat:!1,srgb:!1,aniso:4});let Y=w=>t[w]?hs(t[w]):null,ft={tMask:{value:Rt},tAO:{value:Bt},tNoise:{value:n},uHalf:{value:r},tRoad:{value:Y("road")},tYard:{value:Y("yard")},tGrass:{value:Y("grass")},tMeadow:{value:Y("meadow")},tRock:{value:Y("stone")},uRoad:{value:new Ie(11573888)},uYard:{value:new Ie(8745056)},uSky:{value:new Ie(13157564)},...c},V=So(new hn({roughness:.95,color:16777215}),ft,{head:"uniform sampler2D tMask, tAO, tNoise, tRoad, tYard, tGrass, tMeadow, tRock; uniform float uHalf, uWet, uRain, uTime; uniform vec3 uRoad, uYard, uSky, uSkyC; uniform float uNight; float gWet, gPud, gRut = 0.0, gDH = 0.0; vec3 gh3(vec2 p) { return fract(sin(vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)))) * 43758.5453); }"+s0,map_fragment:`{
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
    }`},"ground"),at=l?4:2.5,Pt=Math.round(2*r/at),lt=140,Ct=10,D=[];for(let w=0;w<Ct;w++)D.push(-r-lt+lt*w/Ct);for(let w=0;w<=Pt;w++)D.push(-r+2*r*w/Pt);for(let w=1;w<=Ct;w++)D.push(r+lt*w/Ct);let ct=D.length,U=new Float32Array(ct*ct*3),kt=[];for(let w=0;w<ct;w++)for(let dt=0;dt<ct;dt++){let wt=(w*ct+dt)*3,At=D[dt],bt=-D[w];U[wt]=At,U[wt+1]=a(At,bt),U[wt+2]=-bt}for(let w=0;w<ct-1;w++)for(let dt=0;dt<ct-1;dt++){let wt=w*ct+dt,At=wt+ct;kt.push(wt,At,wt+1,wt+1,At,At+1)}let Mt=new Je;Mt.setAttribute("position",new cn(U,3)),Mt.setIndex(ct*ct>65535?new no(kt,1):new eo(kt,1)),Mt.computeVertexNormals(),Mt.computeBoundingSphere(),Mt.computeBoundingBox();let jt=new Ye(Mt,V);jt.receiveShadow=!0;let Jt=null;if(tt.length||i.water.length||i.pools.length){let w=new Bl,dt=[1,1,1];for(let At of tt){let bt=Z(At.p,3),ne=At.w*.45,pt=bt.map(([Yt,xt])=>a(Yt,xt)),_t=pt.map((Yt,xt)=>{let Xt=1e9;for(let oe=Math.max(0,xt-4);oe<=Math.min(pt.length-1,xt+4);oe++)Xt=Math.min(Xt,pt[oe]);return Xt+.35});for(let Yt=0;Yt<bt.length-1;Yt++){let[xt,Xt]=bt[Yt],[oe,ae]=bt[Yt+1],le=Math.hypot(oe-xt,ae-Xt)||1,me=-(ae-Xt)/le,Fe=(oe-xt)/le;if(pt[Yt]<-40||pt[Yt+1]<-40)continue;let Ge=ne*(.85+.3*Zt(Yt+xt)),mt=ne*(.85+.3*Zt(Yt+1+oe)),fe=_t[Yt],Ot=_t[Yt+1];w.quad(qt(xt-me*Ge,Xt-Fe*Ge,fe),qt(xt+me*Ge,Xt+Fe*Ge,fe),qt(oe+me*mt,ae+Fe*mt,Ot),qt(oe-me*mt,ae-Fe*mt,Ot),[0,1,0],[0,0],[1,0],[1,1],[0,1],dt);for(let te=0;te<6;te++){let Se=te/6*Math.PI*2,we=(te+1)/6*Math.PI*2;w.tri(qt(oe,ae,Ot),qt(oe+Math.cos(Se)*mt,ae+Math.sin(Se)*mt,Ot),qt(oe+Math.cos(we)*mt,ae+Math.sin(we)*mt,Ot),[0,1,0],[0,0],[0,0],[0,0],dt)}}}for(let At of[...i.water,...i.pools]){let bt=1e9;for(let[xt,Xt]of At[0]){let oe=a(xt,Xt);oe>-40&&(bt=Math.min(bt,oe))}if(bt>1e8)continue;let ne=new Fi(At[0].map(([xt,Xt])=>new se(xt,Xt))),pt=new Ts(ne),_t=pt.getAttribute("position"),Yt=pt.getIndex();for(let xt=0;xt<Yt.count;xt+=3){let Xt=[0,1,2].map(oe=>{let ae=Yt.getX(xt+oe);return qt(_t.getX(ae),_t.getY(ae),bt-.15)});w.tri(Xt[0],Xt[1],Xt[2],[0,1,0],[0,0],[0,0],[0,0],dt)}}let wt=So(new hn({color:1844768,roughness:.04,metalness:0,envMapIntensity:1.7}),c,{head:"uniform float uTime, uRain;",normal_fragment_maps:"{ vec2 w = vWorld.xz; vec2 rip = vec2(sin(w.x * 1.7 + w.y * 0.6 + uTime * 1.9) + sin(w.x * 4.1 - uTime * 2.7), cos(w.y * 1.9 - w.x * 0.4 + uTime * 1.6) + cos(w.y * 4.7 + uTime * 3.1)) * (0.03 + uRain * 0.06); normal = normalize(normal + (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz); }"},"water");Jt=new Ye(w.geometry(),wt),Jt.receiveShadow=!0}let ve=null,ue=w=>{ve=null,ut(w)};function z(w,dt){if(!ve){let Yt=Math.min(1024,f),xt=cs(Yt),Xt=xt.getContext("2d",{willReadFrequently:!0});Xt.drawImage(p,0,0,Yt,Yt);let oe=Xt.getImageData(0,0,Yt,Yt).data;Xt.drawImage(T,0,0,Yt,Yt);let ae=Xt.getImageData(0,0,Yt,Yt).data;ve={MS:Yt,m:oe,a:ae}}let{MS:wt,m:At,a:bt}=ve,ne=ti(Math.floor((w+r)/(2*r)*wt),0,wt-1),pt=ti(Math.floor((r-dt)/(2*r)*wt),0,wt-1),_t=(pt*wt+ne)*4;return[At[_t]/255,At[_t+1]/255,At[_t+2]/255,1-bt[_t+2]/255,bt[_t]/255]}return{mesh:jt,water:Jt,repaint:ue,material:V,sample:z}}var Ru="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ol=class{constructor(t,{samples:e=4,rays:n=!0}={}){this.renderer=t,this.rays=n,this.target=new Ln(4,4,{type:oi,samples:e,depthBuffer:!0}),this.small=[0,1].map(()=>new Ln(4,4,{type:oi,depthBuffer:!1})),this.quad=new Ye(new di(2,2)),this.quad.frustumCulled=!1,this.flat=new Xs,this.flat.add(this.quad),this.cam=new as(-1,1,1,-1,0,1),this.sunUV=new se(.2,1.4),this.bright=new bn({uniforms:{tScene:{value:null}},vertexShader:Ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`}),this.smear=new bn({uniforms:{tSrc:{value:null},uSun:{value:this.sunUV},uAspect:{value:1}},vertexShader:Ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`}),this.final=new bn({uniforms:{tScene:{value:null},tRays:{value:null},uRays:{value:n?1:0},uSun:{value:this.sunUV},uAspect:{value:1},uExposure:{value:1.45},uTop:{value:1},uGrain:{value:.012},uHaze:{value:new Ie(1,.78,.5)},uRaysK:{value:1},uRain:{value:0},uTime:{value:0},uNight:{value:0},uDim:{value:0},tBright:{value:null},uPx:{value:new se(1,1)}},vertexShader:Ru,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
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
        }`})}setSize(t,e){this.target.setSize(t,e);for(let n of this.small)n.setSize(Math.max(4,Math.round(t/4)),Math.max(4,Math.round(e/4)));this.final.uniforms.uAspect.value=this.smear.uniforms.uAspect.value=t/e,this.final.uniforms.uPx.value.set(4/t,4/e)}aim(t,e){let n=t.position.clone().addScaledVector(e,5e3).project(t),s=t.getWorldDirection(new ht).dot(e)<-.2;this.sunUV.set(n.x*.5+.5,n.y*.5+.5),(s||!isFinite(n.x))&&this.sunUV.set(.5,3),this.final.uniforms.uTop.value=Rd.clamp((t.getWorldDirection(new ht).y+.98)*6,0,1)}mood({exposure:t,haze:e,rays:n,rain:s,night:r}){let o=this.final.uniforms;o.uExposure.value=t,o.uHaze.value.copy(e),o.uRaysK.value=n,o.uRain.value=s,o.uNight.value=r}render(t,e,n=0){let s=this.renderer;this.final.uniforms.uTime.value=n,s.setRenderTarget(this.target),s.render(t,e),this.quad.material=this.bright,this.bright.uniforms.tScene.value=this.target.texture,s.setRenderTarget(this.small[0]),s.render(this.flat,this.cam),this.rays&&(this.quad.material=this.smear,this.smear.uniforms.tSrc.value=this.small[0].texture,s.setRenderTarget(this.small[1]),s.render(this.flat,this.cam)),this.quad.material=this.final,this.final.uniforms.tScene.value=this.target.texture,this.final.uniforms.tRays.value=this.small[1].texture,this.final.uniforms.tBright.value=this.small[0].texture,s.setRenderTarget(null),s.render(this.flat,this.cam)}dispose(){this.target.dispose();for(let t of this.small)t.dispose();this.quad.geometry.dispose();for(let t of[this.bright,this.smear,this.final])t.dispose()}};var f_=12,d_=32,l0=new TextDecoder,p_=0,m_=1,a0=2,g_=5,kl=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,x_(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?f_:d_)?l0.decode(this.buf.subarray(e,t)):y_(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===a0?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===p_)for(;this.buf[this.pos++]>127;);else if(e===a0)this.pos=this.readVarint()+this.pos;else if(e===g_)this.pos+=4;else if(e===m_)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function x_(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Eo(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Eo(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function y_(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return l0.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}function Ji(i,t){this.x=i,this.y=t}Ji.prototype={clone(){return new Ji(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Ji};Ji.convert=function(i){if(i instanceof Ji)return i;if(Array.isArray(i))return new Ji(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Ji(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var zl=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Ji(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Ji(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let d=t.readVarint();if(n=d&7,s=d>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(u){return[(u.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(u.y+o)*2/s)*Math.PI))-90]}function c(u){return u.map(l)}let h;if(this.type===1){let u=[];for(let m of a)u.push(m[0]);let f=c(u);h=u.length===1?{type:"Point",coordinates:f[0]}:{type:"MultiPoint",coordinates:f}}else if(this.type===2){let u=a.map(c);h=u.length===1?{type:"LineString",coordinates:u[0]}:{type:"MultiLineString",coordinates:u}}else if(this.type===3){let u=v_(a),f=[];for(let m of u)f.push(m.map(c));h=f.length===1?{type:"Polygon",coordinates:f[0]}:{type:"MultiPolygon",coordinates:f}}else throw new Error("unknown feature type");let d={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(d.id=this.id),d}};zl.types=["Unknown","Point","LineString","Polygon"];function v_(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=__(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function __(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Cu=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(M_(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new zl(this._pbf,e,this.extent,this._keys,this._values)}};function M_(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var Hl=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new Cu(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var b_="https://tiles.openfreemap.org/planet",u0="\xA9 OpenStreetMap contributors \xB7 OpenMapTiles \xB7 OpenFreeMap",Vl=14,To=6371e3,Oi=Math.PI/180,Pu=["building","transportation","transportation_name","water","waterway","landcover","landuse","park","poi"],c0=i=>(i+180)/360*2**Vl,h0=i=>(1-Math.log(Math.tan(i*Oi)+1/Math.cos(i*Oi))/Math.PI)/2*2**Vl;function w_(i,t,e){let n=e/To/Oi,s=e/(To*Math.cos(t*Oi))/Oi,r=Math.floor(c0(i-s)),o=Math.floor(c0(i+s)),a=Math.floor(h0(t+n)),l=Math.floor(h0(t-n)),c=[];for(let h=r;h<=o;h++)for(let d=a;d<=l;d++)c.push({z:Vl,x:h,y:d});return c}function S_(i,t,e){let n=i;for(let[s,r,o]of[[0,t,!1],[0,e,!0],[1,t,!1],[1,e,!0]]){let a=[],l=c=>o?c[s]<=r:c[s]>=r;for(let c=0;c<n.length;c++){let h=n[c],d=n[(c+1)%n.length],u=l(h),f=l(d);if(u&&a.push(h),u!==f){let m=(r-h[s])/(d[s]-h[s]);a.push([h[0]+(d[0]-h[0])*m,h[1]+(d[1]-h[1])*m])}}if(n=a,n.length<3)return[]}return n}function Gl(i,t,e,n,s){let r=[],o=null;for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1],h=c[0]-l[0],d=c[1]-l[1],u=0,f=1,m=!0;for(let[p,b]of[[-h,l[0]-t],[h,n-l[0]],[-d,l[1]-e],[d,s-l[1]]])if(p===0)b<0&&(m=!1);else{let M=b/p;p<0?M>f?m=!1:M>u&&(u=M):M<u?m=!1:M<f&&(f=M)}if(!m||u>=f){o=null;continue}let y=[l[0]+h*u,l[1]+d*u],g=[l[0]+h*f,l[1]+d*f];o&&u===0?o.push(g):(o=[y,g],r.push(o)),f<1&&(o=null)}return r}var E_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2};function T_(i,{x:t,y:e},n,s=[0,0]){let r=new Hl(new kl(new Uint8Array(i))),o=To*Oi*Math.cos(n.lat*Oi),a=To*Oi,l=2**Vl,c={};for(let h of Pu){let d=r.layers[h],u=c[h]=[];if(!d)continue;let f=d.extent,m=([y,g])=>{let p=(t+y/f)/l*360-180,b=Math.atan(Math.sinh(Math.PI*(1-2*(e+g/f)/l)))/Oi;return[(p-n.lng)*o-s[0],(b-n.lat)*a-s[1]]};for(let y=0;y<d.length;y++){let g=d.feature(y),p=g.loadGeometry().map(b=>b.map(M=>[M.x,M.y]));if(g.type===1){if(h==="poi")for(let b of p)for(let[M,v]of b)M>=0&&v>=0&&M<=f&&v<=f&&u.push({pt:m([M,v]),props:g.properties})}else if(g.type===2)for(let b of p)for(let M of Gl(b,0,0,f,f))u.push({line:M.map(m),props:g.properties});else if(g.type===3){let b=0,M=null;for(let v of p){v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]&&v.pop();let I=E_(v);b||(b=Math.sign(I));let E=S_(v,0,f).map(m);Math.sign(I)===b?(M=E.length?[E]:null,M&&u.push({poly:M,props:g.properties})):M&&E.length&&M.push(E)}}}}return c}async function Iu(i,t,e=fetch,n=[0,0]){let s={lat:i.lat+n[1]/To/Oi,lng:i.lng+n[0]/(To*Math.cos(i.lat*Oi))/Oi},o=(await(await e(b_)).json()).tiles[0],a=w_(s.lng,s.lat,t),l=await Promise.all(a.map(async h=>{let d=await e(o.replace("{z}",h.z).replace("{x}",h.x).replace("{y}",h.y));if(d.status===204||d.status===404)return null;if(!d.ok)throw new Error(`map data: ${d.status}`);return T_(await d.arrayBuffer(),h,i,n)})),c=Object.fromEntries(Pu.map(h=>[h,[]]));for(let h of l)if(h)for(let d of Pu)c[d].push(...h[d]);return c}var Cn=(i,t=2)=>Math.round(i*10**t)/10**t,A_=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},ua=i=>{let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>s&&(s=o);return[t,e,n,s]};function R_(i){let t=[];for(let e=0;e<i.length;e++){let n=t.length?t[t.length-1]:i[(e+i.length-1)%i.length],s=i[e],r=i[(e+1)%i.length];Math.hypot(s[0]-n[0],s[1]-n[1])<.12||zn(s[0],s[1],n[0],n[1],r[0],r[1])<.12&&(s[0]-n[0])*(r[0]-s[0])+(s[1]-n[1])*(r[1]-s[1])>0||t.push(s)}return t}var C_={motorway:["main",16],trunk:["main",14],primary:["main",13],secondary:["main",10],tertiary:["main",8.5],minor:["road",6.5],busway:["road",6.5],raceway:["road",6.5],service:["road",3.8],track:["trail",2.6],path:["trail",1.7]};function P_(i,t){let n=new Map,s=[];for(let a of t){let l=String(a.props.name||a.props.name_en||a.props.ref||"").trim();if(!(!a.line||!l||l.length>48))for(let c=1;c<a.line.length;c++){let h=a.line[c-1],d=a.line[c],u=s.length;s.push([h[0],h[1],d[0],d[1],l]);for(let f=Math.floor(Math.min(h[0],d[0])/24);f<=Math.floor(Math.max(h[0],d[0])/24);f++)for(let m=Math.floor(Math.min(h[1],d[1])/24);m<=Math.floor(Math.max(h[1],d[1])/24);m++){let y=f*100003+m;n.has(y)||n.set(y,[]),n.get(y).push(u)}}}if(!s.length)return 0;let r=(a,l)=>{let c=null,h=3;for(let d of n.get(Math.floor(a/24)*100003+Math.floor(l/24))||[]){let u=s[d],f=zn(a,l,u[0],u[1],u[2],u[3]);f<h&&(h=f,c=u[4])}return c},o=0;for(let a of i){let l=new Map,c=0;for(let u=1;u<a.p.length;u++){let[f,m]=a.p[u-1],[y,g]=a.p[u],p=Math.max(1,Math.ceil(Math.hypot(y-f,g-m)/4));for(let b=u===1?0:1;b<=p;b++){let M=b/p,v=r(f+(y-f)*M,m+(g-m)*M);c++,v&&l.set(v,(l.get(v)||0)+1)}}let h=null,d=0;for(let[u,f]of l)(f>d||f===d&&u<h)&&(h=u,d=f);h&&d>=c*.6&&(a.name=h,o++)}return o}function Du(i,t=400,{canopy:e=null}={}){let n=sn(7),s=(_,R=0)=>_[2]>-t-R&&_[0]<t+R&&_[3]>-t-R&&_[1]<t+R,r=_=>_.map(([R,$])=>[Cn(R),Cn($)]),o=[];for(let _ of i.transportation){if(!_.line||_.props.brunnel==="tunnel")continue;let R=C_[_.props.class];if(!R)continue;let[$,L]=R;_.props.class==="path"&&_.props.subclass==="pedestrian"&&(L=3),_.props.class==="path"&&_.props.subclass==="cycleway"&&(L=2.2);for(let q of Gl(_.line,-t,-t,t,t)){let W=0;for(let N=1;N<q.length;N++)W+=Math.hypot(q[N][0]-q[N-1][0],q[N][1]-q[N-1][1]);W>4&&o.push({k:$,w:L,p:r(q)})}}P_(o,i.transportation_name||[]);let a=[],l=[],c=[];for(let _ of i.water)!_.poly||_.props.brunnel==="tunnel"||!s(ua(_.poly[0]))||(_.props.class==="swimming_pool"?l:a).push(_.poly.map(r));for(let _ of i.waterway)if(!(!_.line||_.props.brunnel==="tunnel"))for(let R of Gl(_.line,-t,-t,t,t))c.push({w:_.props.class==="river"?6.4:4.4,p:r(R)});let h=[];for(let _ of i.building){if(!_.poly||_.props.hide_3d)continue;let R=R_(_.poly[0]),$=Math.abs(A_(R));if(R.length<3||$<6)continue;let L=ua(R);if(!s([(L[0]+L[2])/2,(L[1]+L[3])/2,(L[0]+L[2])/2,(L[1]+L[3])/2]))continue;let q=+_.props.render_height;h.push({ring:R,A:$,b:L,h:q&&q!==5?q:0})}let d=h.map((_,R)=>R),u=_=>{for(;d[_]!==_;)d[_]=d[d[_]],_=d[_];return _};{let R=new Map;h.forEach((L,q)=>{for(let W=Math.floor((L.b[0]-1)/40);W<=Math.floor((L.b[2]+1)/40);W++)for(let N=Math.floor((L.b[1]-1)/40);N<=Math.floor((L.b[3]+1)/40);N++){let tt=W*100003+N;R.has(tt)||R.set(tt,[]),R.get(tt).push(q)}});let $=(L,q)=>{if(L.b[0]>q.b[2]+.45||q.b[0]>L.b[2]+.45||L.b[1]>q.b[3]+.45||q.b[1]>L.b[3]+.45)return!1;for(let[W,N]of[[L.ring,q.ring],[q.ring,L.ring]])for(let[tt,A]of W)for(let Z=0;Z<N.length;Z++){let rt=N[Z],ot=N[(Z+1)%N.length];if(zn(tt,A,rt[0],rt[1],ot[0],ot[1])<.45)return!0}return!1};for(let L of R.values())for(let q=0;q<L.length;q++)for(let W=q+1;W<L.length;W++){let N=u(L[q]),tt=u(L[W]);N!==tt&&$(h[L[q]],h[L[W]])&&(d[Math.max(N,tt)]=Math.min(N,tt))}}let f=new Map;h.forEach((_,R)=>{let $=u(R);f.has($)||f.set($,[]),f.get($).push(_)});let m=[],y=[],g=[],p=0;for(let _ of f.values()){let R=_.map(ot=>ot.h).filter(Boolean).sort((ot,Rt)=>ot-Rt),$=_.reduce((ot,Rt)=>ot+Rt.A,0),L=_.every(ot=>ot.A<28),q=$>900||R.length&&R[R.length>>1]>13,W=Math.max(2.4,R.length?R[R.length>>1]:L?2.6:q?9.5:6.4+n()*1.6),N=n(),tt=q?null:ls(_.flatMap(ot=>ot.ring),$),A=!!tt&&tt.fill>.72&&tt.b<9,Z=0,rt=0;A&&(Z=Math.min(4.2,Math.max(1.2,tt.b*.62)),rt=Math.max(2.2,W-Z*.55)),_.forEach((ot,Rt)=>{let Bt=A||q?null:ls(ot.ring,ot.A),ut=!!Bt&&Bt.fill>.7&&Bt.b<9,Y=A?rt:W,ft=p*64+Rt%64;if(A){let at=1e9,Pt=-1e9;for(let[lt,Ct]of ot.ring){let D=(lt-tt.c[0])*tt.u[0]+(Ct-tt.c[1])*tt.u[1];D<at&&(at=D),D>Pt&&(Pt=D)}if(at=Math.max(-tt.a,at),Pt=Math.min(tt.a,Pt),Pt-at>1){let lt=(at+Pt)/2;Y=rt+(n()-.5)*1.1;let Ct=n()<.8?N:n();y.push({c:[Cn(tt.c[0]+tt.u[0]*lt),Cn(tt.c[1]+tt.u[1]*lt)],u:tt.u,a:Cn((Pt-at)/2),b:tt.b,h:Cn(Y),r:Cn(Z*(.9+n()*.25)),t:Cn(Ct,3),g:ft,row:1})}}if(ut){let at=Math.min(4.2,Math.max(1,Bt.b*.62));Y=Math.max(2.2,W-at*.55),y.push({c:Bt.c,u:Bt.u,a:Bt.a,b:Bt.b,h:Cn(Y),r:Cn(at),t:Cn(N,3),g:ft})}let V=r([...ot.ring,ot.ring[0]]);m.push({p:V,h:Cn(Y),t:Cn((N+n()*.25)%1,3),s:L?1:0,g:ft}),!A&&!ut&&g.push({p:V,h:Cn(Y),t:Cn(N,3),g:p})}),p++}let b=[],M=[];for(let _ of i.landcover)!_.poly||!s(ua(_.poly[0]))||(_.props.class==="wood"?b.push(_.poly.map(r)):_.props.class==="grass"&&M.push({k:"lawn",p:_.poly.map(r)}));for(let _ of i.landuse){if(!_.poly||!s(ua(_.poly[0])))continue;let R=_.props.class==="pitch"||_.props.class==="stadium"?"pitch":_.props.class==="playground"?"play":_.props.class==="cemetery"?"lawn":null;R&&M.push({k:R,p:_.poly.map(r)})}for(let _ of i.park)_.poly&&s(ua(_.poly[0]))&&M.push({k:"lawn",p:_.poly.map(r)});let v=new ai(t),I=new ai(t),E=new ai(t);for(let _ of o)v.stroke(_.p,_.w/2+(_.k==="trail"?.6:2));for(let _ of m)v.fill([_.p]),v.stroke(_.p,3.2),E.stroke(_.p,18);for(let _ of a)v.fill(_),v.stroke(_[0],.8,!0);for(let _ of c)v.stroke(_.p,_.w/2+.8);for(let _ of l)v.fill(_);for(let _ of M)_.k!=="lawn"&&v.fill(_.p);for(let _ of b)I.fill(_);let T=[],P=6.5,S=Math.floor(2*t/P);for(let _=0;_<S;_++)for(let R=0;R<S;R++){let $=-t+(_+.5+(n()-.5)*.9)*P,L=-t+(R+.5+(n()-.5)*.9)*P,q=n(),W=n();if(v.at($,L))continue;let N=I.at($,L);e?e($,L)&&q<.9&&T.push([Cn($,1),Cn(L,1),Cn((N?5.5:4.5)+W*4.5,1),N?0:1]):N?q<.86&&T.push([Cn($,1),Cn(L,1),Cn(5.5+W*4.5,1),0]):q<(E.at($,L)?.17:.06)&&T.push([Cn($,1),Cn(L,1),Cn(4+W*3.5,1),1])}return{v:2,half:t,walls:m,roofs:y,flats:g,lines:o,water:a,waterLines:c,pools:l,wood:b,lawns:M,trees:T}}var I_="https://nominatim.openstreetmap.org/search",p0="Search \xA9 OpenStreetMap contributors (Nominatim)",D_="https://s3.amazonaws.com/elevation-tiles-prod/terrarium",f0=6371e3,fa=Math.PI/180;function L_(i){let t=String(i).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(!t)return null;let e=+t[1],n=+t[2];return Math.abs(e)<=85&&Math.abs(n)<=180?{lat:e,lng:n,name:`${e.toFixed(4)}, ${n.toFixed(4)}`}:null}var d0=0;async function m0(i,t=fetch){let e=L_(i);if(e)return e;let n=i.trim().replace(/\s+/g," "),s=n.replace(/[, ]+\d{5}(-\d{4})?\s*$/,"").trim(),r=s.replace(/^\d+[a-z]?\s+/i,"").trim(),o=[...new Set([n,s,r].filter(a=>a.length>2))];for(let a of o){let l=d0+1100-Date.now();l>0&&await new Promise(u=>setTimeout(u,l)),d0=Date.now();let c=await t(`${I_}?format=jsonv2&limit=5&q=${encodeURIComponent(a)}`,{headers:{Accept:"application/json"}});if(!c.ok)throw new Error(`search: ${c.status}`);let h=await c.json();if(!h.length)continue;let d=h.find(u=>u.category==="place")||h.find(u=>u.category!=="boundary")||h[0];return{lat:+d.lat,lng:+d.lon,name:N_(d.display_name||i)}}return null}var N_=i=>i.split(",").slice(0,3).map(t=>t.trim()).join(", ");async function g0(i,t,e=fetch,n=8){let o=f0*fa*Math.cos(i.lat*fa),a=f0*fa,l=L=>(L+180)/360*8388608,c=L=>(1-Math.log(Math.tan(L*fa)+1/Math.cos(L*fa))/Math.PI)/2*8388608,h=l(i.lng-t/o),d=l(i.lng+t/o),u=c(i.lat+t/a),f=c(i.lat-t/a),m=Math.floor(h/256),y=Math.floor(d/256),g=Math.floor(u/256),p=Math.floor(f/256),b=(y-m+1)*256,M=(p-g+1)*256,v=new Uint8Array(b*M*4),I=[];for(let L=m;L<=y;L++)for(let q=g;q<=p;q++)I.push((async()=>{let W=await e(`${D_}/15/${L}/${q}.png`,{mode:"cors"});if(!W.ok)throw new Error(`heights: ${W.status}`);let N=await U_(new Uint8Array(await W.arrayBuffer())),tt=(L-m)*256,A=(q-g)*256;for(let Z=0;Z<256;Z++)v.set(N.subarray(Z*256*4,(Z+1)*256*4),((A+Z)*b+tt)*4)})());try{await Promise.all(I)}catch{return null}let E=(L,q)=>{let W=(Math.min(M-1,Math.max(0,q))*b+Math.min(b-1,Math.max(0,L)))*4;return v[W]*256+v[W+1]+v[W+2]/256-32768},T=Math.floor(2*t/n)+1,P=new Array(T*T);for(let L=0;L<T;L++)for(let q=0;q<T;q++){let W=-t+q*n,N=-t+L*n,tt=l(i.lng+W/o)-m*256,A=c(i.lat+N/a)-g*256,Z=Math.floor(tt),rt=Math.floor(A),ot=tt-Z,Rt=A-rt;P[L*T+q]=(E(Z,rt)*(1-ot)+E(Z+1,rt)*ot)*(1-Rt)+(E(Z,rt+1)*(1-ot)+E(Z+1,rt+1)*ot)*Rt}B_(P,T);let S=P.filter(L=>L>-100);if(!S.length)return null;let _=Math.min(...S);for(let L=0;L<P.length;L++)P[L]<_&&(P[L]=_);let R=_,$=.1;return{n:T,step:n,min:Math.round(R*10)/10,q:$,d:P.map(L=>Math.round((L-R)/$))}}async function U_(i){let t=v=>(i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3])>>>0,e=8,n=0,s=0,r=0,o=0,a=null,l=null,c=[];for(;e<i.length;){let v=t(e),I=String.fromCharCode(i[e+4],i[e+5],i[e+6],i[e+7]),E=i.subarray(e+8,e+8+v);if(I==="IHDR"){if(n=t(e+8),s=t(e+12),r=E[8],o=E[9],E[12])throw new Error("png: interlaced")}else if(I==="PLTE")a=E;else if(I==="tRNS")l=E;else if(I==="IDAT")c.push(E);else if(I==="IEND")break;e+=12+v}if(r!==8)throw new Error("png: depth "+r);let h=c.reduce((v,I)=>v+I.length,0),d=new Uint8Array(h),u=0;for(let v of c)d.set(v,u),u+=v.length;let f=await F_(d),m={0:1,2:3,3:1,4:2,6:4}[o],y=m,g=n*y,p=new Uint8Array(n*s*4),b=new Uint8Array(g),M=new Uint8Array(g);for(let v=0,I=0;v<s;v++){let E=f[I++];for(let T=0;T<g;T++){let P=T>=y?b[T-y]:0,S=M[T],_=T>=y?M[T-y]:0,R=f[I++];if(E===1)R+=P;else if(E===2)R+=S;else if(E===3)R+=P+S>>1;else if(E===4){let $=P+S-_,L=Math.abs($-P),q=Math.abs($-S),W=Math.abs($-_);R+=L<=q&&L<=W?P:q<=W?S:_}b[T]=R&255}for(let T=0;T<n;T++){let P=(v*n+T)*4,S=T*y;if(o===2||o===6)p[P]=b[S],p[P+1]=b[S+1],p[P+2]=b[S+2],p[P+3]=o===6?b[S+3]:255;else if(o===3){let _=b[S];p[P]=a[_*3],p[P+1]=a[_*3+1],p[P+2]=a[_*3+2],p[P+3]=l&&_<l.length?l[_]:255}else p[P]=p[P+1]=p[P+2]=b[S],p[P+3]=o===4?b[S+1]:255}M.set(b)}return p}async function F_(i){let t=new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function B_(i,t){let e=i.slice();for(let n=0;n<t;n++)for(let s=0;s<t;s++){let r=[];for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){if(!l&&!a)continue;let c=s+l,h=n+a;c>=0&&h>=0&&c<t&&h<t&&r.push(e[h*t+c])}r.sort((a,l)=>a-l);let o=r[r.length>>1];Math.abs(e[n*t+s]-o)>15&&(i[n*t+s]=o)}}var Bu=400,O_=230,Ou=i=>i!=="waste",pa={high:{ground:4096,shadow:4096,ratio:2,bloom:!0,trees:"near",rays:!0},mid:{ground:2048,shadow:2048,ratio:1.5,bloom:!0,trees:1,rays:!0},low:{ground:2048,shadow:2048,ratio:1.25,bloom:!1,trees:1,rays:!1}},k_=[{dist:150,pitch:62,ahead:16},{dist:330,pitch:52,ahead:40}],ku=38,Yl=i=>{try{window.webkit.messageHandlers.layr.postMessage(i)}catch{(window.__said||=[]).push(i)}},da=i=>i*Math.PI/180,Js=(i,t=1)=>new Ie(i).multiplyScalar(t),On,ji,ql,bi,zi,_r,Wl,Zs=null,ei=null,Bn=null,zu=[0,0],Hu=!1,Vu=!1,vr=null,x0="",Mr=0,Gu=!1,tn={x:0,y:0,h:0,dist:150,pitch:62,ahead:16,top:0,set:!1},wi={pins:new Map,rings:new Map,lines:new Map},Ao=new Map,Hi,ki,Ki;function b0(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,Wl.ratio);if(On.setPixelRatio(e),On.setSize(i,t),ji&&(ji.setPixelRatio(e),ji.setSize(i,t)),Zs){let n=On.getDrawingBufferSize(new se);Zs.setSize(n.x,n.y)}zi.aspect=i/t,zi.updateProjectionMatrix(),Mr=performance.now()+500}function Wu(i){_r=i,Wl=pa[i],ji=null,Zs&&(Zs.dispose(),Zs=null),ei&&Ou(ei.theme)?Zs=new Ol(On,{samples:i==="low"?0:2,rays:Wl.rays}):Wl.bloom&&(ji=new Il(On,new Ln(4,4,{type:oi,samples:4})),ji.addPass(new Dl(bi,zi)),ql=new go(new se(256,256),Bn?Bn.theme.bloom:.5,.7,.9),ji.addPass(ql),ji.addPass(new Ll),ji.addPass(new mo({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`}))),b0(),Yl({t:"tier",tier:i})}function z_(){On||(On=new ll({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__keep}),On.info.autoReset=!1,On.shadowMap.enabled=!0,On.shadowMap.type=eu,On.shadowMap.autoUpdate=!1,On.toneMapping=ho,bi=new Xs,zi=new fi(ku,1,2,6e3),Hi=new wn,bi.add(Hi),On.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),w0("The graphics were taken away.")}),addEventListener("resize",b0),requestAnimationFrame(C0))}function w0(i){Vu||(Vu=!0,Yl({t:"failed",why:String(i)}))}var H_=["ash","mud","cracked","asphalt","stained","rust"],y0=null,v0=null,S0=!1;function V_(){let i={};return Promise.all(H_.map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{i[t]=n,e()},n.onerror=()=>e(),n.src=`${t}.jpg`}))).then(()=>i)}function G_(i,t){let n=Math.PI/180,s={lat:i.lat+t[1]/6371e3/n,lng:i.lng+t[0]/(6371e3*Math.cos(i.lat*n))/n};return g0(s,Bu).catch(()=>null)}async function Lu(i){Hu=!0;let t=performance.now();try{let e=ei.scene;if(!e){let[o,a]=await Promise.all([Iu(ei.origin,Bu,fetch,i),Ou(ei.theme)?G_(ei.origin,i):null]);e=Du(o,Bu),a&&(e.height=a)}let n=Ou(ei.theme);n?v0||=await i0():y0||=await V_();let s=performance.now(),r=null;for(let o of Object.keys(pa).slice(Object.keys(pa).indexOf(_r)))try{let a=pa[o];if(n){let l=r0(e,{art:v0,tier:"phone",groundSize:a.ground,shadowSize:a.shadow,sunAzimuth:235,centre:[0,0]});r={root:l.root,fog:l.fog,town:l,theme:{fog:Bi.fog,exposure:1,bloom:0}}}else r=qd(e,"apocalypse",{groundSize:a.ground,shadowSize:a.shadow,treeDetail:a.trees,chunk:130,art:y0});o!==_r&&Wu(o);break}catch(a){if(o==="low")throw a}if(Bn&&(bi.remove(Bn.root),ca(Bn.root)),Bn=r,zu=i,Bn.root.position.set(i[0],0,-i[1]),bi.add(Bn.root),bi.fog=Bn.fog,bi.background=new Ie(Bn.theme.fog),On.toneMappingExposure=Bn.theme.exposure,On.toneMapping=n?Ni:ho,n){let o=new so(On);bi.environment&&bi.environment.dispose(),bi.environment=o.fromEquirectangular(Bn.town.sky).texture,bi.environmentIntensity=Bi.envPower,o.dispose(),Bn.town.trees.bake(On)}else bi.environment=null;ql&&(ql.strength=Bn.theme.bloom),On.shadowMap.needsUpdate=!0,Mr=performance.now()+1500,Yl({t:"ready",fetch:Math.round(s-t),build:Math.round(performance.now()-s),houses:e.walls.length,trees:e.trees.length,tier:_r,credit:`${u0} \xB7 Heights: Mapzen / USGS${S0?` \xB7 ${p0}`:""}`})}catch(e){Bn||w0(e&&e.message?e.message:e)}Hu=!1}function E0(){let i=document.createElement("canvas");i.width=4,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,128,0,0);e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.12,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new vi(i);return n.colorSpace=Tn,n}var T0;function A0(i,t,e,n,s=1){let r=[],o=[],a=[],l=n?i.length:i.length-1;for(let h=0;h<l;h++){let d=i[h],u=i[(h+1)%i.length],f=r.length/3;r.push(d[0],0,-d[1],u[0],0,-u[1],u[0],t,-u[1],d[0],t,-d[1]),o.push(0,0,1,0,1,1,0,1),a.push(f,f+1,f+2,f,f+2,f+3)}let c=new Je;return c.setAttribute("position",new Ne(r,3)),c.setAttribute("uv",new Ne(o,2)),c.setIndex(a),new Ye(c,new Vn({map:T0||=E0(),color:Js(e,1.6*s),transparent:!0,blending:Hs,side:mn,depthWrite:!1,toneMapped:!1,fog:!1}))}function Xl(i,t,e,n,s=1){let r=[],o=[],a=n?i.length:i.length-1;for(let h=0;h<a;h++){let d=i[h],u=i[(h+1)%i.length],f=Math.hypot(u[0]-d[0],u[1]-d[1])||1,m=-(u[1]-d[1])/f*t/2,y=(u[0]-d[0])/f*t/2,g=r.length/3;r.push(d[0]-m,0,-(d[1]-y),d[0]+m,0,-(d[1]+y),u[0]+m,0,-(u[1]+y),u[0]-m,0,-(u[1]-y)),o.push(g,g+1,g+2,g,g+2,g+3)}let l=new Je;l.setAttribute("position",new Ne(r,3)),l.setIndex(o);let c=new Ye(l,new Vn({color:Js(e,1.5),transparent:!0,opacity:s,side:mn,depthWrite:!1,toneMapped:!1}));return c.position.y=.3,c}function W_(){Ki&&(Hi.remove(Ki),ca(Ki)),Ki=new wn;let i=ei.field;if(i&&i.boundary&&i.boundary.length>2){(i.lands||[]).forEach((e,n)=>{let s=new Fi(e.map(([a,l])=>new se(a,l))),r=new Ts(s);r.rotateX(-Math.PI/2);let o=new Ye(r,new Vn({color:Js(i.colors[n]??16777215,.7),transparent:!0,opacity:.045,depthWrite:!1}));o.position.y=.14,Ki.add(o,Xl(e,.45,i.colors[n]??16777215,!0,.4))});let t=Xl(i.boundary,4,i.edge??15779434,!0);Ki.userData.wide=t,Ki.add(A0(i.boundary,9,i.edge??15779434,!0),Xl(i.boundary,.7,i.edge??15779434,!0),t)}Hi.add(Ki)}function X_(){let i=new wn,t=new Fi;t.moveTo(0,1.25),t.lineTo(.85,-.9),t.lineTo(0,-.42),t.lineTo(-.85,-.9),t.closePath();let e=new Ye(new yl(t,{depth:.28,bevelEnabled:!1}),new Vn({color:16777215,toneMapped:!1,transparent:!0}));e.rotation.x=-Math.PI/2,e.position.y=1.4;let n=new Ye(new fr(2.05,2.3,64),new Vn({color:16777215,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:mn}));n.rotation.x=-Math.PI/2,n.position.y=.35;let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(.5,"rgba(255,255,255,0.16)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Ye(new qs(5,48),new Vn({map:new vi(s),transparent:!0,depthWrite:!1,toneMapped:!1,blending:Hs}));return a.rotation.x=-Math.PI/2,a.position.y=.3,i.add(a,n,e),i.userData={arrow:e,halo:n,pool:a},i.visible=!1,i}function q_(i,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),s="#"+new Ie(i).getHexString();if(t==="ping"){let o=n.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,s),o.addColorStop(.25,s),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,96,96)}else n.translate(48,48),n.rotate(Math.PI/4),n.fillStyle="rgba(10,9,8,0.85)",n.fillRect(-30,-30,60,60),n.strokeStyle=s,n.lineWidth=5,n.strokeRect(-30,-30,60,60),n.fillStyle=s,n.fillRect(-9,-9,18,18);let r=new vi(e);return r.colorSpace=Tn,r}function Y_(){let i=new Fn(.1,.32,1,10,1,!0);return i.translate(0,.5,0),i}var $_;function _0(i){let t=new Set;for(let e of i){t.add(e.id);let n=wi.pins.get(e.id);if(!n){let r=new hl(new ta({depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1,transparent:!0}));r.renderOrder=10;let o=new Ye($_||=Y_(),new Vn({map:T0||=E0(),transparent:!0,blending:Hs,depthWrite:!1,toneMapped:!1,side:mn,fog:!1}));n={group:new wn,sprite:r,beam:o,art:null},n.group.add(o,r),Hi.add(n.group),wi.pins.set(e.id,n)}n.group.position.set(e.x,0,-e.y);let s=Ao.has(e.art)?e.art:`plain:${e.kind}:${e.tint}`;n.art!==s&&(Ao.has(s)||Ao.set(s,{tex:q_(e.tint,e.kind),w:e.kind==="ping"?26:e.size,h:e.kind==="ping"?26:e.size,plain:!0}),n.art=s,n.sprite.material.map=Ao.get(s).tex,n.sprite.material.needsUpdate=!0),n.pin=e,n.sprite.material.opacity=e.faded?.45:1,n.beam.material.color.copy(Js(e.tint,e.faded?.5:1.3)),n.beam.visible=e.kind!=="ping",n.sprite.center.set(.5,e.kind==="ping"?.5:0)}for(let[e,n]of wi.pins)t.has(e)||(Hi.remove(n.group),n.sprite.material.dispose(),n.beam.material.dispose(),wi.pins.delete(e))}var Z_,J_;function K_(i){let t=new Set;for(let e of i){t.add(e.id);let n=wi.rings.get(e.id);if(!n){let s=new Ye(Z_||=new qs(1,64),new Vn({transparent:!0,depthWrite:!1,toneMapped:!1,side:mn})),r=new Ye(J_||=new fr(.955,1,96),new Vn({transparent:!0,depthWrite:!1,toneMapped:!1,side:mn}));n=new wn,n.add(s,r),n.rotation.x=-Math.PI/2,n.userData={disc:s,rim:r},Hi.add(n),wi.rings.set(e.id,n)}n.position.set(e.x,.22,-e.y),n.scale.setScalar(e.r),n.userData.disc.material.color.copy(Js(e.tint)),n.userData.disc.material.opacity=e.fill,n.userData.rim.material.color.copy(Js(e.tint,1.5)),n.userData.rim.material.opacity=.9}for(let[e,n]of wi.rings)t.has(e)||(Hi.remove(n),n.userData.disc.material.dispose(),n.userData.rim.material.dispose(),wi.rings.delete(e))}function j_(i){let t=new Set;for(let e of i){let n=e.id+JSON.stringify(e.pts)+e.tint;t.add(e.id);let s=wi.lines.get(e.id);if(s&&s.key===n)continue;s&&(Hi.remove(s.group),ca(s.group));let r=new wn;r.add(Xl(e.pts,Math.max(.35,e.w*.16),e.tint,!1,.9)),e.tall&&r.add(A0(e.pts,2.4,e.tint,!1,1.4)),Hi.add(r),wi.lines.set(e.id,{key:n,group:r})}for(let[e,n]of wi.lines)t.has(e)||(Hi.remove(n.group),ca(n.group),wi.lines.delete(e))}var Nu=0,Uu=0,Fu=0,M0=0,R0=0;function C0(i){requestAnimationFrame(C0);let t=Math.min(.1,(i-Nu)/1e3);if(i-M0<30||Gu||!Bn||!vr){(Gu||!Bn||!vr)&&(Nu=i);return}Nu=i;let e=vr.me,n=vr.zoom|0,s=n===2&&ei.field?1:0,r=k_[Math.min(n,1)],o=tn.set?1-Math.exp(-t*5):1,a=tn.set?1-Math.exp(-t*3.2):1,l=s?0:e.x,c=s?0:e.y,d=(((s?0:e.h)-tn.h)%360+540)%360-180,u=tn.x+tn.y+tn.h+tn.dist+tn.pitch;tn.x+=(l-tn.x)*o,tn.y+=(c-tn.y)*o,tn.h+=d*o;let m=(ei.field?ei.field.radius*2.7:300)/(2*Math.tan(da(ku)/2)*Math.min(1,zi.aspect));if(tn.dist+=((s?m:r.dist)-tn.dist)*a,tn.pitch+=((s?.5:r.pitch)-tn.pitch)*a,tn.ahead+=((s?0:r.ahead)-tn.ahead)*a,tn.set=!0,Math.abs(tn.x+tn.y+tn.h+tn.dist+tn.pitch-u)>.002&&(Mr=Math.max(Mr,i+250)),i>Mr&&!window.__keep)return;M0=i;let y=da(tn.h),g=Math.sin(y),p=-Math.cos(y),b=da(tn.pitch),M=tn.x+g*tn.ahead,v=-tn.y+p*tn.ahead;zi.position.set(M-g*tn.dist*Math.sin(b),tn.dist*Math.cos(b),v-p*tn.dist*Math.sin(b)),zi.up.set(g,0,p),zi.lookAt(M,0,v),Ki&&Ki.userData.wide&&(Ki.userData.wide.visible=tn.dist>420);let I=tn.dist/150;if(ki.visible=!!e.show,e.show){ki.position.set(e.x,0,-e.y),ki.rotation.y=-da(e.h),ki.scale.setScalar(Math.max(1.5,I*1.5));let T=Js(e.tint,1.9);ki.userData.arrow.material.color.copy(T),ki.userData.halo.material.color.copy(T),ki.userData.pool.material.color.copy(Js(e.tint)),ki.userData.arrow.material.opacity=e.faded?.4:1,ki.userData.halo.material.opacity=e.faded?.3:.8}let E=2*Math.tan(da(ku)/2)/innerHeight;for(let T of wi.pins.values()){let P=Ao.get(T.art),S=T.pin.kind==="ping"?1.5:7*I;T.sprite.position.y=S,T.sprite.scale.set(P.w*E,P.h*E,1),T.beam.scale.set(I,S,I)}if(On.info.reset(),R0++,Bn.town){let T=Bn.town,P=zi.clone();P.position.x-=Bn.root.position.x,P.position.z-=Bn.root.position.z,P.updateMatrixWorld(),T.update(P)&&(On.shadowMap.needsUpdate=!0),Zs.aim(zi,T.sunDir),Zs.render(bi,zi)}else ji?ji.render():On.render(bi,zi);Fu++,t>.055&&Uu++,Fu>=90&&(Uu>55&&_r!=="low"&&!window.__keep&&Wu(_r==="high"?"mid":"low"),Fu=Uu=0)}window.LayrWorld={async goTo(i){return!ei||!i||!isFinite(i.lat)||!isFinite(i.lng)?null:(ei={...ei,origin:{lat:+i.lat,lng:+i.lng},scene:null},await Lu([0,0]),i)},async goToAddress(i){S0=!0;let t=await m0(i);return t?this.goTo(t):null},start(i){ei=i,Vu=!1,z_(),ki||(ki=X_(),Hi.add(ki)),Wu(pa[i.tier]?i.tier:"mid"),W_(),Lu(i.centre||[0,0])},update(i){if(!ei)return;let t=JSON.stringify(i);t!==x0&&(x0=t,vr=i,Gu=!!i.hidden,_0(i.pins||[]),K_(i.rings||[]),j_(i.lines||[]),Mr=performance.now()+400,!ei.scene&&Bn&&!Hu&&Math.hypot(i.me.x-zu[0],i.me.y-zu[1])>O_&&Lu([i.me.x,i.me.y]))},stats(){let i=On.info;return{triangles:i.render.triangles,calls:i.render.calls,textures:i.memory.textures,geometries:i.memory.geometries,tier:_r,frames:R0}},art(i,t,e,n){new Ml().load(t,s=>{s.colorSpace=Tn,Ao.set(i,{tex:s,w:e,h:n});for(let r of wi.pins.values())r.pin.art===i&&(r.art=null);vr&&_0(vr.pins||[]),Mr=performance.now()+400})}};Yl({t:"loaded"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
