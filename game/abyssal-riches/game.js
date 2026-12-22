(()=>{var Ju=0,rh=1,Ku=2;var Ma=1,Qu=2,hr=3,ss=0,gn=1,Et=2,Oi=0,ur=1,Vt=2,ah=3,oh=4,ju=5;var ys=100,ed=101,td=102,nd=103,id=104,sd=200,rd=201,ad=202,od=203,lh=204,ch=205,ld=206,cd=207,hd=208,ud=209,dd=210,fd=211,pd=212,md=213,gd=214,Io=0,Lo=1,Do=2,Ks=3,No=4,Uo=5,Fo=6,Oo=7,hh=0,xd=1,_d=2,xi=0,Sa=1,ba=2,wa=3,vs=4,Ta=5,Ea=6,Aa=7;var uh=300,Ms=301,dr=302,cl=303,hl=304,Qs=1e3,di=1001,Bo=1002,sn=1003,yd=1004;var Ra=1005;var mn=1006,ul=1007;var ii=1008;var Un=1009,dh=1010,fh=1011,fr=1012,dl=1013,si=1014,Yn=1015,xn=1016,fl=1017,pl=1018,Ss=1020,ph=35902,mh=35899,gh=1021,xh=1022,ri=1023,Pi=1026,Bi=1027,ml=1028,gl=1029,rs=1030,xl=1031;var _l=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,yl=35840,vl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,Tl=37496,El=37488,Al=37489,Da=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Hl=37820,Gl=37821,Vl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Na=36285,Zl=36286;var qr=2300,zo=2301,Co=2302,qc=2303,Yc=2400,Zc=2401,$c=2402;var vd=3200;var $l=0,Md=1,zi="",dn="srgb",Yr="srgb-linear",Zr="linear",xt="srgb";var Po=7680;var Sd=519,bd=512,wd=513,Td=514,_h=515,Ed=516,Ad=517,yh=518,vh=519,Rd=35044;var Mh="300 es",qn=2e3,js=2001;function pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=$r("canvas");return i.style.display="block",i}var gu={},er=null;function Sh(...i){let e="THREE."+i.shift();er?er("log",e,...i):console.log(e,...i)}function Pd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Pd(i);let e="THREE."+i.shift();if(er)er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Pd(i);let e="THREE."+i.shift();if(er)er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vr(...i){let e=i.join(" ");e in gu||(gu[e]=!0,je(...i))}function Id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ld={[Io]:Io,[Do]:Fo,[No]:No,[Ks]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:Ks},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Jr=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function gp(i,e){return(i%e+e)%e}function Sc(i,e,t){return(1-t)*i+t*e}function Dd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(i,e){if(e.constructor===Float32Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _p(i,e){if(e.constructor===Float32Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ch=class Ch{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var Pe=Ch,Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==d||c!==p||u!==m){let x=l*d+c*p+u*m+f*v;x<0&&(d=-d,p=-p,m=-m,v=-v,x=-x);let g=1-o;if(x<.9995){let y=Math.acos(x),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+d*o,c=c*g+p*o,u=u*g+m*o,f=f*g+v*o}else{l=l*g+d*o,c=c*g+p*o,u=u*g+m*o,f=f*g+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*f+l*p-c*d,e[t+1]=l*m+u*d+c*f-o*p,e[t+2]=c*m+u*p+o*d-l*f,e[t+3]=u*m-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f-d*p*m;break;case"YXZ":this._x=d*u*f+c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f+d*p*m;break;case"ZXY":this._x=d*u*f-c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f-d*p*m;break;case"ZYX":this._x=d*u*f-c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f+d*p*m;break;case"YZX":this._x=d*u*f+c*p*m,this._y=c*p*f+d*u*m,this._z=c*u*m-d*p*f,this._w=c*u*f-d*p*m;break;case"XZY":this._x=d*u*f-c*p*m,this._y=c*p*f-d*u*m,this._z=c*u*m+d*p*f,this._w=c*u*f+d*p*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var V=Ph,bc=new V,xu=new Nt,Ih=class Ih{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],m=n[8],v=s[0],x=s[3],g=s[6],y=s[1],E=s[4],M=s[7],P=s[2],R=s[5],_=s[8];return r[0]=a*v+o*y+l*P,r[3]=a*x+o*E+l*R,r[6]=a*g+o*M+l*_,r[1]=c*v+u*y+f*P,r[4]=c*x+u*E+f*R,r[7]=c*g+u*M+f*_,r[2]=d*v+p*y+m*P,r[5]=d*x+p*E+m*R,r[8]=d*g+p*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,m=t*f+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(e,t)),this}rotate(e){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var tt=Ih,wc=new tt,_u=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:e,whitePoint:n,transfer:Zr,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var ut=yp();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=$r("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vp=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Mp=0,Ec=new V,Tn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=mn,a=ii,o=ri,l=Un,c=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=pr(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qs:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qs:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=uh;Tn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],m=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(p+1)/2,P=(g+1)/2,R=(u+d)/4,_=(f+v)/4,S=(m+x)/4;return E>M&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=_/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=S/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=_/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-m)*(x-m)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(f-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var Ct=Lh,Ho=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Kr=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ll=class ll{constructor(e,t,n,s,r,a,o,l,c,u,f,d,p,m,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,d,p,m,v,x)}set(e,t,n,s,r,a,o,l,c,u,f,d,p,m,v,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*f,m=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,m=c*u,v=c*f;t[0]=d+v*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,m=c*u,v=c*f;t[0]=d-v*o,t[4]=-a*f,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*f,m=o*u,v=o*f;t[0]=l*u,t[4]=m*c-p,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-d*f,t[8]=m*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+m,t[10]=d-v*f}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+v,t[5]=a*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=o*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,bp)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Vi.crossVectors(n,Bn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Vi.crossVectors(n,Bn)),Vi.normalize(),io.crossVectors(Bn,Vi),s[0]=Vi.x,s[4]=io.x,s[8]=Bn.x,s[1]=Vi.y,s[5]=io.y,s[9]=Bn.y,s[2]=Vi.z,s[6]=io.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],m=n[2],v=n[6],x=n[10],g=n[14],y=n[3],E=n[7],M=n[11],P=n[15],R=s[0],_=s[4],S=s[8],F=s[12],U=s[1],B=s[5],h=s[9],A=s[13],C=s[2],I=s[6],k=s[10],N=s[14],Q=s[3],W=s[7],Z=s[11],K=s[15];return r[0]=a*R+o*U+l*C+c*Q,r[4]=a*_+o*B+l*I+c*W,r[8]=a*S+o*h+l*k+c*Z,r[12]=a*F+o*A+l*N+c*K,r[1]=u*R+f*U+d*C+p*Q,r[5]=u*_+f*B+d*I+p*W,r[9]=u*S+f*h+d*k+p*Z,r[13]=u*F+f*A+d*N+p*K,r[2]=m*R+v*U+x*C+g*Q,r[6]=m*_+v*B+x*I+g*W,r[10]=m*S+v*h+x*k+g*Z,r[14]=m*F+v*A+x*N+g*K,r[3]=y*R+E*U+M*C+P*Q,r[7]=y*_+E*B+M*I+P*W,r[11]=y*S+E*h+M*k+P*Z,r[15]=y*F+E*A+M*N+P*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],m=e[3],v=e[7],x=e[11],g=e[15],y=l*p-c*d,E=o*p-c*f,M=o*d-l*f,P=a*p-c*u,R=a*d-l*u,_=a*f-o*u;return t*(v*y-x*E+g*M)-n*(m*y-x*P+g*R)+s*(m*E-v*P+g*_)-r*(m*M-v*R+x*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],m=e[12],v=e[13],x=e[14],g=e[15],y=t*o-n*a,E=t*l-s*a,M=t*c-r*a,P=n*l-s*o,R=n*c-r*o,_=s*c-r*l,S=u*v-f*m,F=u*x-d*m,U=u*g-p*m,B=f*x-d*v,h=f*g-p*v,A=d*g-p*x,C=y*A-E*h+M*B+P*U-R*F+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=(o*A-l*h+c*B)*I,e[1]=(s*h-n*A-r*B)*I,e[2]=(v*_-x*R+g*P)*I,e[3]=(d*R-f*_-p*P)*I,e[4]=(l*U-a*A-c*F)*I,e[5]=(t*A-s*U+r*F)*I,e[6]=(x*M-m*_-g*E)*I,e[7]=(u*_-d*M+p*E)*I,e[8]=(a*h-o*U+c*S)*I,e[9]=(n*U-t*h-r*S)*I,e[10]=(m*R-v*M+g*y)*I,e[11]=(f*M-u*R-p*y)*I,e[12]=(o*F-a*B-l*S)*I,e[13]=(t*B-n*F+s*S)*I,e[14]=(v*E-m*P-x*y)*I,e[15]=(u*P-f*E+d*y)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,m=r*f,v=a*u,x=a*f,g=o*f,y=l*c,E=l*u,M=l*f,P=n.x,R=n.y,_=n.z;return s[0]=(1-(v+g))*P,s[1]=(p+M)*P,s[2]=(m-E)*P,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(d+g))*R,s[6]=(x+y)*R,s[7]=0,s[8]=(m+E)*_,s[9]=(x-y)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,u=1/o,f=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=qn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===js)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===qn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===js)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ll.prototype.isMatrix4=!0;var lt=ll,Fs=new V,jn=new lt,Sp=new V(0,0,0),bp=new V(1,1,1),Vi=new V,io=new V,Bn=new V,vu=new lt,Mu=new Nt,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wp=0,Su=new V,Os=new Nt,wi=new lt,so=new V,Fr=new V,Tp=new V,Ep=new Nt,bu=new V(1,0,0),wu=new V(0,1,0),Tu=new V(0,0,1),Eu={type:"added"},Ap={type:"removed"},Bs={type:"childadded",child:null},Ac={type:"childremoved",child:null},Qt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new En,n=new Nt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new tt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Fr,so,this.up):wi.lookAt(so,Fr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(wi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new V(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ge=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),g=this._getHandJoint(c,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=gp(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Rc(a,r,e+1/3),this.g=Rc(a,r,e),this.b=Rc(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return ut.workingToColorSpace(Mn.copy(this),e),Math.round(dt(Mn.r*255,0,255))*65536+Math.round(dt(Mn.g*255,0,255))*256+Math.round(dt(Mn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=dn){ut.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(ro);let n=Sc(Wi.h,ro.h,t),s=Sc(Wi.s,ro.s,t),r=Sc(Wi.l,ro.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ve;Ve.NAMES=Nd;var jr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ea=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new V,Ti=new V,Cc=new V,Ei=new V,zs=new V,ks=new V,Au=new V,Pc=new V,Ic=new V,Lc=new V,Dc=new Ct,Nc=new Ct,Uc=new Ct,Zi=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ti.subVectors(n,t),Cc.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Ti),l=ei.dot(Cc),c=Ti.dot(Ti),u=Ti.dot(Cc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Dc.setScalar(0),Nc.setScalar(0),Uc.setScalar(0),Dc.fromBufferAttribute(e,t),Nc.fromBufferAttribute(e,n),Uc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(Nc,r.y),a.addScaledVector(Uc,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ti.subVectors(e,t),ei.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),Pc.subVectors(e,n);let l=zs.dot(Pc),c=ks.dot(Pc);if(l<=0&&c<=0)return t.copy(n);Ic.subVectors(e,s);let u=zs.dot(Ic),f=ks.dot(Ic);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(zs,a);Lc.subVectors(e,r);let p=zs.dot(Lc),m=ks.dot(Lc);if(m>=0&&p<=m)return t.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ks,o);let x=u*m-p*f;if(x<=0&&f-u>=0&&p-m>=0)return Au.subVectors(r,s),o=(f-u)/(f-u+(p-m)),t.copy(s).addScaledVector(Au,o);let g=1/(x+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),oo.subVectors(this.max,Or),Hs.subVectors(e.a,Or),Gs.subVectors(e.b,Or),Vs.subVectors(e.c,Or),Xi.subVectors(Gs,Hs),qi.subVectors(Vs,Gs),us.subVectors(Hs,Vs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-us.z,us.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,us.z,0,-us.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-us.y,us.x,0];return!Fc(t,Hs,Gs,Vs,oo)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Hs,Gs,Vs,oo))?!1:(lo.crossVectors(Xi,qi),t=[lo.x,lo.y,lo.z],Fc(t,Hs,Gs,Vs,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new V,new V,new V,new V,new V,new V,new V,new V],ti=new V,ao=new pi,Hs=new V,Gs=new V,Vs=new V,Xi=new V,qi=new V,us=new V,Or=new V,oo=new V,lo=new V,ds=new V;function Fc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),u=n.dot(ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Yt=new V,co=new Pe,Cp=0,pn=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rd,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_p(e,this.array)}};var ta=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var na=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pp=new pi,Br=new V,Oc=new V,Ii=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Oc)),this.expandByPoint(Br.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ip=0,Xn=new lt,Bc=new Qt,Ws=new V,zn=new pi,zr=new pi,nn=new V,Tt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pp(e)?na:ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(zn.min,zr.min),zn.expandByPoint(nn),nn.addVectors(zn.max,zr.max),zn.expandByPoint(nn)):(zn.expandByPoint(zr.min),zn.expandByPoint(zr.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)nn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),nn.add(Ws)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new V,l[F]=new V;let u=new V,f=new V,d=new V,p=new Pe,m=new Pe,v=new Pe,x=new V,g=new V;function y(F,U,B){c[F]=c[U]=c[B]=1,u.fromBufferAttribute(n,F),f.fromBufferAttribute(n,U),d.fromBufferAttribute(n,B),p.fromBufferAttribute(r,F),m.fromBufferAttribute(r,U),v.fromBufferAttribute(r,B),f.sub(u),d.sub(u),m.sub(p),v.sub(p);let h=1/(m.x*v.y-v.x*m.y);isFinite(h)&&(x.copy(f).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(h),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(h),o[F].add(x),o[U].add(x),o[B].add(x),l[F].add(g),l[U].add(g),l[B].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let F=0,U=E.length;F<U;++F){let B=E[F],h=B.start,A=B.count;for(let C=h,I=h+A;C<I;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new V,P=new V,R=new V,_=new V;function S(F){R.fromBufferAttribute(s,F),_.copy(R);let U=o[F];M.copy(U),M.sub(R.multiplyScalar(R.dot(U))).normalize(),P.crossVectors(_,U);let h=P.dot(l[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,h)}for(let F=0,U=n.count;F<U;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,m=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let g=0;g<u;g++)d[m++]=c[p++]}return new pn(d,u,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zc=new V,Lp=new V,Dp=new tt,ni=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zc.subVectors(n,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dp.getNormalMatrix(e),s=this.coplanarPoint(zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Np=0,Li=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=ur,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ri=new V,kc=new V,ho=new V,uo=new V,ia=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=uo.dot(this.direction),l=-uo.dot(ho),c=uo.lengthSq(),u=Math.abs(1-a*a),f,d,p,m;if(u>0)if(f=a*l-o,d=a*o-l,m=r*u,f>=0)if(d>=-m)if(d<=m){let v=1/u;f*=v,d*=v,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(kc).addScaledVector(ho,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,v=t.y-a.y,x=t.z-a.z,g=n.x-a.x,y=n.y-a.y,E=n.z-a.z,M=Math.abs(l),P=Math.abs(c),R=Math.abs(u),_,S,F,U,B,h,A,C,I,k,N,Q;if(M>=P&&M>=R?(F=l,h=f,I=m,Q=g,l>=0?(_=c,S=u,U=d,B=p,A=v,C=x,k=y,N=E):(_=u,S=c,U=p,B=d,A=x,C=v,k=E,N=y)):P>=R?(F=c,h=d,I=v,Q=y,c>=0?(_=u,S=l,U=p,B=f,A=x,C=m,k=E,N=g):(_=l,S=u,U=f,B=p,A=m,C=x,k=g,N=E)):(F=u,h=p,I=x,Q=E,u>=0?(_=l,S=c,U=f,B=d,A=m,C=v,k=g,N=y):(_=c,S=l,U=d,B=f,A=v,C=m,k=y,N=g)),F===0)return null;let W=_/F,Z=S/F,K=1/F,ce=U-W*h,ye=B-Z*h,$=A-W*I,ue=C-Z*I,me=k-W*Q,Be=N-Z*Q,Me=me*ue-Be*$,Qe=ce*Be-ye*me,pt=$*ye-ue*ce;if(s){if(Me<0||Qe<0||pt<0)return null}else if((Me<0||Qe<0||pt<0)&&(Me>0||Qe>0||pt>0))return null;let $e=Me+Qe+pt;if($e===0)return null;let mt=K*(Me*h+Qe*I+pt*Q);return($e>0?mt<0:mt>0)?null:this.at(mt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ru=new lt,fs=new ia,fo=new Ii,Cu=new V,po=new V,mo=new V,go=new V,Hc=new V,xo=new V,Pu=new V,_o=new V,ze=class extends Qt{constructor(e=new Tt,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Hc.fromBufferAttribute(f,e),a?xo.addScaledVector(Hc,u):xo.addScaledVector(Hc.sub(t),u))}t.add(xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(fo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(fo,Cu)===null||fs.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let x=d[m],g=a[x.materialIndex],y=Math.max(x.start,p.start),E=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let M=y,P=E;M<P;M+=3){let R=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);s=yo(this,g,e,n,c,u,f,R,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let x=m,g=v;x<g;x+=3){let y=o.getX(x),E=o.getX(x+1),M=o.getX(x+2);s=yo(this,a,e,n,c,u,f,y,E,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let x=d[m],g=a[x.materialIndex],y=Math.max(x.start,p.start),E=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let M=y,P=E;M<P;M+=3){let R=M,_=M+1,S=M+2;s=yo(this,g,e,n,c,u,f,R,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let x=m,g=v;x<g;x+=3){let y=x,E=x+1,M=x+2;s=yo(this,a,e,n,c,u,f,y,E,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Up(i,e,t,n,s,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ss,o),l===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_o);return c<t.near||c>t.far?null:{distance:c,point:_o.clone(),object:i}}function yo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,po),i.getVertexPosition(l,mo),i.getVertexPosition(c,go);let u=Up(i,e,t,n,po,mo,go,Pu);if(u){let f=new V;Zi.getBarycoord(Pu,po,mo,go,f),s&&(u.uv=Zi.getInterpolatedAttribute(s,o,l,c,f,new Pe)),r&&(u.uv1=Zi.getInterpolatedAttribute(r,o,l,c,f,new Pe)),a&&(u.normal=Zi.getInterpolatedAttribute(a,o,l,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Zi.getNormal(po,mo,go,d.normal),u.face=d,u.barycoord=f}return u}var sa=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=sn,u=sn,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new lt,Iu=new lt,vo=[],Lu=new pi,Fp=new lt,kr=new ze,Hr=new Ii,$i=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Lu.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Hr.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Iu.multiplyMatrices(n,Xs),kr.matrixWorld=Iu,kr.raycast(e,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,t.push(l)}vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(s*this.count),s,this.count,ml,Yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ps=new Ii,Op=new Pe(.5,.5),Mo=new V,Ji=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],m=r[8],v=r[9],x=r[10],g=r[11],y=r[12],E=r[13],M=r[14],P=r[15];if(s[0].setComponents(c-a,p-u,g-m,P-y).normalize(),s[1].setComponents(c+a,p+u,g+m,P+y).normalize(),s[2].setComponents(c+o,p+f,g+v,P+E).normalize(),s[3].setComponents(c-o,p-f,g-v,P-E).normalize(),n)s[4].setComponents(l,d,x,M).normalize(),s[5].setComponents(c-l,p-d,g-x,P-M).normalize();else if(s[4].setComponents(c-l,p-d,g-x,P-M).normalize(),t===qn)s[5].setComponents(c+l,p+d,g+x,P+M).normalize();else if(t===js)s[5].setComponents(l,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Op.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Du=new lt,Vo=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Du,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var mi=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nu=new lt,Jc=new ia,So=new Ii,bo=new V,Di=class extends Qt{constructor(e=new Tt,t=new mi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;Nu.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(Nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,v=p;m<v;m++){let x=c.getX(m);bo.fromBufferAttribute(f,x),Uu(bo,x,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=d,v=p;m<v;m++)bo.fromBufferAttribute(f,m),Uu(bo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uu(i,e,t,n,s,r,a){let o=Jc.distanceSqToPoint(i);if(o<t){let l=new V;Jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var aa=class extends Tn{constructor(e=[],t=Ms,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oa=class extends Tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Tn{constructor(e,t,n=si,s,r,a,o=sn,l=sn,c,u=Pi,f=1){if(u!==Pi&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends Ni{constructor(e,t=si,n=Ms,s,r,a=sn,o=sn,l,c=Pi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gi=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function m(v,x,g,y,E,M,P,R,_,S,F){let U=M/_,B=P/S,h=M/2,A=P/2,C=R/2,I=_+1,k=S+1,N=0,Q=0,W=new V;for(let Z=0;Z<k;Z++){let K=Z*B-A;for(let ce=0;ce<I;ce++){let ye=ce*U-h;W[v]=ye*y,W[x]=K*E,W[g]=C,c.push(W.x,W.y,W.z),W[v]=0,W[x]=0,W[g]=R>0?1:-1,u.push(W.x,W.y,W.z),f.push(ce/_),f.push(1-Z/S),N+=1}}for(let Z=0;Z<S;Z++)for(let K=0;K<_;K++){let ce=d+K+I*Z,ye=d+K+I*(Z+1),$=d+(K+1)+I*(Z+1),ue=d+(K+1)+I*Z;l.push(ce,ye,ue),l.push(ye,$,ue),Q+=6}o.addGroup(p,Q,F),p+=Q,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rn=class i extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,u=new Pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nn=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],m=0,v=[],x=n/2,g=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function y(){let M=new V,P=new V,R=0,_=(t-e)/n;for(let S=0;S<=r;S++){let F=[],U=S/r,B=U*(t-e)+e;for(let h=0;h<=s;h++){let A=h/s,C=A*l+o,I=Math.sin(C),k=Math.cos(C);P.x=B*I,P.y=-U*n+x,P.z=B*k,f.push(P.x,P.y,P.z),M.set(I,_,k).normalize(),d.push(M.x,M.y,M.z),p.push(A,1-U),F.push(m++)}v.push(F)}for(let S=0;S<s;S++)for(let F=0;F<r;F++){let U=v[F][S],B=v[F+1][S],h=v[F+1][S+1],A=v[F][S+1];(e>0||F!==0)&&(u.push(U,B,A),R+=3),(t>0||F!==r-1)&&(u.push(B,h,A),R+=3)}c.addGroup(g,R,0),g+=R}function E(M){let P=m,R=new Pe,_=new V,S=0,F=M===!0?e:t,U=M===!0?1:-1;for(let h=1;h<=s;h++)f.push(0,x*U,0),d.push(0,U,0),p.push(.5,.5),m++;let B=m;for(let h=0;h<=s;h++){let C=h/s*l+o,I=Math.cos(C),k=Math.sin(C);_.x=F*k,_.y=x*U,_.z=F*I,f.push(_.x,_.y,_.z),d.push(0,U,0),R.x=I*.5+.5,R.y=k*.5*U+.5,p.push(R.x,R.y),m++}for(let h=0;h<s;h++){let A=P+h,C=B+h;M===!0?u.push(C,C+1,A):u.push(C+1,C,A),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ki=class i extends Nn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wo=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new V,M=new V,P=new V;for(let R=0;R<t.length;R+=3)p(t[R+0],E),p(t[R+1],M),p(t[R+2],P),l(E,M,P,y)}function l(y,E,M,P){let R=P+1,_=[];for(let S=0;S<=R;S++){_[S]=[];let F=y.clone().lerp(M,S/R),U=E.clone().lerp(M,S/R),B=R-S;for(let h=0;h<=B;h++)h===0&&S===R?_[S][h]=F:_[S][h]=F.clone().lerp(U,h/B)}for(let S=0;S<R;S++)for(let F=0;F<2*(R-S)-1;F++){let U=Math.floor(F/2);F%2===0?(d(_[S][U+1]),d(_[S+1][U]),d(_[S][U])):(d(_[S][U+1]),d(_[S+1][U+1]),d(_[S+1][U]))}}function c(y){let E=new V;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function u(){let y=new V;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let M=x(y)/2/Math.PI+.5,P=g(y)/Math.PI+.5;a.push(M,1-P)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let E=a[y+0],M=a[y+2],P=a[y+4],R=Math.max(E,M,P),_=Math.min(E,M,P);R>.9&&_<.1&&(E<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,E){let M=y*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function m(){let y=new V,E=new V,M=new V,P=new V,R=new Pe,_=new Pe,S=new Pe;for(let F=0,U=0;F<r.length;F+=9,U+=6){y.set(r[F+0],r[F+1],r[F+2]),E.set(r[F+3],r[F+4],r[F+5]),M.set(r[F+6],r[F+7],r[F+8]),R.set(a[U+0],a[U+1]),_.set(a[U+2],a[U+3]),S.set(a[U+4],a[U+5]),P.copy(y).add(E).add(M).divideScalar(3);let B=x(P);v(R,U+0,y,B),v(_,U+2,E,B),v(S,U+4,M,B)}}function v(y,E,M,P){P<0&&y.x===1&&(a[E]=y.x-1),M.x===0&&M.z===0&&(a[E]=P/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new lt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xo=class extends ir{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Fu=new V,Ou=new V,Gc=new wh,Vc=new wh,Wc=new wh,sr=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ou.subVectors(s[0],s[1]).add(s[0]),c=Ou);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),Gc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,v,x),Vc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,v,x),Wc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,v,x)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Vc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Wc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Gc.calc(l),Vc.calc(l),Wc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Bp(i,e){let t=1-i;return t*t*e}function zp(i,e){return 2*(1-i)*i*e}function kp(i,e){return i*i*e}function Wr(i,e,t,n){return Bp(i,e)+zp(i,t)+kp(i,n)}function Hp(i,e){let t=1-i;return t*t*t*e}function Gp(i,e){let t=1-i;return 3*t*t*i*e}function Vp(i,e){return 3*(1-i)*i*i*e}function Wp(i,e){return i*i*i*e}function Xr(i,e,t,n,s){return Hp(i,e)+Gp(i,t)+Vp(i,n)+Wp(i,s)}var ha=class extends kn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends kn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y),Xr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends kn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends kn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends kn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qi=class extends kn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y),Wr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Bu(o,l.x,c.x,u.x,f.x),Bu(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},zu=Object.freeze({__proto__:null,ArcCurve:Xo,CatmullRomCurve3:sr,CubicBezierCurve:ha,CubicBezierCurve3:qo,EllipseCurve:ir,LineCurve:ua,LineCurve3:Yo,QuadraticBezierCurve:da,QuadraticBezierCurve3:Qi,SplineCurve:fa}),Zo=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ui=class extends Zo{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ua(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new da(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ha(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ir(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fi=class extends Ui{constructor(e){super(e),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ui().fromJSON(s))}return this}};function Xp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ud(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let d=t;d<s;d+=t){let p=i[d],m=i[d+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return pa(r,a,t,o,l,c,0),a}function Ud(i,e,t,n,s){let r;if(s===o0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ku(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ku(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(ga(r),r=r.next),r}function ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&t0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Yp(i,n,s,r):qp(i)){e.push(l.i,i.i,c.i),ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Zp(ms(i),e),pa(i,e,t,n,s,r,2)):a===2&&$p(i,e,t,n,s,r):pa(ms(i),e,t,n,s,r,1);break}}}function qp(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=p&&Gr(s,o,r,l,a,c,m.x,m.y)&&Dt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Dt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(u,f,d),v=Math.max(o,l,c),x=Math.max(u,f,d),g=Kc(p,m,e,t,n),y=Kc(v,x,e,t,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=g&&M&&M.z<=y;){if(E.x>=p&&E.x<=v&&E.y>=m&&E.y<=x&&E!==s&&E!==a&&Gr(o,u,l,f,c,d,E.x,E.y)&&Dt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=x&&M!==s&&M!==a&&Gr(o,u,l,f,c,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=g;){if(E.x>=p&&E.x<=v&&E.y>=m&&E.y<=x&&E!==s&&E!==a&&Gr(o,u,l,f,c,d,E.x,E.y)&&Dt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=x&&M!==s&&M!==a&&Gr(o,u,l,f,c,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Zp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!rr(n,s)&&Od(n,t,t.next,s)&&ma(n,s)&&ma(s,n)&&(e.push(n.i,t.i,s.i),ga(t),ga(t.next),t=i=s),t=t.next}while(t!==i);return ms(t)}function $p(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s0(a,o)){let l=Bd(a,o);a=ms(a,a.next),l=ms(l,l.next),pa(a,e,t,n,s,r,0),pa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ud(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(i0(c))}s.sort(Kp);for(let r=0;r<s.length;r++)t=Qp(s[r],t);return t}function Kp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qp(i,e){let t=jp(i,e);if(!t)return e;let n=Bd(t,i);return ms(n,n.next),ms(t,t.next)}function jp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(rr(i,t))return t;do{if(rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Fd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ma(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&e0(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function e0(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function t0(i,e,t,n){let s=i;do s.z===0&&(s.z=Kc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n0(s)}function n0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Kc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function i0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Gr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Fd(i,e,t,n,s,r,a,o)}function s0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!r0(i,e)&&(ma(i,e)&&ma(e,i)&&a0(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||rr(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rr(i,e){return i.x===e.x&&i.y===e.y}function Od(i,e,t,n){let s=To(Dt(i,e,t)),r=To(Dt(i,e,n)),a=To(Dt(t,n,i)),o=To(Dt(t,n,e));return!!(s!==r&&a!==o||s===0&&wo(i,t,e)||r===0&&wo(i,n,e)||a===0&&wo(t,i,n)||o===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function To(i){return i>0?1:i<0?-1:0}function r0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Od(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ma(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function a0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bd(i,e){let t=Qc(i.i,i.x,i.y),n=Qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ku(i,e,t,n){let s=Qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var jc=class{static triangulate(e,t,n=2){return Xp(e,t,n)}},Js=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Hu(e),Gu(n,e);let a=e.length;t.forEach(Hu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gu(n,t[l]);let o=jc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gt=class i extends Wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var An=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,p=[],m=[],v=[],x=[];for(let g=0;g<u;g++){let y=g*d-a;for(let E=0;E<c;E++){let M=E*f-r;m.push(M,-y,0),v.push(0,0,1),x.push(E/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let E=y+c*g,M=y+c*(g+1),P=y+1+c*(g+1),R=y+1+c*g;p.push(E,M,R),p.push(M,P,R)}this.setIndex(p),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gs=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=e,d=(t-e)/s,p=new V,m=new Pe;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){let g=r+x/n*a;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}f+=d}for(let v=0;v<s;v++){let x=v*(n+1);for(let g=0;g<n;g++){let y=g+x,E=y,M=y+n+1,P=y+n+2,R=y+1;o.push(E,M,R),o.push(M,P,R)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ji=class i extends Tt{constructor(e=new Fi([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(a,2));function c(u){let f=s.length/3,d=u.extractPoints(t),p=d.shape,m=d.holes;Js.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,g=m.length;x<g;x++){let y=m[x];Js.isClockWise(y)===!0&&(m[x]=y.reverse())}let v=Js.triangulateShape(p,m);for(let x=0,g=m.length;x<g;x++){let y=m[x];p=p.concat(y)}for(let x=0,g=p.length;x<g;x++){let y=p[x];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let x=0,g=v.length;x<g;x++){let y=v[x],E=y[0]+f,M=y[1]+f,P=y[2]+f;n.push(E,M,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return l0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function l0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var an=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new V,d=new V,p=[],m=[],v=[],x=[];for(let g=0;g<=n;g++){let y=[],E=g/n,M=a+E*o,P=e*Math.cos(M),R=Math.sqrt(e*e-P*P),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let F=S/t,U=s+F*r;f.x=-R*Math.cos(U),f.y=P,f.z=R*Math.sin(U),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),x.push(F+_,1-E),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let E=u[g][y+1],M=u[g][y],P=u[g+1][y],R=u[g+1][y+1];(g!==0||a>0)&&p.push(E,M,R),(g!==n-1||l<Math.PI)&&p.push(M,P,R)}this.setIndex(p),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vu(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function c0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var ki={clone:bs,merge:Sn},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ar=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yt=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $o=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,o=2*t-n;break;case $c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:a=e,l=2*n-t;break;case $c:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),v=m*m,x=v*m,g=-d*x+2*d*v-d*m,y=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*m+1,E=(-1-p)*x+(1.5+p)*v+.5*m,M=p*x-p*v;for(let P=0;P!==o;++P)r[P]=g*a[u+P]+y*a[c+P]+E*a[l+P]+M*a[f+P];return r}},Qo=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},jo=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},el=class extends es{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),v=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*v+a[l+x]*m;return r}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let v=a[c+m],x=a[l+m],g=p*d+m*2,y=f[g],E=f[g+1],M=e*d+m*2,P=u[M],R=u[M+1],_=f0(n,t,y,P,s);r[m]=zd(_,v,E,R,x)}return r}};function zd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function d0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function f0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=zd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=d0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Eo(e.settings)&&(n.settings={inTangents:qs(e.settings.inTangents,Array),outTangents:qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new el(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Eo(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Eo(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&mp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let v=t[f+m];if(v!==t[d+m]||v!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=zo;var ts=class extends Hn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=qr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="color";var nl=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Nt.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Hn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=qr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new rl,al=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},is=class extends xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xc=new lt,qu=new V,Yu=new V,or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ao=new V,Ro=new Nt,ui=new V,_a=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ao,Ro,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Ro,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ao,Ro,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Ro,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new V,Zu=new Pe,$u=new Pe,fn=class extends _a{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Zu,$u),t.subVectors($u,Zu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eh=class extends or{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Jr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ya=class extends xs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},th=class extends or{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},Gn=class extends xs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_s=class extends _a{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends or{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ys=-90,Zs=1,cr=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new fn(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new fn(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new fn(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let l=new fn(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let c=new fn(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ol=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},va=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=p0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function p0(){this._document.hidden===!1&&this.reset()}var Eh="\\[\\]\\.:\\/",m0=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",g0="[^"+Eh.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",Ah),_0=/(WCOD+)?/.source.replace("WCOD",g0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),M0=new RegExp("^"+x0+_0+y0+v0+"$"),S0=["material","materials","bones","map"],ih=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(e){let t=M0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=ih;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);var Dh=class Dh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Dh.prototype.isMatrix2=!0;var sh=Dh;function Rh(i,e,t,n){let s=b0(n);switch(t){case gh:return i*e;case ml:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case xh:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case bl:case wl:case El:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Da:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Na:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b0(i){switch(i){case Un:case dh:return{byteLength:1,components:1};case fr:case fh:case xn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case si:case dl:case Yn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function T0(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<f.length;p++){let m=f[d],v=f[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,m=f.length;p<m;p++){let v=f[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,bm=`uniform sampler2D dfgLUT;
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
}`,wm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform float backgroundBlurriness;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:E0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:N0,batching_vertex:U0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:B0,iridescence_fragment:z0,bumpmap_pars_fragment:k0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:Y0,color_vertex:Z0,common:$0,defaultnormal_vertex:J0,displacementmap_pars_vertex:K0,displacementmap_vertex:Q0,emissivemap_fragment:j0,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:_m,lights_toon_pars_fragment:ym,lights_phong_fragment:vm,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:bm,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Em,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Hm,morphtarget_vertex:Gm,normal_fragment_begin:Vm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:_g,transmission_fragment:yg,transmission_pars_fragment:vg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:bg,worldpos_vertex:wg,background_vert:Tg,background_frag:Eg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Fg,linedashed_vert:Og,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:kg,meshlambert_vert:Hg,meshlambert_frag:Gg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:$g,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:Qg,points_vert:jg,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Ne={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},yi={basic:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Sn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Sn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Sn([Ne.points,Ne.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Sn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Sn([Ne.common,Ne.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Sn([Ne.sprite,Ne.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Sn([Ne.common,Ne.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Sn([Ne.lights,Ne.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};yi.physical={uniforms:Sn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Jl={r:0,b:0,g:0},rx=new lt,hf=new tt;hf.set(-1,0,0,0,1,0,0,0,1);function ax(i,e,t,n,s,r){let a=new Ve(0),o=s===!0?0:1,l,c,u=null,f=0,d=null;function p(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let M=y.backgroundBlurriness>0;E=e.get(E,M)}return E}function m(y){let E=!1,M=p(y);M===null?x(a,o):M&&M.isColor&&(x(M,1),E=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,E){let M=p(E);M&&M.isCubeTexture?(c===void 0&&(c=new ze(new gi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:bs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hf),c.material.toneMapped=ut.getTransfer(M.colorSpace)!==xt,(u!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ze(new An(2,2),new on({name:"BackgroundMaterial",uniforms:bs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ut.getTransfer(M.colorSpace)!==xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,E){y.getRGB(Jl,Th(i)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,x(a,o)},render:m,addToRenderList:v,dispose:g}}function ox(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(B,h,A,C,I){let k=!1,N=f(B,C,A,h);r!==N&&(r=N,c(r.object)),k=p(B,C,A,I),k&&m(B,C,A,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(B,h,A,C),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function f(B,h,A,C){let I=C.wireframe===!0,k=n[h.id];k===void 0&&(k={},n[h.id]=k);let N=B.isInstancedMesh===!0?B.id:0,Q=k[N];Q===void 0&&(Q={},k[N]=Q);let W=Q[A.id];W===void 0&&(W={},Q[A.id]=W);let Z=W[I];return Z===void 0&&(Z=d(l()),W[I]=Z),Z}function d(B){let h=[],A=[],C=[];for(let I=0;I<t;I++)h[I]=0,A[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:A,attributeDivisors:C,object:B,attributes:{},index:null}}function p(B,h,A,C){let I=r.attributes,k=h.attributes,N=0,Q=A.getAttributes();for(let W in Q)if(Q[W].location>=0){let K=I[W],ce=k[W];if(ce===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(ce=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(ce=B.instanceColor)),K===void 0||K.attribute!==ce||ce&&K.data!==ce.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function m(B,h,A,C){let I={},k=h.attributes,N=0,Q=A.getAttributes();for(let W in Q)if(Q[W].location>=0){let K=k[W];K===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(K=B.instanceColor));let ce={};ce.attribute=K,K&&K.data&&(ce.data=K.data),I[W]=ce,N++}r.attributes=I,r.attributesNum=N,r.index=C}function v(){let B=r.newAttributes;for(let h=0,A=B.length;h<A;h++)B[h]=0}function x(B){g(B,0)}function g(B,h){let A=r.newAttributes,C=r.enabledAttributes,I=r.attributeDivisors;A[B]=1,C[B]===0&&(i.enableVertexAttribArray(B),C[B]=1),I[B]!==h&&(i.vertexAttribDivisor(B,h),I[B]=h)}function y(){let B=r.newAttributes,h=r.enabledAttributes;for(let A=0,C=h.length;A<C;A++)h[A]!==B[A]&&(i.disableVertexAttribArray(A),h[A]=0)}function E(B,h,A,C,I,k,N){N===!0?i.vertexAttribIPointer(B,h,A,I,k):i.vertexAttribPointer(B,h,A,C,I,k)}function M(B,h,A,C){v();let I=C.attributes,k=A.getAttributes(),N=h.defaultAttributeValues;for(let Q in k){let W=k[Q];if(W.location>=0){let Z=I[Q];if(Z===void 0&&(Q==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),Q==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor)),Z!==void 0){let K=Z.normalized,ce=Z.itemSize,ye=e.get(Z);if(ye===void 0)continue;let $=ye.buffer,ue=ye.type,me=ye.bytesPerElement,Be=ue===i.INT||ue===i.UNSIGNED_INT||Z.gpuType===dl;if(Z.isInterleavedBufferAttribute){let Me=Z.data,Qe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,pt=Z.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let $e=0;$e<W.locationSize;$e++)g(W.location+$e,Me.meshPerAttribute);B.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let $e=0;$e<W.locationSize;$e++)x(W.location+$e);i.bindBuffer(i.ARRAY_BUFFER,$);for(let $e=0;$e<W.locationSize;$e++)E(W.location+$e,ce/W.locationSize,ue,K,Qe*me,(pt+ce/W.locationSize*$e)*me,Be)}else{if(Z.isInstancedBufferAttribute){for(let Me=0;Me<W.locationSize;Me++)g(W.location+Me,Z.meshPerAttribute);B.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Me=0;Me<W.locationSize;Me++)x(W.location+Me);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Me=0;Me<W.locationSize;Me++)E(W.location+Me,ce/W.locationSize,ue,K,ce*me,ce/W.locationSize*Me*me,Be)}}else if(N!==void 0){let K=N[Q];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}y()}function P(){F();for(let B in n){let h=n[B];for(let A in h){let C=h[A];for(let I in C){let k=C[I];for(let N in k)u(k[N].object),delete k[N];delete C[I]}}delete n[B]}}function R(B){if(n[B.id]===void 0)return;let h=n[B.id];for(let A in h){let C=h[A];for(let I in C){let k=C[I];for(let N in k)u(k[N].object),delete k[N];delete C[I]}}delete n[B.id]}function _(B){for(let h in n){let A=n[h];for(let C in A){let I=A[C];if(I[B.id]===void 0)continue;let k=I[B.id];for(let N in k)u(k[N].object),delete k[N];delete I[B.id]}}}function S(B){for(let h in n){let A=n[h],C=B.isInstancedMesh===!0?B.id:0,I=A[C];if(I!==void 0){for(let k in I){let N=I[k];for(let Q in N)u(N[Q].object),delete N[Q];delete I[k]}delete A[C],Object.keys(A).length===0&&delete n[h]}}}function F(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:x,disableUnusedAttributes:y}}function lx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ri&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Yn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:P,samples:R}}function hx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ni,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let y=r?0:n,E=y*4,M=g.clippingState||null;l.value=M,M=u(m,d,E,p);for(let P=0;P!==E;++P)M[P]=t[P];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,m){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=l.value,m!==!0||x===null){let g=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let E=0,M=p;E!==v;++E,M+=4)a.copy(f[E]).applyMatrix4(y,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}var Oa=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Oi});r.uniforms.tEquirect.value=t;let a=new ze(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=mn),new cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Hd=256,ux=3,dx=20,uf=256,df=16,fx=3,px=new V,mx=new Ve,Ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new ze(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=px}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(mx));let x=new cr(n,s,u);return x.position.copy(o),x.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hd,Dd(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===dr?this._setSize(e.image.length===0?Hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gd(e,!1,!1),n=Math.log2(e)-ux;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ms||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=xx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/df);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-fx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(uf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Gd(i,e,t){return new Oa(i,{minFilter:ii,generateMipmaps:e,type:xn,colorSpace:Yr,depthBuffer:t})}function Ba(i,e,t){return new on({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:gn,blending:Oi,depthTest:!1,depthWrite:!1})}function gx(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`)}function xx(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:df}},`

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
	`)}function _x(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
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
	`)}function Vd(){return Ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wd(){return Ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===cl||p===hl)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Oa(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===cl||p===hl,v=p===Ms||p===dr;if(m||v){let x=t.get(d),g=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ql(i)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ql(i)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function o(d,p){return p===cl?d.mapping=Ms:p===hl&&(d.mapping=dr),d}function l(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function vx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vr("WebGLRenderer: "+n+" extension not supported."),s}}}function Mx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let x in v)e.update(v[x],i.ARRAY_BUFFER)}function f(m){let v=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let y=v!==null?v.array.length:x.array.length/3-1,E=x.count>=65535?na:ta,M=new E(Math.ceil(y/3)*6,1),P=M.array;if(v!==null){let _=v.array;g=v.version;for(let S=0,F=0;S<y;S+=3){let U=_[S+0],B=_[S+1],h=_[S+2];P[F++]=U,P[F++]=B,P[F++]=B,P[F++]=h,P[F++]=h,P[F++]=U}}else{g=x.version;for(let _=0,S=0;_<y;_+=3){let F=_+0,U=_+1,B=_+2;P[S++]=F,P[S++]=U,P[S++]=U,P[S++]=B,P[S++]=B,P[S++]=F}}M.version=g;let R=r.get(m);R&&e.remove(R),r.set(m,M)}function d(m){let v=r.get(m);if(v){let x=m.index;x!==null&&v.version<x.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Sx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let x=0;x<p;x++)v+=d[x];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wx(i,e,t){let n=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*P*4*f),_=new Kr(R,M,P,f);_.type=Yn,_.needsUpdate=!0;let S=E*4;for(let U=0;U<f;U++){let B=x[U],h=g[U],A=y[U],C=M*P*4*U;for(let I=0;I<B.count;I++){let k=I*S;p===!0&&(s.fromBufferAttribute(B,I),R[C+k+0]=s.x,R[C+k+1]=s.y,R[C+k+2]=s.z,R[C+k+3]=0),m===!0&&(s.fromBufferAttribute(h,I),R[C+k+4]=s.x,R[C+k+5]=s.y,R[C+k+6]=s.z,R[C+k+7]=0),v===!0&&(s.fromBufferAttribute(A,I),R[C+k+8]=s.x,R[C+k+9]=s.y,R[C+k+10]=s.z,R[C+k+11]=A.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Pe(M,P)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Ex={[Sa]:"LINEAR_TONE_MAPPING",[ba]:"REINHARD_TONE_MAPPING",[wa]:"CINEON_TONE_MAPPING",[vs]:"ACES_FILMIC_TONE_MAPPING",[Ea]:"AGX_TONE_MAPPING",[Aa]:"NEUTRAL_TONE_MAPPING",[Ta]:"CUSTOM_TONE_MAPPING"};function Ax(i,e,t,n,s,r){let a=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Tt;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));let f=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(u,f),p=new _s(-1,1,1,-1,0,1),m=null,v=null,x=!1,g,y=null,E=[],M=!1;this.setSize=function(P,R){a.setSize(P,R),o!==null&&o.setSize(P,R),l!==null&&l.setSize(P,R);for(let _=0;_<E.length;_++){let S=E[_];S.setSize&&S.setSize(P,R)}},this.setEffects=function(P){E=P,M=E.length>0&&E[0].isRenderPass===!0;let R=a.width,_=a.height;E.length>0&&o===null&&(o=new Kt(R,_,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(R,_,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(F=>F.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ni(R,_),r===!0&&(c.format=Bi,c.type=Ss)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let F=0;F<E.length;F++){let U=E[F];U.setSize&&U.setSize(R,_),S&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(P,R){if(x||P.toneMapping===xi&&E.length===0)return!1;if(y=R,R!==null){let _=R.width,S=R.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return M===!1&&P.setRenderTarget(a),g=P.toneMapping,P.toneMapping=xi,!0},this.hasRenderPass=function(){return M},this.end=function(P,R){P.toneMapping=g,x=!0;let _=a,S=o;for(let F=0;F<E.length;F++){let U=E[F];U.enabled!==!1&&(U.render(P,S,_,R),U.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(m!==P.outputColorSpace||v!==P.toneMapping){m=P.outputColorSpace,v=P.toneMapping,f.defines={},ut.getTransfer(m)===xt&&(f.defines.SRGB_TRANSFER="");let F=Ex[v];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,P.setRenderTarget(y),P.render(d,p),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var ff=new Tn,pf=new Ni(1,1),mf=new la(1),gf=new Kr,xf=new Go,_f=new aa,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),$d=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;$d.set(n),i.uniformMatrix2fv(this.addr,!1,$d),en(t,n)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),en(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),en(t,n)}}function Ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=vh,i.needsUpdate=!0),i}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(pf):r=ff,t.setTexture2D(e||r,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xf,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(mf):r=_f,t.setTextureCube(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gf,s)}function Yx(i){switch(i){case 5126:return Rx;case 35664:return Cx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return kx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function Zx(i,e){i.uniform1fv(this.addr,e)}function $x(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jx(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kx(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function Qx(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jx(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e_(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t_(i,e){i.uniform1iv(this.addr,e)}function n_(i,e){i.uniform2iv(this.addr,e)}function i_(i,e){i.uniform3iv(this.addr,e)}function s_(i,e){i.uniform4iv(this.addr,e)}function r_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function o_(i,e){i.uniform3uiv(this.addr,e)}function l_(i,e){i.uniform4uiv(this.addr,e)}function c_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tc(pf):a=ff;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function h_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xf,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tc(mf):a=_f;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function d_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gf,r[a])}function f_(i){switch(i){case 5126:return Zx;case 35664:return $x;case 35665:return Jx;case 35666:return Kx;case 35674:return Qx;case 35675:return jx;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function Jd(i,e){i.seq.push(e),i.map[e.id]=e}function p_(i,e,t){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),a=Nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jd(t,c===void 0?new Fh(o,i,e):new Oh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Bh(o),Jd(t,f)),t=f}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);p_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var m_=37297,g_=0;function x_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qd=new tt;function __(i){ut._getMatrix(Qd,ut.workingColorSpace,i);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Zr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x_(i.getShaderSource(e),o)}else return r}function y_(i,e){let t=__(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var v_={[Sa]:"Linear",[ba]:"Reinhard",[wa]:"Cineon",[vs]:"ACESFilmic",[Ea]:"AgX",[Aa]:"Neutral",[Ta]:"Custom"};function M_(i,e){let t=v_[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new V;function S_(){ut.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function w_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fa(i){return i!==""}function ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(E_,A_)}function A_(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zh(t)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(i){return i.replace(R_,C_)}function C_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var P_={[Ma]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function I_(i){return P_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L_={[dr]:"ENVMAP_MODE_REFRACTION"};function D_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N_={[hh]:"ENVMAP_BLENDING_MULTIPLY",[xd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function U_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N_[i.combine]||"ENVMAP_BLENDING_NONE"}function F_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=I_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D_(t),f=U_(t),d=b_(t),p=w_(r),m=s.createProgram(),v,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fa).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fa).join(`
`),x.length>0&&(x+=`
`)):(v=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),x=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?ct.tonemapping_pars_fragment:"",t.toneMapping!==xi?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=zh(a),a=ef(a,t),a=tf(a,t),o=zh(o),o=ef(o,t),o=tf(o,t),a=nf(a),o=nf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+v+a,E=g+x+o,M=Kd(s,s.VERTEX_SHADER,y),P=Kd(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,P),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(U){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",h=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(P)||"",C=B.trim(),I=h.trim(),k=A.trim(),N=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,P);else{let W=jd(s,M,"vertex"),Z=jd(s,P,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+C+`
`+W+`
`+Z)}else C!==""?je("WebGLProgram: Program Info Log:",C):(I===""||k==="")&&(Q=!1);Q&&(U.diagnostics={runnable:N,programLog:C,vertexShader:{log:I,prefix:v},fragmentShader:{log:k,prefix:x}})}s.deleteShader(M),s.deleteShader(P),_=new mr(s,m),S=T_(s,m)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,m_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=P,this}var O_=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function B_(i){return i===rs||i===Da||i===Na}function z_(i,e,t,n,s,r){let a=new Qr,o=new kh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,F,U,B,h){let A=U.fog,C=B.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||I,k),Q=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let Z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,K=Z!==void 0?Z.length:0,ce=0;C.morphAttributes.position!==void 0&&(ce=1),C.morphAttributes.normal!==void 0&&(ce=2),C.morphAttributes.color!==void 0&&(ce=3);let ye,$,ue,me;if(Q){let Le=yi[Q];ye=Le.vertexShader,$=Le.fragmentShader}else{ye=_.vertexShader,$=_.fragmentShader;let Le=o.getVertexShaderStage(_),_t=o.getFragmentShaderStage(_);o.update(_,Le,_t),ue=Le.id,me=_t.id}let Be=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Qe=B.isInstancedMesh===!0,pt=B.isBatchedMesh===!0,$e=!!_.map,mt=!!_.matcap,gt=!!N,at=gt&&N.isPMREMTexture===!0,zt=!!_.aoMap,Ft=!!_.lightMap,Jt=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,On=!!_.displacementMap,qt=!!_.emissiveMap,Ln=!!_.metalnessMap,Dn=!!_.roughnessMap,bn=_.anisotropy>0,X=_.clearcoat>0,yn=_.diffuseRoughness>0,bt=_.dispersion>0,wt=_.retroreflectivity>0,Ce=_.iridescence>0,kt=_.sheen>0,qe=_.transmission>0,Ye=bn&&!!_.anisotropyMap,D=X&&!!_.clearcoatMap,b=X&&!!_.clearcoatNormalMap,q=X&&!!_.clearcoatRoughnessMap,fe=yn&&!!_.diffuseRoughnessMap,re=Ce&&!!_.iridescenceMap,Se=Ce&&!!_.iridescenceThicknessMap,Re=kt&&!!_.sheenColorMap,ne=kt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,be=!!_.specularColorMap,O=!!_.specularIntensityMap,se=qe&&!!_.transmissionMap,te=qe&&!!_.thicknessMap,we=!!_.gradientMap,ge=!!_.alphaMap,xe=_.alphaTest>0,Xe=!!_.alphaHash,nt=!!_.extensions,pe=xi;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Ze=at?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,it={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:ye,fragmentShader:$,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:pt,batchingColor:pt&&B._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&B.instanceColor!==null,instancingMorph:Qe&&B.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$e,matcap:mt,envMap:gt,envMapMode:gt&&N.mapping,envMapPMREM:at,envMapMaxLod:at?Ze.length-1:null,envMapSize:at?Ze[0].width:null,aoMap:zt,lightMap:Ft,bumpMap:Jt,normalMap:St,displacementMap:On,emissiveMap:qt,normalMapObjectSpace:St&&_.normalMapType===Md,normalMapTangentSpace:St&&_.normalMapType===$l,packedNormalMap:St&&_.normalMapType===$l&&B_(_.normalMap.format),metalnessMap:Ln,roughnessMap:Dn,anisotropy:bn,anisotropyMap:Ye,clearcoat:X,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:yn,diffuseRoughnessMap:fe,dispersion:bt,retroreflection:wt,iridescence:Ce,iridescenceMap:re,iridescenceThicknessMap:Se,sheen:kt,sheenColorMap:Re,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:be,specularIntensityMap:O,transmission:qe,transmissionMap:se,thicknessMap:te,gradientMap:we,opaque:_.transparent===!1&&_.blending===ur&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:xe,alphaHash:Xe,combine:_.combine,mapUv:$e&&p(_.map.channel),aoMapUv:zt&&p(_.aoMap.channel),lightMapUv:Ft&&p(_.lightMap.channel),bumpMapUv:Jt&&p(_.bumpMap.channel),normalMapUv:St&&p(_.normalMap.channel),displacementMapUv:On&&p(_.displacementMap.channel),emissiveMapUv:qt&&p(_.emissiveMap.channel),metalnessMapUv:Ln&&p(_.metalnessMap.channel),roughnessMapUv:Dn&&p(_.roughnessMap.channel),anisotropyMapUv:Ye&&p(_.anisotropyMap.channel),clearcoatMapUv:D&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(_.sheenRoughnessMap.channel),specularMapUv:ie&&p(_.specularMap.channel),specularColorMapUv:be&&p(_.specularColorMap.channel),specularIntensityMapUv:O&&p(_.specularIntensityMap.channel),transmissionMapUv:se&&p(_.transmissionMap.channel),thicknessMapUv:te&&p(_.thicknessMap.channel),alphaMapUv:ge&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(St||bn),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!C.attributes.uv&&($e||ge),fog:!!A,useFog:_.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:h.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:$e&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:qt&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Et,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)S.push(F),S.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(x(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=d[_.type],F;if(S){let U=yi[S];F=ki.clone(U.uniforms)}else F=_.uniforms;return F}function E(_,S){let F=u.get(S);return F!==void 0?++F.usedTimes:(F=new F_(i,S,_,s),c.push(F),u.set(S,F)),F}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:P,programs:c,dispose:R}}function k_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function H_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function af(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,v,x,g){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:x,group:g},i[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=m,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=x,y.group=g),e++,y}function l(d,p,m,v,x,g,y){y.reversedDepth===!0&&(x=-x);let E=o(d,p,m,v,x,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(d,p,m,v,x,g){let y=o(d,p,m,v,x,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,p){t.length>1&&t.sort(d||H_),n.length>1&&n.sort(p||rf),s.length>1&&s.sort(p||rf)}function f(){for(let d=e,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function G_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new af,i.set(n,[a])):s>=r.length?(a=new af,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function V_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ve};break;case"SpotLight":t={position:new V,direction:new V,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X_=0;function q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Y_(i){let e=new V_,t=W_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new lt,a=new lt;function o(c){let u=0,f=0,d=0;for(let h=0;h<9;h++)n.probe[h].set(0,0,0);let p=0,m=0,v=0,x=0,g=0,y=0,E=0,M=0,P=0,R=0,_=0,S=0,F=0,U=0;c.sort(q_);for(let h=0,A=c.length;h<A;h++){let C=c[h],I=C.color,k=C.intensity,N=C.distance,Q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===rs?Q=C.shadow.map.texture:Q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=I.r*k,f+=I.g*k,d+=I.b*k;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],k);U++}else if(C.isSunLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,K=t.get(C);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=Q;let ce=Z.getViewportCount();for(let ye=0;ye<ce;ye++)n.sunShadowMatrix[v+ye]=Z.getMatrix(ye),n.sunShadowCascade[v+ye]=Z._cascadeData[ye];v+=ce,m++}n.sun[p]=W,p++}else if(C.isDirectionalLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,K=t.get(C);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.directionalShadow[x]=K,n.directionalShadowMap[x]=Q,n.directionalShadowMatrix[x]=C.shadow.matrix,P++}n.directional[x]=W,x++}else if(C.isSpotLight){let W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(I).multiplyScalar(k),W.distance=N,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[y]=W;let Z=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,Z.updateMatrices(C),C.castShadow&&F++),n.spotLightMatrix[y]=Z.matrix,C.castShadow){let K=t.get(C);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=Q,_++}y++}else if(C.isRectAreaLight){let W=e.get(C);W.color.copy(I).multiplyScalar(k),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=W,E++}else if(C.isPointLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let Z=C.shadow,K=t.get(C);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=C.shadow.matrix,R++}n.point[g]=W,g++}else if(C.isHemisphereLight){let W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(k),W.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[M]=W,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let B=n.hash;(B.sunLength!==p||B.directionalLength!==x||B.pointLength!==g||B.spotLength!==y||B.rectAreaLength!==E||B.hemiLength!==M||B.numSunShadows!==m||B.numDirectionalShadows!==P||B.numPointShadows!==R||B.numSpotShadows!==_||B.numSpotMaps!==S||B.numLightProbes!==U)&&(n.sun.length=p,n.directional.length=x,n.spot.length=y,n.rectArea.length=E,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-F,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=U,B.sunLength=p,B.directionalLength=x,B.pointLength=g,B.spotLength=y,B.rectAreaLength=E,B.hemiLength=M,B.numSunShadows=m,B.numDirectionalShadows=P,B.numPointShadows=R,B.numSpotShadows=_,B.numSpotMaps=S,B.numLightProbes=U,n.version=X_++)}function l(c,u){let f=0,d=0,p=0,m=0,v=0,x=0,g=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),d++}else if(M.isSpotLight){let P=n.spot[m];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let P=n.rectArea[v];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let P=n.hemi[x];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function of(i){let e=new Y_(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new of(i),e.set(s,[o])):r>=a.length?(o=new of(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`,K_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Q_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],lf=new lt,Ua=new V,Uh=new V;function j_(i,e,t){let n=new Ji,s=new Pe,r=new Pe,a=new Ct,o=new $o,l=new Jo,c={},u=t.maxTextureSize,f={[ss]:gn,[gn]:ss,[Et]:Et},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:$_,fragmentShader:J_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ze(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let g=this.type;this.render=function(R,_,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;this.type===Qu&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);let F=i.getRenderTarget(),U=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),h=i.state;h.setBlending(Oi),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let A=g!==this.type;A&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(I=>I.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,I=R.length;C<I;C++){let k=R[C],N=k.shadow;if(N===void 0){je("WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Q=N.getFrameExtents();s.multiply(Q),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,N.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||A===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===hr){if(k.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Kt(s.x,s.y,{format:rs,type:xn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),N.map.texture.name=k.name+".shadowMap",N.map.depthTexture=new Ni(s.x,s.y,Yn),N.map.depthTexture.name=k.name+".shadowMapDepth",N.map.depthTexture.format=Pi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=sn,N.map.depthTexture.magFilter=sn}else k.isPointLight?(N.map=new Oa(s.x),N.map.depthTexture=new la(s.x,si)):(N.map=new Kt(s.x,s.y),N.map.depthTexture=new Ni(s.x,s.y,si)),N.map.depthTexture.name=k.name+".shadowMap",N.map.depthTexture.format=Pi,this.type===Ma?(N.map.depthTexture.compareFunction=W?yh:_h,N.map.depthTexture.minFilter=mn,N.map.depthTexture.magFilter=mn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=sn,N.map.depthTexture.magFilter=sn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();k.isPointLight!==!0&&N.updateMatrices(k,S);let K=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let ce=0;ce<Z;ce++){let ye=N.getCamera(ce);if(k.isPointLight){let $=N.camera,ue=N.matrix,me=k.distance||$.far;me!==$.far&&($.far=me,$.updateProjectionMatrix()),Ua.setFromMatrixPosition(k.matrixWorld),$.position.copy(Ua),Uh.copy($.position),Uh.add(K_[ce]),$.up.copy(Q_[ce]),$.lookAt(Uh),$.updateMatrixWorld(),ue.makeTranslation(-Ua.x,-Ua.y,-Ua.z),lf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N._frustum.setFromProjectionMatrix(lf,$.coordinateSystem,$.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(N.map),i.clear());let $=N.getViewport(ce);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),h.viewport(a)}n=N.getFrustum(ce),M(_,S,ye,k,K,this.type)}N.isPointLightShadow!==!0&&this.type===hr&&y(N,S),N.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(F,U,B)};function y(R,_){let S=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Kt(s.x,s.y,{format:rs,type:xn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,S,p,v,null)}function E(R,_,S,F){let U=null,B=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)U=B;else if(U=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let h=U.uuid,A=_.uuid,C=c[h];C===void 0&&(C={},c[h]=C);let I=C[A];I===void 0&&(I=U.clone(),C[A]=I,_.addEventListener("dispose",P)),U=I}if(U.visible=_.visible,U.wireframe=_.wireframe,F===hr?U.side=_.shadowSide!==null?_.shadowSide:_.side:U.side=_.shadowSide!==null?_.shadowSide:f[_.side],U.alphaMap=_.alphaMap,U.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,U.map=_.map,U.clipShadows=_.clipShadows,U.clippingPlanes=_.clippingPlanes,U.clipIntersection=_.clipIntersection,U.displacementMap=_.displacementMap,U.displacementScale=_.displacementScale,U.displacementBias=_.displacementBias,U.wireframeLinewidth=_.wireframeLinewidth,U.linewidth=_.linewidth,S.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let h=i.properties.get(U);h.light=S}return U}function M(R,_,S,F,U,B){if(R.visible===!1)return;if(R.layers.test(U)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&B===hr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);let C=e.update(R),I=R.material;if(Array.isArray(I)){let k=C.groups;for(let N=0,Q=k.length;N<Q;N++){let W=k[N],Z=I[W.materialIndex];if(Z&&Z.visible){let K=E(R,Z,F,B);R.onBeforeShadow(i,R,_,S,C,K,W),i.renderBufferDirect(S,null,C,K,R,W),R.onAfterShadow(i,R,_,S,C,K,W)}}}else if(I.visible){let k=E(R,I,F,B);R.onBeforeShadow(i,R,_,S,C,k,null),i.renderBufferDirect(S,null,C,k,R,null),R.onAfterShadow(i,R,_,S,C,k,null)}}let A=R.children;for(let C=0,I=A.length;C<I;C++)M(A[C],_,S,F,U,B)}function P(R){R.target.removeEventListener("dispose",P);for(let S in c){let F=c[S],U=R.target.uuid;U in F&&(F[U].dispose(),delete F[U])}}}function ey(i,e){function t(){let O=!1,se=new Ct,te=null,we=new Ct(0,0,0,0);return{setMask:function(ge){te!==ge&&!O&&(i.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){O=ge},setClear:function(ge,xe,Xe,nt,pe){pe===!0&&(ge*=nt,xe*=nt,Xe*=nt),se.set(ge,xe,Xe,nt),we.equals(se)===!1&&(i.clearColor(ge,xe,Xe,nt),we.copy(se))},reset:function(){O=!1,te=null,we.set(-1,0,0,0)}}}function n(){let O=!1,se=!1,te=null,we=null,ge=null;return{setReversed:function(xe){if(se!==xe){let Xe=e.get("EXT_clip_control");xe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),se=xe;let nt=ge;ge=null,this.setClear(nt)}},getReversed:function(){return se},setTest:function(xe){xe?Me(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(xe){te!==xe&&!O&&(i.depthMask(xe),te=xe)},setFunc:function(xe){if(se&&(xe=Ld[xe]),we!==xe){switch(xe){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=xe}},setLocked:function(xe){O=xe},setClear:function(xe){ge!==xe&&(ge=xe,se&&(xe=1-xe),i.clearDepth(xe))},reset:function(){O=!1,te=null,we=null,ge=null,se=!1}}}function s(){let O=!1,se=null,te=null,we=null,ge=null,xe=null,Xe=null,nt=null,pe=null;return{setTest:function(Ze){O||(Ze?Me(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(Ze){se!==Ze&&!O&&(i.stencilMask(Ze),se=Ze)},setFunc:function(Ze,it,Le){(te!==Ze||we!==it||ge!==Le)&&(i.stencilFunc(Ze,it,Le),te=Ze,we=it,ge=Le)},setOp:function(Ze,it,Le){(xe!==Ze||Xe!==it||nt!==Le)&&(i.stencilOp(Ze,it,Le),xe=Ze,Xe=it,nt=Le)},setLocked:function(Ze){O=Ze},setClear:function(Ze){pe!==Ze&&(i.clearStencil(Ze),pe=Ze)},reset:function(){O=!1,se=null,te=null,we=null,ge=null,xe=null,Xe=null,nt=null,pe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},f={},d={},p=new WeakMap,m=[],v=null,x=!1,g=null,y=null,E=null,M=null,P=null,R=null,_=null,S=new Ve(0,0,0),F=0,U=!1,B=null,h=null,A=null,C=null,I=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=Q>=2);let Z=null,K={},ce=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),$=new Ct().fromArray(ce),ue=new Ct().fromArray(ye);function me(O,se,te,we){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(O,xe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<te;Xe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(se+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let Be={};Be[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(Ks),Jt(!1),St(rh),Me(i.CULL_FACE),zt(Oi);function Me(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Qe(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function pt(O,se){return d[O]!==se?(i.bindFramebuffer(O,se),d[O]=se,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function $e(O,se){let te=m,we=!1;if(O){te=p.get(se),te===void 0&&(te=[],p.set(se,te));let ge=O.textures;if(te.length!==ge.length||te[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Xe=ge.length;xe<Xe;xe++)te[xe]=i.COLOR_ATTACHMENT0+xe;te.length=ge.length,we=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,we=!0);we&&i.drawBuffers(te)}function mt(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let gt={[ys]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};gt[nd]=i.MIN,gt[id]=i.MAX;let at={[sd]:i.ZERO,[rd]:i.ONE,[ad]:i.SRC_COLOR,[lh]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[ch]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(O,se,te,we,ge,xe,Xe,nt,pe,Ze){if(O===Oi){x===!0&&(Qe(i.BLEND),x=!1);return}if(x===!1&&(Me(i.BLEND),x=!0),O!==ju){if(O!==g||Ze!==U){if((y!==ys||P!==ys)&&(i.blendEquation(i.FUNC_ADD),y=ys,P=ys),Ze)switch(O){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vt:i.blendFunc(i.ONE,i.ONE);break;case ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",O);break}else switch(O){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ah:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",O);break}E=null,M=null,R=null,_=null,S.set(0,0,0),F=0,g=O,U=Ze}return}ge=ge||se,xe=xe||te,Xe=Xe||we,(se!==y||ge!==P)&&(i.blendEquationSeparate(gt[se],gt[ge]),y=se,P=ge),(te!==E||we!==M||xe!==R||Xe!==_)&&(i.blendFuncSeparate(at[te],at[we],at[xe],at[Xe]),E=te,M=we,R=xe,_=Xe),(nt.equals(S)===!1||pe!==F)&&(i.blendColor(nt.r,nt.g,nt.b,pe),S.copy(nt),F=pe),g=O,U=!1}function Ft(O,se){O.side===Et?Qe(i.CULL_FACE):Me(i.CULL_FACE);let te=O.side===gn;se&&(te=!te),Jt(te),O.blending===ur&&O.transparent===!1?zt(Oi):zt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let we=O.stencilWrite;o.setTest(we),we&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),qt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(O){B!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),B=O)}function St(O){O!==Ju?(Me(i.CULL_FACE),O!==h&&(O===rh?i.cullFace(i.BACK):O===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),h=O}function On(O){O!==A&&(N&&i.lineWidth(O),A=O)}function qt(O,se,te){O?(Me(i.POLYGON_OFFSET_FILL),(C!==se||I!==te)&&(C=se,I=te,a.getReversed()&&(se=-se,te=-te),i.polygonOffset(se,te))):Qe(i.POLYGON_OFFSET_FILL)}function Ln(O){O?Me(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function Dn(O){O===void 0&&(O=i.TEXTURE0+k-1),Z!==O&&(i.activeTexture(O),Z=O)}function bn(O,se,te){te===void 0&&(Z===null?te=i.TEXTURE0+k-1:te=Z);let we=K[te];we===void 0&&(we={type:void 0,texture:void 0},K[te]=we),(we.type!==O||we.texture!==se)&&(Z!==te&&(i.activeTexture(te),Z=te),i.bindTexture(O,se||Be[O]),we.type=O,we.texture=se)}function X(){let O=K[Z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function yn(){try{i.compressedTexImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function wt(){try{i.texSubImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function Ye(){try{i.texStorage2D(...arguments)}catch(O){et("WebGLState:",O)}}function D(){try{i.texStorage3D(...arguments)}catch(O){et("WebGLState:",O)}}function b(){try{i.texImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function q(){try{i.texImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function fe(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function re(O,se){f[O]!==se&&(i.pixelStorei(O,se),f[O]=se)}function Se(O){$.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function Re(O){ue.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ue.copy(O))}function ne(O,se){let te=c.get(se);te===void 0&&(te=new WeakMap,c.set(se,te));let we=te.get(O);we===void 0&&(we=i.getUniformBlockIndex(se,O.name),i.uniformBlockBinding(se,we,we),te.set(O,we))}function ie(O,se,te){let ge=c.get(se).get(O);l[ge]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,te),l[ge]=te)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,K={},d={},l={},p=new WeakMap,m=[],v=null,x=!1,g=null,y=null,E=null,M=null,P=null,R=null,_=null,S=new Ve(0,0,0),F=0,U=!1,B=null,h=null,A=null,C=null,I=null,$.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Qe,bindFramebuffer:pt,drawBuffers:$e,useProgram:mt,setBlending:zt,setMaterial:Ft,setFlipSided:Jt,setCullFace:St,setLineWidth:On,setPolygonOffset:qt,setScissorTest:Ln,activeTexture:Dn,bindTexture:bn,unbindTexture:X,compressedTexImage2D:yn,compressedTexImage3D:bt,texImage2D:b,texImage3D:q,pixelStorei:re,getParameter:fe,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Ye,texStorage3D:D,texSubImage2D:wt,texSubImage3D:Ce,compressedTexSubImage2D:kt,compressedTexSubImage3D:qe,scissor:Se,viewport:Re,reset:be}}function ty(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(D=>m.delete(D)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,b){return x?new OffscreenCanvas(D,b):$r("canvas")}function y(D,b,q){let fe=1,re=Ye(D);if((re.width>q||re.height>q)&&(fe=q/Math.max(re.width,re.height)),fe<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let Se=Math.floor(fe*re.width),Re=Math.floor(fe*re.height);d===void 0&&(d=g(Se,Re));let ne=b?g(Se,Re):d;return ne.width=Se,ne.height=Re,ne.getContext("2d").drawImage(D,0,0,Se,Re),je("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Se+"x"+Re+")."),ne}else return"data"in D&&je("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function E(D){return D.generateMipmaps}function M(D){i.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(D,b,q,fe,re,Se=!1){if(D!==null){if(i[D]!==void 0)return i[D];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Re;fe&&(Re=e.get("EXT_texture_norm16"),Re||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=b;if(b===i.RED&&(q===i.FLOAT&&(ne=i.R32F),q===i.HALF_FLOAT&&(ne=i.R16F),q===i.UNSIGNED_BYTE&&(ne=i.R8),q===i.UNSIGNED_SHORT&&Re&&(ne=Re.R16_EXT),q===i.SHORT&&Re&&(ne=Re.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.R8UI),q===i.UNSIGNED_SHORT&&(ne=i.R16UI),q===i.UNSIGNED_INT&&(ne=i.R32UI),q===i.BYTE&&(ne=i.R8I),q===i.SHORT&&(ne=i.R16I),q===i.INT&&(ne=i.R32I)),b===i.RG&&(q===i.FLOAT&&(ne=i.RG32F),q===i.HALF_FLOAT&&(ne=i.RG16F),q===i.UNSIGNED_BYTE&&(ne=i.RG8),q===i.UNSIGNED_SHORT&&Re&&(ne=Re.RG16_EXT),q===i.SHORT&&Re&&(ne=Re.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RG8UI),q===i.UNSIGNED_SHORT&&(ne=i.RG16UI),q===i.UNSIGNED_INT&&(ne=i.RG32UI),q===i.BYTE&&(ne=i.RG8I),q===i.SHORT&&(ne=i.RG16I),q===i.INT&&(ne=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),q===i.UNSIGNED_INT&&(ne=i.RGB32UI),q===i.BYTE&&(ne=i.RGB8I),q===i.SHORT&&(ne=i.RGB16I),q===i.INT&&(ne=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),q===i.UNSIGNED_INT&&(ne=i.RGBA32UI),q===i.BYTE&&(ne=i.RGBA8I),q===i.SHORT&&(ne=i.RGBA16I),q===i.INT&&(ne=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Re&&(ne=Re.RGB16_EXT),q===i.SHORT&&Re&&(ne=Re.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),b===i.RGBA){let ie=Se?Zr:ut.getTransfer(re);q===i.FLOAT&&(ne=i.RGBA32F),q===i.HALF_FLOAT&&(ne=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ne=ie===xt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Re&&(ne=Re.RGBA16_EXT),q===i.SHORT&&Re&&(ne=Re.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(D,b){let q;return D?b===null||b===si||b===Ss?q=i.DEPTH24_STENCIL8:b===Yn?q=i.DEPTH32F_STENCIL8:b===fr&&(q=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===si||b===Ss?q=i.DEPTH_COMPONENT24:b===Yn?q=i.DEPTH_COMPONENT32F:b===fr&&(q=i.DEPTH_COMPONENT16),q}function S(D,b){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==sn&&D.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function F(D){let b=new WeakRef(D);n.get(D).__ref=b,m.add(b),v.register(D,b,b)}function U(D){let b=n.get(D).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function B(D){A(D.target)}function h(D){C(D.target)}function A(D){D.removeEventListener("dispose",B),U(D),k(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&f.delete(D)}function C(D){D.removeEventListener("dispose",h),U(D),Q(D)}function I(){for(let D of m){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):A(b))}m.clear(),f.clear()}function k(D){let b=n.get(D);if(b.__webglInit===void 0)return;let q=D.source,fe=p.get(q);if(fe){let re=fe[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&N(D),Object.keys(fe).length===0&&p.delete(q)}n.remove(D)}function N(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let q=D.source,fe=p.get(q);delete fe[b.__cacheKey],a.memory.textures--}function Q(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&A(q),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let Se=0;Se<b.__webglFramebuffer[re].length;Se++)i.deleteFramebuffer(b.__webglFramebuffer[re][Se]);else i.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)i.deleteFramebuffer(b.__webglFramebuffer[re]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let fe=D.textures;for(let re=0,Se=fe.length;re<Se;re++){let Re=n.get(fe[re]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(fe[re])}n.remove(D)}let W=0;function Z(){W=0}function K(){return W}function ce(D){W=D}function ye(){let D=W;return D>=s.maxTextures&&je("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function $(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function ue(D,b){let q=n.get(D);if(D.isVideoTexture&&kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let fe=D.image;if(fe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(q,D,b);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function me(D,b){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Ft(q,D,b);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function Be(D,b){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Ft(q,D,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function Me(D,b){let q=n.get(D);if(D.version>0&&q.__version!==D.version){Jt(q,D,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let Qe={[Qs]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},pt={[sn]:i.NEAREST,[yd]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[ul]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},$e={[bd]:i.NEVER,[vh]:i.ALWAYS,[wd]:i.LESS,[_h]:i.LEQUAL,[Td]:i.EQUAL,[yh]:i.GEQUAL,[Ed]:i.GREATER,[Ad]:i.NOTEQUAL};function mt(D,b){if(b.type===Yn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===ul||b.magFilter===Ra||b.magFilter===ii||b.minFilter===mn||b.minFilter===ul||b.minFilter===Ra||b.minFilter===ii)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Qe[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Qe[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Qe[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,pt[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,$e[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==Ra&&b.minFilter!==ii||b.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function gt(D,b){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",B),F(b));let fe=b.source,re=p.get(fe);re===void 0&&(re={},p.set(fe,re));let Se=$(b);if(Se!==D.__cacheKey){re[Se]===void 0&&(re[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),re[Se].usedTimes++;let Re=re[D.__cacheKey];Re!==void 0&&(re[D.__cacheKey].usedTimes--,Re.usedTimes===0&&N(b)),D.__cacheKey=Se,D.__webglTexture=re[Se].texture}return q}function at(D,b,q){return Math.floor(Math.floor(D/q)/b)}function zt(D,b,q,fe){let Se=D.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,fe,b.data);else{Se.sort((O,se)=>O.start-se.start);let Re=0;for(let O=1;O<Se.length;O++){let se=Se[Re],te=Se[O],we=se.start+se.count,ge=at(te.start,b.width,4),xe=at(se.start,b.width,4);te.start<=we+1&&ge===xe&&at(te.start+te.count-1,b.width,4)===ge?se.count=Math.max(se.count,te.start+te.count-se.start):(++Re,Se[Re]=te)}Se.length=Re+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,se=Se.length;O<se;O++){let te=Se[O],we=Math.floor(te.start/4),ge=Math.ceil(te.count/4),xe=we%b.width,Xe=Math.floor(we/b.width),nt=ge,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,xe,Xe,nt,pe,q,fe,b.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Ft(D,b,q){let fe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(fe=i.TEXTURE_3D);let re=gt(D,b),Se=b.source;t.bindTexture(fe,D.__webglTexture,i.TEXTURE0+q);let Re=n.get(Se);if(Se.version!==Re.__version||re===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&b.image instanceof ImageBitmap)===!1){let pe=ut.getPrimaries(ut.workingColorSpace),Ze=b.colorSpace===zi?null:ut.getPrimaries(b.colorSpace),it=b.colorSpace===zi||pe===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=y(b.image,!1,s.maxTextureSize);ie=qe(b,ie);let be=r.convert(b.format,b.colorSpace),O=r.convert(b.type),se=R(b.internalFormat,be,O,b.normalized,b.colorSpace,b.isVideoTexture);mt(fe,b);let te,we=b.mipmaps,ge=b.isVideoTexture!==!0,xe=Re.__version===void 0||re===!0,Xe=Se.dataReady,nt=S(b,ie);if(b.isDepthTexture)se=_(b.format===Bi,b.type),xe&&(ge?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,be,O,null));else if(b.isDataTexture)if(we.length>0){ge&&xe&&t.texStorage2D(i.TEXTURE_2D,nt,se,we[0].width,we[0].height);for(let pe=0,Ze=we.length;pe<Ze;pe++)te=we[pe],ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,be,O,te.data):t.texImage2D(i.TEXTURE_2D,pe,se,te.width,te.height,0,be,O,te.data);b.generateMipmaps=!1}else ge?(xe&&t.texStorage2D(i.TEXTURE_2D,nt,se,ie.width,ie.height),Xe&&zt(b,ie,be,O)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,be,O,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ge&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,se,we[0].width,we[0].height,ie.depth);for(let pe=0,Ze=we.length;pe<Ze;pe++)if(te=we[pe],b.format!==ri)if(be!==null)if(ge){if(Xe)if(b.layerUpdates.size>0){let it=Rh(te.width,te.height,b.format,b.type);for(let Le of b.layerUpdates){let _t=te.data.subarray(Le*it/te.data.BYTES_PER_ELEMENT,(Le+1)*it/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Le,te.width,te.height,1,be,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ie.depth,be,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,se,te.width,te.height,ie.depth,0,te.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ie.depth,be,O,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,se,te.width,te.height,ie.depth,0,be,O,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ge&&xe&&t.texStorage2D(i.TEXTURE_2D,nt,se,we[0].width,we[0].height);for(let pe=0,Ze=we.length;pe<Ze;pe++)te=we[pe],b.format!==ri?be!==null?ge?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,be,te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,se,te.width,te.height,0,te.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,be,O,te.data):t.texImage2D(i.TEXTURE_2D,pe,se,te.width,te.height,0,be,O,te.data)}else if(b.isDataArrayTexture)if(ge){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,se,ie.width,ie.height,ie.depth),Xe)if(b.layerUpdates.size>0){let pe=Rh(ie.width,ie.height,b.format,b.type);for(let Ze of b.layerUpdates){let it=ie.data.subarray(Ze*pe/ie.data.BYTES_PER_ELEMENT,(Ze+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ie.width,ie.height,1,be,O,it)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,O,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,be,O,ie.data);else if(b.isData3DTexture)ge?(xe&&t.texStorage3D(i.TEXTURE_3D,nt,se,ie.width,ie.height,ie.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,O,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,be,O,ie.data);else if(b.isFramebufferTexture){if(xe)if(ge)t.texStorage2D(i.TEXTURE_2D,nt,se,ie.width,ie.height);else{let pe=ie.width,Ze=ie.height;for(let it=0;it<nt;it++)t.texImage2D(i.TEXTURE_2D,it,se,pe,Ze,0,be,O,null),pe>>=1,Ze>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ie.parentNode!==pe){pe.appendChild(ie),f.add(b),pe.onpaint=Ze=>{let it=Ze.changedElements;for(let Le of f)it.includes(Le.image)&&(Le.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let it=i.RGBA,Le=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Le,_t,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ge&&xe){let pe=Ye(we[0]);t.texStorage2D(i.TEXTURE_2D,nt,se,pe.width,pe.height)}for(let pe=0,Ze=we.length;pe<Ze;pe++)te=we[pe],ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,be,O,te):t.texImage2D(i.TEXTURE_2D,pe,se,be,O,te);b.generateMipmaps=!1}else if(ge){if(xe){let pe=Ye(ie);t.texStorage2D(i.TEXTURE_2D,nt,se,pe.width,pe.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,O,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,be,O,ie);E(b)&&b.mipmapsAutoUpdate===!0&&M(fe),Re.__version=Se.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Jt(D,b,q){if(b.image.length!==6)return;let fe=gt(D,b),re=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let Se=n.get(re);if(re.version!==Se.__version||fe===!0){t.activeTexture(i.TEXTURE0+q);let Re=ut.getPrimaries(ut.workingColorSpace),ne=b.colorSpace===zi?null:ut.getPrimaries(b.colorSpace),ie=b.colorSpace===zi||Re===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,se=[];for(let Le=0;Le<6;Le++)!be&&!O?se[Le]=y(b.image[Le],!0,s.maxCubemapSize):se[Le]=O?b.image[Le].image:b.image[Le],se[Le]=qe(b,se[Le]);let te=se[0],we=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),xe=R(b.internalFormat,we,ge,b.normalized,b.colorSpace),Xe=b.isVideoTexture!==!0,nt=Se.__version===void 0||fe===!0,pe=re.dataReady,Ze=S(b,te);mt(i.TEXTURE_CUBE_MAP,b);let it;if(b.isDepthTexture){if(xe=_(b.format===Bi,b.type),nt)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,te.width,te.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,xe,te.width,te.height,0,we,ge,null)}else if(be){Xe&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,xe,te.width,te.height);for(let Le=0;Le<6;Le++){it=se[Le].mipmaps;for(let _t=0;_t<it.length;_t++){let It=it[_t];b.format!==ri?we!==null?Xe?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,_t,0,0,It.width,It.height,we,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,_t,xe,It.width,It.height,0,It.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,_t,0,0,It.width,It.height,we,ge,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,_t,xe,It.width,It.height,0,we,ge,It.data)}}}else{if(it=b.mipmaps,Xe&&nt){it.length>0&&Ze++;let Le=Ye(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,xe,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(O){Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,se[Le].width,se[Le].height,we,ge,se[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,xe,se[Le].width,se[Le].height,0,we,ge,se[Le].data);for(let _t=0;_t<it.length;_t++){let Kn=it[_t].image[Le].image;Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,_t+1,0,0,Kn.width,Kn.height,we,ge,Kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,_t+1,xe,Kn.width,Kn.height,0,we,ge,Kn.data)}}else{Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,we,ge,se[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,xe,we,ge,se[Le]);for(let _t=0;_t<it.length;_t++){let It=it[_t];Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,_t+1,0,0,we,ge,It.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,_t+1,xe,we,ge,It.image[Le])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Se.__version=re.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function St(D,b,q,fe,re,Se){let Re=r.convert(q.format,q.colorSpace),ne=r.convert(q.type),ie=R(q.internalFormat,Re,ne,q.normalized,q.colorSpace),be=n.get(b),O=n.get(q);if(O.__renderTarget=b,!be.__hasExternalTextures){let se=Math.max(1,b.width>>Se),te=Math.max(1,b.height>>Se);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Se,ie,se,te,b.depth,0,Re,ne,null):t.texImage2D(re,Se,ie,se,te,0,Re,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,re,O.__webglTexture,0,wt(b)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,re,O.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function On(D,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let fe=b.depthTexture,re=fe&&fe.isDepthTexture?fe.type:null,Se=_(b.stencilBuffer,re),Re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(b),Se,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(b),Se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,D)}else{let fe=b.textures;for(let re=0;re<fe.length;re++){let Se=fe[re],Re=r.convert(Se.format,Se.colorSpace),ne=r.convert(Se.type),ie=R(Se.internalFormat,Re,ne,Se.normalized,Se.colorSpace);Ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(b),ie,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(b),ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(D,b,q){let fe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(b.depthTexture);re.__renderTarget=b;let Se=fe?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||Se.width!==b.width||Se.height!==b.height)&&(Se.width=b.width,Se.height=b.height,b.depthTexture.needsUpdate=!0),fe?Me(b.depthTexture,0):ue(b.depthTexture,0);let Re=re.__webglTexture,ne=wt(b),ie=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,be=b.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Pi)Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,Re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,Re,0);else if(b.depthTexture.format===Bi)Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,Re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(D){let b=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let fe=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),fe){let re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,fe.removeEventListener("dispose",re)};fe.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=fe}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let fe=0;fe<6;fe++)qt(b.__webglFramebuffer[fe],D,fe);else D.texture.mipmaps.length>0?qt(b.__webglFramebuffer[0],D,0):qt(b.__webglFramebuffer,D,0);else if(q){b.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[fe]),b.__webglDepthbuffer[fe]===void 0)b.__webglDepthbuffer[fe]=i.createRenderbuffer(),On(b.__webglDepthbuffer[fe],D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Se)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),On(b.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(D,b,q){let fe=n.get(D);b!==void 0&&St(fe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ln(D)}function bn(D){let b=D.texture,q=n.get(D),fe=n.get(b);D.addEventListener("dispose",h),F(D);let re=D.textures,Se=D.isWebGLCubeRenderTarget===!0,Re=re.length>1;if(Re||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=b.version,a.memory.textures++),Se){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let ie=0;ie<b.mipmaps.length;ie++)q.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else q.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)q.__webglFramebuffer[ne]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ne=0,ie=re.length;ne<ie;ne++){let be=n.get(re[ne]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Ce(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];q.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let be=r.convert(ie.format,ie.colorSpace),O=r.convert(ie.type),se=R(ie.internalFormat,be,O,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),te=wt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,se,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),On(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),mt(i.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)St(q.__webglFramebuffer[ne][ie],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else St(q.__webglFramebuffer[ne],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);E(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let ne=0,ie=re.length;ne<ie;ne++){let be=re[ne],O=n.get(be),se=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,O.__webglTexture),mt(se,be),St(q.__webglFramebuffer,D,be,i.COLOR_ATTACHMENT0+ne,se,0),E(be)&&M(se)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,fe.__webglTexture),mt(ne,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)St(q.__webglFramebuffer[ie],D,b,i.COLOR_ATTACHMENT0,ne,ie);else St(q.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,ne,0);E(b)?M(ne):b.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ln(D)}function X(D){let b=D.textures;for(let q=0,fe=b.length;q<fe;q++){let re=b[q];if(E(re)&&re.mipmapsAutoUpdate===!0){let Se=P(D),Re=n.get(re).__webglTexture;t.bindTexture(Se,Re),M(Se),t.unbindTexture()}}}let yn=[];function bt(D){if(D.samples>0){if(Ce(D)===!1){let b=D.textures,q=D.width,fe=D.height,re=i.COLOR_BUFFER_BIT,Se=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(D),ne=b.length>1;if(ne)for(let be=0;be<b.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<b.length;be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let O=n.get(b[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,q,fe,0,0,q,fe,re,i.NEAREST),l===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+be),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&yn.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<b.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let O=n.get(b[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function wt(D){return Math.min(s.maxSamples,D.samples)}function Ce(D){let b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function kt(D){let b=a.render.frame;u.get(D)!==b&&(u.set(D,b),D.update())}function qe(D,b){let q=D.colorSpace,fe=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Yr&&q!==zi&&(ut.getTransfer(q)===xt?(fe!==ri||re!==Un)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",q)),b}function Ye(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ye,this.resetTextureUnits=Z,this.getTextureUnits=K,this.setTextureUnits=ce,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=Be,this.setTextureCube=Me,this.rebindTextures=Dn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ce,this.dispose=I}function ny(i,e){function t(n,s=zi){let r,a=ut.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===fh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===ri)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===La)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===Tl||n===El||n===Al||n===Da||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Na||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,m=null,v=typeof XRWebGLBinding!="undefined",x=new Gh,g={},y=t.getContextAttributes(),E=null,M=null,P=[],R=[],_=new Pe,S=null,F=null,U=new fn;U.viewport=new Ct;let B=new fn;B.viewport=new Ct;let h=[U,B],A=new ol,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=P[$];return ue===void 0&&(ue=new nr,P[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=P[$];return ue===void 0&&(ue=new nr,P[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=P[$];return ue===void 0&&(ue=new nr,P[$]=ue),ue.getHandSpace()};function k($){let ue=R.indexOf($.inputSource);if(ue===-1)return;let me=P[ue];me!==void 0&&(me.update($.inputSource,$.frame,c||a),me.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<P.length;$++){let ue=R[$];ue!==null&&(R[$]=null,P[$].disconnect(ue))}C=null,I=null,x.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(E),p=null,d=null,f=null,s=null,M=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),F!==null){let $=F.camera;$.fov=F.fov,$.zoom=F.zoom,$.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Be=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?Bi:Pi,Be=y.stencil?Ss:si);let Qe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Kt(d.textureWidth,d.textureHeight,{format:ri,type:Un,depthTexture:new Ni(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Kt(p.framebufferWidth,p.framebufferHeight,{format:ri,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q($){for(let ue=0;ue<$.removed.length;ue++){let me=$.removed[ue],Be=R.indexOf(me);Be>=0&&(R[Be]=null,P[Be].disconnect(me))}for(let ue=0;ue<$.added.length;ue++){let me=$.added[ue],Be=R.indexOf(me);if(Be===-1){for(let Qe=0;Qe<P.length;Qe++)if(Qe>=R.length){R.push(me),Be=Qe;break}else if(R[Qe]===null){R[Qe]=me,Be=Qe;break}if(Be===-1)break}let Me=P[Be];Me&&Me.connect(me)}}function W($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ue=$.near,me=$.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(me=x.depthFar)),A.near=B.near=U.near=ue,A.far=B.far=U.far=me,(C!==A.near||I!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,I=A.far),A.layers.mask=$.layers.mask|6,U.layers.mask=A.layers.mask&-5,B.layers.mask=A.layers.mask&-3;let Be=$.parent,Me=A.cameras;W(A,Be);for(let Qe=0;Qe<Me.length;Qe++)W(Me[Qe],Be);A.projectionMatrix.copy(U.projectionMatrix),A.projectionMatrixInverse.copy(U.projectionMatrixInverse),F===null&&$.isPerspectiveCamera&&(F={camera:$,fov:$.fov,zoom:$.zoom}),Z($,A,Be)};function Z($,ue,me){me===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(me.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Jr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(A)},this.getCameraTexture=function($){return g[$]};let K=null;function ce($,ue){if(u=ue.getViewerPose(c||a),m=ue,u!==null){let me=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Be=!1;me.length!==A.cameras.length&&(A.cameras.length=0,Be=!0);for(let $e=0;$e<me.length;$e++){let mt=me[$e],gt=null;if(p!==null)gt=p.getViewport(mt);else{let zt=f.getViewSubImage(d,mt);gt=zt.viewport,$e===0&&(e.setRenderTargetTextures(M,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(M))}let at=h[$e];at===void 0&&(at=new fn,at.layers.enable($e),at.viewport=new Ct,h[$e]=at),at.matrix.fromArray(mt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(mt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(gt.x,gt.y,gt.width,gt.height),$e===0&&(A.matrix.copy(at.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Be===!0&&A.cameras.push(at)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let $e=f.getDepthInformation(me[0]);$e&&$e.isValid&&$e.texture&&x.init($e,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let $e=0;$e<me.length;$e++){let mt=me[$e].camera;if(mt){let gt=g[mt];gt||(gt=new ca,g[mt]=gt);let at=f.getCameraImage(mt);gt.sourceTexture=at}}}}for(let me=0;me<P.length;me++){let Be=R[me],Me=P[me];Be!==null&&Me!==void 0&&Me.update(Be,ue,c||a)}K&&K($,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}let ye=new cf;ye.setAnimationLoop(ce),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}},ry=new lt,yf=new tt;yf.set(-1,0,0,0,1,0,0,0,1);function ay(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Th(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,y,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&p(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),v(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,y,E):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===gn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===gn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=e.get(g),E=y.envMap,M=y.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(yf),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,y,E){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=E*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function p(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){let y=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,e,t,n){let s={},r={};function a(y,E){let M=E.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",x));let P=E.program;n.updateUBOMapping(y,P);let R=e.render.frame;r[y.id]!==R&&(c(y),r[y.id]=R)}function l(y){let E=i.createBuffer(),M=y.__size,P=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],M=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,_=M.length;R<_;R++){let S=M[R];if(Array.isArray(S))for(let F=0,U=S.length;F<U;F++)u(S[F],R,F,P);else u(S,R,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,M,P){if(d(y,E,M,P)===!0){let R=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let F=0;F<_.length;F++){let U=_[F],B=v(U,!0);f(U,y.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}function f(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function d(y,E,M,P){let R=y.value,_=E+"_"+M;if(Array.isArray(R)){P[_]===void 0&&(P[_]=[]);let S=P[_],F=!1;for(let U=0;U<R.length;U++)p(R[U],S,U)===!0&&(F=!0);return F}return p(R,P,_)}function p(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let P=E[M];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function m(y){let E=y.uniforms,M=0,P=16;for(let _=0,S=E.length;_<S;_++){let F=Array.isArray(E[_])?E[_]:[E[_]];for(let U=0,B=F.length;U<B;U++){let h=F[U],A=Array.isArray(h.value)?h.value:[h.value],C=Array.isArray(E[_])||Array.isArray(h.value),I=M;for(let N=0,Q=A.length;N<Q;N++){let W=A[N],Z=v(W,C),K=M%P,ce=K%Z.boundary,ye=K+ce;M+=ce,ye!==0&&P-ye<Z.storage&&(M+=P-ye),N===0&&(I=M),M+=Z.storage}let k=h.type==="int"?Int32Array:h.type==="uint"?Uint32Array:Float32Array;h.__data=new k((M-I)/Float32Array.BYTES_PER_ELEMENT),h.__offset=I}}let R=M%P;return R>0&&(M+=P-R),y.__size=M,y.__cache={},this}function v(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(y){let E=y.target;E.removeEventListener("dispose",x),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function cy(){return _i===null&&(_i=new sa(ly,16,16,rs,xn),_i.name="DFG_LUT",_i.minFilter=mn,_i.magFilter=mn,_i.wrapS=di,_i.wrapT=di,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var jl=class{constructor(e={}){let{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Un}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,x=new Set([_l,xl,gl]),g=new Set([Un,si,fr,Ss,fl,pl]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},P=null,R=null,_=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,B=!1,h=null,A=null,C=null,I=null;this._outputColorSpace=dn;let k=0,N=0,Q=null,W=-1,Z=null,K=new Ct,ce=new Ct,ye=null,$=new Ve(0),ue=0,me=t.width,Be=t.height,Me=1,Qe=null,pt=null,$e=new Ct(0,0,me,Be),mt=new Ct(0,0,me,Be),gt=!1,at=new Ji,zt=new Vo,Ft=!1,Jt=!1,St=new lt,On=new V,qt=new Ct,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function bn(){return Q===null?Me:1}let X=n;function yn(w,H){return t.getContext(w,H)}let bt,wt,Ce,kt,qe,Ye,D,b,q,fe,re,Se,Re,ne,ie,be,O,se,te,we,ge,xe,Xe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Le,!1),X===null){let H="webgl2";if(X=yn(H,w),X===null)throw yn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),et("WebGLRenderer: "+w.message),w}function nt(){bt=new vx(X),bt.init(),ge=new ny(X,bt),wt=new cx(X,bt,e,ge),Ce=new ey(X,bt),wt.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),A=X.createFramebuffer(),C=X.createFramebuffer(),I=X.createFramebuffer(),kt=new bx(X),qe=new k_,Ye=new ty(X,bt,Ce,qe,wt,ge,kt),D=new yx(U),b=new T0(X),xe=new ox(X,b),q=new Mx(X,b,kt,xe),fe=new Tx(X,q,b,xe,kt),se=new wx(X,wt,Ye),ie=new hx(qe),re=new z_(U,D,bt,wt,xe,ie),Se=new ay(U,qe),Re=new G_,ne=new Z_(bt),O=new ax(U,D,Ce,fe,m,l),be=new j_(U,fe,wt),Xe=new oy(X,kt,wt,Ce),te=new lx(X,bt,kt),we=new Sx(X,bt,kt),kt.programs=re.programs,U.capabilities=wt,U.extensions=bt,U.properties=qe,U.renderLists=Re,U.shadowMap=be,U.state=Ce,U.info=kt}v!==Un&&(F=new Ax(v,t.width,t.height,o,s,r));let pe=new Vh(U,X);this.xr=pe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let w=bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w!==void 0&&(Me=w,this.setSize(me,Be,!1))},this.getSize=function(w){return w.set(me,Be)},this.setSize=function(w,H,j=!0){if(pe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}me=w,Be=H,t.width=Math.floor(w*Me),t.height=Math.floor(H*Me),j===!0&&(t.style.width=w+"px",t.style.height=H+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(me*Me,Be*Me).floor()},this.setDrawingBufferSize=function(w,H,j){me=w,Be=H,Me=j,t.width=Math.floor(w*j),t.height=Math.floor(H*j),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(v===Un){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy($e)},this.setViewport=function(w,H,j,Y){w.isVector4?$e.set(w.x,w.y,w.z,w.w):$e.set(w,H,j,Y),Ce.viewport(K.copy($e).multiplyScalar(bn()).round())},this.getScissor=function(w){return w.copy(mt)},this.setScissor=function(w,H,j,Y){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,H,j,Y),Ce.scissor(ce.copy(mt).multiplyScalar(bn()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(w){Ce.setScissorTest(gt=w)},this.setOpaqueSort=function(w){Qe=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,j=!0){let Y=0;if(w){let J=!1;if(Q!==null){let Te=Q.texture.format;J=x.has(Te)}if(J){let Te=Q.texture.type,ke=g.has(Te),Ae=O.getClearColor(),Ue=O.getClearAlpha(),T=Ae.r,L=Ae.g,z=Ae.b;ke?(y[0]=T,y[1]=L,y[2]=z,y[3]=Ue,X.clearBufferuiv(X.COLOR,0,y)):(E[0]=T,E[1]=L,E[2]=z,E[3]=Ue,X.clearBufferiv(X.COLOR,0,E))}else Y|=X.COLOR_BUFFER_BIT}H&&(Y|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&X.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),h=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),O.dispose(),Re.dispose(),ne.dispose(),Ye.dispose(),qe.dispose(),D.dispose(),fe.dispose(),q.dispose(),xe.dispose(),Xe.dispose(),re.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Lr),pe.removeEventListener("sessionend",Dr),ci.stop()};function Ze(w){w.preventDefault(),Sh("WebGLRenderer: Context Lost."),B=!0}function it(){Sh("WebGLRenderer: Context Restored."),B=!1;let w=kt.autoReset,H=be.enabled,j=be.autoUpdate,Y=be.needsUpdate,J=be.type;nt(),kt.autoReset=w,be.enabled=H,be.autoUpdate=j,be.needsUpdate=Y,be.type=J}function Le(w){et("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _t(w){let H=w.target;H.removeEventListener("dispose",_t),It(H)}function It(w){Kn(w),qe.remove(w)}function Kn(w){let H=qe.get(w).programs;H!==void 0&&(H.forEach(function(j){re.releaseProgram(j)}),w.isShaderMaterial&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,j,Y,J,Te){H===null&&(H=Ln);let ke=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ae=_c(w,H,j,Y,J);Ce.setMaterial(Y,ke);let Ue=j.index,T=1;if(Y.wireframe===!0){if(Ue=q.getWireframeAttribute(j),Ue===void 0)return;T=2}let L=j.drawRange,z=j.attributes.position,G=L.start*T,ee=(L.start+L.count)*T;Te!==null&&(G=Math.max(G,Te.start*T),ee=Math.min(ee,(Te.start+Te.count)*T)),Ue!==null?(G=Math.max(G,0),ee=Math.min(ee,Ue.count)):z!=null&&(G=Math.max(G,0),ee=Math.min(ee,z.count));let ae=ee-G;if(ae<0||ae===1/0)return;xe.setup(J,Y,Ae,j,Ue);let he,De=te;if(Ue!==null&&(he=b.get(Ue),De=we,De.setIndex(he)),J.isMesh)Y.wireframe===!0?(Ce.setLineWidth(Y.wireframeLinewidth*bn()),De.setMode(X.LINES)):De.setMode(X.TRIANGLES);else if(J.isLine){let He=Y.linewidth;He===void 0&&(He=1),Ce.setLineWidth(He*bn()),J.isLineSegments?De.setMode(X.LINES):J.isLineLoop?De.setMode(X.LINE_LOOP):De.setMode(X.LINE_STRIP)}else J.isPoints?De.setMode(X.POINTS):J.isSprite&&De.setMode(X.TRIANGLES);if(J.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))De.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let He=J._multiDrawStarts,de=J._multiDrawCounts,ot=J._multiDrawCount,Ke=Ue?b.get(Ue).bytesPerElement:1,Je=qe.get(Y).currentProgram.getUniforms();for(let Ee=0;Ee<ot;Ee++)Je.setValue(X,"_gl_DrawID",Ee),De.render(He[Ee]/Ke,de[Ee])}else if(J.isInstancedMesh)De.renderInstances(G,ae,J.count);else if(j.isInstancedBufferGeometry){let He=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,de=Math.min(j.instanceCount,He);De.renderInstances(G,ae,de)}else De.render(G,ae)};function Qa(w,H,j,Y){h!==null&&w.isNodeMaterial&&h.setObject(Y,w),Ft===!0&&ie.setState(w,j,!1),w.transparent===!0&&w.side===Et&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,hs(w,H,Y),w.side=ss,w.needsUpdate=!0,hs(w,H,Y),w.side=Et):hs(w,H,Y)}this.compile=function(w,H,j=null){j===null&&(j=w),h!==null&&h.renderStart(w,H,j),R=ne.get(j),R.init(H),S.push(R),j.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),w!==j&&w.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),R.setupLights(),h!==null&&h.updateLights(R.state.lightsArray),Jt=this.localClippingEnabled,Ft=ie.init(this.clippingPlanes,Jt),Ft===!0&&ie.setGlobalState(this.clippingPlanes,H),h!==null&&be.render(R.state.shadowsArray,j,H);let Y=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Te=J.material;if(Te)if(Array.isArray(Te))for(let ke=0;ke<Te.length;ke++){let Ae=Te[ke];Qa(Ae,j,H,J),Y.add(Ae)}else Qa(Te,j,H,J),Y.add(Te)}),R=S.pop(),h!==null&&h.renderEnd(),Y},this.compileAsync=function(w,H,j=null){let Y=this.compile(w,H,j);return new Promise(J=>{function Te(){if(Y.forEach(function(ke){let Ue=qe.get(ke).currentProgram;(Ue===void 0||Ue.isReady())&&Y.delete(ke)}),Y.size===0){J(w);return}setTimeout(Te,10)}bt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ir=null;function xc(w){Ir&&Ir(w)}function Lr(){ci.stop()}function Dr(){ci.start()}let ci=new cf;ci.setAnimationLoop(xc),typeof self!="undefined"&&ci.setContext(self),this.setAnimationLoop=function(w){Ir=w,pe.setAnimationLoop(w),w===null?ci.stop():ci.start()},pe.addEventListener("sessionstart",Lr),pe.addEventListener("sessionend",Dr),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;h!==null&&h.renderStart(w,H);let j=pe.enabled===!0&&pe.isPresenting===!0,Y=F!==null&&(Q===null||j)&&F.begin(U,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(H),H=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(U,w,H,Q),R=ne.get(w,S.length),R.init(H),R.state.textureUnits=Ye.getTextureUnits(),S.push(R),St.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?zt.setFromArrayCamera(H):at.setFromProjectionMatrix(St,qn,H.reversedDepth),Jt=this.localClippingEnabled,Ft=ie.init(this.clippingPlanes,Jt),P=Re.get(w,_.length),P.init(),_.push(P),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let ke=U.xr.getDepthSensingMesh();ke!==null&&Ds(ke,H,-1/0,U.sortObjects)}Ds(w,H,0,U.sortObjects),P.finish(),h!==null&&h.updateLights(R.state.lightsArray),U.sortObjects===!0&&P.sort(Qe,pt),Dn=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Dn&&O.addToRenderList(P,w),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&ie.beginShadows();let J=R.state.shadowsArray;if(be.render(J,w,H),Ft===!0&&ie.endShadows(),(Y&&F.hasRenderPass())===!1){let ke=P.opaque,Ae=P.transmissive;if(R.setupLights(),H.isArrayCamera){let Ue=H.cameras;if(Ae.length>0)for(let T=0,L=Ue.length;T<L;T++){let z=Ue[T];eo(ke,Ae,w,z)}Dn&&O.render(w);for(let T=0,L=Ue.length;T<L;T++){let z=Ue[T];ja(P,w,z,z.viewport)}}else Ae.length>0&&eo(ke,Ae,w,H),Dn&&O.render(w),ja(P,w,H)}Q!==null&&N===0&&(Ye.updateMultisampleRenderTarget(Q),Ye.updateRenderTargetMipmap(Q)),Y&&F.end(U),w.isScene===!0&&w.onAfterRender(U,w,H),xe.resetDefaultState(),W=-1,Z=null,S.pop(),S.length>0?(R=S[S.length-1],Ye.setTextureUnits(R.state.textureUnits),Ft===!0&&ie.setGlobalState(U.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,h!==null&&h.renderEnd()};function Ds(w,H,j,Y){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)R.pushLight(w),w.castShadow&&R.pushShadow(w);else if(w.isSprite){let ke=H.isArrayCamera?zt:at;if(!w.frustumCulled||w.intersectsFrustum(ke)){Y&&qt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);let Ae=fe.update(w),Ue=w.material;Ue.visible&&P.push(w,Ae,Ue,j,qt.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){let ke=H.isArrayCamera?zt:at;if(!w.frustumCulled||w.intersectsFrustum(ke)){let Ae=fe.update(w),Ue=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qt.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),qt.copy(Ae.boundingSphere.center)),qt.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(Ue)){let T=Ae.groups;for(let L=0,z=T.length;L<z;L++){let G=T[L],ee=Ue[G.materialIndex];ee&&ee.visible&&P.push(w,Ae,ee,j,qt.z,G,H)}}else Ue.visible&&P.push(w,Ae,Ue,j,qt.z,null,H)}}}let Te=w.children;for(let ke=0,Ae=Te.length;ke<Ae;ke++)Ds(Te[ke],H,j,Y)}function ja(w,H,j,Y){let{opaque:J,transmissive:Te,transparent:ke}=w;R.setupLightsView(j),Ft===!0&&ie.setGlobalState(U.clippingPlanes,j),Y&&Ce.viewport(K.copy(Y)),J.length>0&&Ns(J,H,j),Te.length>0&&Ns(Te,H,j),ke.length>0&&Ns(ke,H,j),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function eo(w,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Y.id]===void 0){let G=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Y.id]=new Kt(1,1,{generateMipmaps:!0,type:G?xn:Un,minFilter:ii,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Te=R.state.transmissionRenderTarget[Y.id],ke=Y.viewport||K;Te.setSize(ke.z*U.transmissionResolutionScale,ke.w*U.transmissionResolutionScale);let Ae=U.getRenderTarget(),Ue=U.getActiveCubeFace(),T=U.getActiveMipmapLevel();U.setRenderTarget(Te),U.getClearColor($),ue=U.getClearAlpha(),ue<1&&U.setClearColor(16777215,.5),U.clear(),Dn&&O.render(j);let L=U.toneMapping;U.toneMapping=xi;let z=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),R.setupLightsView(Y),Ft===!0&&ie.setGlobalState(U.clippingPlanes,Y),Ns(w,j,Y),Ye.updateMultisampleRenderTarget(Te),Ye.updateRenderTargetMipmap(Te),bt.has("WEBGL_multisampled_render_to_texture")===!1){let G=!1;for(let ee=0,ae=H.length;ee<ae;ee++){let he=H[ee],{object:De,geometry:He,material:de,group:ot}=he;if(de.side===Et&&De.layers.test(Y.layers)){let Ke=de.side;de.side=gn,de.needsUpdate=!0,oe(De,j,Y,He,de,ot),de.side=Ke,de.needsUpdate=!0,G=!0}}G===!0&&(Ye.updateMultisampleRenderTarget(Te),Ye.updateRenderTargetMipmap(Te))}U.setRenderTarget(Ae,Ue,T),U.setClearColor($,ue),z!==void 0&&(Y.viewport=z),U.toneMapping=L}function Ns(w,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Te=w.length;J<Te;J++){let ke=w[J],{object:Ae,geometry:Ue,group:T}=ke,L=ke.material;L.allowOverride===!0&&Y!==null&&(L=Y),Ae.layers.test(j.layers)&&oe(Ae,H,j,Ue,L,T)}}function oe(w,H,j,Y,J,Te){h!==null&&J.isNodeMaterial&&h.setObject(w,J),w.onBeforeRender(U,H,j,Y,J,Te),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(U,H,j,Y,w,Te),J.transparent===!0&&J.side===Et&&J.forceSinglePass===!1?(J.side=gn,J.needsUpdate=!0,U.renderBufferDirect(j,H,Y,J,w,Te),J.side=ss,J.needsUpdate=!0,U.renderBufferDirect(j,H,Y,J,w,Te),J.side=Et):U.renderBufferDirect(j,H,Y,J,w,Te),w.onAfterRender(U,H,j,Y,J,Te)}function Nr(w){let H=0;for(let j of w)j.texture!==null&&H++;return H}function hs(w,H,j){H.isScene!==!0&&(H=Ln);let Y=qe.get(w),J=R.state.lights,Te=R.state.shadowsArray,ke=J.state.version,Ae=re.getParameters(w,J.state,Te,H,j,R.state.lightProbeGridArray),Ue=re.getProgramCacheKey(Ae),T=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let L=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=D.get(w.envMap||Y.environment,L),Y.envMapRotation=Y.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,T===void 0&&(w.addEventListener("dispose",_t),T=new Map,Y.programs=T,Y.programVariants=new Map);let z=T.get(Ue);if(z!==void 0){if(Y.currentProgram===z&&Y.lightsStateVersion===ke)return Ur(w,Ae),z}else Ae.uniforms=re.getUniforms(w),h!==null&&w.isNodeMaterial&&h.build(w,j,Ae),w.onBeforeCompile(Ae,U),z=re.acquireProgram(Ae,Ue),T.set(Ue,z),Y.uniforms=Ae.uniforms;let G=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(G.clippingPlanes=ie.uniform),Ur(w,Ae),Y.needsLights=vc(w),Y.lightsStateVersion=ke,Y.needsLights&&(G.ambientLightColor.value=J.state.ambient,G.lightProbe.value=J.state.probe,G.sunLights.value=J.state.sun,G.sunLightShadows.value=J.state.sunShadow,G.directionalLights.value=J.state.directional,G.directionalLightShadows.value=J.state.directionalShadow,G.spotLights.value=J.state.spot,G.spotLightShadows.value=J.state.spotShadow,G.rectAreaLights.value=J.state.rectArea,G.ltc_1.value=J.state.rectAreaLTC1,G.ltc_2.value=J.state.rectAreaLTC2,G.pointLights.value=J.state.point,G.pointLightShadows.value=J.state.pointShadow,G.hemisphereLights.value=J.state.hemi,G.sunShadowMatrix.value=J.state.sunShadowMatrix,G.sunShadowCascade.value=J.state.sunShadowCascade,G.directionalShadowMatrix.value=J.state.directionalShadowMatrix,G.spotLightMatrix.value=J.state.spotLightMatrix,G.spotLightMap.value=J.state.spotLightMap,G.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Nr(R.state.lightProbeGridArray),Y.currentProgram=z,Y.uniformsList=null,z}function to(w,H,j,Y,J){let Te=qe.get(w),ke=Te.currentProgram.id+","+Y+","+J,Ae=Te.programVariants.get(ke);return Ae===void 0?(Ae=hs(w,H,j),Te.programVariants.set(ke,Ae)):(Te.currentProgram=Ae,Te.uniformsList=null,Te.outputColorSpace=Y,Te.toneMapping=J),Ae}function hi(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=mr.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Ur(w,H){let j=qe.get(w);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function _c(w,H,j,Y,J){H.isScene!==!0&&(H=Ln),Ye.resetTextureUnits();let Te=H.fog,ke=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Ae=Q===null?U.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ut.workingColorSpace,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,T=D.get(Y.envMap||ke,Ue),L=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,z=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),G=!!j.morphAttributes.position,ee=!!j.morphAttributes.normal,ae=!!j.morphAttributes.color,he=xi;Y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(he=U.toneMapping);let De=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,He=De!==void 0?De.length:0,de=qe.get(Y),ot=R.state.lights;if(Ft===!0&&(Jt===!0||w!==Z)){let ft=w===Z&&Y.id===W;ie.setState(Y,w,ft)}let Ke=!1,Je=!1;Y.version===de.__version?de.needsLights&&de.lightsStateVersion!==ot.state.version||J.isBatchedMesh&&de.batching===!1||!J.isBatchedMesh&&de.batching===!0||J.isBatchedMesh&&de.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&de.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&de.instancing===!1||!J.isInstancedMesh&&de.instancing===!0||J.isSkinnedMesh&&de.skinning===!1||!J.isSkinnedMesh&&de.skinning===!0||J.isInstancedMesh&&de.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&de.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&de.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&de.instancingMorph===!1&&J.morphTexture!==null||de.envMap!==T||Y.fog===!0&&de.fog!==Te||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==ie.numPlanes||de.numIntersection!==ie.numIntersection)||de.vertexAlphas!==L||de.vertexTangents!==z||de.morphTargets!==G||de.morphNormals!==ee||de.morphColors!==ae||de.morphTargetsCount!==He||de.numLightProbeGrids!==Nr(R.state.lightProbeGridArray)?Ke=!0:(de.outputColorSpace!==Ae||de.toneMapping!==he)&&(Je=!0):(Ke=!0,de.__version=Y.version);let Ee=de.currentProgram;(Ke===!0||Je===!0)&&(Ee=Je===!0?to(Y,H,J,Ae,he):hs(Y,H,J),h&&Y.isNodeMaterial&&h.onUpdateProgram(Y,Ee,de));let ht=!1,un=!1,wn=!1,le=Ee.getUniforms(),We=de.uniforms;if(Ce.useProgram(Ee.program)&&(ht=!0,un=!0,wn=!0),Y.id!==W&&(W=Y.id,un=!0),ht||Z!==w){Ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),le.setValue(X,"projectionMatrix",w.projectionMatrix),le.setValue(X,"viewMatrix",w.matrixWorldInverse);let Ht=le.map.cameraPosition;Ht!==void 0&&Ht.setValue(X,On.setFromMatrixPosition(w.matrixWorld)),wt.logarithmicDepthBuffer&&le.setValue(X,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&le.setValue(X,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,un=!0,wn=!0)}if(de.needsLights&&(ot.state.sunShadowMap.length>0&&le.setValue(X,"sunShadowMap",ot.state.sunShadowMap,Ye),ot.state.directionalShadowMap.length>0&&le.setValue(X,"directionalShadowMap",ot.state.directionalShadowMap,Ye),ot.state.spotShadowMap.length>0&&le.setValue(X,"spotShadowMap",ot.state.spotShadowMap,Ye),ot.state.pointShadowMap.length>0&&le.setValue(X,"pointShadowMap",ot.state.pointShadowMap,Ye)),J.isSkinnedMesh){le.setOptional(X,J,"bindMatrix"),le.setOptional(X,J,"bindMatrixInverse");let ft=J.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),le.setValue(X,"boneTexture",ft.boneTexture,Ye))}J.isBatchedMesh&&(le.setOptional(X,J,"batchingTexture"),le.setValue(X,"batchingTexture",J._matricesTexture,Ye),le.setOptional(X,J,"batchingIdTexture"),le.setValue(X,"batchingIdTexture",J._indirectTexture,Ye),le.setOptional(X,J,"batchingColorTexture"),J._colorsTexture!==null&&le.setValue(X,"batchingColorTexture",J._colorsTexture,Ye));let Lt=j.morphAttributes;if((Lt.position!==void 0||Lt.normal!==void 0||Lt.color!==void 0)&&se.update(J,j,Ee),(un||de.receiveShadow!==J.receiveShadow)&&(de.receiveShadow=J.receiveShadow,le.setValue(X,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(We.envMapIntensity.value=H.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=cy()),un){if(le.setValue(X,"toneMappingExposure",U.toneMappingExposure),de.needsLights&&yc(We,wn),Te&&Y.fog===!0&&Se.refreshFogUniforms(We,Te),Se.refreshMaterialUniforms(We,Y,Me,Be,R.state.transmissionRenderTarget[w.id]),de.needsLights&&de.numLightProbeGrids>0){let ft=M,Ht=0;for(let Qn of R.state.lightProbeGridArray)Qn.texture!==null&&(ft.textures[Ht]=Qn.texture,ft.min[Ht]=Qn.boundingBox.min,ft.max[Ht]=Qn.boundingBox.max,ft.resolution[Ht]=Qn.resolution,Ht++);for(let Qn in ft)ft[Qn].length=Ht;We.probesSH.value=ft.textures,We.probesMin.value=ft.min,We.probesMax.value=ft.max,We.probesResolution.value=ft.resolution}mr.upload(X,hi(de),We,Ye)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(mr.upload(X,hi(de),We,Ye),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&le.setValue(X,"center",J.center),le.setValue(X,"modelViewMatrix",J.modelViewMatrix),le.setValue(X,"normalMatrix",J.normalMatrix),le.setValue(X,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let ft=Y.uniformsGroups;for(let Ht=0,Qn=ft.length;Ht<Qn;Ht++){let no=ft[Ht];Xe.update(no,Ee),Xe.bind(no,Ee)}}return Ee}function yc(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function vc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,H,j){let Y=qe.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),qe.get(w.texture).__webglTexture=H,qe.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let j=qe.get(w);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,j=0){Q=w,k=H,N=j;let Y=null,J=!1,Te=!1;if(w){let Ae=qe.get(w);if(Ae.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(X.FRAMEBUFFER,Ae.__webglFramebuffer),K.copy(w.viewport),ce.copy(w.scissor),ye=w.scissorTest,Ce.viewport(K),Ce.scissor(ce),Ce.setScissorTest(ye),W=-1;return}else if(Ae.__webglFramebuffer===void 0)Ye.setupRenderTarget(w);else if(Ae.__hasExternalTextures)Ye.rebindTextures(w,qe.get(w.texture).__webglTexture,qe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let L=w.depthTexture;if(Ae.__boundDepthTexture!==L){if(L!==null&&qe.has(L)&&(w.width!==L.image.width||w.height!==L.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Te=!0);let T=qe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(T[H])?Y=T[H][j]:Y=T[H],J=!0):w.samples>0&&Ye.useMultisampledRTT(w)===!1?Y=qe.get(w).__webglMultisampledFramebuffer:Array.isArray(T)?Y=T[j]:Y=T,K.copy(w.viewport),ce.copy(w.scissor),ye=w.scissorTest}else K.copy($e).multiplyScalar(Me).floor(),ce.copy(mt).multiplyScalar(Me).floor(),ye=gt;if(j!==0&&(Y=A),Ce.bindFramebuffer(X.FRAMEBUFFER,Y)&&Ce.drawBuffers(w,Y),Ce.viewport(K),Ce.scissor(ce),Ce.setScissorTest(ye),J){let Ae=qe.get(w.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,j)}else if(Te){let Ae=H;for(let Ue=0;Ue<w.textures.length;Ue++){let T=qe.get(w.textures[Ue]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ue,T.__webglTexture,j,Ae)}}else if(w!==null&&j!==0){let Ae=qe.get(w.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ae.__webglTexture,j)}W=-1};function Gi(w){let H=qe.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=wt.textureFormatReadable(w.format),H.__typeReadable=wt.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,j,Y,J,Te,ke,Ae=0){if(!(w&&w.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Ce.bindFramebuffer(X.FRAMEBUFFER,Ue);try{let T=w.textures[Ae],L=T.format,z=T.type;w.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ae);let G=Gi(T);if(G.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(G.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Y&&j>=0&&j<=w.height-J&&X.readPixels(H,j,Y,J,ge.convert(L),ge.convert(z),Te)}finally{let T=Q!==null?qe.get(Q).__webglFramebuffer:null;Ce.bindFramebuffer(X.FRAMEBUFFER,T)}}},this.readRenderTargetPixelsAsync=async function(w,H,j,Y,J,Te,ke,Ae=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(H>=0&&H<=w.width-Y&&j>=0&&j<=w.height-J){Ce.bindFramebuffer(X.FRAMEBUFFER,Ue);let T=w.textures[Ae],L=T.format,z=T.type;w.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ae);let G=Gi(T);if(G.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(G.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ee),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),X.readPixels(H,j,Y,J,ge.convert(L),ge.convert(z),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let ae=Q!==null?qe.get(Q).__webglFramebuffer:null;Ce.bindFramebuffer(X.FRAMEBUFFER,ae);let he=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Id(X,he,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ee),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ee),X.deleteSync(he),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,j=0){let Y=Math.pow(2,-j),J=Math.floor(w.image.width*Y),Te=Math.floor(w.image.height*Y),ke=H!==null?H.x:0,Ae=H!==null?H.y:0;Ye.setTexture2D(w,0),X.copyTexSubImage2D(X.TEXTURE_2D,j,0,0,ke,Ae,J,Te),Ce.unbindTexture()},this.copyTextureToTexture=function(w,H,j=null,Y=null,J=0,Te=0){let ke,Ae,Ue,T,L,z,G,ee,ae,he=w.isCompressedTexture?w.mipmaps[Te]:w.image;if(j!==null)ke=j.max.x-j.min.x,Ae=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,T=j.min.x,L=j.min.y,z=j.isBox3?j.min.z:0;else{let le=Math.pow(2,-J);ke=Math.floor(he.width*le),Ae=Math.floor(he.height*le),w.isDataArrayTexture?Ue=he.depth:w.isData3DTexture?Ue=Math.floor(he.depth*le):Ue=1,T=0,L=0,z=0}Y!==null?(G=Y.x,ee=Y.y,ae=Y.z):(G=0,ee=0,ae=0);let De=ge.convert(H.format),He=ge.convert(H.type),de;H.isData3DTexture?(Ye.setTexture3D(H,0),de=X.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ye.setTexture2DArray(H,0),de=X.TEXTURE_2D_ARRAY):(Ye.setTexture2D(H,0),de=X.TEXTURE_2D),Ce.activeTexture(X.TEXTURE0),Ce.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,H.flipY),Ce.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ce.pixelStorei(X.UNPACK_ALIGNMENT,H.unpackAlignment);let ot=Ce.getParameter(X.UNPACK_ROW_LENGTH),Ke=Ce.getParameter(X.UNPACK_IMAGE_HEIGHT),Je=Ce.getParameter(X.UNPACK_SKIP_PIXELS),Ee=Ce.getParameter(X.UNPACK_SKIP_ROWS),ht=Ce.getParameter(X.UNPACK_SKIP_IMAGES);Ce.pixelStorei(X.UNPACK_ROW_LENGTH,he.width),Ce.pixelStorei(X.UNPACK_IMAGE_HEIGHT,he.height),Ce.pixelStorei(X.UNPACK_SKIP_PIXELS,T),Ce.pixelStorei(X.UNPACK_SKIP_ROWS,L),Ce.pixelStorei(X.UNPACK_SKIP_IMAGES,z);let un=w.isDataArrayTexture||w.isData3DTexture,wn=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let le=qe.get(w),We=qe.get(H),Lt=qe.get(le.__renderTarget),ft=qe.get(We.__renderTarget);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,Lt.__webglFramebuffer),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Ht=0;Ht<Ue;Ht++)un&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(w).__webglTexture,J,z+Ht),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(H).__webglTexture,Te,ae+Ht)),X.blitFramebuffer(T,L,T+ke,L+Ae,G,ee,G+ke,ee+Ae,X.DEPTH_BUFFER_BIT,X.NEAREST);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||qe.has(w)){let le=qe.get(w),We=qe.get(H);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,C),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,I);for(let Lt=0;Lt<Ue;Lt++)un?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,le.__webglTexture,J,z+Lt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,le.__webglTexture,J),wn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,We.__webglTexture,Te,ae+Lt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,We.__webglTexture,Te),J!==0?X.blitFramebuffer(T,L,T+ke,L+Ae,G,ee,G+ke,ee+Ae,X.COLOR_BUFFER_BIT,X.NEAREST):wn?X.copyTexSubImage3D(de,Te,G,ee,ae+Lt,T,L,ke,Ae):X.copyTexSubImage2D(de,Te,G,ee,T,L,ke,Ae);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else wn?w.isDataTexture||w.isData3DTexture?X.texSubImage3D(de,Te,G,ee,ae,ke,Ae,Ue,De,He,he.data):H.isCompressedArrayTexture?X.compressedTexSubImage3D(de,Te,G,ee,ae,ke,Ae,Ue,De,he.data):X.texSubImage3D(de,Te,G,ee,ae,ke,Ae,Ue,De,He,he):w.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Te,G,ee,ke,Ae,De,He,he.data):w.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Te,G,ee,he.width,he.height,De,he.data):X.texSubImage2D(X.TEXTURE_2D,Te,G,ee,ke,Ae,De,He,he);Ce.pixelStorei(X.UNPACK_ROW_LENGTH,ot),Ce.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ke),Ce.pixelStorei(X.UNPACK_SKIP_PIXELS,Je),Ce.pixelStorei(X.UNPACK_SKIP_ROWS,Ee),Ce.pixelStorei(X.UNPACK_SKIP_IMAGES,ht),Te===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&X.generateMipmap(de),Ce.unbindTexture()},this.initRenderTarget=function(w){qe.get(w).__webglFramebuffer===void 0&&Ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ye.setTextureCube(w,0):w.isData3DTexture?Ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ye.setTexture2DArray(w,0):Ye.setTexture2D(w,0),Ce.unbindTexture()},this.resetState=function(){k=0,N=0,Q=null,Ce.reset(),xe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var _r={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},hy=new _s(-1,1,1,-1,0,1),Wh=class extends Tt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},uy=new Wh,as=class{constructor(e){this._mesh=new ze(uy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yr=class extends Vn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ki.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new as(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var za=class extends Vn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nc=class extends Vn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ic=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yr(_r),this.copyPass.material.blending=Oi,this.timer=new va}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}za!==void 0&&(a instanceof za?n=!0:a instanceof nc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sc=class extends Vn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var vf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var vr=class i extends Vn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(r,a,{type:xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Kt(r,a,{type:xn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Kt(r,a,{type:xn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=vf;this.highPassUniforms=ki.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ki.clone(_r.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader,premultipliedAlpha:!0,blending:Vt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new rt,this._fsQuad=new as(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new on({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};vr.BlurDirectionX=new Pe(1,0);vr.BlurDirectionY=new Pe(0,1);var ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var rc=class extends Vn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ki.clone(ka.uniforms),this.material=new ar({name:ka.name,uniforms:this.uniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader}),this._fsQuad=new as(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ta&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mf={jelly:["\u30DF\u30BA\u30AF\u30E9\u30B2","\u5098\u306E\u56DB\u3064\u8449\u3082\u3088\u3046\u306F\u80C3\u3002\u3075\u308F\u308A\u3068\u6C88\u307F\u3001\u3075\u308F\u308A\u3068\u6607\u308B\u3002"],sardine:["\u30DE\u30A4\u30EF\u30B7\u306E\u7FA4\u308C","\u4F55\u5343\u5339\u304C\u3072\u3068\u3064\u306E\u751F\u304D\u7269\u306E\u3088\u3046\u306B\u6E26\u3092\u5DFB\u304F\u3002"],manta:["\u30AA\u30CB\u30A4\u30C8\u30DE\u30AD\u30A8\u30A4","\u3064\u3070\u3055\u306E\u7AEF\u304B\u3089\u7AEF\u307E\u3067\u4E94\u30E1\u30FC\u30C8\u30EB\u3002\u97F3\u3082\u306A\u304F\u98DB\u3076\u3002"],turtle:["\u30A2\u30AA\u30A6\u30DF\u30AC\u30E1","\u6D77\u8349\u304C\u597D\u7269\u3002\u606F\u3064\u304E\u306B\u3001\u3086\u3063\u304F\u308A\u4E0A\u304C\u3063\u3066\u3044\u304F\u3002"],firefly:["\u30DB\u30BF\u30EB\u30A4\u30AB","\u8155\u306E\u5148\u306E\u5149\u3092\u3001\u9752\u304F\u307E\u305F\u305F\u304B\u305B\u308B\u3002"],barreleye:["\u30C7\u30E1\u30CB\u30AE\u30B9","\u982D\u304C\u900F\u660E\u306A\u30C9\u30FC\u30E0\u3002\u7DD1\u306E\u76EE\u3067\u771F\u4E0A\u3092\u306B\u3089\u3080\u3002"],siph:["\u30AF\u30C0\u30AF\u30E9\u30B2","\u305F\u304F\u3055\u3093\u306E\u500B\u4F53\u304C\u3064\u306A\u304C\u3063\u305F\u3001\u5149\u306E\u304F\u3055\u308A\u3002"],frill:["\u30E9\u30D6\u30AB","\u53E4\u3044\u59FF\u306E\u307E\u307E\u306E\u30B5\u30E1\u3002\u3048\u3089\u306E\u3075\u3061\u304C\u30D5\u30EA\u30EB\u306E\u3088\u3046\u3002"],colossal:["\u6DF1\u6DF5\u306E\u4E3B","\u80F4\u3060\u3051\u3067\u4E8C\u5341\u30E1\u30FC\u30C8\u30EB\u3002\u7720\u308A\u306F\u6D45\u3044\u3002"],dumbo:["\u30E1\u30F3\u30C0\u30B3","\u8033\u306E\u3088\u3046\u306A\u3072\u308C\u3092\u3001\u3071\u305F\u3071\u305F\u52D5\u304B\u3057\u3066\u6CF3\u3050\u3002"],seapig:["\u30BB\u30F3\u30B8\u30E5\u30CA\u30DE\u30B3","\u6D77\u5E95\u3092\u6B69\u304F\u30CA\u30DE\u30B3\u3002\u7FA4\u308C\u3067\u3048\u3055\u3092\u63A2\u3059\u3002"],gulper:["\u30D5\u30AF\u30ED\u30A6\u30CA\u30AE","\u53E3\u304C\u4F53\u3088\u308A\u5927\u304D\u3044\u3002\u3057\u3063\u307D\u306E\u5148\u304C\u5149\u308B\u3002"],angler:["\u30C1\u30E7\u30A6\u30C1\u30F3\u30A2\u30F3\u30B3\u30A6","\u982D\u306E\u63D0\u706F\u3067\u3001\u3048\u3082\u306E\u3092\u304A\u3073\u304D\u5BC4\u305B\u308B\u3002"],tube:["\u30C1\u30E5\u30FC\u30D6\u30EF\u30FC\u30E0","\u53E3\u3082\u80C3\u3082\u306A\u3044\u3002\u4F53\u306E\u4E2D\u306E\u7D30\u83CC\u304C\u98DF\u3079\u7269\u3092\u3064\u304F\u308B\u3002"],squat:["\u30B4\u30A8\u30E2\u30F3\u30B3\u30B7\u30AA\u30EA\u30A8\u30D3","\u71B1\u6C34\u306E\u305D\u3070\u3067\u3001\u6BDB\u306B\u7D30\u83CC\u3092\u80B2\u3066\u3066\u98DF\u3079\u308B\u3002"],scaly:["\u30B9\u30B1\u30FC\u30EA\u30FC\u30D5\u30C3\u30C8","\u9244\u306E\u3046\u308D\u3053\u3092\u307E\u3068\u3063\u305F\u5DFB\u304D\u8C9D\u3002"],sleeper:["\u30AA\u30F3\u30C7\u30F3\u30B6\u30E1","\u51B7\u305F\u3044\u6DF1\u6D77\u3092\u3001\u3068\u3066\u3082\u3086\u3063\u304F\u308A\u6CF3\u3050\u5927\u304D\u306A\u30B5\u30E1\u3002"],isopod:["\u30C0\u30A4\u30AA\u30A6\u30B0\u30BD\u30AF\u30E0\u30B7","\u6D77\u5E95\u306E\u305D\u3046\u3058\u5C4B\u3002\u4F55\u5E74\u3082\u98DF\u3079\u305A\u306B\u3044\u3089\u308C\u308B\u3002"],snailfish:["\u30B7\u30F3\u30AB\u30A4\u30AF\u30B5\u30A6\u30AA","\u516B\u5343\u30E1\u30FC\u30C8\u30EB\u3088\u308A\u6DF1\u304F\u306B\u3082\u3059\u3080\u3001\u900F\u3051\u305F\u9B5A\u3002"],dragon:["\u304B\u3089\u304F\u308A\u6D77\u9F8D","\u5B9D\u8239\u3092\u5B88\u308B\u3001\u771F\u936E\u3068\u6B6F\u8ECA\u306E\u9F8D\u3002\u3060\u308C\u304C\u4F5C\u3063\u305F\u306E\u304B\u3002"]},Sf={jelly:["Moon jelly","The four-leaf pattern is its stomach. It sinks, then rises."],sardine:["Sardine school","Thousands of fish turning like one animal."],manta:["Giant manta","Five metres wingtip to wingtip, flying without a sound."],turtle:["Green sea turtle","Loves seagrass. Rises slowly for a breath."],firefly:["Firefly squid","Blinks blue lights at the tips of its arms."],barreleye:["Barreleye","A clear dome for a head. Green eyes stare straight up."],siph:["Siphonophore","Many animals joined into one chain of light."],frill:["Frilled shark","An old, old kind of shark with frilly gills."],colossal:["The Lord of the Deep","Twenty metres of body alone. A light sleeper."],dumbo:["Dumbo octopus","Swims by flapping fins that look like ears."],seapig:["Sea pig","A sea cucumber that walks the floor in herds."],gulper:["Gulper eel","Its mouth is bigger than its body. The tail tip glows."],angler:["Anglerfish","Dangles a lantern to bring dinner close."],tube:["Giant tube worm","No mouth, no stomach. Bacteria inside make its food."],squat:["Yeti crab","Farms bacteria on its hairy arms by the vents."],scaly:["Scaly-foot snail","A snail wearing armour made of iron."],sleeper:["Sleeper shark","A big shark that swims very slowly in the cold."],isopod:["Giant isopod","Cleaner of the sea floor. Can go years without food."],snailfish:["Hadal snailfish","A see-through fish that lives below 8,000 metres."],dragon:["Clockwork Sea Dragon","Brass and gears, guarding the treasure ship. Who built it?"]},bf={ja:{title:"\u6DF1\u6DF5\u8CC7\u6E90",subtitle:`\u5C0F\u3055\u306A\u6F5C\u6C34\u8247\u3067\u3001\u65E5\u672C\u6D77\u6E9D\u306E\u5E95\u306B\u7720\u308B\u5B9D\u8239\u3078\u3002
\u7F8E\u3057\u3044\u3082\u306E\u3082\u3001\u5DE8\u304D\u306A\u3082\u306E\u3082\u3001\u8D77\u3053\u3055\u306A\u3044\u3088\u3046\u306B\u3002`,playtime:"\u7D0410\u5206 \u30FB \u6C34\u6DF16,100m\u3078\u6F5C\u308B\u3001\u4E00\u4EBA\u79F0\u306E\u6DF1\u6D77\u63A2\u691C\u30A2\u30C8\u30E9\u30AF\u30B7\u30E7\u30F3",controlsPC:"W/S \u524D\u9032\u30FB\u5F8C\u9000 \u30FB A/D \u6A2A \u30FB \u30DE\u30A6\u30B9 \u898B\u56DE\u3059\uFF08\u898B\u305F\u65B9\u3078\u9032\u3080\uFF09 \u30FB E \u8ABF\u3079\u308B \u30FB F \u30E9\u30A4\u30C8 \u30FB Q \u5E2D\u3092\u7ACB\u3064 \u30FB G \u6301\u3061\u7269\u3092\u3057\u307E\u3046 \u30FB H \u30D2\u30F3\u30C8",controlsTouch:"\u5DE6\u4E0B\u30B9\u30C6\u30A3\u30C3\u30AF \u9032\u3080\u30FB\u6B69\u304F \u30FB \u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059 \u30FB \u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D",start:"\u6F5C\u822A\u3059\u308B",lang:"English",hintBtn:"\u30D2\u30F3\u30C8",settings:"\u8A2D\u5B9A",sound:"\u97F3",clickToPlay:"\u30AF\u30EA\u30C3\u30AF\u3067\u518D\u958B",noWebgl:"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F3D\u8868\u793A\uFF08WebGL\uFF09\u304C\u4F7F\u3048\u307E\u305B\u3093\u3002",noWebglFix:"PC\u306EChrome\u306A\u3089\u300C\u8A2D\u5B9A &gt; \u30B7\u30B9\u30C6\u30E0\u300D\u306E\u300C\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u304C\u4F7F\u7528\u53EF\u80FD\u306A\u5834\u5408\u306F\u4F7F\u7528\u3059\u308B\u300D\u3092\u30AA\u30F3\u306B\u3057\u3066\u3001Chrome\u3092\u518D\u8D77\u52D5\u3059\u308B\u3068\u904A\u3079\u308B\u3053\u3068\u304C\u591A\u3044\u3067\u3059\u3002\u307B\u304B\u306E\u30D6\u30E9\u30A6\u30B6\u306B\u3082\u300C\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u300D\u306E\u8A2D\u5B9A\u304C\u3042\u308A\u307E\u3059\u3002",sens:"\u8996\u70B9\u306E\u611F\u5EA6",fov:"\u8996\u91CE\u89D2",quality:"\u753B\u8CEA",qHigh:"\u9AD8",qLow:"\u8EFD\u91CF",shake:"\u63FA\u308C",on:"\u30AA\u30F3",off:"\u30AA\u30D5",close:"\u9589\u3058\u308B",relax:"\u306E\u3093\u3073\u308A\u904A\u89A7\uFF08\u8D77\u3053\u3055\u306A\u3044\u30FB\u58CA\u308C\u306A\u3044\uFF09",btn:{use:"\u8ABF\u3079\u308B",light:"\u30E9\u30A4\u30C8",fire:"\u9B5A\u96F7",stand:"\u5E2D\u3092\u7ACB\u3064",stow:"\u3057\u307E\u3046"},hud:{depth:"m",zukan:"\u56F3\u9451",noise:"\u6C17\u914D",hull:"\u8239\u4F53",battery:"\u96FB\u6C60",coins:"\u5C0F\u5224"},captain:"\u8239\u9577\uFF08\u4F1D\u58F0\u7BA1\uFF09",zone:["","\u5149\u306E\u5C64","\u305F\u305D\u304C\u308C\u5C64","\u7720\u308B\u5DE8\u5927\u751F\u7269\u306E\u8C37","\u71B1\u6C34\u5674\u51FA\u5B54","\u5B9D\u8239","\u6D6E\u4E0A"],zones:["\u6C34\u6DF1 12m","\u6C34\u6DF1 1,000m","\u6C34\u6DF1 3,000m","\u6C34\u6DF1 4,500m","\u6C34\u6DF1 6,100m","\u6D6E\u4E0A"],p:{sit:"\u64CD\u7E26\u5E2D\u306B\u5EA7\u308B",stand:"\u5E2D\u3092\u7ACB\u3064",tube:"\u4F1D\u58F0\u7BA1",light:"\u30E9\u30A4\u30C8\uFF08\u4ECA\uFF1A{s}\uFF09",lightOn:"\u3064\u3051\u3066\u3044\u308B",lightOff:"\u6D88\u3057\u3066\u3044\u308B",pick:"\u8272\u30AC\u30E9\u30B9\u3092\u53D6\u308B\uFF08{c}\uFF09",slotIn:"{c}\u306E\u30AC\u30E9\u30B9\u3092\u306F\u3081\u308B",slotOut:"{c}\u306E\u30AC\u30E9\u30B9\u3092\u5916\u3059",slotEmpty:"\u8272\u30AC\u30E9\u30B9\u306E\u53F0\uFF08\u7A7A\uFF09",blink:"\u70B9\u6EC5\u3092\u5207\u308A\u66FF\u3048\u308B\uFF08\u4ECA\uFF1A{s}\uFF09",book:"\u56F3\u9451\u3092\u8AAD\u3080",log:"\u822A\u6D77\u65E5\u8A8C\u3092\u8AAD\u3080",valve:"{n}\u306E\u53D6\u6C34\u30D0\u30EB\u30D6\uFF08{s}\uFF09",open:"\u958B",shut:"\u9589",restart:"\u518D\u59CB\u52D5\u30EC\u30D0\u30FC",rack:"\u9B5A\u96F7\u3092\u8FBC\u3081\u308B",rackDone:"\u9B5A\u96F7\uFF08\u88C5\u586B\u305A\u307F\uFF09",hatch:"\u9B5A\u96F7\u5BA4\u306E\u6249\uFF08\u9589\u307E\u3063\u3066\u3044\u308B\uFF09",dial:"\u9320\u3092\u56DE\u3059\uFF08{s}\uFF09",chest:"\u5343\u4E21\u7BB1\u3092\u3064\u304B\u3080",look:"\u3058\u3063\u3068\u898B\u308B",chestHome:"\u5343\u4E21\u7BB1"},color:{red:"\u8D64",green:"\u7DD1",blue:"\u9752"},blinkName:["\u70B9\u706F","\u3086\u3063\u304F\u308A","\u306F\u3084\u3044"],valveName:["\u5DE6\u8237","\u53F3\u8237","\u4E0B\u90E8"],sym:["\u9DB4","\u4E80","\u677E","\u6CE2"],place:["\u8233\u5148","\u306A\u304B\u307B\u3069","\u826B"],intro:`\u300C\u805E\u3053\u3048\u308B\u304B\u3001\u307B\u304A\u305A\u304D\u53F7\u3002\u6BCD\u8239\u306E\u8239\u9577\u3060\u3002\u300D
\u300C\u5B9D\u8239\u306F\u3053\u306E\u4E0B\u3001\u516D\u5343\u767E\u30E1\u30FC\u30C8\u30EB\u3002\u307E\u305A\u306F\u64CD\u7E26\u5E2D\u3078\u3002\u300D`,howWalkPC:`W/S/A/D \u3067\u6B69\u304F\u3002\u30DE\u30A6\u30B9\u3067\u898B\u56DE\u3059\u3002
\u524D\u306E\u90E8\u5C4B\u306E\u64CD\u7E26\u5E2D\u3092\u898B\u3066\u3001E \u3067\u5EA7\u308B\u3002`,howWalkTouch:`\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u6B69\u304F\u3002\u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059\u3002
\u524D\u306E\u90E8\u5C4B\u306E\u64CD\u7E26\u5E2D\u306B\u767D\u3044\u8F2A\u304C\u51FA\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D\u3002`,seatedPC:`\u300C\u3088\u3057\u3002W \u3067\u524D\u3078\u3002\u898B\u3066\u3044\u308B\u65B9\u3078\u8247\u306F\u66F2\u304C\u308B\u3002\u300D
\u751F\u304D\u7269\u3092\u3058\u3063\u3068\u898B\u3064\u3081\u308B\u3068\u3001\u56F3\u9451\u306B\u8A18\u9332\u3067\u304D\u308B\u3002Q \u3067\u3044\u3064\u3067\u3082\u5E2D\u3092\u7ACB\u3066\u308B\u3002`,seatedTouch:`\u300C\u3088\u3057\u3002\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3067\u524D\u3078\u3002\u898B\u3066\u3044\u308B\u65B9\u3078\u8247\u306F\u66F2\u304C\u308B\u3002\u300D
\u751F\u304D\u7269\u3092\u3058\u3063\u3068\u898B\u3064\u3081\u308B\u3068\u3001\u56F3\u9451\u306B\u8A18\u9332\u3067\u304D\u308B\u3002\u53F3\u306E\u300C\u5E2D\u3092\u7ACB\u3064\u300D\u3067\u3044\u3064\u3067\u3082\u8247\u5185\u3078\u3002`,z1goal:"\u300C\u5C0F\u5224\u304C\u70B9\u3005\u3068\u843D\u3061\u3068\u308B\u3002\u305F\u3069\u3063\u3066\u884C\u3051\u3070\u3001\u6D77\u6E9D\u306E\u3075\u3061\u306B\u51FA\u308B\u3002\u300D",descent:["","\u300C\u6D77\u6E9D\u306E\u3075\u3061\u3060\u3002\u3053\u3053\u304B\u3089\u4E00\u6C17\u306B\u6C88\u3080\u305E\u3002\u300D","\u300C\u629C\u3051\u305F\u306A\u3002\u6B21\u306F\u4E09\u5343\u30E1\u30FC\u30C8\u30EB\u3002\u300D","\u300C\u2026\u2026\u629C\u3051\u305F\u304B\u3002\u751F\u304D\u305F\u5FC3\u5730\u304C\u305B\u3093\u306A\u3002\u6B21\u306F\u71B1\u6C34\u306E\u8C37\u3060\u3002\u300D","\u300C\u6A5F\u95A2\u3001\u597D\u8ABF\u3002\u6700\u5F8C\u306E\u6F5C\u822A\u3060\u3002\u300D"],z2:"\u300C\u6C34\u6DF1\u5343\u30E1\u30FC\u30C8\u30EB\u3001\u305F\u305D\u304C\u308C\u5C64\u3002\u2026\u2026\u524D\u3092\u3075\u3055\u3044\u3067\u3044\u308B\u306E\u306F\u3001\u30AF\u30C0\u30AF\u30E9\u30B2\u306E\u7FA4\u308C\u3060\u3002\u300D",z2b:"\u300C\u5149\u306E\u5408\u56F3\u3092\u3088\u304F\u898B\u308D\u3002\u3042\u306E\u9023\u4E2D\u306F\u3001\u4EF2\u9593\u306E\u5408\u56F3\u306B\u3057\u304B\u9053\u3092\u3042\u3051\u3093\u3002\u300D",z2filter:"\u300C\u6A19\u672C\u5BA4\u306E\u68DA\u306B\u3001\u8272\u30AC\u30E9\u30B9\u304C\u3042\u308B\u3002\u5149\u306E\u8272\u3092\u5909\u3048\u3089\u308C\u308B\u305E\u3002\u300D",z2blink:"\u300C\u8272\u306F\u5408\u3063\u3068\u308B\u3002\u70B9\u6EC5\u306E\u901F\u3055\u3082\u3001\u5408\u308F\u305B\u308B\u3093\u3060\u3002\u300D",z2color:"\u300C\u901F\u3055\u306F\u5408\u3063\u3068\u308B\u3002\u2026\u2026\u8272\u304C\u9055\u3046\u306A\u3002\u300D",z2wrong:"\u3075\u3063\u3001\u3068\u5149\u306E\u5E55\u304C\u6697\u304F\u306A\u3063\u305F\u3002\u2026\u2026\u5408\u56F3\u304C\u9055\u3046\u3089\u3057\u3044\u3002",z2open:"\u5149\u306E\u5E55\u304C\u3001\u3086\u3063\u304F\u308A\u5DE6\u53F3\u306B\u5206\u304B\u308C\u3066\u3044\u304F\u3002",shadow:"\u2026\u2026\u4ECA\u3001\u7A93\u306E\u5916\u3092\u4F55\u304B\u304C\u6A2A\u5207\u3063\u305F\u3002",z3:"\u300C\u4E09\u5343\u30E1\u30FC\u30C8\u30EB\u3002\u2026\u2026\u9759\u304B\u306B\u3002\u3053\u306E\u8C37\u306B\u306F\u3001\u4E3B\uFF08\u306C\u3057\uFF09\u304C\u7720\u3063\u3068\u308B\u3002\u300D",z3b:"\u300C\u901F\u304F\u52D5\u304F\u304B\u3001\u767D\u3044\u5149\u3092\u5F53\u3066\u308B\u3068\u3001\u6C17\u914D\u3067\u76EE\u3092\u899A\u307E\u3059\u3002\u6C17\u914D\u306E\u76EE\u76DB\u308A\u306B\u6C17\u3092\u3064\u3051\u308D\u3002\u300D",z3red:"\u300C\u56F3\u9451\u3092\u8AAD\u3093\u3060\u304B\uFF1F\u3000\u6DF1\u6D77\u306E\u751F\u304D\u7269\u306E\u591A\u304F\u306F\u3001\u8D64\u3044\u5149\u304C\u898B\u3048\u3093\u3002\u300D",z3arm:"\u982D\u306E\u4E0A\u3092\u3001\u5DE8\u5927\u306A\u8155\u304C\u307E\u305F\u3044\u3067\u3044\u308B\u3002",z3eye:"\u300C\u76EE\u304C\u5408\u3063\u305F\u3002\u2026\u2026\u52D5\u304F\u306A\u3002\u300D",z3eyeShut:"\u2026\u2026\u307E\u3076\u305F\u304C\u3001\u3086\u3063\u304F\u308A\u9589\u3058\u305F\u3002",z3wake:"\u8C37\u3058\u3085\u3046\u306E\u76AE\u819A\u304C\u3001\u4E00\u6589\u306B\u5149\u3063\u305F\uFF01\u3000\u62BC\u3057\u6D41\u3055\u308C\u308B\u2026\u2026",z3back:"\u300C\u2026\u2026\u7720\u308A\u306B\u623B\u3063\u305F\u304B\u3002\u3086\u3063\u304F\u308A\u3001\u3086\u3063\u304F\u308A\u3060\u3002\u300D",z3touch:"\u306C\u308B\u308A\u3002\u8155\u306B\u89E6\u308C\u3066\u3057\u307E\u3063\u305F\uFF01",z4:"\u300C\u56DB\u5343\u4E94\u767E\u30E1\u30FC\u30C8\u30EB\u3001\u71B1\u6C34\u306E\u8C37\u3002\u7159\u7A81\u306E\u6C34\u306F\u56DB\u767E\u5EA6\u3002\u8FD1\u3065\u304F\u306A\u3088\u3002\u300D",z4alarm:"\u30D3\u30FC\u30C3\uFF01\u3000\u6A5F\u95A2\u304C\u71B1\u3092\u3082\u3061\u3059\u304E\u305F\u3002\u8247\u304C\u6B62\u307E\u3063\u305F\u3002",z4b:"\u300C\u71B1\u3044\u6C34\u3092\u5438\u3044\u3053\u3093\u3069\u308B\u3002\u6A5F\u95A2\u5BA4\u3067\u53D6\u6C34\u30D0\u30EB\u30D6\u3092\u5207\u308A\u66FF\u3048\u3066\u3001\u518D\u59CB\u52D5\u30EC\u30D0\u30FC\u3092\u5F15\u3051\u3002\u300D",z4c:"\u300C\u30D0\u30EB\u30D6\u306E\u6A2A\u306E\u6E29\u5EA6\u8A08\u3092\u898B\u308D\u3002\u71B1\u3044\u6C34\u3092\u5438\u3046\u53E3\u306F\u9589\u3081\u3066\u3001\u51B7\u305F\u3044\u53E3\u3060\u3051\u958B\u3051\u308B\u3093\u3060\u3002\u300D",z4wrong:"\u30D7\u30B7\u30E5\u30FC\u30C3\uFF01\u3000\u84B8\u6C17\u304C\u5674\u3044\u305F\u3002\u307E\u3060\u71B1\u3044\u6C34\u3092\u5438\u3063\u3066\u3044\u308B\u3002",z4fixed:"\u30B4\u30A6\u30F3\u2026\u2026\u6A5F\u95A2\u304C\u304B\u304B\u3063\u305F\u3002\u300C\u3088\u3057\u3001\u5E2D\u306B\u623B\u308C\u3002\u300D",z4hot:"\u71B1\u3044\uFF01",z5:"\u300C\u516D\u5343\u767E\u30E1\u30FC\u30C8\u30EB\u3002\u2026\u2026\u3042\u3063\u305F\u305E\u3002\u5343\u77F3\u8239\u3060\u3002\u300D",z5b:"\u300C\u5009\u306B\u306F\u9320\u304C\u304B\u304B\u3063\u3068\u308B\u306F\u305A\u3060\u3002\u6A19\u672C\u5BA4\u306E\u822A\u6D77\u65E5\u8A8C\u3092\u8AAD\u3093\u3067\u307F\u308D\u3002\u300D",log:`\u822A\u6D77\u65E5\u8A8C\u306E\u5207\u308C\u7AEF\uFF1A
\u300C\u5009\u306E\u9320\u306F\u4E09\u3064\u3002\u8233\u5148\u304B\u3089\u826B\u3078\u3001\u8239\u8179\u306E\u91D1\u306E\u5F6B\u308A\u7269\u3068\u540C\u3058\u9806\u306B\u5408\u308F\u305B\u308B\u3053\u3068\u3002\u300D`,logHint:"\u8239\u8179\u306E\u91D1\u306E\u5F6B\u308A\u7269\u306F\u3001\u30E9\u30A4\u30C8\u3092\u5F53\u3066\u308B\u3068\u5149\u308B\u3002\u4E09\u3064\u63A2\u3057\u3066\u3001\u3058\u3063\u3068\u898B\u3088\u3046\u3002",carve:"\u91D1\u306E\u5F6B\u308A\u7269\uFF1A{p}\u306F\u300C{s}\u300D",carveAll:"\u5F6B\u308A\u7269\u306F\u4E09\u3064\u3068\u3082\u898B\u3064\u3051\u305F\u3002{list}",dialSet:"\u9320\u306E{n}\u3064\u3081\uFF1A{s}",z5open:"\u30AB\u30C1\u30EA\u3002\u2026\u2026\u5009\u306E\u6238\u304C\u3001\u958B\u3044\u305F\u3002",z5wrongAll:"\u9320\u306F\u56DE\u308B\u304C\u3001\u958B\u304B\u306A\u3044\u3002\u2026\u2026\u9806\u756A\u304C\u9055\u3046\u306E\u304B\u3002",z5chest:"\u5343\u4E21\u7BB1\u3060\uFF01\u3000\u8247\u306E\u30A2\u30FC\u30E0\u3067\u3064\u304B\u3093\u3067\u3001\u5F15\u304D\u4E0A\u3052\u305F\u3002",z5quake:"\u30B4\u30B4\u30B4\u2026\u2026\uFF01\u3000\u30DE\u30B9\u30C8\u306B\u5DFB\u304D\u3064\u3044\u3066\u3044\u305F\u3082\u306E\u306E\u3001\u76EE\u304C\u706F\u3063\u305F\u3002",z5c:"\u300C\u304B\u3089\u304F\u308A\u6D77\u9F8D\u3060\uFF01\u3000\u9B5A\u96F7\u5BA4\u306E\u6249\u3092\u958B\u3051\u305F\u3002\u9B5A\u96F7\u3092\u8FBC\u3081\u3066\u3001\u5E2D\u306B\u623B\u308C\uFF01\u300D",loaded:"\u9B5A\u96F7\u3092\u8FBC\u3081\u305F\u3002\u2026\u2026\u4E00\u756A\u5965\u306E\u4E00\u672C\u306F\u3001\u9583\u5149\u9B5A\u96F7\u3060\u3002",loadFirst:"\u300C\u9B5A\u96F7\u304C\u307E\u3060\u3060\uFF01\u3000\u8247\u306E\u5F8C\u308D\u306E\u9B5A\u96F7\u5BA4\u3078\uFF01\u300D",z6PC:"\u300C\u6D6E\u4E0A\u3059\u308B\u305E\uFF01\u3000\u30AF\u30EA\u30C3\u30AF\u3067\u9B5A\u96F7\u3002\u5CA9\u3068\u6A5F\u96F7\u3092\u6483\u3061\u843D\u3068\u305B\u3002\u9F8D\u306E\u5149\u308B\u6B6F\u8ECA\u3092\u72D9\u3048\uFF01\u300D",z6Touch:"\u300C\u6D6E\u4E0A\u3059\u308B\u305E\uFF01\u300C\u9B5A\u96F7\u300D\u30DC\u30BF\u30F3\u3067\u6483\u3066\u3002\u5CA9\u3068\u6A5F\u96F7\u3092\u6483\u3061\u843D\u3068\u305B\u3002\u9F8D\u306E\u5149\u308B\u6B6F\u8ECA\u3092\u72D9\u3048\uFF01\u300D",z6joint:"\u6B6F\u8ECA\u3092\u3072\u3068\u3064\u6B62\u3081\u305F\uFF01\uFF08{n}/5\uFF09",z6crack:"\u6B6F\u8ECA\u306B\u3072\u3073\u304C\u5165\u3063\u305F\uFF01\u3000\u3082\u3046\u4E00\u767A\uFF01",z6armor:"\u88C5\u7532\u306B\u5F3E\u304B\u308C\u305F\u3002\u5149\u3063\u3066\u958B\u3044\u305F\u6B6F\u8ECA\u3092\u72D9\u3048\uFF01",z6rock:"\u5CA9\u304C\u843D\u3061\u3066\u304F\u308B\uFF01",z6charge:"\u300C\u53E3\u3092\u958B\u3051\u3066\u6765\u308B\u305E\uFF01\u3000\u9583\u5149\u9B5A\u96F7\u3092\u3001\u53E3\u306E\u4E2D\u3078\uFF01\u300D",z6miss:"\u300C\u5916\u308C\u305F\uFF01\u3000\u3082\u3046\u4E00\u5EA6\u6765\u308B\u305E\uFF01\u300D",z6win:"\u767D\u3044\u5149\u304C\u7206\u305C\u305F\u3002\u9F8D\u306F\u304D\u3057\u307F\u306A\u304C\u3089\u3001\u6DF1\u307F\u3078\u3086\u3063\u304F\u308A\u6C88\u3093\u3067\u3044\u3063\u305F\u3002",z6hull:"\u8239\u4F53\u304C\u304D\u3057\u3080\uFF01",z6sunk:"\u8239\u4F53\u304C\u3082\u305F\u306A\u3044\uFF01\u3000\u2026\u2026\u3082\u3046\u4E00\u5EA6\u3001\u6D6E\u4E0A\u3060\u3002",z6up:"\u300C\u3042\u3068\u306F\u6607\u308B\u3060\u3051\u3060\u3002\u2026\u2026\u5149\u304C\u898B\u3048\u3066\u304D\u305F\u305E\u3002\u300D",z6dragon:"\u300C\u6765\u305F\u305E\u2026\u2026\u304B\u3089\u304F\u308A\u6D77\u9F8D\u3060\uFF01\u300D",z6bite:"\u53E3\u3092\u958B\u3051\u3066\u7A81\u3063\u3053\u3093\u3067\u304F\u308B\uFF01\u3000\u6A2A\u3078\u3088\u3051\u308D\uFF01",surface:"\u3056\u3076\u3093\u3002\u2026\u2026\u671D\u3060\u3002",book:`\u56F3\u9451 {n}/{t}
\u6DF1\u6D77\u306E\u77E5\u6075\uFF1A\u8D64\u3044\u5149\u306F\u3001\u6DF1\u6D77\u306E\u751F\u304D\u7269\u306E\u591A\u304F\u306B\u306F\u898B\u3048\u306A\u3044\u3002\u30AF\u30C0\u30AF\u30E9\u30B2\u306F\u4EF2\u9593\u3068\u540C\u3058\u8272\u30FB\u540C\u3058\u901F\u3055\u306E\u5149\u306B\u3060\u3051\u9053\u3092\u3042\u3051\u308B\u3002`,zukanGot:"\u56F3\u9451\u306B\u8A18\u9332\uFF1A{name}",coin:"\u5C0F\u5224",tut:{label:"\u306F\u3058\u3081\u3066\u306E\u6F5C\u822A",skip:"\u30B9\u30AD\u30C3\u30D7",skipKey:"X \u3067\u30B9\u30AD\u30C3\u30D7",look:["\u30DE\u30A6\u30B9\u3092\u52D5\u304B\u3057\u3066\u3001\u8247\u306E\u4E2D\u3092\u898B\u56DE\u305D\u3046\u3002","\u753B\u9762\u3092\u306A\u305E\u3063\u3066\u3001\u8247\u306E\u4E2D\u3092\u898B\u56DE\u305D\u3046\u3002"],walk:["W/A/S/D \u3067\u6B69\u3044\u3066\u307F\u3088\u3046\u3002","\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u6B69\u3044\u3066\u307F\u3088\u3046\u3002"],sit:["\u524D\u306E\u90E8\u5C4B\uFF08\u8247\u306E\u5148\u982D\uFF09\u306E\u64CD\u7E26\u5E2D\u3092\u898B\u3088\u3046\u3002\u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089 E \u3067\u5EA7\u308B\u3002","\u524D\u306E\u90E8\u5C4B\uFF08\u8247\u306E\u5148\u982D\uFF09\u306E\u64CD\u7E26\u5E2D\u3092\u898B\u3088\u3046\u3002\u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D\u3067\u5EA7\u308B\u3002"],go:["W \u3067\u524D\u3078\u9032\u3082\u3046\u3002\u8247\u306F\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u66F2\u304C\u308B\u3002","\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u306B\u5012\u3057\u3066\u524D\u3078\u3002\u8247\u306F\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u66F2\u304C\u308B\u3002"],log:["\u7A93\u306E\u5916\u306E\u30AF\u30E9\u30B2\u3092\u3001\u3058\u3063\u3068\u898B\u3064\u3081\u3088\u3046\u3002\u8F2A\u304C\u305F\u307E\u308B\u3068\u56F3\u9451\u306B\u8A18\u9332\u3067\u304D\u308B\u3002","\u7A93\u306E\u5916\u306E\u30AF\u30E9\u30B2\u3092\u3001\u3058\u3063\u3068\u898B\u3064\u3081\u3088\u3046\u3002\u8F2A\u304C\u305F\u307E\u308B\u3068\u56F3\u9451\u306B\u8A18\u9332\u3067\u304D\u308B\u3002"],done:["\u6E96\u5099\u5B8C\u4E86\uFF01\u3000\u56F0\u3063\u305F\u3089 H \u3067\u30D2\u30F3\u30C8\u3002\u30E9\u30A4\u30C8\u306F F\u3001\u5E2D\u3092\u7ACB\u3064\u306E\u306F Q\u3002","\u6E96\u5099\u5B8C\u4E86\uFF01\u3000\u56F0\u3063\u305F\u3089\u53F3\u4E0A\u306E\u300C\u30D2\u30F3\u30C8\u300D\u3002\u30E9\u30A4\u30C8\u3084\u300C\u5E2D\u3092\u7ACB\u3064\u300D\u306F\u53F3\u306E\u30DC\u30BF\u30F3\u3002"]},bump:"\u30B3\u30C4\u30F3\u3002\u2026\u2026\u7A93\u306B\u5F53\u305F\u3063\u3066\u3001\u3075\u308F\u308A\u3068\u96E2\u308C\u3066\u3044\u3063\u305F\u3002",stowed:"{c}\u306E\u30AC\u30E9\u30B9\u3092\u3001\u6A19\u672C\u5BA4\u306E\u68DA\u306B\u623B\u3057\u305F\u3002",hint:{walk:"\u524D\u306E\u90E8\u5C4B\uFF08\u8247\u306E\u5148\u982D\uFF09\u306E\u64CD\u7E26\u5E2D\u3092\u898B\u3066\u3001\u5EA7\u308D\u3046\u3002",z1:"\u5C0F\u5224\u3092\u305F\u3069\u3063\u3066\u9032\u3082\u3046\u3002\u751F\u304D\u7269\u3092\u3058\u3063\u3068\u898B\u308B\u3068\u56F3\u9451\u306B\u6B8B\u308B\u3002",z2:"\u30AF\u30C0\u30AF\u30E9\u30B2\u306E\u5149\u308A\u65B9\u3092\u898B\u3088\u3046\u3002\u6A19\u672C\u5BA4\u306E\u8272\u30AC\u30E9\u30B9\u3092\u64CD\u7E26\u5E2D\u306E\u53F0\u306B\u306F\u3081\u3001\u70B9\u6EC5\u306E\u901F\u3055\u3092\u5408\u308F\u305B\u3066\u3001\u30E9\u30A4\u30C8\u3092\u5E55\u306B\u5411\u3051\u308B\u3002",z3:"\u3086\u3063\u304F\u308A\u9032\u3080\u3002\u767D\u3044\u30E9\u30A4\u30C8\u306F\u5F53\u3066\u306A\u3044\uFF08F\u3067\u6D88\u3059\u304B\u3001\u8D64\u3044\u30AC\u30E9\u30B9\u306B\u66FF\u3048\u308B\uFF09\u3002\u8155\u306B\u306F\u89E6\u308C\u306A\u3044\u3002\u76EE\u304C\u958B\u3044\u305F\u3089\u6B62\u307E\u308B\u3002",z4:"\u6A5F\u95A2\u5BA4\uFF08\u8247\u306E\u5F8C\u308D\u304B\u30892\u756A\u76EE\u306E\u90E8\u5C4B\uFF09\u3067\u3001\u6E29\u5EA6\u8A08\u304C\u8D64\u3044\u30D0\u30EB\u30D6\u3092\u9589\u3081\u3001\u9752\u3044\u30D0\u30EB\u30D6\u3092\u958B\u3051\u3001\u518D\u59CB\u52D5\u30EC\u30D0\u30FC\u3002",z4seat:"\u76F4\u3063\u305F\u3002\u64CD\u7E26\u5E2D\u306B\u623B\u3063\u3066\u9032\u3082\u3046\u3002",z4pre:"\u7159\u7A81\u306E\u9ED2\u3044\u7159\u306B\u306F\u8FD1\u3065\u304B\u305A\u3001\u5C0F\u5224\u3092\u305F\u3069\u3063\u3066\u8C37\u3092\u9032\u3082\u3046\u3002",z5:"\u6A19\u672C\u5BA4\u306E\u822A\u6D77\u65E5\u8A8C\u3092\u8AAD\u3080\u3002\u8239\u8179\u306E\u91D1\u306E\u5F6B\u308A\u72693\u3064\u3092\u30E9\u30A4\u30C8\u3067\u7167\u3089\u3057\u3066\u898B\u3066\u3001\u9320\u306E3\u3064\u306E\u30C0\u30A4\u30E4\u30EB\u3092\u8233\u5148\u304B\u3089\u9806\u306B\u5408\u308F\u305B\u308B\u3002",z5chest:"\u958B\u3044\u305F\u5009\u306E\u4E2D\u306E\u5343\u4E21\u7BB1\u3092\u898B\u3066\u3001\u3064\u304B\u3082\u3046\u3002",z5load:"\u4E00\u756A\u5F8C\u308D\u306E\u9B5A\u96F7\u5BA4\u3067\u9B5A\u96F7\u3092\u8FBC\u3081\u3066\u3001\u64CD\u7E26\u5E2D\u306B\u623B\u308D\u3046\u3002",z6:"\u5CA9\u30FB\u6A5F\u96F7\u30FB\u9F8D\u306E\u5149\u308B\u6B6F\u8ECA\u3092\u6483\u3068\u3046\u3002\u6700\u5F8C\u306F\u9F8D\u306E\u53E3\u306B\u9583\u5149\u9B5A\u96F7\u3002"},ending:{title:"\u5E30\u6E2F",lines:["\u5343\u4E21\u7BB1\u306E\u4E2D\u306B\u306F\u3001\u5C0F\u5224\u3068\u3001\u3072\u3068\u7C92\u306E\u5927\u304D\u306A\u771F\u73E0\u3002","\u6DF1\u6D77\u306B\u306F\u3001\u307E\u3060\u898B\u306C\u3082\u306E\u304C\u3044\u304F\u3089\u3067\u3082\u3044\u308B\u3002","\u2026\u2026\u307E\u305F\u3001\u6F5C\u308D\u3046\u3002"],time:"\u6642\u9593",zukan:"\u56F3\u9451",wakes:"\u8D77\u3053\u3057\u305F\u56DE\u6570",acc:"\u547D\u4E2D\u7387",coins:"\u5C0F\u5224",noWake:"\u4E00\u5EA6\u3082\u8D77\u3053\u3055\u306A\u304B\u3063\u305F",all:"\u56F3\u9451\u30B3\u30F3\u30D7\u30EA\u30FC\u30C8",sharp:"\u540D\u5C04\u624B",rich:"\u5C0F\u5224\u3042\u3064\u3081",album:"\u6DF1\u6D77\u30A2\u30EB\u30D0\u30E0",support:"\u904A\u3093\u3067\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u6C17\u306B\u5165\u3063\u305F\u3089\u3001\u6295\u3052\u92AD\u3067\u5FDC\u63F4\u3057\u3066\u3082\u3089\u3048\u308B\u3068\u6B21\u306E\u4F5C\u54C1\u306E\u529B\u306B\u306A\u308A\u307E\u3059\u3002",prev:"NIGHT DIORAMA \u30B7\u30EA\u30FC\u30BA\u306E\u4ED6\u306E\u4F5C\u54C1\u3082\u3001\u305C\u3072\u3002",again:"\u3082\u3046\u4E00\u5EA6\u6F5C\u308B"},zukan:Object.fromEntries(Object.entries(Mf).map(([i,e])=>[i,e[0]])),znote:Object.fromEntries(Object.entries(Mf).map(([i,e])=>[i,e[1]]))},en:{title:"Abyssal Riches",subtitle:`A tiny submarine, a treasure ship asleep at the bottom of the Japan Trench.
Beautiful things, enormous things. Try not to wake them.`,playtime:"About 10 minutes \xB7 A first-person deep-sea ride down to 6,100 m",controlsPC:"W/S forward/back \xB7 A/D sideways \xB7 Mouse look (you steer where you look) \xB7 E use \xB7 F light \xB7 Q stand up \xB7 G put away \xB7 H hint",controlsTouch:'Stick bottom-left to move or walk \xB7 Drag the screen to look \xB7 Tap "Use" when the dot becomes a ring',start:"Dive",lang:"\u65E5\u672C\u8A9E",hintBtn:"Hint",settings:"Settings",sound:"Sound",clickToPlay:"Click to resume",noWebgl:"This browser can\u2019t show 3D (WebGL).",noWebglFix:"On a PC with Chrome, go to Settings &gt; System, turn on \u201CUse graphics acceleration when available\u201D, then restart Chrome. Other browsers have a similar \u201Chardware acceleration\u201D setting.",sens:"Look sensitivity",fov:"Field of view",quality:"Quality",qHigh:"High",qLow:"Light",shake:"Shake",on:"On",off:"Off",close:"Close",relax:"Sightseeing mode (nothing wakes, no damage)",btn:{use:"Use",light:"Light",fire:"Fire",stand:"Stand up",stow:"Put away"},hud:{depth:"m",zukan:"Log",noise:"Noise",hull:"Hull",battery:"Batt",coins:"Koban"},captain:"Captain (speaking tube)",zone:["","The Sunlit Layer","The Twilight Layer","Valley of the Sleeping Giant","Hydrothermal Vents","The Treasure Ship","Ascent"],zones:["Depth 12 m","Depth 1,000 m","Depth 3,000 m","Depth 4,500 m","Depth 6,100 m","Ascent"],p:{sit:"Sit at the helm",stand:"Stand up",tube:"Speaking tube",light:"Light ({s})",lightOn:"on",lightOff:"off",pick:"Take the glass ({c})",slotIn:"Fit the {c} glass",slotOut:"Remove the {c} glass",slotEmpty:"Glass holder (empty)",blink:"Change the blink ({s})",book:"Read the field guide",log:"Read the captain's log",valve:"{n} intake valve ({s})",open:"open",shut:"shut",restart:"Restart lever",rack:"Load the torpedoes",rackDone:"Torpedoes (loaded)",hatch:"Torpedo room door (shut)",dial:"Turn the lock ({s})",chest:"Grab the treasure chest",look:"Keep looking",chestHome:"Treasure chest"},color:{red:"red",green:"green",blue:"blue"},blinkName:["steady","slow","fast"],valveName:["Port","Starboard","Bottom"],sym:["Crane","Turtle","Pine","Wave"],place:["bow","middle","stern"],intro:`"Can you hear me, Hozuki? Captain here, on the mother ship."
"The treasure ship lies 6,100 metres below. Get to the helm first."`,howWalkPC:`W/S/A/D to walk. Mouse to look.
Look at the helm seat in the front room and press E to sit.`,howWalkTouch:`Walk with the stick bottom-left. Drag the screen to look.
When the helm seat in the front room shows a ring, tap "Use".`,seatedPC:`"Good. W to go. The sub turns toward where you look."
Keep looking at a creature to add it to your field guide. Q stands you up any time.`,seatedTouch:`"Good. Push the stick up to go. The sub turns toward where you look."
Keep looking at a creature to add it to your field guide. Tap "Stand up" on the right any time.`,z1goal:`"There's a trail of gold koban. Follow it to the edge of the trench."`,descent:["",'"The edge of the trench. Now we sink, fast."','"Through! Next stop, 3,000 metres."','"...We made it. My heart. Next, the vent valley."',`"Engine's good. Last dive."`],z2:'"1,000 metres, the twilight layer. ...That wall of light ahead is a siphonophore swarm."',z2b:'"Watch their signal. They only make way for a signal like their own."',z2filter:'"There are coloured glasses on the shelf in the specimen room. They change your light."',z2blink:'"Right colour. Now match the speed of the blinking too."',z2color:'"Right speed... wrong colour."',z2wrong:"The wall of light dims for a moment. ...Wrong signal, it seems.",z2open:"Slowly, the curtain of light parts to the left and right.",shadow:"...Something just passed the window.",z3:'"3,000 metres. ...Quiet now. Something sleeps in this valley."',z3b:'"Move fast or shine white light on it and it will stir. Watch the noise gauge."',z3red:`"Read the field guide? Most deep-sea animals can't see red light."`,z3arm:"A giant arm arches over your head.",z3eye:`"It's looking at us. ...Don't move."`,z3eyeShut:"...The eyelid slowly closes.",z3wake:"The whole valley flashes with light! You are swept back...",z3back:'"...Back to sleep. Slowly now. Slowly."',z3touch:"Slick. You brushed an arm!",z4:'"4,500 metres, the vent valley. The chimney water is 400 degrees. Keep away."',z4alarm:"BEEEP! The engine has overheated. The sub has stopped.",z4b:`"It's drinking hot water. Go to the engine room, switch the intake valves, then pull the restart lever."`,z4c:'"Check the thermometer by each valve. Shut the ones drinking hot water. Open only the cold one."',z4wrong:"PSSSHT! Steam bursts out. It's still drinking hot water.",z4fixed:'Vrrrm... the engine catches. "Good. Back to the helm."',z4hot:"Hot!",z5:'"6,100 metres. ...There she is. A sengoku-bune."',z5b:'"The hold will be locked. Read the old log in the specimen room."',log:`A torn page from the log:
"The hold has three locks. Set them bow to stern, in the order of the gold carvings on the hull."`,logHint:"The gold carvings on the hull shine when your light hits them. Find all three and keep looking.",carve:'Gold carving: the {p} shows "{s}"',carveAll:"All three carvings found. {list}",dialSet:"Lock {n}: {s}",z5open:"Click. ...The hold door swings open.",z5wrongAll:"The locks turn, but nothing opens. ...Wrong order?",z5chest:"A treasure chest! The arm grabs it and pulls it aboard.",z5quake:"RUMBLE... Eyes light up on the thing coiled around the mast.",z5c:`"The Clockwork Sea Dragon! I've opened the torpedo room. Load up and get back to the helm!"`,loaded:"Torpedoes loaded. ...The last one in the rack is a flash torpedo.",loadFirst:'"No torpedoes yet! The torpedo room, at the back!"',z6PC:`"We're going up! Click to fire. Shoot the rocks and mines. Aim for the dragon's glowing gears!"`,z6Touch:`"We're going up! Tap Fire. Shoot the rocks and mines. Aim for the dragon's glowing gears!"`,z6joint:"A gear stops! ({n}/5)",z6crack:"The gear cracks! One more!",z6armor:"It glanced off the armour. Aim for the gear that glows open!",z6rock:"Rocks falling!",z6charge:`"Mouth open, it's coming! The flash torpedo, right down its throat!"`,z6miss:`"Missed! It's coming round again!"`,z6win:"A white flash. Creaking, the dragon sinks slowly into the deep.",z6hull:"The hull groans!",z6sunk:"The hull can't take it! ...Up again, from the start of the climb.",z6up:'"Nothing left but to rise. ...I can see light."',z6dragon:'"Here it comes... the Clockwork Sea Dragon!"',z6bite:"It lunges, jaws open! Dodge sideways!",surface:"Splash. ...It's morning.",book:`Field guide {n}/{t}
Deep-sea wisdom: most deep animals cannot see red light. Siphonophores only make way for light of their own colour and rhythm.`,zukanGot:"Logged: {name}",coin:"Koban",tut:{label:"First dive",skip:"Skip",skipKey:"X to skip",look:["Move the mouse to look around the cabin.","Drag the screen to look around the cabin."],walk:["Walk with W/A/S/D.","Walk with the stick at the bottom left."],sit:["Look at the helm seat in the front room (the nose). When the dot becomes a ring, press E to sit.",'Look at the helm seat in the front room (the nose). When the dot becomes a ring, tap "Use" to sit.'],go:["Press W to go. The sub turns toward where you look.","Push the stick up to go. The sub turns toward where you look."],log:["Keep looking at a jellyfish outside. When the ring fills, it goes in your field guide.","Keep looking at a jellyfish outside. When the ring fills, it goes in your field guide."],done:["Ready! Stuck? H for a hint. F for the light, Q to stand up.",'Ready! Stuck? Tap "Hint" at the top right. Light and "Stand up" are the buttons on the right.']},bump:"Tok. ...It bumps the glass and drifts away.",stowed:"You put the {c} glass back on the specimen room shelf.",hint:{walk:"Look at the helm seat in the front room (the nose of the sub) and sit.",z1:"Follow the koban. Keep looking at creatures to log them.",z2:"Watch how the siphonophores blink. Fit a coloured glass from the specimen room into the holder at the helm, match the blink speed, then point your light at them.",z3:"Go slowly. Keep white light off it (F turns the light off, or fit the red glass). Don't touch the arms. If the eye opens, stop.",z4:"In the engine room (second room from the back): shut the valves with red thermometers, open the blue one, pull the restart lever.",z4seat:"Fixed. Back to the helm and carry on.",z4pre:"Keep clear of the black smoke from the chimneys and follow the koban down the valley.",z5:"Read the log in the specimen room. Light up the three gold carvings on the hull and keep looking. Set the three lock dials in order from the bow.",z5chest:"Look at the chest in the open hold and grab it.",z5load:"Load the torpedoes in the torpedo room at the very back, then return to the helm.",z6:"Shoot rocks, mines and the dragon's glowing gears. At the end, a flash torpedo into its mouth."},ending:{title:"Home Port",lines:["Inside the chest: gold koban, and one large pearl.","The deep is full of things no one has seen yet.","...Let's dive again."],time:"Time",zukan:"Guide",wakes:"Woke it",acc:"Accuracy",coins:"Koban",noWake:"Never woke it",all:"Full field guide",sharp:"Sharpshooter",rich:"Koban collector",album:"Deep-sea album",support:"Thank you for playing. If you liked it, a small tip helps the next one get made.",prev:"Try the other games in the NIGHT DIORAMA series too.",again:"Dive again"},zukan:Object.fromEntries(Object.entries(Sf).map(([i,e])=>[i,e[0]])),znote:Object.fromEntries(Object.entries(Sf).map(([i,e])=>[i,e[1]]))}},Rn=(i,e)=>i.replace(/\{(\w+)\}/g,(t,n)=>e[n]!==void 0?e[n]:"");var ac=class{constructor(){this.ctx=null,this.muted=!1,this.music="none",this.mi=0,this.mNext=0,this.alarmOn=!1,this.alarmNext=0,this.pingNext=0,this.creakNext=0,this.bubNext=0}init(){if(this.ctx){this.ctx.resume();return}let e=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext);if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.9,this.master.connect(t.destination);let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(this.master),this.bus=t.createGain(),this.bus.connect(n),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(3.2),this.verbIn=t.createGain(),this.verbIn.gain.value=.28,this.verbIn.connect(this.verb),this.verb.connect(this.bus),this.dry=t.createGain(),this.dry.connect(this.bus),this.dry.connect(this.verbIn),this.musicBus=t.createGain(),this.musicBus.gain.value=0,this.musicBus.connect(this.dry),this.noiseBuf=this.noiseBuffer(2),this.loops(),this.timer=setInterval(()=>this.tick(),40)}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.05)}impulse(e){let t=this.ctx,n=Math.floor(t.sampleRate*e),s=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r);for(let o=0;o<n;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/n,2.5)}return s}noiseBuffer(e){let t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;return n}env(e,t,n,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(s,2e-4),t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+r)}tone(e,t,n,s=.1,r=0,a=null,o=null,l=.008){if(!this.ctx)return;let c=this.ctx.currentTime+r,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=t,u.frequency.setValueAtTime(e,c),a&&u.frequency.exponentialRampToValueAtTime(a,c+n),this.env(f,c,l,s,n),u.connect(f).connect(o||this.dry),u.start(c),u.stop(c+n+l+.05)}noise(e,t,n=.1,s=0,r="lowpass",a=1,o=.005,l=null,c=null){if(!this.ctx)return;let u=this.ctx.currentTime+s,f=this.ctx.createBufferSource();f.buffer=this.noiseBuf,f.loop=!0;let d=this.ctx.createBiquadFilter();d.type=r,d.frequency.setValueAtTime(t,u),d.Q.value=a,c&&d.frequency.exponentialRampToValueAtTime(c,u+e);let p=this.ctx.createGain();this.env(p,u,o,n,e),f.connect(d).connect(p).connect(l||this.dry),f.start(u,Math.random()),f.stop(u+e+o+.1)}loops(){let e=this.ctx,t=(s,r,a)=>{let o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;let l=e.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=e.createGain();return c.gain.value=0,o.connect(l).connect(c).connect(this.dry),o.start(),{fl:l,g:c}},n=(s,r)=>{let a=e.createOscillator(),o=e.createGain();return a.type=s,a.frequency.value=r,o.gain.value=0,a.connect(o).connect(this.dry),a.start(),{o:a,g:o}};this.water=t("lowpass",260,.6),this.hum=n("sawtooth",46),this.humF=e.createBiquadFilter(),this.humF.type="lowpass",this.humF.frequency.value=220,this.hum.g.disconnect(),this.hum.g.connect(this.humF).connect(this.dry),this.drone=n("sine",38),this.drone2=n("sine",57.3),this.heat=t("bandpass",1400,.8),this.sea=t("lowpass",600,.4)}update(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=.15;this.o=e;let s=e.zone>=1&&e.zone<=6&&e.mode!=="title",r=Math.min(1,e.speed/7);this.water.g.gain.setTargetAtTime(s?.03+r*.12+(e.mode==="descent"?.12:0):0,t,n),this.water.fl.frequency.setTargetAtTime(200+r*500+(e.mode==="descent"?600:0),t,n),this.hum.g.gain.setTargetAtTime(s&&!e.stalled?.03+r*.05:0,t,n),this.hum.o.frequency.setTargetAtTime(42+r*22,t,n);let a=Math.min(1,e.depth/6e3);this.drone.g.gain.setTargetAtTime(s?.03+a*.06+(e.noise||0)*.05:0,t,.5),this.drone2.g.gain.setTargetAtTime(s?.015+a*.03:0,t,.5),this.drone.o.frequency.setTargetAtTime(40-a*6+Math.sin(t*.13)*1.5,t,.5),this.heat.g.gain.setTargetAtTime(e.zone===4?.01+(e.heat||0)*.12:0,t,.2),this.sea.g.gain.setTargetAtTime(e.zone===7?.12+Math.sin(t*.6)*.05:0,t,.4);let o=e.zone===5&&e.mode!=="descent"?"koto":"none";this.setMusic(o),this.musicBus.gain.setTargetAtTime(this.music==="none"?0:.2,t,.8)}tick(){if(!this.ctx||!this.o)return;let e=this.ctx,t=e.currentTime,n=this.o,s=n.zone>=2&&n.zone<=6;s&&t>this.pingNext&&(this.pingNext=t+7+Math.random()*6,this.ping()),s&&t>this.creakNext&&(this.creakNext=t+9+Math.random()*12,n.depth>2e3&&this.creak(Math.random()*.5+.5)),n.zone>=1&&n.zone<=6&&t>this.bubNext&&(this.bubNext=t+.6+Math.random()*2.5,this.bubble()),this.alarmOn&&t>this.alarmNext&&(this.alarmNext=t+.9,this.tone(880,"square",.35,.05),this.tone(660,"square",.35,.05,.42)),this.tickMusic()}click(){this.tone(1100,"square",.03,.04),this.tone(500,"sine",.05,.04,.02)}clank(){this.tone(240,"square",.08,.06,0,160),this.noise(.12,2400,.06,0,"bandpass",3),this.tone(1800,"sine",.3,.02,.02)}page(){this.noise(.25,3e3,.05,0,"highpass",.7,.03)}seat(){this.noise(.2,300,.06),this.tone(90,"sine",.15,.05)}valve(){for(let e=0;e<5;e++)this.tone(300+e*40,"square",.04,.03,e*.09);this.noise(.5,900,.05,.1,"bandpass",2)}steam(){this.noise(1.6,3e3,.25,0,"highpass",.6,.02,null,1200),this.tone(120,"sawtooth",.4,.06,0,80)}engineStart(){this.tone(40,"sawtooth",1.4,.12,0,70,null,.3),this.noise(1.2,200,.12,0,"lowpass",1,.2),this.clank()}door(){this.tone(70,"sawtooth",1.2,.06,0,50),this.noise(1,300,.06,0,"bandpass",2,.2),this.clank()}descend(){this.noise(5.5,200,.18,0,"lowpass",.6,.8,null,900),this.tone(110,"sine",5.5,.05,0,55,null,1),this.bubble(),this.bubble()}startDive(){this.tone(220,"sine",.6,.06),this.tone(330,"sine",.8,.05,.3);for(let e=0;e<6;e++)this.bubble(e*.2)}whoosh(){this.noise(2.6,160,.14,0,"lowpass",.7,.8,null,420)}chime(){this.tone(1046,"sine",.6,.07),this.tone(1568,"sine",.8,.05,.08),this.tone(2093,"triangle",1,.03,.16)}chimeBig(){[523,659,784,1046,1318].forEach((e,t)=>this.tone(e,"sine",1.6,.05,t*.12))}dim(){this.tone(400,"sine",.6,.05,0,200)}coin(){this.tone(1975,"square",.06,.035),this.tone(2637,"square",.18,.03,.06)}ping(){this.tone(1480,"sine",1.6,.04,0,null,null,.004),this.tone(1480,"sine",1.4,.015,.9)}creak(e=1){this.tone(60+Math.random()*20,"sawtooth",1.2,.04*e,0,45,null,.3),this.noise(.9,180,.04*e,.2,"bandpass",4,.2)}bubble(e=0){this.tone(300+Math.random()*400,"sine",.07,.025,e,900+Math.random()*500)}squelch(){this.noise(.5,400,.15,0,"lowpass",3,.05,null,120),this.tone(80,"sine",.4,.08,0,50)}moan(){this.tone(55,"sawtooth",3.5,.12,0,38,null,.8),this.tone(82,"sawtooth",3,.06,.4,60,null,.8),this.noise(3.5,120,.1,0,"lowpass",2,1)}rumble(){this.noise(2.5,90,.3,0,"lowpass",1,.1)}sizzle(){this.noise(.8,4e3,.12,0,"highpass",.7,.01)}alarm(e){e!==this.alarmOn&&(this.alarmOn=e)}roar(){this.tone(90,"sawtooth",1.8,.14,0,60,null,.2);for(let e=0;e<8;e++)this.tone(300+e*60,"square",.05,.03,e*.07);this.noise(1.6,500,.12,0,"bandpass",2,.1,null,200)}launch(){this.noise(.6,600,.18,0,"bandpass",1,.005,null,2200),this.tone(160,"sine",.3,.1,0,60);for(let e=0;e<4;e++)this.bubble(e*.05)}boom(){this.noise(1.4,260,.35,0,"lowpass",.7,.003,null,60),this.tone(70,"sine",.8,.2,0,35)}gearBreak(){this.boom();for(let e=0;e<6;e++)this.tone(2e3+Math.random()*1500,"square",.05,.04,.1+e*.06,800)}flashBoom(){this.boom(),this.tone(2600,"sine",2.5,.06,0,900),this.noise(3,3e3,.1,.1,"highpass",.5,.01,null,500)}tutTick(){this.tone(880,"sine",.12,.04),this.tone(1320,"sine",.2,.035,.07)}tap(){this.tone(1320,"sine",.09,.05),this.tone(880,"triangle",.14,.035,.02),this.noise(.08,1800,.03,0,"bandpass",4)}thud(){this.noise(.4,200,.3,0,"lowpass"),this.tone(60,"sine",.5,.2,0,35),this.creak(1.5)}splash(){this.noise(1.4,1800,.3,0,"lowpass",.5,.004,null,300);for(let e=0;e<10;e++)this.bubble(Math.random()*.8)}gulls(){for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=1+e*1.7+t*.16;this.tone(1500+Math.random()*200,"sawtooth",.12,.025,n,900)}}setMusic(e){e!==this.music&&(this.music=e,this.mi=0,this.ctx&&(this.mNext=this.ctx.currentTime+.5))}koto(e,t,n){let s=this.ctx,r=s.createOscillator(),a=s.createOscillator(),o=s.createGain(),l=s.createBiquadFilter();r.type="triangle",a.type="sawtooth",r.frequency.value=e,a.frequency.value=e*2.001,l.type="lowpass",l.frequency.setValueAtTime(3200,t),l.frequency.exponentialRampToValueAtTime(700,t+.6);let c=s.createGain();c.gain.value=.25,o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(n,t+.006),o.gain.exponentialRampToValueAtTime(1e-4,t+2.2),r.connect(l),a.connect(c).connect(l),l.connect(o).connect(this.musicBus),r.start(t),a.start(t),r.stop(t+2.3),a.stop(t+2.3)}tickMusic(){if(!this.ctx||this.music==="none")return;let e=this.ctx,t=r=>440*Math.pow(2,(r-69)/12),n=[[64,2],[65,1],[69,3],[0,1],[71,2],[72,1],[71,1],[69,3],[0,2],[65,2],[64,1],[65,1],[69,2],[64,4],[0,3],[76,2],[77,1],[76,1],[72,2],[71,2],[69,3],[0,1],[65,1],[69,1],[71,2],[64,5],[0,4]],s=.42;for(;this.mNext<e.currentTime+.2;){let[r,a]=n[this.mi%n.length];r&&(this.koto(t(r),this.mNext,.08),a>=3&&this.koto(t(r-12),this.mNext+.02,.04)),this.mNext+=a*s,this.mi++}}};var oc={};function dy(i){if(oc[i])return oc[i];let e;i==="box"?e=new gi(1,1,1):i==="ico"?e=new Gt(1,0):i==="ico1"?e=new Gt(1,1):i==="cyl"?e=new Nn(1,1,1,10,1):i==="cyl6"?e=new Nn(1,1,1,6,1):i==="cone"?e=new Ki(1,1,10,1):i==="cone4"?e=new Ki(1,1,4,1):i==="dome"?e=new an(1,12,6,0,Math.PI*2,0,Math.PI/2):i==="sphere"?e=new an(1,8,6):i==="tri"&&(e=new Tt,e.setAttribute("position",new st([-.5,0,0,.5,0,0,0,1,0],3)));let t=e.index?e.toNonIndexed():e;return oc[i]=t.attributes.position.array,oc[i]}var Mr=new lt,wf=new Nt,Xh=new En,Ha=new V,Tf=new V,os=new Ve,Fe=class{constructor(){this.p=[],this.c=[]}addPrim(e,t,n,s=0){let r=dy(e),a=this.p,o=this.c;os.set(n);for(let l=0;l<r.length;l+=9){let c=os.r,u=os.g,f=os.b;if(s){let d=1+(Math.random()-.5)*s;c*=d,u*=d,f*=d}for(let d=0;d<9;d+=3)Ha.set(r[l+d],r[l+d+1],r[l+d+2]).applyMatrix4(t),a.push(Ha.x,Ha.y,Ha.z),o.push(c,u,f)}return this}shape(e,t,n,s,r,a,o,l,c=0,u=0){return typeof c=="number"?Xh.set(0,c,0):Xh.set(c[0],c[1],c[2],c[3]||"XYZ"),wf.setFromEuler(Xh),Mr.compose(Ha.set(t,n,s),wf,Tf.set(r,a,o)),this.addPrim(e,Mr.clone(),l,u)}box(e,t,n,s,r,a,o,l=0,c=0){return this.shape("box",e,t,n,s,r,a,o,l,c)}orientedBox(e,t,n,s,r,a,o,l,c=0){return Mr.makeBasis(t,n,s),Mr.scale(Tf.set(r,a,o)),Mr.setPosition(e),this.addPrim("box",Mr.clone(),l,c)}beam(e,t,n,s,r=new V(0,1,0),a=null){let o=new V().subVectors(t,e),l=o.length();if(l<1e-4)return this;let c=o.clone().normalize(),u=new V().crossVectors(r,c);u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();let f=new V().crossVectors(c,u).normalize();return this.orientedBox(e.clone().add(t).multiplyScalar(.5),u,f,c,n,a!=null?a:n,l,s)}tri(e,t,n,s){os.set(s),this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let r=0;r<3;r++)this.c.push(os.r,os.g,os.b);return this}quad(e,t,n,s,r){return this.tri(e,t,n,r),this.tri(e,n,s,r),this}geometry(){let e=new Tt;return e.setAttribute("position",new st(this.p,3)),e.setAttribute("color",new st(this.c,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}mesh(e){let t=new ze(this.geometry(),e);return t.castShadow=!1,t.receiveShadow=!0,t}get empty(){return this.p.length===0}},Ot=(i={})=>new yt({vertexColors:!0,flatShading:!0,roughness:.92,metalness:0,...i});function lc(i,e){let t=i*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function fy(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=lc(t,n),c=lc(t+1,n),u=lc(t,n+1),f=lc(t+1,n+1);return l+(c-l)*a+(u-l)*o+(l-c-u+f)*a*o}function Sr(i,e,t=4){let n=0,s=.5,r=1,a=0;for(let o=0;o<t;o++)n+=fy(i*r,e*r)*s,a+=s,s*=.5,r*=2.03;return n/a}function Zt(i){let e=i>>>0||1;return()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769|0,e^=e>>>13,(e>>>0)%1e6/1e6)}function Ga(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new oa(s);return n&&(a.wrapS=a.wrapT=Qs),a.colorSpace=dn,a.magFilter=mn,a.minFilter=ii,a}function ai(i,e={}){return new rt({color:i,toneMapped:!1,...e})}function ws(i=10474751,e=.35,t={}){return new yt({color:i,transparent:!0,opacity:e,roughness:.2,metalness:0,depthWrite:!1,flatShading:!0,...t})}var Va=(i,e,t)=>i+(e-i)*t,Ef=i=>Math.max(0,Math.min(1,i)),vi=(i,e,t)=>{let n=Ef((t-i)/(e-i));return n*n*(3-2*n)};function Ts(i,e,t=0){let n=Math.hypot(e.x,e.z);i.rotation.set(Math.atan2(e.y,n),Math.atan2(-e.x,-e.z),t,"YXZ")}var Xt=V,Wt=1.7,Zn=-1.15,Wn=-5.6,Fn=5.8,Zh=[-3,0,3],Bt={y:-.3,r:.78},Af=new Xt(0,.2,-4.42),br=.42,Mi={y:.22,r:1.12},qh=[{side:1,z:-4.1,r:.3},{side:-1,z:-4.1,r:.3},{side:-1,z:-1.65,r:.34},{side:-1,z:2,r:.34},{side:1,z:4.35,r:.3}],Yh=.25,Ie={paint:4020816,paint2:3428415,cream:13483930,iron:2828840,brass:12095807,brassD:8348456,wood:7030057,woodL:9067832,leather:6957854,red:11022378,white:15262416,rubber:1907997,copper:10902842};function Rf(){let i=new Ge,e=new Fe,t=Ot({roughness:.8}),n={},s=(A,C,I)=>new Xt(A,C,I),r=30,a=[];for(let A=Wn;A<=Fn+1e-6;A+=.2)a.push(+A.toFixed(3));let o=A=>A.side>0?Math.asin(Yh/Wt):Math.PI-Math.asin(Yh/Wt),l=(A,C,I,k)=>{let N=(A+C)/2,Q=(I+k)/2;for(let W of qh){let Z=Math.abs(N-o(W));if(Z=Math.min(Z,Math.PI*2-Z),Math.abs(Q-W.z)<W.r*1.15&&Z*Wt<W.r*1.15)return!0}return!1};for(let A=0;A<a.length-1;A++){let C=a[A],I=a[A+1];for(let k=0;k<r;k++){let N=k/r*Math.PI*2,Q=(k+1)/r*Math.PI*2,W=Math.sin(N)*Wt,Z=Math.sin(Q)*Wt;if(Math.max(W,Z)<Zn+.02||l(N,Q,C,I))continue;let K=($,ue)=>s(Math.cos($)*Wt,Math.sin($)*Wt,ue),ce=(W+Z)/2,ye=ce>1.25?Ie.paint2:ce>-.05&&ce<.55?Ie.paint:ce<-.55?Ie.cream:Ie.paint;ce<-.55&&(ye=A%6<3?12562572:13220501),e.quad(K(N,C),K(N,I),K(Q,I),K(Q,C),ye)}}for(let A=Wn+.5;A<Fn-.2;A+=.8)if(!Zh.some(C=>Math.abs(C-A)<.25))for(let C=0;C<r;C++){let I=C/r*Math.PI*2,k=(C+1)/r*Math.PI*2;if(Math.sin(I)*Wt<Zn+.05||Math.sin(k)*Wt<Zn+.05||qh.some(Z=>Math.abs(Z.z-A)<Z.r*1.35&&Math.abs(Math.sin(I)*Wt-Yh)<.5&&Math.sign(Math.cos(I))===Z.side))continue;let Q=s(Math.cos(I)*(Wt-.05),Math.sin(I)*(Wt-.05),A),W=s(Math.cos(k)*(Wt-.05),Math.sin(k)*(Wt-.05),A);e.beam(Q,W,.07,Ie.iron,new Xt(0,0,1),.1),C%2===0&&e.shape("ico",Q.x*.985,Q.y*.985,A,.025,.025,.025,Ie.brassD)}let c=Math.sqrt(Wt*Wt-Zn*Zn);for(let A=Wn+.05;A<Fn;A+=.5)for(let C=-c;C<c-.01;C+=.25){let I=((Math.floor(C*4)+Math.floor(A*2))%3+3)%3;e.box(C+.125,Zn-.02,A+.25,.235,.04,.48,[Ie.wood,Ie.woodL,6109986][I])}e.box(-c+.04,Zn+.03,.1,.05,.06,Fn-Wn-.4,Ie.brassD),e.box(c-.04,Zn+.03,.1,.05,.06,Fn-Wn-.4,Ie.brassD);for(let[A,C,I,k]of[[-.55,1.5,.06,Ie.copper],[-.35,1.58,.045,Ie.brass],[.45,1.53,.07,Ie.iron],[.7,1.42,.04,Ie.copper]]){e.shape("cyl",A,C,.1,I,Fn-Wn-.3,I,k,[Math.PI/2,0,0]);for(let N=Wn+.6;N<Fn;N+=1.6)e.shape("cyl",A,C,N,I*1.35,.06,I*1.35,Ie.brassD,[Math.PI/2,0,0])}let u=ws(7321048,.1),f=[],d=(A,C,I,k=.07)=>{let N=new Nt().setFromUnitVectors(new Xt(0,0,1),C),Q=18;for(let W=0;W<Q;W++){let Z=W/Q*Math.PI*2,K=(W+1)/Q*Math.PI*2,ce=new Xt(Math.cos(Z)*I,Math.sin(Z)*I,0).applyQuaternion(N).add(A),ye=new Xt(Math.cos(K)*I,Math.sin(K)*I,0).applyQuaternion(N).add(A);e.beam(ce,ye,k,Ie.brass,C,k*.8);let $=new Xt(Math.cos(Z)*(I+k*1.3),Math.sin(Z)*(I+k*1.3),0).applyQuaternion(N).add(A);W%2===0&&e.shape("ico",$.x,$.y,$.z,.022,.022,.022,Ie.brassD)}},p=(A,C,I,k,N)=>{let Q=new Fi;Q.moveTo(-I,-I),Q.lineTo(I,-I),Q.lineTo(I,I),Q.lineTo(-I,I),Q.closePath();let W=new Ui;W.absarc(0,0,k,0,Math.PI*2,!0),Q.holes.push(W);let Z=new ji(Q,16).toNonIndexed(),K=new Nt().setFromUnitVectors(new Xt(0,0,1),C),ce=Z.attributes.position;for(let ye=0;ye<ce.count;ye+=3){let $=[0,1,2].map(ue=>new Xt(ce.getX(ye+ue),ce.getY(ye+ue),0).applyQuaternion(K).add(A));e.tri($[0],$[1],$[2],N)}},m=[];for(let A of qh){let C=o(A),I=new Xt(-Math.cos(C),-Math.sin(C),0),k=new Xt(Math.cos(C)*(Wt-.03),Math.sin(C)*(Wt-.03),A.z);p(k,I,A.r*1.32,A.r,Ie.paint),d(k.clone().addScaledVector(I,.03),I,A.r+.02,.06);let N=new ze(new rn(A.r,20),u);N.position.copy(k).addScaledVector(I,-.01),N.lookAt(k.clone().add(I)),f.push(N),m.push({c:k.clone(),n:I.clone().negate(),r:A.r,side:A.side})}{let A=new Fi;A.absarc(0,0,Wt+.02,0,Math.PI*2,!1);let C=new Ui;C.absarc(0,Mi.y,Mi.r,0,Math.PI*2,!0),A.holes.push(C);let I=new ji(A,40).toNonIndexed(),k=I.attributes.position;for(let Q=0;Q<k.count;Q+=3){let W=[0,1,2].map(K=>s(k.getX(Q+K),Math.max(Zn-.05,k.getY(Q+K)),Wn)),Z=(W[0].y+W[1].y+W[2].y)/3;e.tri(W[0],W[1],W[2],Z<-.55?12562572:Ie.paint)}d(s(0,Mi.y,Wn+.06),new Xt(0,0,1),Mi.r+.03,.1),d(s(0,Mi.y,Wn+.02),new Xt(0,0,1),Mi.r+.17,.05);let N=new ze(new rn(Mi.r,40),ws(8176868,.07));N.position.set(0,Mi.y,Wn-.01),f.push(N),m.push({c:s(0,Mi.y,Wn),n:new Xt(0,0,-1),r:Mi.r,front:!0})}{let A=new Fi;A.absarc(0,0,Wt+.02,0,Math.PI*2,!1);let C=new ji(A,40).toNonIndexed(),I=C.attributes.position;for(let k=0;k<I.count;k+=3){let N=[0,1,2].map(Q=>s(I.getX(k+Q),Math.max(Zn-.05,I.getY(k+Q)),Fn));e.tri(N[0],N[2],N[1],Ie.paint2)}e.shape("cyl",0,-.1,Fn-.12,.42,.24,.42,Ie.brass,[Math.PI/2,0,0]),e.shape("cyl",0,-.1,Fn-.25,.34,.04,.34,Ie.iron,[Math.PI/2,0,0]);for(let k=0;k<8;k++){let N=k/8*Math.PI*2;e.shape("ico",Math.cos(N)*.38,-.1+Math.sin(N)*.38,Fn-.25,.03,.03,.03,Ie.brassD)}e.box(.38,-.1,Fn-.3,.05,.25,.06,Ie.brass)}let v=t,x=[];for(let A of Zh){let C=new Fi;C.absarc(0,0,Wt+.02,0,Math.PI*2,!1);let I=new Ui;I.absarc(0,Bt.y,Bt.r,0,Math.PI*2,!0),C.holes.push(I);let k=new ji(C,36).toNonIndexed(),N=k.attributes.position;for(let Z of[-1,1])for(let K=0;K<N.count;K+=3){let ce=[0,1,2].map(ue=>s(N.getX(K+ue),Math.max(Zn-.05,N.getY(K+ue)),A+Z*.06)),ye=(ce[0].y+ce[1].y+ce[2].y)/3,$=ye<-.55?12167814:ye>1?Ie.paint2:Ie.paint;Z>0?e.tri(ce[0],ce[1],ce[2],$):e.tri(ce[0],ce[2],ce[1],$)}d(s(0,Bt.y,A-.08),new Xt(0,0,-1),Bt.r+.02,.09),d(s(0,Bt.y,A+.08),new Xt(0,0,1),Bt.r+.02,.09);let Q=new Ge,W=new Fe;W.shape("cyl",-Bt.r,0,0,Bt.r*.98,.08,Bt.r*.98,Ie.paint2,[Math.PI/2,0,0]),W.shape("cyl",-Bt.r,0,.05,Bt.r*.7,.03,Bt.r*.7,Ie.brassD,[Math.PI/2,0,0]),W.shape("cyl",-Bt.r,0,-.05,Bt.r*.7,.03,Bt.r*.7,Ie.brassD,[Math.PI/2,0,0]),W.box(-Bt.r,0,.09,.5,.05,.04,Ie.brass),W.box(-Bt.r,0,-.09,.5,.05,.04,Ie.brass);for(let Z=0;Z<10;Z++){let K=Z/10*Math.PI*2;W.shape("ico",-Bt.r+Math.cos(K)*Bt.r*.85,Math.sin(K)*Bt.r*.85,.05,.025,.025,.025,Ie.brass)}Q.add(W.mesh(t)),Q.position.set(Bt.r+.02,Bt.y,A+.12),Q.userData.open=A!==3,Q.rotation.y=Q.userData.open?-1.9:0,Q.userData.z=A,x.push(Q),i.add(Q)}n.torpedoDoor=x.find(A=>A.userData.z===3),e.box(0,-.85,-5.3,2.3,.6,.55,Ie.wood),e.orientedBox(s(0,-.5,-5.18),new Xt(1,0,0),new Xt(0,.8,.6).normalize(),new Xt(0,-.6,.8).normalize(),2.25,.32,.05,3095348),e.box(0,-.53,-5,2.3,.05,.12,Ie.brass);let g=Ga(128,128,(A,C,I)=>{A.fillStyle="#efe6cf",A.beginPath(),A.arc(64,64,62,0,7),A.fill(),A.strokeStyle="#2b2620",A.lineWidth=3;for(let k=0;k<=10;k++){let N=Math.PI*.75+k/10*Math.PI*1.5;A.beginPath(),A.moveTo(64+Math.cos(N)*46,64+Math.sin(N)*46),A.lineTo(64+Math.cos(N)*58,64+Math.sin(N)*58),A.stroke()}A.strokeStyle="#b43a2c",A.lineWidth=6,A.beginPath(),A.arc(64,64,52,Math.PI*1.95,Math.PI*2.25),A.stroke()},!1),y=new yt({map:g,roughness:.6,emissive:16769712,emissiveIntensity:.12,emissiveMap:g});n.needles=[];let E=(A,C,I,k)=>{let N=new Ge;N.position.set(A,C,I),N.rotation.x=-.65;let Q=new ze(new rn(k,20),y);Q.position.z=.012,N.add(Q);let W=new Fe;W.shape("cyl",0,0,0,k*1.15,.04,k*1.15,Ie.brass,[Math.PI/2,0,0]),N.add(W.mesh(t));let Z=new Ge;Z.position.z=.02;let K=new Fe;return K.box(0,k*.4,0,.012,k*.8,.006,1710618),K.shape("cyl",0,0,0,.018,.01,.018,Ie.red,[Math.PI/2,0,0]),Z.add(K.mesh(t)),N.add(Z),i.add(N),n.needles.push(Z),N};E(-.25,-.42,-5.22,.11),E(.05,-.42,-5.22,.11),E(-.85,-.47,-5.18,.08),E(.85,-.47,-5.18,.08),e.shape("cyl",-.55,-.4,-5.2,.1,.05,.1,Ie.brass,[-.65,0,0]),n.slotPos=s(-.55,-.36,-5.17),n.slotLens=new ze(new rn(.08,16),new rt({color:16724016,transparent:!0,opacity:.85})),n.slotLens.position.set(-.55,-.37,-5.18),n.slotLens.rotation.x=-.65,n.slotLens.visible=!1,i.add(n.slotLens),e.box(.55,-.44,-5.2,.24,.05,.12,Ie.iron),n.blinkLever=new Ge,n.blinkLever.position.set(.55,-.42,-5.2);{let A=new Fe;A.box(0,.08,0,.025,.16,.025,Ie.brass),A.shape("sphere",0,.17,0,.035,.035,.035,Ie.red),n.blinkLever.add(A.mesh(t))}i.add(n.blinkLever),n.blinkPos=s(.55,-.3,-5.18);for(let A=0;A<3;A++)e.shape("ico",.47+A*.08,-.4,-5.27,.015,.015,.015,15262416);n.lightSwitch=new Ge,n.lightSwitch.position.set(.3,-.45,-5.15);{let A=new Fe;A.box(0,.05,0,.03,.1,.03,Ie.white),n.lightSwitch.add(A.mesh(t))}i.add(n.lightSwitch),n.lightPos=s(.3,-.38,-5.12),n.lightLamp=new ze(new an(.02,8,6),ai(9240476)),n.lightLamp.position.set(.3,-.42,-5.23),i.add(n.lightLamp),e.box(0,-.78,-4.3,.62,.12,.55,Ie.leather),e.box(0,-.98,-4.3,.12,.3,.12,Ie.iron),e.box(0,-.35,-3.98,.6,.75,.1,Ie.leather,[.15,0,0]),e.box(-.36,-.62,-4.3,.08,.06,.45,Ie.woodL),e.box(.36,-.62,-4.3,.08,.06,.45,Ie.woodL),n.seatPos=s(0,-.6,-4.3),n.standLever=new Ge,n.standLever.position.set(.48,-.6,-4.85);{let A=new Fe;A.box(0,.07,0,.02,.14,.02,Ie.brass),A.shape("sphere",0,.15,0,.03,.03,.03,2763306),n.standLever.add(A.mesh(t))}i.add(n.standLever),n.standPos=s(.48,-.47,-4.85),e.box(.48,-.66,-4.85,.1,.04,.1,Ie.iron),e.beam(s(-.85,1.6,-4.9),s(-.85,.65,-4.9),.06,Ie.brass),e.beam(s(-.85,.65,-4.9),s(-.72,.42,-4.9),.06,Ie.brass),e.shape("cone",-.7,.38,-4.9,.11,.16,.11,Ie.brass,[Math.PI,0,0]),n.tubePos=s(-.7,.36,-4.9),e.shape("cyl",.95,.75,-4.9,.13,.04,.13,Ie.brass,[0,0,Math.PI/2-.3]),n.alarmLamps=[];for(let A of[-4.5,1.5]){e.shape("cyl",0,1.55,A,.07,.05,.07,Ie.iron);let C=new ze(new an(.06,10,6),new rt({color:4198416}));C.position.set(0,1.48,A),i.add(C),n.alarmLamps.push(C)}e.box(1.12,-.05,-1.6,.36,.04,2.2,Ie.woodL),e.box(1.12,.55,-1.6,.36,.04,2.2,Ie.woodL),e.box(1.12,-.6,-1.6,.36,.04,2.2,Ie.woodL);for(let A of[-2.68,-.52])e.box(1.12,0,A,.36,1.2,.04,Ie.wood);n.lenses={};let M={red:16722474,green:3538810,blue:3833087};[["red",-2.2],["green",-1.6],["blue",-1]].forEach(([A,C])=>{let I=new Ge;I.position.set(1.05,.12,C);let k=new Fe;k.shape("cyl",0,0,0,.1,.03,.1,Ie.brass,[0,0,Math.PI/2]),k.box(.02,-.11,0,.12,.03,.1,Ie.iron),I.add(k.mesh(t));let N=new ze(new rn(.085,16),new rt({color:M[A],transparent:!0,opacity:.8,side:Et}));N.rotation.y=-Math.PI/2,N.position.x=-.017,I.add(N),i.add(I),n.lenses[A]=I}),n.lensCol=M;let P=ws(12576472,.3),R=new Fe;for(let A=0;A<7;A++){let C=-2.5+A*.32,I=A%2?.7:-.45,k=new ze(new Nn(.09,.09,.22,10),P);k.position.set(1.12,I+.11,C),i.add(k),R.shape("cyl",1.12,I+.235,C,.095,.03,.095,Ie.brassD),R.shape("ico",1.12,I+.08,C,.05,.06,.05,[14191210,15124640,10119871,13126218,8372128,14721104,12558560][A])}i.add(R.mesh(t)),e.box(-1,-.32,-1.6,.5,.05,1.5,Ie.woodL),e.box(-1,-.75,-2.25,.4,.8,.05,Ie.wood),e.box(-1,-.75,-.95,.4,.8,.05,Ie.wood),e.box(-.98,-.27,-2,.24,.05,.32,2968171,.1),e.box(-.98,-.243,-2,.22,.01,.3,15260864),e.box(-.99,-.278,-1.15,.2,.02,.27,14272412,[0,.25,0]),e.box(-.96,-.27,-1.18,.18,.01,.24,13351049,[0,-.1,0]),n.bookPos=s(-.98,-.24,-2),n.logPos=s(-.97,-.26,-1.15),e.shape("cyl",-1.12,-.2,-1.6,.04,.2,.04,Ie.brass),e.shape("cone",-1.05,-.02,-1.6,.12,.12,.12,3103290),n.chest=new Ge,n.chest.position.set(.62,Zn+.18,-.55),n.chest.visible=!1;{let A=new Fe;A.box(0,0,0,.5,.32,.36,5911576),A.box(0,.19,0,.52,.08,.38,4860434);for(let C of[-.2,0,.2])A.box(C,.04,0,.04,.42,.39,13936192);A.box(0,.05,.19,.08,.1,.02,15253584),n.chest.add(A.mesh(t))}i.add(n.chest),e.shape("cyl",.75,.95,1.5,.42,2.4,.42,4868678,[Math.PI/2,0,0]);for(let A=.5;A<=2.6;A+=.35)e.shape("cyl",.75,.95,A,.46,.05,.46,Ie.brassD,[Math.PI/2,0,0]);n.flywheel=new Ge,n.flywheel.position.set(-.95,.85,2.55);{let A=new Fe;A.shape("cyl",0,0,0,.42,.08,.42,Ie.iron,[0,0,Math.PI/2]);for(let C=0;C<6;C++){let I=C/6*Math.PI*2;A.box(0,Math.cos(I)*.22,Math.sin(I)*.22,.1,.06,.06,Ie.brass,[I,0,0])}n.flywheel.add(A.mesh(t))}i.add(n.flywheel),n.valves=[],n.therms=[],n.valveLamps=[],[.75,1.45,2.15].forEach((A,C)=>{e.beam(s(1.35,-.1,A),s(1.08,-.1,A),.09,Ie.copper),e.beam(s(1.35,-.1,A),s(1.35,-1.1,A),.09,Ie.copper);let I=new Ge;I.position.set(.98,-.1,A);let k=new Fe,N=14;for(let Z=0;Z<N;Z++){let K=Z/N*Math.PI*2,ce=(Z+1)/N*Math.PI*2;k.beam(s(0,Math.cos(K)*.17,Math.sin(K)*.17),s(0,Math.cos(ce)*.17,Math.sin(ce)*.17),.035,C===2?2845616:11549226,new Xt(1,0,0))}for(let Z=0;Z<3;Z++){let K=Z/3*Math.PI*2;k.beam(s(0,0,0),s(0,Math.cos(K)*.17,Math.sin(K)*.17),.025,Ie.brass,new Xt(1,0,0))}k.shape("cyl",.02,0,0,.04,.06,.04,Ie.brass,[0,0,Math.PI/2]),I.add(k.mesh(t)),i.add(I),n.valves.push(I),e.box(1.2,.35,A,.04,.36,.08,Ie.white),e.shape("sphere",1.18,.15,A,.035,.035,.035,Ie.white);let Q=new ze(new gi(.02,.32,.03),new rt({color:3833087}));Q.geometry.translate(0,.16,0),Q.position.set(1.17,.18,A),i.add(Q),n.therms.push(Q);let W=new ze(new an(.025,8,6),ai(4259696));W.position.set(1.16,.12,A+.12),i.add(W),n.valveLamps.push(W)}),n.valvePos=[.75,1.45,2.15].map(A=>s(.98,-.1,A)),[.75,1.45,2.15].forEach((A,C)=>{for(let I=0;I<=C;I++)e.shape("ico",1.17,.62,A-.05*C+I*.1,.02,.02,.02,Ie.white)});let _=Ga(512,320,(A,C,I)=>{A.fillStyle="#e8dfc6",A.fillRect(0,0,C,I),A.strokeStyle="#5a4a38",A.lineWidth=6,A.strokeRect(8,8,C-16,I-16),A.fillStyle="#c9bc9a",A.strokeStyle="#3a3028",A.lineWidth=4,A.beginPath(),A.ellipse(256,168,64,120,0,0,7),A.fill(),A.stroke(),A.fillStyle="#3a3028",A.font="bold 30px sans-serif",A.textAlign="center",A.fillText("\u25B2",256,70);let k=(N,Q,W,Z,K)=>{A.strokeStyle=K,A.lineWidth=10,A.beginPath(),A.moveTo(N,Q),A.lineTo(W,Z),A.stroke()};k(192,168,70,168,"#b03a2a"),k(320,168,442,168,"#b03a2a"),k(256,290,256,250,"#2b6bb0"),A.fillStyle="#3a3028",A.font="bold 26px sans-serif",A.fillText("1",50,160),A.fillText("2",462,160),A.fillText("3",296,300),A.font="22px sans-serif",A.fillText("\u25CF",50,200),A.fillText("\u25CF\u25CF",462,200),A.fillText("\u25CF\u25CF\u25CF",330,270),A.fillStyle="#b03a2a",A.font="bold 22px sans-serif",A.fillText("PORT",64,230),A.fillText("STBD",446,230),A.fillText("KEEL",256,238)},!1),S=new ze(new An(.72,.45),new yt({map:_,roughness:.8}));S.position.set(-1.32,.3,1),S.rotation.y=Math.PI/2-.08,i.add(S),e.box(-1.34,.3,1,.02,.5,.77,Ie.wood,[0,-.08,0]),e.box(.95,-.55,2.7,.2,.3,.18,Ie.iron),n.restart=new Ge,n.restart.position.set(.95,-.4,2.7);{let A=new Fe;A.box(0,.22,0,.04,.44,.04,Ie.brass),A.shape("sphere",0,.45,0,.055,.055,.055,Ie.red),n.restart.add(A.mesh(t))}n.restart.rotation.z=.5,i.add(n.restart),n.restartPos=s(.85,-.05,2.7),n.torps=[];for(let A of[-1,1])for(let C of[-.55,.05]){e.box(A*.95,C-.17,4.4,.35,.04,2.2,Ie.iron);let I=new Fe;I.shape("cyl",0,0,0,.13,1.8,.13,7040611,[Math.PI/2,0,0]),I.shape("cone",0,0,-1.05,.13,.3,.13,9409156,[-Math.PI/2,0,0]),I.box(0,.12,.85,.02,.15,.12,3816500),I.box(.12,0,.85,.15,.02,.12,3816500);let k=I.mesh(t);k.position.set(A*.95,C,4.4),i.add(k),n.torps.push(k)}{let A=new Fe;A.shape("cyl",0,0,0,.13,1.8,.13,15262416,[Math.PI/2,0,0]),A.shape("cone",0,0,-1.05,.13,.3,.13,11549226,[-Math.PI/2,0,0]),A.shape("cyl",0,0,-.4,.135,.12,.135,11549226,[Math.PI/2,0,0]);let C=A.mesh(t);C.position.set(.95,.6,4.4),i.add(C),n.torps.push(C),e.box(.95,.43,4.4,.35,.04,2.2,Ie.iron)}n.rackPos=s(.8,-.1,4),n.loadLamp=new ze(new an(.04,8,6),new rt({color:4198416})),n.loadLamp.position.set(.3,.45,Fn-.08),i.add(n.loadLamp);let F=e.mesh(t);i.add(F);for(let A of f)i.add(A);let U=[],B=ai(16766362);for(let A of[-4.2,-1.5,1.6,4.4]){let C=new Gn(16756842,2.4,5.5,1.6);C.position.set(0,1.25,A),i.add(C),U.push(C);let I=new ze(new an(.06,8,6),B);I.position.set(0,1.4,A),i.add(I);let k=new Fe;for(let N=0;N<4;N++){let Q=N/4*Math.PI*2;k.beam(s(Math.cos(Q)*.09,1.52,A+Math.sin(Q)*.09),s(Math.cos(Q)*.09,1.33,A+Math.sin(Q)*.09),.012,Ie.brass)}i.add(k.mesh(t))}let h=new Gn(16722458,0,7,1.4);return h.position.set(0,1,-1.5),i.add(h),{group:i,parts:n,windows:m,lights:U,alarm:h,hatchDoors:x}}function $h(i,e,t){for(let n of i.windows){let s=t.dot(n.n);if(s<=.05)continue;let r=n.c.clone().sub(e).dot(n.n)/s;if(r<=0)continue;if(e.clone().addScaledVector(t,r).distanceTo(n.c)<n.r*.95)return!0}return!1}function Cf(i,e){i.x=Math.max(-.92,Math.min(.92,i.x)),i.z=Math.max(Wn+.65,Math.min(Fn-.45,i.z));for(let r of Zh){if(r===3&&!e){i.z>r-.32&&(i.z=r-.32);continue}if(Math.abs(i.z-r)<.3&&Math.abs(i.x)>.38){let o=i.z-r;Math.abs(i.x)-.38<.3-Math.abs(o)?i.x=Math.sign(i.x)*.38:i.z=r+Math.sign(o||1)*.3}}let n=i.x,s=i.z+4.3;return Math.abs(n)<.5&&Math.abs(s)<.42&&(Math.abs(n)/.5>Math.abs(s)/.42?i.x=Math.sign(n)*.5:i.z=-4.3+Math.sign(s||1)*.42),i.z<-5&&(i.z=-5),i.z>-2.4&&i.z<-.8&&i.x<-.6&&(i.x=-.6),i.z>-2.7&&i.z<-.5&&i.x>.72&&(i.x=.72),i.z>.4&&i.z<2.5&&i.x>.66&&(i.x=.66),i.z>3.2&&Math.abs(i.x)>.62&&(i.x=Math.sign(i.x)*.62),i}var Mt=V,oi=Et,Ut=Ot({side:oi,roughness:.75}),Oe=(i,e,t)=>new Mt(i,e,t),ln=Math.PI*2,cn={on:!1,toSub:new lt,toWorld:new lt,r:1.7,z0:-4.4,z1:4.6},Es=new Mt;function Jh(i,e,t,n){Es.copy(e).applyMatrix4(i.matrixWorld).applyMatrix4(cn.toSub);let s=Math.max(cn.z0,Math.min(cn.z1,Es.z)),r=Es.x,a=Es.y,o=Es.z-s,l=Math.hypot(r,a,o),c=cn.r+t;return l>=c?!1:(l<1e-4&&(r=0,a=1,o=0,l=1),Es.set(r/l*c,a/l*c,s+o/l*c).applyMatrix4(cn.toWorld).applyMatrix4(n),e.copy(Es),!0)}var Pf=new lt,Kh=i=>(i.updateMatrixWorld(!0),Pf.copy(i.matrixWorld).invert(),Pf);function hn(i,e,t,n,s){return{id:i,obj:e,r:t,glow:n,update:s||(()=>{}),at:()=>e.getWorldPosition(new Mt),home:e.position.clone()}}function cc(i,e,t,n,s,r){if(new Mt().subVectors(n,t).cross(new Mt().subVectors(e,t)).y<0){let l=t;t=n,n=l}i.tri(e,t,n,s);let o=new Mt(0,-.02,0);i.tri(e.clone().add(o),n.clone().add(o),t.clone().add(o),r)}var uc=class{constructor(e=600){this.pts=[],this.max=e}push(e){let t=this.pts[0];if(t&&t.distanceToSquared(e)<.0025){t.copy(e);return}this.pts.unshift(e.clone()),this.pts.length>this.max&&this.pts.pop()}sample(e,t,n){let s=this.pts;if(s.length<2){t.copy(s[0]||t),n.set(0,0,-1);return}let r=0;for(let a=0;a<s.length-1;a++){let o=s[a].distanceTo(s[a+1]);if(r+o>=e||a===s.length-2){let l=o>1e-6?Math.min(1,(e-r)/o):0;t.lerpVectors(s[a],s[a+1],l),n.subVectors(s[a],s[a+1]).normalize();return}r+=o}}},py=new yt({color:14216959,transparent:!0,opacity:.42,emissive:8370400,emissiveIntensity:.45,roughness:.3,depthWrite:!1,side:oi,flatShading:!0});function If(i,e=1){let t=Zt(e),n=new Ge;n.position.copy(i);let s=new ze(new an(.55,12,5,0,ln,0,Math.PI/2),py);s.scale.y=.55,n.add(s);let r=new Fe;for(let c=0;c<4;c++){let u=c/4*ln+.4;r.shape("ico",Math.cos(u)*.17,.08,Math.sin(u)*.17,.11,.03,.11,15769800)}for(let c=0;c<4;c++){let u=c/4*ln;r.shape("cone",Math.cos(u)*.08,-.25,Math.sin(u)*.08,.06,.5,.06,16052479,[Math.PI,0,0])}for(let c=0;c<20;c++){let u=c/20*ln;r.beam(Oe(Math.cos(u)*.53,0,Math.sin(u)*.53),Oe(Math.cos(u)*.5,-.55-t()*.3,Math.sin(u)*.5),.012,14676223)}let a=r.mesh(new yt({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.75,emissive:8405088,emissiveIntensity:.4,depthWrite:!1,side:oi}));n.add(a);let o=t()*ln,l=.6+t()*.5;return hn("jelly",n,.9,!1,c=>{let u=Math.sin(c*1.9+o);s.scale.set(1+u*.1,.55*(1-u*.16),1+u*.1),a.scale.set(1+u*.06,1-u*.08,1+u*.06),n.position.y=i.y+Math.sin(c*.35*l+o)*1.2,n.position.x=i.x+Math.sin(c*.13+o)*.8,n.rotation.y=c*.1+o})}var my=(()=>{let i=new Fe;return i.shape("cone",0,0,-.07,.045,.14,.032,11912918,[-Math.PI/2,0,0]),i.shape("cone",0,0,.07,.045,.14,.032,9085110,[Math.PI/2,0,0]),i.tri(Oe(0,0,.13),Oe(0,.06,.2),Oe(0,-.06,.2),8229802),i.geometry()})();function Lf(i,e=240,t=3){let n=Zt(t),s=new Ge;s.position.copy(i);let r=new $i(my,new yt({vertexColors:!0,flatShading:!0,metalness:.35,roughness:.3,side:oi}),e);r.frustumCulled=!1;let a=[];for(let d=0;d<e;d++)a.push({r:1+n()*3.2,w:.7+n()*.35,ph:n()*ln,y:(n()-.5)*2.6,s:.8+n()*.5});s.add(r);let o=new lt,l=new Nt,c=new En,u=new Mt,f=new Mt;return hn("sardine",s,3.5,!1,d=>{s.rotation.y=Math.sin(d*.1)*.6;let p=cn.on&&s.visible?Kh(s):null;for(let m=0;m<e;m++){let v=a[m],x=d*v.w+v.ph;u.set(Math.cos(x)*v.r,v.y+Math.sin(x*2+v.ph)*.35,Math.sin(x)*v.r*.8),p&&Jh(s,u,.2,p),c.set(0,-x+Math.PI,Math.sin(x*6+v.ph)*.2),l.setFromEuler(c),f.setScalar(v.s*1.6),o.compose(u,l,f),r.setMatrixAt(m,o)}r.instanceMatrix.needsUpdate=!0})}function Df(i){let e=new Ge;e.position.copy(i);let t=2503485,n=15265007,s=new Fe,r=Oe(0,.05,-1.1),a=Oe(-.62,0,-.35),o=Oe(.62,0,-.35),l=Oe(0,.02,.95),c=Oe(0,.28,-.25);for(let[d,p]of[[r,a],[a,l],[l,o],[o,r]])cc(s,c,d,p,t,n);cc(s,r,a,o,t,n),s.box(-.32,-.04,-1.18,.1,.12,.36,t,[0,.25,0]),s.box(.32,-.04,-1.18,.1,.12,.36,t,[0,-.25,0]),s.beam(Oe(0,.02,.9),Oe(0,.06,2.4),.04,t),e.add(s.mesh(Ut));let u=[-1,1].map(d=>{let p=new Ge;p.position.set(d*.58,.01,0);let m=new Fe,v=Oe(0,0,-.75),x=Oe(0,0,.8),g=Oe(d*2,0,.35),y=Oe(d*1.2,.02,-.25);return cc(m,v,y,x,t,n),cc(m,y,g,x,t,n),p.add(m.mesh(Ut)),e.add(p),p});return e.scale.setScalar(1.25),hn("manta",e,2.6,!1,d=>{let p=Math.sin(d*1.25);u[0].rotation.z=-p*.45,u[1].rotation.z=p*.45,e.children[0].position.y=-p*.06})}function Nf(i){let e=new Ge;e.position.copy(i);let t=new Fe;t.shape("dome",0,0,0,.62,.34,.82,6122042,0,.15);for(let s=0;s<5;s++)t.shape("ico",0,.3,-.45+s*.22,.14,.05,.12,8026690);for(let s=0;s<4;s++)for(let r of[-1,1])t.shape("ico",r*.34,.2,-.36+s*.24,.13,.05,.11,7039546);t.shape("cyl",0,-.03,0,.6,.06,.8,14207120),t.shape("ico1",0,.02,-.98,.2,.16,.24,9079386),t.shape("ico",.1,.07,-1.08,.03,.03,.03,1118481),t.shape("ico",-.1,.07,-1.08,.03,.03,.03,1118481),e.add(t.mesh(Ut));let n=[];for(let[s,r,a]of[[-1,-.45,.95],[1,-.45,.95],[-1,.55,.38],[1,.55,.38]]){let o=new Ge;o.position.set(s*.5,-.02,r);let l=new Fe;l.orientedBox(Oe(s*a/2,0,a*.15),new Mt(1,0,0),new Mt(0,1,0),new Mt(0,0,1),a,.05,a*.32,8226384),o.add(l.mesh(Ut)),e.add(o),n.push({f:o,s,front:r<0})}return e.scale.setScalar(1.1),hn("turtle",e,1.3,!1,s=>{let r=Math.sin(s*1.1);for(let a of n)a.f.rotation.z=a.s*(a.front?r*.55:r*.2),a.f.rotation.y=a.s*(a.front?r*.3:0)})}function Qh(i,e=140,t=5){let n=Zt(t),s=new Ge;s.position.copy(i);let r=new Float32Array(e*3),a=[];for(let p=0;p<e;p++){let m=Oe((n()-.5)*9,(n()-.5)*5,(n()-.5)*9);a.push({p:m,ph:n()*ln})}let o=new Tt;o.setAttribute("position",new pn(r,3));let l=new mi({color:5223679,size:.16,transparent:!0,opacity:.95,blending:Vt,depthWrite:!1}),c=new Di(o,l);c.frustumCulled=!1,s.add(c);let u=new Fe;for(let p=0;p<18;p++){let m=a[p].p;u.shape("cone",m.x,m.y,m.z+.05,.03,.12,.03,10113136,[Math.PI/2,0,0])}let f=u.mesh(Ut);s.add(f);let d=new Mt;return hn("firefly",s,3.5,!0,p=>{s.rotation.y=p*.05;let m=cn.on&&s.visible?Kh(s):null;for(let v=0;v<e;v++){let x=a[v];d.set(x.p.x+Math.sin(p*.4+x.ph)*.3,x.p.y+Math.sin(p*.7+x.ph*2)*.25,x.p.z+Math.cos(p*.35+x.ph)*.3),m&&Jh(s,d,.25,m),r[v*3]=d.x,r[v*3+1]=d.y,r[v*3+2]=d.z}o.attributes.position.needsUpdate=!0,l.opacity=.55+.45*Math.abs(Math.sin(p*2.3))})}function Uf(i){let e=new Ge;e.position.copy(i);let t=new Fe;t.shape("cone",0,0,-.05,.13,.5,.16,3812390,[-Math.PI/2,0,0]),t.shape("cone",0,0,.4,.13,.5,.16,2958368,[Math.PI/2,0,0]),t.tri(Oe(0,0,.62),Oe(0,.16,.82),Oe(0,-.16,.82),5915704);for(let r of[-1,1])t.tri(Oe(r*.12,-.03,0),Oe(r*.42,-.06,.18),Oe(r*.14,-.05,.2),6969936);t.shape("ico",0,-.02,-.34,.06,.05,.08,2760732),e.add(t.mesh(Ut));let n=new Fe;for(let r of[-1,1])n.shape("cyl",r*.05,.08,-.12,.04,.13,.04,5439354);e.add(n.mesh(new rt({vertexColors:!0})));let s=new ze(new an(.16,10,6,0,ln,0,Math.PI/2),ws(13169919,.3,{emissive:2113616,emissiveIntensity:.4,side:oi}));return s.position.set(0,.06,-.15),s.scale.set(.9,1.1,1.4),e.add(s),e.scale.setScalar(1.8),hn("barreleye",e,.9,!0,r=>{e.children[0].rotation.y=Math.sin(r*3)*.05})}function Ff(i,e,t,n=9){let s=Zt(n),r=new Ge;r.position.copy(i.p),r.quaternion.setFromRotationMatrix(new lt().makeBasis(i.r,i.u,i.t.clone().negate()));let a=[],o=15,l=26,c=new Gt(.16,0),u=new rt({color:6160304,transparent:!0,opacity:.75,blending:Vt,depthWrite:!1}),f=new $i(c,u,o*l);f.frustumCulled=!1,r.add(f);let d=new Fe;for(let E=0;E<o;E++){let M=-e/2+(E+.5)*e/o+(s()-.5)*.5;a.push({x:M,ph:s()*ln,top:t*(.55+s()*.35),len:t*(.75+s()*.2)})}let p=new ze(new Tt,new rt({color:2787952,transparent:!0,opacity:.5,blending:Vt,depthWrite:!1}));p.frustumCulled=!1,r.add(p);let m=new lt,v=new Nt,x=new Mt,g=new Mt,y=hn("siph",r,Math.max(e,t)*.35,!0);return y.open=0,y.dim=0,y.pulse=1,y.update=(E,M)=>{let P=0,R=[],_=y.dim>0?.15:.55+.45*(Math.sin(E*ln*2.2)>0?1:.15);u.color.setRGB(.16*_,.95*_,.62*_);for(let F of a){let B=(F.x<0?-1:1)*(e/2+1.5);for(let h=0;h<l;h++){let A=h/(l-1),C=Math.sin(E*.6+F.ph+A*3)*.35*A,I=F.x+(B-F.x)*y.open*(.6+.4*A)+C,k=F.top-A*F.len;x.set(I,k,Math.sin(E*.4+F.ph+A*2)*.3),g.setScalar(.7+.5*Math.abs(Math.sin(h*1.7+F.ph))),m.compose(x,v,g),f.setMatrixAt(P++,m),h>0,R.push(x.clone())}}f.instanceMatrix.needsUpdate=!0;let S=[];for(let F=0;F<a.length;F++)for(let U=0;U<l-1;U++){let B=R[F*l+U],h=R[F*l+U+1];S.push(B.x-.015,B.y,B.z,B.x+.015,B.y,B.z,h.x,h.y,h.z)}p.geometry.setAttribute("position",new st(S,3)),y.dim>0&&(y.dim-=M)},y}function jh(i,e,t,n,s=!1){let r=new Ge,a=[];for(let f=0;f<e;f++){let d=new Ge;d.add(n(f,e)),r.add(d),a.push(d)}let o=new uc(400),l=hn(i,r,t*e*.35,s);l.trail=o,l.parts=a,l.head=new Mt;let c=new Mt,u=new Mt;return l.place=f=>{l.head.copy(f),o.push(f);let d=cn.on&&r.visible?Kh(r):null;for(let p=0;p<e;p++)o.sample(p*t,c,u),d&&Jh(r,c,.55,d),a[p].position.copy(c),Ts(a[p],u)},l.at=()=>a[Math.floor(e*.3)].getWorldPosition(new Mt),l}function Of(){return jh("frill",12,.24,(i,e)=>{let t=new Fe,n=i/e,s=.16*(1-n*.75);if(t.shape("cyl",0,0,0,s,.28,s*1.1,4863014,[Math.PI/2,0,0]),i===0&&(t.shape("cone",0,0,-.22,s,.22,s*.8,5652526,[-Math.PI/2,0,0]),t.shape("ico",.1,.05,-.15,.03,.03,.03,10477823),t.shape("ico",-.1,.05,-.15,.03,.03,.03,10477823)),i===1)for(let r=0;r<6;r++){let a=r/6*ln;t.shape("ico",Math.cos(a)*s*1.1,Math.sin(a)*s*1.1,0,.06,.06,.03,8014394)}if(i===e-2&&t.tri(Oe(0,0,-.1),Oe(0,.2,.2),Oe(0,-.12,.2),3811872),i===4)for(let r of[-1,1])t.tri(Oe(r*.1,-.05,-.1),Oe(r*.3,-.12,.1),Oe(r*.1,-.08,.12),4863014);return t.mesh(Ut)})}function Bf(){let i=jh("gulper",16,.28,(e,t)=>{let n=new Fe,s=e/t;if(e===0)return n.shape("cone",0,-.12,-.1,.42,.7,.32,1315860,[-Math.PI/2,0,0]),n.shape("ico",0,.12,-.25,.14,.08,.32,1907997),n.shape("ico",0,.16,-.42,.025,.025,.025,7327999),n.mesh(Ut);let r=.09*(1-s*.9)+.01;if(n.shape("cyl",0,0,0,r,.3,r,1447446,[Math.PI/2,0,0]),e===t-1){let a=new ze(new Gt(.07,0),ai(16732064));a.position.z=.15;let o=new Ge;return o.add(n.mesh(Ut),a),o}return n.mesh(Ut)},!0);return i.r=1.4,i}function zf(){return jh("sleeper",8,.62,(i,e)=>{let t=new Fe,n=i/e,s=.55*Math.sin(Math.PI*(.18+n*.8))+.05;if(t.shape("cyl",0,0,0,s,.66,s*1.05,3817024,[Math.PI/2,0,0],.1),i===0&&(t.shape("cone",0,-.02,-.4,s*.95,.5,s*.9,4212298,[-Math.PI/2,0,0]),t.shape("ico",.22,.08,-.35,.04,.04,.04,9089216),t.shape("ico",-.22,.08,-.35,.04,.04,.04,9089216)),i===2)for(let r of[-1,1])t.tri(Oe(r*s*.8,-s*.5,-.2),Oe(r*(s+.6),-s*.9,.3),Oe(r*s*.8,-s*.6,.3),3422266);return i===3&&t.tri(Oe(0,s,-.2),Oe(0,s+.35,.15),Oe(0,s,.3),3422266),i===e-1&&t.tri(Oe(0,0,-.2),Oe(0,.9,.5),Oe(0,-.5,.35),3422266),t.mesh(Ut)})}function kf(i){let e=new Ge,t=5904932,n=7480880,s=14195338,r=new rt({color:16734858,transparent:!0,opacity:.9,blending:Vt,depthWrite:!1}),a=new Fe,o=new Fe,l=new Mt().subVectors(i.back,i.head),c=l.length();l.normalize();let u=new Mt().crossVectors(l,new Mt(0,1,0)).normalize(),f=new Mt().crossVectors(u,l).normalize(),d=K=>K<.1?2.6+K*6:3.2*Math.sin(Math.PI*(.25+K*.75))+.25,p=14,m=16,v=K=>{let ce=K/m,ye=i.head.clone().addScaledVector(l,2.2+ce*(c-2.2)),$=d(ce);return Array.from({length:p},(ue,me)=>{let Be=me/p*ln;return ye.clone().addScaledVector(u,Math.cos(Be)*$*1.05).addScaledVector(f,Math.sin(Be)*$*.85)})},x=Zt(77);for(let K=0;K<m;K++){let ce=v(K),ye=v(K+1);for(let $=0;$<p;$++){let ue=($+1)%p;if(a.quad(ce[$],ye[$],ye[ue],ce[ue],(K+$)%3?t:n),x()<.35){let me=ce[$].clone().lerp(ye[ue],.5);o.shape("ico",me.x,me.y,me.z,.22,.22,.22,16777215)}}}let g=i.back.clone();for(let K of[-1,1])a.tri(g.clone().addScaledVector(l,-4),g.clone().addScaledVector(u,K*4.5).addScaledVector(l,-1),g.clone().addScaledVector(l,.8),n);a.shape("ico1",i.head.x,i.head.y,i.head.z,2.7,2.3,2.7,t,0,.1),e.add(a.mesh(Ut));let y=new Ge;y.position.copy(i.head).addScaledVector(i.eyeDir,2.75).addScaledVector(l,-.5),y.lookAt(y.position.clone().add(i.eyeDir));let E=new Fe;E.shape("ico1",0,0,-.1,1.25,1.25,.5,3804692),y.add(E.mesh(Ut));let M=new Ge;y.add(M);let P=new ze(new rn(.82,24),new rt({color:16757575}));P.position.z=.55,M.add(P);let R=new ze(new gs(.55,.82,24),new rt({color:16769162,transparent:!0,opacity:.6,blending:Vt,depthWrite:!1}));R.position.z=.6,M.add(R);let _=new ze(new rn(.42,20),new rt({color:328195}));_.position.z=.64,_.scale.y=1.25,M.add(_);let S=new ze(new rn(.08,8),new rt({color:16777215}));S.position.set(.18,.2,.68),M.add(S);let F=new an(1,16,6,0,ln,0,Math.PI/2),U=Ot({side:oi,color:6955056}),B=new ze(F,new yt({color:6955568,flatShading:!0,side:oi,roughness:.7})),h=new ze(F,B.material);B.scale.set(1,1,.75),h.scale.set(1,1,.75);let A=new Ge,C=new Ge;A.add(B),C.add(h),h.rotation.x=Math.PI,y.add(A,C),B.rotation.x=0,e.add(y);let I=[],k=new Fe;for(let[K,ce,ye]of i.arms){let $=new Qi(K,ce.clone().multiplyScalar(2).sub(K.clone().add(ye).multiplyScalar(.5)),ye),ue=26;for(let me=0;me<ue;me++){let Be=$.getPoint(me/ue),Me=$.getPoint((me+1)/ue),Qe=me/ue,pt=.75*(1-Qe*.7)+.12;k.beam(Be,Me,pt*1.5,me%2?t:n);let $e=new Mt(0,-1,0);me%2===0&&k.shape("ico",(Be.x+Me.x)/2+$e.x*pt*.7,(Be.y+Me.y)/2-pt*.75,(Be.z+Me.z)/2,pt*.3,pt*.18,pt*.3,s),me%3===1&&o.shape("ico",Be.x,Be.y+pt*.7,Be.z,.16,.16,.16,16777215),I.push({p:Be.clone().lerp(Me,.5),r:pt*.95+.25})}}let N=k.mesh(Ut);e.add(N);let Q=o.mesh(r);e.add(Q);let W=hn("colossal",e,3.5,!0);W.eye=y,W.eyeOpen=0,W.lookAt=null,W.armSegs=I,W.flash=0,W.wake=0,W.at=()=>y.getWorldPosition(new Mt),W.r=1.6;let Z=new Mt;return W.update=(K,ce)=>{let ye=W.eyeOpen;A.rotation.x=-ye*1,C.rotation.x=ye*1,M.visible=ye>.03,W.lookAt&&(Z.copy(W.lookAt),y.worldToLocal(Z),Z.normalize(),M.rotation.y+=(Math.atan2(Z.x,Z.z)*.6-M.rotation.y)*Math.min(1,ce*3),M.rotation.x+=(-Math.asin(Math.max(-1,Math.min(1,Z.y)))*.6-M.rotation.x)*Math.min(1,ce*3)),_.scale.x=1-ye*.15+Math.sin(K*.7)*.05;let $=.25+.15*Math.sin(K*.6)+W.wake*.5,ue=Math.max(0,W.flash);r.color.setRGB(1*($+ue*2),.35*($+ue*2),.55*($+ue*2.5)),W.flash>0&&(W.flash-=ce*.8),N.position.y=Math.sin(K*.25)*.15+(W.flash>0?Math.sin(K*30)*.2:0)},W}function Hf(i){let e=new Ge;e.position.copy(i);let t=new Fe;t.shape("dome",0,0,0,.35,.42,.35,15764042,0,.08);for(let s=0;s<8;s++){let r=s/8*ln;t.tri(Oe(0,0,0),Oe(Math.cos(r)*.45,-.22,Math.sin(r)*.45),Oe(Math.cos(r+.4)*.45,-.22,Math.sin(r+.4)*.45),16162928)}t.shape("ico",.15,.18,-.25,.05,.05,.05,1708048),t.shape("ico",-.15,.18,-.25,.05,.05,.05,1708048),e.add(t.mesh(Ut));let n=[-1,1].map(s=>{let r=new Ge;r.position.set(s*.3,.3,0);let a=new Fe;return a.shape("ico",s*.14,0,0,.16,.03,.1,16162928),r.add(a.mesh(Ut)),e.add(r),{e:r,s}});return e.scale.setScalar(1.6),hn("dumbo",e,.9,!1,s=>{for(let r of n)r.e.rotation.z=r.s*Math.sin(s*3.5)*.5;e.position.y=i.y+Math.sin(s*.8)*.4,e.rotation.y=Math.sin(s*.2)*.8})}function Gf(i,e=5){let t=new Ge;t.position.copy(i);let n=Zt(21),s=[];for(let r=0;r<e;r++){let a=new Ge;a.position.set((n()-.5)*3,0,(n()-.5)*3),a.rotation.y=n()*ln;let o=new Fe;o.shape("ico1",0,.18,0,.18,.15,.32,15378612);for(let l=0;l<5;l++)for(let c of[-1,1])o.shape("cone",c*.13,.04,-.2+l*.1,.03,.12,.03,15775936,[Math.PI,0,c*.2]);o.shape("cone",.07,.36,-.15,.03,.14,.03,16041164),o.shape("cone",-.07,.36,-.15,.03,.14,.03,16041164),a.add(o.mesh(new yt({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.85,emissive:3805208,side:oi}))),t.add(a),s.push({p:a,sp:.05+n()*.05})}return t.scale.setScalar(1.5),hn("seapig",t,2,!1,(r,a)=>{for(let o of s)o.p.translateZ(-o.sp*a),o.p.rotation.y+=Math.sin(r*.3+o.sp*40)*a*.1})}function Vf(i){let e=new Ge;e.position.copy(i);let t=new Fe;t.shape("ico1",0,0,0,.45,.4,.5,2761760,0,.12),t.shape("cone",0,-.02,.6,.18,.45,.12,2367002,[Math.PI/2,0,0]),t.tri(Oe(0,0,.8),Oe(0,.25,1.05),Oe(0,-.25,1.05),3156002);for(let a=0;a<9;a++){let o=-.9+a*.22;t.shape("cone",Math.sin(o)*.36,-.08,-.38+Math.abs(Math.sin(o))*.15,.025,.14,.025,15261904,[0,0,Math.PI]),t.shape("cone",Math.sin(o)*.33,-.28,-.36+Math.abs(Math.sin(o))*.15,.025,.12,.025,15261904)}t.shape("ico",0,-.18,-.36,.3,.08,.06,656902),t.shape("ico",.2,.15,-.3,.04,.04,.04,11583680),t.shape("ico",-.2,.15,-.3,.04,.04,.04,11583680),t.beam(Oe(0,.38,-.15),Oe(0,.72,-.45),.03,3813416),t.beam(Oe(0,.72,-.45),Oe(0,.62,-.72),.025,3813416),e.add(t.mesh(Ut));let n=new ze(new Gt(.08,0),ai(11532031));n.position.set(0,.58,-.76),e.add(n);let s=new ze(new Gt(.2,1),new rt({color:6280959,transparent:!0,opacity:.25,blending:Vt,depthWrite:!1}));s.position.copy(n.position),e.add(s);let r=new Gn(8382207,.8,4,1.5);return r.position.copy(n.position),e.add(r),e.scale.setScalar(1.6),hn("angler",e,1,!0,a=>{let o=.7+.3*Math.sin(a*2.7);s.scale.setScalar(o),r.intensity=.6*o,e.position.y=i.y+Math.sin(a*.5)*.2,e.rotation.y=Math.sin(a*.17)*.5})}function Wf(i,e=34,t=31){let n=new Ge;n.position.copy(i);let s=Zt(t),r=new Fe,a=new Fe;for(let l=0;l<e;l++){let c=s()*ln,u=Math.sqrt(s())*1.6,f=Math.cos(c)*u,d=Math.sin(c)*u,p=.8+s()*1.8,m=(s()-.5)*.4;r.shape("cyl",f,p/2,d,.06,p,.06,15262418,[m,0,(s()-.5)*.4]),a.shape("ico",f+m*p*0,p+.08,d-Math.sin(m)*p*.5,.12,.2,.12,s()<.5?14164010:16726586)}n.add(r.mesh(Ut));let o=a.mesh(new yt({vertexColors:!0,flatShading:!0,emissive:4198416,side:oi}));return n.add(o),hn("tube",n,1.6,!1,l=>{o.rotation.z=Math.sin(l*.9)*.02,o.position.x=Math.sin(l*.9)*.05})}function Xf(i,e=40,t=41){let n=new Ge;n.position.copy(i);let s=Zt(t),r=new Fe;for(let a=0;a<e;a++){let o=s()*ln,l=s()*2.4,c=.9-l*.15,u=Math.cos(o)*c,f=Math.sin(o)*c,d=-o,p=new Ge;r.shape("ico",u,l,f,.09,.05,.13,15920352,[0,d,0]);for(let m of[-1,1])r.beam(Oe(u,l,f),Oe(u+Math.cos(o+m*.9)*.2,l+.03,f+Math.sin(o+m*.9)*.2),.03,16052456)}return n.add(r.mesh(Ut)),hn("squat",n,1.3,!1)}function qf(i,e=16,t=51){let n=new Ge;n.position.copy(i);let s=Zt(t),r=new Fe;for(let a=0;a<e;a++){let o=(s()-.5)*1.6,l=(s()-.5)*1.6;for(let c=0;c<3;c++)r.shape("ico",o+c*.03,.08+c*.07,l,.12-c*.03,.08,.12-c*.03,c%2?2763824:3948356);r.shape("ico",o-.08,.03,l,.1,.04,.08,4865076)}return n.add(r.mesh(new yt({vertexColors:!0,flatShading:!0,metalness:.4,roughness:.35,side:oi}))),hn("scaly",n,1,!1)}function dc(i,e=0){let t=new Ge;t.position.copy(i),t.rotation.y=e;let n=new Fe;for(let s=0;s<8;s++){let r=.32-Math.abs(s-3.5)*.03;n.shape("dome",0,0,-.35+s*.1,r,.16,.08,s%2?13154464:12101774)}n.shape("dome",0,0,-.45,.22,.12,.1,11575432),n.shape("ico",.12,.06,-.5,.04,.03,.03,1710618),n.shape("ico",-.12,.06,-.5,.04,.03,.03,1710618);for(let s of[-1,1]){n.beam(Oe(s*.08,.04,-.5),Oe(s*.35,.02,-.85),.02,11049088);for(let r=0;r<7;r++)n.beam(Oe(s*.25,0,-.3+r*.1),Oe(s*.36,-.08,-.3+r*.1),.025,11049088)}return n.tri(Oe(0,.02,.45),Oe(.2,0,.62),Oe(-.2,0,.62),11049086),t.add(n.mesh(Ut)),t.scale.setScalar(1.7),hn("isopod",t,1,!1,(s,r)=>{t.translateZ(-.05*r),t.rotation.y+=Math.sin(s*.2+e)*r*.05})}function eu(i){let e=new Ge;e.position.copy(i);let t=new Fe;t.shape("ico1",0,0,-.1,.18,.17,.22,15911116),t.shape("cone",0,0,.3,.12,.6,.09,15777988,[Math.PI/2,0,0]),t.shape("ico",.08,.06,-.26,.03,.03,.03,2105376),t.shape("ico",-.08,.06,-.26,.03,.03,.03,2105376);let n=t.mesh(new yt({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.78,emissive:4202536,side:oi,depthWrite:!1}));return e.add(n),e.scale.setScalar(2),hn("snailfish",e,.8,!1,s=>{n.rotation.y=Math.sin(s*2.2)*.15,e.position.y=i.y+Math.sin(s*.6)*.3})}var hc=[6,13,20,27,34];function Yf(){let t=new Ge,n=11569722,s=3421754,r=2237482,a=[],o=[];for(let y=0;y<42;y++){let E=new Ge,M=new Fe,P=y/42,R=.75*(1-P*.75)+.12;M.shape("cyl",0,0,0,R,.95*.8,R,y%2?s:r,[Math.PI/2,0,0]),M.shape("cyl",0,0,.95*.42,R*1.1,.08,R*1.1,n,[Math.PI/2,0,0]),M.tri(Oe(0,R,-.3),Oe(0,R+.45*(1-P*.6),.1),Oe(0,R,.35),n);for(let S of[-1,1])M.shape("ico",S*R*.95,0,0,.06,.06,.06,n);if(y===41&&M.tri(Oe(0,0,0),Oe(0,1,.9),Oe(0,-.6,.8),n),y===3||y===17)for(let S of[-1,1])M.beam(Oe(S*R,-R*.3,0),Oe(S*(R+.6),-R-.3,.2),.12,s),M.shape("cone",S*(R+.65),-R-.4,.15,.12,.3,.12,n,[0,0,Math.PI]);if(E.add(M.mesh(Ut)),hc.indexOf(y)>=0){let S=new rt({color:16752688}),F=new Ge,U=new Fe;U.shape("cyl",0,0,0,R*1.15,.22,R*1.15,16777215,[0,0,Math.PI/2]);for(let B=0;B<10;B++){let h=B/10*ln;U.box(0,Math.cos(h)*R*1.3,Math.sin(h)*R*1.3,.2,.2,.2,16777215,[h,0,0])}F.add(U.mesh(S)),E.add(F),E.userData.gear=F,o.push(S)}t.add(E),a.push(E)}let l=new Ge,c=new Fe;c.box(0,.15,-.6,1.3,.7,1.6,s),c.box(0,.35,-1.3,.9,.35,.8,r),c.box(0,.62,-.4,1.1,.14,1.2,n);for(let y of[-1,1])c.beam(Oe(y*.45,.6,-.3),Oe(y*.9,1.5,.7),.16,n),c.beam(Oe(y*.9,1.5,.7),Oe(y*1.1,1.9,1.3),.1,n),c.beam(Oe(y*.6,.1,-1.6),Oe(y*1.4,-.1,-1.2),.05,n);for(let y=0;y<6;y++)c.shape("cone",-.45+y*.18,-.25,-1.55,.06,.25,.06,15261896,[Math.PI,0,0]);l.add(c.mesh(Ut));let u=new rt({color:4198416});for(let y of[-1,1]){let E=new ze(new Gt(.16,0),u);E.position.set(y*.55,.42,-1.05),l.add(E)}let f=new Ge;f.position.set(0,-.15,-.1);let d=new Fe;d.box(0,-.15,-.8,1.1,.25,1.6,r);for(let y=0;y<6;y++)d.shape("cone",-.42+y*.17,.05,-1.5,.06,.25,.06,15261896);f.add(d.mesh(Ut)),l.add(f);let p=new ze(new Gt(.4,1),new rt({color:16736288,transparent:!0,opacity:0,blending:Vt,depthWrite:!1}));p.position.set(0,-.15,-.9),l.add(p),l.scale.setScalar(1.35),t.add(l);let m=new uc(900),v=hn("dragon",t,2.2,!1);Object.assign(v,{parts:a,head:l,jaw:f,eyeM:u,mouthGlow:p,trail:m,jointMats:o,segLen:.95,N:42,alive:[!0,!0,!0,!0,!0],open:[!1,!1,!1,!1,!1],jhp:[2,2,2,2,2],awake:0,hp:5,dead:!1});let x=new Mt,g=new Mt;return v.place=(y,E)=>{m.push(y),l.position.copy(y),Ts(l,E);for(let M=0;M<42;M++)m.sample((M+1.3)*.95,x,g),a[M].position.copy(x),Ts(a[M],g,Math.sin(M*.5)*.05)},v.jointPos=y=>a[hc[y]].getWorldPosition(new Mt),v.at=()=>l.getWorldPosition(new Mt),v.update=(y,E)=>{let M=v.awake;u.color.setRGB(.25+M*1.2,.06+M*.12,.05);for(let P=0;P<5;P++){let R=v.alive[P],_=R&&v.open[P],S=R?_?.9+M*(.7+.5*Math.sin(y*9+P)):.12+M*.18:.04;o[P].color.setRGB(S*1,S*(_?.62:.5),S*(_?.15:.2));let F=a[hc[P]].userData.gear;if(F){R&&(F.rotation.x+=E*M*(_?7:2)*(P%2?1:-1));let U=_?1.28:1;F.scale.y+=(U-F.scale.y)*Math.min(1,E*8),F.scale.z=F.scale.y}}},v}var As=V,Cn=Math.PI*2,ve=(i,e,t)=>new As(i,e,t),Zf=new As(0,1,0),Rs=class{constructor(e,t=600){this.curve=new sr(e,!1,"centripetal"),this.n=t,this.P=[],this.T=[],this.Rt=[],this.U=[],this.S=[0];for(let n=0;n<=t;n++){let s=n/t,r=this.curve.getPointAt(s),a=this.curve.getTangentAt(s).normalize(),o=new As().crossVectors(a,Zf).normalize(),l=new As().crossVectors(o,a).normalize();this.P.push(r),this.T.push(a),this.Rt.push(o),this.U.push(l),n&&this.S.push(this.S[n-1]+r.distanceTo(this.P[n-1]))}this.len=this.S[t]}nearest(e,t=-1){let n=0,s=1/0,r=t<0?0:Math.max(0,t-30),a=t<0?this.n:Math.min(this.n,t+30);for(let o=r;o<=a;o++){let l=this.P[o].distanceToSquared(e);l<s&&(s=l,n=o)}return n}frame(e){let t=Math.max(0,Math.min(this.n,e*this.n)),n=Math.min(this.n-1,Math.floor(t)),s=t-n;return{p:this.P[n].clone().lerp(this.P[n+1],s),t:this.T[n].clone().lerp(this.T[n+1],s).normalize(),r:this.Rt[n].clone().lerp(this.Rt[n+1],s).normalize(),u:this.U[n].clone().lerp(this.U[n+1],s).normalize()}}at(e,t=0,n=0){let s=this.frame(e);return s.p.addScaledVector(s.r,t).addScaledVector(s.u,n)}uOfS(e){e=Math.max(0,Math.min(this.len,e));let t=0,n=this.n;for(;n-t>1;){let r=t+n>>1;this.S[r]<e?t=r:n=r}let s=(e-this.S[t])/Math.max(1e-6,this.S[n]-this.S[t]);return(t+s)/this.n}};function Wa(i,e){let{w:t,h:n,top:s,seed:r=1,open:a=!1,colFloor:o,colWall:l,colTop:c,step:u=3}=e,f=new Fe,d=22,p=[],m=Math.ceil(i.len/u);for(let v=0;v<=m;v++){let x=v/m,g=i.frame(x),y=typeof t=="function"?t(x):t,E=typeof n=="function"?n(x):n,M=typeof s=="function"?s(x):s,P=[];for(let R=0;R<d;R++){let _=R/d*Cn-Math.PI/2,S=Math.sin(_),F=-Math.cos(_),U=1+.32*Sr(v*.11+r,R*.6+r*3,3)+(F<0?.04:.18*Sr(v*.05,R*.3+9,2)),B=S*y*U,h=F<0?F*E:F*M*U;F<-.55&&(h=-E*(1+.12*Sr(v*.2+3,R+r,2))-(Math.abs(S)>.5?.6:0),B*=1.08),P.push(g.p.clone().addScaledVector(g.r,B).addScaledVector(g.u,h))}p.push({ring:P,c:g.p})}for(let v=0;v<p.length-1;v++){let x=p[v].ring,g=p[v+1].ring;for(let y=0;y<d;y++){let E=(y+1)%d,M=(y+.5)/d*Cn-Math.PI/2,P=-Math.cos(M);if(a&&P>.15)continue;let R=Sr(v*.3,y*.9+r,2),_=new Ve(P<-.6?o:P>.5?c:l).multiplyScalar(.75+R*.5);f.quad(x[y],g[y],g[E],x[E],_)}}return f.mesh(Ot({side:Et,roughness:.95}))}function Cs(i,e,t,n,s){for(let r=0;r<t;r++){let a=n.u0+e()*(n.u1-n.u0),o=e()<.5?-1:1,l=o*(n.lmin+e()*(n.lmax-n.lmin));s(i.at(a,l,-n.h),a,l,o)}}function Xa(i,e,t,n,s){i.shape("ico",e.x,e.y,e.z,n*(.8+t()*.6),n*(.5+t()*.6),n*(.8+t()*.6),s,[t(),t()*Cn,t()],.15)}function nu(i,e,t,n,s,r,a,o,l=0,c=1){let u=new Fe;for(let f=0;f<t;f++){let d=l+(f+e()*.8)/t*(c-l),p=e()<.5?-1:1,m=p*(n+e()*(s-n)),v=i.frame(d),x=(r+a)*(.5+e()*.5),g=4+Math.floor(e()*3);for(let y=0;y<g;y++){let E=y/g,M=(1.6+e()*.9)*(1-E*.45),P=v.p.clone().addScaledVector(v.r,m+p*E*.8).addScaledVector(v.u,-r+E*x+x/g/2);u.shape("ico",P.x,P.y,P.z,M,x/g*.75,M,new Ve(o).multiplyScalar(.8+e()*.4).getHex(),[e(),e()*Cn,e()],.25)}}return u.mesh(Ot({side:Et}))}function iu(i,e,t,n,s,r,a=0,o=1){let l=new Fe;for(let c=0;c<t;c++){let u=a+e()*(o-a),f=e()<.5?-1:1,d=-r*.9+e()*r*1.6,p=i.at(u,f*(s*(.9+e()*.12)),d),m=.09+e()*.12,v=n[Math.floor(e()*n.length)];if(l.shape("ico",p.x,p.y,p.z,m,m,m,v),e()<.4)for(let x=0;x<3;x++)l.shape("ico",p.x+(e()-.5)*.6,p.y+(e()-.5)*.6,p.z+(e()-.5)*.6,m*.6,m*.6,m*.6,v)}return l.mesh(ai(16777215,{vertexColors:!0}))}var xy=(()=>{let i=new Nn(.22,.22,.04,10);return i.scale(1,1,1.6),i.rotateX(Math.PI/2),i})(),_y=new yt({color:16764746,emissive:9067024,emissiveIntensity:.6,roughness:.35,metalness:.2,flatShading:!0});function qa(i){let e=new ze(xy,_y);return e.position.copy(i),e.userData.taken=!1,e}function wr(i,e,t){let n=new Ge;return n.visible=!1,Object.assign({id:i,y:e,group:n,creatures:[],coins:[],targets:[],fog:0,fogD:.03,hemi:[2241348,0,.2],spawn:null},t,{group:n})}function yy(i){let e=new Rs([ve(0,-14,30),ve(0,-16,-20),ve(10,-22,-75),ve(-6,-30,-130),ve(4,-42,-185),ve(14,-55,-230),ve(8,-68,-270)]),t=wr(1,-14,{path:e,w:22,h:9,top:40,fog:1007494,fogD:.021,hemi:[9427199,1722970,1.5],surface:-3}),n=Zt(11);t.group.add(Wa(e,{w:26,h:g=>9+g*4,top:30,seed:2,open:!0,colFloor:14206874,colWall:7309946,colTop:5929586}));let s=new An(700,700,40,40).rotateX(Math.PI/2),r=s.attributes.position;for(let g=0;g<r.count;g++)r.setY(g,Math.sin(r.getX(g)*.15)*.3+Math.cos(r.getZ(g)*.12)*.3);s.computeVertexNormals();let a=new ze(s,new rt({color:12579583,transparent:!0,opacity:.9,side:Et}));a.position.set(0,0,-120),t.group.add(a);let o=new rt({color:10479359,transparent:!0,opacity:.04,blending:Vt,depthWrite:!1,side:Et,fog:!1});for(let g=0;g<22;g++){let y=n(),E=e.at(y,(n()-.5)*40,0),M=new ze(new Nn(.6+n()*1.2,2.5+n()*3,80,6,1,!0),o);M.position.set(E.x,-40,E.z),M.rotation.z=.25,M.rotation.x=.1,t.group.add(M)}let l=new Fe;Cs(e,n,140,{u0:0,u1:1,lmin:4,lmax:24,h:9.5},g=>Xa(l,g,n,1.4,[8030842,9076848,6978164][Math.floor(n()*3)]));let c=[16743018,16756842,13134552,16769146,7002312];Cs(e,n,200,{u0:0,u1:.85,lmin:3,lmax:22,h:9.2},g=>{let y=c[Math.floor(n()*c.length)],E=n();if(E<.35)for(let M=0;M<5;M++)l.shape("cyl",g.x+(n()-.5)*.6,g.y+.4+n()*.4,g.z+(n()-.5)*.6,.06,.8+n()*.6,.06,y,[(n()-.5)*.6,0,(n()-.5)*.6]);else if(E<.6)l.shape("ico1",g.x,g.y+.3,g.z,.7+n()*.5,.5,.7+n()*.5,y,0,.2);else if(E<.8)l.orientedBox(g.clone().add(ve(0,.9,0)),new As(Math.cos(E*9),0,Math.sin(E*9)),Zf,new As(-Math.sin(E*9),0,Math.cos(E*9)),1.6,1.6,.04,y);else for(let M=0;M<9;M++)l.shape("cone",g.x+(n()-.5)*1.2,g.y+.6,g.z+(n()-.5)*1.2,.05,1.3+n(),.05,5212730)}),t.group.add(l.mesh(Ot({side:Et})));let u=new Fe,f=e.frame(.985);for(let g=-6;g<=6;g++){let y=f.p.clone().addScaledVector(f.r,g*5).addScaledVector(f.u,-11);u.shape("ico",y.x,y.y-4,y.z,4,6,4,4872794,[0,g,0],.2)}t.group.add(u.mesh(Ot()));let d=new ze(new An(140,80),new rt({color:134168,fog:!1})),p=e.at(1,0,-14);d.position.copy(p).addScaledVector(e.frame(1).t,18),d.rotation.x=-Math.PI/2,t.group.add(d);for(let g=0;g<14;g++)t.creatures.push(If(e.at(.08+n()*.35,(n()-.5)*22,-2+n()*8),g+1));let m=Lf(e.at(.42,-6,1));t.creatures.push(m);let v=Df(e.at(.25,6,5));v.flyAt=.2,t.creatures.push(v);let x=Nf(e.at(.6,-4,4));x.flyAt=.55,t.creatures.push(x);for(let g=0;g<26;g++){let y=.06+g*.035;t.coins.push(qa(e.at(y,Math.sin(g*.7)*5,-1.5+Math.cos(g*.5)*2)))}return t.spawn={u:.01,yaw:Math.PI},t}function vy(){let i=new Rs([ve(0,-985,20),ve(0,-990,-30),ve(-8,-998,-80),ve(6,-1008,-135),ve(0,-1015,-180),ve(-10,-1025,-230),ve(-4,-1040,-275)]),e=wr(2,-1e3,{path:i,w:9,h:6,top:13,fog:666698,fogD:.03,hemi:[2775690,660512,2.8]}),t=Zt(22);e.group.add(Wa(i,{w:10,h:6.5,top:14,seed:5,colFloor:5662842,colWall:4083812,colTop:2240060}));let n=new Fe;Cs(i,t,120,{u0:0,u1:1,lmin:1.5,lmax:9,h:6.6},f=>Xa(n,f,t,.9,4872296)),Cs(i,t,50,{u0:0,u1:1,lmin:2,lmax:8,h:6.6},f=>{for(let d=0;d<3;d++)n.shape("cone",f.x+d*.2,f.y+.6,f.z,.08,1.2+t(),.08,13154464)}),e.group.add(n.mesh(Ot({side:Et})));let s=500,r=new Float32Array(s*3);for(let f=0;f<s;f++){let d=i.at(t(),(t()-.5)*18,(t()-.3)*14);r.set([d.x,d.y,d.z],f*3)}let a=new Tt;a.setAttribute("position",new pn(r,3)),e.group.add(new Di(a,new mi({color:7325951,size:.09,transparent:!0,opacity:.8,blending:Vt,depthWrite:!1}))),e.creatures.push(Qh(i.at(.22,2,2))),e.creatures.push(Qh(i.at(.75,-2,3),120,7)),e.curtainU=.5;let o=i.frame(e.curtainU);o.p.addScaledVector(o.u,-1);let l=Ff(o,20,16);e.curtain=l,e.creatures.push(l);let c=Uf(i.at(.44,3,2));e.barreleye=c,e.creatures.push(c);let u=Of();u.event="window",e.frill=u,e.creatures.push(u),u.obj.visible=!1;for(let f=0;f<6;f++)e.coins.push(qa(i.at(.1+f*.14,f%2?3:-3,1)));return e.spawn={u:.02,yaw:Math.PI},e}function My(){let i=new Rs([ve(0,-2985,30),ve(0,-2990,-20),ve(6,-2996,-70),ve(-4,-3002,-120),ve(-2,-3006,-170),ve(8,-3010,-215),ve(2,-3016,-262),ve(-6,-3022,-310),ve(0,-3030,-350)]),e=wr(3,-3e3,{path:i,w:11,h:7,top:16,fog:467002,fogD:.03,hemi:[3430526,790552,2.6],quiet:!0}),t=Zt(33);e.group.add(Wa(i,{w:12,h:7.5,top:17,seed:8,colFloor:6184550,colWall:4474970,colTop:2237484}));let n=new Fe;Cs(i,t,140,{u0:0,u1:1,lmin:2,lmax:11,h:7.6},d=>Xa(n,d,t,1.1,5395550));{let d=i.at(.12,5,-7.4),p=i.frame(.12).t;for(let m=0;m<9;m++){let v=d.clone().addScaledVector(p,m*1.1-4.4);for(let x of[-1,1]){let g=v.clone(),y=v.clone().add(ve(x*1.6,1.6,0)),E=v.clone().add(ve(x*2.2,.1,0));n.beam(g,y,.14,15261900),n.beam(y,E,.12,15261900)}}n.beam(d.clone().addScaledVector(p,-6),d.clone().addScaledVector(p,6),.3,14537918),n.shape("ico",d.x-p.x*8,d.y+.3,d.z-p.z*8,1.4,.8,2.2,14735556)}e.group.add(n.mesh(Ot({side:Et}))),e.group.add(iu(i,t,260,[4184264,5941503,10124031],12,7)),e.group.add(nu(i,t,34,9.8,11.5,7.5,12,4869724));let s=i.at(.58,-8.2,-3.5),r=i.at(.36,-9.5,-2.5),a=i.frame(.58),o=a.r.clone().multiplyScalar(.85).add(a.t.clone().multiplyScalar(-.35)).add(a.u.clone().multiplyScalar(.25)).normalize(),l=[],c=(d,p,m,v,x,g,y)=>{let E=i.at(d,m,v),M=i.at(p,x,g),P=i.at((d+p)/2,(m+x)/2*.3,y);l.push([E,P,M])};c(.6,.64,-9,-6,11,-7,-1),c(.62,.69,-9,-5,11,-4,7.5),c(.64,.75,-10,9,11,-7,2.5),c(.63,.82,-9,-6,12,-6,.5),c(.6,.88,-9,-5,12,4,8);let u=kf({head:s,back:r,eyeDir:o,arms:l});e.giant=u,e.creatures.push(u),e.eyeU=.58,e.creatures.push(Hf(i.at(.08,-4,-4))),e.creatures.push(Gf(i.at(.2,3,-7.5)));let f=Bf();f.wander={u:.26,l:4,h:2,rx:5,ry:1.5,sp:.35},e.creatures.push(f),e.creatures.push(Vf(i.at(.92,3,1)));for(let d=0;d<5;d++)e.coins.push(qa(i.at(.05+d*.06,d%2?4:-2,-4)));return e.checkpoints=[.02,.3,.6],e.spawn={u:.02,yaw:Math.PI},e}function Sy(){let i=new Rs([ve(0,-4485,20),ve(0,-4490,-30),ve(-6,-4496,-80),ve(4,-4502,-130),ve(0,-4508,-180),ve(-6,-4514,-230),ve(0,-4522,-270)]),e=wr(4,-4500,{path:i,w:10,h:6,top:15,fog:2757644,fogD:.028,hemi:[8014904,3805704,2.4]}),t=Zt(44);e.group.add(Wa(i,{w:11,h:6.5,top:16,seed:12,colFloor:6180934,colWall:4865078,colTop:2234904}));let n=new Fe,s=new Fe;Cs(i,t,100,{u0:0,u1:1,lmin:2,lmax:10,h:6.6},u=>Xa(n,u,t,1,4865592)),e.chimneys=[];let r=(u,f,d)=>{let p=i.at(u,f,-6.6);for(let v=0;v<7;v++){let x=v/7,g=1.6*(1-x*.6);n.shape("cyl6",p.x+Math.sin(v)*.15,p.y+x*d+d/14,p.z+Math.cos(v)*.15,g,d/7+.1,g,v%2?3813936:4865592,[0,v,0],.15)}for(let v=0;v<6;v++){let x=v*1.1;s.shape("ico",p.x+Math.cos(x)*1.4,p.y+.3+v*.5,p.z+Math.sin(x)*1.4,.15,.4,.15,16738848)}let m=p.clone().add(ve(0,d+.5,0));e.chimneys.push({base:p,top:m,H:d})};[[.12,7,9],[.22,8,12],[.33,6.5,10],[.45,7,14],[.56,8,9],[.68,6.8,12],[.8,7.5,11],[.3,-8,7],[.62,-8.5,8]].forEach(([u,f,d])=>r(u,f,d)),e.group.add(n.mesh(Ot({side:Et}))),e.group.add(s.mesh(ai(16777215,{vertexColors:!0}))),e.group.add(iu(i,t,140,[16747072,16760928],11,6)),e.group.add(nu(i,t,22,9,10.5,6.5,11,4865078));let a=new Gt(1,0),o=new yt({color:1709588,transparent:!0,opacity:.55,flatShading:!0,depthWrite:!1,emissive:2755072,emissiveIntensity:.3}),l=new $i(a,o,e.chimneys.length*10);l.frustumCulled=!1,e.group.add(l),e.puffs=l;for(let[u,f]of[[1,"tube"],[3,"tube"],[3,"squat"],[5,"scaly"],[6,"tube"],[2,"squat"]]){let d=e.chimneys[u],p=d.base.clone().add(ve(-2.2,0,.5));e.creatures.push(f==="tube"?Wf(p,30,u*7):f==="squat"?Xf(d.base.clone().add(ve(0,.5,0)),40,u*3):qf(p,16,u))}let c=zf();c.obj.visible=!1,e.sleeper=c,e.creatures.push(c),e.alarmU=.45;for(let u=0;u<5;u++)e.coins.push(qa(i.at(.1+u*.17,u%2?-3:1,-3)));return e.spawn={u:.02,yaw:Math.PI},e}var by=[(i,e)=>{i.beginPath(),i.arc(0,-e*.3,e*.12,0,Cn),i.fill(),i.beginPath(),i.moveTo(0,-e*.2),i.quadraticCurveTo(-e*.1,e*.1,0,e*.3),i.lineWidth=e*.08,i.stroke(),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(-e*.5,-e*.5,-e*.75,-e*.1),i.quadraticCurveTo(-e*.4,-e*.1,0,e*.05),i.fill(),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(e*.5,-e*.5,e*.75,-e*.1),i.quadraticCurveTo(e*.4,-e*.1,0,e*.05),i.fill(),i.beginPath(),i.moveTo(e*.1,-e*.32),i.lineTo(e*.4,-e*.28),i.stroke()},(i,e)=>{i.beginPath(),i.ellipse(0,0,e*.42,e*.32,0,0,Cn),i.fill(),i.beginPath(),i.arc(e*.55,0,e*.11,0,Cn),i.fill();for(let[t,n]of[[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]])i.beginPath(),i.ellipse(t*e,n*e*1.1,e*.12,e*.07,.5,0,Cn),i.fill();i.strokeStyle="rgba(40,20,0,0.6)",i.lineWidth=e*.03,i.beginPath();for(let t=0;t<6;t++){let n=t/6*Cn;i.lineTo(Math.cos(n)*e*.16,Math.sin(n)*e*.13)}i.closePath(),i.stroke()},(i,e)=>{i.fillRect(-e*.05,e*.1,e*.1,e*.4);for(let[t,n]of[[-.35,.3],[-.12,.5],[.12,.65]])i.beginPath(),i.ellipse(0,t*e,n*e,e*.12,0,0,Cn),i.fill()},(i,e)=>{i.lineWidth=e*.08;for(let t=0;t<3;t++)i.beginPath(),i.arc(0,e*(.35-t*0),e*(.22+t*.15),Math.PI,Cn),i.stroke();i.beginPath(),i.arc(0,e*.35,e*.08,0,Cn),i.fill()}];function tu(i,e="#2a1a0a",t="#ffd76a"){return Ga(128,128,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=t,n.lineWidth=6,n.strokeRect(8,8,s-16,r-16),n.translate(64,64),n.fillStyle=t,n.strokeStyle=t,by[i](n,90)},!1)}function wy(i,e){let t=new Ge,n=new Fe,s=30,r=[4863012,5652524,4074526],a=6973016,o=_=>{let S=(_+s/2)/s,F=4.2*Math.sin(Math.PI*Math.min(1,.15+S*.95))+.4,U=4.2+(S<.2?(.2-S)*18:0)+(S>.85?(S-.85)*10:0);return{half:F,deck:U,keel:0}},l=24,c=6,u=[];for(let _=0;_<=l;_++){let S=-s/2+_/l*s,F=o(S),U=[];for(let B=0;B<=c;B++){let h=B/c*Math.PI/2;U.push({y:F.keel+(1-Math.cos(h))*F.deck,z:Math.sin(h)*F.half*(.55+.45*(B/c))})}u.push({x:S,row:U})}for(let _=0;_<l;_++)for(let S=0;S<c;S++)for(let F of[-1,1]){let U=u[_].row[S],B=u[_+1].row[S],h=u[_+1].row[S+1],A=u[_].row[S+1],C=S<1?a:r[(_+S)%3];n.quad(ve(u[_].x,U.y,F*U.z),ve(u[_+1].x,B.y,F*B.z),ve(u[_+1].x,h.y,F*h.z),ve(u[_].x,A.y,F*A.z),C)}for(let _=0;_<l;_++){let S=u[_],F=u[_+1],U=S.row[c],B=F.row[c];n.quad(ve(S.x,U.y-.4,-U.z),ve(F.x,B.y-.4,-B.z),ve(F.x,B.y-.4,B.z),ve(S.x,U.y-.4,U.z),5916210)}n.box(10,6.2,0,7,3,6.5,3811868),n.box(10,7.9,0,7.6,.4,7.2,2760212),n.box(15.6,2.5,0,.5,5,3.2,3811868,[0,0,-.15]),n.beam(ve(-15,5.5,0),ve(-21,9.5,0),.35,3811868),n.shape("cyl",-1,13,0,.45,18,.45,3811868),n.box(-1,19.5,0,.4,.4,12,3811868);for(let _=0;_<9;_++){let S=-5+_*1.25,F=4+_*7%5;n.box(-.9,19.3-F/2,S,.06,F,1.1,_%2?13155488:11576456)}for(let _ of[-4,4])n.beam(ve(-1,19,0),ve(-8,5.5,_),.06,2760728);for(let _=0;_<14;_++)n.shape("ico",-s/2+_*2.3,.1,(_%2?1:-1)*4.6,2.2,1,1.6,a,[0,_,0],.2);t.add(n.mesh(Ot({side:Et})));let f=[-10,-2.5,8.5];i.carvings=f.map((_,S)=>{let F=o(_),U=F.half*.97+.12,B=3,h=new ze(new An(1.7,1.7),new yt({map:tu(e[S]),roughness:.35,metalness:.1,emissive:16760896,emissiveMap:tu(e[S],"#000","#ffd76a"),emissiveIntensity:0}));return h.position.set(_,B,U),h.rotation.y=-.05,t.add(h),{mesh:h,sym:e[S],k:S,seen:!1}});let d=3.2,p=o(d),m=p.half*.97+.15,v=new Ge;v.position.set(d-1.3,2.4,m);let x=new Fe;x.box(1.3,0,0,2.6,2.6,.2,3022868);for(let _=0;_<4;_++)x.box(1.3,-1+_*.66,.12,2.5,.1,.06,9071146);v.add(x.mesh(Ot())),t.add(v);let g=new ze(new An(2.5,2.5),new rt({color:328450}));g.position.set(d,2.4,m-.05),t.add(g);let y=new Ge;y.position.set(d,1.6,m-.8);{let _=new Fe;_.box(0,0,0,1.2,.8,.8,5911576),_.box(0,.45,0,1.25,.18,.85,4860434);for(let S of[-.45,0,.45])_.box(S,.1,0,.08,1,.86,13936192);y.add(_.mesh(Ot()))}y.visible=!1,t.add(y);let E=6,M=o(E).half*.97+.18,P=new Fe;P.box(E,2.6,M-.05,2.6,1.2,.12,2763304),P.box(E,3.25,M,2.7,.12,.15,9071146),P.box(E,1.95,M,2.7,.12,.15,9071146),t.add(P.mesh(Ot()));let R=[0,1,2,3].map(_=>tu(_,"#1a1208","#e8c060"));return i.dials=[0,1,2].map(_=>{let S=new Ge;S.position.set(E-.85+_*.85,2.6,M+.06);let F=new Fe;F.shape("cyl",0,0,0,.38,.12,.38,9071146,[Math.PI/2,0,0]),S.add(F.mesh(Ot()));let U=new ze(new An(.55,.55),new yt({map:R[0],emissive:16777215,emissiveMap:R[0],emissiveIntensity:.25,roughness:.5}));return U.position.z=.07,S.add(U),t.add(S),{group:S,face:U,k:_}}),i.symTexs=R,i.door=v,i.chest=y,t.position.set(0,-6100,0),t.rotation.z=.05,t.rotation.y=0,t}function Ty(i){let e=wr(5,-6100,{path:null,arena:{c:ve(0,-6100,0),r:46,floor:-6099.2,top:-6062},fog:530990,fogD:.026,hemi:[3428460,790036,2.4]}),t=Zt(55),n=new rn(80,40,0,Cn);n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let f=0;f<s.count;f++){let d=s.getX(f),p=s.getZ(f),m=Math.hypot(d,p);s.setY(f,Sr(d*.05+3,p*.05,3)*2.4+Math.max(0,m-40)*.6)}let r=new ze(n.toNonIndexed(),new yt({color:5921362,flatShading:!0,roughness:1}));r.geometry.computeVertexNormals(),r.position.set(0,-6101,0),e.group.add(r);let a=new Fe;for(let f=0;f<70;f++){let d=t()*Cn,p=16+t()*50;a.shape("ico",Math.cos(d)*p,-6100.5,Math.sin(d)*p,1+t()*2.5,.6+t()*2,1+t()*2.5,3815990,[t(),t(),t()],.2)}for(let f=0;f<30;f++){let d=f/30*Cn,p=62+t()*10;a.shape("ico",Math.cos(d)*p,-6085,Math.sin(d)*p,10,26,10,2237482,[0,d,0],.2)}e.group.add(a.mesh(Ot()));for(let f=0;f<8;f++){let d=.9+t()*1.3,p=9+t()*18;e.coins.push(qa(ve(Math.cos(d)*p,-6098.5+t(),Math.sin(d)*p)))}e.order=i,e.ship=wy(e,i),e.group.add(e.ship);let o=Yf();e.dragon=o,e.creatures.push(o);let l=ve(-1,-6100,0);for(let f=300;f>=0;f--){let d=f*.11,p=4+f*.045;o.trail.push(ve(l.x+Math.cos(d)*1.4,l.y+p,l.z+Math.sin(d)*1.4))}let c=ve(l.x+1.6,l.y+18.5,l.z+2.2);o.place(c,ve(.3,-.3,1).normalize()),e.creatures.push(dc(ve(6,-6100.3,14),.4),dc(ve(-8,-6100.3,12),2.2),dc(ve(14,-6100.3,8),-1));let u=eu(ve(7,-6097,10));return e.snail=u,e.creatures.push(u,eu(ve(-4,-6096,15))),e.spawn={pos:ve(0,-6093,34),yaw:0},e}function Ey(){let i=new Rs([ve(400,-6088,0),ve(400,-6084,-60),ve(412,-6066,-150),ve(392,-6040,-250),ve(404,-6004,-350),ve(398,-5960,-440),ve(386,-5910,-520),ve(400,-5860,-590),ve(410,-5800,-660),ve(400,-5730,-730),ve(400,-5650,-790)],900),e=wr(6,-6e3,{path:i,w:12,h:8,top:12,fog:467002,fogD:.024,hemi:[3430526,658966,2.8]}),t=Zt(66);e.group.add(Wa(i,{w:o=>13+(o>.55&&o<.85?Math.sin((o-.55)/.3*Math.PI)*9:0),h:9,top:13,seed:15,colFloor:5396578,colWall:3949136,colTop:2237998}));let n=new Fe;Cs(i,t,150,{u0:0,u1:1,lmin:2,lmax:13,h:9.1},o=>Xa(n,o,t,1.3,4869720)),e.group.add(n.mesh(Ot({side:Et}))),e.group.add(iu(i,t,420,[4184264,5941503],13,8)),e.group.add(nu(i,t,40,11,13,9,10,3949136));let s=400,r=new Float32Array(s*3);for(let o=0;o<s;o++){let l=i.at(.4+t()*.6,(t()-.5)*22,(t()-.3)*16);r.set([l.x,l.y,l.z],o*3)}let a=new Tt;return a.setAttribute("position",new pn(r,3)),e.group.add(new Di(a,new mi({color:8376575,size:.1,transparent:!0,opacity:.8,blending:Vt,depthWrite:!1}))),e.holdU=.7,e.spawn={u:0,yaw:Math.PI},e}function Ay(){let i=new Ge;i.visible=!1;let e=-3e3,t=new ze(new an(900,24,12),new rt({side:gn,fog:!1,vertexColors:!0}));{let d=t.geometry.attributes.position,p=[];for(let m=0;m<d.count;m++){let v=d.getY(m)/900,x=d.getZ(m)/900,g=new Ve(2771578).lerp(new Ve(16752752),Math.max(0,1-Math.max(0,v)*3.2)*Math.max(0,-x*.5+.6));v<0&&g.set(801370),p.push(g.r,g.g,g.b)}t.geometry.setAttribute("color",new st(p,3))}t.position.set(e,0,0),i.add(t);let n=new ze(new rn(30,24),new rt({color:16769184,fog:!1}));n.position.set(e,40,-800),i.add(n);let s=new An(1600,1600,60,60).rotateX(-Math.PI/2),r=s.attributes.position;for(let d=0;d<r.count;d++)r.setY(d,Math.sin(r.getX(d)*.08)*.25+Math.cos(r.getZ(d)*.11+r.getX(d)*.03)*.3);let a=new ze(s.toNonIndexed(),new yt({color:2779786,roughness:.3,flatShading:!0,side:Et,transparent:!0,opacity:.92}));a.geometry.computeVertexNormals(),a.position.set(e,0,0),i.add(a);let o=new ze(new An(40,700),new rt({color:16763024,transparent:!0,opacity:.35,blending:Vt,depthWrite:!1,fog:!1}));o.rotation.x=-Math.PI/2,o.position.set(e,.4,-380),i.add(o);let l=new Fe;l.box(0,2,0,9,4,40,2763312),l.box(0,6,8,7,5,10,15262420),l.box(0,10,9,4,3,5,15262420),l.shape("cyl",0,14,9,.3,6,.3,2763312),l.box(0,5,-15,.5,8,.5,14174762),l.beam(ve(0,9,-15),ve(0,5,-22),.3,14174762);let c=l.mesh(Ot());c.position.set(e+30,-1,-170),c.rotation.y=1.1,i.add(c);let u=new is(16765104,1060928,1.6);i.add(u);let f=new lr(16763024,2.5);return f.position.set(e,60,-800),f.target.position.set(e,0,0),i.add(f,f.target),{group:i,pos:ve(e,-.12,30),yaw:0,fog:9083568,fogD:.0022}}function Ry(){let i=new Ge;i.visible=!1;let e=ve(0,4e3,0);i.position.copy(e);let t=new Fe,n=16,s=3.2,r=24,a=[3842256,2390440,1527930,930644,663608,464166,331032],o=new Fe;for(let m=0;m<a.length;m++)o.box(0,r/2-(m+.5)*r/a.length,0,n,r/a.length,s,a[m]);let l=o.mesh(new yt({vertexColors:!0,transparent:!0,opacity:.78,roughness:.2,flatShading:!0,depthWrite:!1,emissive:530986,emissiveIntensity:.6}));i.add(l);let c=[[-8,12],[-6.5,9],[-5,5],[-3.6,0],[-3,-5],[-2.2,-9],[-1.2,-11.6],[1.2,-11.6],[2.4,-8],[3.4,-3],[4.5,2],[6,7],[7,10],[8,11]];for(let m=0;m<c.length-1;m++){let[v,x]=c[m],[g,y]=c[m+1],E=-r/2-.6;for(let M of[-s/2-.01,s/2+.01])t.quad(ve(v,x,M),ve(g,y,M),ve(g,E,M),ve(v,E,M),m%2?3814448:4866618);t.quad(ve(v,x,-s/2),ve(g,y,-s/2),ve(g,y,s/2),ve(v,x,s/2),6970960)}t.box(0,-r/2-1.2,0,n+1.4,1.2,s+1.4,5913122),t.box(0,-r/2-.5,0,n+.8,.3,s+.8,12095807);for(let m of[-n/2-.2,n/2+.2])for(let v of[-s/2-.2,s/2+.2])t.box(m,0,v,.25,r+.6,.25,12095807);t.box(0,r/2+.3,s/2+.2,n+.6,.25,.25,12095807),t.box(0,r/2+.3,-s/2-.2,n+.6,.25,.25,12095807);for(let m=0;m<=6;m++)t.box(n/2+.45,r/2-m*r/6,s/2+.2,.4,.06,.06,15262416);t.shape("ico",0,7.5,0,.5,.35,.8,16757322),t.box(0,7.9,0,.2,.25,.3,16757322),t.beam(ve(0,7.9,0),ve(0,12.2,0),.03,2236962);for(let m=0;m<5;m++)t.shape("ico1",-5+m*1.1,10+m%2*.8,.4,.25,.15,.25,14216959);t.shape("ico1",3.2,-1.2,0,1.6,.55,.6,9054768,[0,0,.25]),t.shape("ico1",1.6,-.6,0,.6,.5,.5,9054768);for(let m=0;m<4;m++)t.beam(ve(1.2,-.7,0),ve(-.3-m*.4,-1.8+m*.4,.3),.12,8003624);for(let m=0;m<3;m++)t.shape("cyl6",2.4+m*.6,-7.2+m*.4,.2,.25,1.4+m*.4,.25,3813418);t.box(0,-11,0,2.2,.8,.7,4863012),t.shape("cyl",-.1,-9.6,0,.06,2.2,.06,3811868),i.add(t.mesh(Ot({side:Et})));let u=new Fe;for(let m=0;m<40;m++){let v=m*37%97/97,x=m*61%89/89;u.shape("ico",-6+v*12,-2+x*10,1.62,.05,.05,.05,m%3?6279423:8388528)}for(let m=0;m<3;m++)u.shape("ico",2.4+m*.6,-6.4+m*.6,.3,.15,.3,.15,16742954);u.shape("ico",2.3,-1.6,.7,.18,.18,.18,16760928);for(let m=0;m<8;m++)u.shape("ico",-1.2+Math.cos(m)*.5,-10.2+m*.25,Math.sin(m)*.5,.1,.1,.1,16756784);i.add(u.mesh(ai(16777215,{vertexColors:!0})));let f=new is(12574975,3153946,1.6);i.add(f);let d=new lr(16769216,2.2);d.position.set(10,20,18),d.target.position.copy(e),i.add(d);let p=new Gn(8374527,30,40,1.2);return p.position.set(-10,6,8),i.add(p),{group:i,center:e.clone(),H:r}}function Cy(i=900){let e=new Float32Array(i*3),t=Zt(9);for(let o=0;o<i;o++)e.set([(t()-.5)*40,(t()-.5)*30,(t()-.5)*40],o*3);let n=new Tt;n.setAttribute("position",new pn(e,3));let s=new mi({color:13162720,size:.05,transparent:!0,opacity:.6,depthWrite:!1}),r=new Di(n,s);r.frustumCulled=!1;let a=new As;return{pts:r,mat:s,update(o,l,c=0){a.y+=c*l;let u=n.attributes.position;for(let f=0;f<i;f++){let d=u.getX(f),p=u.getY(f)-l*.15+c*l,m=u.getZ(f),v=((d-o.x)%40+60)%40-20,x=((p-o.y)%30+45)%30-15,g=((m-o.z)%40+60)%40-20;u.setXYZ(f,o.x+v,o.y+x,o.z+g)}u.needsUpdate=!0}}}function $f(i,e){let t=[null,yy(i),vy(),My(),Sy(),Ty(e),Ey()];for(let n of t.slice(1)){for(let s of n.creatures)n.group.add(s.obj);for(let s of n.coins)n.group.add(s)}return{zones:t,surface:Ay(),dio:Ry(),snow:Cy(i?500:900)}}var Pt=V,$t=(i,e,t)=>new Pt(i,e,t),Tr=Math.PI*2,Ya=["jelly","sardine","manta","turtle","firefly","barreleye","siph","frill","colossal","dumbo","seapig","gulper","angler","tube","squat","scaly","sleeper","isopod","snailfish","dragon"],Jf=[0,12,1e3,3e3,4500,6100,6100],Py={1:[17,-7,14],2:[6.2,-4.4,9],3:[8,-5.6,11],4:[7,-4.4,10]};function Kf({scene:i,camera:e,sfx:t,ui:n,text:s,lowSpec:r=!1,seed:a=0}){let o=()=>s(),l=(T,...L)=>{t&&typeof t[T]=="function"&&t[T](...L)},c=a?Zt(a):Math.random,u=[0,1,2,3].sort(()=>c()-.5).slice(0,3),f=Rf();i.add(f.group);let d=$f(r,u);for(let T of d.zones.slice(1))i.add(T.group);i.add(d.surface.group,d.dio.group,d.snow.pts),i.add(e);let p=f.parts,m=new is(2241348,0,.3);i.add(m);let v=new ya(16773852,0,60,.5,.6,1);i.add(v,v.target);let x=new Gn(16773852,0,14,1.2);i.add(x),i.fog=new jr(330260,.02),i.background=new Ve(330260);let g=new ze(new rn(.05,16),new rt({color:16777215,transparent:!0,opacity:.8,depthTest:!1})),y=new ze(new gs(.05,.062,20),new rt({color:13148240,depthTest:!1}));g.add(y),g.position.set(.16,-.12,-.35),g.rotation.set(-.3,-.4,0),g.renderOrder=10,y.renderOrder=11,g.visible=!1,e.add(g);let E=new Nn(.12,.12,1.1,8).rotateX(Math.PI/2),M=new yt({color:9079428,metalness:.5,roughness:.4,flatShading:!0}),P=new Gt(.25,0),R=new Gt(1,1),_=new yt({color:5918792,flatShading:!0,roughness:1}),S=new yt({color:3815998,flatShading:!0,metalness:.6,roughness:.4}),F=new rt({color:16724e3}),U=new Ge;i.add(U);let B=new Gn(16760960,0,30,1.2);i.add(B);let h={mode:"title",zone:0,time:0,t:0,pos:new Pt,yaw:0,tilt:0,v:0,side:0,vy:0,lYaw:0,lPitch:0,wYaw:0,wPitch:0,wpos:$t(0,br,-1.6),eye:$t(0,br,-1.6),light:!0,filter:null,blink:0,carry:null,lensAt:{red:"shelf",green:"shelf",blue:"shelf"},zukan:new Set,coins:0,coinTotal:0,wakes:0,shots:0,hits:0,pi:-1,u:0,holdId:null,holdT:0,seated:!1,everSat:!1,noise:0,checkpoint:0,eyeT:0,eyeDone:!1,waking:0,touchCd:0,curtainCd:0,curtainT:0,curtainOpen:!1,curtainWarned:!1,stalled:!1,alarmed:!1,valves:[!1,!0,!0],fixed:!1,steamCd:0,hotCd:0,carve:[!1,!1,!1],dial:[0,0,0],dialTouched:[!1,!1,!1],readLog:!1,opened:!1,chest:!1,quakeT:-1,torpOpen:!1,loaded:!1,hull:5,shake:0,flash:0,flashCol:new Ve(1,1,1),alarm:0,heat:0,wake:0,depthShown:12,descent:null,queue:[],relax:!1,shakeOn:!0,sinceSay:0},A=new Set,C=T=>A.has(T)?!1:(A.add(T),!0),I=(T,L=5200)=>{n.say(T,L),h.sinceSay=0},k=(T,L)=>h.queue.push({t:h.t+T,fn:L}),N=null,Q=T=>d.zones[T],W=new Nt,Z=new Nt,K=new Nt,ce=new En,ye=new Pt,$=new Pt,ue=new Pt,me=new Pt,Be=new Pt,Me=new Pt,Qe=new Pt,pt=new Pt;function $e(){ce.set(h.tilt,h.yaw,0,"YXZ"),W.setFromEuler(ce),f.group.position.copy(h.pos),f.group.quaternion.copy(W),f.group.updateMatrixWorld(!0),me.set(0,0,-1).applyQuaternion(W),Be.set(1,0,0).applyQuaternion(W),Me.set(0,1,0).applyQuaternion(W)}let mt=T=>Math.atan2(-T.x,-T.z),gt=()=>f.group.localToWorld($t(0,-.3,-6));function at(T){for(let L of d.zones.slice(1))L.group.visible=!1;d.surface.group.visible=!1,d.dio.group.visible=!1,T&&(T.visible=!0)}function zt(T){let L=Q(T);return{fog:new Ve(L.fog),d:L.fogD,h:L.hemi}}let Ft={fog:new Ve(330260),d:.02};function Jt(T){Ft=T,i.fog.color.copy(T.fog),i.fog.density=T.d,i.background.copy(T.fog),T.h&&(m.color.set(T.h[0]),m.groundColor.set(T.h[1]),m.intensity=T.h[2])}function St(T){if(h.zone=T,N=Q(T),at(N.group),Jt(zt(T)),h.pi=-1,h.v=0,h.side=0,h.vy=0,N.path){let L=N.path.frame(N.spawn.u);h.pos.copy(L.p),h.yaw=mt(L.t),h.u=N.spawn.u,h.l=0,h.h=0}else h.pos.copy(N.spawn.pos),h.yaw=N.spawn.yaw;h.tilt=0,h.lYaw=0,h.lPitch=0,h.depthShown=Jf[T],$e()}let On=["red","green","blue"],qt=[{id:"seat",p:p.seatPos,r:.3,ok:()=>h.mode==="walk",label:()=>o().p.sit,act:()=>wt()},{id:"stand",p:p.standPos,r:.12,ok:()=>h.mode==="helm"&&h.zone!==6,label:()=>o().p.stand,act:()=>Ce()},{id:"tube",p:p.tubePos,r:.12,ok:()=>!0,label:()=>o().p.tube,act:()=>{l("click"),I(Y(),8e3)}},{id:"light",p:p.lightPos,r:.1,ok:()=>!0,label:()=>Rn(o().p.light,{s:h.light?o().p.lightOn:o().p.lightOff}),act:()=>bt()},{id:"blink",p:p.blinkPos,r:.11,ok:()=>!0,label:()=>Rn(o().p.blink,{s:o().blinkName[h.blink]}),act:()=>{h.blink=(h.blink+1)%3,l("click"),p.blinkLever.rotation.x=[-.4,0,.4][h.blink]}},{id:"slot",p:p.slotPos,r:.11,ok:()=>!0,label:()=>h.carry?Rn(o().p.slotIn,{c:o().color[h.carry]}):h.filter?Rn(o().p.slotOut,{c:o().color[h.filter]}):o().p.slotEmpty,act:()=>{if(h.carry){let T=h.filter;h.filter=h.carry,h.lensAt[h.carry]="slot",h.carry=T,T&&(h.lensAt[T]="hand"),l("clank")}else h.filter&&(h.carry=h.filter,h.lensAt[h.filter]="hand",h.filter=null,l("clank"))}},...On.map(T=>({id:"lens_"+T,p:p.lenses[T].position,r:.13,ok:()=>h.lensAt[T]==="shelf",label:()=>Rn(o().p.pick,{c:o().color[T]}),act:()=>{h.carry&&(h.lensAt[h.carry]="shelf"),h.carry=T,h.lensAt[T]="hand",l("clank")}})),{id:"book",p:p.bookPos,r:.16,ok:()=>!0,label:()=>o().p.book,act:()=>{l("page"),h.readBook=!0,I(Rn(o().book,{n:h.zukan.size,t:Ya.length}),9e3)}},{id:"log",p:p.logPos,r:.15,ok:()=>!0,label:()=>o().p.log,act:()=>{l("page"),h.readLog=!0,I(o().log+`
`+o().logHint,1e4)}},...[0,1,2].map(T=>({id:"valve"+T,p:p.valvePos[T],r:.2,ok:()=>!0,label:()=>Rn(o().p.valve,{n:o().valveName[T],s:h.valves[T]?o().p.open:o().p.shut}),act:()=>{h.valves[T]=!h.valves[T],l("valve"),h.valveSpin=h.valveSpin||[0,0,0],h.valveSpin[T]=1}})),{id:"restart",p:p.restartPos,r:.16,ok:()=>!0,label:()=>o().p.restart,act:()=>Se()},{id:"rack",p:p.rackPos,r:.35,ok:()=>h.torpOpen,label:()=>h.loaded?o().p.rackDone:o().p.rack,act:()=>Re()},{id:"hatch",p:$t(0,-.15,3),r:.4,ok:()=>!h.torpOpen,label:()=>o().p.hatch,act:null},{id:"chestHome",p:p.chest.position,r:.3,ok:()=>p.chest.visible,label:()=>o().p.chestHome,act:null}];function Ln(){let T=h.eye,L=ue,z=null,G=1.75;for(let ee of qt){if(!ee.ok())continue;let ae=ee.p.clone().sub(T),he=ae.dot(L);if(he<=.05||he>G)continue;ae.addScaledVector(L,-he).length()<ee.r&&(z=ee,G=he)}return z}function Dn(T,L){if(h.zone===1||L)return!0;let z=T.distanceTo(ye);if(z<7)return!0;if(!h.light||z>34)return!1;let G=T.clone().sub(v.position).normalize(),ee=v.target.position.clone().sub(v.position).normalize();return G.dot(ee)>Math.cos(.36+.08)}function bn(){let T=[];if(!N)return T;for(let L of N.creatures)h.zukan.has(L.id)||!L.obj.visible||L.id==="dragon"||T.push({id:"cr_"+L.id,p:L.at(),r:L.r,hold:1,cr:L,label:()=>o().p.look});return h.zone===5&&(N.carvings.forEach((L,z)=>{h.carve[z]||T.push({id:"carve"+z,p:L.mesh.getWorldPosition(new Pt),r:.95,hold:.8,carve:L,label:()=>o().p.look})}),N.dials.forEach((L,z)=>T.push({id:"dial"+z,p:L.group.getWorldPosition(new Pt),r:.4,use:!0,max:18,dial:z,label:()=>Rn(o().p.dial,{s:o().sym[h.dial[z]]})})),h.opened&&!h.chest&&T.push({id:"chest",p:N.chest.getWorldPosition(new Pt),r:1,use:!0,max:22,label:()=>o().p.chest})),T}function X(){let T=h.eye;if(!$h(f,T,ue))return null;let z=null,G=60;for(let ee of bn()){let ae=ee.p.clone().sub(ye),he=ae.dot($);if(he<=.5||he>G||he>(ee.max||45))continue;if(ae.addScaledVector($,-he).length()<ee.r+he*.025){if(ee.cr&&!Dn(ee.p,ee.cr.glow)||ee.carve&&ee.carve.mesh.material.emissiveIntensity<.5)continue;z=ee,G=he}}return z}function yn(T){if(h.zukan.has(T.id))return;h.zukan.add(T.id);let L=o();l("chime"),n.stamp(L.zukan[T.id],h.zukan.size,Ya.length,T.id),I(Rn(L.zukanGot,{name:L.zukan[T.id]})+`
`+L.znote[T.id],4800)}function bt(){h.light=!h.light,l("click"),p.lightSwitch.rotation.x=h.light?0:.7}function wt(){if(h.zone===5&&h.loaded){h.mode="helm",h.seated=!0,l("seat"),Nr();return}h.mode="helm",h.seated=!0,h.lYaw=0,h.lPitch=-.05,l("seat"),h.everSat||(h.everSat=!0,I(n.isTouch?o().seatedTouch:o().seatedPC,7500),k(8,()=>I(o().z1goal))),h.zone===5&&h.chest&&!h.loaded&&I(o().loadFirst),h.zone===4&&h.fixed&&C("z4go")&&I(o().hint.z4seat,3e3)}function Ce(){h.mode="walk",h.seated=!1,h.wpos.set(0,br,-3.6),h.wYaw=Math.PI,h.wPitch=-.05,l("seat")}let kt={jelly:.62,manta:1.3,turtle:.85,barreleye:.45,dumbo:.55,angler:.55,snailfish:.45,isopod:.45},qe=new Pt,Ye=new Pt;function D(T){for(let L of N.creatures){let z=kt[L.id],G=L.obj;if(!z||!G.visible||!G.parent)continue;L.push=L.push||new Pt,L.applied=L.applied||new Pt,L.push.multiplyScalar(Math.exp(-T*.4)),G.position.add(L.push),G.updateMatrixWorld(!0),G.getWorldPosition(qe),Ye.copy(qe).applyMatrix4(cn.toSub);let ee=Math.max(cn.z0,Math.min(cn.z1,Ye.z)),ae=Ye.x,he=Ye.y,De=Ye.z-ee,He=Math.hypot(ae,he,De),de=cn.r+z;L.bumpCd=Math.max(0,(L.bumpCd||0)-T),He<de?(He<1e-4&&(ae=0,he=1,De=0,He=1),Ye.set(ae/He*de,he/He*de,ee+De/He*de).applyMatrix4(cn.toWorld),G.parent.worldToLocal(Ye),G.parent.worldToLocal(qe),Ye.sub(qe),G.position.add(Ye),L.push.add(Ye),!L.touching&&L.bumpCd<=0&&(L.bumpCd=1.6,l("tap"),h.mode==="helm"&&C("bump")&&I(o().bump,4e3)),L.touching=!0):L.touching=!1,L.applied.copy(L.push)}}let b=["look","walk","sit","go","log","done"];function q(){let T=h.tut;T.i++,T.a=0,T.t=0,l("tutTick")}function fe(T,L){let z=h.tut;if(!z)return;z.t+=T;let G=b[z.i];if((G==="look"||G==="walk")&&h.mode==="helm"){z.i=b.indexOf("go"),z.a=0,z.t=0,l("tutTick");return}G==="look"?(z.a+=Math.abs(L.dYaw||0)+Math.abs(L.dPitch||0),z.a>1&&z.t>1.2&&q()):G==="walk"?(z.a+=Math.min(1,Math.hypot(L.mx||0,L.mz||0))*T,z.a>.9&&q()):G==="sit"?h.mode==="helm"&&q():G==="go"?(h.mode==="helm"&&(L.mz||0)>.3&&(z.a+=T),z.a>1.6&&q()):G==="log"?(h.zukan.size>0||z.t>30)&&q():z.t>8&&(h.tut=null),h.tut&&h.zone!==1&&(h.tut=null)}function re(){let T=h.carry;T&&(h.lensAt[T]="shelf",h.carry=null,l("clank"),I(Rn(o().stowed,{c:o().color[T]}),3500))}function Se(){let T=h.valves[0]&&!h.valves[1]&&!h.valves[2];if(p.restart.rotation.z=-.5,k(.6,()=>{p.restart.rotation.z=.5}),!h.stalled){l("clank");return}T?(h.stalled=!1,h.fixed=!0,l("engineStart"),I(o().z4fixed),h.alarm=0):(l("steam"),h.flash=.35,h.flashCol.set(16777215),h.shake=.5,I(o().z4wrong+`
`+o().z4c,7e3))}function Re(){h.loaded||(h.loaded=!0,l("clank"),k(.4,()=>l("clank")),p.loadLamp.material.color.set(4259696),I(o().loaded))}function ne(T){h.dial[T]=(h.dial[T]+1)%4,h.dialTouched[T]=!0;let L=N.dials[T];L.face.material.map=N.symTexs[h.dial[T]],L.face.material.emissiveMap=N.symTexs[h.dial[T]],L.face.material.needsUpdate=!0,L.group.rotation.z-=Tr/4,l("click");let z=Rn(o().dialSet,{n:T+1,s:o().sym[h.dial[T]]});if(h.dial.every((G,ee)=>G===u[ee])){ie();return}h.dialTouched.every(Boolean)&&(z+=`
`+o().z5wrongAll),I(z,3600)}function ie(){h.opened=!0,N.chest.visible=!0,l("door"),I(o().z5open),h.doorSwing=0}function be(){h.chest=!0,N.chest.visible=!1,p.chest.visible=!0,l("clank"),I(o().z5chest,4e3),h.quakeT=0,k(3,()=>{I(o().z5quake,4500),l("roar"),yn(N.dragon)}),k(7.5,()=>{I(o().z5c,7e3),h.torpOpen=!0,l("door")})}function O(T){h.mode="descent",h.descent={t:0,from:h.zone,to:T,swapped:!1,d0:h.depthShown,fromEnv:Ft},h.v=0,h.mode="descent",I(o().descent[h.zone]||"",5e3),l("descend")}function se(T){let L=h.descent;L.t+=T;let z=L.t,G={fog:new Ve(66052),d:.16,h:[330256,0,.05]};if(z<1.6)te(L.fromEnv,G,vi(0,1.6,z));else if(L.swapped)te(G,L.toEnv,vi(4,6,z));else{L.swapped=!0;let ee=h.light;St(L.to),h.light=ee,L.toEnv=zt(L.to),Jt(G)}if(h.depthShown=Va(L.d0,Jf[L.to],vi(.3,5.4,z)),L.t>3.2&&!L.toasted&&(L.toasted=!0,n.toast(o().zone[L.to])),L.t>=6){h.mode="helm",h.descent=null,Jt(zt(h.zone));let ee=o();h.zone===2&&(I(ee.z2,6e3),k(7,()=>I(ee.z2b,6e3))),h.zone===3&&(I(ee.z3,6e3),k(7,()=>I(ee.z3b,7e3))),h.zone===4&&I(ee.z4,6e3),h.zone===5&&(I(ee.z5,5e3),k(6,()=>I(ee.z5b,6500)))}}function te(T,L,z){let G=T.fog.clone().lerp(L.fog,z);i.fog.color.copy(G),i.background.copy(G),i.fog.density=Va(T.d,L.d,z),T.h&&L.h&&(m.color.set(T.h[0]).lerp(new Ve(L.h[0]),z),m.intensity=Va(T.h[2],L.h[2],z))}function we(T){let L=N.path,z=L.nearest(h.pos,h.pi);h.pi=z;let G=L.P[z],ee=L.Rt[z],ae=L.U[z],he=L.T[z],De=h.pos.clone().sub(G),He=De.dot(ee),de=De.dot(ae),ot=De.dot(he),[Ke,Je,Ee]=Py[h.zone],ht=L.S[z]+ot;ht<1&&(ht=1),h.zone===2&&!h.curtainOpen&&(ht=Math.min(ht,L.len*N.curtainU-9));let un=Math.abs(He)>Ke||de<Je||de>Ee;He=Math.max(-Ke,Math.min(Ke,He)),de=Math.max(Je,Math.min(Ee,de)),ot=ht-L.S[z],h.pos.copy(G).addScaledVector(ee,He).addScaledVector(ae,de).addScaledVector(he,ot),h.zone===1&&h.pos.y>-5&&(h.pos.y=-5),un&&Math.abs(h.v)>2&&(h.v*=.9),h.u=ht/L.len,h.l=He,h.h=de}function ge(T,L,z){let G=T.clone().sub(L),ee=G.length();return ee<z&&ee>1e-4?(h.pos.addScaledVector(G,(z-ee)/ee),!0):!1}function xe(){return[h.pos.clone(),f.group.localToWorld($t(0,0,-4.6)),f.group.localToWorld($t(0,0,4.4))]}function Xe(T,L){let z=h.stalled,G=h.zone===3?3.6:h.zone===5?4:5.2,ee=z?0:L.mz||0,ae=z?0:L.mx||0,he=ee>=0?ee*G:ee*G*.5;h.v+=(he-h.v)*Math.min(1,T*(Math.abs(he)>Math.abs(h.v)?.9:1.4)),h.side+=(ae*2.2-h.side)*Math.min(1,T*2);let De=Math.max(-1,Math.min(1,h.lYaw))*Math.min(1,Math.abs(h.v)/2+Math.abs(h.side)*.2)*.75*T,He=z?0:Math.sign(h.lYaw)*Math.max(0,Math.abs(h.lYaw)-.5)*1.2*T*(1-Math.min(1,Math.abs(h.v)/2));h.yaw+=De+He,h.lYaw-=De+He;let de=h.v*Math.sin(h.lPitch)*.95;h.vy+=(de-h.vy)*Math.min(1,T*2),h.tilt+=(Math.max(-.12,Math.min(.12,h.vy*.03))-h.tilt)*Math.min(1,T*2);let ot=$t(-Math.sin(h.yaw),0,-Math.cos(h.yaw)),Ke=$t(Math.cos(h.yaw),0,-Math.sin(h.yaw));h.pos.addScaledVector(ot,h.v*T).addScaledVector(Ke,h.side*T),h.pos.y+=h.vy*T}function nt(T){h.v*=Math.max(0,1-T*1.5),h.side*=Math.max(0,1-T*2),h.vy*=Math.max(0,1-T*2);let L=$t(-Math.sin(h.yaw),0,-Math.cos(h.yaw));h.pos.addScaledVector(L,h.v*T),h.pos.y+=h.vy*T}function pe(T){N.path&&h.zone!==6&&we(T),h.zone===3&&Qa(T),h.zone===4&&xc(T),h.zone===5&&eo()}function Ze(T){for(let L of N.creatures)if(L.flyAt!==void 0){if(!L.fly&&h.u>L.flyAt-.04){let z=gt(),G=z.clone().addScaledVector(me,18).addScaledVector(Be,L.id==="manta"?-14:12).addScaledVector(Me,L.id==="manta"?4:-1),ee=z.clone().addScaledVector(me,2).addScaledVector(Be,L.id==="manta"?16:-14).addScaledVector(Me,L.id==="manta"?.5:2.5),ae=z.clone().addScaledVector(me,6.5).addScaledVector(Me,L.id==="manta"?1.8:.8);L.fly={t:0,curve:new Qi(G,ae.clone().multiplyScalar(2).sub(G.clone().add(ee).multiplyScalar(.5)),ee),dur:L.id==="manta"?7:9},l("whoosh")}if(L.fly){let z=L.fly;z.t+=T;let G=Math.min(1,z.t/z.dur);if(G<1){let ee=z.curve.getPoint(G),ae=z.curve.getPoint(Math.min(1,G+.01));L.obj.position.copy(ee),Ts(L.obj,ae.sub(ee).normalize(),(G-.5)*-.6),z.dir=z.curve.getTangent(G)}else L.obj.position.addScaledVector(z.dir,T*2.5)}}h.u>.97&&O(2)}let it={2:"frill",4:"sleeper"};function Le(T,L){let z=N[L];if(!z)return;let G=h.mode==="walk"&&(h.zone===2?h.wpos.z>-3&&h.wpos.z<0:h.wpos.z>0&&h.wpos.z<3.1),ee=h.zone===2?-1.65:2;if(!z.pass&&G&&h.t-(z.lastPass||-99)>18){z.pass={t:0,z0:ee-11,z1:ee+13,sp:h.zone===2?2.6:1.7},z.trail.pts=[];for(let ae=30;ae>=0;ae--)z.trail.push(f.group.localToWorld($t(-2.4,.15,z.pass.z0-ae*.15)));z.obj.visible=!0,C("shadow"+h.zone)&&k(2.5,()=>I(o().shadow,3500))}if(z.pass){let ae=z.pass;ae.t+=T,ae.z===void 0&&(ae.z=ae.z0);let he=Math.abs(ae.z-ee);ae.z+=T*ae.sp*(he<.6?.22:he<3?.22+.78*(he-.6)/2.4:1);let De=ae.z,He=f.group.localToWorld($t(-2.35+Math.sin(ae.t*1.3)*.12,.15+Math.sin(ae.t*.9)*.1,De));z.place(He),De>ae.z1+4&&(z.pass=null,z.lastPass=h.t,z.obj.visible=!1)}}function _t(T){let L=N.curtain,z=o(),G=N.barreleye;if(G.done)G.leave!==void 0&&G.leave<8&&(G.leave+=T,G.obj.position.addScaledVector(Me,T*.8).addScaledVector(Be,-T*.6));else{let ee=gt(),ae=ee.distanceTo(G.home);if(!G.come&&ae<22&&(G.come=0,G.home2=G.obj.position.clone()),G.come!==void 0){G.come+=T;let he=ee.clone().addScaledVector(me,1.6).addScaledVector(Me,.55);G.come<9&&!(h.zukan.has("barreleye")&&G.come>(G.gotAt||99)+2.5)?(G.obj.position.lerp(he,Math.min(1,T*.9)),Ts(G.obj,ye.clone().sub(G.obj.position).normalize()),h.zukan.has("barreleye")&&!G.gotAt&&(G.gotAt=G.come)):(G.done=!0,G.leave=0)}}if(Le(T,"frill"),L.open<1&&h.curtainOpen&&(L.open=Math.min(1,L.open+T*.25)),!h.curtainOpen){let ee=L.obj.position,ae=ee.distanceTo(h.pos)<30;ae&&C("z2filter")&&k(4,()=>I(z.z2filter,6e3));let he=v.target.position.clone().sub(v.position).normalize(),De=h.light&&h.mode==="helm"&&ae&&ee.clone().sub(v.position).normalize().dot(he)>Math.cos(.42);if(h.curtainCd-=T,De&&h.curtainCd<=0){if(h.curtainT+=T,h.curtainT>1.5){h.curtainT=0;let He=h.filter==="green",de=h.blink===2;He&&de?(h.curtainOpen=!0,l("chimeBig"),I(z.z2open),yn(L)):(L.dim=1.6,h.curtainCd=3.5,l("dim"),I(He?z.z2blink:de?z.z2color:z.z2wrong,5e3))}}else h.curtainT=Math.max(0,h.curtainT-T)}h.u>.985&&O(3)}let It=[];function Kn(){if(It.length)return It;let T=N.giant;for(let L=0;L<T.armSegs.length;L+=3)It.push(T.armSegs[L].p);return It}function Qa(){let T=N.giant,L=!1;for(let ee of xe())for(let ae of T.armSegs){let he=ae.r+1.3;if(ee.distanceToSquared(ae.p)<he*he){let De=ee.clone().sub(ae.p),He=De.length();h.pos.addScaledVector(De,(he-He)/Math.max(He,.01)),L=!0}}let z=N.path.at(.58,-8.2,-3.5),G=N.path.at(.36,-9.5,-2.5);for(let ee of xe()){let ae=G.clone().sub(z),he=Math.max(0,Math.min(1,ee.clone().sub(z).dot(ae)/ae.lengthSq()));ge(ee,z.clone().addScaledVector(ae,he),5.2)&&(L=!0)}L&&(h.v*=.5,h.touchCd<=0&&(h.touchCd=2.5,h.relax||(h.noise=Math.min(1,h.noise+.3)),I(o().z3touch,2500),l("squelch"),h.shake=.35))}function Ir(T){let L=N.giant,z=o();h.touchCd-=T;for(let de of N.creatures)if(de.wander){let ot=de.wander,Ke=h.t*ot.sp;de.place(N.path.at(ot.u+Math.sin(Ke)*.03,ot.l+Math.cos(Ke)*ot.rx,ot.h+Math.sin(Ke*1.7)*ot.ry))}if(h.waking>0){h.waking+=T,h.waking>1.6&&!h.wokeBack&&(h.wokeBack=!0,n.fade(!0),k(.7,()=>{let de=N.checkpoints.filter(Je=>Je<=h.u-.02),ot=de.length?de[de.length-1]:N.checkpoints[0],Ke=N.path.frame(ot);h.pos.copy(Ke.p),h.yaw=mt(Ke.t),h.pi=-1,h.v=0,h.lYaw=0,h.lPitch=0,h.noise=0,L.wake=0,L.eyeOpen=0,h.eyeT=0,n.fade(!1),h.waking=0,h.wokeBack=!1,I(z.z3back,4e3),C("z3red")&&k(4.5,()=>I(z.z3red,6500))}));return}let G=1e9,ee=L.at();for(let de of Kn())G=Math.min(G,de.distanceTo(h.pos));G=Math.min(G,ee.distanceTo(h.pos),N.path.at(.47,-9,-3).distanceTo(h.pos));let ae=1-vi(38,60,G),he=0,De=Math.abs(h.v)+Math.abs(h.side)*.6;if(De>2.3&&(he+=(De-2.3)*.2*ae),h.light&&h.filter!=="red"&&h.mode==="helm"){let de=v.target.position.clone().sub(v.position).normalize(),ot=Math.cos(.36+.1);[ee,N.path.at(.47,-9,-3),...Kn()].some(Je=>{let Ee=Je.clone().sub(v.position),ht=Ee.length();return ht<34&&Ee.dot(de)/ht>ot})?(he+=.3,h.lightOnGiant=!0,C("z3redhint")&&k(1.2,()=>I(z.z3red,6500))):h.lightOnGiant=!1}else h.lightOnGiant=!1;let He=ee.distanceTo(ye);!h.eyeDone&&He<15?(L.eyeOpen=Math.min(1,L.eyeOpen+T*.5),L.lookAt=ye.clone(),C("z3eye")&&(I(z.z3eye,4e3),l("moan")),L.eyeOpen>.6&&(De<.45?h.eyeT+=T:De>.7&&(he+=.5),h.eyeT>3&&(h.eyeDone=!0,I(z.z3eyeShut,3500),l("creak")))):L.eyeOpen>0&&(L.eyeOpen=Math.max(0,L.eyeOpen-T*(h.eyeDone?.35:.6))),h.relax&&(he=0),he>0?h.noise=Math.min(1,h.noise+he*T):h.noise=Math.max(0,h.noise-T*.12),L.wake=h.noise*.6,h.u>.6&&C("z3arm")&&I(z.z3arm,3500),h.noise>=1&&!h.relax&&(h.wakes++,h.waking=.01,L.flash=1.4,L.wake=1,L.eyeOpen=1,h.flash=.55,h.flashCol.set(16734858),h.shake=1.2,l("moan"),l("rumble"),I(z.z3wake,3500),h.v=-3),h.u>.985&&O(4)}function xc(){let T=!1;for(let L of N.chimneys)for(let z of xe()){let G=z.x-L.base.x,ee=z.z-L.base.z,ae=Math.hypot(G,ee);z.y<L.top.y&&ae<3.2?(h.pos.x+=G/Math.max(ae,.01)*(3.2-ae),h.pos.z+=ee/Math.max(ae,.01)*(3.2-ae)):z.y>=L.top.y-.5&&z.y<L.top.y+16&&ae<3.4&&(T=!0,h.pos.x+=G/Math.max(ae,.01)*(3.4-ae),h.pos.z+=ee/Math.max(ae,.01)*(3.4-ae))}T&&h.hotCd<=0&&(h.hotCd=2.5,I(o().z4hot,1800),l("sizzle"),h.shake=.4,h.flash=.25,h.flashCol.set(16744512),h.v*=.3)}let Lr=new lt,Dr=new Nt,ci=new Pt,Ds=new Pt;function ja(T){h.hotCd-=T;let L=0,z=0;for(let G of N.chimneys){for(let ae=0;ae<10;ae++){let he=(h.t*.12+ae/10+G.H*.1)%1;ci.set(G.top.x+Math.sin(ae*3+h.t*.5)*he*1.4,G.top.y+he*15,G.top.z+Math.cos(ae*2+h.t*.4)*he*1.4),Ds.setScalar(.6+he*2.6),Dr.setFromEuler(ce.set(ae,h.t*.2+ae,0)),Lr.compose(ci,Dr,Ds),N.puffs.setMatrixAt(L++,Lr)}let ee=Math.hypot(ye.x-G.top.x,ye.z-G.top.z);z=Math.max(z,1-vi(4,11,ee))}N.puffs.instanceMatrix.needsUpdate=!0,h.heat=z,!h.alarmed&&h.u>N.alarmU&&(h.alarmed=!0,h.stalled=!0,l("alarm",!0),I(o().z4alarm,4500),k(5,()=>I(o().z4b,7500))),h.stalled?(h.alarm=.5+.5*Math.sin(h.t*6),Le(T,"sleeper")):(h.alarm=0,l("alarm",!1)),h.stalled&&h.mode==="walk"&&h.wpos.z>0&&C("z4c")&&k(1.5,()=>I(o().z4c,7e3)),h.u>.985&&O(5)}function eo(){let T=N.arena,L=$t(h.pos.x-T.c.x,0,h.pos.z-T.c.z),z=L.length();z>T.r&&h.pos.addScaledVector(L,-(z-T.r)/z),h.pos.y=Math.max(T.floor+1.9,Math.min(T.top,h.pos.y));for(let G of xe()){let ee=G.x,ae=G.y+6100,he=G.z;if(ee>-17.5&&ee<18&&ae<9.2&&Math.abs(he)<6.6){let He=[ee+17.5,18-ee,9.2-ae,6.6-Math.abs(he)],de=He.indexOf(Math.min(...He));de===0?h.pos.x-=He[0]:de===1?h.pos.x+=He[1]:de===2?h.pos.y+=He[2]:h.pos.z+=Math.sign(he||1)*He[3]}let De=Math.hypot(G.x+1,G.z);ae<21&&De<3.4&&(h.pos.x+=(G.x+1)/Math.max(De,.01)*(3.4-De),h.pos.z+=G.z/Math.max(De,.01)*(3.4-De))}}function Ns(T){let L=v.target.position.clone().sub(v.position).normalize();for(let ee of N.carvings){let ae=ee.mesh.getWorldPosition(new Pt),he=ae.clone().sub(v.position),De=he.length(),de=h.light&&De<28&&he.dot(L)/De>Math.cos(.36+.06)?1.3+Math.sin(h.t*5+ee.k)*.25:ee.seen?.2:.02;ee.mesh.material.emissiveIntensity+=(de-ee.mesh.material.emissiveIntensity)*Math.min(1,T*4)}h.doorSwing!==void 0&&h.doorSwing<1&&(h.doorSwing=Math.min(1,h.doorSwing+T*.5),N.door.rotation.y=-1.7*vi(0,1,h.doorSwing));let z=N.dragon;if(h.quakeT>=0&&(h.quakeT+=T,h.quakeT<6&&(h.shake=Math.max(h.shake,.25+.2*Math.sin(h.quakeT*3))),z.awake=Math.min(1,vi(2.5,6,h.quakeT)),z.awake>0)){let ee=$t(.6,-6081.5,2.2),ae=z.awake,he=ee.clone().add($t(Math.sin(h.t*.7)*2.5*ae,ae*4+Math.sin(h.t*1.1)*.6,Math.cos(h.t*.5)*2.5*ae+ae*3));z.place(he,ye.clone().sub(he).normalize()),z.jaw.rotation.x=.25+Math.sin(h.t*2)*.15*ae}let G=N.snail;G&&!G.came&&gt().distanceTo(G.home)<16&&(G.came=!0)}let oe={s:0,ol:0,oh:0,cd:0,torps:[],rocks:[],bursts:[],spawnT:2,mineT:4,dragonOn:!1,phase:"lead",phaseT:0,biteT:0,charge:null,dead:!1,sinkT:0,gate:.82,speed:6.5};function Nr(){n.fade(!0),k(.9,()=>{let T=d.zones[5].dragon;d.zones[6].group.add(T.obj),d.zones[6].creatures.push(T),T.trail.pts=[],St(6),Object.assign(oe,{s:0,ol:0,oh:0,cd:0,spawnT:3,mineT:6,dragonOn:!1,phase:"lead",phaseT:0,dead:!1,sinkT:0,charge:null}),T.obj.visible=!1,h.hull=5,h.mode="helm",h.seated=!0,n.fade(!1),I(n.isTouch?o().z6Touch:o().z6PC,7e3),l("engineStart")})}function hs(){let T=N.path,L=T.uOfS(oe.s),z=T.frame(L);return{u:L,f:z}}function to(T,L,z){let G;if(z){G=new Ge,G.add(new ze(new Gt(L,0),S));for(let ae=0;ae<8;ae++){let he=new ze(new Ki(.12,.6,5),S),De=new Pt().randomDirection();he.position.copy(De).multiplyScalar(L+.15),he.quaternion.setFromUnitVectors(new Pt(0,1,0),De),G.add(he)}let ee=new ze(new Gt(.16,0),F);ee.position.y=L+.05,G.add(ee)}else{let ee=new Gt(L,0),ae=ee.attributes.position;for(let he=0;he<ae.count;he++)ae.setXYZ(he,ae.getX(he)*(.8+Math.abs(Math.sin(he*7.1))*.4),ae.getY(he)*.85,ae.getZ(he)*(.8+Math.abs(Math.cos(he*3.3))*.4));ee.computeVertexNormals(),G=new ze(ee,_)}G.position.copy(T),U.add(G),oe.rocks.push({m:G,r:L,mine:z,vy:z?0:-(3+c()*2),spin:$t(c(),c(),c()).multiplyScalar(1.5),y0:T.y,ph:c()*Tr})}function hi(T,L=16756832,z=3){let G=new ze(R,new rt({color:L,transparent:!0,opacity:.9,blending:Vt,depthWrite:!1}));G.position.copy(T),U.add(G),oe.bursts.push({m:G,t:0,size:z}),B.position.copy(T),B.intensity=60,B.color.set(L)}function Ur(){if(oe.cd>0)return;oe.cd=.9;let T=oe.phase==="charge",L=new ze(E,M),z=new ze(P,new rt({color:T?16777215:10479871,transparent:!0,opacity:.9,blending:Vt,depthWrite:!1}));z.position.z=.7,z.scale.setScalar(T?1.8:1),L.add(z);let G=gt();L.position.copy(G),U.add(L);let ee=$.clone();L.quaternion.setFromUnitVectors(new Pt(0,0,-1),ee),oe.torps.push({m:L,dir:ee,t:0,flash:T}),h.shots++,l("launch")}function _c(){let T=oe.rocks.map(z=>({p:z.m.position,kind:"rock",o:z})),L=d.zones[5].dragon;return oe.dragonOn&&!oe.dead&&(L.alive.forEach((z,G)=>{z&&T.push({p:L.jointPos(G),kind:L.open[G]?"joint":"armor",k:G})}),oe.phase==="charge"&&T.push({p:L.at(),kind:"head"})),T}function yc(T,L){let z=d.zones[5].dragon,G=o(),ee=h.relax,ae=N.path.len*oe.gate,he=oe.speed+(oe.dead?8*vi(0,4,oe.sinkT):0);oe.s=Math.min(oe.dead?N.path.len:ae,oe.s+he*T),oe.ol=Math.max(-8,Math.min(8,oe.ol+(L.mx||0)*6.5*T)),oe.oh=Math.max(-5.5,Math.min(6.5,oe.oh+(L.mz||0)*5.5*T));let{u:De,f:He}=hs();h.u=De,h.pos.copy(He.p).addScaledVector(He.r,oe.ol).addScaledVector(He.u,oe.oh);let ot=mt(He.t)-h.yaw;for(;ot>Math.PI;)ot-=Tr;for(;ot<-Math.PI;)ot+=Tr;if(h.yaw+=ot*Math.min(1,T*3),h.tilt+=(Math.asin(Math.max(-1,Math.min(1,He.t.y)))*.7+(L.mz||0)*.06-h.tilt)*Math.min(1,T*2),h.depthShown=Va(6088,220,De),oe.cd-=T,L.fire&&Ur(),oe.spawnT-=T,oe.mineT-=T,De>.04&&De<.95&&!oe.dead&&oe.spawnT<=0){oe.spawnT=(oe.phase==="charge"?4:2.2)+c()*1.4;let Je=N.path.at(N.path.uOfS(oe.s+34+c()*10),(c()-.5)*14,11+c()*3);to(Je,1+c()*.9,!1),C("z6rock")&&I(G.z6rock,2500)}if(De>.1&&De<.9&&!oe.dead&&oe.mineT<=0&&(oe.mineT=4.5+c()*2,to(N.path.at(N.path.uOfS(oe.s+55),(c()-.5)*12,(c()-.5)*7),.9,!0)),!oe.dragonOn&&De>.18){oe.dragonOn=!0,z.obj.visible=!0,oe.phase="lead",oe.phaseT=0;let Je=N.path.at(N.path.uOfS(oe.s+70),0,-8);z.trail.pts=[];for(let Ee=60;Ee>=0;Ee--)z.trail.push(N.path.at(N.path.uOfS(oe.s+70-Ee*.8),Math.sin(Ee*.3)*3,-8-Ee*.1));z.place(Je,He.t.clone()),I(G.z6dragon,3500),l("roar")}if(oe.dragonOn&&!oe.dead){if(oe.phaseT+=T,z.awake=1,oe.openT=(oe.openT===void 0?1.5:oe.openT)-T,oe.openT<=0){let Je=z.open.indexOf(!0);if(Je>=0)z.open[Je]=!1,oe.openT=1.2,l("clank");else if(oe.phase==="lead"){let Ee=[0,1,2,3,4].filter(ht=>z.alive[ht]);if(Ee.length){let ht=Ee[Math.floor(c()*Ee.length)];z.open[ht]=!0,oe.openT=ee?7:4.6,l("valve")}}else oe.openT=.5}if(oe.phase==="lead"){let Je=N.path.at(N.path.uOfS(oe.s+40),Math.sin(h.t*.55)*7,Math.cos(h.t*.8)*4),Ee=Je.clone().sub(z.at());Ee.lengthSq()<1e-4&&Ee.copy(He.t),z.place(vc(z.at(),Je,Math.min(1,T*1.5)),Ee.normalize()),z.jaw.rotation.x=.1,(oe.phaseT>11||z.alive.every(ht=>!ht)&&oe.phaseT>2)&&(z.open.fill(!1),z.alive.every(ht=>!ht)?(oe.phase="charge",oe.phaseT=0,oe.charge={d:48},I(G.z6charge,5e3),l("roar")):(oe.phase="bite",oe.phaseT=0,oe.bite={from:z.at(),aim:h.pos.clone()},I(G.z6bite,2500),l("roar")))}else if(oe.phase==="bite"){let Je=Math.min(1,oe.phaseT/3.2),Ee=oe.bite.aim.clone().addScaledVector(He.t,oe.speed*oe.phaseT*.6),ht=oe.bite.from.clone().lerp(Ee,vi(0,1,Je)).addScaledVector(He.u,Math.sin(Je*Math.PI)*4);z.place(ht,Ee.clone().sub(oe.bite.from).normalize()),z.jaw.rotation.x=.2+.5*Je,!oe.bite.done&&ht.distanceTo(h.pos)<3.6&&(oe.bite.done=!0,w(2)),Je>=1&&(oe.phase="lead",oe.phaseT=0)}else if(oe.phase==="charge"){oe.charge.d-=T*9;let Je=h.pos.clone().addScaledVector(me,Math.max(2,oe.charge.d)).addScaledVector(He.r,Math.sin(h.t*1.4)*2);z.place(Je,me.clone().negate()),z.jaw.rotation.x=.7+Math.sin(h.t*8)*.08,z.mouthGlow.material.opacity=.6+Math.sin(h.t*10)*.3,oe.charge.d<3.5&&(w(2),I(G.z6miss,3e3),oe.charge.d=52)}}if(oe.dead&&(oe.sinkT+=T,oe.sinkT<10?z.place(z.at().add($t(0,-T*4,0)).addScaledVector(He.t,-T*6),$t(0,-1,0)):z.obj.visible=!1),oe.dragonOn&&z.obj.visible)for(let Je of z.trail.pts){Qe.subVectors(Je,h.pos);let Ee=Math.max(-4.5,Math.min(4.5,Qe.dot(me)));pt.copy(h.pos).addScaledVector(me,Ee),Qe.subVectors(Je,pt);let ht=Qe.length();ht<3.4&&ht>.001&&Je.copy(pt).addScaledVector(Qe,3.4/ht)}let Ke=_c();for(let Je=oe.torps.length-1;Je>=0;Je--){let Ee=oe.torps[Je];Ee.t+=T;let ht=null,un=.97;for(let le of Ke){if(le.kind==="armor")continue;let We=le.p.clone().sub(Ee.m.position),Lt=We.length();if(Lt<60){let ft=We.dot(Ee.dir)/Lt;ft>un&&(un=ft,ht=We.normalize())}}ht&&Ee.dir.lerp(ht,Math.min(1,T*2.2)).normalize(),Ee.m.position.addScaledVector(Ee.dir,32*T),Ee.m.quaternion.setFromUnitVectors(new Pt(0,0,-1),Ee.dir);let wn=!1;for(let le of Ke){let We=le.kind==="rock"?le.o.r+.9:le.kind==="joint"||le.kind==="armor"?2:3.2;if(Ee.m.position.distanceTo(le.p)<We){if(wn=!0,le.kind==="rock")Gi(le.o),hi(le.p.clone(),le.o.mine?16740416:16763024,le.o.mine?4:2.6),l("boom"),h.hits++;else if(le.kind==="joint")if(h.hits++,z.jhp[le.k]--,z.jhp[le.k]<=0){z.alive[le.k]=!1,z.open[le.k]=!1,oe.openT=Math.min(oe.openT,.6),hi(le.p.clone(),16756800,3.4),l("gearBreak"),h.shake=.5;let Lt=z.alive.filter(ft=>!ft).length;I(Rn(G.z6joint,{n:Lt}),2500)}else hi(le.p.clone(),16765056,1.8),l("boom"),I(G.z6crack,1800);else le.kind==="armor"?(hi(le.p.clone(),12634320,1.2),l("clank"),(C("z6armor")||c()<.25)&&I(G.z6armor,2500)):le.kind==="head"&&(Ee.flash?(oe.dead=!0,z.dead=!0,hi(le.p.clone(),16777215,9),h.flash=.9,h.flashCol.set(16777215),h.shake=1,l("flashBoom"),h.hits++,I(G.z6win,6e3),oe.phase="dead",z.mouthGlow.material.opacity=0,z.awake=.1):(hi(le.p.clone(),16756832,2),l("boom")));break}}(wn||Ee.t>3)&&(U.remove(Ee.m),oe.torps.splice(Je,1))}for(let Je=oe.rocks.length-1;Je>=0;Je--){let Ee=oe.rocks[Je];Ee.mine?Ee.m.position.y=Ee.y0+Math.sin(h.t*1.2+Ee.ph)*.6:(Ee.m.position.y+=Ee.vy*T,Ee.m.rotation.x+=Ee.spin.x*T,Ee.m.rotation.y+=Ee.spin.y*T);let ht=!1;for(let wn of xe())wn.distanceTo(Ee.m.position)<Ee.r+1.6&&(ht=!0);if(ht){Gi(Ee),hi(Ee.m.position.clone(),16752736,3),l("boom"),w(1);continue}(Ee.m.position.clone().sub(h.pos).dot(He.t)<-12||Ee.m.position.y<h.pos.y-30)&&Gi(Ee)}for(let Je=oe.bursts.length-1;Je>=0;Je--){let Ee=oe.bursts[Je];Ee.t+=T,Ee.m.scale.setScalar(.5+Ee.t*Ee.size*2.2),Ee.m.material.opacity=Math.max(0,.9-Ee.t*1.6),Ee.t>.6&&(U.remove(Ee.m),oe.bursts.splice(Je,1))}B.intensity=Math.max(0,B.intensity-T*160),oe.dead&&De>.9&&C("z6up")&&I(G.z6up,5e3),oe.dead&&De>.985&&h.mode!=="surface"&&H()}let vc=(T,L,z)=>T.clone().lerp(L,z);function Gi(T){U.remove(T.m);let L=oe.rocks.indexOf(T);L>=0&&oe.rocks.splice(L,1)}function w(T){if(!oe.dead&&(h.shake=.9,h.flash=.4,h.flashCol.set(16736320),l("thud"),!h.relax)){if(h.hull-=T,h.hull>0){I(o().z6hull,1800);return}I(o().z6sunk,4e3),n.fade(!0),k(1,()=>{for(let L of[...oe.rocks])Gi(L);oe.s=Math.max(0,oe.s-50),oe.ol=0,oe.oh=0,h.hull=5,oe.phase==="charge"?oe.charge={d:52}:(oe.phase="lead",oe.phaseT=0),n.fade(!1)})}}function H(){h.mode="surface",h.surfT=0,n.fade(!0),l("splash"),k(1.2,()=>{at(d.surface.group),h.zone=7;for(let T of[...oe.rocks])Gi(T);h.pos.copy(d.surface.pos),h.yaw=0,h.tilt=0,h.lYaw=0,h.lPitch=.05,Jt({fog:new Ve(d.surface.fog),d:d.surface.fogD,h:[16765104,1060928,.4]}),h.light=!1,h.depthShown=0,n.fade(!1),I(o().surface,5e3),l("gulls"),k(7,()=>{h.mode="end",n.ending(j())})})}function j(){return{time:h.time,zukan:h.zukan.size,total:Ya.length,wakes:h.wakes,shots:h.shots,hits:h.hits,coins:h.coins,coinTotal:h.coinTotal,ids:[...h.zukan]}}function Y(){let T=o().hint;if(!h.everSat)return T.walk;switch(h.zone){case 1:return T.z1;case 2:return T.z2;case 3:return T.z3;case 4:return h.stalled?T.z4:h.fixed?T.z4seat:T.z4pre;case 5:return h.opened?h.chest?T.z5load:T.z5chest:T.z5;default:return T.z6}}function J(){h.mode="walk",h.time=0,St(1),h.coinTotal=d.zones.slice(1).reduce((T,L)=>T+L.coins.length,0),h.wpos.set(0,br,-1.4),h.wYaw=0,h.wPitch=-.08,h.eye.copy(h.wpos),I(o().intro,7e3),h.tut={i:0,a:0,t:0},l("startDive")}let Te={a:0};function ke(T,L={}){h.t+=T;for(let le=h.queue.length-1;le>=0;le--)if(h.t>=h.queue[le].t){let We=h.queue[le];h.queue.splice(le,1),We.fn()}if(h.sinceSay+=T,h.mode==="title"){Ae(T);return}h.mode!=="end"&&(h.time+=T);let z=L.dYaw||0,G=L.dPitch||0;if(h.mode==="walk"?(h.wYaw-=z,h.wPitch=Math.max(-1.35,Math.min(1.35,h.wPitch-G))):(h.lYaw=Math.max(-1.22,Math.min(1.22,h.lYaw-z)),h.lPitch=Math.max(-1.05,Math.min(1.05,h.lPitch-G))),L.light&&h.mode!=="end"&&bt(),fe(T,L),h.mode==="descent")se(T);else if(h.mode==="helm"&&h.zone>=1&&h.zone<=5)Xe(T,L),pe(T);else if(h.mode==="walk"){nt(T),pe(T);let le=1.7,We=$t(-Math.sin(h.wYaw),0,-Math.cos(h.wYaw)),Lt=$t(Math.cos(h.wYaw),0,-Math.sin(h.wYaw));h.wpos.addScaledVector(We,(L.mz||0)*le*T).addScaledVector(Lt,(L.mx||0)*le*T),Cf(h.wpos,h.torpOpen),h.walkPh=(h.walkPh||0)+Math.hypot(L.mx||0,L.mz||0)*T*9}else(h.mode==="surface"||h.mode==="end")&&(h.pos.y=d.surface.pos.y+Math.sin(h.t*.8)*.08,h.tilt=Math.sin(h.t*.6)*.03);h.zone===6&&h.mode==="helm"&&yc(T,L),$e();let ee=h.mode==="walk"?h.wpos.clone().setY(br+Math.sin(h.walkPh||0)*.02):Af;if(h.eye.lerp(ee,Math.min(1,T*7)),h.mode==="walk"?ce.set(h.wPitch,h.wYaw,0,"YXZ"):ce.set(h.lPitch,h.lYaw,0,"YXZ"),K.setFromEuler(ce),ue.set(0,0,-1).applyQuaternion(K),ye.copy(f.group.localToWorld(h.eye.clone())),Z.copy(W).multiply(K),h.shake>0&&h.shakeOn){let le=h.shake*.04;ye.add($t((Math.random()-.5)*le,(Math.random()-.5)*le,(Math.random()-.5)*le))}h.shake=Math.max(0,h.shake-T*1.5),e.position.copy(ye),e.quaternion.copy(Z),$.set(0,0,-1).applyQuaternion(Z);let ae=h.filter?p.lensCol[h.filter]:16773852;v.color.set(ae),x.color.set(ae);let he=h.blink===0?1:h.blink===1?Math.sin(h.t*Tr*.8)>0?1:.06:Math.sin(h.t*Tr*2.2)>0?1:.06,De=h.light&&h.zone>=1&&h.zone<=6&&h.mode!=="descent",He=h.filter?.75:1;v.intensity=De?280*he*He:0,x.intensity=De?5*he*He:0,v.position.copy(gt()),x.position.copy(v.position).addScaledVector(me,1.5),h.mode==="walk"?v.target.position.copy(v.position).addScaledVector(me,20):v.target.position.copy(v.position).addScaledVector($,20),v.target.updateMatrixWorld(),p.lightLamp.material.color.set(h.light?9240476:3153952),p.slotLens.visible=!!h.filter,h.filter&&p.slotLens.material.color.set(p.lensCol[h.filter]);for(let le of On)p.lenses[le].visible=h.lensAt[le]==="shelf";g.visible=!!h.carry,h.carry&&g.material.color.set(p.lensCol[h.carry]),p.needles.forEach((le,We)=>{le.rotation.z=[-(h.depthShown/7e3)*4+2,-Math.abs(h.v)*.4+1,h.stalled?-1.3:.4+Math.sin(h.t*3)*.05,(h.noise||0)*-2.4+1.2][We]}),p.flywheel.rotation.x+=T*(h.stalled?.3:2+Math.abs(h.v)*1.5),h.valveSpin&&h.valveSpin.forEach((le,We)=>{le>0&&(p.valves[We].rotation.x+=T*9*(h.valves[We]?1:-1),h.valveSpin[We]=Math.max(0,le-T*1.6))});let de=[3833087,16722464,16738864],ot=[.3,1,.85];if(p.therms.forEach((le,We)=>{le.material.color.set(de[We]),le.scale.y=ot[We]}),p.valveLamps.forEach((le,We)=>le.material.color.set(h.valves[We]?4259696:6295568)),f.alarm.intensity=h.alarm*3.2,p.alarmLamps.forEach(le=>le.material.color.setRGB(.2+h.alarm*.8,.03,.02)),f.lights.forEach((le,We)=>{le.intensity=h.stalled?1.2+(Math.sin(h.t*13+We*2)>.7?.8:0):2.4}),h.torpOpen){let le=p.torpedoDoor;le.rotation.y+=(-1.9-le.rotation.y)*Math.min(1,T*2),le.userData.open=!0}if(cn.toWorld.copy(f.group.matrixWorld),cn.toSub.copy(cn.toWorld).invert(),cn.on=h.zone>=1&&h.zone<=6,N&&h.zone<=6){for(let le of N.creatures)le.applied&&(le.obj.position.sub(le.applied),le.applied.set(0,0,0)),le.update(h.t,T);for(let le of N.coins){if(le.userData.taken)continue;le.rotation.y+=T*2;let We=f.group.worldToLocal(le.position.clone()),Lt=Math.max(-5.6,Math.min(5.8,We.z));Math.hypot(We.x,We.y,We.z-Lt)<2.6&&(le.userData.taken=!0,le.visible=!1,h.coins++,l("coin"))}}h.mode!=="descent"&&N&&(h.zone===1?Ze(T):h.zone===2?_t(T):h.zone===3?Ir(T):h.zone===4?ja(T):h.zone===5&&Ns(T)),N&&h.zone>=1&&h.zone<=6&&D(T),d.snow.update(ye,T,h.mode==="descent"?14:h.zone===6?-4:0),d.snow.pts.visible=h.zone>=1&&h.zone<=6;let Ke=null,Je=null,Ee=!1,ht=0,un=h.mode==="descent"||h.mode==="surface"||h.mode==="end"||h.waking>0,wn=!un&&h.mode==="helm"&&h.zone!==6;if(L.stand&&wn&&Ce(),L.stow&&h.carry&&h.mode!=="end"&&re(),!un){let le=Ln();if(le)Ke=le.label(),Ee=!0,Je=le.act?"use":"info",L.use&&le.act&&le.act(),h.holdId=null,h.holdT=0;else if(h.zone!==6){let We=X();if(We){if(Ee=!0,Ke=We.label(),We.use)Je="use",L.use&&(We.dial!==void 0?ne(We.dial):We.id==="chest"&&be());else if(Je="stamp",h.holdId!==We.id&&(h.holdId=We.id,h.holdT=0),h.holdT+=T,ht=Math.min(1,h.holdT/We.hold),h.holdT>=We.hold){if(h.holdId=null,h.holdT=0,We.cr)yn(We.cr);else if(We.carve){let Lt=We.carve.k;h.carve[Lt]=!0,We.carve.seen=!0,l("chime");let ft=o(),Ht=Rn(ft.carve,{p:ft.place[Lt],s:ft.sym[We.carve.sym]});h.carve.every(Boolean)&&(Ht+=`
`+Rn(ft.carveAll,{list:u.map((Qn,no)=>ft.place[no]+"\u300C"+ft.sym[Qn]+"\u300D").join(" ")})),I(Ht,6e3)}}}else h.holdId=null,h.holdT=0}}n.prompt(Ke,Je,Ee,ht),h.flash=Math.max(0,h.flash-T*.8),n.hud({mode:h.mode,zone:h.zone,depth:h.depthShown,zukan:h.zukan.size,total:Ya.length,coins:h.coins,noise:h.zone===3&&h.mode!=="descent"?h.noise:-1,hull:h.zone===6&&h.mode==="helm"?h.hull:-1,light:h.light,filter:h.filter,blink:h.blink,carry:h.carry,fire:h.zone===6&&h.mode==="helm",canStand:wn,canStow:!!h.carry&&h.mode!=="end",tut:h.tut?{k:b[h.tut.i],i:Math.min(h.tut.i+1,b.length-1),n:b.length-1}:null,canLight:h.zone>=2&&h.zone<=6}),l("update",{zone:h.zone,mode:h.mode,speed:Math.abs(h.v)+(h.zone===6?3:0),depth:h.depthShown,noise:h.noise,stalled:h.stalled,heat:h.heat,light:h.light&&h.blink>0?he:0})}function Ae(T){at(d.dio.group),Te.a+=T*.12,e.fov!==34&&(e.fov=34,e.updateProjectionMatrix());let L=d.dio.center,z=e.aspect>1.2,G=Math.sin(Te.a*2.2)*.2,ee=Math.tan(e.fov*Math.PI/360),ae=Math.max(15/ee,11.5/(ee*e.aspect));e.position.set(L.x+Math.sin(G)*ae,L.y+.4+Math.sin(Te.a*1.5)*.6,L.z+Math.cos(G)*ae),e.lookAt(L.x,L.y-.7,L.z),z&&e.rotateY(.17),i.fog.density=.004,i.fog.color.set(330260),i.background.set(330260),m.intensity=.2,v.intensity=0,x.intensity=0,d.snow.update(e.position,T,.3),d.snow.pts.visible=!0,ye.copy(e.position)}return{S:h,ZUKAN:Ya,step:ke,start:J,hint:Y,debug:{W:d,sub:f,C:oe,order:u,get Z(){return N},probe(){return{tw:$h(f,h.eye,ue),eye:h.eye.toArray().map(T=>+T.toFixed(2)),dir:ue.toArray().map(T=>+T.toFixed(2)),list:bn().map(T=>{let L=T.p.clone().sub(ye),z=L.dot($);return T.id+" t"+z.toFixed(1)+" perp"+L.addScaledVector($,-z).length().toFixed(2)})}},enterZone:T=>{St(T),h.mode="helm",h.seated=!0,h.everSat=!0},aimLocal(T){let L=T.clone().sub(h.eye).normalize();h.mode==="walk"?(h.wYaw=Math.atan2(-L.x,-L.z),h.wPitch=Math.asin(L.y)):(h.lYaw=Math.atan2(-L.x,-L.z),h.lPitch=Math.asin(L.y))},aimWorld(T){let L=f.group.worldToLocal(T.clone());this.aimLocal(L)},toClimb:Nr,startDescent:O,sit:wt,stand:Ce,camPos:ye,camDir:$},order:u,skipTut:()=>{h.tut=null},setRelax:T=>{h.relax=T},setShake:T=>{h.shakeOn=T},look:()=>({flash:h.flash,flashCol:h.flashCol,alarm:h.alarm,heat:h.heat,wake:h.zone===3?h.noise:0,deep:h.zone>=2&&h.zone<=6?1:0,descent:h.mode==="descent"?1:0}),fov:()=>h.zone===6&&h.mode==="helm"?4:0,fire:()=>{h.zone===6&&h.mode==="helm"&&Ur()}}}var Za={label:"NIGHT DIORAMA",no:"06"},Iy="Wonderloom",hu="abyssalriches",_e=i=>document.querySelector(i),su=new URLSearchParams(location.search),Si=(navigator.language||"en").toLowerCase().startsWith("ja")?"ja":"en";(su.get("lang")==="ja"||su.get("lang")==="en")&&(Si=su.get("lang"));var Hi=()=>bf[Si],Pn="ontouchstart"in window||window.matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",Pn);var vt={sens:1,fov:78,shake:!0,quality:Pn?"low":"high",relax:!1};try{Object.assign(vt,JSON.parse(localStorage.getItem(hu+".settings")||"{}"))}catch{}var Ja=()=>{try{localStorage.setItem(hu+".settings",JSON.stringify(vt))}catch{}},In=_e("#scene"),$n;try{if($n=new jl({canvas:In,antialias:!Pn,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),!$n.getContext())throw new Error("no webgl")}catch(i){throw _e("#title .card").innerHTML=`<h1>${Hi().title}</h1><p>${Hi().noWebgl}</p><p class="webgl-fix">${Hi().noWebglFix}</p>`,_e("#title").classList.add("show"),i}$n.toneMapping=vs;$n.toneMappingExposure=1.05;$n.outputColorSpace=dn;var rp=new ea,ls=new fn(vt.fov,1,.05,9500),Ps=new ac,Is=new ic($n);Is.addPass(new sc(rp,ls));var mc=new vr(new Pe(256,256),.75,.55,.62);Is.addPass(mc);var uu=new yr({uniforms:{tDiffuse:{value:null},uTime:{value:0},uDeep:{value:0},uAlarm:{value:0},uHeat:{value:0},uWake:{value:0},uDescent:{value:0},uFlash:{value:0},uFlashCol:{value:new Ve(1,1,1)},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uDeep, uAlarm, uHeat, uWake, uDescent, uFlash, uAspect; uniform vec3 uFlashCol; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv; vec2 d = uv - 0.5; d.x *= uAspect; float r = dot(d, d);
      // heat: the water itself shivers
      uv += uHeat * 0.004 * vec2(sin(uv.y * 60.0 + uTime * 7.0), cos(uv.x * 52.0 + uTime * 6.0));
      // the descent: a slow sway
      uv += uDescent * 0.003 * vec2(sin(uTime * 1.3 + uv.y * 6.0), 0.0);
      vec3 c = texture2D(tDiffuse, uv).rgb;
      // a faint split of colour at the edges, like old glass
      float ca = 0.0016 + uDeep * 0.0014;
      c.r = mix(c.r, texture2D(tDiffuse, uv + (uv - 0.5) * ca).r, 0.6);
      c.b = mix(c.b, texture2D(tDiffuse, uv - (uv - 0.5) * ca).b, 0.6);
      // the giant's skin pulses pink when it stirs
      c += vec3(0.5, 0.1, 0.3) * uWake * uWake * (0.5 + 0.5 * sin(uTime * 5.0)) * (0.15 + r * 0.6);
      // the alarm: a red breath
      c = mix(c, c * vec3(1.25, 0.45, 0.4) + vec3(0.08, 0.0, 0.0), uAlarm * (0.55 + 0.45 * sin(uTime * 7.0)));
      // the deep: the dark closes in from the edge
      c *= 1.0 - r * (0.55 + uDeep * 0.55);
      c += (h(vUv * vec2(1213.9, 787.2) + uTime) - 0.5) * (0.02 + uDeep * 0.012);
      c = mix(c, uFlashCol, uFlash);
      gl_FragColor = vec4(c, 1.0);
    }`});Is.addPass(uu);Is.addPass(new rc);var $a=_e("#msg"),Ly=_e("#msgText"),Qf=null,jf=null,ep=null,ru=0,tp=new Ve(1,1,1),pc=null,ap={},du={isTouch:Pn,say(i,e=4500){let t=/^[「"]/.test(i);$a.classList.toggle("captain",t),_e("#who").textContent=Hi().captain,Ly.textContent=i,$a.classList.add("show"),clearTimeout(Qf),Qf=setTimeout(()=>$a.classList.remove("show"),e)},prompt(i,e,t,n){let s=_e("#cross");s.classList.toggle("aim",!!t),s.classList.toggle("stamp",e==="stamp"),e==="stamp"&&s.style.setProperty("--p",(n||0).toFixed(3)),document.body.classList.toggle("canuse",!!i&&e==="use");let r=_e("#prompt");if(!i){r.classList.remove("show");return}let a=(e==="use"&&!Pn?"[E] ":"")+i;r.textContent!==a&&(r.textContent=a),r.classList.add("show")},fade(i){_e("#fade").classList.toggle("show",i)},flash(){},shake(){},hud:i=>Uy(i),toast(i){let e=_e("#toast"),t=tn.S.zone;e.querySelector("small").textContent=Hi().zones[t-1]||"",e.querySelector("b").textContent=i,e.classList.add("show"),clearTimeout(jf),jf=setTimeout(()=>e.classList.remove("show"),3200)},stamp(i,e,t,n){pc={name:i,n:e,total:t,id:n}},ending:i=>setTimeout(()=>op(i),400)},tn=Kf({scene:rp,camera:ls,sfx:Ps,ui:du,text:Hi,lowSpec:Pn});tn.setShake(vt.shake);tn.setRelax(vt.relax);var Er=_e("#cardCv"),au=Er.getContext("2d"),Ar=document.createElement("canvas");Ar.width=180;Ar.height=120;var Dy=Ar.getContext("2d");function Ny(i){let e=$n.domElement.width,t=$n.domElement.height,n=t*.62,s=n*1.5;s>e&&(s=e,n=e/1.5),au.drawImage($n.domElement,(e-s)/2,(t-n)/2,s,n,0,0,Er.width,Er.height);let r=au.getImageData(0,0,Er.width,Er.height),a=r.data;for(let u=0;u<a.length;u+=4)a[u]=Math.min(255,a[u]*1.08+6),a[u+1]=Math.min(255,a[u+1]*1.05+6),a[u+2]=Math.min(255,a[u+2]*.98+8);au.putImageData(r,0,0),_e("#cardCap").textContent=i.name,_e("#cardNo").textContent=`${i.n}/${i.total}`;let o=_e("#card");o.classList.remove("show"),o.offsetWidth;let l=o.querySelector(".st");l.style.animation="none",l.offsetWidth,l.style.animation="",o.classList.add("show"),clearTimeout(ep),ep=setTimeout(()=>o.classList.remove("show"),3e3);let c=_e("#flash");c.style.setProperty("--fo","0.4"),c.classList.remove("on"),c.offsetWidth,c.classList.add("on"),Dy.drawImage(Er,0,0,Ar.width,Ar.height),ap[i.id]={url:Ar.toDataURL("image/jpeg",.75)}}var _n={};function Uy(i){let e=Hi(),t=document.body.classList,n=Math.round(i.depth).toLocaleString("en-US");n!==_n.dep&&(_e("#depth").textContent=n,_n.dep=n);let s=e.zone[i.zone]||"";s!==_n.zn&&(_e("#zoneName").textContent=s,_n.zn=s);let r=`${e.hud.zukan} ${i.zukan}/${i.total}`;r!==_n.zk&&(_e("#zk").textContent=r,_n.zk=r);let a=i.coins?`${e.hud.coins} ${i.coins}`:"";a!==_n.kb&&(_e("#kb").textContent=a,_n.kb=a);let o={red:"#ff6a5a",green:"#7dffa0",blue:"#79b6ff"},l=i.canLight?`${i.light}|${i.filter}|${i.blink}`:"";if(l!==_n.lk)if(_n.lk=l,!i.canLight)_e("#lt").innerHTML="";else{let f=`<i style="background:${i.light?o[i.filter]||"#fff6d8":"#3a4a50"}"></i>`,d=[e.btn.light+" "+(i.light?e.p.lightOn:e.p.lightOff)];i.light&&i.filter&&d.push(e.color[i.filter]),i.light&&i.blink&&d.push(e.blinkName[i.blink]),_e("#lt").innerHTML=f+d.join(" \xB7 ")}_e("#lightBtn").classList.toggle("on",!!i.light);let c=i.mode==="helm";if(t.toggle("shownoise",i.noise>=0),i.noise>=0){let f=Math.round(i.noise*100);f!==_n.nz&&(_e("#noise i").style.width=f+"%",_n.nz=f),t.toggle("loud",i.noise>.6)}if(t.toggle("showhull",i.hull>=0),i.hull>=0&&i.hull!==_n.hull){let f=_e("#hull .pips");f.children.length!==5&&(f.innerHTML="<i></i>".repeat(5)),[...f.children].forEach((d,p)=>d.classList.toggle("off",p>=i.hull)),_n.hull=i.hull}t.toggle("canlight",!!i.canLight&&(c||i.mode==="walk")),t.toggle("canfire",!!i.fire),t.toggle("tut",!!i.tut);let u=i.tut?`${i.tut.k}|${i.tut.i}|${Si}`:"";if(u!==_n.tk&&(_n.tk=u,i.tut)){let f=e.tut,d=i.tut.k==="done";_e("#tutLabel").textContent=d?f.label:`${f.label}  ${i.tut.i}/${i.tut.n}`,_e("#tutText").textContent=f[i.tut.k][Pn?1:0],_e("#tutSkip").textContent=Pn?f.skip:f.skipKey,_e("#tutSkip").style.visibility=d?"hidden":"visible",_e("#tutDots").innerHTML=Array.from({length:i.tut.n},(m,v)=>`<i class="${v<i.tut.i?"on":""}"></i>`).join("");let p=_e("#tut");p.classList.remove("flash"),p.offsetWidth,p.classList.add("flash")}t.toggle("canstand",!!i.canStand),t.toggle("canstow",!!i.canStow),t.toggle("firing",!!i.fire)}function Fy(i){let e=Math.floor(i/60),t=Math.floor(i%60);return`${e}:${String(t).padStart(2,"0")}`}var np=null;function op(i){np=i;try{localStorage.setItem(hu+".cleared","1")}catch{}document.pointerLockElement&&document.exitPointerLock();let e=Hi(),t=e.ending,n=i.shots?Math.round(i.hits/i.shots*100):0,s=[i.wakes===0&&!vt.relax&&t.noWake,i.zukan>=i.total&&t.all,i.shots>=10&&n>=80&&t.sharp,i.coins>=Math.ceil(i.coinTotal*.8)&&t.rich].filter(Boolean),r=tn.ZUKAN.map((o,l)=>{let c=ap[o],u=i.ids.includes(o),f=l*37%7-3;return c?`<figure style="--r:${f}deg"><img src="${c.url}" alt=""><figcaption>${e.zukan[o]}</figcaption></figure>`:`<figure class="miss" style="--r:0deg"><div>${u?"\u25CE":"?"}</div><figcaption>${u?e.zukan[o]:"&nbsp;"}</figcaption></figure>`}).join(""),a=_e("#ending");a.innerHTML=`
    <div class="card">
      <div class="series">${Za.label} ${Za.no}</div>
      <h2>${t.title}</h2>
      ${t.lines.map(o=>`<p>${o}</p>`).join("")}
      <div class="stats">
        <span>${t.time}<b>${Fy(i.time)}</b></span><span>${t.zukan}<b>${i.zukan}/${i.total}</b></span>
        <span>${t.wakes}<b>${i.wakes}</b></span><span>${t.acc}<b>${n}%</b></span><span>${t.coins}<b>${i.coins}/${i.coinTotal}</b></span>
      </div>
      ${s.length?`<div class="badges">${s.map(o=>`<span>${o}</span>`).join("")}</div>`:""}
      <h4>${t.album}</h4>
      <div class="strip">${r}</div>
      <p class="support">${t.support}</p>
      <p class="dim small">${t.prev}</p>
      <p class="credit">${e.title} \xB7 ${Iy} \xB7 Made with three.js</p>
      <div class="row"><button id="againBtn" class="primary">${t.again}</button><button id="endLang">${e.lang}</button></div>
    </div>`,a.classList.add("show"),pu=!0,document.body.classList.remove("playing"),_e("#againBtn").addEventListener("click",()=>location.reload()),_e("#endLang").addEventListener("click",()=>{Si=Si==="ja"?"en":"ja",cs(),op(np)})}function cs(){let i=Hi();document.documentElement.lang=Si,document.title=i.title+" \xB7 "+Za.label,document.querySelectorAll(".series").forEach(e=>{e.textContent=`${Za.label} ${Za.no}`}),_e("#tTitle").textContent=i.title,_e("#tEn").textContent=Si==="ja"?"ABYSSAL RICHES":"\u6DF1\u6DF5\u8CC7\u6E90",_e("#tSub").textContent=i.subtitle,_e("#tPlay").textContent=i.playtime,_e("#tCtrl").textContent=Pn?i.controlsTouch:i.controlsPC,_e("#startBtn").textContent=i.start,_e("#langBtn").textContent=i.lang,_e("#langBtn2").textContent=i.lang,_e("#hintBtn").textContent=i.hintBtn,_e("#setBtn").textContent=i.settings,_e("#soundBtn").textContent=i.sound+(Ps.muted?" \xD7":""),_e("#pauseText").textContent=i.clickToPlay,_e("#useBtn").textContent=i.btn.use,_e("#lightBtn").textContent=i.btn.light,_e("#fireBtn").textContent=i.btn.fire,_e("#standBtn").innerHTML=(Pn?"":"<kbd>Q</kbd>")+i.btn.stand,_e("#stowBtn").innerHTML=(Pn?"":"<kbd>G</kbd>")+i.btn.stow,_e("#noise small").textContent=i.hud.noise,_e("#hull small").textContent=i.hud.hull,_e("#who").textContent=i.captain,_e("#relaxLabel").textContent=i.relax,_e("#relaxBtn").textContent=vt.relax?i.on:i.off,_e("#sensLabel").textContent=i.sens,_e("#fovLabel").textContent=i.fov,_e("#shakeLabel").textContent=i.shake,_e("#qLabel").textContent=i.quality,_e("#shakeBtn").textContent=vt.shake?i.on:i.off,_e("#qBtn").textContent=vt.quality==="high"?i.qHigh:i.qLow,_e("#setTitle").textContent=i.settings,_e("#closeSet").textContent=i.close,_n={}}function fu(){let i=vt.quality==="high";$n.setPixelRatio(Math.min(window.devicePixelRatio||1,i?2:1)),mc.enabled=!0,mc.strength=i?.75:.6,dp()}var Cr=new Set,At={dYaw:0,dPitch:0,use:!1,light:!1,fire:!1,stand:!1,stow:!1},Jn={id:null,mx:0,mz:0},li=!1,pu=!1,Rr=!1,bi=!1;window.addEventListener("keydown",i=>{if(!li)return;let e=i.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&i.preventDefault(),Cr.add(e),!i.repeat&&((e==="KeyE"||e==="Enter")&&(At.use=!0),(e==="KeyF"||e==="KeyL")&&(At.light=!0),e==="KeyQ"&&(At.stand=!0),e==="KeyX"&&tn.skipTut(),e==="KeyG"&&(At.stow=!0),e==="Space"&&(bi=!0),e==="KeyH"&&du.say(tn.hint(),9e3))});window.addEventListener("keyup",i=>{Cr.delete(i.code),i.code==="Space"&&(bi=!1)});window.addEventListener("blur",()=>{Cr.clear(),bi=!1});var ip=()=>.0022*vt.sens,Ka=!("requestPointerLock"in In);document.addEventListener("mousemove",i=>{li&&(document.pointerLockElement!==In&&!(Ka&&i.buttons)||(At.dYaw+=i.movementX*ip(),At.dPitch+=i.movementY*ip()))});document.addEventListener("pointerlockerror",()=>{Ka=!0,Rr=!1,_e("#pause").classList.remove("show")});In.addEventListener("mousedown",i=>{if(!(!li||Pn)){if(document.pointerLockElement!==In&&!Ka){gc();return}i.button===0&&(tn.S.zone===6&&tn.S.mode==="helm"?bi=!0:At.use=!0),i.button===2&&(At.light=!0)}});In.addEventListener("mouseup",i=>{i.button===0&&(bi=!1)});In.addEventListener("contextmenu",i=>i.preventDefault());function gc(){if(!(Pn||Ka))try{let i=In.requestPointerLock({unadjustedMovement:!1});i&&i.catch&&i.catch(()=>In.requestPointerLock())}catch{In.requestPointerLock()}}document.addEventListener("pointerlockchange",()=>{Pn||(Rr=li&&!pu&&!Ka&&document.pointerLockElement!==In,_e("#pause").classList.toggle("show",Rr&&!_e("#settings").classList.contains("show")),Rr&&(Cr.clear(),bi=!1))});_e("#pause").addEventListener("click",()=>{gc()});var fc=56,ou=.12,mu=new Map,Ls=_e("#stick"),lp=_e("#knob");function Oy(){let i=Ls.getBoundingClientRect();return{x:i.left+i.width/2,y:i.top+i.height/2}}function cp(i){let e=Oy(),t=i.clientX-e.x,n=i.clientY-e.y,s=Math.hypot(t,n);s>fc&&(t*=fc/s,n*=fc/s);let r=Math.min(1,s/fc),a=r<ou?0:Math.pow((r-ou)/(1-ou),1.2),o=Math.atan2(n,t);Jn.mx=Math.cos(o)*a,Jn.mz=-Math.sin(o)*a,lp.style.transform=`translate(${t}px, ${n}px)`}function By(){Jn.id=null,Jn.mx=0,Jn.mz=0,lp.style.transform="",Ls.classList.remove("on")}Ls.addEventListener("touchstart",i=>{if(i.preventDefault(),i.stopPropagation(),!li||Jn.id!==null)return;let e=i.changedTouches[0];Jn.id=e.identifier,Ls.classList.add("on"),cp(e)},{passive:!1});Ls.addEventListener("touchmove",i=>{i.preventDefault(),i.stopPropagation();for(let e of i.changedTouches)e.identifier===Jn.id&&cp(e)},{passive:!1});var hp=i=>{for(let e of i.changedTouches)e.identifier===Jn.id&&By()};Ls.addEventListener("touchend",hp);Ls.addEventListener("touchcancel",hp);In.addEventListener("touchstart",i=>{if(li){for(let e of i.changedTouches)mu.set(e.identifier,{x:e.clientX,y:e.clientY});i.preventDefault()}},{passive:!1});In.addEventListener("touchmove",i=>{if(li){for(let e of i.changedTouches){let t=mu.get(e.identifier);t&&(At.dYaw+=(e.clientX-t.x)*.0058*vt.sens,At.dPitch+=(e.clientY-t.y)*.0058*vt.sens,t.x=e.clientX,t.y=e.clientY)}i.preventDefault()}},{passive:!1});var up=i=>{for(let e of i.changedTouches)mu.delete(e.identifier)};In.addEventListener("touchend",up);In.addEventListener("touchcancel",up);var Pr=(i,e,t)=>{let n=_e(i);n.addEventListener("touchstart",s=>{s.preventDefault(),s.stopPropagation(),e(),n.classList.add("down")},{passive:!1}),n.addEventListener("touchend",s=>{s.preventDefault(),n.classList.remove("down"),t&&t()}),n.addEventListener("touchcancel",()=>{n.classList.remove("down"),t&&t()}),n.addEventListener("mousedown",s=>{s.stopPropagation(),e()}),t&&n.addEventListener("mouseup",t)};Pr("#useBtn",()=>{At.use=!0});Pr("#lightBtn",()=>{At.light=!0});Pr("#standBtn",()=>{At.stand=!0});Pr("#tutSkip",()=>{Ps.click(),tn.skipTut()});Pr("#stowBtn",()=>{At.stow=!0});Pr("#fireBtn",()=>{bi=!0},()=>{bi=!1});_e("#startBtn").addEventListener("click",()=>{Ps.init(),_e("#title").classList.remove("show"),document.body.classList.add("playing"),li=!0,tn.start(),gc()});_e("#langBtn").addEventListener("click",()=>{let i=new URL(location.href);i.searchParams.set("lang",Si==="ja"?"en":"ja"),location.replace(i.toString())});_e("#langBtn2").addEventListener("click",i=>{i.stopPropagation(),Si=Si==="ja"?"en":"ja",cs()});_e("#hintBtn").addEventListener("click",i=>{i.stopPropagation(),Ps.click(),du.say(tn.hint(),9e3)});_e("#soundBtn").addEventListener("click",i=>{i.stopPropagation(),Ps.setMuted(!Ps.muted),cs()});_e("#setBtn").addEventListener("click",i=>{i.stopPropagation(),document.pointerLockElement&&document.exitPointerLock(),_e("#settings").classList.add("show"),_e("#pause").classList.remove("show")});_e("#closeSet").addEventListener("click",()=>{_e("#settings").classList.remove("show"),li&&!pu&&(Pn?Rr=!1:gc())});_e("#sens").value=vt.sens;_e("#fov").value=vt.fov;_e("#sens").addEventListener("input",i=>{vt.sens=+i.target.value,Ja()});_e("#fov").addEventListener("input",i=>{vt.fov=+i.target.value,Ja()});_e("#relaxBtn").addEventListener("click",()=>{vt.relax=!vt.relax,tn.setRelax(vt.relax),Ja(),cs()});_e("#shakeBtn").addEventListener("click",()=>{vt.shake=!vt.shake,tn.setShake(vt.shake),Ja(),cs()});_e("#qBtn").addEventListener("click",()=>{vt.quality=vt.quality==="high"?"low":"high",Ja(),fu(),cs()});$a.addEventListener("click",()=>$a.classList.remove("show"));document.addEventListener("visibilitychange",()=>{document.hidden&&(Cr.clear(),bi=!1)});function dp(){let i=window.innerWidth,e=window.innerHeight;$n.setSize(i,e,!1),Is.setSize(i,e),Is.setPixelRatio($n.getPixelRatio()),mc.resolution.set(i/2,e/2),ls.aspect=i/e,ls.updateProjectionMatrix(),uu.uniforms.uAspect.value=i/e}window.addEventListener("resize",dp);var sp=performance.now(),lu=0,cu=60;function fp(i){let e=Math.min(.05,(i-sp)/1e3);if(sp=i,cu=cu*.95+1/Math.max(e,.001)*.05,li&&vt.quality==="high"&&cu<38?(lu+=e,lu>4&&(vt.quality="low",fu(),cs())):lu=0,li&&!Rr&&!_e("#settings").classList.contains("show")){let a=c=>Cr.has(c),o=(a("KeyW")||a("ArrowUp")?1:0)-(a("KeyS")||a("ArrowDown")?1:0),l=(a("KeyD")||a("ArrowRight")?1:0)-(a("KeyA")||a("ArrowLeft")?1:0);Jn.id!==null&&(o=Jn.mz,l=Jn.mx),tn.step(e,{mx:l,mz:o,dYaw:At.dYaw,dPitch:At.dPitch,use:At.use,light:At.light,stand:At.stand,stow:At.stow,fire:bi})}else tn.step(e,{});At.dYaw=0,At.dPitch=0,At.use=!1,At.light=!1,At.stand=!1,At.stow=!1;let t=vt.fov+(vt.shake?tn.fov():tn.fov()*.4);tn.S.mode!=="title"&&Math.abs(ls.fov-t)>.05&&(ls.fov+=(t-ls.fov)*Math.min(1,e*4),ls.updateProjectionMatrix());let n=tn.look(),s=uu.uniforms;s.uTime.value=i/1e3%100,n.flash>ru&&tp.copy(n.flashCol),ru=n.flash,s.uFlash.value=Math.min(.85,ru),s.uFlashCol.value.copy(tp);let r=(a,o,l)=>a+(o-a)*Math.min(1,e*l);s.uDeep.value=r(s.uDeep.value,n.deep,1.5),s.uAlarm.value=r(s.uAlarm.value,n.alarm?1:0,4),s.uHeat.value=r(s.uHeat.value,vt.shake?n.heat:n.heat*.4,3),s.uWake.value=r(s.uWake.value,n.wake,3),s.uDescent.value=r(s.uDescent.value,n.descent,2),Is.render(),pc&&(Ny(pc),pc=null),requestAnimationFrame(fp)}cs();fu();_e("#title").classList.add("show");requestAnimationFrame(fp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
