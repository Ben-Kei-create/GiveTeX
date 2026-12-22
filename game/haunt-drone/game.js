(()=>{var jh=0,mc=1,eu=2;var Gr=1,Ea=2,ks=3,ii=0,vn=1,bn=2,yi=0,Hs=1,Vr=2,gc=3,xc=4,tu=5;var os=100,nu=101,iu=102,su=103,ru=104,ou=200,au=201,lu=202,cu=203,_c=204,yc=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,xu=213,_u=214,Wo=0,Xo=1,qo=2,As=3,Yo=4,Zo=5,$o=6,Jo=7,vc=0,yu=1,vu=2,si=0,Wr=1,Xr=2,qr=3,as=4,Yr=5,Zr=6,$r=7;var Mc=300,ls=301,Gs=302,Ta=303,wa=304,Rs=1e3,jn=1001,Ko=1002,Gt=1003,Mu=1004;var Jr=1005;var _n=1006,Aa=1007;var Vn=1008;var En=1009,Sc=1010,bc=1011,Vs=1012,Ra=1013,Wn=1014,Xn=1015,on=1016,Ca=1017,Pa=1018,cs=1020,Ec=35902,Tc=35899,wc=1021,Ac=1022,qn=1023,mi=1026,vi=1027,Rc=1028,Ia=1029,zi=1030,La=1031;var Da=1033,Kr=33776,Qr=33777,jr=33778,eo=33779,Na=35840,Ua=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,ka=37496,Ha=37488,Ga=37489,to=37490,Va=37491,Wa=37808,Xa=37809,qa=37810,Ya=37811,Za=37812,$a=37813,Ja=37814,Ka=37815,Qa=37816,ja=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,ll=36284,no=36285,cl=36286;var ur=2300,Qo=2301,Go=2302,tc=2303,nc=2400,ic=2401,sc=2402;var Su=3200;var hl=0,bu=1,Mi="",nn="srgb",dr="srgb-linear",fr="linear",vt="srgb";var Vo=7680;var Eu=519,Tu=512,wu=513,Au=514,Cc=515,Ru=516,Cu=517,Pc=518,Ic=519,Pu=35044;var Lc="300 es",Nn=2e3,Cs=2001;function Jd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=pr("canvas");return i.style.display="block",i}var Mh={},Ps=null;function Dc(...i){let e="THREE."+i.shift();Ps?Ps("log",e,...i):console.log(e,...i)}function Lu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=Lu(i);let e="THREE."+i.shift();if(Ps)Ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Lu(i);let e="THREE."+i.shift();if(Ps)Ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function or(...i){let e=i.join(" ");e in Mh||(Mh[e]=!0,tt(...i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nu={[Wo]:Wo,[qo]:$o,[Yo]:Yo,[As]:Zo,[Xo]:Xo,[$o]:qo,[Jo]:Jo,[Zo]:As},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,ar=Math.PI/180,Qi=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Nc(i,e){return(i%e+e)%e}function Qd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jd(i,e,t){return i!==e?(t-i)/(e-i):0}function lr(i,e,t){return(1-t)*i+t*e}function ef(i,e,t,n){return lr(i,e,1-Math.exp(-t*n))}function tf(i,e=1){return e-Math.abs(Nc(i,e*2)-e)}function nf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function of(i,e){return i+Math.random()*(e-i)}function af(i){return i*(.5-Math.random())}function lf(i){i!==void 0&&(Sh=i);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cf(i){return i*ar}function hf(i){return i*Qi}function uf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ff(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*d,a*h,a*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,e){if(e.constructor===Float32Array)return i;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array)return i;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Oc={DEG2RAD:ar,RAD2DEG:Qi,generateUUID:hs,clamp:mt,euclideanModulo:Nc,mapLinear:Qd,inverseLerp:jd,lerp:lr,damp:ef,pingpong:tf,smoothstep:nf,smootherstep:sf,randInt:rf,randFloat:of,randFloatSpread:af,seededRandom:lf,degToRad:cf,radToDeg:hf,isPowerOfTwo:uf,ceilPowerOfTwo:df,floorPowerOfTwo:Uc,setQuaternionFromProperEuler:ff,normalize:Fu,denormalize:Uu},Vc=class Vc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vc.prototype.isVector2=!0;var Ee=Vc,ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],_=r[o+2],w=r[o+3];if(f!==w||l!==u||c!==d||h!==_){let p=l*u+c*d+h*_+f*w;p<0&&(u=-u,d=-d,_=-_,w=-w,p=-p);let m=1-a;if(p<.9995){let T=Math.acos(p),R=Math.sin(T);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R,l=l*m+u*a,c=c*m+d*a,h=h*m+_*a,f=f*m+w*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+_*a,f=f*m+w*a;let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+h*f+l*d-c*u,e[t+1]=l*_+h*u+c*f-a*d,e[t+2]=c*_+h*d+a*u-l*f,e[t+3]=h*_-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"YXZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"ZXY":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"ZYX":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"YZX":this._x=u*h*f+c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f-u*d*_;break;case"XZY":this._x=u*h*f-c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f+u*d*_;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wc=class Wc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wc.prototype.isVector3=!0;var k=Wc,Ll=new k,bh=new ni,Xc=class Xc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],_=n[8],w=s[0],p=s[3],m=s[6],T=s[1],R=s[4],E=s[7],N=s[2],I=s[5],v=s[8];return r[0]=o*w+a*T+l*N,r[3]=o*p+a*R+l*I,r[6]=o*m+a*E+l*v,r[1]=c*w+h*T+f*N,r[4]=c*p+h*R+f*I,r[7]=c*m+h*E+f*v,r[2]=u*w+d*T+_*N,r[5]=u*p+d*R+_*I,r[8]=u*m+d*E+_*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,_=t*f+n*u+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/_;return e[0]=f*w,e[1]=(s*c-h*n)*w,e[2]=(a*n-s*o)*w,e[3]=u*w,e[4]=(h*t-s*l)*w,e[5]=(s*r-a*t)*w,e[6]=d*w,e[7]=(n*l-c*t)*w,e[8]=(o*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xc.prototype.isMatrix3=!0;var ot=Xc,Dl=new ot,Eh=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pf(){let i={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dr]:{primaries:e,whitePoint:n,transfer:fr,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var pt=pf();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=pr("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mf=0,Is=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var gf=0,Ul=new k,yn=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=_n,o=Vn,a=qn,l=En,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=hs(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Mc;yn.DEFAULT_ANISOTROPY=1;var qc=class qc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],_=l[9],w=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-w)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+w)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,E=(d+1)/2,N=(m+1)/2,I=(h+u)/4,v=(f+w)/4,A=(_+p)/4;return R>E&&R>N?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=I/n,r=v/n):E>N?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=I/s,r=A/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=v/r,s=A/r),this.set(n,s,r,t),this}let T=Math.sqrt((p-_)*(p-_)+(f-w)*(f-w)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(p-_)/T,this.y=(f-w)/T,this.z=(u-h)/T,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qc.prototype.isVector4=!0;var It=qc,ea=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Is(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ba=class ba{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,_,w,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,_,w,p)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,_,w,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=_,m[11]=w,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ba().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,_=a*h,w=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+_*c,t[5]=u-w*c,t[9]=-a*l,t[2]=w-u*c,t[6]=_+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,_=c*h,w=c*f;t[0]=u+w*a,t[4]=_*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-_,t[6]=w+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,_=c*h,w=c*f;t[0]=u-w*a,t[4]=-o*f,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*h,t[9]=w-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,_=a*h,w=a*f;t[0]=l*h,t[4]=_*c-d,t[8]=u*c+w,t[1]=l*f,t[5]=w*c+u,t[9]=d*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,_=a*l,w=a*c;t[0]=l*h,t[4]=w-u*f,t[8]=_*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+_,t[10]=u-w*f}else if(e.order==="XZY"){let u=o*l,d=o*c,_=a*l,w=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+w,t[5]=o*h,t[9]=d*f-_,t[2]=_*f-d,t[6]=a*h,t[10]=w*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xf,e,_f)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Ti.crossVectors(n,An),Ti.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ti.crossVectors(n,An)),Ti.normalize(),_o.crossVectors(An,Ti),s[0]=Ti.x,s[4]=_o.x,s[8]=An.x,s[1]=Ti.y,s[5]=_o.y,s[9]=An.y,s[2]=Ti.z,s[6]=_o.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],_=n[2],w=n[6],p=n[10],m=n[14],T=n[3],R=n[7],E=n[11],N=n[15],I=s[0],v=s[4],A=s[8],V=s[12],B=s[1],q=s[5],K=s[9],re=s[13],z=s[2],j=s[6],de=s[10],ie=s[14],Me=s[3],C=s[7],$=s[11],se=s[15];return r[0]=o*I+a*B+l*z+c*Me,r[4]=o*v+a*q+l*j+c*C,r[8]=o*A+a*K+l*de+c*$,r[12]=o*V+a*re+l*ie+c*se,r[1]=h*I+f*B+u*z+d*Me,r[5]=h*v+f*q+u*j+d*C,r[9]=h*A+f*K+u*de+d*$,r[13]=h*V+f*re+u*ie+d*se,r[2]=_*I+w*B+p*z+m*Me,r[6]=_*v+w*q+p*j+m*C,r[10]=_*A+w*K+p*de+m*$,r[14]=_*V+w*re+p*ie+m*se,r[3]=T*I+R*B+E*z+N*Me,r[7]=T*v+R*q+E*j+N*C,r[11]=T*A+R*K+E*de+N*$,r[15]=T*V+R*re+E*ie+N*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],_=e[3],w=e[7],p=e[11],m=e[15],T=l*d-c*u,R=a*d-c*f,E=a*u-l*f,N=o*d-c*h,I=o*u-l*h,v=o*f-a*h;return t*(w*T-p*R+m*E)-n*(_*T-p*N+m*I)+s*(_*R-w*N+m*v)-r*(_*E-w*I+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],_=e[12],w=e[13],p=e[14],m=e[15],T=t*a-n*o,R=t*l-s*o,E=t*c-r*o,N=n*l-s*a,I=n*c-r*a,v=s*c-r*l,A=h*w-f*_,V=h*p-u*_,B=h*m-d*_,q=f*p-u*w,K=f*m-d*w,re=u*m-d*p,z=T*re-R*K+E*q+N*B-I*V+v*A;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/z;return e[0]=(a*re-l*K+c*q)*j,e[1]=(s*K-n*re-r*q)*j,e[2]=(w*v-p*I+m*N)*j,e[3]=(u*I-f*v-d*N)*j,e[4]=(l*B-o*re-c*V)*j,e[5]=(t*re-s*B+r*V)*j,e[6]=(p*E-_*v-m*R)*j,e[7]=(h*v-u*E+d*R)*j,e[8]=(o*K-a*B+c*A)*j,e[9]=(n*B-t*K-r*A)*j,e[10]=(_*I-w*E+m*T)*j,e[11]=(f*E-h*I-d*T)*j,e[12]=(a*V-o*q-l*A)*j,e[13]=(t*q-n*V+s*A)*j,e[14]=(w*R-_*N-p*T)*j,e[15]=(h*N-f*R+u*T)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,_=r*f,w=o*h,p=o*f,m=a*f,T=l*c,R=l*h,E=l*f,N=n.x,I=n.y,v=n.z;return s[0]=(1-(w+m))*N,s[1]=(d+E)*N,s[2]=(_-R)*N,s[3]=0,s[4]=(d-E)*I,s[5]=(1-(u+m))*I,s[6]=(p+T)*I,s[7]=0,s[8]=(_+R)*v,s[9]=(p-T)*v,s[10]=(1-(u+w))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zn.copy(this);let c=1/o,h=1/a,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,t.setFromRotationMatrix(zn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),_,w;if(l)_=r/(o-r),w=o*r/(o-r);else if(a===Nn)_=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===Cs)_=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),_,w;if(l)_=1/(o-r),w=o/(o-r);else if(a===Nn)_=-2/(o-r),w=-(o+r)/(o-r);else if(a===Cs)_=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ba.prototype.isMatrix4=!0;var Ct=ba,ps=new k,zn=new Ct,xf=new k(0,0,0),_f=new k(1,1,1),Ti=new k,_o=new k,An=new k,wh=new Ct,Ah=new ni,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yf=0,Rh=new k,ms=new ni,ci=new Ct,yo=new k,tr=new k,vf=new k,Mf=new ni,Ch=new k(1,0,0),Ph=new k(0,1,0),Ih=new k(0,0,1),Lh={type:"added"},Sf={type:"removed"},gs={type:"childadded",child:null},Fl={type:"childremoved",child:null},qt=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new gi,n=new ni,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ot}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(tr,yo,this.up):ci.lookAt(yo,tr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ci),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),gs.child=e,this.dispatchEvent(gs),gs.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sf),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qt.DEFAULT_UP=new k(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bf={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let w of e.hand.values()){let p=t.getJointPose(w,n),m=this._getHandJoint(c,w);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&u>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Nc(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ol(o,r,e+1/3),this.g=Ol(o,r,e),this.b=Ol(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return pt.workingToColorSpace(un.copy(this),e),Math.round(mt(un.r*255,0,255))*65536+Math.round(mt(un.g*255,0,255))*256+Math.round(mt(un.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=nn){pt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(vo);let n=lr(wi.h,vo.h,t),s=lr(wi.s,vo.s,t),r=lr(wi.l,vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new je;je.NAMES=Ou;var xr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _r=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new k,hi=new k,Bl=new k,ui=new k,xs=new k,_s=new k,Dh=new k,zl=new k,kl=new k,Hl=new k,Gl=new It,Vl=new It,Wl=new It,Pi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),hi.subVectors(n,t),Bl.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(hi),l=kn.dot(Bl),c=hi.dot(hi),h=hi.dot(Bl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,_=(o*h-a*l)*u;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),hi.subVectors(e,t),kn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),kn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,n),_s.subVectors(r,n),zl.subVectors(e,n);let l=xs.dot(zl),c=_s.dot(zl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,s);let h=xs.dot(kl),f=_s.dot(kl);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(xs,o);Hl.subVectors(e,r);let d=xs.dot(Hl),_=_s.dot(Hl);if(_>=0&&d<=_)return t.copy(r);let w=d*c-l*_;if(w<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(_s,a);let p=h*_-d*f;if(p<=0&&f-h>=0&&d-_>=0)return Dh.subVectors(r,s),a=(f-h)/(f-h+(d-_)),t.copy(s).addScaledVector(Dh,a);let m=1/(p+w+u);return o=w*m,a=u*m,t.copy(n).addScaledVector(xs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),So.subVectors(this.max,nr),ys.subVectors(e.a,nr),vs.subVectors(e.b,nr),Ms.subVectors(e.c,nr),Ai.subVectors(vs,ys),Ri.subVectors(Ms,vs),Zi.subVectors(ys,Ms);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Zi.z,Zi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Zi.z,0,-Zi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Zi.y,Zi.x,0];return!Xl(t,ys,vs,Ms,So)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,ys,vs,Ms,So))?!1:(bo.crossVectors(Ai,Ri),t=[bo.x,bo.y,bo.z],Xl(t,ys,vs,Ms,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new k,new k,new k,new k,new k,new k,new k,new k],Hn=new k,Mo=new Ii,ys=new k,vs=new k,Ms=new k,Ai=new k,Ri=new k,Zi=new k,nr=new k,So=new k,bo=new k,$i=new k;function Xl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ht=new k,Eo=new Ee,Ef=0,Sn=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var yr=class extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tf=new Ii,ir=new k,ql=new k,ji=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(ql)),this.expandByPoint(ir.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wf=0,Dn=new Ct,Yl=new qt,Ss=new k,Rn=new Ii,sr=new Ii,Jt=new k,Ft=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jd(e)?vr:yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Rn.min,sr.min),Rn.expandByPoint(Jt),Jt.addVectors(Rn.max,sr.max),Rn.expandByPoint(Jt)):(Rn.expandByPoint(sr.min),Rn.expandByPoint(sr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(e,c),Jt.add(Ss)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let V=0;V<n.count;V++)a[V]=new k,l[V]=new k;let h=new k,f=new k,u=new k,d=new Ee,_=new Ee,w=new Ee,p=new k,m=new k;function T(V,B,q){c[V]=c[B]=c[q]=1,h.fromBufferAttribute(n,V),f.fromBufferAttribute(n,B),u.fromBufferAttribute(n,q),d.fromBufferAttribute(r,V),_.fromBufferAttribute(r,B),w.fromBufferAttribute(r,q),f.sub(h),u.sub(h),_.sub(d),w.sub(d);let K=1/(_.x*w.y-w.x*_.y);isFinite(K)&&(p.copy(f).multiplyScalar(w.y).addScaledVector(u,-_.y).multiplyScalar(K),m.copy(u).multiplyScalar(_.x).addScaledVector(f,-w.x).multiplyScalar(K),a[V].add(p),a[B].add(p),a[q].add(p),l[V].add(m),l[B].add(m),l[q].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let V=0,B=R.length;V<B;++V){let q=R[V],K=q.start,re=q.count;for(let z=K,j=K+re;z<j;z+=3)T(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let E=new k,N=new k,I=new k,v=new k;function A(V){I.fromBufferAttribute(s,V),v.copy(I);let B=a[V];E.copy(B),E.sub(I.multiplyScalar(I.dot(B))).normalize(),N.crossVectors(v,B);let K=N.dot(l[V])<0?-1:1;o.setXYZW(V,E.x,E.y,E.z,K)}for(let V=0,B=n.count;V<B;++V)c[V]&&A(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,f=new k;if(e)for(let u=0,d=e.count;u<d;u+=3){let _=e.getX(u+0),w=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,_=0;for(let w=0,p=l.length;w<p;w++){a.isInterleavedBufferAttribute?d=l[w]*a.data.stride+a.offset:d=l[w]*h;for(let m=0;m<h;m++)u[_++]=c[d++]}return new Sn(u,h,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zl=new k,Af=new k,Rf=new ot,Gn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zl.subVectors(n,t).cross(Af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rf.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cf=0,xi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Hs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=yc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new k,$l=new k,To=new k,wo=new k,Mr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$l.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),wo.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,o=-this.direction.dot(To),a=wo.dot(this.direction),l=-wo.dot(To),c=wo.lengthSq(),h=Math.abs(1-o*o),f,u,d,_;if(h>0)if(f=o*l-a,u=o*a-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let w=1/h;f*=w,u*=w,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($l).addScaledVector(To,u),d}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,_=t.x-o.x,w=t.y-o.y,p=t.z-o.z,m=n.x-o.x,T=n.y-o.y,R=n.z-o.z,E=Math.abs(l),N=Math.abs(c),I=Math.abs(h),v,A,V,B,q,K,re,z,j,de,ie,Me;if(E>=N&&E>=I?(V=l,K=f,j=_,Me=m,l>=0?(v=c,A=h,B=u,q=d,re=w,z=p,de=T,ie=R):(v=h,A=c,B=d,q=u,re=p,z=w,de=R,ie=T)):N>=I?(V=c,K=u,j=w,Me=T,c>=0?(v=h,A=l,B=d,q=f,re=p,z=_,de=R,ie=m):(v=l,A=h,B=f,q=d,re=_,z=p,de=m,ie=R)):(V=h,K=d,j=p,Me=R,h>=0?(v=l,A=c,B=f,q=u,re=_,z=w,de=m,ie=T):(v=c,A=l,B=u,q=f,re=w,z=_,de=T,ie=m)),V===0)return null;let C=v/V,$=A/V,se=1/V,P=B-C*K,Ne=q-$*K,ae=re-C*j,we=z-$*j,Be=de-C*Me,Ve=ie-$*Me,Se=Be*we-Ve*ae,Oe=P*Ve-Ne*Be,ft=ae*Ne-we*P;if(s){if(Se<0||Oe<0||ft<0)return null}else if((Se<0||Oe<0||ft<0)&&(Se>0||Oe>0||ft>0))return null;let me=Se+Oe+ft;if(me===0)return null;let Ke=se*(Se*K+Oe*j+ft*Me);return(me>0?Ke<0:Ke>0)?null:this.at(Ke/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nh=new Ct,Ji=new Mr,Ao=new ji,Uh=new k,Ro=new k,Co=new k,Po=new k,Jl=new k,Io=new k,Fh=new k,Lo=new k,fe=class extends qt{constructor(e=new Ft,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Jl.fromBufferAttribute(f,e),o?Io.addScaledVector(Jl,h):Io.addScaledVector(Jl.sub(t),h))}t.add(Io)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(Ao.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Ao,Uh)===null||Ji.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Nh.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,w=u.length;_<w;_++){let p=u[_],m=o[p.materialIndex],T=Math.max(p.start,d.start),R=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let E=T,N=R;E<N;E+=3){let I=a.getX(E),v=a.getX(E+1),A=a.getX(E+2);s=Do(this,m,e,n,c,h,f,I,v,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),w=Math.min(a.count,d.start+d.count);for(let p=_,m=w;p<m;p+=3){let T=a.getX(p),R=a.getX(p+1),E=a.getX(p+2);s=Do(this,o,e,n,c,h,f,T,R,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,w=u.length;_<w;_++){let p=u[_],m=o[p.materialIndex],T=Math.max(p.start,d.start),R=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let E=T,N=R;E<N;E+=3){let I=E,v=E+1,A=E+2;s=Do(this,m,e,n,c,h,f,I,v,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let p=_,m=w;p<m;p+=3){let T=p,R=p+1,E=p+2;s=Do(this,o,e,n,c,h,f,T,R,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Pf(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ii,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:i}}function Do(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ro),i.getVertexPosition(l,Co),i.getVertexPosition(c,Po);let h=Pf(i,e,t,n,Ro,Co,Po,Fh);if(h){let f=new k;Pi.getBarycoord(Fh,Ro,Co,Po,f),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,f,new Ee)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,f,new Ee)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,f,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};Pi.getNormal(Ro,Co,Po,u.normal),h.face=u,h.barycoord=f}return h}var na=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Gt,h=Gt,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=new ji,If=new Ee(.5,.5),No=new k,Li=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],_=r[8],w=r[9],p=r[10],m=r[11],T=r[12],R=r[13],E=r[14],N=r[15];if(s[0].setComponents(c-o,d-h,m-_,N-T).normalize(),s[1].setComponents(c+o,d+h,m+_,N+T).normalize(),s[2].setComponents(c+a,d+f,m+w,N+R).normalize(),s[3].setComponents(c-a,d-f,m-w,N-R).normalize(),n)s[4].setComponents(l,u,p,E).normalize(),s[5].setComponents(c-l,d-u,m-p,N-E).normalize();else if(s[4].setComponents(c-l,d-u,m-p,N-E).normalize(),t===Nn)s[5].setComponents(c+l,d+u,m+p,N+E).normalize();else if(t===Cs)s[5].setComponents(l,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=If.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(No.x=s.normal.x>0?e.max.x:e.min.x,No.y=s.normal.y>0?e.max.y:e.min.y,No.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oh=new Ct,ia=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(Oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Di=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bh=new Ct,rc=new Mr,Uo=new ji,Fo=new k,es=class extends qt{constructor(e=new Ft,t=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;Bh.copy(s).invert(),rc.copy(e.ray).applyMatrix4(Bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let _=u,w=d;_<w;_++){let p=c.getX(_);Fo.fromBufferAttribute(f,p),zh(Fo,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=u,w=d;_<w;_++)Fo.fromBufferAttribute(f,_),zh(Fo,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zh(i,e,t,n,s,r,o){let a=rc.distanceSqToPoint(i);if(a<t){let l=new k;rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends yn{constructor(e=[],t=ls,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends yn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends yn{constructor(e,t,n=Wn,s,r,o,a=Gt,l=Gt,c,h=mi,f=1){if(h!==mi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Er=class extends _i{constructor(e,t=Wn,n=ls,s,r,o=Gt,a=Gt,l,c=mi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tr=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ge=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(f,2));function _(w,p,m,T,R,E,N,I,v,A,V){let B=E/v,q=N/A,K=E/2,re=N/2,z=I/2,j=v+1,de=A+1,ie=0,Me=0,C=new k;for(let $=0;$<de;$++){let se=$*q-re;for(let P=0;P<j;P++){let Ne=P*B-K;C[w]=Ne*T,C[p]=se*R,C[m]=z,c.push(C.x,C.y,C.z),C[w]=0,C[p]=0,C[m]=I>0?1:-1,h.push(C.x,C.y,C.z),f.push(P/v),f.push(1-$/A),ie+=1}}for(let $=0;$<A;$++)for(let se=0;se<v;se++){let P=u+se+j*$,Ne=u+se+j*($+1),ae=u+(se+1)+j*($+1),we=u+(se+1)+j*$;l.push(P,Ne,we),l.push(Ne,ae,we),Me+=6}a.addGroup(d,Me,V),d+=Me,u+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ds=class i extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new k,h=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],_=0,w=[],p=n/2,m=0;T(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function T(){let E=new k,N=new k,I=0,v=(t-e)/n;for(let A=0;A<=r;A++){let V=[],B=A/r,q=B*(t-e)+e;for(let K=0;K<=s;K++){let re=K/s,z=re*l+a,j=Math.sin(z),de=Math.cos(z);N.x=q*j,N.y=-B*n+p,N.z=q*de,f.push(N.x,N.y,N.z),E.set(j,v,de).normalize(),u.push(E.x,E.y,E.z),d.push(re,1-B),V.push(_++)}w.push(V)}for(let A=0;A<s;A++)for(let V=0;V<r;V++){let B=w[V][A],q=w[V+1][A],K=w[V+1][A+1],re=w[V][A+1];(e>0||V!==0)&&(h.push(B,q,re),I+=3),(t>0||V!==r-1)&&(h.push(q,K,re),I+=3)}c.addGroup(m,I,0),m+=I}function R(E){let N=_,I=new Ee,v=new k,A=0,V=E===!0?e:t,B=E===!0?1:-1;for(let K=1;K<=s;K++)f.push(0,p*B,0),u.push(0,B,0),d.push(.5,.5),_++;let q=_;for(let K=0;K<=s;K++){let z=K/s*l+a,j=Math.cos(z),de=Math.sin(z);v.x=V*de,v.y=p*B,v.z=V*j,f.push(v.x,v.y,v.z),u.push(0,B,0),I.x=j*.5+.5,I.y=de*.5*B+.5,d.push(I.x,I.y),_++}for(let K=0;K<s;K++){let re=N+K,z=q+K;E===!0?h.push(z,z+1,re):h.push(z+1,z,re),A+=3}c.addGroup(m,A,E===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Un=class i extends Lt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class i extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let R=new k,E=new k,N=new k;for(let I=0;I<t.length;I+=3)d(t[I+0],R),d(t[I+1],E),d(t[I+2],N),l(R,E,N,T)}function l(T,R,E,N){let I=N+1,v=[];for(let A=0;A<=I;A++){v[A]=[];let V=T.clone().lerp(E,A/I),B=R.clone().lerp(E,A/I),q=I-A;for(let K=0;K<=q;K++)K===0&&A===I?v[A][K]=V:v[A][K]=V.clone().lerp(B,K/q)}for(let A=0;A<I;A++)for(let V=0;V<2*(I-A)-1;V++){let B=Math.floor(V/2);V%2===0?(u(v[A][B+1]),u(v[A+1][B]),u(v[A][B])):(u(v[A][B+1]),u(v[A+1][B+1]),u(v[A+1][B]))}}function c(T){let R=new k;for(let E=0;E<r.length;E+=3)R.x=r[E+0],R.y=r[E+1],R.z=r[E+2],R.normalize().multiplyScalar(T),r[E+0]=R.x,r[E+1]=R.y,r[E+2]=R.z}function h(){let T=new k;for(let R=0;R<r.length;R+=3){T.x=r[R+0],T.y=r[R+1],T.z=r[R+2];let E=p(T)/2/Math.PI+.5,N=m(T)/Math.PI+.5;o.push(E,1-N)}_(),f()}function f(){for(let T=0;T<o.length;T+=6){let R=o[T+0],E=o[T+2],N=o[T+4],I=Math.max(R,E,N),v=Math.min(R,E,N);I>.9&&v<.1&&(R<.2&&(o[T+0]+=1),E<.2&&(o[T+2]+=1),N<.2&&(o[T+4]+=1))}}function u(T){r.push(T.x,T.y,T.z)}function d(T,R){let E=T*3;R.x=e[E+0],R.y=e[E+1],R.z=e[E+2]}function _(){let T=new k,R=new k,E=new k,N=new k,I=new Ee,v=new Ee,A=new Ee;for(let V=0,B=0;V<r.length;V+=9,B+=6){T.set(r[V+0],r[V+1],r[V+2]),R.set(r[V+3],r[V+4],r[V+5]),E.set(r[V+6],r[V+7],r[V+8]),I.set(o[B+0],o[B+1]),v.set(o[B+2],o[B+3]),A.set(o[B+4],o[B+5]),N.copy(T).add(R).add(E).divideScalar(3);let q=p(N);w(I,B+0,T,q),w(v,B+2,R,q),w(A,B+4,E,q)}}function w(T,R,E,N){N<0&&T.x===1&&(o[R]=T.x-1),E.x===0&&E.z===0&&(o[R]=N/2/Math.PI+.5)}function p(T){return Math.atan2(T.z,-T.x)}function m(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ns=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new Ct;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Us=class extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sa=class extends Us{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var kh=new k,Hh=new k,Kl=new Bc,Ql=new Bc,jl=new Bc,ra=class extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hh.subVectors(s[0],s[1]).add(s[0]),c=Hh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),d),w=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);w<1e-4&&(w=1),_<1e-4&&(_=w),p<1e-4&&(p=w),Kl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,w,p),Ql.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,w,p),jl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,w,p)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ql.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),jl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Kl.calc(l),Ql.calc(l),jl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Lf(i,e){let t=1-i;return t*t*e}function Df(i,e){return 2*(1-i)*i*e}function Nf(i,e){return i*i*e}function cr(i,e,t,n){return Lf(i,e)+Df(i,t)+Nf(i,n)}function Uf(i,e){let t=1-i;return t*t*t*e}function Ff(i,e){let t=1-i;return 3*t*t*i*e}function Of(i,e){return 3*(1-i)*i*i*e}function Bf(i,e){return i*i*i*e}function hr(i,e,t,n,s){return Uf(i,e)+Ff(i,t)+Of(i,n)+Bf(i,s)}var Ar=class extends Cn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(e,s.x,r.x,o.x,a.x),hr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Cn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(e,s.x,r.x,o.x,a.x),hr(e,s.y,r.y,o.y,a.y),hr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rr=class extends Cn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Cn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends Cn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(cr(e,s.x,r.x,o.x),cr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Cn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(cr(e,s.x,r.x,o.x),cr(e,s.y,r.y,o.y),cr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Gh(a,l.x,c.x,h.x,f.x),Gh(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:sa,CatmullRomCurve3:ra,CubicBezierCurve:Ar,CubicBezierCurve3:oa,EllipseCurve:Us,LineCurve:Rr,LineCurve3:aa,QuadraticBezierCurve:Cr,QuadraticBezierCurve3:la,SplineCurve:Pr}),ca=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ni=class extends ca{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rr(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Cr(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ar(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Us(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ui=class extends Ni{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ni().fromJSON(s))}return this}};function zf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wf(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=i[u],_=i[u+1];d<a&&(a=d),_<l&&(l=_),d>h&&(h=d),_>f&&(f=_)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ir(r,o,t,a,l,c,0),o}function Bu(i,e,t,n,s){let r;if(s===tp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vh(o/n|0,i[o],i[o+1],r);return r&&Fs(r,r.next)&&(Dr(r),r=r.next),r}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fs(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ir(i,e,t,n,s,r,o){if(!i)return;!o&&r&&$f(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hf(i,n,s,r):kf(i)){e.push(l.i,i.i,c.i),Dr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Gf(ts(i),e),Ir(i,e,t,n,s,r,2)):o===2&&Vf(i,e,t,n,s,r):Ir(ts(i),e,t,n,s,r,1);break}}}function kf(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=d&&rr(s,a,r,l,o,c,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Hf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),_=Math.min(h,f,u),w=Math.max(a,l,c),p=Math.max(h,f,u),m=ac(d,_,e,t,n),T=ac(w,p,e,t,n),R=i.prevZ,E=i.nextZ;for(;R&&R.z>=m&&E&&E.z<=T;){if(R.x>=d&&R.x<=w&&R.y>=_&&R.y<=p&&R!==s&&R!==o&&rr(a,h,l,f,c,u,R.x,R.y)&&Ut(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=d&&E.x<=w&&E.y>=_&&E.y<=p&&E!==s&&E!==o&&rr(a,h,l,f,c,u,E.x,E.y)&&Ut(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=m;){if(R.x>=d&&R.x<=w&&R.y>=_&&R.y<=p&&R!==s&&R!==o&&rr(a,h,l,f,c,u,R.x,R.y)&&Ut(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=T;){if(E.x>=d&&E.x<=w&&E.y>=_&&E.y<=p&&E!==s&&E!==o&&rr(a,h,l,f,c,u,E.x,E.y)&&Ut(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Gf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Fs(n,s)&&ku(n,t,t.next,s)&&Lr(n,s)&&Lr(s,n)&&(e.push(n.i,t.i,s.i),Dr(t),Dr(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function Vf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qf(o,a)){let l=Hu(o,a);o=ts(o,o.next),l=ts(l,l.next),Ir(o,e,t,n,s,r,0),Ir(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Bu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Kf(c))}s.sort(Xf);for(let r=0;r<s.length;r++)t=qf(s[r],t);return t}function Xf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qf(i,e){let t=Yf(i,e);if(!t)return e;let n=Hu(t,i);return ts(n,n.next),ts(t,t.next)}function Yf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Fs(i,t))return t;do{if(Fs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&zu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Lr(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Zf(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Zf(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function $f(i,e,t,n){let s=i;do s.z===0&&(s.z=ac(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jf(s)}function Jf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ac(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Kf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function rr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&zu(i,e,t,n,s,r,o,a)}function Qf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jf(i,e)&&(Lr(i,e)&&Lr(e,i)&&ep(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Fs(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fs(i,e){return i.x===e.x&&i.y===e.y}function ku(i,e,t,n){let s=Bo(Ut(i,e,t)),r=Bo(Ut(i,e,n)),o=Bo(Ut(t,n,i)),a=Bo(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&Oo(i,t,e)||r===0&&Oo(i,n,e)||o===0&&Oo(t,i,n)||a===0&&Oo(t,e,n))}function Oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bo(i){return i>0?1:i<0?-1:0}function jf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ku(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function ep(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Hu(i,e){let t=lc(i.i,i.x,i.y),n=lc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vh(i,e,t,n){let s=lc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cc=class{static triangulate(e,t,n=2){return zf(e,t,n)}},ei=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wh(e),Xh(n,e);let o=e.length;t.forEach(Wh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Xh(n,t[l]);let a=cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Nr=class i extends Ft{constructor(e=new Ui([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:np,R,E=!1,N,I,v,A;if(m){R=m.getSpacedPoints(h),E=!0,u=!1;let _e=m.isCatmullRomCurve3?m.closed:!1;N=m.computeFrenetFrames(h,_e),I=new k,v=new k,A=new k}u||(p=0,d=0,_=0,w=0);let V=a.extractPoints(c),B=V.shape,q=V.holes;if(!ei.isClockWise(B)){B=B.reverse();for(let _e=0,Ie=q.length;_e<Ie;_e++){let Ce=q[_e];ei.isClockWise(Ce)&&(q[_e]=Ce.reverse())}}function re(_e){let Ce=10000000000000001e-36,ze=_e[0];for(let Re=1;Re<=_e.length;Re++){let it=Re%_e.length,Ye=_e[it],et=Ye.x-ze.x,ht=Ye.y-ze.y,g=et*et+ht*ht,x=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(ze.x),Math.abs(ze.y)),L=Ce*x*x;if(g<=L){_e.splice(it,1),Re--;continue}ze=Ye}}re(B),q.forEach(re);let z=q.length,j=B;for(let _e=0;_e<z;_e++){let Ie=q[_e];B=B.concat(Ie)}function de(_e,Ie,Ce){return Ie||st("ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Ie,Ce)}let ie=B.length;function Me(_e,Ie,Ce){let ze,Re,it,Ye=_e.x-Ie.x,et=_e.y-Ie.y,ht=Ce.x-_e.x,g=Ce.y-_e.y,x=Ye*Ye+et*et,L=Ye*g-et*ht;if(Math.abs(L)>Number.EPSILON){let U=Math.sqrt(x),W=Math.sqrt(ht*ht+g*g),D=Ie.x-et/U,ce=Ie.y+Ye/U,Z=Ce.x-g/W,G=Ce.y+ht/W,M=((Z-D)*g-(G-ce)*ht)/(Ye*g-et*ht);ze=D+Ye*M-_e.x,Re=ce+et*M-_e.y;let y=ze*ze+Re*Re;if(y<=2)return new Ee(ze,Re);it=Math.sqrt(y/2)}else{let U=!1;Ye>Number.EPSILON?ht>Number.EPSILON&&(U=!0):Ye<-Number.EPSILON?ht<-Number.EPSILON&&(U=!0):Math.sign(et)===Math.sign(g)&&(U=!0),U?(ze=-et,Re=Ye,it=Math.sqrt(x)):(ze=Ye,Re=et,it=Math.sqrt(x/2))}return new Ee(ze/it,Re/it)}let C=[];for(let _e=0,Ie=j.length,Ce=Ie-1,ze=_e+1;_e<Ie;_e++,Ce++,ze++)Ce===Ie&&(Ce=0),ze===Ie&&(ze=0),C[_e]=Me(j[_e],j[Ce],j[ze]);let $=[],se,P=C.concat();for(let _e=0,Ie=z;_e<Ie;_e++){let Ce=q[_e];se=[];for(let ze=0,Re=Ce.length,it=Re-1,Ye=ze+1;ze<Re;ze++,it++,Ye++)it===Re&&(it=0),Ye===Re&&(Ye=0),se[ze]=Me(Ce[ze],Ce[it],Ce[Ye]);$.push(se),P=P.concat(se)}let Ne;if(p===0)Ne=ei.triangulateShape(j,q);else{let _e=[],Ie=[];for(let Ce=0;Ce<p;Ce++){let ze=Ce/p,Re=d*Math.cos(ze*Math.PI/2),it=_*Math.sin(ze*Math.PI/2)+w;for(let Ye=0,et=j.length;Ye<et;Ye++){let ht=de(j[Ye],C[Ye],it);Oe(ht.x,ht.y,-Re),ze===0&&_e.push(ht)}for(let Ye=0,et=z;Ye<et;Ye++){let ht=q[Ye];se=$[Ye];let g=[];for(let x=0,L=ht.length;x<L;x++){let U=de(ht[x],se[x],it);Oe(U.x,U.y,-Re),ze===0&&g.push(U)}ze===0&&Ie.push(g)}}Ne=ei.triangulateShape(_e,Ie)}let ae=Ne.length,we=_+w;for(let _e=0;_e<ie;_e++){let Ie=u?de(B[_e],P[_e],we):B[_e];E?(v.copy(N.normals[0]).multiplyScalar(Ie.x),I.copy(N.binormals[0]).multiplyScalar(Ie.y),A.copy(R[0]).add(v).add(I),Oe(A.x,A.y,A.z)):Oe(Ie.x,Ie.y,0)}for(let _e=1;_e<=h;_e++)for(let Ie=0;Ie<ie;Ie++){let Ce=u?de(B[Ie],P[Ie],we):B[Ie];E?(v.copy(N.normals[_e]).multiplyScalar(Ce.x),I.copy(N.binormals[_e]).multiplyScalar(Ce.y),A.copy(R[_e]).add(v).add(I),Oe(A.x,A.y,A.z)):Oe(Ce.x,Ce.y,f/h*_e)}for(let _e=p-1;_e>=0;_e--){let Ie=_e/p,Ce=d*Math.cos(Ie*Math.PI/2),ze=_*Math.sin(Ie*Math.PI/2)+w;for(let Re=0,it=j.length;Re<it;Re++){let Ye=de(j[Re],C[Re],ze);Oe(Ye.x,Ye.y,f+Ce)}for(let Re=0,it=q.length;Re<it;Re++){let Ye=q[Re];se=$[Re];for(let et=0,ht=Ye.length;et<ht;et++){let g=de(Ye[et],se[et],ze);E?Oe(g.x,g.y+R[h-1].y,R[h-1].x+Ce):Oe(g.x,g.y,f+Ce)}}}Be(),Ve();function Be(){let _e=s.length/3;if(u){let Ie=0,Ce=ie*Ie;for(let ze=0;ze<ae;ze++){let Re=Ne[ze];ft(Re[2]+Ce,Re[1]+Ce,Re[0]+Ce)}Ie=h+p*2,Ce=ie*Ie;for(let ze=0;ze<ae;ze++){let Re=Ne[ze];ft(Re[0]+Ce,Re[1]+Ce,Re[2]+Ce)}}else{for(let Ie=0;Ie<ae;Ie++){let Ce=Ne[Ie];ft(Ce[2],Ce[1],Ce[0])}for(let Ie=0;Ie<ae;Ie++){let Ce=Ne[Ie];ft(Ce[0]+ie*h,Ce[1]+ie*h,Ce[2]+ie*h)}}n.addGroup(_e,s.length/3-_e,0)}function Ve(){let _e=s.length/3,Ie=0;Se(j,Ie),Ie+=j.length;for(let Ce=0,ze=q.length;Ce<ze;Ce++){let Re=q[Ce];Se(Re,Ie),Ie+=Re.length}n.addGroup(_e,s.length/3-_e,1)}function Se(_e,Ie){let Ce=_e.length;for(;--Ce>=0;){let ze=Ce,Re=Ce-1;Re<0&&(Re=_e.length-1);for(let it=0,Ye=h+p*2;it<Ye;it++){let et=ie*it,ht=ie*(it+1),g=Ie+ze+et,x=Ie+Re+et,L=Ie+Re+ht,U=Ie+ze+ht;me(g,x,L,U)}}}function Oe(_e,Ie,Ce){l.push(_e),l.push(Ie),l.push(Ce)}function ft(_e,Ie,Ce){Ke(_e),Ke(Ie),Ke(Ce);let ze=s.length/3,Re=T.generateTopUV(n,s,ze-3,ze-2,ze-1);nt(Re[0]),nt(Re[1]),nt(Re[2])}function me(_e,Ie,Ce,ze){Ke(_e),Ke(Ie),Ke(ze),Ke(Ie),Ke(Ce),Ke(ze);let Re=s.length/3,it=T.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);nt(it[0]),nt(it[1]),nt(it[3]),nt(it[1]),nt(it[2]),nt(it[3])}function Ke(_e){s.push(l[_e*3+0]),s.push(l[_e*3+1]),s.push(l[_e*3+2])}function nt(_e){r.push(_e.x),r.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ip(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oc[s.type]().fromJSON(s)),new i(n,e.options)}},np={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],_=e[s*3+2],w=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-f),new Ee(u,1-_),new Ee(w,1-m)]:[new Ee(a,1-l),new Ee(h,1-f),new Ee(d,1-_),new Ee(p,1-m)]}};function ip(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dn=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bt=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],_=[],w=[],p=[];for(let m=0;m<h;m++){let T=m*u-o;for(let R=0;R<c;R++){let E=R*f-r;_.push(E,-T,0),w.push(0,0,1),p.push(R/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<a;T++){let R=T+c*m,E=T+c*(m+1),N=T+1+c*(m+1),I=T+1+c*m;d.push(R,E,I),d.push(E,N,I)}this.setIndex(d),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(w,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ur=class i extends Ft{constructor(e=new Ui([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(r,3)),this.setAttribute("uv",new _t(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,_=u.holes;ei.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=_.length;p<m;p++){let T=_[p];ei.isClockWise(T)===!0&&(_[p]=T.reverse())}let w=ei.triangulateShape(d,_);for(let p=0,m=_.length;p<m;p++){let T=_[p];d=d.concat(T)}for(let p=0,m=d.length;p<m;p++){let T=d[p];s.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let p=0,m=w.length;p<m;p++){let T=w[p],R=T[0]+f,E=T[1]+f,N=T[2]+f;n.push(R,E,N),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return sp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function sp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Fr=class i extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new k,d=new k,_=new k;for(let w=0;w<=n;w++){let p=o+w/n*a;for(let m=0;m<=s;m++){let T=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(T),d.y=(e+t*Math.cos(p))*Math.sin(T),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(T),u.y=e*Math.sin(T),_.subVectors(d,u).normalize(),h.push(_.x,_.y,_.z),f.push(m/s),f.push(w/n)}}for(let w=1;w<=n;w++)for(let p=1;p<=s;p++){let m=(s+1)*w+p-1,T=(s+1)*(w-1)+p-1,R=(s+1)*(w-1)+p,E=(s+1)*w+p;l.push(m,T,E),l.push(T,R,E)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qh(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function qh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Si={clone:us,merge:fn},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Os=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ha=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ua=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:r=e,a=2*t-n;break;case sc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:o=e,l=2*n-t;break;case sc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),w=_*_,p=w*_,m=-u*p+2*u*w-u*_,T=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*_+1,R=(-1-d)*p+(1.5+d)*w+.5*_,E=d*p-d*w;for(let N=0;N!==a;++N)r[N]=m*o[h+N]+T*o[c+N]+R*o[l+N]+E*o[f+N];return r}},fa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},pa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ma=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-t)/(s-t),w=1-_;for(let p=0;p!==a;++p)r[p]=o[c+p]*w+o[l+p]*_;return r}let u=a*2,d=e-1;for(let _=0;_!==a;++_){let w=o[c+_],p=o[l+_],m=d*u+_*2,T=f[m],R=f[m+1],E=e*u+_*2,N=h[E],I=h[E+1],v=cp(n,t,T,N,s);r[_]=Gu(v,w,R,I,p)}return r}};function Gu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=lp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),zo(e.settings)&&(n.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ma(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;zo(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;zo(this.settings)&&(Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Kd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let _=0;_!==n;++_){let w=t[f+_];if(w!==t[u+_]||w!==t[d+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Qo;var Oi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ur;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="color";var xa=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="number";var _a=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},Or=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ur;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="vector";var va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],_=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new va,Ma=class{constructor(e){this.manager=e!==void 0?e:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Br=class extends ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ec=new Ct,$h=new k,Jh=new k,Bs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$h.setFromMatrixPosition(e.matrixWorld),t.position.copy($h),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Cs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new k,Ho=new ni,Qn=new k,zr=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Ho,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ko,Ho,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new k,Kh=new Ee,Qh=new Ee,sn=class extends zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,Qh),t.subVectors(Qh,Kh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hc=class extends Bs{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},is=class extends ns{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uc=class extends Bs{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},ss=class extends ns{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dc=class extends Bs{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Es=-90,Ts=1,zs=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Es,Ts,e,t);s.layers=this.layers,this.add(s);let r=new sn(Es,Ts,e,t);r.layers=this.layers,this.add(r);let o=new sn(Es,Ts,e,t);o.layers=this.layers,this.add(o);let a=new sn(Es,Ts,e,t);a.layers=this.layers,this.add(a);let l=new sn(Es,Ts,e,t);l.layers=this.layers,this.add(l);let c=new sn(Es,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Sa=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Hr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hp(){this._document.hidden===!1&&this.reset()}var kc="\\[\\]\\.:\\/",up=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",dp="[^"+kc.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),pp=/(WCOD+)?/.source.replace("WCOD",dp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),xp=new RegExp("^"+fp+pp+mp+gp+"$"),_p=["material","materials","bones","map"],fc=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(up,"")}static parseTrackName(e){let t=xp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=fc;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var Yc=class Yc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Yc.prototype.isMatrix2=!0;var pc=Yc;function Gc(i,e,t,n){let s=yp(n);switch(t){case wc:return i*e;case Rc:return i*e/s.components*s.byteLength;case Ia:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case Ac:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case za:case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case to:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case al:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(i){switch(i){case En:case Sc:return{byteLength:1,components:1};case Vs:case bc:case on:return{byteLength:2,components:1};case Ca:case Pa:return{byteLength:2,components:4};case Wn:case Ra:case Xn:return{byteLength:4,components:1};case Ec:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ud(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,_)=>d.start-_.start);let u=0;for(let d=1;d<f.length;d++){let _=f[u],w=f[d];w.start<=_.start+_.count+1?_.count=Math.max(_.count,w.start+w.count-_.start):(++u,f[u]=w)}f.length=u+1;for(let d=0,_=f.length;d<_;d++){let w=f[d];i.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Fp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,fm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ym=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vm=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fm=`#ifdef USE_MORPHNORMALS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hm=`#ifndef FLAT_SHADED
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
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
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
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,o0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,C0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,G0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,V0=`#define PHONG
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
}`,W0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,$0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Q0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,j0=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Sp,alphahash_pars_fragment:bp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:wp,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Np,iridescence_fragment:Up,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:kp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Vp,color_vertex:Wp,common:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Zp,emissivemap_fragment:$p,emissivemap_pars_fragment:Jp,colorspace_fragment:Kp,colorspace_pars_fragment:Qp,envmap_fragment:jp,envmap_common_pars_fragment:em,envmap_pars_fragment:tm,envmap_pars_vertex:nm,envmap_physical_pars_fragment:fm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:ym,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:Sm,lightprobes_pars_fragment:bm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:km,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:$m,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:Qm,dithering_fragment:jm,dithering_pars_fragment:e0,roughnessmap_fragment:t0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:_0,uv_vertex:y0,worldpos_vertex:v0,background_vert:M0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:E0,cube_vert:T0,cube_frag:w0,depth_vert:A0,depth_frag:R0,distance_vert:C0,distance_frag:P0,equirect_vert:I0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:H0,meshnormal_frag:G0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:$0,points_frag:J0,shadow_vert:K0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:eg},ke={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},oi={basic:{uniforms:fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:fn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:fn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new je(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:fn([ke.points,ke.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:fn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:fn([ke.common,ke.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:fn([ke.sprite,ke.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:fn([ke.common,ke.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:fn([ke.lights,ke.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};oi.physical={uniforms:fn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var ul={r:0,b:0,g:0},tg=new Ct,dd=new ot;dd.set(-1,0,0,0,1,0,0,0,1);function ng(i,e,t,n,s,r){let o=new je(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(T){let R=T.isScene===!0?T.background:null;if(R&&R.isTexture){let E=T.backgroundBlurriness>0;R=e.get(R,E)}return R}function _(T){let R=!1,E=d(T);E===null?p(o,a):E&&E.isColor&&(p(E,1),R=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(T,R){let E=d(R);E&&E.isCubeTexture?(c===void 0&&(c=new fe(new Ge(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:us(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,I,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(R.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dd),c.material.toneMapped=pt.getTransfer(E.colorSpace)!==vt,(h!==E||f!==E.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new fe(new Bt(2,2),new Qt({name:"BackgroundMaterial",uniforms:us(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=pt.getTransfer(E.colorSpace)!==vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,R){T.getRGB(ul,zc(i)),t.buffers.color.setClear(ul.r,ul.g,ul.b,R,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,R=1){o.set(T),a=R,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,p(o,a)},render:_,addToRenderList:w,dispose:m}}function ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(q,K,re,z,j){let de=!1,ie=f(q,z,re,K);r!==ie&&(r=ie,c(r.object)),de=d(q,z,re,j),de&&_(q,z,re,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(de||o)&&(o=!1,E(q,K,re,z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(q){return i.bindVertexArray(q)}function h(q){return i.deleteVertexArray(q)}function f(q,K,re,z){let j=z.wireframe===!0,de=n[K.id];de===void 0&&(de={},n[K.id]=de);let ie=q.isInstancedMesh===!0?q.id:0,Me=de[ie];Me===void 0&&(Me={},de[ie]=Me);let C=Me[re.id];C===void 0&&(C={},Me[re.id]=C);let $=C[j];return $===void 0&&($=u(l()),C[j]=$),$}function u(q){let K=[],re=[],z=[];for(let j=0;j<t;j++)K[j]=0,re[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:re,attributeDivisors:z,object:q,attributes:{},index:null}}function d(q,K,re,z){let j=r.attributes,de=K.attributes,ie=0,Me=re.getAttributes();for(let C in Me)if(Me[C].location>=0){let se=j[C],P=de[C];if(P===void 0&&(C==="instanceMatrix"&&q.instanceMatrix&&(P=q.instanceMatrix),C==="instanceColor"&&q.instanceColor&&(P=q.instanceColor)),se===void 0||se.attribute!==P||P&&se.data!==P.data)return!0;ie++}return r.attributesNum!==ie||r.index!==z}function _(q,K,re,z){let j={},de=K.attributes,ie=0,Me=re.getAttributes();for(let C in Me)if(Me[C].location>=0){let se=de[C];se===void 0&&(C==="instanceMatrix"&&q.instanceMatrix&&(se=q.instanceMatrix),C==="instanceColor"&&q.instanceColor&&(se=q.instanceColor));let P={};P.attribute=se,se&&se.data&&(P.data=se.data),j[C]=P,ie++}r.attributes=j,r.attributesNum=ie,r.index=z}function w(){let q=r.newAttributes;for(let K=0,re=q.length;K<re;K++)q[K]=0}function p(q){m(q,0)}function m(q,K){let re=r.newAttributes,z=r.enabledAttributes,j=r.attributeDivisors;re[q]=1,z[q]===0&&(i.enableVertexAttribArray(q),z[q]=1),j[q]!==K&&(i.vertexAttribDivisor(q,K),j[q]=K)}function T(){let q=r.newAttributes,K=r.enabledAttributes;for(let re=0,z=K.length;re<z;re++)K[re]!==q[re]&&(i.disableVertexAttribArray(re),K[re]=0)}function R(q,K,re,z,j,de,ie){ie===!0?i.vertexAttribIPointer(q,K,re,j,de):i.vertexAttribPointer(q,K,re,z,j,de)}function E(q,K,re,z){w();let j=z.attributes,de=re.getAttributes(),ie=K.defaultAttributeValues;for(let Me in de){let C=de[Me];if(C.location>=0){let $=j[Me];if($===void 0&&(Me==="instanceMatrix"&&q.instanceMatrix&&($=q.instanceMatrix),Me==="instanceColor"&&q.instanceColor&&($=q.instanceColor)),$!==void 0){let se=$.normalized,P=$.itemSize,Ne=e.get($);if(Ne===void 0)continue;let ae=Ne.buffer,we=Ne.type,Be=Ne.bytesPerElement,Ve=we===i.INT||we===i.UNSIGNED_INT||$.gpuType===Ra;if($.isInterleavedBufferAttribute){let Se=$.data,Oe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ft=$.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let me=0;me<C.locationSize;me++)m(C.location+me,Se.meshPerAttribute);q.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let me=0;me<C.locationSize;me++)p(C.location+me);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let me=0;me<C.locationSize;me++)R(C.location+me,P/C.locationSize,we,se,Oe*Be,(ft+P/C.locationSize*me)*Be,Ve)}else{if($.isInstancedBufferAttribute){for(let Se=0;Se<C.locationSize;Se++)m(C.location+Se,$.meshPerAttribute);q.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Se=0;Se<C.locationSize;Se++)p(C.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Se=0;Se<C.locationSize;Se++)R(C.location+Se,P/C.locationSize,we,se,P*Be,P/C.locationSize*Se*Be,Ve)}}else if(ie!==void 0){let se=ie[Me];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(C.location,se);break;case 3:i.vertexAttrib3fv(C.location,se);break;case 4:i.vertexAttrib4fv(C.location,se);break;default:i.vertexAttrib1fv(C.location,se)}}}}T()}function N(){V();for(let q in n){let K=n[q];for(let re in K){let z=K[re];for(let j in z){let de=z[j];for(let ie in de)h(de[ie].object),delete de[ie];delete z[j]}}delete n[q]}}function I(q){if(n[q.id]===void 0)return;let K=n[q.id];for(let re in K){let z=K[re];for(let j in z){let de=z[j];for(let ie in de)h(de[ie].object),delete de[ie];delete z[j]}}delete n[q.id]}function v(q){for(let K in n){let re=n[K];for(let z in re){let j=re[z];if(j[q.id]===void 0)continue;let de=j[q.id];for(let ie in de)h(de[ie].object),delete de[ie];delete j[q.id]}}}function A(q){for(let K in n){let re=n[K],z=q.isInstancedMesh===!0?q.id:0,j=re[z];if(j!==void 0){for(let de in j){let ie=j[de];for(let Me in ie)h(ie[Me].object),delete ie[Me];delete j[de]}delete re[z],Object.keys(re).length===0&&delete n[K]}}}function V(){B(),o=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:B,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:w,enableAttribute:p,disableUnusedAttributes:T}}function sg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==qn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let A=v===on&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==En&&v!==Xn&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:w,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:E,maxSamples:N,samples:I}}function og(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Gn,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let _=f.clippingPlanes,w=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let T=r?0:n,R=T*4,E=m.clippingState||null;l.value=E,E=h(_,u,R,d);for(let N=0;N!==R;++N)E[N]=t[N];m.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,_){let w=f!==null?f.length:0,p=null;if(w!==0){if(p=l.value,_!==!0||p===null){let m=d+w*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,E=d;R!==w;++R,E+=4)o.copy(f[R]).applyMatrix4(T,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,p}}var ro=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:yi});r.uniforms.tEquirect.value=t;let o=new fe(s,r),a=t.minFilter;return t.minFilter===Vn&&(t.minFilter=_n),new zs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Wu=256,ag=3,lg=20,fd=256,pd=16,cg=3,hg=new k,ug=new je,fl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new fe(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=hg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(ug));let p=new zs(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=_,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wu,Uc(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===Gs?this._setSize(e.image.length===0?Wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xu(e,!1,!1),n=Math.log2(e)-ag;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ls||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=fg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-cg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(fd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Xu(i,e,t){return new ro(i,{minFilter:Vn,generateMipmaps:e,type:on,colorSpace:dr,depthBuffer:t})}function oo(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:vn,blending:yi,depthTest:!1,depthWrite:!1})}function dg(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fg(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pg(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qu(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yu(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ta||d===wa)if(e.has(u)){let _=e.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let w=new ro(_.height);return w.fromEquirectangularTexture(i,u),e.set(u,w),u.addEventListener("dispose",c),a(w.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,_=d===Ta||d===wa,w=d===ls||d===Gs;if(_||w){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new fl(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let T=u.image;return _&&T&&T.height>0||w&&T&&l(T)?(n===null&&(n=new fl(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Ta?u.mapping=ls:d===wa&&(u.mapping=Gs),u}function l(u){let d=0,_=6;for(let w=0;w<_;w++)u[w]!==void 0&&d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function gg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&or("WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let w=r.get(_);w&&(e.remove(w),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function h(_){let w=_.attributes;for(let p in w)e.update(w[p],i.ARRAY_BUFFER)}function f(_){let w=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let T=w!==null?w.array.length:p.array.length/3-1,R=p.count>=65535?vr:yr,E=new R(Math.ceil(T/3)*6,1),N=E.array;if(w!==null){let v=w.array;m=w.version;for(let A=0,V=0;A<T;A+=3){let B=v[A+0],q=v[A+1],K=v[A+2];N[V++]=B,N[V++]=q,N[V++]=q,N[V++]=K,N[V++]=K,N[V++]=B}}else{m=p.version;for(let v=0,A=0;v<T;v+=3){let V=v+0,B=v+1,q=v+2;N[A++]=V,N[A++]=B,N[A++]=B,N[A++]=q,N[A++]=q,N[A++]=V}}E.version=m;let I=r.get(_);I&&e.remove(I),r.set(_,E)}function u(_){let w=r.get(_);if(w){let p=_.index;p!==null&&w.version<p.version&&f(_)}else f(_);return r.get(_)}function d(){for(let _ in s){let w=s[_].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function _g(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let w=0;for(let p=0;p<d;p++)w+=u[p];t.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vg(i,e,t){let n=new WeakMap,s=new It;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let V=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],R=0;d===!0&&(R=1),_===!0&&(R=2),w===!0&&(R=3);let E=a.attributes.position.count*R,N=1;E>e.maxTextureSize&&(N=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let I=new Float32Array(E*N*4*f),v=new mr(I,E,N,f);v.type=Xn,v.needsUpdate=!0;let A=R*4;for(let B=0;B<f;B++){let q=p[B],K=m[B],re=T[B],z=E*N*4*B;for(let j=0;j<q.count;j++){let de=j*A;d===!0&&(s.fromBufferAttribute(q,j),I[z+de+0]=s.x,I[z+de+1]=s.y,I[z+de+2]=s.z,I[z+de+3]=0),_===!0&&(s.fromBufferAttribute(K,j),I[z+de+4]=s.x,I[z+de+5]=s.y,I[z+de+6]=s.z,I[z+de+7]=0),w===!0&&(s.fromBufferAttribute(re,j),I[z+de+8]=s.x,I[z+de+9]=s.y,I[z+de+10]=s.z,I[z+de+11]=re.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Ee(E,N)},n.set(a,u),a.addEventListener("dispose",V)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let w=0;w<c.length;w++)d+=c[w];let _=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Mg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Sg={[Wr]:"LINEAR_TONE_MAPPING",[Xr]:"REINHARD_TONE_MAPPING",[qr]:"CINEON_TONE_MAPPING",[as]:"ACES_FILMIC_TONE_MAPPING",[Zr]:"AGX_TONE_MAPPING",[$r]:"NEUTRAL_TONE_MAPPING",[Yr]:"CUSTOM_TONE_MAPPING"};function bg(i,e,t,n,s,r){let o=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ft;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new Os({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new fe(h,f),d=new rs(-1,1,1,-1,0,1),_=null,w=null,p=!1,m,T=null,R=[],E=!1;this.setSize=function(N,I){o.setSize(N,I),a!==null&&a.setSize(N,I),l!==null&&l.setSize(N,I);for(let v=0;v<R.length;v++){let A=R[v];A.setSize&&A.setSize(N,I)}},this.setEffects=function(N){R=N,E=R.length>0&&R[0].isRenderPass===!0;let I=o.width,v=o.height;R.length>0&&a===null&&(a=new Xt(I,v,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(I,v,{type:on,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&R.some(V=>V.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new _i(I,v),r===!0&&(c.format=vi,c.type=cs)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let V=0;V<R.length;V++){let B=R[V];B.setSize&&B.setSize(I,v),A&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(N,I){if(p||N.toneMapping===si&&R.length===0)return!1;if(T=I,I!==null){let v=I.width,A=I.height;(o.width!==v||o.height!==A)&&this.setSize(v,A)}return E===!1&&N.setRenderTarget(o),m=N.toneMapping,N.toneMapping=si,!0},this.hasRenderPass=function(){return E},this.end=function(N,I){N.toneMapping=m,p=!0;let v=o,A=a;for(let V=0;V<R.length;V++){let B=R[V];B.enabled!==!1&&(B.render(N,A,v,I),B.needsSwap!==!1&&(v=A,A=A===a?l:a))}if(_!==N.outputColorSpace||w!==N.toneMapping){_=N.outputColorSpace,w=N.toneMapping,f.defines={},pt.getTransfer(_)===vt&&(f.defines.SRGB_TRANSFER="");let V=Sg[w];V&&(f.defines[V]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,N.setRenderTarget(T),N.render(u,d),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var md=new yn,gd=new _i(1,1),xd=new Er(1),_d=new mr,yd=new ta,vd=new Sr,Zu=[],$u=[],Ju=new Float32Array(16),Ku=new Float32Array(9),Qu=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zu[s];if(r===void 0&&(r=new Float32Array(s),Zu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=$u[e];t===void 0&&(t=new Int32Array(e),$u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Qu.set(n),i.uniformMatrix2fv(this.addr,!1,Qu),Zt(t,n)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Ku.set(n),i.uniformMatrix3fv(this.addr,!1,Ku),Zt(t,n)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),Zt(t,n)}}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function gl(i){return i.version===0&&(i.compareFunction=Ic,i.needsUpdate=!0),i}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gl(gd):r=md,t.setTexture2D(e||r,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yd,s)}function Hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gl(xd):r=vd,t.setTextureCube(e||r,s)}function Gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_d,s)}function Vg(i){switch(i){case 5126:return Eg;case 35664:return Tg;case 35665:return wg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(i,e){i.uniform1fv(this.addr,e)}function Xg(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function qg(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Yg(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function Zg(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $g(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jg(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kg(i,e){i.uniform1iv(this.addr,e)}function Qg(i,e){i.uniform2iv(this.addr,e)}function jg(i,e){i.uniform3iv(this.addr,e)}function ex(i,e){i.uniform4iv(this.addr,e)}function tx(i,e){i.uniform1uiv(this.addr,e)}function nx(i,e){i.uniform2uiv(this.addr,e)}function ix(i,e){i.uniform3uiv(this.addr,e)}function sx(i,e){i.uniform4uiv(this.addr,e)}function rx(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=gl(gd):o=md;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ox(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yd,r[o])}function ax(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=gl(xd):o=vd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function lx(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_d,r[o])}function cx(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return $g;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return lx}}var Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vg(t.type)}},Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},Qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function ju(i,e){i.seq.push(e),i.map[e.id]=e}function hx(i,e,t){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),o=Zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ju(t,c===void 0?new Jc(a,i,e):new Kc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Qc(a),ju(t,f)),t=f}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);hx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ed(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ux=37297,dx=0;function fx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var td=new ot;function px(i){pt._getMatrix(td,pt.workingColorSpace,i);let e=`mat3( ${td.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case fr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fx(i.getShaderSource(e),a)}else return r}function mx(i,e){let t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[Wr]:"Linear",[Xr]:"Reinhard",[qr]:"Cineon",[as]:"ACESFilmic",[Zr]:"AgX",[$r]:"Neutral",[Yr]:"Custom"};function xx(i,e){let t=gx[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new k;function _x(){pt.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function so(i){return i!==""}function id(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(Sx,bx)}function bx(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jc(t)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(i){return i.replace(Ex,Tx)}function Tx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var wx={[Gr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Ax(i){return wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[Gs]:"ENVMAP_MODE_REFRACTION"};function Cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[vc]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function Ix(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Px[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ax(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(t),f=Ix(t),u=yx(t),d=vx(r),_=s.createProgram(),w,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(so).join(`
`),w.length>0&&(w+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(so).join(`
`),p.length>0&&(p+=`
`)):(w=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?dt.tonemapping_pars_fragment:"",t.toneMapping!==si?xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),_x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=jc(o),o=id(o,t),o=sd(o,t),a=jc(a),a=id(a,t),a=sd(a,t),o=rd(o),a=rd(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,p=["#define varying in",t.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=m+w+o,R=m+p+a,E=ed(s,s.VERTEX_SHADER,T),N=ed(s,s.FRAGMENT_SHADER,R);s.attachShader(_,E),s.attachShader(_,N),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(B){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(_)||"",K=s.getShaderInfoLog(E)||"",re=s.getShaderInfoLog(N)||"",z=q.trim(),j=K.trim(),de=re.trim(),ie=!0,Me=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,N);else{let C=nd(s,E,"vertex"),$=nd(s,N,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+z+`
`+C+`
`+$)}else z!==""?tt("WebGLProgram: Program Info Log:",z):(j===""||de==="")&&(Me=!1);Me&&(B.diagnostics={runnable:ie,programLog:z,vertexShader:{log:j,prefix:w},fragmentShader:{log:de,prefix:p}})}s.deleteShader(E),s.deleteShader(N),v=new Ws(s,_),A=Mx(s,_)}let v;this.getUniforms=function(){return v===void 0&&I(this),v};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(_,ux)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=N,this}var Dx=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}};function Nx(i){return i===zi||i===to||i===no}function Ux(i,e,t,n,s,r){let o=new gr,a=new eh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,A,V,B,q,K){let re=B.fog,z=q.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?B.environment:null,de=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ie=e.get(v.envMap||j,de),Me=u[v.type],C=n.precision;v.precision!==null&&(C=n.getMaxPrecision(v.precision),C!==v.precision&&tt("WebGLProgram.getParameters:",v.precision,"not supported, using",C,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=$!==void 0?$.length:0,P=0;z.morphAttributes.position!==void 0&&(P=1),z.morphAttributes.normal!==void 0&&(P=2),z.morphAttributes.color!==void 0&&(P=3);let Ne,ae,we,Be;if(Me){let S=oi[Me];Ne=S.vertexShader,ae=S.fragmentShader}else{Ne=v.vertexShader,ae=v.fragmentShader;let S=a.getVertexShaderStage(v),Y=a.getFragmentShaderStage(v);a.update(v,S,Y),we=S.id,Be=Y.id}let Ve=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Oe=q.isInstancedMesh===!0,ft=q.isBatchedMesh===!0,me=!!v.map,Ke=!!v.matcap,nt=!!ie,_e=nt&&ie.isPMREMTexture===!0,Ie=!!v.aoMap,Ce=!!v.lightMap,ze=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,it=!!v.displacementMap,Ye=!!v.emissiveMap,et=!!v.metalnessMap,ht=!!v.roughnessMap,g=v.anisotropy>0,x=v.clearcoat>0,L=v.diffuseRoughness>0,U=v.dispersion>0,W=v.retroreflectivity>0,D=v.iridescence>0,ce=v.sheen>0,Z=v.transmission>0,G=g&&!!v.anisotropyMap,M=x&&!!v.clearcoatMap,y=x&&!!v.clearcoatNormalMap,O=x&&!!v.clearcoatRoughnessMap,J=L&&!!v.diffuseRoughnessMap,H=D&&!!v.iridescenceMap,Q=D&&!!v.iridescenceThicknessMap,ge=ce&&!!v.sheenColorMap,te=ce&&!!v.sheenRoughnessMap,oe=!!v.specularMap,be=!!v.specularColorMap,F=!!v.specularIntensityMap,pe=Z&&!!v.transmissionMap,ue=Z&&!!v.thicknessMap,ye=!!v.gradientMap,Ae=!!v.alphaMap,Pe=v.alphaTest>0,$e=!!v.alphaHash,ct=!!v.extensions,Te=si;v.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(Te=i.toneMapping);let Qe=_e?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,lt={shaderID:Me,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:ae,defines:v.defines,customVertexShaderID:we,customFragmentShaderID:Be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:C,batching:ft,batchingColor:ft&&q._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&q.instanceColor!==null,instancingMorph:Oe&&q.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:me,matcap:Ke,envMap:nt,envMapMode:nt&&ie.mapping,envMapPMREM:_e,envMapMaxLod:_e?Qe.length-1:null,envMapSize:_e?Qe[0].width:null,aoMap:Ie,lightMap:Ce,bumpMap:ze,normalMap:Re,displacementMap:it,emissiveMap:Ye,normalMapObjectSpace:Re&&v.normalMapType===bu,normalMapTangentSpace:Re&&v.normalMapType===hl,packedNormalMap:Re&&v.normalMapType===hl&&Nx(v.normalMap.format),metalnessMap:et,roughnessMap:ht,anisotropy:g,anisotropyMap:G,clearcoat:x,clearcoatMap:M,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:L,diffuseRoughnessMap:J,dispersion:U,retroreflection:W,iridescence:D,iridescenceMap:H,iridescenceThicknessMap:Q,sheen:ce,sheenColorMap:ge,sheenRoughnessMap:te,specularMap:oe,specularColorMap:be,specularIntensityMap:F,transmission:Z,transmissionMap:pe,thicknessMap:ue,gradientMap:ye,opaque:v.transparent===!1&&v.blending===Hs&&v.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Pe,alphaHash:$e,combine:v.combine,mapUv:me&&d(v.map.channel),aoMapUv:Ie&&d(v.aoMap.channel),lightMapUv:Ce&&d(v.lightMap.channel),bumpMapUv:ze&&d(v.bumpMap.channel),normalMapUv:Re&&d(v.normalMap.channel),displacementMapUv:it&&d(v.displacementMap.channel),emissiveMapUv:Ye&&d(v.emissiveMap.channel),metalnessMapUv:et&&d(v.metalnessMap.channel),roughnessMapUv:ht&&d(v.roughnessMap.channel),anisotropyMapUv:G&&d(v.anisotropyMap.channel),clearcoatMapUv:M&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:H&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(v.sheenRoughnessMap.channel),specularMapUv:oe&&d(v.specularMap.channel),specularColorMapUv:be&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:pe&&d(v.transmissionMap.channel),thicknessMapUv:ue&&d(v.thicknessMap.channel),alphaMapUv:Ae&&d(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Re||g),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!z.attributes.uv&&(me||Ae),fog:!!re,useFog:v.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:P,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:K.filter(S=>S.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:me&&v.map.isVideoTexture===!0&&pt.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:Ye&&v.emissiveMap.isVideoTexture===!0&&pt.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bn,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ct&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&v.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function w(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let V in v.defines)A.push(V),A.push(v.defines[V]);return v.isRawShaderMaterial===!1&&(p(A,v),m(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function p(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function m(v,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function T(v){let A=u[v.type],V;if(A){let B=oi[A];V=Si.clone(B.uniforms)}else V=v.uniforms;return V}function R(v,A){let V=h.get(A);return V!==void 0?++V.usedTimes:(V=new Lx(i,A,v,s),c.push(V),h.set(A,V)),V}function E(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function N(v){a.remove(v)}function I(){a.dispose()}return{getParameters:_,getProgramCacheKey:w,getUniforms:T,acquireProgram:R,releaseProgram:E,releaseShaderCache:N,programs:c,dispose:I}}function Fx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ox(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ld(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,_,w,p,m){let T=i[e];return T===void 0?(T={id:u.id,object:u,geometry:d,material:_,materialVariant:o(u),groupOrder:w,renderOrder:u.renderOrder,z:p,group:m},i[e]=T):(T.id=u.id,T.object=u,T.geometry=d,T.material=_,T.materialVariant=o(u),T.groupOrder=w,T.renderOrder=u.renderOrder,T.z=p,T.group=m),e++,T}function l(u,d,_,w,p,m,T){T.reversedDepth===!0&&(p=-p);let R=a(u,d,_,w,p,m);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):t.push(R)}function c(u,d,_,w,p,m){let T=a(u,d,_,w,p,m);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):t.unshift(T)}function h(u,d){t.length>1&&t.sort(u||Ox),n.length>1&&n.sort(d||ad),s.length>1&&s.sort(d||ad)}function f(){for(let u=e,d=i.length;u<d;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Bx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ld,i.set(n,[o])):s>=r.length?(o=new ld,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new je};break;case"SpotLight":t={position:new k,direction:new k,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i){let e=new zx,t=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Ct,o=new Ct;function a(c){let h=0,f=0,u=0;for(let K=0;K<9;K++)n.probe[K].set(0,0,0);let d=0,_=0,w=0,p=0,m=0,T=0,R=0,E=0,N=0,I=0,v=0,A=0,V=0,B=0;c.sort(Gx);for(let K=0,re=c.length;K<re;K++){let z=c[K],j=z.color,de=z.intensity,ie=z.distance,Me=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===zi?Me=z.shadow.map.texture:Me=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=j.r*de,f+=j.g*de,u+=j.b*de;else if(z.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(z.sh.coefficients[C],de);B++}else if(z.isSunLight){let C=e.get(z);if(C.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,se=t.get(z);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=se,n.sunShadowMap[_]=Me;let P=$.getViewportCount();for(let Ne=0;Ne<P;Ne++)n.sunShadowMatrix[w+Ne]=$.getMatrix(Ne),n.sunShadowCascade[w+Ne]=$._cascadeData[Ne];w+=P,_++}n.sun[d]=C,d++}else if(z.isDirectionalLight){let C=e.get(z);if(C.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,se=t.get(z);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,n.directionalShadow[p]=se,n.directionalShadowMap[p]=Me,n.directionalShadowMatrix[p]=z.shadow.matrix,N++}n.directional[p]=C,p++}else if(z.isSpotLight){let C=e.get(z);C.position.setFromMatrixPosition(z.matrixWorld),C.color.copy(j).multiplyScalar(de),C.distance=ie,C.coneCos=Math.cos(z.angle),C.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),C.decay=z.decay,n.spot[T]=C;let $=z.shadow;if(z.map&&(n.spotLightMap[A]=z.map,A++,$.updateMatrices(z),z.castShadow&&V++),n.spotLightMatrix[T]=$.matrix,z.castShadow){let se=t.get(z);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,n.spotShadow[T]=se,n.spotShadowMap[T]=Me,v++}T++}else if(z.isRectAreaLight){let C=e.get(z);C.color.copy(j).multiplyScalar(de),C.halfWidth.set(z.width*.5,0,0),C.halfHeight.set(0,z.height*.5,0),n.rectArea[R]=C,R++}else if(z.isPointLight){let C=e.get(z);if(C.color.copy(z.color).multiplyScalar(z.intensity),C.distance=z.distance,C.decay=z.decay,z.castShadow){let $=z.shadow,se=t.get(z);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,se.shadowCameraNear=$.camera.near,se.shadowCameraFar=$.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=Me,n.pointShadowMatrix[m]=z.shadow.matrix,I++}n.point[m]=C,m++}else if(z.isHemisphereLight){let C=e.get(z);C.skyColor.copy(z.color).multiplyScalar(de),C.groundColor.copy(z.groundColor).multiplyScalar(de),n.hemi[E]=C,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let q=n.hash;(q.sunLength!==d||q.directionalLength!==p||q.pointLength!==m||q.spotLength!==T||q.rectAreaLength!==R||q.hemiLength!==E||q.numSunShadows!==_||q.numDirectionalShadows!==N||q.numPointShadows!==I||q.numSpotShadows!==v||q.numSpotMaps!==A||q.numLightProbes!==B)&&(n.sun.length=d,n.directional.length=p,n.spot.length=T,n.rectArea.length=R,n.point.length=m,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-V,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=B,q.sunLength=d,q.directionalLength=p,q.pointLength=m,q.spotLength=T,q.rectAreaLength=R,q.hemiLength=E,q.numSunShadows=_,q.numDirectionalShadows=N,q.numPointShadows=I,q.numSpotShadows=v,q.numSpotMaps=A,q.numLightProbes=B,n.version=Hx++)}function l(c,h){let f=0,u=0,d=0,_=0,w=0,p=0,m=h.matrixWorldInverse;for(let T=0,R=c.length;T<R;T++){let E=c[T];if(E.isSunLight){let N=n.sun[f];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(m),f++}else if(E.isDirectionalLight){let N=n.directional[u];N.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),u++}else if(E.isSpotLight){let N=n.spot[_];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),_++}else if(E.isRectAreaLight){let N=n.rectArea[w];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),w++}else if(E.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let N=n.hemi[p];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function cd(i){let e=new Vx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Wx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cd(i),e.set(s,[a])):r>=o.length?(a=new cd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Zx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],hd=new Ct,io=new k,$c=new k;function $x(i,e,t){let n=new Li,s=new Ee,r=new Ee,o=new It,a=new ha,l=new ua,c={},h=t.maxTextureSize,f={[ii]:vn,[vn]:ii,[bn]:bn},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new Ft;_.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new fe(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let m=this.type;this.render=function(I,v,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;this.type===Ea&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let V=i.getRenderTarget(),B=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),K=i.state;K.setBlending(yi),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let re=m!==this.type;re&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(j=>j.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,j=I.length;z<j;z++){let de=I[z],ie=de.shadow;if(ie===void 0){tt("WebGLShadowMap:",de,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let Me=ie.getFrameExtents();s.multiply(Me),r.copy(ie.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Me.x),s.x=r.x*Me.x,ie.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Me.y),s.y=r.y*Me.y,ie.mapSize.y=r.y));let C=i.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=C,ie.map===null||re===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===ks){if(de.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new Xt(s.x,s.y,{format:zi,type:on,minFilter:_n,magFilter:_n,generateMipmaps:!1}),ie.map.texture.name=de.name+".shadowMap",ie.map.depthTexture=new _i(s.x,s.y,Xn),ie.map.depthTexture.name=de.name+".shadowMapDepth",ie.map.depthTexture.format=mi,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=Gt,ie.map.depthTexture.magFilter=Gt}else de.isPointLight?(ie.map=new ro(s.x),ie.map.depthTexture=new Er(s.x,Wn)):(ie.map=new Xt(s.x,s.y),ie.map.depthTexture=new _i(s.x,s.y,Wn)),ie.map.depthTexture.name=de.name+".shadowMap",ie.map.depthTexture.format=mi,this.type===Gr?(ie.map.depthTexture.compareFunction=C?Pc:Cc,ie.map.depthTexture.minFilter=_n,ie.map.depthTexture.magFilter=_n):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=Gt,ie.map.depthTexture.magFilter=Gt);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==s.x||ie.map.height!==s.y)&&ie.map.setSize(s.x,s.y);let $=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();de.isPointLight!==!0&&ie.updateMatrices(de,A);let se=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:A.layers;for(let P=0;P<$;P++){let Ne=ie.getCamera(P);if(de.isPointLight){let ae=ie.camera,we=ie.matrix,Be=de.distance||ae.far;Be!==ae.far&&(ae.far=Be,ae.updateProjectionMatrix()),io.setFromMatrixPosition(de.matrixWorld),ae.position.copy(io),$c.copy(ae.position),$c.add(Yx[P]),ae.up.copy(Zx[P]),ae.lookAt($c),ae.updateMatrixWorld(),we.makeTranslation(-io.x,-io.y,-io.z),hd.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(hd,ae.coordinateSystem,ae.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)i.setRenderTarget(ie.map,P),i.clear();else{P===0&&(i.setRenderTarget(ie.map),i.clear());let ae=ie.getViewport(P);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),K.viewport(o)}n=ie.getFrustum(P),E(v,A,Ne,de,se,this.type)}ie.isPointLightShadow!==!0&&this.type===ks&&T(ie,A),ie.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(V,B,q)};function T(I,v){let A=e.update(w);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null?I.mapPass=new Xt(s.x,s.y,{format:zi,type:on}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),u.uniforms.shadow_pass.value=I.map.depthTexture,u.uniforms.resolution.value.set(I.map.width,I.map.height),u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(v,null,A,u,w,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(v,null,A,d,w,null)}function R(I,v,A,V){let B=null,q=A.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(q!==void 0)B=q;else if(B=A.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let K=B.uuid,re=v.uuid,z=c[K];z===void 0&&(z={},c[K]=z);let j=z[re];j===void 0&&(j=B.clone(),z[re]=j,v.addEventListener("dispose",N)),B=j}if(B.visible=v.visible,B.wireframe=v.wireframe,V===ks?B.side=v.shadowSide!==null?v.shadowSide:v.side:B.side=v.shadowSide!==null?v.shadowSide:f[v.side],B.alphaMap=v.alphaMap,B.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,B.map=v.map,B.clipShadows=v.clipShadows,B.clippingPlanes=v.clippingPlanes,B.clipIntersection=v.clipIntersection,B.displacementMap=v.displacementMap,B.displacementScale=v.displacementScale,B.displacementBias=v.displacementBias,B.wireframeLinewidth=v.wireframeLinewidth,B.linewidth=v.linewidth,A.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let K=i.properties.get(B);K.light=A}return B}function E(I,v,A,V,B,q){if(I.visible===!1)return;if(I.layers.test(B)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&q===ks)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,I.matrixWorld);let z=e.update(I),j=I.material;if(Array.isArray(j)){let de=z.groups;for(let ie=0,Me=de.length;ie<Me;ie++){let C=de[ie],$=j[C.materialIndex];if($&&$.visible){let se=R(I,$,V,q);I.onBeforeShadow(i,I,v,A,z,se,C),i.renderBufferDirect(A,null,z,se,I,C),I.onAfterShadow(i,I,v,A,z,se,C)}}}else if(j.visible){let de=R(I,j,V,q);I.onBeforeShadow(i,I,v,A,z,de,null),i.renderBufferDirect(A,null,z,de,I,null),I.onAfterShadow(i,I,v,A,z,de,null)}}let re=I.children;for(let z=0,j=re.length;z<j;z++)E(re[z],v,A,V,B,q)}function N(I){I.target.removeEventListener("dispose",N);for(let A in c){let V=c[A],B=I.target.uuid;B in V&&(V[B].dispose(),delete V[B])}}}function Jx(i,e){function t(){let F=!1,pe=new It,ue=null,ye=new It(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!F&&(i.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){F=Ae},setClear:function(Ae,Pe,$e,ct,Te){Te===!0&&(Ae*=ct,Pe*=ct,$e*=ct),pe.set(Ae,Pe,$e,ct),ye.equals(pe)===!1&&(i.clearColor(Ae,Pe,$e,ct),ye.copy(pe))},reset:function(){F=!1,ue=null,ye.set(-1,0,0,0)}}}function n(){let F=!1,pe=!1,ue=null,ye=null,Ae=null;return{setReversed:function(Pe){if(pe!==Pe){let $e=e.get("EXT_clip_control");Pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),pe=Pe;let ct=Ae;Ae=null,this.setClear(ct)}},getReversed:function(){return pe},setTest:function(Pe){Pe?Se(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Pe){ue!==Pe&&!F&&(i.depthMask(Pe),ue=Pe)},setFunc:function(Pe){if(pe&&(Pe=Nu[Pe]),ye!==Pe){switch(Pe){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Pe}},setLocked:function(Pe){F=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,pe&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){F=!1,ue=null,ye=null,Ae=null,pe=!1}}}function s(){let F=!1,pe=null,ue=null,ye=null,Ae=null,Pe=null,$e=null,ct=null,Te=null;return{setTest:function(Qe){F||(Qe?Se(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Qe){pe!==Qe&&!F&&(i.stencilMask(Qe),pe=Qe)},setFunc:function(Qe,lt,S){(ue!==Qe||ye!==lt||Ae!==S)&&(i.stencilFunc(Qe,lt,S),ue=Qe,ye=lt,Ae=S)},setOp:function(Qe,lt,S){(Pe!==Qe||$e!==lt||ct!==S)&&(i.stencilOp(Qe,lt,S),Pe=Qe,$e=lt,ct=S)},setLocked:function(Qe){F=Qe},setClear:function(Qe){Te!==Qe&&(i.clearStencil(Qe),Te=Qe)},reset:function(){F=!1,pe=null,ue=null,ye=null,Ae=null,Pe=null,$e=null,ct=null,Te=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,_=[],w=null,p=!1,m=null,T=null,R=null,E=null,N=null,I=null,v=null,A=new je(0,0,0),V=0,B=!1,q=null,K=null,re=null,z=null,j=null,de=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,Me=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(C)[1]),ie=Me>=1):C.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),ie=Me>=2);let $=null,se={},P=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),ae=new It().fromArray(P),we=new It().fromArray(Ne);function Be(F,pe,ue,ye){let Ae=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(F,Pe),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<ue;$e++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(pe+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Pe}let Ve={};Ve[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(i.DEPTH_TEST),o.setFunc(As),ze(!1),Re(mc),Se(i.CULL_FACE),Ie(yi);function Se(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Oe(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ft(F,pe){return u[F]!==pe?(i.bindFramebuffer(F,pe),u[F]=pe,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function me(F,pe){let ue=_,ye=!1;if(F){ue=d.get(pe),ue===void 0&&(ue=[],d.set(pe,ue));let Ae=F.textures;if(ue.length!==Ae.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,$e=Ae.length;Pe<$e;Pe++)ue[Pe]=i.COLOR_ATTACHMENT0+Pe;ue.length=Ae.length,ye=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ue)}function Ke(F){return w!==F?(i.useProgram(F),w=F,!0):!1}let nt={[os]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};nt[su]=i.MIN,nt[ru]=i.MAX;let _e={[ou]:i.ZERO,[au]:i.ONE,[lu]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(F,pe,ue,ye,Ae,Pe,$e,ct,Te,Qe){if(F===yi){p===!0&&(Oe(i.BLEND),p=!1);return}if(p===!1&&(Se(i.BLEND),p=!0),F!==tu){if(F!==m||Qe!==B){if((T!==os||N!==os)&&(i.blendEquation(i.FUNC_ADD),T=os,N=os),Qe)switch(F){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vr:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",F);break}else switch(F){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",F);break}R=null,E=null,I=null,v=null,A.set(0,0,0),V=0,m=F,B=Qe}return}Ae=Ae||pe,Pe=Pe||ue,$e=$e||ye,(pe!==T||Ae!==N)&&(i.blendEquationSeparate(nt[pe],nt[Ae]),T=pe,N=Ae),(ue!==R||ye!==E||Pe!==I||$e!==v)&&(i.blendFuncSeparate(_e[ue],_e[ye],_e[Pe],_e[$e]),R=ue,E=ye,I=Pe,v=$e),(ct.equals(A)===!1||Te!==V)&&(i.blendColor(ct.r,ct.g,ct.b,Te),A.copy(ct),V=Te),m=F,B=!1}function Ce(F,pe){F.side===bn?Oe(i.CULL_FACE):Se(i.CULL_FACE);let ue=F.side===vn;pe&&(ue=!ue),ze(ue),F.blending===Hs&&F.transparent===!1?Ie(yi):Ie(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ye=F.stencilWrite;a.setTest(ye),ye&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(F){q!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),q=F)}function Re(F){F!==jh?(Se(i.CULL_FACE),F!==K&&(F===mc?i.cullFace(i.BACK):F===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),K=F}function it(F){F!==re&&(ie&&i.lineWidth(F),re=F)}function Ye(F,pe,ue){F?(Se(i.POLYGON_OFFSET_FILL),(z!==pe||j!==ue)&&(z=pe,j=ue,o.getReversed()&&(pe=-pe,ue=-ue),i.polygonOffset(pe,ue))):Oe(i.POLYGON_OFFSET_FILL)}function et(F){F?Se(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function ht(F){F===void 0&&(F=i.TEXTURE0+de-1),$!==F&&(i.activeTexture(F),$=F)}function g(F,pe,ue){ue===void 0&&($===null?ue=i.TEXTURE0+de-1:ue=$);let ye=se[ue];ye===void 0&&(ye={type:void 0,texture:void 0},se[ue]=ye),(ye.type!==F||ye.texture!==pe)&&($!==ue&&(i.activeTexture(ue),$=ue),i.bindTexture(F,pe||Ve[F]),ye.type=F,ye.texture=pe)}function x(){let F=se[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(F){st("WebGLState:",F)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(F){st("WebGLState:",F)}}function W(){try{i.texSubImage2D(...arguments)}catch(F){st("WebGLState:",F)}}function D(){try{i.texSubImage3D(...arguments)}catch(F){st("WebGLState:",F)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(F){st("WebGLState:",F)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(F){st("WebGLState:",F)}}function G(){try{i.texStorage2D(...arguments)}catch(F){st("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){st("WebGLState:",F)}}function y(){try{i.texImage2D(...arguments)}catch(F){st("WebGLState:",F)}}function O(){try{i.texImage3D(...arguments)}catch(F){st("WebGLState:",F)}}function J(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function H(F,pe){f[F]!==pe&&(i.pixelStorei(F,pe),f[F]=pe)}function Q(F){ae.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ae.copy(F))}function ge(F){we.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),we.copy(F))}function te(F,pe){let ue=c.get(pe);ue===void 0&&(ue=new WeakMap,c.set(pe,ue));let ye=ue.get(F);ye===void 0&&(ye=i.getUniformBlockIndex(pe,F.name),i.uniformBlockBinding(pe,ye,ye),ue.set(F,ye))}function oe(F,pe,ue){let Ae=c.get(pe).get(F);l[Ae]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ue),l[Ae]=ue)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,se={},u={},l={},d=new WeakMap,_=[],w=null,p=!1,m=null,T=null,R=null,E=null,N=null,I=null,v=null,A=new je(0,0,0),V=0,B=!1,q=null,K=null,re=null,z=null,j=null,ae.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:Oe,bindFramebuffer:ft,drawBuffers:me,useProgram:Ke,setBlending:Ie,setMaterial:Ce,setFlipSided:ze,setCullFace:Re,setLineWidth:it,setPolygonOffset:Ye,setScissorTest:et,activeTexture:ht,bindTexture:g,unbindTexture:x,compressedTexImage2D:L,compressedTexImage3D:U,texImage2D:y,texImage3D:O,pixelStorei:H,getParameter:J,updateUBOMapping:te,uniformBlockBinding:oe,texStorage2D:G,texStorage3D:M,texSubImage2D:W,texSubImage3D:D,compressedTexSubImage2D:ce,compressedTexSubImage3D:Z,scissor:Q,viewport:ge,reset:be}}function Kx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,f=new Set,u,d=new WeakMap,_=new Set,w=new FinalizationRegistry(M=>_.delete(M)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,y){return p?new OffscreenCanvas(M,y):pr("canvas")}function T(M,y,O){let J=1,H=G(M);if((H.width>O||H.height>O)&&(J=O/Math.max(H.width,H.height)),J<1)if(typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&M instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&M instanceof ImageBitmap||typeof VideoFrame!="undefined"&&M instanceof VideoFrame){let Q=Math.floor(J*H.width),ge=Math.floor(J*H.height);u===void 0&&(u=m(Q,ge));let te=y?m(Q,ge):u;return te.width=Q,te.height=ge,te.getContext("2d").drawImage(M,0,0,Q,ge),tt("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+Q+"x"+ge+")."),te}else return"data"in M&&tt("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),M;return M}function R(M){return M.generateMipmaps}function E(M){i.generateMipmap(M)}function N(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(M,y,O,J,H,Q=!1){if(M!==null){if(i[M]!==void 0)return i[M];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ge;J&&(ge=e.get("EXT_texture_norm16"),ge||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=y;if(y===i.RED&&(O===i.FLOAT&&(te=i.R32F),O===i.HALF_FLOAT&&(te=i.R16F),O===i.UNSIGNED_BYTE&&(te=i.R8),O===i.UNSIGNED_SHORT&&ge&&(te=ge.R16_EXT),O===i.SHORT&&ge&&(te=ge.R16_SNORM_EXT)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(te=i.R8UI),O===i.UNSIGNED_SHORT&&(te=i.R16UI),O===i.UNSIGNED_INT&&(te=i.R32UI),O===i.BYTE&&(te=i.R8I),O===i.SHORT&&(te=i.R16I),O===i.INT&&(te=i.R32I)),y===i.RG&&(O===i.FLOAT&&(te=i.RG32F),O===i.HALF_FLOAT&&(te=i.RG16F),O===i.UNSIGNED_BYTE&&(te=i.RG8),O===i.UNSIGNED_SHORT&&ge&&(te=ge.RG16_EXT),O===i.SHORT&&ge&&(te=ge.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(te=i.RG8UI),O===i.UNSIGNED_SHORT&&(te=i.RG16UI),O===i.UNSIGNED_INT&&(te=i.RG32UI),O===i.BYTE&&(te=i.RG8I),O===i.SHORT&&(te=i.RG16I),O===i.INT&&(te=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(te=i.RGB8UI),O===i.UNSIGNED_SHORT&&(te=i.RGB16UI),O===i.UNSIGNED_INT&&(te=i.RGB32UI),O===i.BYTE&&(te=i.RGB8I),O===i.SHORT&&(te=i.RGB16I),O===i.INT&&(te=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),O===i.UNSIGNED_INT&&(te=i.RGBA32UI),O===i.BYTE&&(te=i.RGBA8I),O===i.SHORT&&(te=i.RGBA16I),O===i.INT&&(te=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_SHORT&&ge&&(te=ge.RGB16_EXT),O===i.SHORT&&ge&&(te=ge.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),y===i.RGBA){let oe=Q?fr:pt.getTransfer(H);O===i.FLOAT&&(te=i.RGBA32F),O===i.HALF_FLOAT&&(te=i.RGBA16F),O===i.UNSIGNED_BYTE&&(te=oe===vt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ge&&(te=ge.RGBA16_EXT),O===i.SHORT&&ge&&(te=ge.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(M,y){let O;return M?y===null||y===Wn||y===cs?O=i.DEPTH24_STENCIL8:y===Xn?O=i.DEPTH32F_STENCIL8:y===Vs&&(O=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wn||y===cs?O=i.DEPTH_COMPONENT24:y===Xn?O=i.DEPTH_COMPONENT32F:y===Vs&&(O=i.DEPTH_COMPONENT16),O}function A(M,y){return R(M)===!0||M.isFramebufferTexture&&M.minFilter!==Gt&&M.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function V(M){let y=new WeakRef(M);n.get(M).__ref=y,_.add(y),w.register(M,y,y)}function B(M){let y=n.get(M).__ref;y!==void 0&&(_.delete(y),w.unregister(y))}function q(M){re(M.target)}function K(M){z(M.target)}function re(M){M.removeEventListener("dispose",q),B(M),de(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&f.delete(M)}function z(M){M.removeEventListener("dispose",K),B(M),Me(M)}function j(){for(let M of _){let y=M.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):re(y))}_.clear(),f.clear()}function de(M){let y=n.get(M);if(y.__webglInit===void 0)return;let O=M.source,J=d.get(O);if(J){let H=J[y.__cacheKey];H.usedTimes--,H.usedTimes===0&&ie(M),Object.keys(J).length===0&&d.delete(O)}n.remove(M)}function ie(M){let y=n.get(M);i.deleteTexture(y.__webglTexture);let O=M.source,J=d.get(O);delete J[y.__cacheKey],o.memory.textures--}function Me(M){let y=n.get(M);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=M.depthTexture;if(O&&O.renderTarget===M&&re(O),M.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(y.__webglFramebuffer[H]))for(let Q=0;Q<y.__webglFramebuffer[H].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[H][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[H]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[H])}else{if(Array.isArray(y.__webglFramebuffer))for(let H=0;H<y.__webglFramebuffer.length;H++)i.deleteFramebuffer(y.__webglFramebuffer[H]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let H=0;H<y.__webglColorRenderbuffer.length;H++)y.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[H]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let J=M.textures;for(let H=0,Q=J.length;H<Q;H++){let ge=n.get(J[H]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(J[H])}n.remove(M)}let C=0;function $(){C=0}function se(){return C}function P(M){C=M}function Ne(){let M=C;return M>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,M}function ae(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.mipmapsAutoUpdate),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function we(M,y){let O=n.get(M);if(M.isVideoTexture&&ce(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&O.__version!==M.version){let J=M.image;if(J===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(O,M,y);return}}else M.isExternalTexture&&(O.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function Be(M,y){let O=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){Ce(O,M,y);return}else M.isExternalTexture&&(O.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Ve(M,y){let O=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){Ce(O,M,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function Se(M,y){let O=n.get(M);if(M.version>0&&O.__version!==M.version){ze(O,M,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let Oe={[Rs]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},ft={[Gt]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},me={[Tu]:i.NEVER,[Ic]:i.ALWAYS,[wu]:i.LESS,[Cc]:i.LEQUAL,[Au]:i.EQUAL,[Pc]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function Ke(M,y){if(y.type===Xn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===_n||y.magFilter===Aa||y.magFilter===Jr||y.magFilter===Vn||y.minFilter===_n||y.minFilter===Aa||y.minFilter===Jr||y.minFilter===Vn)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,Oe[y.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Oe[y.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Oe[y.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ft[y.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ft[y.minFilter]),y.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,me[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Gt||y.minFilter!==Jr&&y.minFilter!==Vn||y.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function nt(M,y){let O=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",q),V(y));let J=y.source,H=d.get(J);H===void 0&&(H={},d.set(J,H));let Q=ae(y);if(Q!==M.__cacheKey){H[Q]===void 0&&(H[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),H[Q].usedTimes++;let ge=H[M.__cacheKey];ge!==void 0&&(H[M.__cacheKey].usedTimes--,ge.usedTimes===0&&ie(y)),M.__cacheKey=Q,M.__webglTexture=H[Q].texture}return O}function _e(M,y,O){return Math.floor(Math.floor(M/O)/y)}function Ie(M,y,O,J){let Q=M.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,J,y.data);else{Q.sort((F,pe)=>F.start-pe.start);let ge=0;for(let F=1;F<Q.length;F++){let pe=Q[ge],ue=Q[F],ye=pe.start+pe.count,Ae=_e(ue.start,y.width,4),Pe=_e(pe.start,y.width,4);ue.start<=ye+1&&Ae===Pe&&_e(ue.start+ue.count-1,y.width,4)===Ae?pe.count=Math.max(pe.count,ue.start+ue.count-pe.start):(++ge,Q[ge]=ue)}Q.length=ge+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let F=0,pe=Q.length;F<pe;F++){let ue=Q[F],ye=Math.floor(ue.start/4),Ae=Math.ceil(ue.count/4),Pe=ye%y.width,$e=Math.floor(ye/y.width),ct=Ae,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Pe,$e,ct,Te,O,J,y.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Ce(M,y,O){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let H=nt(M,y),Q=y.source;t.bindTexture(J,M.__webglTexture,i.TEXTURE0+O);let ge=n.get(Q);if(Q.version!==ge.__version||H===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap!="undefined"&&y.image instanceof ImageBitmap)===!1){let Te=pt.getPrimaries(pt.workingColorSpace),Qe=y.colorSpace===Mi?null:pt.getPrimaries(y.colorSpace),lt=y.colorSpace===Mi||Te===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let oe=T(y.image,!1,s.maxTextureSize);oe=Z(y,oe);let be=r.convert(y.format,y.colorSpace),F=r.convert(y.type),pe=I(y.internalFormat,be,F,y.normalized,y.colorSpace,y.isVideoTexture);Ke(J,y);let ue,ye=y.mipmaps,Ae=y.isVideoTexture!==!0,Pe=ge.__version===void 0||H===!0,$e=Q.dataReady,ct=A(y,oe);if(y.isDepthTexture)pe=v(y.format===vi,y.type),Pe&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,pe,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,pe,oe.width,oe.height,0,be,F,null));else if(y.isDataTexture)if(ye.length>0){Ae&&Pe&&t.texStorage2D(i.TEXTURE_2D,ct,pe,ye[0].width,ye[0].height);for(let Te=0,Qe=ye.length;Te<Qe;Te++)ue=ye[Te],Ae?$e&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,ue.width,ue.height,be,F,ue.data):t.texImage2D(i.TEXTURE_2D,Te,pe,ue.width,ue.height,0,be,F,ue.data);y.generateMipmaps=!1}else Ae?(Pe&&t.texStorage2D(i.TEXTURE_2D,ct,pe,oe.width,oe.height),$e&&Ie(y,oe,be,F)):t.texImage2D(i.TEXTURE_2D,0,pe,oe.width,oe.height,0,be,F,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ae&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,pe,ye[0].width,ye[0].height,oe.depth);for(let Te=0,Qe=ye.length;Te<Qe;Te++)if(ue=ye[Te],y.format!==qn)if(be!==null)if(Ae){if($e)if(y.layerUpdates.size>0){let lt=Gc(ue.width,ue.height,y.format,y.type);for(let S of y.layerUpdates){let Y=ue.data.subarray(S*lt/ue.data.BYTES_PER_ELEMENT,(S+1)*lt/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,S,ue.width,ue.height,1,be,Y)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,ue.width,ue.height,oe.depth,be,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,pe,ue.width,ue.height,oe.depth,0,ue.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,ue.width,ue.height,oe.depth,be,F,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,pe,ue.width,ue.height,oe.depth,0,be,F,ue.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ae&&Pe&&t.texStorage2D(i.TEXTURE_2D,ct,pe,ye[0].width,ye[0].height);for(let Te=0,Qe=ye.length;Te<Qe;Te++)ue=ye[Te],y.format!==qn?be!==null?Ae?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,ue.width,ue.height,be,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,pe,ue.width,ue.height,0,ue.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?$e&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,ue.width,ue.height,be,F,ue.data):t.texImage2D(i.TEXTURE_2D,Te,pe,ue.width,ue.height,0,be,F,ue.data)}else if(y.isDataArrayTexture)if(Ae){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,pe,oe.width,oe.height,oe.depth),$e)if(y.layerUpdates.size>0){let Te=Gc(oe.width,oe.height,y.format,y.type);for(let Qe of y.layerUpdates){let lt=oe.data.subarray(Qe*Te/oe.data.BYTES_PER_ELEMENT,(Qe+1)*Te/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,oe.width,oe.height,1,be,F,lt)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,F,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,oe.width,oe.height,oe.depth,0,be,F,oe.data);else if(y.isData3DTexture)Ae?(Pe&&t.texStorage3D(i.TEXTURE_3D,ct,pe,oe.width,oe.height,oe.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,F,oe.data)):t.texImage3D(i.TEXTURE_3D,0,pe,oe.width,oe.height,oe.depth,0,be,F,oe.data);else if(y.isFramebufferTexture){if(Pe)if(Ae)t.texStorage2D(i.TEXTURE_2D,ct,pe,oe.width,oe.height);else{let Te=oe.width,Qe=oe.height;for(let lt=0;lt<ct;lt++)t.texImage2D(i.TEXTURE_2D,lt,pe,Te,Qe,0,be,F,null),Te>>=1,Qe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),oe.parentNode!==Te){Te.appendChild(oe),f.add(y),Te.onpaint=Qe=>{let lt=Qe.changedElements;for(let S of f)lt.includes(S.image)&&(S.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let lt=i.RGBA,S=i.RGBA,Y=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,lt,S,Y,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Ae&&Pe){let Te=G(ye[0]);t.texStorage2D(i.TEXTURE_2D,ct,pe,Te.width,Te.height)}for(let Te=0,Qe=ye.length;Te<Qe;Te++)ue=ye[Te],Ae?$e&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,be,F,ue):t.texImage2D(i.TEXTURE_2D,Te,pe,be,F,ue);y.generateMipmaps=!1}else if(Ae){if(Pe){let Te=G(oe);t.texStorage2D(i.TEXTURE_2D,ct,pe,Te.width,Te.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,F,oe)}else t.texImage2D(i.TEXTURE_2D,0,pe,be,F,oe);R(y)&&y.mipmapsAutoUpdate===!0&&E(J),ge.__version=Q.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function ze(M,y,O){if(y.image.length!==6)return;let J=nt(M,y),H=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+O);let Q=n.get(H);if(H.version!==Q.__version||J===!0){t.activeTexture(i.TEXTURE0+O);let ge=pt.getPrimaries(pt.workingColorSpace),te=y.colorSpace===Mi?null:pt.getPrimaries(y.colorSpace),oe=y.colorSpace===Mi||ge===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let be=y.isCompressedTexture||y.image[0].isCompressedTexture,F=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let S=0;S<6;S++)!be&&!F?pe[S]=T(y.image[S],!0,s.maxCubemapSize):pe[S]=F?y.image[S].image:y.image[S],pe[S]=Z(y,pe[S]);let ue=pe[0],ye=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type),Pe=I(y.internalFormat,ye,Ae,y.normalized,y.colorSpace),$e=y.isVideoTexture!==!0,ct=Q.__version===void 0||J===!0,Te=H.dataReady,Qe=A(y,ue);Ke(i.TEXTURE_CUBE_MAP,y);let lt;if(y.isDepthTexture){if(Pe=v(y.format===vi,y.type),ct)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ue.width,ue.height);else for(let S=0;S<6;S++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Pe,ue.width,ue.height,0,ye,Ae,null)}else if(be){$e&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Pe,ue.width,ue.height);for(let S=0;S<6;S++){lt=pe[S].mipmaps;for(let Y=0;Y<lt.length;Y++){let le=lt[Y];y.format!==qn?ye!==null?$e?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y,0,0,le.width,le.height,ye,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y,Pe,le.width,le.height,0,le.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y,0,0,le.width,le.height,ye,Ae,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y,Pe,le.width,le.height,0,ye,Ae,le.data)}}}else{if(lt=y.mipmaps,$e&&ct){lt.length>0&&Qe++;let S=G(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Pe,S.width,S.height)}for(let S=0;S<6;S++)if(F){$e?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,pe[S].width,pe[S].height,ye,Ae,pe[S].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Pe,pe[S].width,pe[S].height,0,ye,Ae,pe[S].data);for(let Y=0;Y<lt.length;Y++){let ve=lt[Y].image[S].image;$e?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y+1,0,0,ve.width,ve.height,ye,Ae,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y+1,Pe,ve.width,ve.height,0,ye,Ae,ve.data)}}else{$e?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,ye,Ae,pe[S]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Pe,ye,Ae,pe[S]);for(let Y=0;Y<lt.length;Y++){let le=lt[Y];$e?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y+1,0,0,ye,Ae,le.image[S]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y+1,Pe,ye,Ae,le.image[S])}}}R(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Q.__version=H.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function Re(M,y,O,J,H,Q){let ge=r.convert(O.format,O.colorSpace),te=r.convert(O.type),oe=I(O.internalFormat,ge,te,O.normalized,O.colorSpace),be=n.get(y),F=n.get(O);if(F.__renderTarget=y,!be.__hasExternalTextures){let pe=Math.max(1,y.width>>Q),ue=Math.max(1,y.height>>Q);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,Q,oe,pe,ue,y.depth,0,ge,te,null):t.texImage2D(H,Q,oe,pe,ue,0,ge,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),D(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,H,F.__webglTexture,0,W(y)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,H,F.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(M,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,M),y.depthBuffer){let J=y.depthTexture,H=J&&J.isDepthTexture?J.type:null,Q=v(y.stencilBuffer,H),ge=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;D(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W(y),Q,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,W(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,M)}else{let J=y.textures;for(let H=0;H<J.length;H++){let Q=J[H],ge=r.convert(Q.format,Q.colorSpace),te=r.convert(Q.type),oe=I(Q.internalFormat,ge,te,Q.normalized,Q.colorSpace);D(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W(y),oe,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,W(y),oe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,oe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(M,y,O){let J=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(y.depthTexture);H.__renderTarget=y;let Q=J?y.depthTexture.image[0]:y.depthTexture.image;(!H.__webglTexture||Q.width!==y.width||Q.height!==y.height)&&(Q.width=y.width,Q.height=y.height,y.depthTexture.needsUpdate=!0),J?Se(y.depthTexture,0):we(y.depthTexture,0);let ge=H.__webglTexture,te=W(y),oe=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,be=y.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===mi)D(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,ge,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,ge,0);else if(y.depthTexture.format===vi)D(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,ge,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(M){let y=n.get(M),O=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let J=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let H=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",H)};J.addEventListener("dispose",H),y.__depthDisposeCallback=H}y.__boundDepthTexture=J}if(M.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let J=0;J<6;J++)Ye(y.__webglFramebuffer[J],M,J);else M.texture.mipmaps.length>0?Ye(y.__webglFramebuffer[0],M,0):Ye(y.__webglFramebuffer,M,0);else if(O){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),it(y.__webglDepthbuffer[J],M,!1);else{let H=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Q)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),it(y.__webglDepthbuffer,M,!1);else{let H=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(M,y,O){let J=n.get(M);y!==void 0&&Re(J.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&et(M)}function g(M){let y=M.texture,O=n.get(M),J=n.get(y);M.addEventListener("dispose",K),V(M);let H=M.textures,Q=M.isWebGLCubeRenderTarget===!0,ge=H.length>1;if(ge||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,o.memory.textures++),Q){O.__webglFramebuffer=[];for(let te=0;te<6;te++)if(y.mipmaps.length>0){O.__webglFramebuffer[te]=[];for(let oe=0;oe<y.mipmaps.length;oe++)O.__webglFramebuffer[te][oe]=i.createFramebuffer()}else O.__webglFramebuffer[te]=i.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let te=0;te<y.mipmaps.length;te++)O.__webglFramebuffer[te]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ge)for(let te=0,oe=H.length;te<oe;te++){let be=n.get(H[te]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&D(M)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let te=0;te<H.length;te++){let oe=H[te];O.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[te]);let be=r.convert(oe.format,oe.colorSpace),F=r.convert(oe.type),pe=I(oe.internalFormat,be,F,oe.normalized,oe.colorSpace,M.isXRRenderTarget===!0),ue=W(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,pe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,O.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),it(O.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,y);for(let te=0;te<6;te++)if(y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)Re(O.__webglFramebuffer[te][oe],M,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe);else Re(O.__webglFramebuffer[te],M,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);R(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let te=0,oe=H.length;te<oe;te++){let be=H[te],F=n.get(be),pe=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(pe=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,F.__webglTexture),Ke(pe,be),Re(O.__webglFramebuffer,M,be,i.COLOR_ATTACHMENT0+te,pe,0),R(be)&&E(pe)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(te=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),Ke(te,y),y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)Re(O.__webglFramebuffer[oe],M,y,i.COLOR_ATTACHMENT0,te,oe);else Re(O.__webglFramebuffer,M,y,i.COLOR_ATTACHMENT0,te,0);R(y)?E(te):y.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&et(M)}function x(M){let y=M.textures;for(let O=0,J=y.length;O<J;O++){let H=y[O];if(R(H)&&H.mipmapsAutoUpdate===!0){let Q=N(M),ge=n.get(H).__webglTexture;t.bindTexture(Q,ge),E(Q),t.unbindTexture()}}}let L=[];function U(M){if(M.samples>0){if(D(M)===!1){let y=M.textures,O=M.width,J=M.height,H=i.COLOR_BUFFER_BIT,Q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(M),te=y.length>1;if(te)for(let be=0;be<y.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let be=0;be<y.length;be++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[be]);let F=n.get(y[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,H,i.NEAREST),l===!0&&(L.length=0,L.push(i.COLOR_ATTACHMENT0+be),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&L.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<y.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ge.__webglColorRenderbuffer[be]);let F=n.get(y[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function W(M){return Math.min(s.maxSamples,M.samples)}function D(M){let y=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ce(M){let y=o.render.frame;h.get(M)!==y&&(h.set(M,y),M.update())}function Z(M,y){let O=M.colorSpace,J=M.format,H=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||O!==dr&&O!==Mi&&(pt.getTransfer(O)===vt?(J!==qn||H!==En)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",O)),y}function G(M){return typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame!="undefined"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=$,this.getTextureUnits=se,this.setTextureUnits=P,this.setTexture2D=we,this.setTexture2DArray=Be,this.setTexture3D=Ve,this.setTextureCube=Se,this.rebindTextures=ht,this.setupRenderTarget=g,this.updateRenderTargetMipmap=x,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=D,this.dispose=j}function Qx(i,e){function t(n,s=Mi){let r,o=pt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===bc)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Ac)return i.RGB;if(n===qn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Rc)return i.RED;if(n===Ia)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===Kr||n===Qr||n===jr||n===eo)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Ua||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===ka||n===Ha||n===Ga||n===to||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===za)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ha)return r.COMPRESSED_R11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===$a||n===Ja||n===Ka||n===Qa||n===ja||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===ll||n===no||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:jx,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,_=null,w=typeof XRWebGLBinding!="undefined",p=new nh,m={},T=t.getContextAttributes(),R=null,E=null,N=[],I=[],v=new Ee,A=null,V=null,B=new sn;B.viewport=new It;let q=new sn;q.viewport=new It;let K=[B,q],re=new Sa,z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let we=N[ae];return we===void 0&&(we=new Ls,N[ae]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ae){let we=N[ae];return we===void 0&&(we=new Ls,N[ae]=we),we.getGripSpace()},this.getHand=function(ae){let we=N[ae];return we===void 0&&(we=new Ls,N[ae]=we),we.getHandSpace()};function de(ae){let we=I.indexOf(ae.inputSource);if(we===-1)return;let Be=N[we];Be!==void 0&&(Be.update(ae.inputSource,ae.frame,c||o),Be.dispatchEvent({type:ae.type,data:ae.inputSource}))}function ie(){s.removeEventListener("select",de),s.removeEventListener("selectstart",de),s.removeEventListener("selectend",de),s.removeEventListener("squeeze",de),s.removeEventListener("squeezestart",de),s.removeEventListener("squeezeend",de),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",Me);for(let ae=0;ae<N.length;ae++){let we=I[ae];we!==null&&(I[ae]=null,N[ae].disconnect(we))}z=null,j=null,p.reset();for(let ae in m)delete m[ae];if(e.setRenderTarget(R),d=null,u=null,f=null,s=null,E=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),V!==null){let ae=V.camera;ae.fov=V.fov,ae.zoom=V.zoom,ae.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",de),s.addEventListener("selectstart",de),s.addEventListener("selectend",de),s.addEventListener("squeeze",de),s.addEventListener("squeezestart",de),s.addEventListener("squeezeend",de),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",Me),T.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Ve=null,Se=null;T.depth&&(Se=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=T.stencil?vi:mi,Ve=T.stencil?cs:Wn);let Oe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Xt(u.textureWidth,u.textureHeight,{format:qn,type:En,depthTexture:new _i(u.textureWidth,u.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Be={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Xt(d.framebufferWidth,d.framebufferHeight,{format:qn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Me(ae){for(let we=0;we<ae.removed.length;we++){let Be=ae.removed[we],Ve=I.indexOf(Be);Ve>=0&&(I[Ve]=null,N[Ve].disconnect(Be))}for(let we=0;we<ae.added.length;we++){let Be=ae.added[we],Ve=I.indexOf(Be);if(Ve===-1){for(let Oe=0;Oe<N.length;Oe++)if(Oe>=I.length){I.push(Be),Ve=Oe;break}else if(I[Oe]===null){I[Oe]=Be,Ve=Oe;break}if(Ve===-1)break}let Se=N[Ve];Se&&Se.connect(Be)}}function C(ae,we){we===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(we.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let we=ae.near,Be=ae.far;p.texture!==null&&(p.depthNear>0&&(we=p.depthNear),p.depthFar>0&&(Be=p.depthFar)),re.near=q.near=B.near=we,re.far=q.far=B.far=Be,(z!==re.near||j!==re.far)&&(s.updateRenderState({depthNear:re.near,depthFar:re.far}),z=re.near,j=re.far),re.layers.mask=ae.layers.mask|6,B.layers.mask=re.layers.mask&-5,q.layers.mask=re.layers.mask&-3;let Ve=ae.parent,Se=re.cameras;C(re,Ve);for(let Oe=0;Oe<Se.length;Oe++)C(Se[Oe],Ve);re.projectionMatrix.copy(B.projectionMatrix),re.projectionMatrixInverse.copy(B.projectionMatrixInverse),V===null&&ae.isPerspectiveCamera&&(V={camera:ae,fov:ae.fov,zoom:ae.zoom}),$(ae,re,Ve)};function $(ae,we,Be){Be===null?ae.matrix.copy(we.matrixWorld):(ae.matrix.copy(Be.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(we.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(we.projectionMatrix),ae.projectionMatrixInverse.copy(we.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Qi*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return re},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ae){l=ae,u!==null&&(u.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(re)},this.getCameraTexture=function(ae){return m[ae]};let se=null;function P(ae,we){if(h=we.getViewerPose(c||o),_=we,h!==null){let Be=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let Ve=!1;Be.length!==re.cameras.length&&(re.cameras.length=0,Ve=!0);for(let me=0;me<Be.length;me++){let Ke=Be[me],nt=null;if(d!==null)nt=d.getViewport(Ke);else{let Ie=f.getViewSubImage(u,Ke);nt=Ie.viewport,me===0&&(e.setRenderTargetTextures(E,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(E))}let _e=K[me];_e===void 0&&(_e=new sn,_e.layers.enable(me),_e.viewport=new It,K[me]=_e),_e.matrix.fromArray(Ke.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ke.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(nt.x,nt.y,nt.width,nt.height),me===0&&(re.matrix.copy(_e.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale)),Ve===!0&&re.cameras.push(_e)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let me=f.getDepthInformation(Be[0]);me&&me.isValid&&me.texture&&p.init(me,s.renderState)}if(Se&&Se.includes("camera-access")&&w){e.state.unbindTexture(),f=n.getBinding();for(let me=0;me<Be.length;me++){let Ke=Be[me].camera;if(Ke){let nt=m[Ke];nt||(nt=new Tr,m[Ke]=nt);let _e=f.getCameraImage(Ke);nt.sourceTexture=_e}}}}for(let Be=0;Be<N.length;Be++){let Ve=I[Be],Se=N[Be];Ve!==null&&Se!==void 0&&Se.update(Ve,we,c||o)}se&&se(ae,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),_=null}let Ne=new ud;Ne.setAnimationLoop(P),this.setAnimationLoop=function(ae){se=ae},this.dispose=function(){}}},t_=new Ct,Md=new ot;Md.set(-1,0,0,0,1,0,0,0,1);function n_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,zc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,T,R,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),w(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,T,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=e.get(m),R=T.envMap,E=T.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Md),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,T,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=R*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,T){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function w(p,m){let T=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,e,t,n){let s={},r={};function o(T,R){let E=R.program;n.uniformBlockBinding(T,E,s[T.id])}function a(T,R){let E=s[T.id];E===void 0&&(_(T),E=l(T),s[T.id]=E,T.addEventListener("dispose",p));let N=R.program;n.updateUBOMapping(T,N);let I=e.render.frame;r[T.id]!==I&&(c(T),r[T.id]=I)}function l(T){let R=i.createBuffer(),E=T.__size,N=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,N),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(T){let R=s[T.id],E=T.uniforms,N=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let I=0,v=E.length;I<v;I++){let A=E[I];if(Array.isArray(A))for(let V=0,B=A.length;V<B;V++)h(A[V],I,V,N);else h(A,I,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,R,E,N){if(u(T,R,E,N)===!0){let I=T.__offset,v=T.value;if(Array.isArray(v)){let A=0;for(let V=0;V<v.length;V++){let B=v[V],q=w(B,!0);f(B,T.__data,A),A+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}function f(T,R,E){typeof T=="number"||typeof T=="boolean"?R[E]=T:T.isMatrix3?(R[E]=T.elements[0],R[E+1]=T.elements[1],R[E+2]=T.elements[2],R[E+3]=0,R[E+4]=T.elements[3],R[E+5]=T.elements[4],R[E+6]=T.elements[5],R[E+7]=0,R[E+8]=T.elements[6],R[E+9]=T.elements[7],R[E+10]=T.elements[8],R[E+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-E),E):T.toArray(R,E)}function u(T,R,E,N){let I=T.value,v=R+"_"+E;if(Array.isArray(I)){N[v]===void 0&&(N[v]=[]);let A=N[v],V=!1;for(let B=0;B<I.length;B++)d(I[B],A,B)===!0&&(V=!0);return V}return d(I,N,v)}function d(T,R,E){if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:ArrayBuffer.isView(T)?R[E]=T.slice():R[E]=T.clone(),!0;{let N=R[E];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return R[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(N.equals(T)===!1)return N.copy(T),!0}}return!1}function _(T){let R=T.uniforms,E=0,N=16;for(let v=0,A=R.length;v<A;v++){let V=Array.isArray(R[v])?R[v]:[R[v]];for(let B=0,q=V.length;B<q;B++){let K=V[B],re=Array.isArray(K.value)?K.value:[K.value],z=Array.isArray(R[v])||Array.isArray(K.value),j=E;for(let ie=0,Me=re.length;ie<Me;ie++){let C=re[ie],$=w(C,z),se=E%N,P=se%$.boundary,Ne=se+P;E+=P,Ne!==0&&N-Ne<$.storage&&(E+=N-Ne),ie===0&&(j=E),E+=$.storage}let de=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new de((E-j)/Float32Array.BYTES_PER_ELEMENT),K.__offset=j}}let I=E%N;return I>0&&(E+=N-I),T.__size=E,T.__cache={},this}function w(T,R){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(T){let R=T.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:o,update:a,dispose:m}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function r_(){return ri===null&&(ri=new na(s_,16,16,zi,on),ri.name="DFG_LUT",ri.minFilter=_n,ri.magFilter=_n,ri.wrapS=jn,ri.wrapT=jn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var pl=class{constructor(e={}){let{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=En}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let w=d,p=new Set([Da,La,Ia]),m=new Set([En,Wn,Vs,cs,Ca,Pa]),T=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},N=null,I=null,v=[],A=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,q=!1,K=null,re=null,z=null,j=null;this._outputColorSpace=nn;let de=0,ie=0,Me=null,C=-1,$=null,se=new It,P=new It,Ne=null,ae=new je(0),we=0,Be=t.width,Ve=t.height,Se=1,Oe=null,ft=null,me=new It(0,0,Be,Ve),Ke=new It(0,0,Be,Ve),nt=!1,_e=new Li,Ie=new ia,Ce=!1,ze=!1,Re=new Ct,it=new k,Ye=new It,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function g(){return Me===null?Se:1}let x=n;function L(b,X){return t.getContext(b,X)}let U,W,D,ce,Z,G,M,y,O,J,H,Q,ge,te,oe,be,F,pe,ue,ye,Ae,Pe,$e;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",S,!1),x===null){let X="webgl2";if(x=L(X,b),x===null)throw L(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(b){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",S,!1),st("WebGLRenderer: "+b.message),b}function ct(){U=new gg(x),U.init(),Ae=new Qx(x,U),W=new rg(x,U,e,Ae),D=new Jx(x,U),W.reversedDepthBuffer&&u&&D.buffers.depth.setReversed(!0),re=x.createFramebuffer(),z=x.createFramebuffer(),j=x.createFramebuffer(),ce=new yg(x),Z=new Fx,G=new Kx(x,U,D,Z,W,Ae,ce),M=new mg(B),y=new Mp(x),Pe=new ig(x,y),O=new xg(x,y,ce,Pe),J=new Mg(x,O,y,Pe,ce),pe=new vg(x,W,G),oe=new og(Z),H=new Ux(B,M,U,W,Pe,oe),Q=new n_(B,Z),ge=new Bx,te=new Wx(U),F=new ng(B,M,D,J,_,l),be=new $x(B,J,W),$e=new i_(x,ce,W,D),ue=new sg(x,U,ce),ye=new _g(x,U,ce),ce.programs=H.programs,B.capabilities=W,B.extensions=U,B.properties=Z,B.renderLists=ge,B.shadowMap=be,B.state=D,B.info=ce}w!==En&&(V=new bg(w,t.width,t.height,a,s,r));let Te=new ih(B,x);this.xr=Te,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let b=U.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=U.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b!==void 0&&(Se=b,this.setSize(Be,Ve,!1))},this.getSize=function(b){return b.set(Be,Ve)},this.setSize=function(b,X,he=!0){if(Te.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=b,Ve=X,t.width=Math.floor(b*Se),t.height=Math.floor(X*Se),he===!0&&(t.style.width=b+"px",t.style.height=X+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(Be*Se,Ve*Se).floor()},this.setDrawingBufferSize=function(b,X,he){Be=b,Ve=X,Se=he,t.width=Math.floor(b*he),t.height=Math.floor(X*he),this.setViewport(0,0,b,X)},this.setEffects=function(b){if(w===En){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let X=0;X<b.length;X++)if(b[X].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(se)},this.getViewport=function(b){return b.copy(me)},this.setViewport=function(b,X,he,ee){b.isVector4?me.set(b.x,b.y,b.z,b.w):me.set(b,X,he,ee),D.viewport(se.copy(me).multiplyScalar(g()).round())},this.getScissor=function(b){return b.copy(Ke)},this.setScissor=function(b,X,he,ee){b.isVector4?Ke.set(b.x,b.y,b.z,b.w):Ke.set(b,X,he,ee),D.scissor(P.copy(Ke).multiplyScalar(g()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){D.setScissorTest(nt=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,he=!0){let ee=0;if(b){let ne=!1;if(Me!==null){let Fe=Me.texture.format;ne=p.has(Fe)}if(ne){let Fe=Me.texture.type,We=m.has(Fe),Ue=F.getClearColor(),He=F.getClearAlpha(),Je=Ue.r,at=Ue.g,gt=Ue.b;We?(T[0]=Je,T[1]=at,T[2]=gt,T[3]=He,x.clearBufferuiv(x.COLOR,0,T)):(R[0]=Je,R[1]=at,R[2]=gt,R[3]=He,x.clearBufferiv(x.COLOR,0,R))}else ee|=x.COLOR_BUFFER_BIT}X&&(ee|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(ee|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&x.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),K=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",S,!1),F.dispose(),ge.dispose(),te.dispose(),G.dispose(),Z.dispose(),M.dispose(),J.dispose(),O.dispose(),Pe.dispose(),$e.dispose(),H.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",rt),Te.removeEventListener("sessionend",ut),St.stop()};function Qe(b){b.preventDefault(),Dc("WebGLRenderer: Context Lost."),q=!0}function lt(){Dc("WebGLRenderer: Context Restored."),q=!1;let b=ce.autoReset,X=be.enabled,he=be.autoUpdate,ee=be.needsUpdate,ne=be.type;ct(),ce.autoReset=b,be.enabled=X,be.autoUpdate=he,be.needsUpdate=ee,be.type=ne}function S(b){st("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Y(b){let X=b.target;X.removeEventListener("dispose",Y),le(X)}function le(b){ve(b),Z.remove(b)}function ve(b){let X=Z.get(b).programs;X!==void 0&&(X.forEach(function(he){H.releaseProgram(he)}),b.isShaderMaterial&&H.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,he,ee,ne,Fe){X===null&&(X=et);let We=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ue=Yd(b,X,he,ee,ne);D.setMaterial(ee,We);let He=he.index,Je=1;if(ee.wireframe===!0){if(He=O.getWireframeAttribute(he),He===void 0)return;Je=2}let at=he.drawRange,gt=he.attributes.position,Xe=at.start*Je,xt=(at.start+at.count)*Je;Fe!==null&&(Xe=Math.max(Xe,Fe.start*Je),xt=Math.min(xt,(Fe.start+Fe.count)*Je)),He!==null?(Xe=Math.max(Xe,0),xt=Math.min(xt,He.count)):gt!=null&&(Xe=Math.max(Xe,0),xt=Math.min(xt,gt.count));let kt=xt-Xe;if(kt<0||kt===1/0)return;Pe.setup(ne,ee,Ue,he,He);let Rt,At=ue;if(He!==null&&(Rt=y.get(He),At=ye,At.setIndex(Rt)),ne.isMesh)ee.wireframe===!0?(D.setLineWidth(ee.wireframeLinewidth*g()),At.setMode(x.LINES)):At.setMode(x.TRIANGLES);else if(ne.isLine){let ln=ee.linewidth;ln===void 0&&(ln=1),D.setLineWidth(ln*g()),ne.isLineSegments?At.setMode(x.LINES):ne.isLineLoop?At.setMode(x.LINE_LOOP):At.setMode(x.LINE_STRIP)}else ne.isPoints?At.setMode(x.POINTS):ne.isSprite&&At.setMode(x.TRIANGLES);if(ne.isBatchedMesh)if(U.get("WEBGL_multi_draw"))At.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let ln=ne._multiDrawStarts,qe=ne._multiDrawCounts,xn=ne._multiDrawCount,bt=He?y.get(He).bytesPerElement:1,qi=Z.get(ee).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)qi.setValue(x,"_gl_DrawID",cn),At.render(ln[cn]/bt,qe[cn])}else if(ne.isInstancedMesh)At.renderInstances(Xe,kt,ne.count);else if(he.isInstancedBufferGeometry){let ln=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,qe=Math.min(he.instanceCount,ln);At.renderInstances(Xe,kt,qe)}else At.render(Xe,kt)};function xe(b,X,he,ee){K!==null&&b.isNodeMaterial&&K.setObject(ee,b),Ce===!0&&oe.setState(b,he,!1),b.transparent===!0&&b.side===bn&&b.forceSinglePass===!1?(b.side=vn,b.needsUpdate=!0,Wt(b,X,ee),b.side=ii,b.needsUpdate=!0,Wt(b,X,ee),b.side=bn):Wt(b,X,ee)}this.compile=function(b,X,he=null){he===null&&(he=b),K!==null&&K.renderStart(b,X,he),I=te.get(he),I.init(X),A.push(I),he.traverseVisible(function(ne){ne.isLight&&ne.layers.test(X.layers)&&(I.pushLight(ne),ne.castShadow&&I.pushShadow(ne))}),b!==he&&b.traverseVisible(function(ne){ne.isLight&&ne.layers.test(X.layers)&&(I.pushLight(ne),ne.castShadow&&I.pushShadow(ne))}),I.setupLights(),K!==null&&K.updateLights(I.state.lightsArray),ze=this.localClippingEnabled,Ce=oe.init(this.clippingPlanes,ze),Ce===!0&&oe.setGlobalState(this.clippingPlanes,X),K!==null&&be.render(I.state.shadowsArray,he,X);let ee=new Set;return b.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Fe=ne.material;if(Fe)if(Array.isArray(Fe))for(let We=0;We<Fe.length;We++){let Ue=Fe[We];xe(Ue,he,X,ne),ee.add(Ue)}else xe(Fe,he,X,ne),ee.add(Fe)}),I=A.pop(),K!==null&&K.renderEnd(),ee},this.compileAsync=function(b,X,he=null){let ee=this.compile(b,X,he);return new Promise(ne=>{function Fe(){if(ee.forEach(function(We){let He=Z.get(We).currentProgram;(He===void 0||He.isReady())&&ee.delete(We)}),ee.size===0){ne(b);return}setTimeout(Fe,10)}U.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ze=null;function Mt(b){Ze&&Ze(b)}function rt(){St.stop()}function ut(){St.start()}let St=new ud;St.setAnimationLoop(Mt),typeof self!="undefined"&&St.setContext(self),this.setAnimationLoop=function(b){Ze=b,Te.setAnimationLoop(b),b===null?St.stop():St.start()},Te.addEventListener("sessionstart",rt),Te.addEventListener("sessionend",ut),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;K!==null&&K.renderStart(b,X);let he=Te.enabled===!0&&Te.isPresenting===!0,ee=V!==null&&(Me===null||he)&&V.begin(B,Me);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(X),X=Te.getCamera()),b.isScene===!0&&b.onBeforeRender(B,b,X,Me),I=te.get(b,A.length),I.init(X),I.state.textureUnits=G.getTextureUnits(),A.push(I),Re.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ie.setFromArrayCamera(X):_e.setFromProjectionMatrix(Re,Nn,X.reversedDepth),ze=this.localClippingEnabled,Ce=oe.init(this.clippingPlanes,ze),N=ge.get(b,v.length),N.init(),v.push(N),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let We=B.xr.getDepthSensingMesh();We!==null&&zt(We,X,-1/0,B.sortObjects)}zt(b,X,0,B.sortObjects),N.finish(),K!==null&&K.updateLights(I.state.lightsArray),B.sortObjects===!0&&N.sort(Oe,ft),ht=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ht&&F.addToRenderList(N,b),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&oe.beginShadows();let ne=I.state.shadowsArray;if(be.render(ne,b,X),Ce===!0&&oe.endShadows(),(ee&&V.hasRenderPass())===!1){let We=N.opaque,Ue=N.transmissive;if(I.setupLights(),X.isArrayCamera){let He=X.cameras;if(Ue.length>0)for(let Je=0,at=He.length;Je<at;Je++){let gt=He[Je];wn(We,Ue,b,gt)}ht&&F.render(b);for(let Je=0,at=He.length;Je<at;Je++){let gt=He[Je];Kn(N,b,gt,gt.viewport)}}else Ue.length>0&&wn(We,Ue,b,X),ht&&F.render(b),Kn(N,b,X)}Me!==null&&ie===0&&(G.updateMultisampleRenderTarget(Me),G.updateRenderTargetMipmap(Me)),ee&&V.end(B),b.isScene===!0&&b.onAfterRender(B,b,X),Pe.resetDefaultState(),C=-1,$=null,A.pop(),A.length>0?(I=A[A.length-1],G.setTextureUnits(I.state.textureUnits),Ce===!0&&oe.setGlobalState(B.clippingPlanes,I.state.camera)):I=null,v.pop(),v.length>0?N=v[v.length-1]:N=null,K!==null&&K.renderEnd()};function zt(b,X,he,ee){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)he=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)I.pushLight(b),b.castShadow&&I.pushShadow(b);else if(b.isSprite){let We=X.isArrayCamera?Ie:_e;if(!b.frustumCulled||b.intersectsFrustum(We)){ee&&Ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Re);let Ue=J.update(b),He=b.material;He.visible&&N.push(b,Ue,He,he,Ye.z,null,X)}}else if(b.isMesh||b.isLine||b.isPoints){let We=X.isArrayCamera?Ie:_e;if(!b.frustumCulled||b.intersectsFrustum(We)){let Ue=J.update(b),He=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ye.copy(b.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ye.copy(Ue.boundingSphere.center)),Ye.applyMatrix4(b.matrixWorld).applyMatrix4(Re)),Array.isArray(He)){let Je=Ue.groups;for(let at=0,gt=Je.length;at<gt;at++){let Xe=Je[at],xt=He[Xe.materialIndex];xt&&xt.visible&&N.push(b,Ue,xt,he,Ye.z,Xe,X)}}else He.visible&&N.push(b,Ue,He,he,Ye.z,null,X)}}}let Fe=b.children;for(let We=0,Ue=Fe.length;We<Ue;We++)zt(Fe[We],X,he,ee)}function Kn(b,X,he,ee){let{opaque:ne,transmissive:Fe,transparent:We}=b;I.setupLightsView(he),Ce===!0&&oe.setGlobalState(B.clippingPlanes,he),ee&&D.viewport(se.copy(ee)),ne.length>0&&Mn(ne,X,he),Fe.length>0&&Mn(Fe,X,he),We.length>0&&Mn(We,X,he),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function wn(b,X,he,ee){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[ee.id]===void 0){let Xe=U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[ee.id]=new Xt(1,1,{generateMipmaps:!0,type:Xe?on:En,minFilter:Vn,samples:Math.max(4,W.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Fe=I.state.transmissionRenderTarget[ee.id],We=ee.viewport||se;Fe.setSize(We.z*B.transmissionResolutionScale,We.w*B.transmissionResolutionScale);let Ue=B.getRenderTarget(),He=B.getActiveCubeFace(),Je=B.getActiveMipmapLevel();B.setRenderTarget(Fe),B.getClearColor(ae),we=B.getClearAlpha(),we<1&&B.setClearColor(16777215,.5),B.clear(),ht&&F.render(he);let at=B.toneMapping;B.toneMapping=si;let gt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),I.setupLightsView(ee),Ce===!0&&oe.setGlobalState(B.clippingPlanes,ee),Mn(b,he,ee),G.updateMultisampleRenderTarget(Fe),G.updateRenderTargetMipmap(Fe),U.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let xt=0,kt=X.length;xt<kt;xt++){let Rt=X[xt],{object:At,geometry:ln,material:qe,group:xn}=Rt;if(qe.side===bn&&At.layers.test(ee.layers)){let bt=qe.side;qe.side=vn,qe.needsUpdate=!0,Fn(At,he,ee,ln,qe,xn),qe.side=bt,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(G.updateMultisampleRenderTarget(Fe),G.updateRenderTargetMipmap(Fe))}B.setRenderTarget(Ue,He,Je),B.setClearColor(ae,we),gt!==void 0&&(ee.viewport=gt),B.toneMapping=at}function Mn(b,X,he){let ee=X.isScene===!0?X.overrideMaterial:null;for(let ne=0,Fe=b.length;ne<Fe;ne++){let We=b[ne],{object:Ue,geometry:He,group:Je}=We,at=We.material;at.allowOverride===!0&&ee!==null&&(at=ee),Ue.layers.test(he.layers)&&Fn(Ue,X,he,He,at,Je)}}function Fn(b,X,he,ee,ne,Fe){K!==null&&ne.isNodeMaterial&&K.setObject(b,ne),b.onBeforeRender(B,X,he,ee,ne,Fe),b.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ne.onBeforeRender(B,X,he,ee,b,Fe),ne.transparent===!0&&ne.side===bn&&ne.forceSinglePass===!1?(ne.side=vn,ne.needsUpdate=!0,B.renderBufferDirect(he,X,ee,ne,b,Fe),ne.side=ii,ne.needsUpdate=!0,B.renderBufferDirect(he,X,ee,ne,b,Fe),ne.side=bn):B.renderBufferDirect(he,X,ee,ne,b,Fe),b.onAfterRender(B,X,he,ee,ne,Fe)}function On(b){let X=0;for(let he of b)he.texture!==null&&X++;return X}function Wt(b,X,he){X.isScene!==!0&&(X=et);let ee=Z.get(b),ne=I.state.lights,Fe=I.state.shadowsArray,We=ne.state.version,Ue=H.getParameters(b,ne.state,Fe,X,he,I.state.lightProbeGridArray),He=H.getProgramCacheKey(Ue),Je=ee.programs;ee.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,ee.fog=X.fog;let at=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ee.envMap=M.get(b.envMap||ee.environment,at),ee.envMapRotation=ee.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,Je===void 0&&(b.addEventListener("dispose",Y),Je=new Map,ee.programs=Je,ee.programVariants=new Map);let gt=Je.get(He);if(gt!==void 0){if(ee.currentProgram===gt&&ee.lightsStateVersion===We)return _h(b,Ue),gt}else Ue.uniforms=H.getUniforms(b),K!==null&&b.isNodeMaterial&&K.build(b,he,Ue),b.onBeforeCompile(Ue,B),gt=H.acquireProgram(Ue,He),Je.set(He,gt),ee.uniforms=Ue.uniforms;let Xe=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Xe.clippingPlanes=oe.uniform),_h(b,Ue),ee.needsLights=$d(b),ee.lightsStateVersion=We,ee.needsLights&&(Xe.ambientLightColor.value=ne.state.ambient,Xe.lightProbe.value=ne.state.probe,Xe.sunLights.value=ne.state.sun,Xe.sunLightShadows.value=ne.state.sunShadow,Xe.directionalLights.value=ne.state.directional,Xe.directionalLightShadows.value=ne.state.directionalShadow,Xe.spotLights.value=ne.state.spot,Xe.spotLightShadows.value=ne.state.spotShadow,Xe.rectAreaLights.value=ne.state.rectArea,Xe.ltc_1.value=ne.state.rectAreaLTC1,Xe.ltc_2.value=ne.state.rectAreaLTC2,Xe.pointLights.value=ne.state.point,Xe.pointLightShadows.value=ne.state.pointShadow,Xe.hemisphereLights.value=ne.state.hemi,Xe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Xe.sunShadowCascade.value=ne.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ne.state.spotLightMatrix,Xe.spotLightMap.value=ne.state.spotLightMap,Xe.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=On(I.state.lightProbeGridArray),ee.currentProgram=gt,ee.uniformsList=null,gt}function gn(b,X,he,ee,ne){let Fe=Z.get(b),We=Fe.currentProgram.id+","+ee+","+ne,Ue=Fe.programVariants.get(We);return Ue===void 0?(Ue=Wt(b,X,he),Fe.programVariants.set(We,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=ee,Fe.toneMapping=ne),Ue}function ai(b){if(b.uniformsList===null){let X=b.currentProgram.getUniforms();b.uniformsList=Ws.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function _h(b,X){let he=Z.get(b);he.outputColorSpace=X.outputColorSpace,he.batching=X.batching,he.batchingColor=X.batchingColor,he.instancing=X.instancing,he.instancingColor=X.instancingColor,he.instancingMorph=X.instancingMorph,he.skinning=X.skinning,he.morphTargets=X.morphTargets,he.morphNormals=X.morphNormals,he.morphColors=X.morphColors,he.morphTargetsCount=X.morphTargetsCount,he.numClippingPlanes=X.numClippingPlanes,he.numIntersection=X.numClipIntersection,he.vertexAlphas=X.vertexAlphas,he.vertexTangents=X.vertexTangents,he.toneMapping=X.toneMapping}function Yd(b,X,he,ee,ne){X.isScene!==!0&&(X=et),G.resetTextureUnits();let Fe=X.fog,We=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?X.environment:null,Ue=Me===null?B.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:pt.workingColorSpace,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Je=M.get(ee.envMap||We,He),at=ee.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,gt=!!he.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Xe=!!he.morphAttributes.position,xt=!!he.morphAttributes.normal,kt=!!he.morphAttributes.color,Rt=si;ee.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Rt=B.toneMapping);let At=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,ln=At!==void 0?At.length:0,qe=Z.get(ee),xn=I.state.lights;if(Ce===!0&&(ze===!0||b!==$)){let Nt=b===$&&ee.id===C;oe.setState(ee,b,Nt)}let bt=!1,qi=!1;ee.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==xn.state.version||ne.isBatchedMesh&&qe.batching===!1||!ne.isBatchedMesh&&qe.batching===!0||ne.isBatchedMesh&&qe.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&qe.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&qe.instancing===!1||!ne.isInstancedMesh&&qe.instancing===!0||ne.isSkinnedMesh&&qe.skinning===!1||!ne.isSkinnedMesh&&qe.skinning===!0||ne.isInstancedMesh&&qe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&qe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&qe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&qe.instancingMorph===!1&&ne.morphTexture!==null||qe.envMap!==Je||ee.fog===!0&&qe.fog!==Fe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==oe.numPlanes||qe.numIntersection!==oe.numIntersection)||qe.vertexAlphas!==at||qe.vertexTangents!==gt||qe.morphTargets!==Xe||qe.morphNormals!==xt||qe.morphColors!==kt||qe.morphTargetsCount!==ln||qe.numLightProbeGrids!==On(I.state.lightProbeGridArray)?bt=!0:(qe.outputColorSpace!==Ue||qe.toneMapping!==Rt)&&(qi=!0):(bt=!0,qe.__version=ee.version);let cn=qe.currentProgram;(bt===!0||qi===!0)&&(cn=qi===!0?gn(ee,X,ne,Ue,Rt):Wt(ee,X,ne),K&&ee.isNodeMaterial&&K.onUpdateProgram(ee,cn,qe));let xo=!1,Ei=!1,Yi=!1,yt=cn.getUniforms(),tn=qe.uniforms;if(D.useProgram(cn.program)&&(xo=!0,Ei=!0,Yi=!0),ee.id!==C&&(C=ee.id,Ei=!0),xo||$!==b){D.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),yt.setValue(x,"projectionMatrix",b.projectionMatrix),yt.setValue(x,"viewMatrix",b.matrixWorldInverse);let $t=yt.map.cameraPosition;$t!==void 0&&$t.setValue(x,it.setFromMatrixPosition(b.matrixWorld)),W.logarithmicDepthBuffer&&yt.setValue(x,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(x,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,Ei=!0,Yi=!0)}if(qe.needsLights&&(xn.state.sunShadowMap.length>0&&yt.setValue(x,"sunShadowMap",xn.state.sunShadowMap,G),xn.state.directionalShadowMap.length>0&&yt.setValue(x,"directionalShadowMap",xn.state.directionalShadowMap,G),xn.state.spotShadowMap.length>0&&yt.setValue(x,"spotShadowMap",xn.state.spotShadowMap,G),xn.state.pointShadowMap.length>0&&yt.setValue(x,"pointShadowMap",xn.state.pointShadowMap,G)),ne.isSkinnedMesh){yt.setOptional(x,ne,"bindMatrix"),yt.setOptional(x,ne,"bindMatrixInverse");let Nt=ne.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),yt.setValue(x,"boneTexture",Nt.boneTexture,G))}ne.isBatchedMesh&&(yt.setOptional(x,ne,"batchingTexture"),yt.setValue(x,"batchingTexture",ne._matricesTexture,G),yt.setOptional(x,ne,"batchingIdTexture"),yt.setValue(x,"batchingIdTexture",ne._indirectTexture,G),yt.setOptional(x,ne,"batchingColorTexture"),ne._colorsTexture!==null&&yt.setValue(x,"batchingColorTexture",ne._colorsTexture,G));let Bn=he.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&pe.update(ne,he,cn),(Ei||qe.receiveShadow!==ne.receiveShadow)&&(qe.receiveShadow=ne.receiveShadow,yt.setValue(x,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&X.environment!==null&&(tn.envMapIntensity.value=X.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=r_()),Ei){if(yt.setValue(x,"toneMappingExposure",B.toneMappingExposure),qe.needsLights&&Zd(tn,Yi),Fe&&ee.fog===!0&&Q.refreshFogUniforms(tn,Fe),Q.refreshMaterialUniforms(tn,ee,Se,Ve,I.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Nt=E,$t=0;for(let li of I.state.lightProbeGridArray)li.texture!==null&&(Nt.textures[$t]=li.texture,Nt.min[$t]=li.boundingBox.min,Nt.max[$t]=li.boundingBox.max,Nt.resolution[$t]=li.resolution,$t++);for(let li in Nt)Nt[li].length=$t;tn.probesSH.value=Nt.textures,tn.probesMin.value=Nt.min,tn.probesMax.value=Nt.max,tn.probesResolution.value=Nt.resolution}Ws.upload(x,ai(qe),tn,G)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ws.upload(x,ai(qe),tn,G),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(x,"center",ne.center),yt.setValue(x,"modelViewMatrix",ne.modelViewMatrix),yt.setValue(x,"normalMatrix",ne.normalMatrix),yt.setValue(x,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Nt=ee.uniformsGroups;for(let $t=0,li=Nt.length;$t<li;$t++){let vh=Nt[$t];$e.update(vh,cn),$e.bind(vh,cn)}}return cn}function Zd(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.sunLights.needsUpdate=X,b.sunLightShadows.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function $d(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return Me},this.setRenderTargetTextures=function(b,X,he){let ee=Z.get(b);ee.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Z.get(b.texture).__webglTexture=X,Z.get(b.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:he,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){let he=Z.get(b);he.__webglFramebuffer=X,he.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,he=0){Me=b,de=X,ie=he;let ee=null,ne=!1,Fe=!1;if(b){let Ue=Z.get(b);if(Ue.__useDefaultFramebuffer!==void 0){D.bindFramebuffer(x.FRAMEBUFFER,Ue.__webglFramebuffer),se.copy(b.viewport),P.copy(b.scissor),Ne=b.scissorTest,D.viewport(se),D.scissor(P),D.setScissorTest(Ne),C=-1;return}else if(Ue.__webglFramebuffer===void 0)G.setupRenderTarget(b);else if(Ue.__hasExternalTextures)G.rebindTextures(b,Z.get(b.texture).__webglTexture,Z.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let at=b.depthTexture;if(Ue.__boundDepthTexture!==at){if(at!==null&&Z.has(at)&&(b.width!==at.image.width||b.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(b)}}let He=b.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Fe=!0);let Je=Z.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Je[X])?ee=Je[X][he]:ee=Je[X],ne=!0):b.samples>0&&G.useMultisampledRTT(b)===!1?ee=Z.get(b).__webglMultisampledFramebuffer:Array.isArray(Je)?ee=Je[he]:ee=Je,se.copy(b.viewport),P.copy(b.scissor),Ne=b.scissorTest}else se.copy(me).multiplyScalar(Se).floor(),P.copy(Ke).multiplyScalar(Se).floor(),Ne=nt;if(he!==0&&(ee=re),D.bindFramebuffer(x.FRAMEBUFFER,ee)&&D.drawBuffers(b,ee),D.viewport(se),D.scissor(P),D.setScissorTest(Ne),ne){let Ue=Z.get(b.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,he)}else if(Fe){let Ue=X;for(let He=0;He<b.textures.length;He++){let Je=Z.get(b.textures[He]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+He,Je.__webglTexture,he,Ue)}}else if(b!==null&&he!==0){let Ue=Z.get(b.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Ue.__webglTexture,he)}C=-1};function yh(b){let X=Z.get(b);return(X.__readFormat!==b.format||X.__readType!==b.type)&&(X.__readFormat=b.format,X.__readType=b.type,X.__formatReadable=W.textureFormatReadable(b.format),X.__typeReadable=W.textureTypeReadable(b.type)),X}this.readRenderTargetPixels=function(b,X,he,ee,ne,Fe,We,Ue=0){if(!(b&&b.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Z.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(He=He[We],Array.isArray(He)&&(He=He[0])),He){D.bindFramebuffer(x.FRAMEBUFFER,He);try{let Je=b.textures[Ue],at=Je.format,gt=Je.type;b.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+Ue);let Xe=yh(Je);if(Xe.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-ee&&he>=0&&he<=b.height-ne&&x.readPixels(X,he,ee,ne,Ae.convert(at),Ae.convert(gt),Fe)}finally{let Je=Me!==null?Z.get(Me).__webglFramebuffer:null;D.bindFramebuffer(x.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(b,X,he,ee,ne,Fe,We,Ue=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Z.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(He=He[We],Array.isArray(He)&&(He=He[0])),He)if(X>=0&&X<=b.width-ee&&he>=0&&he<=b.height-ne){D.bindFramebuffer(x.FRAMEBUFFER,He);let Je=b.textures[Ue],at=Je.format,gt=Je.type;b.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+Ue);let Xe=yh(Je);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,xt),x.bufferData(x.PIXEL_PACK_BUFFER,Fe.byteLength,x.STREAM_READ),x.readPixels(X,he,ee,ne,Ae.convert(at),Ae.convert(gt),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null);let kt=Me!==null?Z.get(Me).__webglFramebuffer:null;D.bindFramebuffer(x.FRAMEBUFFER,kt);let Rt=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await Du(x,Rt,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,xt),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,Fe),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(xt),x.deleteSync(Rt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,he=0){let ee=Math.pow(2,-he),ne=Math.floor(b.image.width*ee),Fe=Math.floor(b.image.height*ee),We=X!==null?X.x:0,Ue=X!==null?X.y:0;G.setTexture2D(b,0),x.copyTexSubImage2D(x.TEXTURE_2D,he,0,0,We,Ue,ne,Fe),D.unbindTexture()},this.copyTextureToTexture=function(b,X,he=null,ee=null,ne=0,Fe=0){let We,Ue,He,Je,at,gt,Xe,xt,kt,Rt=b.isCompressedTexture?b.mipmaps[Fe]:b.image;if(he!==null)We=he.max.x-he.min.x,Ue=he.max.y-he.min.y,He=he.isBox3?he.max.z-he.min.z:1,Je=he.min.x,at=he.min.y,gt=he.isBox3?he.min.z:0;else{let yt=Math.pow(2,-ne);We=Math.floor(Rt.width*yt),Ue=Math.floor(Rt.height*yt),b.isDataArrayTexture?He=Rt.depth:b.isData3DTexture?He=Math.floor(Rt.depth*yt):He=1,Je=0,at=0,gt=0}ee!==null?(Xe=ee.x,xt=ee.y,kt=ee.z):(Xe=0,xt=0,kt=0);let At=Ae.convert(X.format),ln=Ae.convert(X.type),qe;X.isData3DTexture?(G.setTexture3D(X,0),qe=x.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(G.setTexture2DArray(X,0),qe=x.TEXTURE_2D_ARRAY):(G.setTexture2D(X,0),qe=x.TEXTURE_2D),D.activeTexture(x.TEXTURE0),D.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(x.UNPACK_ALIGNMENT,X.unpackAlignment);let xn=D.getParameter(x.UNPACK_ROW_LENGTH),bt=D.getParameter(x.UNPACK_IMAGE_HEIGHT),qi=D.getParameter(x.UNPACK_SKIP_PIXELS),cn=D.getParameter(x.UNPACK_SKIP_ROWS),xo=D.getParameter(x.UNPACK_SKIP_IMAGES);D.pixelStorei(x.UNPACK_ROW_LENGTH,Rt.width),D.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Rt.height),D.pixelStorei(x.UNPACK_SKIP_PIXELS,Je),D.pixelStorei(x.UNPACK_SKIP_ROWS,at),D.pixelStorei(x.UNPACK_SKIP_IMAGES,gt);let Ei=b.isDataArrayTexture||b.isData3DTexture,Yi=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){let yt=Z.get(b),tn=Z.get(X),Bn=Z.get(yt.__renderTarget),Nt=Z.get(tn.__renderTarget);D.bindFramebuffer(x.READ_FRAMEBUFFER,Bn.__webglFramebuffer),D.bindFramebuffer(x.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let $t=0;$t<He;$t++)Ei&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Z.get(b).__webglTexture,ne,gt+$t),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Z.get(X).__webglTexture,Fe,kt+$t)),x.blitFramebuffer(Je,at,Je+We,at+Ue,Xe,xt,Xe+We,xt+Ue,x.DEPTH_BUFFER_BIT,x.NEAREST);D.bindFramebuffer(x.READ_FRAMEBUFFER,null),D.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(ne!==0||b.isRenderTargetTexture||Z.has(b)){let yt=Z.get(b),tn=Z.get(X);D.bindFramebuffer(x.READ_FRAMEBUFFER,z),D.bindFramebuffer(x.DRAW_FRAMEBUFFER,j);for(let Bn=0;Bn<He;Bn++)Ei?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,yt.__webglTexture,ne,gt+Bn):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,yt.__webglTexture,ne),Yi?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,tn.__webglTexture,Fe,kt+Bn):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,tn.__webglTexture,Fe),ne!==0?x.blitFramebuffer(Je,at,Je+We,at+Ue,Xe,xt,Xe+We,xt+Ue,x.COLOR_BUFFER_BIT,x.NEAREST):Yi?x.copyTexSubImage3D(qe,Fe,Xe,xt,kt+Bn,Je,at,We,Ue):x.copyTexSubImage2D(qe,Fe,Xe,xt,Je,at,We,Ue);D.bindFramebuffer(x.READ_FRAMEBUFFER,null),D.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else Yi?b.isDataTexture||b.isData3DTexture?x.texSubImage3D(qe,Fe,Xe,xt,kt,We,Ue,He,At,ln,Rt.data):X.isCompressedArrayTexture?x.compressedTexSubImage3D(qe,Fe,Xe,xt,kt,We,Ue,He,At,Rt.data):x.texSubImage3D(qe,Fe,Xe,xt,kt,We,Ue,He,At,ln,Rt):b.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,Fe,Xe,xt,We,Ue,At,ln,Rt.data):b.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,Fe,Xe,xt,Rt.width,Rt.height,At,Rt.data):x.texSubImage2D(x.TEXTURE_2D,Fe,Xe,xt,We,Ue,At,ln,Rt);D.pixelStorei(x.UNPACK_ROW_LENGTH,xn),D.pixelStorei(x.UNPACK_IMAGE_HEIGHT,bt),D.pixelStorei(x.UNPACK_SKIP_PIXELS,qi),D.pixelStorei(x.UNPACK_SKIP_ROWS,cn),D.pixelStorei(x.UNPACK_SKIP_IMAGES,xo),Fe===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&x.generateMipmap(qe),D.unbindTexture()},this.initRenderTarget=function(b){Z.get(b).__webglFramebuffer===void 0&&G.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?G.setTextureCube(b,0):b.isData3DTexture?G.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?G.setTexture2DArray(b,0):G.setTexture2D(b,0),D.unbindTexture()},this.resetState=function(){de=0,ie=0,Me=null,D.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var qs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},o_=new rs(-1,1,1,-1,0,1),rh=class extends Ft{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}},a_=new rh,ki=class{constructor(e){this._mesh=new fe(a_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,o_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ys=class extends In{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Si.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ki(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ao=class extends In{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xl=class extends In{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var _l=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ys(qs),this.copyPass.material.blending=yi,this.timer=new Hr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ao!==void 0&&(o instanceof ao?n=!0:o instanceof xl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yl=class extends In{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new je}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Sd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zs=class i extends In{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,o,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Xt(r,o,{type:on,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Xt(r,o,{type:on,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Sd;this.highPassUniforms=Si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Si.clone(qs.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:qs.vertexShader,fragmentShader:qs.fragmentShader,premultipliedAlpha:!0,blending:Vr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new Kt,this._fsQuad=new ki(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Zs.BlurDirectionX=new Ee(1,0);Zs.BlurDirectionY=new Ee(0,1);var lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var vl=class extends In{constructor(){super(),this.isOutputPass=!0,this.uniforms=Si.clone(lo.uniforms),this.material=new Os({name:lo.name,uniforms:this.uniforms,vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader}),this._fsQuad=new ki(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===as?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bd={ja:{title:"\u5FC3\u970A\u30C9\u30ED\u30FC\u30F3",subtitle:`\u5730\u56F3\u304B\u3089\u6D88\u3048\u305F\u6751\u3078\u3001\u30C9\u30ED\u30FC\u30F3\u3092\u98DB\u3070\u3059\u3002
\u884C\u304D\u306F\u3088\u3044\u3088\u3044\u3001\u5E30\u308A\u306F\u3053\u308F\u3044\u3002`,playtime:"\u7D0410\u5206 \u30FB \u30C9\u30ED\u30FC\u30F3\u3067\u5FC3\u970A\u30B9\u30DD\u30C3\u30C8\u3092\u5DE1\u308B\u3001\u4E00\u4EBA\u79F0\u30DB\u30E9\u30FC",controlsPC:"WASD \u79FB\u52D5\uFF08\u898B\u3066\u3044\u308B\u65B9\u3078\u98DB\u3076\uFF09 \u30FB \u30DE\u30A6\u30B9 \u898B\u56DE\u3059 \u30FB Shift \u9AD8\u901F \u30FB Space/C \u4E0A\u6607\u30FB\u4E0B\u964D \u30FB \u30AF\u30EA\u30C3\u30AF \u64AE\u5F71 \u30FB E \u8ABF\u3079\u308B\u30FB\u62FE\u3046 \u30FB H \u30D2\u30F3\u30C8",controlsTouch:"\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u79FB\u52D5\uFF08\u7AEF\u307E\u3067\u5012\u3059\u3068\u9AD8\u901F\uFF09 \u30FB \u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059 \u30FB \u300C\u64AE\u308B\u300D\u3067\u64AE\u5F71 \u30FB \u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D",start:"\u98DB\u3070\u3059",lang:"English",hint:"\u30D2\u30F3\u30C8",settings:"\u8A2D\u5B9A",sound:"\u97F3",clickToPlay:"\u30AF\u30EA\u30C3\u30AF\u3067\u518D\u958B",noWebgl:"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F3D\u8868\u793A\uFF08WebGL\uFF09\u304C\u4F7F\u3048\u307E\u305B\u3093\u3002",noWebglFix:"PC\u306EChrome\u306A\u3089\u300C\u8A2D\u5B9A &gt; \u30B7\u30B9\u30C6\u30E0\u300D\u306E\u300C\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u304C\u4F7F\u7528\u53EF\u80FD\u306A\u5834\u5408\u306F\u4F7F\u7528\u3059\u308B\u300D\u3092\u30AA\u30F3\u306B\u3057\u3066\u3001Chrome\u3092\u518D\u8D77\u52D5\u3059\u308B\u3068\u904A\u3079\u308B\u3053\u3068\u304C\u591A\u3044\u3067\u3059\u3002\u307B\u304B\u306E\u30D6\u30E9\u30A6\u30B6\u306B\u3082\u300C\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u300D\u306E\u8A2D\u5B9A\u304C\u3042\u308A\u307E\u3059\u3002",sens:"\u8996\u70B9\u306E\u611F\u5EA6",fov:"\u8996\u91CE\u89D2",quality:"\u753B\u8CEA",qHigh:"\u9AD8",qLow:"\u8EFD\u91CF",shake:"\u63FA\u308C",on:"\u30AA\u30F3",off:"\u30AA\u30D5",close:"\u9589\u3058\u308B",fly:"\u98DB\u3073\u65B9",flyLook:"\u898B\u3066\u3044\u308B\u65B9\u3078",flyLevel:"\u6C34\u5E73\uFF0B\u4E0A\u4E0B\u30DC\u30BF\u30F3",btn:{shoot:"\u64AE\u308B",use:"\u8ABF\u3079\u308B",up:"\u25B2",down:"\u25BC"},hud:{photos:"\u5199\u771F",walk:"\u5F92\u6B69",drone:"\u6A5F\u4F53",to:"\u30C9\u30ED\u30FC\u30F3\u307E\u3067",hold:"\u5FC3\u970A\u5199\u771F",phone:"\u30B9\u30DE\u30DB"},intro:`\u4E03\u3064\u6751\u3002\u4E09\u5341\u5E74\u524D\u3001\u5730\u56F3\u304B\u3089\u6D88\u3048\u305F\u6751\u3002
\u65E7\u9053\u306E\u30C8\u30F3\u30CD\u30EB\u306E\u5148\u3078\u3001\u30C9\u30ED\u30FC\u30F3\u3092\u98DB\u3070\u3059\u3002`,howPC:`WASD \u3067\u898B\u3066\u3044\u308B\u65B9\u3078\u98DB\u3076\u3002Shift \u3067\u9AD8\u901F\u3001Space/C \u3067\u4E0A\u4E0B\u3002
\u30AF\u30EA\u30C3\u30AF\u3067\u64AE\u5F71\u3002\u3076\u3064\u304B\u308A\u3059\u304E\u308B\u3068\u843D\u3061\u308B\u3002`,howTouch:`\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u98DB\u3076\uFF08\u7AEF\u307E\u3067\u5012\u3059\u3068\u9AD8\u901F\uFF09\u3002\u753B\u9762\u3092\u306A\u305E\u308B\u3068\u898B\u56DE\u3059\u3002
\u300C\u64AE\u308B\u300D\u3067\u64AE\u5F71\u3002\u3076\u3064\u304B\u308A\u3059\u304E\u308B\u3068\u843D\u3061\u308B\u3002`,fence:`\u30C8\u30F3\u30CD\u30EB\u306E\u5165\u53E3\u306B\u30D5\u30A7\u30F3\u30B9\u3002\u53F3\u4E0A\u306B\u3001\u306D\u3058\u66F2\u304C\u3063\u305F\u7834\u308C\u76EE\u304C\u3042\u308B\u3002
\u3086\u3063\u304F\u308A\u306A\u3089\u3001\u304F\u3050\u308C\u305D\u3046\u3060\u3002`,tunnel:"\u30C8\u30F3\u30CD\u30EB\u306B\u5165\u3063\u305F\u3002\u2026\u2026\u3046\u3057\u308D\u3067\u3001\u706F\u308A\u304C\u3064\u3044\u305F\u3002",collapse:`\u5929\u4E95\u304C\u5D29\u308C\u3066\u3001\u9053\u304C\u3075\u3055\u304C\u3063\u3066\u3044\u308B\u3002
\u53F3\u4E0A\u306E\u3001\u5929\u4E95\u304E\u308F\u306B\u9699\u9593\u3002`,pastCollapse:"\u304F\u3050\u308A\u629C\u3051\u305F\u3002\u51FA\u53E3\u306E\u5411\u3053\u3046\u306B\u3001\u6751\u304C\u898B\u3048\u308B\u3002",village:`\u4E03\u3064\u6751\u3002\u9752\u767D\u3044\u706B\u306E\u7389\u304C\u4E09\u3064\u3001\u6D6E\u304B\u3093\u3067\u3044\u308B\u3002
\u3042\u306E\u4E0B\u306B\u3001\u306A\u306B\u304B\u3044\u308B\u3002\u9AD8\u3044\u3068\u3053\u308D\u304B\u3089\u898B\u6E21\u3059\u3068\u3044\u3044\u3002`,tower:`\u706B\u306E\u898B\u6AD3\u306E\u3066\u3063\u307A\u3093\u3002\u6751\u3058\u3085\u3046\u304C\u898B\u3048\u308B\u3002
\u706B\u306E\u7389\u306F\u3001\u5BB6\u306E\u4E2D\u3068\u3001\u4E95\u6238\u3068\u3001\u8535\u306E\u4E0A\u3002`,house1:"\u4ECF\u9593\u306B\u5165\u3063\u305F\u3002\u58C1\u306E\u907A\u5F71\u304C\u2026\u2026\u3053\u3063\u3061\u3092\u5411\u3044\u3066\u3044\u306A\u304B\u3063\u305F\u304B\u3002",well:"\u4E95\u6238\u306E\u5E95\u3002\u898B\u4E0A\u3052\u308B\u3068\u3001\u4E38\u3044\u591C\u7A7A\u3002",kura:"\u8535\u306E\u4E2D\u3002\u4EBA\u5F62\u304C\u4E26\u3093\u3067\u3044\u308B\u3002",torii:"\u9CE5\u5C45\u304C\u8FD1\u3044\u3002\u30AB\u30E1\u30E9\u306B\u30CE\u30A4\u30BA\u304C\u8D70\u308B\u3002",lit1:`\u9053\u3070\u305F\u306E\u63D0\u706F\u306B\u3001\u3072\u3068\u308A\u3067\u306B\u706F\u304C\u3068\u3082\u3063\u305F\u3002
\u706B\u306E\u7389\u306F\u3001\u3042\u3068\u4E8C\u3064\u3002`,lit2:"\u63D0\u706F\u304C\u307E\u305F\u706F\u3063\u305F\u3002\u3042\u3068\u4E00\u3064\u3002",final:`\u63D0\u706F\u306E\u706F\u308A\u304C\u3001\u795E\u793E\u307E\u3067\u7D9A\u3044\u3066\u3044\u308B\u3002
\u9CE5\u5C45\u306E\u4E0B\u306B\u3001\u3060\u308C\u304B\u7ACB\u3063\u3066\u3044\u308B\u3002\u2026\u2026\u8089\u773C\u3067\u306F\u898B\u3048\u306A\u3044\u3002\u64AE\u308C\u3002`,hit2:"\u6A5F\u4F53\u306B\u50B7\u3002\u307E\u3060\u98DB\u3079\u308B\u3002",hit1:"\u6A5F\u4F53\u640D\u50B7\u3002\u6B21\u306B\u3076\u3064\u304B\u308C\u3070\u3001\u843D\u3061\u308B\u3002",crash:"\u589C\u843D\u3057\u305F\u3002",slid:"\u5C4B\u6839\u306E\u4E0A\u304B\u3089\u3001\u5730\u9762\u3078\u6ED1\u308A\u843D\u3061\u305F\u3002",walkStart:`\u30C9\u30ED\u30FC\u30F3\u304C\u843D\u3061\u305F\u3002\u61D0\u4E2D\u96FB\u706F\u3092\u6301\u3063\u3066\u3001\u3072\u3068\u308A\u3067\u62FE\u3044\u306B\u884C\u304F\u3002
\u753B\u9762\u306E\u4E0B\u306B\u3001\u30C9\u30ED\u30FC\u30F3\u307E\u3067\u306E\u8DDD\u96E2\u304C\u51FA\u308B\u3002`,walkStart_house1:`\u30C9\u30ED\u30FC\u30F3\u306F\u4ECF\u9593\u306E\u4E2D\u306B\u843D\u3061\u305F\u3002
\u7834\u308C\u305F\u969C\u5B50\u304B\u3089\u3001\u624B\u3092\u4F38\u3070\u305B\u3070\u5C4A\u304D\u305D\u3046\u3060\u3002`,walkStart_house2:"\u30C9\u30ED\u30FC\u30F3\u306F\u7E01\u5074\u306E\u5BB6\u306B\u843D\u3061\u305F\u3002\u6B69\u3044\u3066\u62FE\u3044\u306B\u884C\u304F\u3002",walkStart_towerTop:"\u30C9\u30ED\u30FC\u30F3\u306F\u706B\u306E\u898B\u6AD3\u306E\u4E0A\u3002\u306F\u3057\u3054\u3092\u767B\u3063\u3066\u53D6\u3063\u3066\u304F\u308B\u3057\u304B\u306A\u3044\u3002",walkStart_well:`\u30C9\u30ED\u30FC\u30F3\u306F\u4E95\u6238\u306E\u5E95\u306B\u843D\u3061\u305F\u3002
\u91E3\u74F6\u306E\u30D0\u30B1\u30C4\u3067\u3001\u3059\u304F\u3044\u4E0A\u3052\u3089\u308C\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u3002`,walkStart_kura:`\u30C9\u30ED\u30FC\u30F3\u306F\u8535\u306E\u4E2D\u3002\u6249\u306B\u306F\u9320\u524D\u3002
\u5E8A\u304E\u308F\u306E\u901A\u6C17\u53E3\u304B\u3089\u3001\u8155\u3092\u5165\u308C\u3066\u5F15\u304D\u5BC4\u305B\u308B\u3002`,walkTunnel:"\u30C8\u30F3\u30CD\u30EB\u306E\u4E2D\u306F\u3001\u61D0\u4E2D\u96FB\u706F\u3060\u3051\u304C\u983C\u308A\u3060\u3002",relaunch:"\u30C9\u30ED\u30FC\u30F3\u3092\u62FE\u3063\u305F\u3002\u3053\u3053\u304B\u3089\u3001\u3082\u3046\u4E00\u5EA6\u98DB\u3070\u3059\u3002",escape:`\u5199\u3063\u305F\u3002\u2015\u2015\u3053\u3063\u3061\u3092\u898B\u3066\u3044\u308B\u3002
\u8ECA\u307E\u3067\u3001\u9003\u3052\u308D\u3002`,escapeWalk:`\u30B9\u30DE\u30DB\u306B\u5199\u3063\u305F\u3002\u2015\u2015\u3053\u3063\u3061\u3092\u898B\u3066\u3044\u308B\u3002
\u8D70\u308C\u3002\u8ECA\u307E\u3067\u3002`,caughtDrone:`\u8FFD\u3044\u3064\u304B\u308C\u305F\u3002\u30C9\u30ED\u30FC\u30F3\u304C\u843D\u3061\u308B\u3002
\u3042\u308C\u306F\u3001\u3059\u3053\u3057\u96E2\u308C\u3066\u3044\u3063\u305F\u3002`,caughtWalk:`\u2026\u2026\u6C17\u304C\u3064\u304F\u3068\u3001\u8ECA\u306E\u305D\u3070\u306B\u7ACB\u3063\u3066\u3044\u305F\u3002
\u30C9\u30ED\u30FC\u30F3\u306F\u3001\u307E\u3060\u6751\u306B\u3042\u308B\u3002`,phoneLost:`\u2026\u2026\u6C17\u304C\u3064\u304F\u3068\u3001\u8ECA\u306E\u305D\u3070\u306B\u7ACB\u3063\u3066\u3044\u305F\u3002
\u30B9\u30DE\u30DB\u306E\u5199\u771F\u306F\u3001\u771F\u3063\u9ED2\u306B\u306A\u3063\u3066\u3044\u305F\u3002\u9CE5\u5C45\u3078\u3001\u3082\u3046\u4E00\u5EA6\u3002`,arrive:"\u8ECA\u306B\u305F\u3069\u308A\u7740\u3044\u305F\u3002",radio:"\u30E9\u30B8\u30AA\u3060\u3002\u3056\u3042\u3056\u3042\u3068\u3001\u96D1\u97F3\u3060\u3051\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002",radio2:`\u30E9\u30B8\u30AA\u304B\u3089\u3001\u5C0F\u3055\u306A\u58F0\u3002
\u300C\u2026\u2026\u304A\u304B\u3048\u308A\u306A\u3055\u3044\u3002\u3053\u3093\u3069\u306F\u3001\u3061\u3083\u3093\u3068\u304B\u3048\u3063\u3066\u306D\u300D`,prompt:{pick_ground:"\u30C9\u30ED\u30FC\u30F3\u3092\u62FE\u3046",pick_house1:"\u7834\u308C\u305F\u969C\u5B50\u304B\u3089\u624B\u3092\u4F38\u3070\u3059",pick_house2:"\u7E01\u5074\u306B\u4E0A\u304C\u3063\u3066\u62FE\u3046",pick_towerTop:"\u306F\u3057\u3054\u3092\u767B\u3063\u3066\u53D6\u3063\u3066\u304F\u308B",pick_well:"\u91E3\u74F6\u3067\u30C9\u30ED\u30FC\u30F3\u3092\u3059\u304F\u3044\u4E0A\u3052\u308B",pick_kura:"\u901A\u6C17\u53E3\u306B\u8155\u3092\u5165\u308C\u3066\u5F15\u304D\u5BC4\u305B\u308B",fence:"\u30D5\u30A7\u30F3\u30B9\u3092\u4E57\u308A\u8D8A\u3048\u308B",rubble:"\u304C\u308C\u304D\u306E\u9699\u9593\u3092\u9019\u3063\u3066\u304F\u3050\u308B",needDrone:"\u5199\u771F\u306F\u30C9\u30ED\u30FC\u30F3\u306E\u4E2D\u3060",radio:"\u30E9\u30B8\u30AA\u3092\u805E\u304F",bell:"\u534A\u9418\u3092\u9CF4\u3089\u3059"},cap:{butsuma:"\u4ECF\u58C7\u306E\u524D\u306B\u3001\u3060\u308C\u304B\u5EA7\u3063\u3066\u3044\u308B\u3002",well:"\u4E95\u6238\u306E\u3075\u3061\u304B\u3089\u3001\u305F\u304F\u3055\u3093\u306E\u982D\u304C\u306E\u305E\u3044\u3066\u3044\u308B\u3002",kura:"\u4EBA\u5F62\u304C\u3001\u4E8C\u4F53\u591A\u3044\u3002\u68DA\u306E\u524D\u306B\u3001\u5973\u306E\u5B50\u3002",hands:"\u30C8\u30F3\u30CD\u30EB\u306E\u58C1\u306B\u3001\u624B\u306E\u3042\u3068\u3002",tunnelChild:"\u30C8\u30F3\u30CD\u30EB\u306E\u5965\u306B\u3001\u5B50\u3069\u3082\u3002",busstop:"\u30D0\u30B9\u505C\u3067\u3001\u3060\u308C\u304B\u5F85\u3063\u3066\u3044\u308B\u3002",bell:"\u534A\u9418\u306E\u305D\u3070\u306B\u3001\u767D\u3044\u7389\u3002",engawa:"\u7E01\u5074\u306B\u3001\u3072\u3068\u308A\u5EA7\u3063\u3066\u3044\u308B\u3002",jizo:"\u304A\u5730\u8535\u3055\u307E\u304C\u3001\u4E03\u4F53\u3002",masks:"\u72D0\u306E\u9762\u306E\u3046\u3057\u308D\u306B\u3001\u9854\u3002",portalTop:"\u30C8\u30F3\u30CD\u30EB\u306E\u4E0A\u306B\u3001\u3060\u308C\u304B\u7ACB\u3063\u3066\u3044\u308B\u3002",hidden:"\u306A\u306B\u304B\u3001\u5199\u3063\u3066\u3044\u308B\u3002",again:"\u307E\u305F\u3001\u5199\u3063\u3066\u3044\u308B\u3002",nothing:"\u2026\u2026\u306A\u306B\u3082\u5199\u3063\u3066\u3044\u306A\u3044\u3002",ghost:"\u9CE5\u5C45\u306E\u4E0B\u306B\u3001\u767D\u3044\u7740\u7269\u306E\u5973\u3002",rear:"\u5F8C\u90E8\u5EA7\u5E2D\u306B\u3001\u3060\u308C\u304B\u4E57\u3063\u3066\u3044\u308B\u3002"},hints:{fence:"\u30D5\u30A7\u30F3\u30B9\u306E\u53F3\u4E0A\u306E\u7834\u308C\u76EE\u3078\u3002\u30AD\u30FC\u3092\u77ED\u304F\u62BC\u3059\uFF08\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u5C11\u3057\u5012\u3059\uFF09\u3068\u3001\u3086\u3063\u304F\u308A\u9032\u3081\u308B\u3002\u58C1\u304E\u308F\u3067\u306F\u6A5F\u4F53\u304C\u81EA\u52D5\u3067\u6E1B\u901F\u3057\u307E\u3059\u3002",collapse:"\u5D29\u308C\u305F\u5834\u6240\u306F\u3001\u53F3\u4E0A\u306E\u5929\u4E95\u304E\u308F\u306B\u9699\u9593\u3002\u4E0A\u6607\uFF08Space\uFF0F\u898B\u4E0A\u3052\u3066\u524D\u9032\uFF09\u3057\u3066\u304B\u3089\u3001\u307E\u3063\u3059\u3050\u3002",village:"\u706B\u306E\u898B\u6AD3\u306B\u767B\u308B\u3068\u3001\u4E09\u3064\u306E\u706B\u306E\u7389\u306E\u5834\u6240\u304C\u898B\u3048\u308B\u3002\u5199\u771F\u306F\u30AF\u30EA\u30C3\u30AF\uFF08\u30B9\u30DE\u30DB\u306F\u300C\u64AE\u308B\u300D\uFF09\u3002\u30CE\u30A4\u30BA\u304C\u5F37\u3044\u65B9\u306B\u3001\u306A\u306B\u304B\u3044\u308B\u3002",butsuma:"\u30FB\u4ECF\u9593\uFF1A\u9053\u306B\u9762\u3057\u305F\u969C\u5B50\u306E\u7834\u308C\u76EE\u304B\u3089\u3001\u4E2D\u3078\u3002\u5965\u306E\u4ECF\u58C7\u306E\u524D\u3092\u64AE\u308B\u3002",well:"\u30FB\u4E95\u6238\uFF1A\u771F\u4E0A\u304B\u3089\u898B\u4E0B\u308D\u3057\u3066\u64AE\u308B\u304B\u3001\u5E95\u307E\u3067\u964D\u308A\u3066\u771F\u4E0A\u3092\u64AE\u308B\u3002",kura:"\u30FB\u8535\uFF1A\u5357\u5074\u306E\u5E8A\u304E\u308F\u306E\u901A\u6C17\u53E3\u304B\u3001\u5317\u306E\u683C\u5B50\u7A93\u304B\u3089\u3002\u5965\u306E\u68DA\u3092\u64AE\u308B\u3002",final:"\u63D0\u706F\u306E\u7D9A\u304F\u5148\u3001\u795E\u793E\u306E\u9CE5\u5C45\u306E\u4E0B\u3092\u64AE\u308B\u3002\u8FD1\u3065\u304D\u3059\u304E\u306A\u3044\u3053\u3068\u3002",escape:"\u8ECA\u307E\u3067\u623B\u308B\u3002\u3042\u308C\u306F\u898B\u3048\u3066\u3044\u308B\u3042\u3044\u3060\u901F\u3044\u3002\u5EFA\u7269\u3084\u6728\u306E\u9670\u306B\u5165\u3063\u3066\u3001\u8996\u7DDA\u3092\u5207\u3063\u3066\u3002\u30C8\u30F3\u30CD\u30EB\u306E\u30D5\u30A7\u30F3\u30B9\u3068\u5D29\u308C\u305F\u5834\u6240\u306F\u3001\u6765\u305F\u3068\u304D\u306E\u9699\u9593\u3092\u3002",walk:"\u30C9\u30ED\u30FC\u30F3\u307E\u3067\u6B69\u304F\uFF08Shift\uFF0F\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u5012\u3057\u304D\u308B\u3068\u8D70\u308B\uFF09\u3002\u8FD1\u304F\u3067 E\uFF08\u30B9\u30DE\u30DB\u306F\u300C\u8ABF\u3079\u308B\u300D\uFF09\u3002\u30D5\u30A7\u30F3\u30B9\u3068\u304C\u308C\u304D\u306E\u524D\u3067\u3082 E\u3002",walk_house1:"\u4ECF\u9593\u306E\u3001\u9053\u306B\u9762\u3057\u305F\u969C\u5B50\u306E\u7834\u308C\u76EE\u306E\u524D\u3078\u3002\u305D\u3053\u3067 E\u3002",walk_house2:"\u7E01\u5074\u306E\u5BB6\u306E\u3001\u9053\u5074\u3078\u3002\u305D\u3053\u3067 E\u3002",walk_towerTop:"\u706B\u306E\u898B\u6AD3\u306E\u306F\u3057\u3054\u306E\u4E0B\u3078\u3002\u305D\u3053\u3067 E\u3002",walk_well:"\u4E95\u6238\u306E\u3001\u91E3\u74F6\u306E\u5074\u3078\u3002\u305D\u3053\u3067 E\u3002",walk_kura:"\u8535\u306E\u3001\u9053\u5074\u306E\u5E8A\u304E\u308F\u306E\u901A\u6C17\u53E3\u306E\u524D\u3078\u3002\u305D\u3053\u3067 E\u3002",walkEscape:"\u30B9\u30DE\u30DB\u306E\u5199\u771F\u3092\u6301\u3063\u305F\u307E\u307E\u3001\u8ECA\u307E\u3067\u8D70\u308C\u3002\u898B\u3089\u308C\u3066\u3044\u308B\u3042\u3044\u3060\u306F\u3001\u8FFD\u3063\u3066\u304F\u308B\u3002",done:"\u2026\u2026"},ending:{title:"\u5E30\u3063\u3066\u304D\u305F\u3002",lines:["\u3053\u306E\u5B50\u306E\u4E03\u3064\u306E \u304A\u795D\u3044\u306B","\u304A\u672D\u3092\u7D0D\u3081\u306B \u53C2\u308A\u307E\u3059\u3002","\u2015\u2015\u5F8C\u90E8\u5EA7\u5E2D\u306E\u5B50\u306F\u3001\u3046\u3061\u307E\u3067\u3064\u3044\u3066\u304F\u308B\u3089\u3057\u3044\u3002"],time:"\u98DB\u884C\u6642\u9593",photos:"\u5199\u771F",crashes:"\u589C\u843D",album:"\u30A2\u30EB\u30D0\u30E0",zero:"\u7121\u589C\u843D",walk:"\u5F92\u6B69\u3067\u5E30\u9084",all:"\u5168\u90E8\u64AE\u3063\u305F",support:"\u6C17\u306B\u5165\u3063\u305F\u3089\u3001itch.io \u3067\u306E\u6295\u3052\u92AD\u3067\u6B21\u306E\u7BB1\u5EAD\u3092\u5FDC\u63F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",prev:"NIGHT DIORAMA 01\u300E\u591C\u306E\u7406\u79D1\u5BA4\u300F\u30FB02\u300E\u6708\u306E\u5B66\u6821\u300F\u30FB03\u300E\u30B4\u30FC\u30B9\u30C8\u30C8\u30ED\u30C3\u30B3\u300F\u3082\u904A\u3079\u307E\u3059\u3002",again:"\u3082\u3046\u4E00\u5EA6\u98DB\u3070\u3059",song:"\u753B\u9762\u306E\u308F\u3089\u3079\u3046\u305F\u306E\u8A5E\u306F\u300C\u901A\u308A\u3083\u3093\u305B\u300D\uFF08\u4F5C\u8005\u4E0D\u8A73\u30FB\u30D1\u30D6\u30EA\u30C3\u30AF\u30C9\u30E1\u30A4\u30F3\uFF09\u3088\u308A\u3002\u65CB\u5F8B\u306F\u3053\u306E\u30B2\u30FC\u30E0\u306E\u30AA\u30EA\u30B8\u30CA\u30EB\u3067\u3059\u3002"}},en:{title:"Haunt Drone",subtitle:`Fly a drone into a village wiped off the map.
Getting in is easy. Getting back is not.`,playtime:"About 10 minutes \xB7 first-person horror, haunted spots by drone",controlsPC:"WASD move (flies where you look) \xB7 Mouse look \xB7 Shift fast \xB7 Space/C up/down \xB7 Click photo \xB7 E inspect/pick up \xB7 H hint",controlsTouch:'Stick at the bottom left moves (push to the edge to go fast) \xB7 drag anywhere to look \xB7 "Shoot" takes a photo \xB7 "Use" when the white dot becomes a ring',start:"Launch",lang:"\u65E5\u672C\u8A9E",hint:"Hint",settings:"Settings",sound:"Sound",clickToPlay:"Click to resume",noWebgl:"This browser can\u2019t show 3D (WebGL).",noWebglFix:"On a PC with Chrome, go to Settings &gt; System, turn on \u201CUse graphics acceleration when available\u201D, then restart Chrome. Other browsers have a similar \u201Chardware acceleration\u201D setting.",sens:"Look sensitivity",fov:"Field of view",quality:"Quality",qHigh:"High",qLow:"Light",shake:"Shake",on:"On",off:"Off",close:"Close",fly:"Flying",flyLook:"Where I look",flyLevel:"Level + up/down",btn:{shoot:"Shoot",use:"Use",up:"\u25B2",down:"\u25BC"},hud:{photos:"Photos",walk:"On foot",drone:"Drone",to:"to drone",hold:"Spirit photo",phone:"phone"},intro:`Nanatsu Village. It vanished from the maps thirty years ago.
You send the drone through the old tunnel.`,howPC:`WASD flies where you look. Shift is fast, Space/C go up and down.
Click takes a photo. Hit things too often and it falls.`,howTouch:`The stick at the bottom left flies where you look (push to the edge to go fast). Drag the screen to look.
"Shoot" takes a photo. Hit things too often and it falls.`,fence:`A fence across the tunnel mouth. Top right, the mesh is torn and bent.
Go slowly and you can slip through.`,tunnel:"Inside the tunnel. \u2026Behind you, a lamp just came on.",collapse:`The roof has caved in and blocks the way.
There is a gap high up on the right, under the ceiling.`,pastCollapse:"Through. Past the far end, a village.",village:`Nanatsu Village. Three pale fireballs hang in the air.
Something is under each of them. Get up high to look around.`,tower:`The top of the fire tower. You can see the whole village.
The fireballs: inside a house, over the well, over the storehouse.`,house1:"The altar room. The portraits on the wall\u2026 were they facing this way before?",well:"The bottom of the well. Look up: a round piece of night sky.",kura:"Inside the storehouse. A row of dolls.",torii:"The torii is close. Noise runs across the feed.",lit1:`A lantern by the path lit itself.
Two fireballs left.`,lit2:"More lanterns lit. One left.",final:`The lanterns now lead all the way to the shrine.
Someone stands under the torii. \u2026You cannot see her with your eyes. Take the photo.`,hit2:"The drone is scratched. It still flies.",hit1:"Drone damaged. One more hit and it falls.",crash:"Crashed.",slid:"It slid off the roof onto the ground.",walkStart:`The drone went down. Take the flashlight and fetch it, alone.
The distance to it shows at the bottom.`,walkStart_house1:`The drone fell inside the altar room.
You could reach in through the torn shoji.`,walkStart_house2:"The drone fell into the house with the open veranda. Walk over and get it.",walkStart_towerTop:"The drone is up on the fire tower. You will have to climb the ladder.",walkStart_well:`The drone fell down the well.
Maybe you can scoop it up with the bucket.`,walkStart_kura:`The drone is inside the storehouse. The door is padlocked.
Reach in through the vent at floor level.`,walkTunnel:"In the tunnel, the flashlight is all you have.",relaunch:"Got the drone. Launching again from here.",escape:`She is in the picture. \u2014 She is looking at you.
Get back to the car.`,escapeWalk:`She is on your phone. \u2014 She is looking at you.
Run. To the car.`,caughtDrone:`She caught it. The drone is going down.
She has drifted away, a little.`,caughtWalk:`\u2026You find yourself standing by the car.
The drone is still in the village.`,phoneLost:`\u2026You find yourself standing by the car.
The photo on your phone has gone black. Back to the torii.`,arrive:"You made it to the car.",radio:"A radio. Only static.",radio2:`A small voice from the radio.
"\u2026Welcome back. Make sure you go home properly this time."`,prompt:{pick_ground:"Pick up the drone",pick_house1:"Reach in through the torn shoji",pick_house2:"Climb onto the veranda and get it",pick_towerTop:"Climb the ladder and fetch it",pick_well:"Scoop it up with the bucket",pick_kura:"Reach in through the vent",fence:"Climb over the fence",rubble:"Crawl through the rubble",needDrone:"The photo is in the drone",radio:"Listen to the radio",bell:"Ring the fire bell"},cap:{butsuma:"Someone is kneeling before the altar.",well:"Heads, peering over the rim of the well.",kura:"Two dolls too many. A girl by the shelf.",hands:"Handprints on the tunnel wall.",tunnelChild:"A child, deep in the tunnel.",busstop:"Someone waiting at the bus stop.",bell:"A white orb by the fire bell.",engawa:"Someone sitting on the veranda.",jizo:"Seven jiz\u014D statues.",masks:"A face behind the fox masks.",portalTop:"Someone standing on top of the tunnel.",hidden:"Something is in the picture.",again:"Still there.",nothing:"\u2026Nothing in the picture.",ghost:"A woman in white, under the torii.",rear:"Someone is in the back seat."},hints:{fence:"Head for the tear at the top right of the fence. Tap the keys (or tilt the stick a little) to creep. Near walls the drone slows itself.",collapse:"The gap is high on the right, under the ceiling. Climb first (Space, or look up and fly), then go straight.",village:'From the fire tower you can see where the three fireballs are. Click (or "Shoot") to take a photo. Where the noise is strong, something is there.',butsuma:"\xB7 Altar room: fly in through the tear in the shoji facing the path. Photograph the altar at the back.",well:"\xB7 Well: shoot straight down from above it, or fly to the bottom and shoot straight up.",kura:"\xB7 Storehouse: in through the floor vent on the path side or the lattice window on the north. Photograph the back shelf.",final:"Follow the lanterns and photograph the torii at the shrine. Do not get too close.",escape:"Back to the car. She is fast while she can see you: break her line of sight behind houses and trees. Use the same gaps in the fence and the rubble.",walk:'Walk to the drone (Shift, or the stick pushed all the way, to run). Press E near it (on phones, "Use"). E also works at the fence and the rubble.',walk_house1:"Go to the torn shoji facing the path and press E.",walk_house2:"Go to the path side of the veranda house and press E.",walk_towerTop:"Go to the foot of the fire tower ladder and press E.",walk_well:"Go to the bucket side of the well and press E.",walk_kura:"Go to the floor vent on the path side of the storehouse and press E.",walkEscape:"Keep the photo on your phone and run to the car. She follows while she can see you.",done:"\u2026"},ending:{title:"You made it back.",lines:[`"For this child's seventh birthday,`,'I go to offer a charm."',"\u2014 The child in the back seat seems to be coming home with you."],time:"Flight time",photos:"Photos",crashes:"Crashes",album:"Album",zero:"No crashes",walk:"Came back on foot",all:"Got every photo",support:"If you liked it, a tip on itch.io helps the next diorama get made.",prev:'NIGHT DIORAMA 01 "After School Lab", 02 "Moon School" and 03 "Ghost Trolley" are out too.',again:"Fly again",song:'The nursery rhyme lines are from "Toryanse" (traditional, public domain). The melody is original to this game.'}}};var Ml=class{constructor(){this.ctx=null,this.muted=!1,this.song0={on:!1,intense:!1,next:0,i:0}}init(){if(this.ctx){this.ctx.resume();return}let e=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext);if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(t.destination);let n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=6,n.connect(this.master),this.bus=t.createGain(),this.bus.connect(n),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(2.6),this.verbIn=t.createGain(),this.verbIn.gain.value=.2,this.verbIn.connect(this.verb),this.verb.connect(n),this.dry=t.createGain(),this.dry.connect(this.bus),this.dry.connect(this.verbIn),this.noiseBuf=this.noiseBuffer(2),this.rotorLoop(),this.staticLoop(),this.ghostLoop(),this.ambience(),this.timer=setInterval(()=>this.tickSong(),60)}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.85,this.ctx.currentTime,.05)}impulse(e){let t=this.ctx,n=Math.floor(t.sampleRate*e),s=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r);for(let a=0;a<n;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/n,3)}return s}noiseBuffer(e){let t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;return n}env(e,t,n,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(s,2e-4),t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+r)}tone(e,t,n,s=.1,r=0,o=null,a=null){if(!this.ctx)return;let l=this.ctx.currentTime+r,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=t,c.frequency.setValueAtTime(e,l),o&&c.frequency.exponentialRampToValueAtTime(o,l+n),this.env(h,l,.008,s,n),c.connect(h).connect(a||this.dry),c.start(l),c.stop(l+n+.05)}noise(e,t,n=.1,s=0,r="lowpass",o=1,a=.005,l=null){if(!this.ctx)return;let c=this.ctx.currentTime+s,h=this.ctx.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;let f=this.ctx.createBiquadFilter();f.type=r,f.frequency.value=t,f.Q.value=o;let u=this.ctx.createGain();this.env(u,c,a,n,e),h.connect(f).connect(u).connect(l||this.dry),h.start(c,Math.random()),h.stop(c+e+.1)}panner(e=2,t=1.2,n=!1){let s=this.ctx.createPanner();return s.panningModel=n?"HRTF":"equalpower",s.distanceModel="inverse",s.refDistance=e,s.rolloffFactor=t,s}setPos(e,t,n=0){let s=this.ctx.currentTime;e.positionX?(e.positionX.setTargetAtTime(t.x,s,.03),e.positionY.setTargetAtTime(t.y+n,s,.03),e.positionZ.setTargetAtTime(t.z,s,.03)):e.setPosition(t.x,t.y+n,t.z)}rotorLoop(){let e=this.ctx;this.rotorP=this.panner(1.5,1.4),this.rotorG=e.createGain(),this.rotorG.gain.value=0,this.rotorF=e.createBiquadFilter(),this.rotorF.type="bandpass",this.rotorF.frequency.value=900,this.rotorF.Q.value=.9,this.rotorO=[0,7,-5].map(o=>{let a=e.createOscillator();return a.type="sawtooth",a.frequency.value=190,a.detune.value=o,a.connect(this.rotorF),a.start(),a});let t=e.createOscillator();t.frequency.value=38;let n=e.createGain();n.gain.value=.35;let s=e.createGain();s.gain.value=.65,t.connect(n).connect(s.gain),t.start();let r=e.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0,this.airF=e.createBiquadFilter(),this.airF.type="bandpass",this.airF.frequency.value=1400,this.airF.Q.value=.6,this.airG=e.createGain(),this.airG.gain.value=.25,r.connect(this.airF).connect(this.airG).connect(s),r.start(),this.rotorF.connect(s),s.connect(this.rotorG).connect(this.rotorP).connect(this.dry),this.rotorLfo=t}staticLoop(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;let n=e.createBiquadFilter();n.type="highpass",n.frequency.value=1800,this.staticG=e.createGain(),this.staticG.gain.value=0;let s=e.createOscillator();s.type="square",s.frequency.value=13;let r=e.createGain();r.gain.value=.5;let o=e.createGain();o.gain.value=.5,s.connect(r).connect(o.gain),s.start(),t.connect(n).connect(o).connect(this.staticG).connect(this.bus),t.start();let a=e.createOscillator();a.type="sine",a.frequency.value=50,this.humG=e.createGain(),this.humG.gain.value=0,a.connect(this.humG).connect(this.bus),a.start()}ghostLoop(){let e=this.ctx;this.gP=this.panner(3,1.1,!0),this.ghostG=e.createGain(),this.ghostG.gain.value=0;let t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;let n=e.createBiquadFilter();n.type="bandpass",n.frequency.value=520,n.Q.value=3,t.connect(n).connect(this.ghostG),this.gOsc=[174.6,185,261.6].map(s=>{let r=e.createOscillator();r.type="sine",r.frequency.value=s;let o=e.createGain();return o.gain.value=.16,r.connect(o).connect(this.ghostG),r.start(),r}),this.ghostG.connect(this.gP).connect(this.dry),t.start()}ambience(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=420,this.windG=e.createGain(),this.windG.gain.value=.05;let s=e.createOscillator();s.frequency.value=.07;let r=e.createGain();r.gain.value=180,s.connect(r).connect(n.frequency),s.start(),t.connect(n).connect(this.windG).connect(this.dry),t.start();let o=e.createOscillator();o.type="sine",o.frequency.value=4300;let a=e.createOscillator();a.type="square",a.frequency.value=22;let l=e.createGain();l.gain.value=.004,this.bugG=e.createGain(),this.bugG.gain.value=0,a.connect(l).connect(this.bugG.gain),o.connect(this.bugG).connect(this.dry),o.start(),a.start()}listener(e,t){if(!this.ctx)return;let n=this.ctx.listener,s=this.ctx.currentTime;n.positionX?(n.positionX.setTargetAtTime(e.x,s,.02),n.positionY.setTargetAtTime(e.y,s,.02),n.positionZ.setTargetAtTime(e.z,s,.02),n.forwardX.setTargetAtTime(t.x,s,.02),n.forwardY.setTargetAtTime(t.y,s,.02),n.forwardZ.setTargetAtTime(t.z,s,.02),n.upY.value=1):(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,t.y,t.z,0,1,0))}motor(e){if(!this.ctx)return;let t=this.ctx.currentTime;e?this.tone(120,"sawtooth",.6,.03,0,240):(this.rotorO.forEach(n=>n.frequency.setTargetAtTime(60,t,.4)),this.tone(200,"sawtooth",1.2,.02,0,50))}rotor(e,t,n,s){if(!this.ctx)return;let r=this.ctx.currentTime;this.setPos(this.rotorP,e);let o=175+t*16;n&&this.rotorO.forEach(a=>a.frequency.setTargetAtTime(o,r,.12)),this.rotorLfo.frequency.setTargetAtTime(n?34+t*3:8,r,.2),this.rotorG.gain.setTargetAtTime(n?.055+t*.006:s?.03:0,r,n?.1:.5),this.airF.frequency.setTargetAtTime(1100+t*120,r,.1)}interference(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.staticG.gain.setTargetAtTime(e>.05?e*e*.09:0,t,.1),this.humG.gain.setTargetAtTime(e*.03,t,.2)}space(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.verbIn.gain.setTargetAtTime(e===2?.75:e===1?.4:.16,t,.4),this.windG.gain.setTargetAtTime(e===2?.015:.05,t,.8),this.bugG.gain.setTargetAtTime(e===0?.004:0,t,.8)}ghostOn(e){this.ctx&&this.ghostG.gain.setTargetAtTime(e?.45:0,this.ctx.currentTime,e?.5:.3)}ghostAt(e,t){if(!this.ctx)return;let n=this.ctx.currentTime;this.setPos(this.gP,e,1.6);let s=1+Math.sin(n*2.1)*.025;this.gOsc.forEach((r,o)=>r.frequency.setTargetAtTime([174.6,185,261.6][o]*s*(t<8?.96:1),n,.2))}song(e,t=!1){this.song0.on=e,this.song0.intense=t,this.ctx&&e&&(this.song0.next=Math.max(this.song0.next,this.ctx.currentTime+.3))}tickSong(){let e=this.ctx,t=this.song0;if(!e||!t.on)return;let n=[[7,1],[7,1],[8,1],[7,1],[5,2],[1,1],[0,1],[1,2],[5,1],[7,1],[5,1],[1,1],[0,3],[12,1],[12,1],[8,1],[7,1],[8,2],[7,1],[5,1],[7,2],[5,1],[1,1],[0,1],[-4,1],[0,3]],s=t.intense?.34:.5;for(;t.next<e.currentTime+.25;){let[r,o]=n[t.i%n.length],a=t.intense?Math.sin(t.i*1.3)*30:0,l=329.6*Math.pow(2,(r+a/100)/12),c=t.next-e.currentTime;this.tone(l,"triangle",1.3,t.intense?.04:.028,c),this.tone(l*2.005,"sine",.5,.01,c),this.noise(.04,l*3,.012,c,"bandpass",6),t.i%4===0&&this.tone(l/2,"sine",1.6,.012,c),t.next+=s*o,t.i++}}click(){this.tone(900,"square",.03,.03)}bump(e){this.noise(.12,500,.12*e+.03),this.tone(90,"sine",.12,.08*e),this.noise(.05,3200,.04*e,.02,"bandpass",3)}crash(e){this.noise(.3,900,.32,0,"bandpass",1),this.tone(70,"sine",.35,.2),[.05,.11,.2].forEach(t=>this.noise(.05,4200,.12,t,"bandpass",4)),e&&(this.tone(900,"square",.9,.04,.1,120),this.noise(1.4,700,.06,.2,"bandpass",2,.1))}shutter(e){if(e){this.noise(.06,3e3,.12,0,"bandpass",3),this.tone(1500,"sine",.05,.04,.05);return}this.noise(.03,5e3,.12,0,"highpass",1),this.noise(.04,2400,.1,.07,"bandpass",4),this.tone(2200,"sine",.08,.02,.1)}reveal(e){if(e){[207.7,220,311.1,329.6].forEach((t,n)=>{this.tone(t,"sine",3.2,.03,n*.18),this.tone(t*2.01,"sine",2,.008,n*.18)}),this.noise(2.2,900,.03,0,"bandpass",5,.6);return}this.tone(1244,"sine",.9,.025),this.tone(1318,"sine",.7,.015,.04)}lanterns(){[0,.25,.5].forEach((e,t)=>{this.noise(.5,700+t*200,.05,e,"bandpass",2,.05),this.tone(330*(1+t*.25),"sine",1.4,.02,e+.1)})}lampOn(){this.tone(100,"square",.06,.02),this.noise(.05,4e3,.03,0,"bandpass",5),this.tone(120,"sawtooth",.8,.008,.05)}lampOff(){this.noise(.1,2500,.05,0,"bandpass",4),this.tone(200,"sine",.3,.02,0,60)}wail(){this.tone(523,"sine",2.2,.05,0,311),this.tone(554,"sine",2,.03,.15,330),this.noise(2,900,.05,0,"bandpass",5,.3)}caught(){this.noise(1.5,250,.22,0,"lowpass",1,.03),this.tone(110,"sine",1.8,.07,0,55),this.tone(185,"sine",1.6,.03,.1,92)}step(e,t){this.noise(.06,t?900:600,e?.07:.045,0,"bandpass",1.5),t&&this.noise(.03,3e3,.015,.01,"bandpass",6)}pick(){this.noise(.15,1800,.06,0,"bandpass",3),this.tone(660,"sine",.12,.03,.1)}fence(){[0,.18,.4,.65].forEach(e=>{this.noise(.12,1500,.07,e,"bandpass",8),this.tone(420+Math.random()*80,"triangle",.2,.015,e)})}rubble(){[0,.3,.7,1.1].forEach(e=>this.noise(.25,300+Math.random()*300,.09,e,"lowpass",1))}bell(){[0,1.6].forEach(e=>{[349,698.5,1047,1397].forEach((t,n)=>this.tone(t*(1+n*.003),"sine",3.5-n*.6,.05/(n+1),e))})}creak(){this.tone(90+Math.random()*40,"sawtooth",.6,.018,0,140),this.noise(.4,1200,.02,0,"bandpass",10)}village(){this.tone(110,"sine",4,.03,0,104),this.tone(164.8,"sine",4,.015,.4,155)}radio(e){this.noise(1.6,2200,.06,0,"bandpass",2,.05),e?[0,.5,1,1.4].forEach((t,n)=>this.tone([392,349,330,311][n],"sine",.45,.025,t+.3)):[.4,.9].forEach(t=>this.tone(660,"sine",.15,.015,t))}};var Ot=new k(0,0,16),oh=new k(0,1.32,14.5),Js=new k(1.55,0,15.6),wt={z0:0,z1:-60,half:2.8,wallTop:2.4},co=new k(0,0,-133),l_=()=>typeof document!="undefined"&&document.createElement;function Yn(i,e,t,n){if(!l_())return null;let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new br(s);return r.colorSpace=nn,n&&(r.wrapS=r.wrapT=Rs,r.repeat.set(n[0],n[1])),r.magFilter=Gt,r.minFilter=Vn,r}var $s=7,De=()=>($s=$s*16807%2147483647,($s-1)/2147483646);function Ed(i,e={}){$s=7;let t=!!e.lowSpec,n=new Et;i.add(n);let s={root:n,boxes:[],regions:[],spirits:[],lanterns:[],tunnelLamps:[],lightSources:[],portraits:[],wisps:[],interact:[],hidden:[]},r=new Map,o=(g,x={})=>{let L=g+JSON.stringify(x);if(!x.map&&r.has(L))return r.get(L);let U=new rn({color:g,roughness:.92,metalness:0,flatShading:!0,...x});return x.map||r.set(L,U),U},a=(g,x=n)=>(g.castShadow=!0,g.receiveShadow=!0,x.add(g),g);function l(g,x,L,U,W,D,ce,Z={}){let G=null;return ce&&(G=new fe(new Ge(U-g,W-x,D-L),ce),G.position.set((g+U)/2,(x+W)/2,(L+D)/2),a(G,Z.parent)),Z.col!==!1&&s.boxes.push({x0:g,y0:x,z0:L,x1:U,y1:W,z1:D,los:Z.los!==!1,tag:Z.tag||""}),G}let c=(g,x,L,U,W,D)=>{let ce=new fe(g,x);return ce.position.set(L,U,W),a(ce,D)};i.background=new je(329484),i.fog=new xr(461328,.034);let h=new Br(6123417,1314828,.55);n.add(h);let f=new kr(10466559,.42);f.position.set(-30,60,-40),f.target.position.set(0,0,-90),n.add(f),n.add(f.target),s.hemi=h,s.moon=f;let u=new fe(new Ds(4,18),new Kt({color:14673663,fog:!1}));u.position.set(-70,95,-190),u.lookAt(0,0,-60),n.add(u);{let g=new Ft,x=260,L=new Float32Array(x*3);for(let U=0;U<x;U++){let W=De()*Math.PI*2,D=.25+De()*1.1,ce=260;L[U*3]=Math.cos(W)*Math.cos(D)*ce,L[U*3+1]=Math.sin(D)*ce,L[U*3+2]=Math.sin(W)*Math.cos(D)*ce-60}g.setAttribute("position",new Sn(L,3)),n.add(new es(g,new Di({color:12568808,size:1.6,sizeAttenuation:!1,fog:!1})))}let d=-70,_=70,w=-165,p=45,m={x:-6,z:-104,half:.6};s.well=m;let T=Yn(700,1050,(g,x,L)=>{let U=Z=>(Z-d)/(_-d)*x,W=Z=>(p-Z)/(p-w)*L,D=x/(_-d);g.fillStyle="#1c2a1a",g.fillRect(0,0,x,L);for(let Z=0;Z<9e3;Z++){let G=30+De()*30;g.fillStyle=`rgb(${G*.7|0},${G|0},${G*.55|0})`,g.fillRect(De()*x,De()*L,2+De()*3,2+De()*3)}g.fillStyle="#2b2d30",g.fillRect(U(-3.2),W(45),6.4*D,45*D),g.fillStyle="#34342f",g.fillRect(U(-2.8),W(0),5.6*D,60*D),g.fillStyle="#8c8a74";for(let Z=40;Z>1;Z-=4)g.fillRect(U(-.08),W(Z),.16*D,2*D);for(let Z=0;Z<2600;Z++){let G=40+De()*25;g.fillStyle=`rgb(${G},${G},${G-4})`,g.fillRect(U(-2.8+De()*5.6),W(-De()*60),2,2)}let ce="#4a3f2e";g.fillStyle=ce,g.fillRect(U(-1.7),W(-60),3.4*D,70*D),g.fillRect(U(-1.7),W(-80.2),10.5*D,2.2*D),g.fillRect(U(-10),W(-86.8),8.5*D,2.2*D),g.fillRect(U(-7),W(-101.5),6*D,2*D),g.fillRect(U(1.5),W(-116.9),11.8*D,2*D),g.fillStyle="#5a5850",g.fillRect(U(-5),W(-126),10*D,20*D);for(let Z=0;Z<3e3;Z++){let G=70+De()*40;g.fillStyle=`rgb(${G},${G-4},${G-12})`,g.fillRect(U(-5+De()*10),W(-126-De()*20),2,2)}for(let Z=0;Z<2500;Z++){let G=60+De()*30;g.fillStyle=`rgb(${G},${G*.82|0},${G*.6|0})`,g.fillRect(U(-1.7+De()*3.4),W(-60-De()*70),2,2)}});{let g=new Ui;g.moveTo(d,-p),g.lineTo(_,-p),g.lineTo(_,-w),g.lineTo(d,-w),g.lineTo(d,-p);let x=new Ni,L=m.half;x.moveTo(m.x-L,-m.z-L),x.lineTo(m.x-L,-m.z+L),x.lineTo(m.x+L,-m.z+L),x.lineTo(m.x+L,-m.z-L),x.lineTo(m.x-L,-m.z-L),g.holes.push(x);let U=new Ur(g),W=U.attributes.position,D=U.attributes.uv;for(let G=0;G<W.count;G++){let M=W.getX(G),y=W.getY(G);W.setXYZ(G,M,0,-y),D.setXY(G,(M-d)/(_-d),1-(p+y)/(p-w))}let ce=U.index;for(let G=0;G<ce.count;G+=3){let M=ce.getX(G+1);ce.setX(G+1,ce.getX(G+2)),ce.setX(G+2,M)}U.computeVertexNormals();let Z=new fe(U,o(16777215,{map:T,color:T?16777215:2765604}));Z.receiveShadow=!0,n.add(Z)}s.groundAt=(g,x)=>Math.abs(g-m.x)<m.half&&Math.abs(x-m.z)<m.half?-8:0;let R=o(3092784),E=o(2369055),N=o(5921622),I=o(2898470);{let g=[];g.push([-2.8,0]);for(let Q=0;Q<=12;Q++){let ge=Math.PI-Q/12*Math.PI;g.push([Math.cos(ge)*2.8,2.4+Math.sin(ge)*2.8])}g.push([2.8,0]);let x=[[-2.8,0],...g.slice(1,-1),[2.8,0]],L=15,U=wt.z0+.25,W=wt.z1-.25,D=[],ce=o(7105122,{side:ii});for(let Q=0;Q<L;Q++){let ge=U+(W-U)*(Q/L),te=U+(W-U)*((Q+1)/L);for(let oe=0;oe<x.length-1;oe++){let[be,F]=x[oe],[pe,ue]=x[oe+1];D.push(be,F,ge,pe,ue,ge,pe,ue,te,be,F,ge,pe,ue,te,be,F,te)}}let Z=new Ft;Z.setAttribute("position",new _t(D,3)),Z.computeVertexNormals();let G=new k,M=new k(...D.slice(0,3)),y=new k(...D.slice(3,6)),O=new k(...D.slice(6,9));if(G.subVectors(y,M).cross(new k().subVectors(O,M)),G.x<0){for(let Q=0;Q<D.length;Q+=9)for(let ge=0;ge<3;ge++){let te=D[Q+3+ge];D[Q+3+ge]=D[Q+6+ge],D[Q+6+ge]=te}Z.setAttribute("position",new _t(D,3)),Z.computeVertexNormals()}let J=new fe(Z,ce);J.receiveShadow=!0,J.castShadow=!1,n.add(J);for(let Q=0;Q<26;Q++){let ge=-2-De()*56,te=De()<.5?-1:1,oe=new fe(new Bt(.4+De()*1.2,.8+De()*1.8),o(4013622));oe.position.set(te*2.78,.9+De()*1.2,ge),oe.rotation.y=-te*Math.PI/2,n.add(oe)}l(-2.72,3.2,-.3,-2.66,3.26,-59.7,null,{col:!1});let H=new fe(new Ge(.06,.06,59.4),o(1447446));H.position.set(-2.7,2.2,-30),n.add(H)}s.tunnelCollide=(g,x,L)=>{if(g.z>wt.z0+.35||g.z<wt.z1-.35||Math.abs(g.x)>3.4||g.y>5.7)return!1;let U=!1;if(g.y>wt.wallTop){let W=g.x,D=g.y-wt.wallTop,ce=Math.hypot(W,D),Z=wt.half-x;if(ce>Z){let G=-W/ce,M=-D/ce;g.x+=G*(ce-Z),g.y+=M*(ce-Z),L.push({nx:G,ny:M,nz:0}),U=!0}}else if(Math.abs(g.x)>wt.half-x){let W=Math.sign(g.x);g.x=W*(wt.half-x),L.push({nx:-W,ny:0,nz:0}),U=!0}return U},s.inTunnel=g=>g.z<wt.z0+.2&&g.z>wt.z1-.2&&Math.abs(g.x)<3&&g.y<5.5;function v(g,x){let L=new Ui;L.moveTo(-6,0),L.lineTo(6,0),L.lineTo(6,8.6),L.lineTo(-6,8.6),L.lineTo(-6,0);let U=new Ni;U.moveTo(-2.8,0),U.lineTo(-2.8,2.4);for(let G=1;G<=12;G++){let M=Math.PI-G/12*Math.PI;U.lineTo(Math.cos(M)*2.8,2.4+Math.sin(M)*2.8)}U.lineTo(2.8,0),U.lineTo(-2.8,0),L.holes.push(U);let W=new Nr(L,{depth:.6,bevelEnabled:!1}),D=new fe(W,N);D.position.set(0,0,g-.3),x&&(D.rotation.y=Math.PI,D.position.z=g+.3),a(D),l(-6.3,8.6,g-.5,6.3,9,g+.5,N);let ce=Yn(256,64,G=>{G.fillStyle="#3c3d38",G.fillRect(0,0,256,64),G.fillStyle="#c9c6b4",G.font="bold 40px serif",G.textAlign="center",G.fillText("\u4E03 \u3064 \u96A7 \u9053",128,46)}),Z=new fe(new Bt(2.4,.6),o(16777215,{map:ce,color:ce?16777215:5592397}));Z.position.set(0,6.6,x?g-.32:g+.32),x&&(Z.rotation.y=Math.PI),n.add(Z)}v(wt.z0,!1),v(wt.z1,!0),l(-70,0,-60.3,-2.8,26,.3,null,{tag:"mtn"}),l(2.8,0,-60.3,70,26,.3,null,{tag:"mtn"}),l(-2.8,5.2,-60.3,2.8,26,.3,null,{tag:"mtn"});function A(g,x,L,U,W,D,ce=-.5,Z=null){let G=new Lt(L*.35,L*.6,W,7,1),M=G.attributes.position;for(let O=0;O<M.count;O++)M.setX(O,M.getX(O)+(De()-.5)*L*.12),M.setZ(O,M.getZ(O)*U/L+(De()-.5)*L*.12);if(Z)for(let O=0;O<M.count;O++)M.setZ(O,Math.min(Z[0]-x,Math.max(Z[1]-x,M.getZ(O))));G.computeVertexNormals();let y=new fe(G,D);return y.position.set(g,W/2+ce,x),y.castShadow=!1,y.receiveShadow=!0,n.add(y),y}for(let g of[.05,-60.05]){let x=g>-1?1:-1,L=new fe(new Ge(60,26,.5),E);L.position.set(-36,13,g-x*.3),n.add(L);let U=L.clone();U.position.x=36,n.add(U);let W=new fe(new Ge(12.2,18,.5),E);W.position.set(0,17.6,g-x*.3),n.add(W)}let V=$s;for(let g=0;g<9;g++){let x=26+De()*10,L=-50+g*12.5+(De()-.5)*4,U=x*.6*1.12+3.6;Math.abs(L)<U&&(L=(L<0||L===0&&g<4?-1:1)*(U+g%3*2)),A(L,-30+(De()-.5)*20,x,64,24+De()*12,g%2?R:I)}A(0,-16,26,30,12,I,5.4,[-.7,-59.3]),A(.5,-44,28,32,14,R,5.4,[-.7,-59.3]);{$s=V;let g=new Lt(1,1,1,7,1).attributes.position.count;for(let x=0;x<9*(4+g*2);x++)De()}for(let g=0;g<14;g++){let x=new fe(new Ns(.5+De()*1.2,0),g%3?R:I),L=De()<.5?-1:1;x.position.set(L*(6.5+De()*10),.2,1+De()*3),x.rotation.set(De()*3,De()*3,0),a(x);let U=x.clone();U.position.z=-61-De()*3,a(U)}for(let g=0;g<9;g++){let x=-5-g*6.4;if(x<-27.5&&x>-32.5)continue;let L=new Et;L.position.set(0,5.05,x),n.add(L);let U=new fe(new Ge(.5,.16,.9),o(2763304));L.add(U);let W=new fe(new Ge(.38,.05,.7),new rn({color:2236440,emissive:0,flatShading:!0}));W.position.y=-.09,L.add(W),s.tunnelLamps.push({g:L,lens:W,z:x,on:0,pos:new k(0,4.6,x),col:new je(16752704),power:3.2,dist:11})}{let g=new Et;g.position.set(-2.2,0,-19),g.rotation.y=.5,n.add(g),a(new fe(new Ge(.5,.3,.16),o(4860706)),g).position.y=.15,a(new fe(new Lt(.01,.01,.6,4),o(10066329)),g).position.set(.18,.55,0),s.radio=g}{let x=o(4934992,{metalness:.4,roughness:.6}),L=o(7027490),U=.6,W=1.3,D=1.3,ce=2;for(let M=-2.7;M<=2.71;M+=.22){let y=M>U-.05&&M<W+.05,O=2.4+Math.sqrt(Math.max(0,2.8*2.8-M*M))-.1;if(y){let J=new fe(new Ge(.04,D,.04),x);J.position.set(M,D/2,-3),a(J);let H=O-ce,Q=new fe(new Ge(.04,H,.04),x);Q.position.set(M,ce+H/2,-3),a(Q)}else{let J=new fe(new Ge(.04,O,.04),x);J.position.set(M,O/2,-3),a(J)}}for(let M of[.4,D,ce,3.4]){let y=M>2.4?2*Math.sqrt(7.839999999999999-(M-2.4)**2):5.6,O=new fe(new Ge(y,.07,.07),L);O.position.set(0,M,-3),a(O)}for(let M=0;M<2;M++){let y=new fe(new Ge(.04,.6,.04),x);y.position.set(U+.2+M*.3,D+.15,-3+.25),y.rotation.x=1.1,a(y)}let Z=Yn(256,128,M=>{M.fillStyle="#e8e2cf",M.fillRect(0,0,256,128),M.strokeStyle="#b11d1d",M.lineWidth=10,M.strokeRect(6,6,244,116),M.fillStyle="#b11d1d",M.font="bold 46px sans-serif",M.textAlign="center",M.fillText("\u7ACB\u5165\u7981\u6B62",128,62),M.fillStyle="#333",M.font="20px sans-serif",M.fillText("\u3053\u306E\u5148 \u901A\u884C\u3067\u304D\u307E\u305B\u3093",128,98)}),G=new fe(new Bt(1.2,.6),o(16777215,{map:Z,color:Z?16777215:13421772}));G.position.set(-1.3,1.5,-3+.06),n.add(G),l(-2.8,0,-3-.06,2.8,D,-3+.06,null,{tag:"fence",los:!0}),l(-2.8,ce,-3-.06,2.8,5.3,-3+.06,null,{tag:"fence"}),l(-2.8,D,-3-.06,U,ce,-3+.06,null,{tag:"fence"}),l(W,D,-3-.06,2.8,ce,-3+.06,null,{tag:"fence"}),s.fenceZ=-3,s.fenceGap=new k((U+W)/2,(D+ce)/2,-3)}{l(-2.8,0,-32,2.8,3.6,-28,null,{tag:"rubble"}),l(-2.8,3.6,-32,.5,5.3,-28,null,{tag:"rubble"}),l(1.7,3.6,-32,2.8,5.3,-28,null,{tag:"rubble"}),l(.5,4.45,-32,1.7,5.3,-28,null,{tag:"rubble"});for(let ce=0;ce<70;ce++){let Z=-2.6+De()*5.2,G=-32-.6+De()*5.2,M=2.4+Math.sqrt(Math.max(0,2.8*2.8-Z*Z)),y=De()*Math.min(M,5);Z>.5-.35&&Z<1.7+.35&&y>3.6-.1&&y<4.45+.25&&(y=3.6-.4-De()*.6);let J=.35+De()*.6,H=new fe(new Ns(J,0),De()<.3?E:N);H.position.set(Z,y,Math.max(-32-.4,Math.min(-28+.4,G))),H.rotation.set(De()*3,De()*3,De()*3),a(H)}for(let ce=0;ce<6;ce++){let Z=new fe(new Ge(1.6,.2,1.2),N);Z.position.set(-2+De()*4,3.6-.2,-32+De()*4),Z.rotation.set((De()-.5)*.8,De()*3,(De()-.5)*.8),a(Z)}s.collapse={z0:-32,z1:-28,gap:new k((.5+1.7)/2,(3.6+4.45)/2,-60/2)}}l(-14,0,.3,-12,30,46,null,{tag:"bound"}),l(12,0,.3,14,30,46,null,{tag:"bound"}),l(-14,0,32,14,30,34,null,{tag:"bound"}),l(-14,16,.3,14,18,34,null,{tag:"bound"}),l(-46,0,-160,-42,40,-60.3,null,{tag:"bound"}),l(42,0,-160,46,40,-60.3,null,{tag:"bound"}),l(-46,0,-156,46,40,-152,null,{tag:"bound"}),l(-46,26,-156,46,28,-60.3,null,{tag:"bound"});let B=o(3811868),q=o(1912864),K=o(2242858);function re(g,x,L=10,U=!0){let W=new Et;W.position.set(g,0,x),n.add(W),a(new fe(new Lt(.18,.28,L*.4,5),B),W).position.y=L*.2;for(let D=0;D<3;D++){let ce=(1.6-D*.4)*(L/10),Z=L*.42;a(new fe(new Un(ce,Z,7),D%2?K:q),W).position.y=L*.3+D*L*.2+Z/2}return U&&(l(g-.3,0,x-.3,g+.3,L*.35,x+.3,null,{tag:"tree"}),l(g-1.2*L/10,L*.35,x-1.2*L/10,g+1.2*L/10,L,x+1.2*L/10,null,{tag:"tree"})),W}for(let g=4;g<44;g+=3.2)re(-6-De()*3,g,8+De()*5,!1),re(6+De()*3,g,8+De()*5,!1),re(-12-De()*8,g+1,9+De()*5,!1),re(12+De()*8,g+1,9+De()*5,!1);for(let g=4;g<40;g+=2){let x=new fe(new Ge(.1,.8,.1),o(9080722));x.position.set(3.6,.4,g),a(x)}{let g=new fe(new Ge(.06,.3,36),o(11580596,{metalness:.5,roughness:.5}));g.position.set(3.55,.65,22),a(g)}{let g=new Et;g.position.copy(Ot),n.add(g),s.car=g;let x=o(9251364,{roughness:.5,metalness:.2}),L=o(1119772,{roughness:.2,metalness:.3}),U=o(1118481);a(new fe(new Ge(1.7,.7,4),x),g).position.set(0,.6,0),a(new fe(new Ge(1.55,.6,2.2),L),g).position.set(0,1.25,.45),a(new fe(new Ge(1.58,.08,2),x),g).position.set(0,1.58,.5);for(let[G,M]of[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]]){let y=a(new fe(new Lt(.33,.33,.24,10),U),g);y.rotation.z=Math.PI/2,y.position.set(G,.33,M)}let D=new rn({color:16777215,emissive:16773836,emissiveIntensity:2.2,flatShading:!0});for(let G of[-.55,.55])a(new fe(new Ge(.34,.14,.05),D),g).position.set(G,.75,-2);let ce=new rn({color:4194304,emissive:16719888,emissiveIntensity:1.4,flatShading:!0});for(let G of[-.62,.62])a(new fe(new Ge(.24,.12,.05),ce),g).position.set(G,.8,2);let Z=new fe(new Ge(.34,.22,.02),new rn({color:662034,emissive:3997594,emissiveIntensity:.6,flatShading:!0}));Z.position.set(-.4,1.12,.3),Z.rotation.x=-.3,g.add(Z);for(let G of[-.55,.55]){let M=new is(16773328,22,38,.42,.6,1.6);M.position.set(G,.75,Ot.z-2.1),M.target.position.set(G*.3,.2,Ot.z-22),n.add(M),n.add(M.target)}l(Ot.x-.88,0,Ot.z-2.02,Ot.x+.88,1.18,Ot.z+2.02,null,{tag:"car"}),l(Ot.x-.8,1.18,Ot.z-.7,Ot.x+.8,1.62,Ot.z+1.6,null,{tag:"car"}),s.rearSeat=new k(Ot.x+.35,1,Ot.z+1.1)}{let g=Yn(256,160,U=>{U.fillStyle="#d9d3bf",U.fillRect(0,0,256,160),U.fillStyle="#222",U.font="bold 30px sans-serif",U.textAlign="center",U.fillText("\u3053\u306E\u5148 \u65E7\u9053",128,52),U.fillText("\u4E03\u3064\u6751",128,96),U.fillStyle="#9b1b1b",U.font="22px sans-serif",U.fillText("\u901A\u884C\u6B62",128,136)}),x=new Et;x.position.set(-3.6,0,4.5),x.rotation.y=.35,n.add(x),a(new fe(new Ge(.08,1.8,.08),o(7829367)),x).position.y=.9;let L=new fe(new Bt(1.2,.75),o(16777215,{map:g,color:g?16777215:12303291}));L.position.set(0,1.6,.05),x.add(L)}let z=o(4863267),j=o(3023128),de=o(7035450),ie=o(5588524),Me=o(13222833),C=o(7039587),$=Yn(128,128,g=>{g.fillStyle="#cfc6a8",g.fillRect(0,0,128,128),g.strokeStyle="#3a2a1a",g.lineWidth=4;for(let x=0;x<=4;x++)g.beginPath(),g.moveTo(x*32,0),g.lineTo(x*32,128),g.stroke(),g.beginPath(),g.moveTo(0,x*32),g.lineTo(128,x*32),g.stroke();for(let x=0;x<300;x++)g.fillStyle="rgba(90,70,40,0.12)",g.fillRect(Math.random()*128,Math.random()*128,3,3)},[1,1]),se=o(16777215,{map:$,color:$?16777215:13156254,emissive:0}),P=Yn(128,128,g=>{g.fillStyle="#7d7448",g.fillRect(0,0,128,128);for(let x=0;x<128;x+=3)g.fillStyle=x%6?"#756c42":"#857b4e",g.fillRect(0,x,128,2);g.fillStyle="#2b2a20",g.fillRect(0,0,128,5),g.fillRect(0,123,128,5)},[4,3]),Ne=o(16777215,{map:P,color:P?16777215:8024134});function ae(g,x,L,U,W,D,ce,Z=.7){let G=L-g+Z*2,M=U-x+Z*2,y=new Ft,O=-G/2,J=G/2,H=-M/2,Q=M/2,ge=[O,0,H,J,0,H,J,D,0,O,0,H,J,D,0,O,D,0,J,0,Q,O,0,Q,O,D,0,J,0,Q,O,D,0,J,D,0,O,0,Q,O,0,H,O,D,0,J,0,H,J,0,Q,J,D,0,O,0,H,O,0,Q,J,0,Q,O,0,H,J,0,Q,J,0,H];y.setAttribute("position",new _t(ge,3)),y.computeVertexNormals();let te=new fe(y,ce);te.position.set((g+L)/2,W,(x+U)/2),a(te);let oe=new fe(new Ge(G+.1,.35,.5),j);oe.position.set((g+L)/2,W+D+.05,(x+U)/2),a(oe);for(let be=0;be<3;be++){let F=be/3,pe=W+D*F,ue=W+D*(F+1/3),ye=M*(1-F)/2;l(g-Z,pe,(x+U)/2-ye,L+Z,ue,(x+U)/2+ye,null,{tag:"roof"})}return te}function we(g,x,L,U,W,D,ce=[],Z=.14){let G=[[x,L,U,W]],M=[];for(let y of G){let O=[y];for(let J of ce){let H=[];for(let[Q,ge,te,oe]of O){if(J[1]<=Q||J[0]>=ge||J[3]<=te||J[2]>=oe){H.push([Q,ge,te,oe]);continue}J[0]>Q&&H.push([Q,J[0],te,oe]),J[1]<ge&&H.push([J[1],ge,te,oe]);let be=Math.max(Q,J[0]),F=Math.min(ge,J[1]);J[2]>te&&H.push([be,F,te,J[2]]),J[3]<oe&&H.push([be,F,J[3],oe])}O=H}M.push(...O)}for(let[y,O,J,H]of M)l(g-Z/2,J,y,g+Z/2,H,O,D)}function Be(g,x,L,U,W,D,ce=[],Z=.14){let G=[[x,L,U,W]];for(let M of ce){let y=[];for(let[O,J,H,Q]of G){if(M[1]<=O||M[0]>=J||M[3]<=H||M[2]>=Q){y.push([O,J,H,Q]);continue}M[0]>O&&y.push([O,M[0],H,Q]),M[1]<J&&y.push([M[1],J,H,Q]);let ge=Math.max(O,M[0]),te=Math.min(J,M[1]);M[2]>H&&y.push([ge,te,H,M[2]]),M[3]<Q&&y.push([ge,te,M[3],Q])}G=y}for(let[M,y,O,J]of G)l(M,O,g-Z/2,y,J,g+Z/2,D)}function Ve(g,x,L,U,W,D){for(let[ce,Z]of[[g,x],[L,x],[g,U],[L,U]])l(ce-.1,W,Z-.1,ce+.1,D,Z+.1,j)}let Se={x0:8.5,x1:17.5,z0:-85.5,z1:-78.5,floor:.5,top:3.1};{let{x0:g,x1:x,z0:L,z1:U,floor:W,top:D}=Se;l(g,0,L,x,W,U,o(3877919));let ce=new fe(new Bt(x-g-.3,U-L-.3),Ne);ce.rotation.x=-Math.PI/2,ce.position.set((g+x)/2,W+.01,(L+U)/2),n.add(ce);let Z=[-81.45,-80.75,1,1.62];we(g,L,U,W,.9,z),we(g,L,U,.9,2.6,se,[Z]),we(g,L,U,2.6,D,z),we(x,L,U,W,D,Me),Be(L,g,x,W,D,Me),Be(U,g,x,W,D,Me);for(let O=0;O<5;O++){let J=new fe(new Bt(.18,.22),se);J.position.set(g-.09,1+De()*.6,Z[0]+De()*.7),J.rotation.set(De()-.5,-Math.PI/2+(De()-.5),De()-.5),n.add(J)}Ve(g,L,x,U,0,D),l(g-.2,D,L-.2,x+.2,D+.15,U+.2,j),ae(g,L,x,U,D+.15,3.3,de),l(g-1,0,L+.5,g-.05,.35,U-.5,z);let G=new Et;G.position.set(x-.45,W,-82),n.add(G),a(new fe(new Ge(.7,1.7,1.3),o(1182728,{roughness:.4})),G).position.y=.85;let M=o(9071144,{metalness:.6,roughness:.4,emissive:1708548});a(new fe(new Ge(.72,.08,1.34),M),G).position.y=1.72,a(new fe(new Ge(.05,1.2,.9),M),G).position.set(-.36,.95,0);for(let O of[-.35,.35]){let J=new fe(new Lt(.03,.03,.2,5),o(15262416));J.position.set(-.5,.5,O),G.add(J)}l(x-.8,W,-82.65,x-.1,W+1.75,-81.35,null);let y=(O,J)=>Yn(64,80,H=>{H.fillStyle="#d8d3c4",H.fillRect(0,0,64,80),H.fillStyle="#9a968a",H.fillRect(4,4,56,72),H.fillStyle="#2a2826",O?(H.beginPath(),H.ellipse(32,34,13,16,0,0,7),H.fill(),H.fillRect(14,50,36,26),H.fillStyle="#e8e4da",H.fillRect(25,31,4,3),H.fillRect(35,31,4,3)):(H.beginPath(),H.ellipse(30+(J%2?3:-3),34,11,15,0,0,7),H.fill(),H.fillRect(16,50,32,26),H.beginPath(),H.moveTo(J%2?42:20,34),H.lineTo(J%2?46:16,38),H.lineTo(J%2?41:21,40),H.fill()),H.fillStyle="#111",H.fillRect(0,0,64,4),H.fillRect(0,76,64,4),H.fillRect(0,0,4,80),H.fillRect(60,0,4,80),H.fillStyle="#222",H.beginPath(),H.moveTo(0,0),H.lineTo(20,0),H.lineTo(0,16),H.fill(),H.beginPath(),H.moveTo(64,0),H.lineTo(44,0),H.lineTo(64,16),H.fill()});for(let O=0;O<6;O++){let J=y(!1,O),H=y(!0,O),Q=new rn({map:J,color:J?16777215:9078394,flatShading:!0,roughness:.8}),ge=new fe(new Bt(.42,.52),Q),te=-84.4+O*.9;ge.position.set(x-.1,2.55,te),ge.rotation.y=-Math.PI/2,ge.rotation.x=0,n.add(ge),ge.rotateX(-.12),s.portraits.push({mesh:ge,side:J,front:H,turned:!1})}l(12,W,-83,13.4,W+.35,-81.6,z),s.h1=Se,s.regions.push({name:"house1",x0:g+.05,x1:x-.05,y0:W-.1,y1:D,z0:L+.05,z1:U-.05,retrieve:new k(g-1.4,0,-81.1),how:"reachHole",inside:!0})}let Oe={x0:-18,x1:-10,z0:-91,z1:-85,floor:.7,top:3};{let{x0:g,x1:x,z0:L,z1:U,floor:W,top:D}=Oe;l(g,W-.12,L,x,W,U,o(5915696));let ce=new fe(new Bt(x-g-.2,U-L-.2),Ne);ce.rotation.x=-Math.PI/2,ce.position.set((g+x)/2,W+.01,(L+U)/2),n.add(ce);for(let Z=g;Z<=x+.01;Z+=2)for(let G of[L,U,(L+U)/2])l(Z-.08,0,G-.08,Z+.08,W-.12,G+.08,j);Be(L,g,x,W,D,Me),Be(U,g,x,W,D,Me),we(g,L,U,W,D,Me,[[-89,-87,1.3,2.3]]);for(let Z of[L+.6,U-.6]){let G=new fe(new Ge(.05,1.8,.9),se);G.position.set(x-.2,W+.9,Z),a(G)}Ve(g,L,x,U,W,D),l(g-.2,D,L-.2,x+.2,D+.15,U+.2,j),ae(g,L,x,U,D+.15,3,ie),l(-17.4,W,-90.4,-16.4,W+.9,-89.6,z),s.h2=Oe,s.regions.push({name:"house2",x0:g,x1:x,y0:-1,y1:D,z0:L,z1:U,retrieve:new k(x+1.2,0,(L+U)/2),how:"reach",inside:!0})}function ft(g,x,L,U,W,D){l(g,0,x,L,W,U,Me);for(let[ce,Z]of[[g,x],[L,x],[g,U],[L,U]]){let G=new fe(new Ge(.22,W,.22),j);G.position.set(ce,W/2,Z),a(G)}ae(g,x,L,U,W,D,de)}ft(12,-104,19,-98,2.8,3),ft(-20,-78,-13,-72,2.6,2.8),ft(-24,-116,-16,-110,2.8,3.1);let me={x:-7,z:-72,base:1.4,topH:11};{let g=o(6042406,{metalness:.3,roughness:.7}),x=(D,ce,Z)=>D+(ce-D)*Z;for(let[D,ce]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let Z=me.x+D*me.base,G=me.z+ce*me.base,M=me.x+D*.8,y=me.z+ce*.8,O=Math.hypot(Z-M,me.topH,G-y),J=new fe(new Ge(.14,O,.14),g);J.position.set((Z+M)/2,me.topH/2,(G+y)/2),J.lookAt(M,me.topH,y),J.rotateX(Math.PI/2),a(J);for(let H=0;H<4;H++){let Q=H/4,ge=x(Z,M,Q),te=x(G,y,Q);l(ge-.1,me.topH*Q,te-.1,ge+.1,me.topH*(Q+.25),te+.1,null,{tag:"tower"})}}for(let D=1;D<5;D++){let ce=D*2.2,Z=x(me.base,.8,ce/me.topH);for(let[G,M,y,O]of[[0,-Z,Z*2,.06],[0,Z,Z*2,.06],[-Z,0,.06,Z*2],[Z,0,.06,Z*2]]){let J=new fe(new Ge(y,.06,O),g);J.position.set(me.x+G,ce,me.z+M),a(J)}}let L=new fe(new Ge(.5,11,.06),o(3877664));L.position.set(me.x+1.1,5.5,me.z),L.rotation.z=.06,a(L),l(me.x-1.25,me.topH,me.z-1.25,me.x+1.25,me.topH+.15,me.z+1.25,o(3877664),{tag:"tower"});for(let[D,ce,Z,G]of[[0,-1.2,2.4,.05],[0,1.2,2.4,.05],[-1.2,0,.05,2.4],[1.2,0,.05,2.4]])l(me.x+D-Z/2,me.topH+.75,me.z+ce-G/2,me.x+D+Z/2,me.topH+.82,me.z+ce+G/2,g,{col:!1});for(let[D,ce]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]])l(me.x+D-.05,me.topH,me.z+ce-.05,me.x+D+.05,me.topH+2.2,me.z+ce+.05,g,{tag:"tower"});let U=new fe(new Un(1.7,1,4),g);U.position.set(me.x,me.topH+2.7,me.z),U.rotation.y=Math.PI/4,a(U),l(me.x-1.2,me.topH+2.2,me.z-1.2,me.x+1.2,me.topH+3.2,me.z+1.2,null,{tag:"tower"});let W=new fe(new Lt(.18,.3,.45,8),o(7166508,{metalness:.7,roughness:.4}));W.position.set(me.x,me.topH+1.65,me.z),a(W),s.bell=W,s.tower=me,s.regions.push({name:"towerTop",x0:me.x-1.3,x1:me.x+1.3,y0:1,y1:15,z0:me.z-1.3,z1:me.z+1.3,retrieve:new k(me.x+2.2,0,me.z),how:"reach"})}{let{x:g,z:x,half:L}=m,U=L+.22,W=.8,D=o(5126694);l(g-U,0,x-U,g+U,W,x-L,D),l(g-U,0,x+L,g+U,W,x+U,D),l(g-U,0,x-L,g-L,W,x+L,D),l(g+L,0,x-L,g+U,W,x+L,D);for(let Q of[-1,1])l(g-U-.25,W-.15,x+Q*(L+.11)-.1,g+U+.25,W,x+Q*(L+.11)+.1,D,{col:!1}),l(g+Q*(L+.11)-.1,W-.15,x-U-.25,g+Q*(L+.11)+.1,W,x+U+.25,D,{col:!1});let ce=o(3815988),Z=8,G=.2;l(g-L-G,-Z,x-L-G,g+L+G,0,x-L,ce),l(g-L-G,-Z,x+L,g+L+G,0,x+L+G,ce),l(g-L-G,-Z,x-L,g-L,0,x+L,ce),l(g+L,-Z,x-L,g+L+G,0,x+L,ce);for(let Q=-7.5;Q<0;Q+=.9)for(let[ge,te,oe,be]of[[0,-L+.03,1.2,.06],[0,L-.03,1.2,.06],[-L+.03,0,.06,1.2],[L-.03,0,.06,1.2]])l(g+ge-oe/2,Q,x+te-be/2,g+ge+oe/2,Q+.12,x+te+be/2,o(2894887),{col:!1});let M=new fe(new Bt(1.2,1.2),o(725526,{roughness:.1,metalness:.6}));M.rotation.x=-Math.PI/2,M.position.set(g,-7.95,x),n.add(M);for(let Q of[-1,1])l(g+Q*1-.07,0,x-.07,g+Q*1+.07,2.4,x+.07,D);l(g-1.15,2.4,x-.12,g+1.15,2.55,x+.12,D);let y=new fe(new Un(1.4,.6,4),ie);y.position.set(g,2.85,x),y.rotation.y=Math.PI/4,y.scale.z=.7,a(y),l(g-1,2.55,x-.7,g+1,3.1,x+.7,null,{tag:"roof"});let O=new fe(new Lt(.12,.12,.06,10),o(7039851));O.rotation.x=Math.PI/2,O.position.set(g,2.3,x),a(O);let J=new fe(new Ge(.02,1.9,.02),o(9075285));J.position.set(g+.12,1.35,x),n.add(J);let H=new fe(new Lt(.16,.13,.26,8),D);H.position.set(g+.12,.4,x),a(H),s.regions.push({name:"well",x0:g-U,x1:g+U,y0:-9,y1:.9,z0:x-U,z1:x+U,retrieve:new k(g+1.25,0,x+.2),how:"bucket"})}let Ke={x:5.2,z:-109};{let g=o(7829102),x=o(10165533);for(let U=0;U<6;U++){let W=new Et;W.position.set(Ke.x+U*.75,0,Ke.z),W.rotation.y=-Math.PI/2+.2,n.add(W),a(new fe(new Lt(.2,.25,.6,7),g),W).position.y=.3,a(new fe(new dn(.18,0),g),W).position.y=.75,a(new fe(new Un(.24,.26,7),x),W).position.y=.52}l(Ke.x-.35,0,Ke.z-.35,Ke.x+.35+5*.75,.95,Ke.z+.35,null,{tag:"jizo"});let L=new fe(new Ge(5,.1,.9),z);L.position.set(Ke.x+1.9,1.35,Ke.z),a(L)}{let g=new Et;g.position.set(3.4,0,-64),n.add(g),a(new fe(new Lt(.05,.05,2.2,6),o(7829367)),g).position.y=1.1;let x=Yn(128,128,W=>{W.fillStyle="#e9e4d2",W.beginPath(),W.arc(64,64,62,0,7),W.fill(),W.strokeStyle="#1d3d8f",W.lineWidth=8,W.stroke(),W.fillStyle="#1d3d8f",W.font="bold 26px sans-serif",W.textAlign="center",W.fillText("\u4E03\u3064\u6751",64,58),W.font="18px sans-serif",W.fillText("\u30D0\u30B9\u505C",64,88)}),L=new fe(new Ds(.4,16),o(16777215,{map:x,color:x?16777215:14540253,side:bn}));L.position.y=2.2,L.rotation.y=-Math.PI/2+.4,g.add(L);let U=new fe(new Ge(.4,.45,1.4),z);U.position.set(.6,.22,0),a(U,g),l(3.2,0,-64.8,4,.5,-63.2,null)}let nt={x0:13,x1:19,z0:-120.5,z1:-115.5};{let{x0:g,x1:x,z0:L,z1:U}=nt,W=5,D=o(1973790),ce=Yn(128,64,H=>{H.fillStyle="#222",H.fillRect(0,0,128,64),H.strokeStyle="#ddd",H.lineWidth=3;for(let Q=-64;Q<192;Q+=16)H.beginPath(),H.moveTo(Q,0),H.lineTo(Q+64,64),H.stroke(),H.beginPath(),H.moveTo(Q+64,0),H.lineTo(Q,64),H.stroke()},[6,1]),Z=o(16777215,{map:ce,color:ce?16777215:3355443}),G=[-118.4,-117.6,.12,.66];we(g,L,U,0,1.2,Z,[G],.3),we(g,L,U,1.2,W,Me,[],.3),we(x,L,U,0,W,Me,[],.3),Be(L,g,x,0,W,Me,[],.3);let M=[15.4,16.6,1.25,2.05];Be(U,g,x,0,W,Me,[M],.3);for(let H=M[0]+.12;H<M[1];H+=.15)l(H-.02,M[2],U-.15,H+.02,M[3],U+.15,D,{los:!1});l(M[0],M[2],U-.15,M[1],M[3],U+.15,null,{los:!1,tag:"lattice"}),l(g-.2,.66,G[0]-.08,g+.2,.72,G[1]+.08,D,{col:!1}),l(g-.22,1.2,-118.9,g-.14,3.4,-117.1,o(2829099),{col:!1});let y=new fe(new Ge(.08,.14,.12),o(9272378,{metalness:.7}));y.position.set(g-.26,2.1,-118),a(y),l(g-.25,W,L-.25,x+.25,W+.25,U+.25,D),ae(g,L,x,U,W+.25,1.8,o(2763306),.5);let O=new fe(new Bt(x-g-.4,U-L-.4),o(3879718));O.rotation.x=-Math.PI/2,O.position.set((g+x)/2,.02,(L+U)/2),n.add(O);for(let H of[1,1.7,2.4])l(x-.85,H,L+.6,x-.16,H+.06,U-.6,z);l(x-.86,0,L+.55,x-.8,2.6,L+.65,z,{col:!1}),l(x-.86,0,U-.65,x-.8,2.6,U-.55,z,{col:!1}),s.dolls=[];let J=[10165533,2965370,13208106,6958442,2910794];for(let H=0;H<5;H++){let Q=new Et;Q.position.set(x-.5,1.7+.06,L+1.1+H*.75),Q.rotation.y=-Math.PI/2,n.add(Q),a(new fe(new Un(.13,.32,7),o(J[H])),Q).position.y=.16,a(new fe(new dn(.08,0),o(15328474)),Q).position.y=.38,a(new fe(new Ge(.17,.05,.12),o(1118481)),Q).position.set(0,.43,-.02),s.dolls.push(Q)}l(g+.8,0,L+.6,g+2,.8,L+1.4,o(3810839)),l(g+2.4,0,L+.6,g+3.2,1.2,L+1.3,o(3088404)),s.kura=nt,s.regions.push({name:"kura",x0:g+.15,x1:x-.15,y0:-1,y1:W,z0:L+.15,z1:U-.15,retrieve:new k(g-.9,0,-118),how:"vent",inside:!0})}{let g=o(10363670),x=o(1710618),L=-128;for(let G of[-1,1]){let M=new fe(new Lt(.2,.24,3.9,8),g);M.position.set(G*1.7,1.95,L),a(M),l(G*1.7-.24,0,L-.24,G*1.7+.24,3.9,L+.24,null)}l(-2.6,3.9,L-.25,2.6,4.25,L+.25,x),l(-2.2,3.35,L-.15,2.2,3.55,L+.15,g);let U=new fe(new Ge(5.6,.12,.6),x);U.position.set(0,4.3,L),a(U);let W=-142.5,D=-137.5;l(-3,0,W,3,.8,D,C),l(-2.6,.8,W+.3,2.6,3.4,W+.45,z),l(-2.6,.8,W+.3,-2.45,3.4,D-.3,z),l(2.45,.8,W+.3,2.6,3.4,D-.3,z);for(let G of[-2.5,-.85,.85,2.5])l(G-.1,.8,D-.4,G+.1,3.4,D-.2,g);for(let G=-2.3;G<2.3;G+=.2)l(G-.02,.9,D-.34,G+.02,3.3,D-.3,j,{los:!1});l(-2.45,.9,D-.36,2.45,3.3,D-.28,null,{los:!1}),l(-3.2,3.4,W-.2,3.2,3.6,D+.2,j),ae(-3,W,3,D,3.6,1.8,o(2830122),.9),l(-.7,.8,D+.2,.7,1.4,D+.8,z);let ce=new fe(new Ge(.06,1.8,.06),o(14009498));ce.position.set(0,2.5,D+.5),n.add(ce),l(-1.2,0,D,1.2,.4,D+.6,C,{col:!1}),l(1.6,0,-135.2,2.8,.75,-134.4,z);for(let G=0;G<3;G++){let M=new fe(new Ge(.12,.42,.04),o(G%2?13052715:15328474));M.position.set(1.85+G*.32,.96,-134.8),M.rotation.z=(G-1)*.15,a(M)}for(let[G,M]of[[-3.2,-131],[3.2,-131],[-3.2,-136],[3.2,-136]]){let y=new Et;y.position.set(G,0,M),n.add(y),a(new fe(new Lt(.25,.35,1,6),C),y).position.y=.5,a(new fe(new Ge(.6,.45,.6),C),y).position.y=1.25,a(new fe(new Un(.55,.4,4),C),y).position.y=1.7,l(G-.35,0,M-.35,G+.35,1.9,M+.35,null)}let Z=Yn(64,64,G=>{G.fillStyle="#efe9dc",G.beginPath(),G.moveTo(32,62),G.lineTo(6,20),G.lineTo(12,2),G.lineTo(24,16),G.lineTo(40,16),G.lineTo(52,2),G.lineTo(58,20),G.closePath(),G.fill(),G.strokeStyle="#b3201b",G.lineWidth=3,G.beginPath(),G.moveTo(18,28),G.lineTo(28,32),G.moveTo(46,28),G.lineTo(36,32),G.stroke(),G.fillStyle="#b3201b",G.fillRect(30,52,4,6)});s.maskMat=new rn({map:Z,color:Z?16777215:15328474,transparent:!!Z,alphaTest:.5,flatShading:!0,side:bn});for(let G=0;G<4;G++){let M=new fe(new Bt(.4,.4),s.maskMat);M.position.set(-1.9+G*1.25+(G>1?.2:0),2.9,D-.18),n.add(M)}s.shrine={torii:L,hz1:D}}let _e=g=>new rn({color:g?16765088:3807764,emissive:g?16734760:0,emissiveIntensity:g?1.7:0,flatShading:!0,roughness:.8});[-68,-76,-84,-92,-100,-108,-114,-121,-125.5].forEach((g,x)=>{let L=x%2?-1:1,U=L*2.4,W=new Et;W.position.set(U,0,g),n.add(W),a(new fe(new Ge(.1,2.4,.1),j),W).position.y=1.2,a(new fe(new Ge(.6,.07,.07),j),W).position.set(-L*.25,2.35,0);let D=new fe(new Lt(.17,.17,.42,8),_e(!1));D.position.set(-L*.48,2.05,0),W.add(D);let ce=new fe(new Lt(.12,.12,.05,8),o(1118481));ce.position.set(-L*.48,2.28,0),W.add(ce),l(U-.08,0,g-.08,U+.08,2.4,g+.08,null),s.lanterns.push({lamp:D,matOn:_e(!0),matOff:D.material,on:!1,pos:new k(U-L*.48,2,g),col:new je(16738864),power:2.6,dist:9,group:Math.floor(x/3)})});for(let g=-64;g>-152;g-=4.2)re(-34-De()*8,g,9+De()*6,!1),re(34+De()*8,g,9+De()*6,!1),re(-26-De()*4,g-2,8+De()*5),re(26+De()*4,g-2,8+De()*5);for(let g=-30;g<=30;g+=4.5)re(g+De()*2,-147-De()*3,10+De()*5),re(g+De()*2,-153-De()*6,10+De()*5,!1);for(let[g,x]of[[-22,-96],[22,-90],[9,-70],[-12,-124],[10,-132],[-26,-84],[24,-108]])re(g,x,7+De()*4);for(let g=0;g<8;g++){let x=new fe(new Ge(.5,.25,9),o(2827286));x.position.set(20+g*1.1,.12,-74),a(x)}let Ce=new Kt({color:15660799,transparent:!0,opacity:.5,depthWrite:!1,fog:!1}),ze=new Kt({color:16777215,transparent:!0,opacity:.72,depthWrite:!1,fog:!1});function Re(g=1.6,x=Ce){let L=new Et,U=new fe(new Un(g*.2,g*.75,7,1,!0),x);U.position.y=g*.4,L.add(U);let W=new fe(new dn(g*.1,0),x);W.position.y=g*.86,L.add(W);let D=new fe(new Ge(g*.2,g*.28,g*.08),new Kt({color:789520,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));D.position.set(0,g*.78,-g*.07),L.add(D);for(let ce of[-1,1]){let Z=new fe(new Ge(g*.1,g*.36,g*.1),x);Z.position.set(ce*g*.14,g*.55,.02),Z.rotation.z=ce*.2,L.add(Z)}return L}let it=Yn(64,64,g=>{g.fillStyle="rgba(0,0,0,0)",g.clearRect(0,0,64,64),g.fillStyle="rgba(235,245,255,0.95)",g.beginPath(),g.ellipse(32,42,12,14,0,0,7),g.fill();for(let x=0;x<4;x++)g.beginPath(),g.ellipse(19+x*8.5,18-(x===1||x===2?4:0),3.4,11,(x-1.5)*.12,0,7),g.fill();g.beginPath(),g.ellipse(46,40,3.4,9,-.8,0,7),g.fill()}),Ye=new Kt({map:it,color:it?16777215:15660799,transparent:!0,opacity:.75,depthWrite:!1,fog:!1,side:bn}),et=(g,x,L,U,W={})=>{var D,ce;U.visible=!1,n.add(U),s.spirits.push({id:g,kind:x,pos:L,obj:U,cone:(D=W.cone)!=null?D:.22,dist:(ce=W.dist)!=null?ce:8,main:x==="main",label:W.label||g,special:W.special,got:!1})};{let g=Re(1.15,ze);g.position.set(16.2,Se.floor,-82),g.rotation.y=Math.PI/2,et("butsuma","main",new k(16.2,Se.floor+.8,-82),g,{cone:.3,dist:9})}{let g=new Et;for(let U=0;U<6;U++){let W=U/6*Math.PI*2,D=new fe(new dn(.17,0),ze);D.position.set(m.x+Math.cos(W)*.62,.95,m.z+Math.sin(W)*.62),g.add(D);let ce=new fe(new Ge(.2,.12,.2),new Kt({color:526346,transparent:!0,opacity:.7,fog:!1}));ce.position.copy(D.position),ce.position.y+=.13,g.add(ce)}let x=new fe(new dn(.28,0),ze);x.position.set(m.x,-7.55,m.z),g.add(x);let L=new fe(new Bt(1,1),new Kt({color:328967,transparent:!0,opacity:.8,fog:!1}));L.rotation.x=-Math.PI/2,L.position.set(m.x,-7.9,m.z),g.add(L),et("well","main",new k(m.x,-4,m.z),g,{special:"well"})}{let g=new Et;for(let L of[nt.z0+1.45,nt.z0+2.95]){let U=new Et;U.position.set(nt.x1-.5,1.76,L);let W=new fe(new Un(.13,.32,7),ze);W.position.y=.16,U.add(W);let D=new fe(new dn(.08,0),ze);D.position.y=.38,U.add(D),g.add(U)}let x=Re(1.05,ze);x.position.set(nt.x1-1.6,0,-117.4),x.rotation.y=-Math.PI/2,g.add(x),et("kura","main",new k(nt.x1-1,1.4,-118),g,{cone:.34,dist:7.5})}{let g=new Et;for(let x=0;x<7;x++){let L=new fe(new Bt(.22,.22),Ye);L.position.set(-2.72,.9+De()*1.4,-16-x*.45-De()*.3),L.rotation.y=Math.PI/2,L.rotation.z=De()-.5,g.add(L)}et("hands","hidden",new k(-2.7,1.5,-17.5),g,{cone:.3,dist:6})}{let g=Re(1.05);g.position.set(.3,0,-46),et("tunnelChild","hidden",new k(.3,.7,-46),g,{cone:.12,dist:14})}{let g=Re(1.55);g.position.set(3.9,.45,-64),g.rotation.y=-Math.PI/2,et("busstop","hidden",new k(3.9,1.2,-64),g,{cone:.2,dist:9})}{let g=new fe(new dn(.13,0),ze);g.position.set(me.x,me.topH+1.5,me.z),et("bell","hidden",g.position.clone(),g,{cone:.2,dist:4})}{let g=Re(1.3);g.position.set(Oe.x1-.6,Oe.floor-.3,-88),g.rotation.y=Math.PI/2,et("engawa","hidden",new k(Oe.x1-.6,1.4,-88),g,{cone:.22,dist:9})}{let g=new Et,x=new Kt({color:14542062,transparent:!0,opacity:.55,depthWrite:!1,fog:!1}),L=new fe(new Lt(.2,.25,.6,7),x);L.position.set(Ke.x+6*.75,.3,Ke.z),g.add(L);let U=new fe(new dn(.18,0),x);U.position.set(Ke.x+6*.75,.75,Ke.z),g.add(U),et("jizo","hidden",new k(Ke.x+6*.75,.6,Ke.z),g,{cone:.25,dist:9})}{let g=new Et;for(let L=0;L<9;L++){let U=new fe(new Bt(.4,.4),s.maskMat);U.position.set(-2.2+De()*4.4,1.2+De()*2,-137-De()*.3),g.add(U)}let x=Re(1.7);x.position.set(0,.8,-138.4),g.add(x),et("masks","hidden",new k(0,2,-137.4),g,{cone:.22,dist:8})}{let g=Re(1.7);g.position.set(-1.5,9,.3),et("portalTop","hidden",new k(-1.5,9.8,.3),g,{cone:.16,dist:22})}{let g=Re(1,ze);g.position.copy(s.rearSeat).add(new k(0,-.55,0)),g.visible=!1,n.add(g),s.rearGhost=g}let ht=g=>new Kt({color:g,transparent:!0,opacity:.85,fog:!1});for(let[g,x]of[["butsuma",new k(13,7.6,-82)],["well",new k(-6,3.6,-104)],["kura",new k(16,8.2,-118)]]){let L=new fe(new dn(.22,1),ht(10479871));L.position.copy(x),n.add(L);let U=new fe(new dn(.5,1),new Kt({color:7325951,transparent:!0,opacity:.18,depthWrite:!1,fog:!1}));L.add(U),s.wisps.push({id:g,m:L,base:x.clone(),on:!0})}{let g=new Et,x=new rn({color:15922424,emissive:10465480,emissiveIntensity:.35,flatShading:!0,transparent:!0,opacity:.88,roughness:.9}),L=new rn({color:328967,flatShading:!0,roughness:1}),U=new fe(new Lt(.22,.62,1.9,8,1,!0),x);U.position.y=1,g.add(U);let W=new fe(new Lt(.27,.29,.22,8),new rn({color:8000532,flatShading:!0}));W.position.y=1.55,g.add(W);let D=new fe(new dn(.17,0),x);D.position.y=2.15,g.add(D);let ce=new fe(new Ge(.38,1.05,.2),L);ce.position.set(0,1.78,-.1),g.add(ce);let Z=new fe(new Bt(.36,.36),s.maskMat);Z.position.set(0,2.14,.17),g.add(Z);for(let G of[-1,1]){let M=new fe(new Ge(.22,.85,.3),x);M.position.set(G*.36,1.25,.05),M.rotation.z=G*.18,g.add(M);let y=new fe(new Ge(.07,.24,.05),x);y.position.set(G*.42,.75,.12),g.add(y)}g.position.copy(co),g.rotation.y=0,g.visible=!1,n.add(g),s.ghost=g,s.ghostRobe=x}{let g=new Et,x=o(14211804,{roughness:.5}),L=o(1776928);a(new fe(new Ge(.22,.08,.3),x),g);for(let[D,ce]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]]){let Z=new fe(new Ge(.04,.03,.3),L);Z.position.set(D/2,0,ce/2),Z.rotation.y=Math.atan2(D,ce),g.add(Z);let G=new fe(new Lt(.11,.11,.01,10),new rn({color:7829367,transparent:!0,opacity:.5,flatShading:!0}));G.position.set(D,.04,ce),g.add(G);let M=new fe(new Fr(.12,.008,4,12),L);M.rotation.x=Math.PI/2,M.position.set(D,.03,ce),g.add(M)}let U=new fe(new Ge(.06,.06,.06),L);U.position.set(0,-.05,-.15),g.add(U);let W=new fe(new Ge(.03,.02,.03),new Kt({color:16719904,fog:!1}));W.position.set(0,.05,.15),g.add(W),g.position.copy(oh),n.add(g),s.droneMesh=g,s.droneLed=W}{let g=new Et,x=o(2831426),L=o(1909811),U=o(13148798);for(let D of[-1,1]){let ce=new fe(new Ge(.15,.8,.17),L);ce.position.set(D*.1,.4,0),a(ce,g)}a(new fe(new Ge(.42,.6,.24),x),g).position.y=1.1,a(new fe(new dn(.12,0),U),g).position.y=1.55,a(new fe(new Ge(.26,.12,.26),o(1381914)),g).position.set(0,1.64,.01);for(let D of[-1,1]){let ce=new fe(new Ge(.1,.45,.1),x);ce.position.set(D*.22,1.1,-.14),ce.rotation.x=-.9,a(ce,g)}let W=new fe(new Ge(.26,.04,.14),new rn({color:1118481,emissive:3041872,emissiveIntensity:.5,flatShading:!0}));W.position.set(0,1,-.34),g.add(W),g.position.copy(Js),n.add(g),s.body=g}return s}var an=()=>new k,Vt=Oc.clamp,jt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Hi=.22,Td={normal:5.5,fast:11.5},wd=4,c_=2.3,h_=4.8,Ad=1.55,ho=.28,Sl={droneSeen:8.4,droneLost:3,walkSeen:4.5,walkLost:2.8},Rd=2.6,ah=new k(0,0,-128.6),u_=new k(Ot.x,1.4,Ot.z-1.6);function Cd(i){let{scene:e,camera:t,sfx:n,ui:s}=i,r=i.text,o=!!i.lowSpec,a=!!i.second,l=Ed(e,{lowSpec:o}),c=4,h=new Map,f=[],u=(S,Y)=>S*4096+Y;for(let S of l.boxes)for(let Y=Math.floor((S.x0-.6)/c);Y<=Math.floor((S.x1+.6)/c);Y++)for(let le=Math.floor((S.z0-.6)/c);le<=Math.floor((S.z1+.6)/c);le++){let ve=u(Y,le);h.has(ve)||h.set(ve,[]),h.get(ve).push(S)}let d=(S,Y)=>h.get(u(Math.floor(S/c),Math.floor(Y/c)))||f,_=[];function w(S,Y,le){let ve=!1;for(let xe of d(S.x,S.z)){if(S.x+Y<xe.x0||S.x-Y>xe.x1||S.y+Y<xe.y0||S.y-Y>xe.y1||S.z+Y<xe.z0||S.z-Y>xe.z1)continue;let Ze=Vt(S.x,xe.x0,xe.x1),Mt=Vt(S.y,xe.y0,xe.y1),rt=Vt(S.z,xe.z0,xe.z1),ut=S.x-Ze,St=S.y-Mt,zt=S.z-rt,Kn=ut*ut+St*St+zt*zt;if(Kn>=Y*Y)continue;let wn=0,Mn=0,Fn=0,On;if(Kn>1e-10){let Wt=Math.sqrt(Kn);wn=ut/Wt,Mn=St/Wt,Fn=zt/Wt,On=Y-Wt}else{let Wt=[S.x-xe.x0,xe.x1-S.x,S.y-xe.y0,xe.y1-S.y,S.z-xe.z0,xe.z1-S.z],gn=0;for(let ai=1;ai<6;ai++)Wt[ai]<Wt[gn]&&(gn=ai);gn===0?wn=-1:gn===1?wn=1:gn===2?Mn=-1:gn===3?Mn=1:gn===4?Fn=-1:Fn=1,On=Wt[gn]+Y}S.x+=wn*On,S.y+=Mn*On,S.z+=Fn*On,le&&le.push({nx:wn,ny:Mn,nz:Fn}),ve=!0}return ve}let p=an();function m(S,Y){for(let le of d(S.x,S.z)){let ve=Vt(S.x,le.x0,le.x1),xe=Vt(S.y,le.y0,le.y1),Ze=Vt(S.z,le.z0,le.z1);if((S.x-ve)**2+(S.y-xe)**2+(S.z-Ze)**2<Y*Y)return!1}if(l.inTunnel(S)){if(S.y>wt.wallTop){if(Math.hypot(S.x,S.y-wt.wallTop)>wt.half-Y)return!1}else if(Math.abs(S.x)>wt.half-Y)return!1}return S.y>l.groundAt(S.x,S.z)+Y}function T(S,Y){for(let le of d(S.x,S.z)){if(le.y1<.25||le.y0>1.75||S.x+Y<le.x0||S.x-Y>le.x1||S.z+Y<le.z0||S.z-Y>le.z1)continue;let ve=Vt(S.x,le.x0,le.x1),xe=Vt(S.z,le.z0,le.z1),Ze=S.x-ve,Mt=S.z-xe,rt=Ze*Ze+Mt*Mt;if(!(rt>=Y*Y))if(rt>1e-10){let ut=Math.sqrt(rt);S.x+=Ze/ut*(Y-ut),S.z+=Mt/ut*(Y-ut)}else{let ut=[S.x-le.x0,le.x1-S.x,S.z-le.z0,le.z1-S.z],St=0;for(let zt=1;zt<4;zt++)ut[zt]<ut[St]&&(St=zt);St===0?S.x=le.x0-Y:St===1?S.x=le.x1+Y:St===2?S.z=le.z0-Y:S.z=le.z1+Y}}S.z<wt.z0+.3&&S.z>wt.z1-.3&&Math.abs(S.x)<3.4&&(S.x=Vt(S.x,-wt.half+Y,wt.half-Y))}function R(S,Y){for(let le of d(S,Y))if(!(le.y1<.25||le.y0>1.75)&&S+ho>le.x0&&S-ho<le.x1&&Y+ho>le.z0&&Y-ho<le.z1)return!1;return!(l.groundAt(S,Y)<-.5)}let E=an();function N(S,Y){E.subVectors(Y,S);let le=E.length();if(le<1e-4)return!1;let ve=1-.25/le,xe=Math.min(S.x,Y.x),Ze=Math.max(S.x,Y.x),Mt=Math.min(S.z,Y.z),rt=Math.max(S.z,Y.z);for(let ut of l.boxes){if(!ut.los||ut.x1<xe||ut.x0>Ze||ut.z1<Mt||ut.z0>rt)continue;let St=5e-4,zt=ve,Kn=!0;for(let[wn,Mn,Fn,On]of[[S.x,E.x,ut.x0,ut.x1],[S.y,E.y,ut.y0,ut.y1],[S.z,E.z,ut.z0,ut.z1]]){if(Math.abs(Mn)<1e-9){if(wn<Fn||wn>On){Kn=!1;break}continue}let Wt=(Fn-wn)/Mn,gn=(On-wn)/Mn;if(Wt>gn){let ai=Wt;Wt=gn,gn=ai}if(St=Math.max(St,Wt),zt=Math.min(zt,gn),St>zt){Kn=!1;break}}if(Kn)return!0}if(l.inTunnel(S)!==l.inTunnel(Y)){for(let ut=1;ut<12;ut++)if(p.copy(S).addScaledVector(E,ut/12),p.z<wt.z0&&p.z>wt.z1&&Math.abs(p.x)<4&&(Math.abs(p.x)>wt.half||p.y>wt.wallTop&&Math.hypot(p.x,p.y-wt.wallTop)>wt.half))return!0}return!1}let I=(S,Y)=>S.x>Y.x0&&S.x<Y.x1&&S.y>Y.y0&&S.y<Y.y1&&S.z>Y.z0&&S.z<Y.z1,v=S=>l.regions.find(Y=>I(S,Y)),A=l.hemi.intensity,V=new is(14676735,0,30,.6,.55,1.4);V.castShadow=!o,V.shadow.mapSize.set(o?512:1024,o?512:1024),V.shadow.camera.near=.2,V.shadow.camera.far=30,V.shadow.bias=-8e-4,V.shadow.normalBias=.02,e.add(V),e.add(V.target);let B=o?4:6,q=[];for(let S=0;S<B;S++){let Y=new ss(16777215,0,10,2);Y.userData.a=null,e.add(Y),q.push(Y)}let K=new ss(9433343,0,11,1.6);l.ghost.add(K),K.position.set(0,1.5,.4);let re=new ss(16724016,0,3,2);l.droneMesh.add(re);for(let S of l.tunnelLamps)S.flicker=0;let z=[...l.tunnelLamps,...l.lanterns],j=o?160:320,de=new Float32Array(j*3);for(let S=0;S<j*3;S++)de[S]=(Math.random()-.5)*12;let ie=new Ft;ie.setAttribute("position",new Sn(de,3));let Me=new es(ie,new Di({color:14674431,size:.025,transparent:!0,opacity:.4,depthWrite:!1}));Me.frustumCulled=!1,e.add(Me);let C={pos:oh.clone(),vel:an(),yaw:0,pitch:-.04,hp:3,falling:!1,down:!1,restT:0,fallT:0,hitCd:0,bank:0,roll:0,spin:an(),photo:!1},$={pos:Js.clone(),vel:an(),yaw:.25,pitch:-.05,bob:0,stepD:0},se={on:!1,pos:co.clone(),center:an(),wait:0,los:!0,losT:0,retreat:0,chaseT:0},P={mode:"title",phase:"intro",ctrl:"drone",time:0,playTime:0,shots:0,mains:0,gotGhost:!1,crashes:0,holder:null,pick:null,flags:{},noise:0,shootCd:0,busy:0,busyDur:0,busyFn:null,busyMid:!1,shake:0,fovKick:0,walkClear:!1,endT:-1,bodyPos:Js.clone(),h1T:0,glitch:0,fly:i.fly||"look",downT:-1,caughtT:-1,lastHit:0,speed:0,wellT:0,ended:!1,shakeK:1};l.body.position.copy(P.bodyPos);let Ne=(S,Y)=>{var ve;let le=typeof S=="function"?S(r()):(ve=r()[S])!=null?ve:S;le&&s.say(le,Y)},ae=(S,Y)=>P.flags[S]?!1:(P.flags[S]=!0,Y(),!0);function we(S,Y=1.3){P.busy>0||(P.busy=P.busyDur=Y,P.busyFn=S,P.busyMid=!1,s.fade(!0))}let Be=an(),Ve=an(),Se=an(),Oe=an(),ft=an(),me=an(),Ke=(S,Y,le)=>le.set(-Math.sin(S)*Math.cos(Y),Math.sin(Y),-Math.cos(S)*Math.cos(Y));function nt(S,Y){let le=0,ve=!1,xe=Math.max(1,Math.ceil(C.vel.length()*S/.07)),Ze=S/xe;for(let Mt=0;Mt<xe;Mt++){C.pos.addScaledVector(C.vel,Ze),_.length=0,w(C.pos,Hi,_),l.tunnelCollide(C.pos,Hi,_);let rt=l.groundAt(C.pos.x,C.pos.z);C.pos.y<rt+Hi&&(C.pos.y=rt+Hi,_.push({nx:0,ny:1,nz:0}));for(let ut of _){let St=C.vel.x*ut.nx+C.vel.y*ut.ny+C.vel.z*ut.nz;if(ut.ny>.6&&(ve=!0),St<0){le=Math.max(le,-St);let zt=Y?1.35:-St>wd?1.55:1;C.vel.x-=ut.nx*St*zt,C.vel.y-=ut.ny*St*zt,C.vel.z-=ut.nz*St*zt}}}return{impact:le,onGround:ve}}function _e(S,Y){if(C.hitCd-=S,C.falling){C.fallT+=S,C.vel.y-=9.8*S,C.vel.x*=1-.3*S,C.vel.z*=1-.3*S;let rt=nt(S,!0);rt.impact>1.2&&(n.bump(Math.min(1,rt.impact/6)),P.shake=Math.max(P.shake,.35)),rt.onGround&&(C.vel.x*=1-6*S,C.vel.z*=1-6*S),C.spin.multiplyScalar(rt.onGround?1-5*S:1),C.roll+=C.spin.z*S,C.pitch=Vt(C.pitch+C.spin.x*S,-1.5,1.5),C.yaw+=C.spin.y*S,rt.onGround&&C.vel.length()<.6?C.restT+=S:C.restT=0,(C.restT>.7||C.fallT>6)&&ze();return}if(C.down)return;C.yaw-=Y.dYaw||0,C.pitch=Vt(C.pitch-(Y.dPitch||0),-1.48,1.48);let le=!!Y.fast,ve=le?Td.fast:Td.normal;if(Ke(C.yaw,P.fly==="look"?C.pitch:0,Be),Ve.set(Math.cos(C.yaw),0,-Math.sin(C.yaw)),me.set(0,0,0).addScaledVector(Be,Y.mz||0).addScaledVector(Ve,Y.mx||0),me.y+=((Y.up?1:0)-(Y.down?1:0))*.75,me.lengthSq()>1&&me.normalize(),me.multiplyScalar(ve),!le&&me.lengthSq()>.01){let rt=me.length();for(let ut of[.45,.9,1.6,2.6])if(p.copy(C.pos).addScaledVector(me,ut/rt),!m(p,Hi+.03)){let St=.9+ut*1.45;rt>St&&me.multiplyScalar(St/rt);break}}let xe=me.lengthSq()>.01?3.3:2.7;C.vel.lerp(me,1-Math.exp(-xe*S)),C.vel.x+=Math.sin(P.time*1.3)*.02*S,C.vel.y+=Math.sin(P.time*2.1)*.03*S;let Ze=nt(S,!1);P.speed=C.vel.length(),Ze.impact>wd&&C.hitCd<=0?Ie(Ze.impact):Ze.impact>1.3&&P.time-P.lastHit>.25&&(P.lastHit=P.time,n.bump(Math.min(.6,Ze.impact/8)),P.shake=Math.max(P.shake,.18));let Mt=C.vel.dot(Ve);C.bank=jt(C.bank,Vt(-Mt*.035,-.22,.22),6,S),C.roll=C.bank}function Ie(){C.hitCd=.7,C.hp--,P.shake=.8,P.glitch=1,n.crash(C.hp<=0),s.flash("hit"),s.shake(),C.hp<=0?Ce():Ne(C.hp===2?"hit2":"hit1",3e3)}function Ce(){C.falling=!0,C.hp=0,C.fallT=0,C.restT=0,P.crashes++,C.vel.multiplyScalar(.45),C.spin.set((Math.random()-.5)*6,(Math.random()-.5)*5,(Math.random()-.5)*9),n.motor(!1),Ne("crash",3200)}function ze(){C.falling=!1,C.down=!0,C.vel.set(0,0,0);let S=v(C.pos);if(S)P.pick={pos:S.retrieve.clone(),how:S.name};else{if(C.pos.y>.7||!R(C.pos.x,C.pos.z)){let Y=Re(C.pos.x,C.pos.z);C.pos.set(Y.x,.12,Y.z),C.pos.y>.7&&Ne("slid")}C.pos.y=Math.max(C.pos.y,.12),P.pick={pos:C.pos.clone().setY(0),how:"ground"}}P.downT=1.6}function Re(S,Y){for(let le=0;le<8;le+=.4)for(let ve=0;ve<16;ve++){let xe=S+Math.cos(ve/16*Math.PI*2)*le,Ze=Y+Math.sin(ve/16*Math.PI*2)*le;if(R(xe,Ze)&&!l.inTunnel(Se.set(xe,1,Ze))==!l.inTunnel(Oe.set(S,1,Y)))return new k(xe,0,Ze);if(R(xe,Ze)&&le>3)return new k(xe,0,Ze)}return new k(S+2,0,Y)}function it(){P.ctrl="walk",$.pos.copy(P.bodyPos),$.vel.set(0,0,0),Se.subVectors(P.pick.pos,$.pos),$.yaw=Math.atan2(-Se.x,-Se.z),$.pitch=-.08,n.motor(!1),Ne(P.pick.how==="ground"?"walkStart":"walkStart_"+P.pick.how,6e3)}function Ye(){Ke($.yaw,0,Se),C.pos.copy($.pos).setY(1.3).addScaledVector(Se,.45),(!m(C.pos,Hi)||v(C.pos))&&C.pos.copy($.pos).setY(1.3).addScaledVector(Se,-.6),w(C.pos,Hi,null),l.tunnelCollide(C.pos,Hi,[]),C.vel.set(0,0,0),C.hp=3,C.down=!1,C.falling=!1,C.yaw=$.yaw,C.pitch=0,C.roll=0,C.bank=0,P.bodyPos.copy($.pos),l.body.position.copy($.pos),l.body.rotation.y=$.yaw,P.ctrl="drone",P.pick=null,n.motor(!0),Ne("relaunch",3500)}function et(S,Y){$.yaw-=Y.dYaw||0,$.pitch=Vt($.pitch-(Y.dPitch||0),-1.35,1.35);let le=!!Y.fast;Ke($.yaw,0,Be),Ve.set(Math.cos($.yaw),0,-Math.sin($.yaw)),me.set(0,0,0).addScaledVector(Be,Y.mz||0).addScaledVector(Ve,Y.mx||0),me.lengthSq()>1&&me.normalize(),me.multiplyScalar(le?h_:c_),$.vel.lerp(me,1-Math.exp(-9*S));let ve=$.vel.length(),xe=Math.max(1,Math.ceil(ve*S/.1));for(let Ze=0;Ze<xe;Ze++)$.pos.addScaledVector($.vel,S/xe),T($.pos,ho);$.pos.y=0,$.bob+=ve*S*2.1,$.stepD+=ve*S,$.stepD>(le?.85:.7)&&($.stepD=0,n.step(le,l.inTunnel(Se.copy($.pos).setY(1)))),P.speed=ve}function ht(){if(P.ctrl!=="walk")return null;let S=$.pos;if(P.pick&&Math.hypot(S.x-P.pick.pos.x,S.z-P.pick.pos.z)<1.9)return{kind:"pick",text:r().prompt["pick_"+P.pick.how]||r().prompt.pick_ground};if(Math.abs(S.z-l.fenceZ)<1.7&&Math.abs(S.x)<2.7)return{kind:"fence",text:r().prompt.fence};let Y=l.collapse;return(S.z>Y.z1&&S.z<Y.z1+1.6||S.z<Y.z0&&S.z>Y.z0-1.6)&&Math.abs(S.x)<2.7?{kind:"rubble",text:r().prompt.rubble}:P.holder==="drone"&&S.distanceTo(Ot)<3.2?{kind:"none",text:r().prompt.needDrone,warn:!0}:null}function g(){return P.ctrl!=="drone"||C.down||C.falling?null:C.pos.distanceTo(l.radio.position)<2.6?{kind:"radio",text:r().prompt.radio}:C.pos.distanceTo(l.bell.position)<2.4?{kind:"bell",text:r().prompt.bell}:null}function x(){let S=ht()||g();S&&(S.kind==="pick"?(n.pick(),we(Ye,1.4)):S.kind==="fence"?(n.fence(),we(()=>{let Y=$.pos.z>l.fenceZ?-1:1;$.pos.z=l.fenceZ+Y*1,$.pos.x=Vt($.pos.x,-2.2,2.2),$.vel.set(0,0,0)},1.4)):S.kind==="rubble"?(n.rubble(),we(()=>{let Y=l.collapse;$.pos.z=$.pos.z>Y.z1?Y.z0-1:Y.z1+1,$.pos.x=Vt($.pos.x,-2.2,2.2),$.vel.set(0,0,0)},2)):S.kind==="radio"?(n.radio(a),Ne(a?"radio2":"radio",6e3)):S.kind==="bell"&&(n.bell(),l.bell.userData.swing=1,ae("bellRung",()=>{})))}function L(S){return S.copy(t.position)}function U(S,Y,le){if(S.special==="well"){let xe=l.well;return Math.abs(Y.x-xe.x)<xe.half+.35&&Math.abs(Y.z-xe.z)<xe.half+.35?Y.y<-2&&le.y>.72||Y.y>.3&&Y.y<2.45&&le.y<-.72:!1}ft.subVectors(S.pos,Y);let ve=ft.length();return ve>S.dist||(ft.divideScalar(ve),Math.acos(Vt(ft.dot(le),-1,1))>S.cone+Math.min(.25,.3/Math.max(ve,.5)))?!1:!N(Y,S.pos)}let W=an();function D(S,Y){W.copy(l.ghost.position).setY(l.ghost.position.y+1.6),ft.subVectors(W,S);let le=ft.length();return le>11.5||(ft.divideScalar(le),Math.acos(Vt(ft.dot(Y),-1,1))>.24)?!1:!N(S,W)}function ce(){if(P.shootCd>0||P.ctrl==="drone"&&(C.falling||C.down))return;P.shootCd=.85,P.shots++;let S=L(an()),Y=t.getWorldDirection(an()),le=l.spirits.filter(rt=>U(rt,S,Y)),ve=le.filter(rt=>!rt.got),xe=P.phase==="final"&&D(S,Y);for(let rt of ve)rt.got=!0;n.shutter(P.ctrl==="walk");let Ze=ve.find(rt=>rt.main),Mt="";xe?Mt=r().cap.ghost:Ze?Mt=r().cap[Ze.id]:ve.length?Mt=r().cap[ve[0].id]||r().cap.hidden:le.length?Mt=r().cap.again:Mt=r().cap.nothing,s.photo({objs:le.map(rt=>rt.obj),ids:le.map(rt=>rt.id),ghost:xe,fresh:ve.map(rt=>rt.id),caption:Mt,phone:P.ctrl==="walk"}),(ve.length||xe)&&n.reveal(!!(Ze||xe)),Ze&&Z(Ze);for(let rt of ve)rt.main||(P.flags["h_"+rt.id]=!0);return xe&&G(),{got:le,fresh:ve,ghost:xe}}function Z(S){P.mains++;let Y=P.mains-1;for(let le of l.lanterns)le.group===Y&&(le.on=!0,le.lamp.material=le.matOn);for(let le of l.wisps)le.id===S.id&&(le.on=!1);if(S.id==="butsuma")for(let le of l.portraits)O(le);n.lanterns(),P.mains===3?(P.phase="final",l.ghost.position.copy(ah),l.ghost.rotation.y=0,l.ghost.visible=!1,y(()=>{Ne("final",9e3),n.song(!0)},2.6)):y(()=>Ne(P.mains===1?"lit1":"lit2",6500),2.6)}function G(){P.gotGhost=!0,P.holder=P.ctrl==="drone"?"drone":"phone",P.phase="escape",se.on=!0,se.wait=2.4,se.retreat=0,se.chaseT=0,se.pos.copy(l.ghost.position),l.ghost.visible=!0,s.flash("ghost"),P.glitch=1.2,n.wail(),n.song(!0,!0),Ne(P.holder==="drone"?"escape":"escapeWalk",7e3);for(let S of l.tunnelLamps)S.flicker=.6}let M=[];function y(S,Y){M.push({t:Y,fn:S})}function O(S){S.turned||(S.turned=!0,S.front&&(S.mesh.material.map=S.front,S.mesh.material.needsUpdate=!0),S.mesh.rotation.x=0,S.mesh.rotateX(.02))}let J=an();function H(S){if(l.ghost.children.forEach((ve,xe)=>{xe===0&&(ve.rotation.y=Math.sin(P.time*.7)*.08)}),K.intensity=jt(K.intensity,l.ghost.visible?3.2*Rd:0,3,S),l.ghostRobe&&(l.ghostRobe.opacity=l.ghost.visible?.78+Math.sin(P.time*9)*.06:0),P.phase!=="escape"||!se.on)return;P.ctrl==="drone"&&!C.falling&&!C.down?J.copy(C.pos):P.ctrl==="walk"?J.copy($.pos).setY(1.25):J.copy(C.pos),se.center.copy(se.pos).setY(se.pos.y+1.2),Se.subVectors(J,se.center);let Y=Se.length();if(l.ghost.rotation.y=jt(l.ghost.rotation.y,Math.atan2(Se.x,Se.z),4,S),se.wait>0){se.wait-=S;return}se.losT-=S,se.losT<=0&&(se.losT=.15,se.los=!N(se.center,J));let le;if(se.retreat>0){se.retreat-=S,Se.subVectors(co,se.pos),Se.y=0;let ve=Se.length();ve>.5&&se.pos.addScaledVector(Se,Math.min(2.2*S,ve)/ve);return}P.ctrl==="drone"?le=se.los?Sl.droneSeen:Sl.droneLost:le=se.los&&Y<40?Sl.walkSeen:Sl.walkLost,P.ctrl==="drone"&&(C.down||C.falling)&&(le=0),se.chaseT+=S,Y>.01&&se.center.addScaledVector(Se,Math.min(le*S,Y)/Y),se.pos.copy(se.center).setY(Math.max(-7,se.center.y-1.2)),l.ghost.position.copy(se.pos);for(let ve of l.tunnelLamps)ve.on&&Math.abs(ve.z-se.pos.z)<2.5&&Math.abs(se.pos.x)<4&&(ve.on=0,ve.lens.material.emissive.setHex(0),n.lampOff());for(let ve of l.lanterns)ve.on&&ve.pos.distanceTo(se.center)<2.2&&(ve.on=!1,ve.lamp.material=ve.matOff);Y<1.1&&P.caughtT<0&&Q()}function Q(){s.flash("caught"),P.glitch=1.5,n.caught(),P.ctrl==="drone"?(Ce(),Ne("caughtDrone",6e3),se.retreat=7,se.wait=0):(P.caughtT=0,we(()=>{$.pos.copy(Js),$.vel.set(0,0,0),$.yaw=0,$.pitch=0,P.bodyPos.copy(Js),se.pos.copy(co),l.ghost.position.copy(se.pos),se.wait=9,se.retreat=0,P.holder==="phone"?(P.holder=null,P.phase="final",se.on=!1,l.ghost.visible=!1,P.gotGhost=!1,l.ghost.position.copy(ah),l.ghost.rotation.y=0,Ne("phoneLost",8e3)):Ne("caughtWalk",7e3),P.caughtT=-1},3.2))}function ge(S){P.phase="done",P.walkClear=S==="walk",P.endT=0,se.on=!1,n.song(!1),n.motor(S==="drone"),Ne("arrive",5e3)}function te(S){let Y=P.endT;P.endT+=S;let le=P.endT;l.ghost.visible=!1,P.ctrl==="drone"?(Se.set(Ot.x-1.1,1.9,Ot.z-4.4),C.pos.lerp(Se,1-Math.exp(-1.6*S)),Oe.subVectors(l.rearSeat,C.pos),C.yaw=jt(C.yaw,Math.atan2(-Oe.x,-Oe.z),3,S),C.pitch=jt(C.pitch,Math.atan2(Oe.y,Math.hypot(Oe.x,Oe.z)),3,S),C.roll=jt(C.roll,0,3,S)):(Se.set(Ot.x-1,0,Ot.z-4.2),$.pos.lerp(Se,1-Math.exp(-1.4*S)),Oe.subVectors(l.rearSeat,ft.copy($.pos).setY(Ad)),$.yaw=jt($.yaw,Math.atan2(-Oe.x,-Oe.z),3,S),$.pitch=jt($.pitch,Math.atan2(Oe.y,Math.hypot(Oe.x,Oe.z)),3,S)),Y<3.2&&le>=3.2&&(n.shutter(P.ctrl==="walk"),s.photo({objs:[l.rearGhost],ids:["rear"],ghost:!1,fresh:[],caption:r().cap.rear,phone:P.ctrl==="walk",rear:!0,hold:6}),n.reveal(!0)),Y<8.6&&le>=8.6&&!P.ended&&(P.ended=!0,P.mode="end",s.ending(oe()))}function oe(){let S=l.spirits.filter(le=>!le.main&&le.got).length,Y=l.spirits.filter(le=>le.got).length+(P.gotGhost?1:0);return{time:P.playTime,crashes:P.crashes,photos:Y,total:l.spirits.length+1,hidden:S,zeroCrash:P.crashes===0,walkClear:P.walkClear}}function be(){if(P.ctrl!=="drone"||C.down||C.falling)return;let S=C.pos;S.z<7&&ae("fence",()=>Ne("fence",7e3)),S.z<l.fenceZ-.6&&ae("tunnel",()=>{Ne("tunnel",6500)}),S.z<-21&&ae("collapse",()=>Ne("collapse",7e3)),S.z<l.collapse.z0-.5&&ae("past",()=>{Ne("pastCollapse",6e3)}),S.z<-61&&ae("village",()=>{P.phase=P.phase==="intro"?"explore":P.phase,Ne("village",9e3),n.village()}),l.inTunnel(S)&&S.z<-14&&S.z>-21&&ae("radioNear",()=>n.radio(a));let Y=v(S);Y&&Y.name==="towerTop"&&S.y>10.6&&ae("tower",()=>Ne("tower",9e3)),Y&&Y.name==="house1"?(ae("h1",()=>Ne("house1",7e3)),P.h1T+=1/60):P.h1T=Math.max(0,P.h1T-1/60),Y&&Y.name==="well"&&S.y<-1.5&&ae("wellIn",()=>Ne("well",7e3)),Y&&Y.name==="kura"&&ae("kuraIn",()=>Ne("kura",7e3)),P.phase==="final"&&S.z<-118&&ae("toriiNear",()=>Ne("torii",6e3))}function F(){P.ctrl==="walk"&&$.pos.z<l.fenceZ-1&&ae("walkTunnel",()=>Ne("walkTunnel",6e3))}function pe(){let S=r().hints;if(P.phase==="done")return S.done;if(P.ctrl==="walk")return P.holder==="phone"?S.walkEscape:P.pick&&S["walk_"+P.pick.how]||S.walk;if(P.phase==="escape")return S.escape;if(P.phase==="final")return S.final;let Y=C.pos;if(Y.z>l.fenceZ)return S.fence;if(Y.z>l.collapse.z0-1)return S.collapse;let le=l.spirits.filter(ve=>ve.main&&!ve.got).map(ve=>S[ve.id]);return[S.village,...le].join(`
`)}let ue=0,ye=an();function Ae(S){if(ue-=S,ue<=0){ue=.2;let ve=z.filter(xe=>xe.on).map(xe=>[xe,xe.pos.distanceToSquared(ye)]).sort((xe,Ze)=>xe[1]-Ze[1]).slice(0,B);q.forEach((xe,Ze)=>{xe.userData.a=ve[Ze]?ve[Ze][0]:null})}for(let ve of q){let xe=ve.userData.a;if(!xe){ve.intensity=jt(ve.intensity,0,8,S);continue}ve.position.copy(xe.pos),ve.color.copy(xe.col),ve.distance=xe.dist*1.6;let Ze=xe.flicker?1-xe.flicker*(.5+.5*Math.sin(P.time*23+xe.pos.z)*Math.sin(P.time*5.3+xe.pos.x)):xe.group!==void 0?.92+.08*Math.sin(P.time*9+xe.pos.z):1;ve.intensity=jt(ve.intensity,xe.power*Rd*Ze*(typeof xe.on=="number"?xe.on:1),10,S)}for(let ve of l.tunnelLamps){(P.phase==="intro"||P.phase==="explore")&&!ve.on&&P.flags.tunnel&&ye.z<ve.z-3&&P.ctrl==="drone"&&(ve.on=.001,n.lampOn(ve.pos)),typeof ve.on=="number"&&ve.on>0&&ve.on<1&&(ve.on=Math.min(1,ve.on+S*(Math.random()<.2?0:1.2)));let xe=typeof ve.on=="number"?ve.on:0;ve.lens.material.emissive.setRGB(1*xe,.55*xe,.15*xe),ve.lens.material.emissiveIntensity=2.2}let Y=P.ctrl==="drone",le=Y&&!C.down&&!C.falling;l.hemi.intensity=jt(l.hemi.intensity,(P.mode==="title"?1.6:le?1.9:Y?.8:.55)*A,2,S),e.fog.density=jt(e.fog.density,P.mode==="title"?.012:le?.028:.042,2,S),l.moon.intensity=jt(l.moon.intensity,P.mode==="title"?1.4:.42,2,S),P.mode==="title"?V.intensity=0:Y?(V.color.setHex(14676735),V.angle=.62,V.distance=30,V.intensity=jt(V.intensity,le?46*(1-P.glitch*.6*Math.random()):C.falling?20*Math.random():0,14,S),V.position.copy(ye),t.getWorldDirection(Se),V.target.position.copy(ye).addScaledVector(Se,8)):(V.color.setHex(16770751),V.angle=.44,V.distance=24,V.intensity=jt(V.intensity,62*(.96+.04*Math.sin(P.time*31)),10,S),t.getWorldDirection(Se),V.position.copy(ye).addScaledVector(Ve,.22).add(Oe.set(0,-.25,0)),V.target.position.copy(ye).addScaledVector(Se,8)),re.intensity=!Y&&C.down?Math.sin(P.time*6)>0?1.2:.1:0,l.droneLed.material.color.setHex(Math.sin(P.time*6)>0?16719904:3145728)}function Pe(S){for(let xe of l.wisps){xe.m.position.set(xe.base.x+Math.sin(P.time*.7+xe.base.z)*.6,xe.base.y+Math.sin(P.time*1.3+xe.base.x)*.4,xe.base.z+Math.cos(P.time*.6)*.5);let Ze=jt(xe.m.scale.x,xe.on&&P.mode!=="title"||P.mode==="title"?1:.001,2,S);xe.m.scale.setScalar(Ze),xe.m.visible=Ze>.01}if(l.bell.userData.swing&&(l.bell.userData.swing*=1-S*.6,l.bell.rotation.z=Math.sin(P.time*7)*.4*l.bell.userData.swing),P.ctrl==="drone"&&P.h1T>2){t.getWorldDirection(Se);let xe=0;for(let Ze of l.portraits)if(xe++,!(Ze.turned||P.h1T<2+xe*1.3)&&(Oe.subVectors(Ze.mesh.position,ye).normalize(),Oe.dot(Se)<.55)){O(Ze),n.creak();break}}let Y=l.regions.find(xe=>xe.name==="kura");if(Y&&I(ye,Y)){t.getWorldDirection(Se);for(let xe of l.dolls){Oe.subVectors(xe.position,ye);let Ze=Oe.length();if(Oe.divideScalar(Ze),Oe.dot(Se)<.7){let Mt=Math.atan2(ye.x-xe.position.x,ye.z-xe.position.z);Math.abs(xe.rotation.y-Mt)>.05&&(xe.rotation.y=Mt,xe.userData.turned||(xe.userData.turned=1,n.creak()))}}}let le=l.droneMesh;le.visible=P.ctrl==="walk",le.position.copy(C.pos),C.down?le.rotation.set(.5,C.yaw,.35):le.rotation.set(0,C.yaw,0),l.body.visible=P.ctrl==="drone"&&P.mode!=="title";let ve=de;for(let xe=0;xe<j;xe++){let Ze=ve[xe*3],Mt=ve[xe*3+1],rt=ve[xe*3+2];Mt+=Math.sin(P.time*.5+xe)*.002,Ze+=Math.sin(P.time*.3+xe*1.7)*.002,Ze-ye.x>6&&(Ze-=12),Ze-ye.x<-6&&(Ze+=12),Mt-ye.y>6&&(Mt-=12),Mt-ye.y<-6&&(Mt+=12),rt-ye.z>6&&(rt-=12),rt-ye.z<-6&&(rt+=12),ve[xe*3]=Ze,ve[xe*3+1]=Mt,ve[xe*3+2]=rt}ie.attributes.position.needsUpdate=!0}function $e(S){if(P.mode==="title"){let le=P.time*.05+.6;t.position.set(Math.sin(le)*46,24+Math.sin(P.time*.13)*3,-98+Math.cos(le)*46),t.lookAt(0,2,-98),ye.copy(t.position);return}P.shake=Math.max(0,P.shake-S*1.6);let Y=P.shake*P.shakeK;if(P.ctrl==="drone"){t.position.copy(C.pos);let le=C.down?0:.0016+P.speed*25e-5;t.rotation.set(C.pitch+(Math.random()-.5)*(le+Y*.05),C.yaw+(Math.random()-.5)*Y*.05,-C.roll+(Math.random()-.5)*Y*.08,"YXZ")}else{let le=Math.sin($.bob*Math.PI)*.035*Math.min(1,P.speed/2);t.position.copy($.pos).setY(Ad+le),t.rotation.set($.pitch+(Math.random()-.5)*Y*.04,$.yaw,Math.sin($.bob*Math.PI*.5)*.006,"YXZ")}ye.copy(t.position),t.getWorldDirection(Be),Ve.set(Math.cos(t.rotation.y),0,-Math.sin(t.rotation.y)),P.fovKick=jt(P.fovKick,P.ctrl==="drone"?Math.max(0,P.speed-5)*.9:0,4,S)}function ct(){let S=0;for(let Y of l.spirits){if(Y.got)continue;let le=Y.pos.distanceTo(ye),ve=Y.main?11:6;S=Math.max(S,Vt(1-le/ve,0,1)*(Y.main?.75:.4))}return P.phase==="final"&&(S=Math.max(S,Vt(1-ye.distanceTo(ah)/20,0,1))),P.phase==="escape"&&l.ghost.visible&&(S=Math.max(S,Vt(1-ye.distanceTo(se.center)/18,0,1)*1.1)),S}function Te(S,Y={}){P.time+=S;for(let xe=M.length-1;xe>=0;xe--)if(M[xe].t-=S,M[xe].t<=0){let Ze=M[xe].fn;M.splice(xe,1),Ze()}if(P.mode==="title"){$e(S),Pe(S),Ae(S);return}P.mode==="play"&&P.phase!=="done"&&(P.playTime+=S),P.busy>0&&(P.busy-=S,!P.busyMid&&P.busy<P.busyDur/2&&(P.busyMid=!0,P.busyFn()),P.busy<=0&&s.fade(!1));let le=P.mode==="play"&&P.busy<=0&&P.phase!=="done";P.shootCd-=S,P.glitch=Math.max(0,P.glitch-S*1.4),P.ctrl==="drone"?_e(S,le?Y:{}):et(S,le?Y:{}),P.downT>0&&(P.downT-=S,P.downT<=0&&we(it,1.6)),P.phase==="done"&&te(S),$e(S),le&&Y.shoot&&ce(),le&&Y.use&&x(),be(),F(),H(S),P.phase==="escape"&&P.busy<=0&&(P.ctrl==="drone"&&P.holder==="drone"&&!C.falling&&!C.down&&C.pos.distanceTo(u_)<2.7&&ge("drone"),P.ctrl==="walk"&&P.holder==="phone"&&Math.hypot($.pos.x-Ot.x,$.pos.z-Ot.z)<3.8&&ge("walk")),Pe(S),Ae(S),P.noise=jt(P.noise,ct(),3,S);let ve=le?ht()||g():null;ve?s.prompt(ve.text,ve.warn?"warn":"",!ve.warn):s.prompt(null),n.listener(ye,Be),n.rotor(C.pos,P.ctrl==="drone"?P.speed:C.vel.length(),!C.down&&!C.falling&&P.mode==="play",C.falling),n.interference(P.noise),l.ghost.visible&&n.ghostAt(l.ghost.position,ye.distanceTo(l.ghost.position)),n.ghostOn(l.ghost.visible&&P.phase==="escape"),n.space(P.ctrl==="drone"?l.inTunnel(ye)?2:v(ye)?1:0:l.inTunnel(ye)?2:0),s.hud(Qe())}function Qe(){let S=P.ctrl==="walk"&&P.pick?Math.hypot($.pos.x-P.pick.pos.x,$.pos.z-P.pick.pos.z):-1,Y=l.spirits.filter(le=>le.got).length+(P.gotGhost?1:0);return{ctrl:P.ctrl,hp:C.hp,time:P.playTime,photos:Y,total:l.spirits.length+1,mains:P.mains,dist:S,speed:P.speed,alt:C.pos.y-l.groundAt(C.pos.x,C.pos.z),holder:P.holder,phase:P.phase,noise:P.noise,glitch:P.glitch,down:C.down||C.falling}}function lt(){P.mode="play",P.playTime=0,t.position.copy(C.pos),n.motor(!0),l.ghost.visible=!1,Ne("intro",9e3),y(()=>Ne(s.isTouch?"howTouch":"howPC",9e3),9.5)}return{S:P,D:C,P:$,G:se,W:l,step:Te,start:lt,hint:pe,shoot:ce,stats:oe,blocked:N,spiritVisible:U,setShake(S){P.shakeK=S?1:.25},setShadows(S){V.castShadow=S&&!o},setFly(S){P.fly=S},fov(){return P.fovKick},camPos:ye}}var uo={label:"NIGHT DIORAMA",no:"04"},d_="Wonderloom",Al="hauntdrone",Le=i=>document.querySelector(i),lh=new URLSearchParams(location.search),Vi=(navigator.language||"en").toLowerCase().startsWith("ja")?"ja":"en";(lh.get("lang")==="ja"||lh.get("lang")==="en")&&(Vi=lh.get("lang"));var bi=()=>bd[Vi],Jn="ontouchstart"in window||window.matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",Jn);var Tt={sens:1,fov:78,shake:!0,quality:Jn?"low":"high",fly:"look"};try{Object.assign(Tt,JSON.parse(localStorage.getItem(Al+".settings")||"{}"))}catch{}var po=()=>{try{localStorage.setItem(Al+".settings",JSON.stringify(Tt))}catch{}},Fd=!1;try{Fd=localStorage.getItem(Al+".cleared")==="1"}catch{}var Tn=Le("#scene"),pn;try{if(pn=new pl({canvas:Tn,antialias:!Jn,powerPreference:"high-performance"}),!pn.getContext())throw new Error("no webgl")}catch(i){throw Le("#title .card").innerHTML=`<h1>${bi().title}</h1><p>${bi().noWebgl}</p><p class="webgl-fix">${bi().noWebglFix}</p>`,Le("#title").classList.add("show"),i}pn.toneMapping=as;pn.toneMappingExposure=1.35;pn.outputColorSpace=nn;pn.shadowMap.enabled=!0;pn.shadowMap.type=Ea;var Rl=new _r,Gi=new sn(Tt.fov,1,.05,420),er=new Ml,ds=new _l(pn);ds.addPass(new yl(Rl,Gi));var ph=new Zs(new Ee(256,256),.6,.45,.78);ds.addPass(ph);var $n=new Ys({uniforms:{tDiffuse:{value:null},uTime:{value:0},uMode:{value:1},uNoise:{value:0},uGlitch:{value:0},uFlash:{value:0},uFlashCol:{value:new je(0,0,0)},uRes:{value:new Ee(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uMode, uNoise, uGlitch, uFlash; uniform vec3 uFlashCol; uniform vec2 uRes; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv; vec2 d = uv - 0.5; float r = dot(d, d);
      // a little lens barrel on the drone camera
      uv = 0.5 + d * (1.0 + uMode * 0.07 * r);
      // signal trouble: rows slide sideways near spirits and when hit
      float row = floor(uv.y * 90.0);
      float jag = (h(vec2(row, floor(uTime * 24.0))) - 0.5) * step(0.86 - uNoise * 0.5 - uGlitch * 0.6, h(vec2(row * 0.7, floor(uTime * 9.0))));
      uv.x += jag * (0.012 * uNoise + 0.05 * uGlitch) * uMode;
      float ca = 0.0012 + uMode * (0.0016 + uNoise * 0.004 + uGlitch * 0.01);
      vec3 c = vec3(texture2D(tDiffuse, uv + d * ca).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - d * ca).b);
      float n = h(vUv * vec2(1213.9, 787.2) + uTime);
      if (uMode > 0.5) {
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        vec3 nv = vec3(0.55, 1.0, 0.86) * pow(l, 0.82) * 1.15;
        c = mix(c, nv, 0.62);
        c *= 0.9 + 0.1 * sin(uv.y * uRes.y * 1.6);
        c += (n - 0.5) * (0.06 + uNoise * 0.16 + uGlitch * 0.3);
        float band = smoothstep(0.0, 0.02, abs(fract(uv.y * 0.6 - uTime * 0.35) - 0.5) - 0.48);
        c += (1.0 - band) * 0.04 * (0.4 + uNoise);
        c *= 1.0 - 0.55 * r * 2.2;
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) c = vec3(0.0);
      } else {
        c *= 1.0 - 0.6 * r * 2.4;
        c += (n - 0.5) * 0.045 * (0.4 + c);
      }
      c = mix(c, uFlashCol, uFlash);
      gl_FragColor = vec4(c, 1.0);
    }`});ds.addPass($n);ds.addPass(new vl);var wl=Le("#msg"),f_=Le("#msgText"),Pd=null,El=0,Od=new je,Tl=null,Bd=[],Id=null,mh={isTouch:Jn,say(i,e=4500){f_.textContent=i,wl.classList.add("show"),clearTimeout(Pd),Pd=setTimeout(()=>wl.classList.remove("show"),e)},prompt(i,e,t){Le("#cross").classList.toggle("aim",!!t);let n=Le("#prompt");if(document.body.classList.toggle("canuse",!!i&&e!=="warn"),!i){n.classList.remove("show");return}let r=(e==="warn"||Jn?"":"[E] ")+i;n.textContent!==r&&(n.textContent=r),n.classList.add("show"),n.classList.toggle("warn",e==="warn")},fade(i){Le("#fade").classList.toggle("show",i)},flash(i){El=i==="hit"?.4:.65,Od.set(i==="ghost"?2078884:i==="hit"?16777215:7997968)},shake(){document.body.classList.remove("shake"),document.body.offsetWidth,document.body.classList.add("shake"),setTimeout(()=>document.body.classList.remove("shake"),460)},hud:i=>x_(i),photo(i){Tl=i},ending:i=>setTimeout(()=>kd(i),400)},Dt=Cd({scene:Rl,camera:Gi,sfx:er,ui:mh,text:bi,lowSpec:Jn,second:Fd,fly:Tt.fly});Dt.setShake(Tt.shake);var Qs=Le("#shotCv"),Ks=Qs.getContext("2d"),js=document.createElement("canvas");js.width=192;js.height=144;var p_=js.getContext("2d");function m_(i){let e=[...i.objs];i.ghost&&e.push(Dt.W.ghost);let t=e.map(c=>c.visible);e.forEach(c=>{c.visible=!0});let n=Dt.W.ghostRobe?Dt.W.ghostRobe.opacity:0;i.ghost&&Dt.W.ghostRobe&&(Dt.W.ghostRobe.opacity=.85),pn.render(Rl,Gi);let s=pn.domElement.width,r=pn.domElement.height,o=s,a=s*.75;a>r&&(a=r,o=r/.75),Ks.drawImage(pn.domElement,(s-o)/2,(r-a)/2,o,a,0,0,Qs.width,Qs.height),e.forEach((c,h)=>{c.visible=t[h]}),Dt.W.ghostRobe&&(Dt.W.ghostRobe.opacity=n),g_(i.phone),Le("#shotCap").textContent=i.caption;let l=i.ghost||i.rear;Le("#shot").classList.toggle("big",!!l),Le("#shot").classList.add("show"),clearTimeout(Id),Id=setTimeout(()=>Le("#shot").classList.remove("show"),(i.hold||(l?3.6:2.6))*1e3),Le("#flash").classList.remove("on"),Le("#flash").offsetWidth,Le("#flash").classList.add("on"),(i.fresh.length||i.ghost||i.rear)&&(p_.drawImage(Qs,0,0,js.width,js.height),Bd.push({url:js.toDataURL("image/jpeg",.72),caption:i.caption,ghost:i.ghost||i.rear})),zd()}function g_(i){let e=Qs.width,t=Qs.height,n=Ks.getImageData(0,0,e,t),s=n.data;for(let r=0;r<t;r++)for(let o=0;o<e;o++){let a=(r*e+o)*4,l=o/e-.5,c=r/t-.5,h=1-(l*l+c*c)*1.6,f=s[a],u=s[a+1],d=s[a+2],_=.299*f+.587*u+.114*d,w=(Math.random()-.5)*22;i?(f=f*1.05+10,u=u*.98+4,d=d*.9):(f=_*.62+f*.25,u=_*1.02+u*.1,d=_*.9+d*.12,r%3===0&&(f*=.86,u*=.86,d*=.86)),s[a]=Math.max(0,Math.min(255,f*h+w)),s[a+1]=Math.max(0,Math.min(255,u*h+w)),s[a+2]=Math.max(0,Math.min(255,d*h+w))}Ks.putImageData(n,0,0),Ks.font="bold 13px monospace",Ks.fillStyle=i?"rgba(255,170,70,0.9)":"rgba(190,255,230,0.85)",Ks.fillText(i?"'96 8 13":"REC 02:13",e-86,t-10)}function zd(){let i=Le("#album"),e=Dt.stats();i.children.length!==e.total&&(i.innerHTML="<i></i>".repeat(e.total));let t=Dt.W.spirits.filter(n=>n.got).length;[...i.children].forEach((n,s)=>{n.className=s<t?"on":s===e.total-1&&Dt.S.gotGhost?"gh":""})}var Ld=i=>String(Math.floor(i)).padStart(2,"0"),Zn={};function x_(i){let e=document.body.classList;e.toggle("drone",i.ctrl==="drone"),e.toggle("walk",i.ctrl==="walk"),e.toggle("hp2",i.ctrl==="drone"&&i.hp===2),e.toggle("hp1",i.ctrl==="drone"&&i.hp<=1),e.toggle("level",Tt.fly==="level"),e.toggle("holding",!!i.holder&&i.phase==="escape"),e.toggle("seek",i.ctrl==="walk"&&i.dist>=0);let t=bi();if(i.ctrl==="drone"){let r=780+i.time;Le("#tc").textContent=`02:${Ld(r/60%60)}:${Ld(r%60)}`;let o=Le("#bat").children;for(let h=0;h<3;h++)o[h].className=h<i.hp?"":"off";Le("#bat").classList.toggle("low",i.hp===1);let a=`ALT ${Math.max(0,i.alt).toFixed(1).padStart(5)} m
SPD ${String(Math.round(i.speed*3.6)).padStart(3)} km/h`;a!==Zn.ro&&(Le("#readout").textContent=a,Zn.ro=a);let l=Math.max(0,4-Math.round(i.noise*4)),c="SIGNAL "+"\u25AE".repeat(l)+"\u25AF".repeat(4-l);c!==Zn.sig&&(Le("#sig").textContent=c,Zn.sig=c),Le("#sig").classList.toggle("hot",i.noise>.55)}else{let r=t.hud.walk;if(i.holder==="phone"?r+=" \u30FB "+t.hud.phone+"\uFF1A"+t.hud.hold:i.dist>=0&&(r+=` \u30FB ${t.hud.to} ${Math.round(i.dist)} m`),r!==Zn.ph&&(Le("#phoneTxt").textContent=r,Zn.ph=r),i.dist>=0&&Dt.S.pick){let o=Dt.P,a=Dt.S.pick.pos,c=Math.atan2(-(a.x-o.pos.x),-(a.z-o.pos.z))-o.yaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;Le("#arrow i").style.transform=`rotate(${(-c).toFixed(3)}rad)`,Le("#dist").textContent=`${Math.round(i.dist)} m`}}let n=`${t.hud.photos} ${i.photos}/${i.total}`;n!==Zn.photos&&(Le("#photos").textContent=n,Zn.photos=n);let s="\u25CF "+t.hud.hold+(i.holder==="phone"?"\uFF08"+t.hud.phone+"\uFF09":"");s!==Zn.hold&&(Le("#holder").textContent=s,Zn.hold=s),$n.uniforms.uMode.value+=((i.ctrl==="drone"&&!i.down?1:i.ctrl==="drone"?.7:0)-$n.uniforms.uMode.value)*.2,$n.uniforms.uNoise.value=Math.min(1.2,i.noise),$n.uniforms.uGlitch.value=i.glitch+(i.ctrl==="drone"&&i.down?.5:0)}function __(i){let e=Math.floor(i/60),t=Math.floor(i%60);return`${e}:${String(t).padStart(2,"0")}`}var Dd=null;function kd(i){Dd=i;try{localStorage.setItem(Al+".cleared","1")}catch{}document.pointerLockElement&&document.exitPointerLock();let e=bi().ending,t=[i.zeroCrash&&e.zero,i.walkClear&&e.walk,i.photos>=i.total&&e.all].filter(Boolean),n=Le("#ending");n.innerHTML=`
    <div class="card">
      <div class="series">${uo.label} ${uo.no}</div>
      <h2>${e.title}</h2>
      ${e.lines.map((s,r)=>`<p class="${r<2?"verse":""}">${s}</p>`).join("")}
      <p class="time">${e.time} ${__(i.time)} \u30FB ${e.photos} ${i.photos}/${i.total} \u30FB ${e.crashes} ${i.crashes}</p>
      ${t.length?`<div class="badges">${t.map(s=>`<span>${s}</span>`).join("")}</div>`:""}
      <p class="dim small">${e.album}</p>
      <div class="strip">${Bd.map((s,r)=>`<figure style="--r:${r*37%7-3}deg"><img src="${s.url}" alt=""><figcaption>${s.caption}</figcaption></figure>`).join("")}</div>
      <p class="support">${e.support}</p>
      <p class="dim small">${e.prev}</p>
      <p class="credit">${e.song}</p>
      <p class="credit">${bi().title} \u2014 ${d_} \xB7 Made with three.js</p>
      <div class="row"><button id="againBtn" class="primary">${e.again}</button><button id="endLang">${bi().lang}</button></div>
    </div>`,n.classList.add("show"),Cl=!0,Le("#againBtn").addEventListener("click",()=>location.reload()),Le("#endLang").addEventListener("click",()=>{Vi=Vi==="ja"?"en":"ja",Xi(),kd(Dd)})}function Xi(){let i=bi();document.documentElement.lang=Vi,document.title=i.title+" \u2014 "+uo.label,document.querySelectorAll(".series").forEach(e=>{e.textContent=`${uo.label} ${uo.no}`}),Le("#hudTitle").textContent=i.title,Le("#tTitle").textContent=i.title,Le("#tSub").textContent=i.subtitle,Le("#tPlay").textContent=i.playtime,Le("#tCtrl").textContent=Jn?i.controlsTouch:i.controlsPC,Le("#startBtn").textContent=i.start,Le("#langBtn").textContent=i.lang,Le("#langBtn2").textContent=i.lang,Le("#hintBtn").textContent=i.hint,Le("#setBtn").textContent=i.settings,Le("#soundBtn").textContent=i.sound+(er.muted?" \xD7":""),Le("#pauseText").textContent=i.clickToPlay,Le("#shootBtn").textContent=i.btn.shoot,Le("#useBtn").textContent=i.btn.use,Le("#upBtn").textContent=i.btn.up,Le("#downBtn").textContent=i.btn.down,Le("#flyLabel").textContent=i.fly,Le("#flyBtn").textContent=Tt.fly==="level"?i.flyLevel:i.flyLook,Le("#sensLabel").textContent=i.sens,Le("#fovLabel").textContent=i.fov,Le("#shakeLabel").textContent=i.shake,Le("#qLabel").textContent=i.quality,Le("#shakeBtn").textContent=Tt.shake?i.on:i.off,Le("#qBtn").textContent=Tt.quality==="high"?i.qHigh:i.qLow,Le("#setTitle").textContent=i.settings,Le("#closeSet").textContent=i.close,Zn={}}function gh(){let i=Tt.quality==="high";pn.setPixelRatio(Math.min(window.devicePixelRatio||1,i?2:1)),pn.shadowMap.enabled=i,Dt.setShadows(i),ph.enabled=i,Rl.traverse(e=>{e.isMesh&&e.material&&e.material.needsUpdate!==void 0&&(e.material.needsUpdate=!0)}),Xd()}var mo=new Set,en={dYaw:0,dPitch:0,use:!1,shoot:!1},mn={id:null,x:0,y:0,mx:0,mz:0,fast:!1},Ln=!1,Cl=!1,fo=!1,dh=!1,fh=!1;window.addEventListener("keydown",i=>{if(!Ln)return;let e=i.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&i.preventDefault(),mo.add(e),!i.repeat&&((e==="KeyE"||e==="KeyF"||e==="Enter")&&(en.use=!0),e==="KeyH"&&mh.say(Dt.hint(),9e3),(e==="KeyQ"||e==="KeyR")&&(en.shoot=!0))});window.addEventListener("keyup",i=>{mo.delete(i.code)});window.addEventListener("blur",()=>mo.clear());var Nd=()=>.0022*Tt.sens,go=!("requestPointerLock"in Tn);document.addEventListener("mousemove",i=>{Ln&&(document.pointerLockElement!==Tn&&!(go&&i.buttons)||(en.dYaw+=i.movementX*Nd(),en.dPitch+=i.movementY*Nd()))});document.addEventListener("pointerlockerror",()=>{go=!0,fo=!1,Le("#pause").classList.remove("show")});Tn.addEventListener("mousedown",i=>{if(!(!Ln||Jn)){if(document.pointerLockElement!==Tn&&!go){Pl();return}i.button===0&&(en.shoot=!0),i.button===2&&(en.use=!0)}});Tn.addEventListener("contextmenu",i=>i.preventDefault());function Pl(){if(!(Jn||go))try{let i=Tn.requestPointerLock({unadjustedMovement:!1});i&&i.catch&&i.catch(()=>Tn.requestPointerLock())}catch{Tn.requestPointerLock()}}document.addEventListener("pointerlockchange",()=>{Jn||(fo=Ln&&!Cl&&!go&&document.pointerLockElement!==Tn,Le("#pause").classList.toggle("show",fo&&!Le("#settings").classList.contains("show")))});Le("#pause").addEventListener("click",()=>{Pl()});var bl=56,ch=.14,xh=new Map,Wi=Le("#stick"),Hd=Le("#knob");function y_(){let i=Wi.getBoundingClientRect();return{x:i.left+i.width/2,y:i.top+i.height/2}}function Gd(i){let e=y_(),t=i.clientX-e.x,n=i.clientY-e.y,s=Math.hypot(t,n);s>bl&&(t*=bl/s,n*=bl/s);let r=Math.min(1,s/bl),o=r<ch?0:Math.pow((r-ch)/(1-ch),1.35),a=Math.atan2(n,t);mn.mx=Math.cos(a)*o,mn.mz=-Math.sin(a)*o,mn.fast=r>.94,Hd.style.transform=`translate(${t}px, ${n}px)`,Wi.classList.toggle("fast",mn.fast)}function v_(){mn.id=null,mn.mx=0,mn.mz=0,mn.fast=!1,Hd.style.transform="",Wi.classList.remove("on","fast")}Wi.addEventListener("touchstart",i=>{if(i.preventDefault(),i.stopPropagation(),!Ln||mn.id!==null)return;let e=i.changedTouches[0];mn.id=e.identifier,Wi.classList.add("on"),Gd(e)},{passive:!1});Wi.addEventListener("touchmove",i=>{i.preventDefault(),i.stopPropagation();for(let e of i.changedTouches)e.identifier===mn.id&&Gd(e)},{passive:!1});var Vd=i=>{for(let e of i.changedTouches)e.identifier===mn.id&&v_()};Wi.addEventListener("touchend",Vd);Wi.addEventListener("touchcancel",Vd);Tn.addEventListener("touchstart",i=>{if(Ln){for(let e of i.changedTouches)xh.set(e.identifier,{x:e.clientX,y:e.clientY});i.preventDefault()}},{passive:!1});Tn.addEventListener("touchmove",i=>{if(Ln){for(let e of i.changedTouches){let t=xh.get(e.identifier);t&&(en.dYaw+=(e.clientX-t.x)*.0058*Tt.sens,en.dPitch+=(e.clientY-t.y)*.0058*Tt.sens,t.x=e.clientX,t.y=e.clientY)}i.preventDefault()}},{passive:!1});var Wd=i=>{for(let e of i.changedTouches)xh.delete(e.identifier)};Tn.addEventListener("touchend",Wd);Tn.addEventListener("touchcancel",Wd);var Il=(i,e,t)=>{let n=Le(i);n.addEventListener("touchstart",s=>{s.preventDefault(),s.stopPropagation(),e(),n.classList.add("down")},{passive:!1}),n.addEventListener("touchend",s=>{s.preventDefault(),n.classList.remove("down"),t&&t()}),n.addEventListener("touchcancel",()=>{n.classList.remove("down"),t&&t()}),n.addEventListener("mousedown",s=>{s.stopPropagation(),e()}),t&&n.addEventListener("mouseup",t)};Il("#shootBtn",()=>{en.shoot=!0});Il("#useBtn",()=>{en.use=!0});Il("#upBtn",()=>{dh=!0},()=>{dh=!1});Il("#downBtn",()=>{fh=!0},()=>{fh=!1});Le("#startBtn").addEventListener("click",()=>{er.init(),Le("#title").classList.remove("show"),document.body.classList.add("playing"),Ln=!0,Dt.start(),zd(),Pl()});Le("#langBtn").addEventListener("click",()=>{let i=new URL(location.href);i.searchParams.set("lang",Vi==="ja"?"en":"ja"),location.replace(i.toString())});Le("#langBtn2").addEventListener("click",i=>{i.stopPropagation(),Vi=Vi==="ja"?"en":"ja",Xi()});Le("#hintBtn").addEventListener("click",i=>{i.stopPropagation(),er.click(),mh.say(Dt.hint(),9e3)});Le("#soundBtn").addEventListener("click",i=>{i.stopPropagation(),er.setMuted(!er.muted),Xi()});Le("#setBtn").addEventListener("click",i=>{i.stopPropagation(),document.pointerLockElement&&document.exitPointerLock(),Le("#settings").classList.add("show"),Le("#pause").classList.remove("show")});Le("#closeSet").addEventListener("click",()=>{Le("#settings").classList.remove("show"),Ln&&!Cl&&(Jn?fo=!1:Pl())});Le("#sens").value=Tt.sens;Le("#fov").value=Tt.fov;Le("#sens").addEventListener("input",i=>{Tt.sens=+i.target.value,po()});Le("#fov").addEventListener("input",i=>{Tt.fov=+i.target.value,po()});Le("#flyBtn").addEventListener("click",()=>{Tt.fly=Tt.fly==="look"?"level":"look",Dt.setFly(Tt.fly),po(),Xi()});Le("#shakeBtn").addEventListener("click",()=>{Tt.shake=!Tt.shake,Dt.setShake(Tt.shake),po(),Xi()});Le("#qBtn").addEventListener("click",()=>{Tt.quality=Tt.quality==="high"?"low":"high",po(),gh(),Xi()});wl.addEventListener("click",()=>wl.classList.remove("show"));document.addEventListener("visibilitychange",()=>{document.hidden&&mo.clear()});function Xd(){let i=window.innerWidth,e=window.innerHeight;pn.setSize(i,e,!1),ds.setSize(i,e),ds.setPixelRatio(pn.getPixelRatio()),ph.resolution.set(i/2,e/2),$n.uniforms.uRes.value.set(i,e),Gi.aspect=i/e,Gi.updateProjectionMatrix()}window.addEventListener("resize",Xd);var Ud=performance.now(),hh=0,uh=60;function qd(i){let e=Math.min(.05,(i-Ud)/1e3);if(Ud=i,uh=uh*.95+1/Math.max(e,.001)*.05,Ln&&Tt.quality==="high"&&uh<38?(hh+=e,hh>4&&(Tt.quality="low",gh(),Xi())):hh=0,Ln&&!fo&&!Le("#settings").classList.contains("show")){let n=a=>mo.has(a),s=(n("KeyW")||n("ArrowUp")?1:0)-(n("KeyS")||n("ArrowDown")?1:0),r=(n("KeyD")||n("ArrowRight")?1:0)-(n("KeyA")||n("ArrowLeft")?1:0),o=n("ShiftLeft")||n("ShiftRight");mn.id!==null&&(s=mn.mz,r=mn.mx,o=o||mn.fast),Dt.step(e,{mx:r,mz:s,fast:o,up:n("Space")||dh,down:n("KeyC")||n("ControlLeft")||fh,dYaw:en.dYaw,dPitch:en.dPitch,shoot:en.shoot,use:en.use})}else(!Ln||Cl)&&Dt.step(e,{});en.dYaw=0,en.dPitch=0,en.use=!1,en.shoot=!1;let t=Tt.fov+(Tt.shake?Dt.fov():Dt.fov()*.4);Math.abs(Gi.fov-t)>.05&&(Gi.fov=t,Gi.updateProjectionMatrix()),Tl&&(m_(Tl),Tl=null),El=Math.max(0,El-e*.9),$n.uniforms.uTime.value=i/1e3%100,$n.uniforms.uFlash.value=El,$n.uniforms.uFlashCol.value.copy(Od),Ln||($n.uniforms.uMode.value=0,$n.uniforms.uNoise.value=0),ds.render(),requestAnimationFrame(qd)}Xi();gh();Le("#title").classList.add("show");requestAnimationFrame(qd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
