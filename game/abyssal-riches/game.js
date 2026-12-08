(()=>{var qu=0,th=1,Yu=2;var xa=1,Zu=2,ar=3,ts=0,hn=1,yt=2,Di=0,or=1,Ut=2,nh=3,ih=4,$u=5;var xs=100,Ju=101,Ku=102,Qu=103,ju=104,ed=200,td=201,nd=202,id=203,sh=204,rh=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,dd=214,Ro=0,Co=1,Po=2,Ys=3,Io=4,Lo=5,Do=6,No=7,ah=0,fd=1,pd=2,di=0,_a=1,va=2,ya=3,_s=4,Ma=5,Sa=6,ba=7;var oh=300,vs=301,lr=302,al=303,ol=304,Zs=1e3,oi=1001,Uo=1002,Kt=1003,md=1004;var wa=1005;var cn=1006,ll=1007;var Kn=1008;var Rn=1009,lh=1010,ch=1011,cr=1012,cl=1013,Qn=1014,Hn=1015,un=1016,hl=1017,ul=1018,ys=1020,hh=35902,uh=35899,dh=1021,fh=1022,jn=1023,Ti=1026,Ni=1027,dl=1028,fl=1029,ns=1030,pl=1031;var ml=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,Ca=37490,El=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Pa=36285,Xl=36286;var Gr=2300,Fo=2301,To=2302,Gc=2303,Vc=2400,Wc=2401,Xc=2402;var gd=3200;var ql=0,xd=1,Ui="",an="srgb",Vr="srgb-linear",Wr="linear",dt="srgb";var Ao=7680;var _d=519,vd=512,yd=513,Md=514,ph=515,Sd=516,bd=517,mh=518,gh=519,wd=35044;var xh="300 es",kn=2e3,$s=2001;function cp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=Xr("canvas");return i.style.display="block",i}var du={},Js=null;function _h(...i){let e="THREE."+i.shift();Js?Js("log",e,...i):console.log(e,...i)}function Td(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Td(i);let e="THREE."+i.shift();if(Js)Js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Td(i);let e="THREE."+i.shift();if(Js)Js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zr(...i){let e=i.join(" ");e in du||(du[e]=!0,qe(...i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rd={[Ro]:Ro,[Po]:Do,[Io]:Io,[Ys]:Lo,[Co]:Co,[Do]:Po,[No]:No,[Lo]:Ys},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,qr=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function up(i,e){return(i%e+e)%e}function _c(i,e,t){return(1-t)*i+t*e}function Cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dp(i,e){if(e.constructor===Float32Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function fp(i,e){if(e.constructor===Float32Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Eh=class Eh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var Ee=Eh,Tt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],M=r[a+3];if(p!==M||l!==d||c!==f||u!==m){let x=l*d+c*f+u*m+p*M;x<0&&(d=-d,f=-f,m=-m,M=-M,x=-x);let g=1-o;if(x<.9995){let y=Math.acos(x),T=Math.sin(y);g=Math.sin(g*y)/T,o=Math.sin(o*y)/T,l=l*g+d*o,c=c*g+f*o,u=u*g+m*o,p=p*g+M*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+m*o,p=p*g+M*o;let y=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=y,c*=y,u*=y,p*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*p+l*f-c*d,e[t+1]=l*m+u*d+c*p-o*f,e[t+2]=c*m+u*f+o*d-l*p,e[t+3]=u*m-o*p-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*p+c*f*m,this._y=c*f*p-d*u*m,this._z=c*u*m+d*f*p,this._w=c*u*p-d*f*m;break;case"YXZ":this._x=d*u*p+c*f*m,this._y=c*f*p-d*u*m,this._z=c*u*m-d*f*p,this._w=c*u*p+d*f*m;break;case"ZXY":this._x=d*u*p-c*f*m,this._y=c*f*p+d*u*m,this._z=c*u*m+d*f*p,this._w=c*u*p-d*f*m;break;case"ZYX":this._x=d*u*p-c*f*m,this._y=c*f*p+d*u*m,this._z=c*u*m-d*f*p,this._w=c*u*p+d*f*m;break;case"YZX":this._x=d*u*p+c*f*m,this._y=c*f*p+d*u*m,this._z=c*u*m-d*f*p,this._w=c*u*p-d*f*m;break;case"XZY":this._x=d*u*p-c*f*m,this._y=c*f*p-d*u*m,this._z=c*u*m+d*f*p,this._w=c*u*p+d*f*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var G=Th,vc=new G,fu=new Tt,Ah=class Ah{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],d=n[2],f=n[5],m=n[8],M=s[0],x=s[3],g=s[6],y=s[1],T=s[4],S=s[7],L=s[2],P=s[5],_=s[8];return r[0]=a*M+o*y+l*L,r[3]=a*x+o*T+l*P,r[6]=a*g+o*S+l*_,r[1]=c*M+u*y+p*L,r[4]=c*x+u*T+p*P,r[7]=c*g+u*S+p*_,r[2]=d*M+f*y+m*L,r[5]=d*x+f*T+m*P,r[8]=d*g+f*S+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,d=o*l-u*r,f=c*r-a*l,m=t*p+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=p*M,e[1]=(s*c-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=f*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(e,t)),this}rotate(e){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var $e=Ah,yc=new $e,pu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let i={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vr]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var it=pp();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=Xr("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mp=0,Ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var gp=0,Sc=new G,vn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=cn,a=Kn,o=jn,l=Rn,c=i.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=hr(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=oh;vn.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],d=l[1],f=l[5],m=l[9],M=l[2],x=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-M)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+M)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(f+1)/2,L=(g+1)/2,P=(u+d)/4,_=(p+M)/4,b=(m+x)/4;return T>S&&T>L?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=P/n,r=_/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=P/s,r=b/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-m)*(x-m)+(p-M)*(p-M)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(p-M)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var bt=Rh,Bo=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends Bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yr=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rl=class rl{constructor(e,t,n,s,r,a,o,l,c,u,p,d,f,m,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,p,d,f,m,M,x)}set(e,t,n,s,r,a,o,l,c,u,p,d,f,m,M,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=d,g[3]=f,g[7]=m,g[11]=M,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*p,m=o*u,M=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=f+m*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*p,m=c*u,M=c*p;t[0]=d+M*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*p,m=c*u,M=c*p;t[0]=d-M*o,t[4]=-a*p,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*p,m=o*u,M=o*p;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+M,t[1]=l*p,t[5]=M*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,M=o*c;t[0]=l*u,t[4]=M-d*p,t[8]=m*p+f,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*p+m,t[10]=d-M*p}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,M=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=d*p+M,t[5]=a*u,t[9]=f*p-m,t[2]=m*p-f,t[6]=o*u,t[10]=M*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,_p)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ki.crossVectors(n,Ln),ki.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ki.crossVectors(n,Ln)),ki.normalize(),eo.crossVectors(Ln,ki),s[0]=ki.x,s[4]=eo.x,s[8]=Ln.x,s[1]=ki.y,s[5]=eo.y,s[9]=Ln.y,s[2]=ki.z,s[6]=eo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],d=n[9],f=n[13],m=n[2],M=n[6],x=n[10],g=n[14],y=n[3],T=n[7],S=n[11],L=n[15],P=s[0],_=s[4],b=s[8],B=s[12],O=s[1],z=s[5],h=s[9],R=s[13],I=s[2],D=s[6],H=s[10],F=s[14],Q=s[3],V=s[7],Y=s[11],$=s[15];return r[0]=a*P+o*O+l*I+c*Q,r[4]=a*_+o*z+l*D+c*V,r[8]=a*b+o*h+l*H+c*Y,r[12]=a*B+o*R+l*F+c*$,r[1]=u*P+p*O+d*I+f*Q,r[5]=u*_+p*z+d*D+f*V,r[9]=u*b+p*h+d*H+f*Y,r[13]=u*B+p*R+d*F+f*$,r[2]=m*P+M*O+x*I+g*Q,r[6]=m*_+M*z+x*D+g*V,r[10]=m*b+M*h+x*H+g*Y,r[14]=m*B+M*R+x*F+g*$,r[3]=y*P+T*O+S*I+L*Q,r[7]=y*_+T*z+S*D+L*V,r[11]=y*b+T*h+S*H+L*Y,r[15]=y*B+T*R+S*F+L*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],d=e[10],f=e[14],m=e[3],M=e[7],x=e[11],g=e[15],y=l*f-c*d,T=o*f-c*p,S=o*d-l*p,L=a*f-c*u,P=a*d-l*u,_=a*p-o*u;return t*(M*y-x*T+g*S)-n*(m*y-x*L+g*P)+s*(m*T-M*L+g*_)-r*(m*S-M*P+x*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],d=e[10],f=e[11],m=e[12],M=e[13],x=e[14],g=e[15],y=t*o-n*a,T=t*l-s*a,S=t*c-r*a,L=n*l-s*o,P=n*c-r*o,_=s*c-r*l,b=u*M-p*m,B=u*x-d*m,O=u*g-f*m,z=p*x-d*M,h=p*g-f*M,R=d*g-f*x,I=y*R-T*h+S*z+L*O-P*B+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=(o*R-l*h+c*z)*D,e[1]=(s*h-n*R-r*z)*D,e[2]=(M*_-x*P+g*L)*D,e[3]=(d*P-p*_-f*L)*D,e[4]=(l*O-a*R-c*B)*D,e[5]=(t*R-s*O+r*B)*D,e[6]=(x*S-m*_-g*T)*D,e[7]=(u*_-d*S+f*T)*D,e[8]=(a*h-o*O+c*b)*D,e[9]=(n*O-t*h-r*b)*D,e[10]=(m*P-M*S+g*y)*D,e[11]=(p*S-u*P-f*y)*D,e[12]=(o*B-a*z-l*b)*D,e[13]=(t*z-n*B+s*b)*D,e[14]=(M*T-m*L-x*y)*D,e[15]=(u*L-p*T+d*y)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,d=r*c,f=r*u,m=r*p,M=a*u,x=a*p,g=o*p,y=l*c,T=l*u,S=l*p,L=n.x,P=n.y,_=n.z;return s[0]=(1-(M+g))*L,s[1]=(f+S)*L,s[2]=(m-T)*L,s[3]=0,s[4]=(f-S)*P,s[5]=(1-(d+g))*P,s[6]=(x+y)*P,s[7]=0,s[8]=(m+T)*_,s[9]=(x-y)*_,s[10]=(1-(d+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,u=1/o,p=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=p,Yn.elements[9]*=p,Yn.elements[10]*=p,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=kn,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===kn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===$s)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===kn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===$s)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};rl.prototype.isMatrix4=!0;var rt=rl,Ls=new G,Yn=new rt,xp=new G(0,0,0),_p=new G(1,1,1),ki=new G,eo=new G,Ln=new G,gu=new rt,xu=new Tt,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,_u=new G,Ds=new Tt,yi=new rt,to=new G,Lr=new G,yp=new G,Mp=new Tt,vu=new G(1,0,0),yu=new G(0,1,0),Mu=new G(0,0,1),Su={type:"added"},Sp={type:"removed"},Ns={type:"childadded",child:null},bc={type:"childremoved",child:null},Xt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new yn,n=new Tt,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new $e}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Lr,to,this.up):yi.lookAt(to,Lr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(yi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new G(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,n),g=this._getHandJoint(c,M);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},no={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=up(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wc(a,r,e+1/3),this.g=wc(a,r,e),this.b=wc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return it.workingToColorSpace(mn.copy(this),e),Math.round(st(mn.r*255,0,255))*65536+Math.round(st(mn.g*255,0,255))*256+Math.round(st(mn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=an){it.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(no);let n=_c(Hi.h,no.h,t),s=_c(Hi.s,no.s,t),r=_c(Hi.l,no.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Be;Be.NAMES=Pd;var $r=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jr=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new G,Mi=new G,Ec=new G,Si=new G,Us=new G,Fs=new G,bu=new G,Tc=new G,Ac=new G,Rc=new G,Cc=new bt,Pc=new bt,Ic=new bt,Xi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Mi.subVectors(n,t),Ec.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(Mi),l=Zn.dot(Ec),c=Mi.dot(Mi),u=Mi.dot(Ec),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Ic.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Mi.subVectors(e,t),Zn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Zn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Fs.subVectors(r,n),Tc.subVectors(e,n);let l=Us.dot(Tc),c=Fs.dot(Tc);if(l<=0&&c<=0)return t.copy(n);Ac.subVectors(e,s);let u=Us.dot(Ac),p=Fs.dot(Ac);if(u>=0&&p<=u)return t.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Us,a);Rc.subVectors(e,r);let f=Us.dot(Rc),m=Fs.dot(Rc);if(m>=0&&f<=m)return t.copy(r);let M=f*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Fs,o);let x=u*m-f*p;if(x<=0&&p-u>=0&&f-m>=0)return bu.subVectors(r,s),o=(p-u)/(p-u+(f-m)),t.copy(s).addScaledVector(bu,o);let g=1/(x+M+d);return a=M*g,o=d*g,t.copy(n).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),so.subVectors(this.max,Dr),Os.subVectors(e.a,Dr),Bs.subVectors(e.b,Dr),zs.subVectors(e.c,Dr),Gi.subVectors(Bs,Os),Vi.subVectors(zs,Bs),cs.subVectors(Os,zs);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return!Lc(t,Os,Bs,zs,so)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,Os,Bs,zs,so))?!1:(ro.crossVectors(Gi,Vi),t=[ro.x,ro.y,ro.z],Lc(t,Os,Bs,zs,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new G,new G,new G,new G,new G,new G,new G,new G],$n=new G,io=new ci,Os=new G,Bs=new G,zs=new G,Gi=new G,Vi=new G,cs=new G,Dr=new G,so=new G,ro=new G,hs=new G;function Lc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var zt=new G,ao=new Ee,wp=0,ln=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fp(e,this.array)}};var Kr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ep=new ci,Nr=new G,Dc=new G,Ai=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ep.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Dc)),this.expandByPoint(Nr.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tp=0,zn=new rt,Nc=new Xt,ks=new G,Dn=new ci,Ur=new ci,Jt=new G,vt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?Qr:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Dn.min,Ur.min),Dn.expandByPoint(Jt),Jt.addVectors(Dn.max,Ur.max),Dn.expandByPoint(Jt)):(Dn.expandByPoint(Ur.min),Dn.expandByPoint(Ur.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jt.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),Jt.add(ks)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new G,l[B]=new G;let u=new G,p=new G,d=new G,f=new Ee,m=new Ee,M=new Ee,x=new G,g=new G;function y(B,O,z){c[B]=c[O]=c[z]=1,u.fromBufferAttribute(n,B),p.fromBufferAttribute(n,O),d.fromBufferAttribute(n,z),f.fromBufferAttribute(r,B),m.fromBufferAttribute(r,O),M.fromBufferAttribute(r,z),p.sub(u),d.sub(u),m.sub(f),M.sub(f);let h=1/(m.x*M.y-M.x*m.y);isFinite(h)&&(x.copy(p).multiplyScalar(M.y).addScaledVector(d,-m.y).multiplyScalar(h),g.copy(d).multiplyScalar(m.x).addScaledVector(p,-M.x).multiplyScalar(h),o[B].add(x),o[O].add(x),o[z].add(x),l[B].add(g),l[O].add(g),l[z].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let B=0,O=T.length;B<O;++B){let z=T[B],h=z.start,R=z.count;for(let I=h,D=h+R;I<D;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new G,L=new G,P=new G,_=new G;function b(B){P.fromBufferAttribute(s,B),_.copy(P);let O=o[B];S.copy(O),S.sub(P.multiplyScalar(P.dot(O))).normalize(),L.crossVectors(_,O);let h=L.dot(l[B])<0?-1:1;a.setXYZW(B,S.x,S.y,S.z,h)}for(let B=0,O=n.count;B<O;++B)c[B]&&b(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,p=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),M=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,x),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let M=0,x=l.length;M<x;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*u;for(let g=0;g<u;g++)d[m++]=c[f++]}return new ln(d,u,p)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,f=p.length;d<f;d++)u.push(p[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new G,Ap=new G,Rp=new $e,Jn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uc.subVectors(n,t).cross(Ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cp=0,Ri=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=or,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new G,Fc=new G,oo=new G,lo=new G,jr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(Fc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),u=Math.abs(1-a*a),p,d,f,m;if(u>0)if(p=a*l-o,d=a*o-l,m=r*u,p>=0)if(d>=-m)if(d<=m){let M=1/u;p*=M,d*=M,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d<=-m?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=m?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Fc).addScaledVector(oo,d),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,M=t.y-a.y,x=t.z-a.z,g=n.x-a.x,y=n.y-a.y,T=n.z-a.z,S=Math.abs(l),L=Math.abs(c),P=Math.abs(u),_,b,B,O,z,h,R,I,D,H,F,Q;if(S>=L&&S>=P?(B=l,h=p,D=m,Q=g,l>=0?(_=c,b=u,O=d,z=f,R=M,I=x,H=y,F=T):(_=u,b=c,O=f,z=d,R=x,I=M,H=T,F=y)):L>=P?(B=c,h=d,D=M,Q=y,c>=0?(_=u,b=l,O=f,z=p,R=x,I=m,H=T,F=g):(_=l,b=u,O=p,z=f,R=m,I=x,H=g,F=T)):(B=u,h=f,D=x,Q=T,u>=0?(_=l,b=c,O=p,z=d,R=m,I=M,H=g,F=y):(_=c,b=l,O=d,z=p,R=M,I=m,H=y,F=g)),B===0)return null;let V=_/B,Y=b/B,$=1/B,oe=O-V*h,ge=z-Y*h,Z=R-V*D,ce=I-Y*D,de=H-V*Q,Ue=F-Y*Q,_e=de*ce-Ue*Z,Xe=oe*Ue-ge*de,ot=Z*ge-ce*oe;if(s){if(_e<0||Xe<0||ot<0)return null}else if((_e<0||Xe<0||ot<0)&&(_e>0||Xe>0||ot>0))return null;let Ve=_e+Xe+ot;if(Ve===0)return null;let lt=$*(_e*h+Xe*D+ot*Q);return(Ve>0?lt<0:lt>0)?null:this.at(lt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new rt,us=new jr,co=new Ai,Eu=new G,ho=new G,uo=new G,fo=new G,Oc=new G,po=new G,Tu=new G,mo=new G,Fe=class extends Xt{constructor(e=new vt,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(Oc.fromBufferAttribute(p,e),a?po.addScaledVector(Oc,u):po.addScaledVector(Oc.sub(t),u))}t.add(po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(co.containsPoint(us.origin)===!1&&(us.intersectSphere(co,Eu)===null||us.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(wu.copy(r).invert(),us.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let x=d[m],g=a[x.materialIndex],y=Math.max(x.start,f.start),T=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let S=y,L=T;S<L;S+=3){let P=o.getX(S),_=o.getX(S+1),b=o.getX(S+2);s=go(this,g,e,n,c,u,p,P,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let x=m,g=M;x<g;x+=3){let y=o.getX(x),T=o.getX(x+1),S=o.getX(x+2);s=go(this,a,e,n,c,u,p,y,T,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let x=d[m],g=a[x.materialIndex],y=Math.max(x.start,f.start),T=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let S=y,L=T;S<L;S+=3){let P=S,_=S+1,b=S+2;s=go(this,g,e,n,c,u,p,P,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let x=m,g=M;x<g;x+=3){let y=x,T=x+1,S=x+2;s=go(this,a,e,n,c,u,p,y,T,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Pp(i,e,t,n,s,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ts,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);let u=Pp(i,e,t,n,ho,uo,fo,Tu);if(u){let p=new G;Xi.getBarycoord(Tu,ho,uo,fo,p),s&&(u.uv=Xi.getInterpolatedAttribute(s,o,l,c,p,new Ee)),r&&(u.uv1=Xi.getInterpolatedAttribute(r,o,l,c,p,new Ee)),a&&(u.normal=Xi.getInterpolatedAttribute(a,o,l,c,p,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};Xi.getNormal(ho,uo,fo,d.normal),u.face=d,u.barycoord=p}return u}var ea=class extends vn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Kt,u=Kt,p,d){super(null,a,o,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new rt,Au=new rt,xo=[],Ru=new ci,Ip=new rt,Fr=new Fe,Or=new Ai,qi=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ip)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Ru.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Ru)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Or.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),e.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),Au.multiplyMatrices(n,Hs),Fr.matrixWorld=Au,Fr.raycast(e,xo);for(let a=0,o=xo.length;a<o;a++){let l=xo[a];l.instanceId=r,l.object=this,t.push(l)}xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,dl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new Ai,Lp=new Ee(.5,.5),_o=new G,Yi=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],f=r[7],m=r[8],M=r[9],x=r[10],g=r[11],y=r[12],T=r[13],S=r[14],L=r[15];if(s[0].setComponents(c-a,f-u,g-m,L-y).normalize(),s[1].setComponents(c+a,f+u,g+m,L+y).normalize(),s[2].setComponents(c+o,f+p,g+M,L+T).normalize(),s[3].setComponents(c-o,f-p,g-M,L-T).normalize(),n)s[4].setComponents(l,d,x,S).normalize(),s[5].setComponents(c-l,f-d,g-x,L-S).normalize();else if(s[4].setComponents(c-l,f-d,g-x,L-S).normalize(),t===kn)s[5].setComponents(c+l,f+d,g+x,L+S).normalize();else if(t===$s)s[5].setComponents(l,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Lp.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cu=new rt,ko=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(Cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hi=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pu=new rt,qc=new jr,vo=new Ai,yo=new G,Ci=class extends Xt{constructor(e=new vt,t=new hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Pu.copy(s).invert(),qc.copy(e.ray).applyMatrix4(Pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,M=f;m<M;m++){let x=c.getX(m);yo.fromBufferAttribute(p,x),Iu(yo,x,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let m=d,M=f;m<M;m++)yo.fromBufferAttribute(p,m),Iu(yo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Iu(i,e,t,n,s,r,a){let o=qc.distanceSqToPoint(i);if(o<t){let l=new G;qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends vn{constructor(e=[],t=vs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ia=class extends vn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends vn{constructor(e,t,n=Qn,s,r,a,o=Kt,l=Kt,c,u=Ti,p=1){if(u!==Ti&&u!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends Pi{constructor(e,t=Qn,n=vs,s,r,a=Kt,o=Kt,l,c=Ti){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ui=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(p,2));function m(M,x,g,y,T,S,L,P,_,b,B){let O=S/_,z=L/b,h=S/2,R=L/2,I=P/2,D=_+1,H=b+1,F=0,Q=0,V=new G;for(let Y=0;Y<H;Y++){let $=Y*z-R;for(let oe=0;oe<D;oe++){let ge=oe*O-h;V[M]=ge*y,V[x]=$*T,V[g]=I,c.push(V.x,V.y,V.z),V[M]=0,V[x]=0,V[g]=P>0?1:-1,u.push(V.x,V.y,V.z),p.push(oe/_),p.push(1-Y/b),F+=1}}for(let Y=0;Y<b;Y++)for(let $=0;$<_;$++){let oe=d+$+D*Y,ge=d+$+D*(Y+1),Z=d+($+1)+D*(Y+1),ce=d+($+1)+D*Y;l.push(oe,ge,ce),l.push(ge,Z,ce),Q+=6}o.addGroup(f,Q,B),f+=Q,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qt=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new G,u=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let f=n+p/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},An=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],d=[],f=[],m=0,M=[],x=n/2,g=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function y(){let S=new G,L=new G,P=0,_=(t-e)/n;for(let b=0;b<=r;b++){let B=[],O=b/r,z=O*(t-e)+e;for(let h=0;h<=s;h++){let R=h/s,I=R*l+o,D=Math.sin(I),H=Math.cos(I);L.x=z*D,L.y=-O*n+x,L.z=z*H,p.push(L.x,L.y,L.z),S.set(D,_,H).normalize(),d.push(S.x,S.y,S.z),f.push(R,1-O),B.push(m++)}M.push(B)}for(let b=0;b<s;b++)for(let B=0;B<r;B++){let O=M[B][b],z=M[B+1][b],h=M[B+1][b+1],R=M[B][b+1];(e>0||B!==0)&&(u.push(O,z,R),P+=3),(t>0||B!==r-1)&&(u.push(z,h,R),P+=3)}c.addGroup(g,P,0),g+=P}function T(S){let L=m,P=new Ee,_=new G,b=0,B=S===!0?e:t,O=S===!0?1:-1;for(let h=1;h<=s;h++)p.push(0,x*O,0),d.push(0,O,0),f.push(.5,.5),m++;let z=m;for(let h=0;h<=s;h++){let I=h/s*l+o,D=Math.cos(I),H=Math.sin(I);_.x=B*H,_.y=x*O,_.z=B*D,p.push(_.x,_.y,_.z),d.push(0,O,0),P.x=D*.5+.5,P.y=H*.5*O+.5,f.push(P.x,P.y),m++}for(let h=0;h<s;h++){let R=L+h,I=z+h;S===!0?u.push(I,I+1,R):u.push(I+1,I,R),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zi=class i extends An{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new G,S=new G,L=new G;for(let P=0;P<t.length;P+=3)f(t[P+0],T),f(t[P+1],S),f(t[P+2],L),l(T,S,L,y)}function l(y,T,S,L){let P=L+1,_=[];for(let b=0;b<=P;b++){_[b]=[];let B=y.clone().lerp(S,b/P),O=T.clone().lerp(S,b/P),z=P-b;for(let h=0;h<=z;h++)h===0&&b===P?_[b][h]=B:_[b][h]=B.clone().lerp(O,h/z)}for(let b=0;b<P;b++)for(let B=0;B<2*(P-b)-1;B++){let O=Math.floor(B/2);B%2===0?(d(_[b][O+1]),d(_[b+1][O]),d(_[b][O])):(d(_[b][O+1]),d(_[b+1][O+1]),d(_[b+1][O]))}}function c(y){let T=new G;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(y),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){let y=new G;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let S=x(y)/2/Math.PI+.5,L=g(y)/Math.PI+.5;a.push(S,1-L)}m(),p()}function p(){for(let y=0;y<a.length;y+=6){let T=a[y+0],S=a[y+2],L=a[y+4],P=Math.max(T,S,L),_=Math.min(T,S,L);P>.9&&_<.1&&(T<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,T){let S=y*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function m(){let y=new G,T=new G,S=new G,L=new G,P=new Ee,_=new Ee,b=new Ee;for(let B=0,O=0;B<r.length;B+=9,O+=6){y.set(r[B+0],r[B+1],r[B+2]),T.set(r[B+3],r[B+4],r[B+5]),S.set(r[B+6],r[B+7],r[B+8]),P.set(a[O+0],a[O+1]),_.set(a[O+2],a[O+3]),b.set(a[O+4],a[O+5]),L.copy(y).add(T).add(S).divideScalar(3);let z=x(L);M(P,O+0,y,z),M(_,O+2,T,z),M(b,O+4,S,z)}}function M(y,T,S,L){L<0&&y.x===1&&(a[T]=y.x-1),S.x===0&&S.z===0&&(a[T]=L/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new rt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*p+this.aX,c=d*p+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Go=class extends js{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+p)+(l-o)/p;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Lu=new G,Du=new G,Bc=new yh,zc=new yh,kc=new yh,er=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Du.subVectors(s[0],s[1]).add(s[0]),c=Du);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Lu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);M<1e-4&&(M=1),m<1e-4&&(m=M),x<1e-4&&(x=M),Bc.initNonuniformCatmullRom(c.x,p.x,d.x,u.x,m,M,x),zc.initNonuniformCatmullRom(c.y,p.y,d.y,u.y,m,M,x),kc.initNonuniformCatmullRom(c.z,p.z,d.z,u.z,m,M,x)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,p.x,d.x,u.x,this.tension),zc.initCatmullRom(c.y,p.y,d.y,u.y,this.tension),kc.initCatmullRom(c.z,p.z,d.z,u.z,this.tension));return n.set(Bc.calc(l),zc.calc(l),kc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Dp(i,e){let t=1-i;return t*t*e}function Np(i,e){return 2*(1-i)*i*e}function Up(i,e){return i*i*e}function kr(i,e,t,n){return Dp(i,e)+Np(i,t)+Up(i,n)}function Fp(i,e){let t=1-i;return t*t*t*e}function Op(i,e){let t=1-i;return 3*t*t*i*e}function Bp(i,e){return 3*(1-i)*i*i*e}function zp(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return Fp(i,e)+Op(i,t)+Bp(i,n)+zp(i,s)}var aa=class extends Nn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends Nn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y),Hr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Nn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Nn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Nn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$i=class extends Nn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y),kr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Nu(o,l.x,c.x,u.x,p.x),Nu(o,l.y,c.y,u.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Uu=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:er,CubicBezierCurve:aa,CubicBezierCurve3:Vo,EllipseCurve:js,LineCurve:oa,LineCurve3:Wo,QuadraticBezierCurve:la,QuadraticBezierCurve3:$i,SplineCurve:ca}),Xo=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ii=class extends Xo{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new aa(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new js(e,t,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Ii{constructor(e){super(e),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ii().fromJSON(s))}return this}};function kp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Id(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,p=l;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>p&&(p=m)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return ha(r,a,t,o,l,c,0),a}function Id(i,e,t,n,s){let r;if(s===n0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fu(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(da(r),r=r.next),r}function fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||Et(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ha(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Jp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gp(i,n,s,r):Hp(i)){e.push(l.i,i.i,c.i),da(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Vp(fs(i),e),ha(i,e,t,n,s,r,2)):a===2&&Wp(i,e,t,n,s,r):ha(fs(i),e,t,n,s,r,1);break}}}function Hp(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=p&&m.y<=f&&Br(s,o,r,l,a,c,m.x,m.y)&&Et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Gp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,p=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(u,p,d),M=Math.max(o,l,c),x=Math.max(u,p,d),g=Yc(f,m,e,t,n),y=Yc(M,x,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=g&&S&&S.z<=y;){if(T.x>=f&&T.x<=M&&T.y>=m&&T.y<=x&&T!==s&&T!==a&&Br(o,u,l,p,c,d,T.x,T.y)&&Et(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=M&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&Br(o,u,l,p,c,d,S.x,S.y)&&Et(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=M&&T.y>=m&&T.y<=x&&T!==s&&T!==a&&Br(o,u,l,p,c,d,T.x,T.y)&&Et(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=M&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&Br(o,u,l,p,c,d,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Vp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&Dd(n,t,t.next,s)&&ua(n,s)&&ua(s,n)&&(e.push(n.i,t.i,s.i),da(t),da(t.next),t=i=s),t=t.next}while(t!==i);return fs(t)}function Wp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jp(a,o)){let l=Nd(a,o);a=fs(a,a.next),l=fs(l,l.next),ha(a,e,t,n,s,r,0),ha(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Id(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qp(c))}s.sort(qp);for(let r=0;r<s.length;r++)t=Yp(s[r],t);return t}function qp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yp(i,e){let t=Zp(i,e);if(!t)return e;let n=Nd(t,i);return fs(n,n.next),fs(t,t.next)}function Zp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ld(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);ua(t,i)&&(p<u||p===u&&(t.x>a.x||t.x===a.x&&$p(a,t)))&&(a=t,u=p)}t=t.next}while(t!==o);return a}function $p(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Jp(i,e,t,n){let s=i;do s.z===0&&(s.z=Yc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kp(s)}function Kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Yc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ld(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Br(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ld(i,e,t,n,s,r,a,o)}function jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!e0(i,e)&&(ua(i,e)&&ua(e,i)&&t0(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||tr(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function Dd(i,e,t,n){let s=So(Et(i,e,t)),r=So(Et(i,e,n)),a=So(Et(t,n,i)),o=So(Et(t,n,e));return!!(s!==r&&a!==o||s===0&&Mo(i,t,e)||r===0&&Mo(i,n,e)||a===0&&Mo(t,i,n)||o===0&&Mo(t,e,n))}function Mo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function So(i){return i>0?1:i<0?-1:0}function e0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Dd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ua(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function t0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nd(i,e){let t=Zc(i.i,i.x,i.y),n=Zc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fu(i,e,t,n){let s=Zc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $c=class{static triangulate(e,t,n=2){return kp(e,t,n)}},qs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ou(e),Bu(n,e);let a=e.length;t.forEach(Ou);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bu(n,t[l]);let o=$c.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ou(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Nt=class i extends Ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Mn=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=e/o,d=t/l,f=[],m=[],M=[],x=[];for(let g=0;g<u;g++){let y=g*d-a;for(let T=0;T<c;T++){let S=T*p-r;m.push(S,-y,0),M.push(0,0,1),x.push(T/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let T=y+c*g,S=y+c*(g+1),L=y+1+c*(g+1),P=y+1+c*g;f.push(T,S,P),f.push(S,L,P)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(M,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ps=class i extends vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],p=e,d=(t-e)/s,f=new G,m=new Ee;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let g=r+x/n*a;f.x=p*Math.cos(g),f.y=p*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}p+=d}for(let M=0;M<s;M++){let x=M*(n+1);for(let g=0;g<n;g++){let y=g+x,T=y,S=y+n+1,L=y+n+2,P=y+1;o.push(T,S,P),o.push(S,L,P)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ji=class i extends vt{constructor(e=new Li([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(a,2));function c(u){let p=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;qs.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=m.length;x<g;x++){let y=m[x];qs.isClockWise(y)===!0&&(m[x]=y.reverse())}let M=qs.triangulateShape(f,m);for(let x=0,g=m.length;x<g;x++){let y=m[x];f=f.concat(y)}for(let x=0,g=f.length;x<g;x++){let y=f[x];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let x=0,g=M.length;x<g;x++){let y=M[x],T=y[0]+p,S=y[1]+p,L=y[2]+p;n.push(T,S,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return i0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function i0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var jt=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new G,d=new G,f=[],m=[],M=[],x=[];for(let g=0;g<=n;g++){let y=[],T=g/n,S=a+T*o,L=e*Math.cos(S),P=Math.sqrt(e*e-L*L),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let B=b/t,O=s+B*r;p.x=-P*Math.cos(O),p.y=L,p.z=P*Math.sin(O),m.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),x.push(B+_,1-T),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let T=u[g][y+1],S=u[g][y],L=u[g+1][y],P=u[g+1][y+1];(g!==0||a>0)&&f.push(T,S,P),(g!==n-1||l<Math.PI)&&f.push(S,L,P)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(M,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zu(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function s0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Fi={clone:Ms,merge:gn},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nr=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ft=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qo=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=e,o=2*t-n;break;case Xc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=e,l=2*n-t;break;case Xc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),M=m*m,x=M*m,g=-d*x+2*d*M-d*m,y=(1+d)*x+(-1.5-2*d)*M+(-.5+d)*m+1,T=(-1-f)*x+(1.5+f)*M+.5*m,S=f*x-f*M;for(let L=0;L!==o;++L)r[L]=g*a[u+L]+y*a[c+L]+T*a[l+L]+S*a[p+L];return r}},$o=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),p=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*u;return r}},Jo=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ko=class extends Ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(n-t)/(s-t),M=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*M+a[l+x]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let M=a[c+m],x=a[l+m],g=f*d+m*2,y=p[g],T=p[g+1],S=e*d+m*2,L=u[S],P=u[S+1],_=l0(n,t,y,L,s);r[m]=Ud(_,M,T,P,x)}return r}};function Ud(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function o0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function l0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ud(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=o0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),bo(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Fo:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break;case Gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;bo(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;bo(this.settings)&&(Hu(this.settings.inTangents,e),Hu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&hp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,f=p+n;for(let m=0;m!==n;++m){let M=t[p+m];if(M!==t[d+m]||M!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Fo;var Qi=class extends Un{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Gr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="color";var jo=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="number";var el=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Tt.slerpFlat(r,0,a,c-o,a,c,l);return r}},fa=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Un{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Gr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="vector";var nl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],m=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fd=new nl,il=class{constructor(e){this.manager=e!==void 0?e:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},es=class extends ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hc=new rt,Gu=new G,Vu=new G,ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new G,Eo=new Tt,ai=new G,pa=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,Eo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Eo,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wo,Eo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Eo,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new G,Wu=new Ee,Xu=new Ee,on=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jc=class extends ir{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ma=class extends ms{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Kc=class extends ir{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Fn=class extends ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends ir{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vs=-90,Ws=1,rr=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Vs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new on(Vs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new on(Vs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new on(Vs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new on(Vs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new on(Vs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},sl=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=c0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function c0(){this._document.hidden===!1&&this.reset()}var Sh="\\[\\]\\.:\\/",h0=new RegExp("["+Sh+"]","g"),bh="[^"+Sh+"]",u0="[^"+Sh.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",bh),f0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),g0=new RegExp("^"+d0+f0+p0+m0+"$"),x0=["material","materials","bones","map"],jc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=jc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var Ch=class Ch{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ch.prototype.isMatrix2=!0;var eh=Ch;function wh(i,e,t,n){let s=_0(n);switch(t){case dh:return i*e;case dl:return i*e/s.components*s.byteLength;case fl:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case fh:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case yl:case Ml:case bl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ca:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pa:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(i){switch(i){case Rn:case lh:return{byteLength:1,components:1};case cr:case ch:case un:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Qn:case cl:case Hn:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function y0(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<p.length;f++){let m=p[d],M=p[f];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++d,p[d]=M)}p.length=d+1;for(let f=0,m=p.length;f<m;f++){let M=p[f];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var M0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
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
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Um=`#ifdef USE_MORPHNORMALS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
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
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Zg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Qg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:M0,alphahash_pars_fragment:S0,alphamap_fragment:b0,alphamap_pars_fragment:w0,alphatest_fragment:E0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:I0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:H0,color_pars_vertex:G0,color_vertex:V0,common:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:$0,colorspace_fragment:J0,colorspace_pars_fragment:K0,envmap_fragment:Q0,envmap_common_pars_fragment:j0,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:dm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:am,gradientmap_pars_fragment:om,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:_m,lights_fragment_begin:vm,lights_fragment_maps:ym,lights_fragment_end:Mm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Nm,morphnormal_vertex:Um,morphtarget_pars_vertex:Fm,morphtarget_vertex:Om,normal_fragment_begin:Bm,normal_fragment_maps:zm,normal_pars_fragment:km,normal_pars_vertex:Hm,normal_vertex:Gm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Ym,opaque_fragment:Zm,packing:$m,premultiplied_alpha_fragment:Jm,project_vertex:Km,dithering_fragment:Qm,dithering_pars_fragment:jm,roughnessmap_fragment:eg,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:ag,skinning_pars_vertex:og,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:dg,tonemapping_pars_fragment:fg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:xg,uv_vertex:_g,worldpos_vertex:vg,background_vert:yg,background_frag:Mg,backgroundCube_vert:Sg,backgroundCube_frag:bg,cube_vert:wg,cube_frag:Eg,depth_vert:Tg,depth_frag:Ag,distance_vert:Rg,distance_frag:Cg,equirect_vert:Pg,equirect_frag:Ig,linedashed_vert:Lg,linedashed_frag:Dg,meshbasic_vert:Ng,meshbasic_frag:Ug,meshlambert_vert:Fg,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:kg,meshnormal_frag:Hg,meshphong_vert:Gg,meshphong_frag:Vg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Zg,points_frag:$g,shadow_vert:Jg,shadow_frag:Kg,sprite_vert:Qg,sprite_frag:jg},Ie={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},pi={basic:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:gn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:gn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:gn([Ie.points,Ie.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:gn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:gn([Ie.common,Ie.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:gn([Ie.sprite,Ie.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:gn([Ie.common,Ie.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:gn([Ie.lights,Ie.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};pi.physical={uniforms:gn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Yl={r:0,b:0,g:0},ex=new rt,af=new $e;af.set(-1,0,0,0,1,0,0,0,1);function tx(i,e,t,n,s,r){let a=new Be(0),o=s===!0?0:1,l,c,u=null,p=0,d=null;function f(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let S=y.backgroundBlurriness>0;T=e.get(T,S)}return T}function m(y){let T=!1,S=f(y);S===null?x(a,o):S&&S.isColor&&(x(S,1),T=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,T){let S=f(T);S&&S.isCubeTexture?(c===void 0&&(c=new Fe(new ui(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Ms(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,P,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(af),c.material.toneMapped=it.getTransfer(S.colorSpace)!==dt,(u!==S||p!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Fe(new Mn(2,2),new en({name:"BackgroundMaterial",uniforms:Ms(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(S.colorSpace)!==dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,p=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,T){y.getRGB(Yl,Mh(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,x(a,o)},render:m,addToRenderList:M,dispose:g}}function nx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(z,h,R,I,D){let H=!1,F=p(z,I,R,h);r!==F&&(r=F,c(r.object)),H=f(z,I,R,D),H&&m(z,I,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(z,h,R,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function p(z,h,R,I){let D=I.wireframe===!0,H=n[h.id];H===void 0&&(H={},n[h.id]=H);let F=z.isInstancedMesh===!0?z.id:0,Q=H[F];Q===void 0&&(Q={},H[F]=Q);let V=Q[R.id];V===void 0&&(V={},Q[R.id]=V);let Y=V[D];return Y===void 0&&(Y=d(l()),V[D]=Y),Y}function d(z){let h=[],R=[],I=[];for(let D=0;D<t;D++)h[D]=0,R[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:R,attributeDivisors:I,object:z,attributes:{},index:null}}function f(z,h,R,I){let D=r.attributes,H=h.attributes,F=0,Q=R.getAttributes();for(let V in Q)if(Q[V].location>=0){let $=D[V],oe=H[V];if(oe===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(oe=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(oe=z.instanceColor)),$===void 0||$.attribute!==oe||oe&&$.data!==oe.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function m(z,h,R,I){let D={},H=h.attributes,F=0,Q=R.getAttributes();for(let V in Q)if(Q[V].location>=0){let $=H[V];$===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&($=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&($=z.instanceColor));let oe={};oe.attribute=$,$&&$.data&&(oe.data=$.data),D[V]=oe,F++}r.attributes=D,r.attributesNum=F,r.index=I}function M(){let z=r.newAttributes;for(let h=0,R=z.length;h<R;h++)z[h]=0}function x(z){g(z,0)}function g(z,h){let R=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;R[z]=1,I[z]===0&&(i.enableVertexAttribArray(z),I[z]=1),D[z]!==h&&(i.vertexAttribDivisor(z,h),D[z]=h)}function y(){let z=r.newAttributes,h=r.enabledAttributes;for(let R=0,I=h.length;R<I;R++)h[R]!==z[R]&&(i.disableVertexAttribArray(R),h[R]=0)}function T(z,h,R,I,D,H,F){F===!0?i.vertexAttribIPointer(z,h,R,D,H):i.vertexAttribPointer(z,h,R,I,D,H)}function S(z,h,R,I){M();let D=I.attributes,H=R.getAttributes(),F=h.defaultAttributeValues;for(let Q in H){let V=H[Q];if(V.location>=0){let Y=D[Q];if(Y===void 0&&(Q==="instanceMatrix"&&z.instanceMatrix&&(Y=z.instanceMatrix),Q==="instanceColor"&&z.instanceColor&&(Y=z.instanceColor)),Y!==void 0){let $=Y.normalized,oe=Y.itemSize,ge=e.get(Y);if(ge===void 0)continue;let Z=ge.buffer,ce=ge.type,de=ge.bytesPerElement,Ue=ce===i.INT||ce===i.UNSIGNED_INT||Y.gpuType===cl;if(Y.isInterleavedBufferAttribute){let _e=Y.data,Xe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ot=Y.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ve=0;Ve<V.locationSize;Ve++)g(V.location+Ve,_e.meshPerAttribute);z.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ve=0;Ve<V.locationSize;Ve++)x(V.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ve=0;Ve<V.locationSize;Ve++)T(V.location+Ve,oe/V.locationSize,ce,$,Xe*de,(ot+oe/V.locationSize*Ve)*de,Ue)}else{if(Y.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)g(V.location+_e,Y.meshPerAttribute);z.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let _e=0;_e<V.locationSize;_e++)x(V.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _e=0;_e<V.locationSize;_e++)T(V.location+_e,oe/V.locationSize,ce,$,oe*de,oe/V.locationSize*_e*de,Ue)}}else if(F!==void 0){let $=F[Q];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(V.location,$);break;case 3:i.vertexAttrib3fv(V.location,$);break;case 4:i.vertexAttrib4fv(V.location,$);break;default:i.vertexAttrib1fv(V.location,$)}}}}y()}function L(){B();for(let z in n){let h=n[z];for(let R in h){let I=h[R];for(let D in I){let H=I[D];for(let F in H)u(H[F].object),delete H[F];delete I[D]}}delete n[z]}}function P(z){if(n[z.id]===void 0)return;let h=n[z.id];for(let R in h){let I=h[R];for(let D in I){let H=I[D];for(let F in H)u(H[F].object),delete H[F];delete I[D]}}delete n[z.id]}function _(z){for(let h in n){let R=n[h];for(let I in R){let D=R[I];if(D[z.id]===void 0)continue;let H=D[z.id];for(let F in H)u(H[F].object),delete H[F];delete D[z.id]}}}function b(z){for(let h in n){let R=n[h],I=z.isInstancedMesh===!0?z.id:0,D=R[I];if(D!==void 0){for(let H in D){let F=D[H];for(let Q in F)u(F[Q].object),delete F[Q];delete D[H]}delete R[I],Object.keys(R).length===0&&delete n[h]}}}function B(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:O,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:x,disableUnusedAttributes:y}}function ix(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Rn&&_!==Hn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:L,samples:P}}function rx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Jn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=u(p,d,0)},this.setState=function(p,d,f){let m=p.clippingPlanes,M=p.clipIntersection,x=p.clipShadows,g=i.get(p);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let y=r?0:n,T=y*4,S=g.clippingState||null;l.value=S,S=u(m,d,T,f);for(let L=0;L!==T;++L)S[L]=t[L];g.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,d,f,m){let M=p!==null?p.length:0,x=null;if(M!==0){if(x=l.value,m!==!0||x===null){let g=f+M*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let T=0,S=f;T!==M;++T,S+=4)a.copy(p[T]).applyMatrix4(y,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var Da=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Di});r.uniforms.tEquirect.value=t;let a=new Fe(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=cn),new rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Od=256,ax=3,ox=20,of=256,lf=16,lx=3,cx=new G,hx=new Be,$l=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new Fe(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=cx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(hx));let x=new rr(n,s,u);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Od,Cd(e))}_fromTexture(e,t){e.mapping===vs||e.mapping===lr?this._setSize(e.image.length===0?Od:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bd(e,!1,!1),n=Math.log2(e)-ax;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vs||e.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ux(),this._integrationMaterial=dx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-lx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Bd(i,e,t){return new Da(i,{minFilter:Kn,generateMipmaps:e,type:un,colorSpace:Vr,depthBuffer:t})}function Na(i,e,t){return new en({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:hn,blending:Di,depthTest:!1,depthWrite:!1})}function ux(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function dx(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function fx(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ox}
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
	`)}function zd(){return Na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kd(){return Na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function px(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===al||f===ol)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let M=new Da(m.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===al||f===ol,M=f===vs||f===lr;if(m||M){let x=t.get(d),g=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new $l(i)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return m&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new $l(i)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function o(d,f){return f===al?d.mapping=vs:f===ol&&(d.mapping=lr),d}function l(d){let f=0,m=6;for(let M=0;M<m;M++)d[M]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zr("WebGLRenderer: "+n+" extension not supported."),s}}}function gx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(e.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(m){let M=m.attributes;for(let x in M)e.update(M[x],i.ARRAY_BUFFER)}function p(m){let M=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let y=M!==null?M.array.length:x.array.length/3-1,T=x.count>=65535?Qr:Kr,S=new T(Math.ceil(y/3)*6,1),L=S.array;if(M!==null){let _=M.array;g=M.version;for(let b=0,B=0;b<y;b+=3){let O=_[b+0],z=_[b+1],h=_[b+2];L[B++]=O,L[B++]=z,L[B++]=z,L[B++]=h,L[B++]=h,L[B++]=O}}else{g=x.version;for(let _=0,b=0;_<y;_+=3){let B=_+0,O=_+1,z=_+2;L[b++]=B,L[b++]=O,L[b++]=O,L[b++]=z,L[b++]=z,L[b++]=B}}S.version=g;let P=r.get(m);P&&e.remove(P),r.set(m,S)}function d(m){let M=r.get(m);if(M){let x=m.index;x!==null&&M.version<x.version&&p(m)}else p(m);return r.get(m)}function f(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function xx(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,p*a,f),t.update(d,n,f))}function u(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let M=0;for(let x=0;x<f;x++)M+=d[x];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function _x(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vx(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==p){let B=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),M===!0&&(T=3);let S=o.attributes.position.count*T,L=1;S>e.maxTextureSize&&(L=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let P=new Float32Array(S*L*4*p),_=new Yr(P,S,L,p);_.type=Hn,_.needsUpdate=!0;let b=T*4;for(let O=0;O<p;O++){let z=x[O],h=g[O],R=y[O],I=S*L*4*O;for(let D=0;D<z.count;D++){let H=D*b;f===!0&&(s.fromBufferAttribute(z,D),P[I+H+0]=s.x,P[I+H+1]=s.y,P[I+H+2]=s.z,P[I+H+3]=0),m===!0&&(s.fromBufferAttribute(h,D),P[I+H+4]=s.x,P[I+H+5]=s.y,P[I+H+6]=s.z,P[I+H+7]=0),M===!0&&(s.fromBufferAttribute(R,D),P[I+H+8]=s.x,P[I+H+9]=s.y,P[I+H+10]=s.z,P[I+H+11]=R.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new Ee(S,L)},n.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Mx={[_a]:"LINEAR_TONE_MAPPING",[va]:"REINHARD_TONE_MAPPING",[ya]:"CINEON_TONE_MAPPING",[_s]:"ACES_FILMIC_TONE_MAPPING",[Sa]:"AGX_TONE_MAPPING",[ba]:"NEUTRAL_TONE_MAPPING",[Ma]:"CUSTOM_TONE_MAPPING"};function Sx(i,e,t,n,s,r){let a=new Wt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new vt;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));let p=new nr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(u,p),f=new gs(-1,1,1,-1,0,1),m=null,M=null,x=!1,g,y=null,T=[],S=!1;this.setSize=function(L,P){a.setSize(L,P),o!==null&&o.setSize(L,P),l!==null&&l.setSize(L,P);for(let _=0;_<T.length;_++){let b=T[_];b.setSize&&b.setSize(L,P)}},this.setEffects=function(L){T=L,S=T.length>0&&T[0].isRenderPass===!0;let P=a.width,_=a.height;T.length>0&&o===null&&(o=new Wt(P,_,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new Wt(P,_,{type:un,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(B=>B.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Pi(P,_),r===!0&&(c.format=Ni,c.type=ys)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let B=0;B<T.length;B++){let O=T[B];O.setSize&&O.setSize(P,_),b&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(L,P){if(x||L.toneMapping===di&&T.length===0)return!1;if(y=P,P!==null){let _=P.width,b=P.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return S===!1&&L.setRenderTarget(a),g=L.toneMapping,L.toneMapping=di,!0},this.hasRenderPass=function(){return S},this.end=function(L,P){L.toneMapping=g,x=!0;let _=a,b=o;for(let B=0;B<T.length;B++){let O=T[B];O.enabled!==!1&&(O.render(L,b,_,P),O.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(m!==L.outputColorSpace||M!==L.toneMapping){m=L.outputColorSpace,M=L.toneMapping,p.defines={},it.getTransfer(m)===dt&&(p.defines.SRGB_TRANSFER="");let B=Mx[M];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,L.setRenderTarget(y),L.render(d,f),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var cf=new vn,hf=new Pi(1,1),uf=new sa(1),df=new Yr,ff=new zo,pf=new na,Hd=[],Gd=[],Vd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Xd.set(n),i.uniformMatrix2fv(this.addr,!1,Xd),Yt(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),Yt(t,n)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Vd.set(n),i.uniformMatrix4fv(this.addr,!1,Vd),Yt(t,n)}}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Ql(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(hf):r=cf,t.setTexture2D(e||r,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ff,s)}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(uf):r=pf,t.setTextureCube(e||r,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||df,s)}function Gx(i){switch(i){case 5126:return bx;case 35664:return wx;case 35665:return Ex;case 35666:return Tx;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Vx(i,e){i.uniform1fv(this.addr,e)}function Wx(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xx(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function qx(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yx(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zx(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $x(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jx(i,e){i.uniform1iv(this.addr,e)}function Kx(i,e){i.uniform2iv(this.addr,e)}function Qx(i,e){i.uniform3iv(this.addr,e)}function jx(i,e){i.uniform4iv(this.addr,e)}function e_(i,e){i.uniform1uiv(this.addr,e)}function t_(i,e){i.uniform2uiv(this.addr,e)}function n_(i,e){i.uniform3uiv(this.addr,e)}function i_(i,e){i.uniform4uiv(this.addr,e)}function s_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ql(hf):a=cf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ff,r[a])}function a_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ql(uf):a=pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function o_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||df,r[a])}function l_(i){switch(i){case 5126:return Vx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return $x;case 5124:case 35670:return Jx;case 35667:case 35671:return Kx;case 35668:case 35672:return Qx;case 35669:case 35673:return jx;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gx(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function qd(i,e){i.seq.push(e),i.map[e.id]=e}function c_(i,e,t){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),a=Ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qd(t,c===void 0?new Lh(o,i,e):new Dh(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Nh(o),qd(t,p)),t=p}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);c_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var h_=37297,u_=0;function d_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zd=new $e;function f_(i){it._getMatrix(Zd,it.workingColorSpace,i);let e=`mat3( ${Zd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $d(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(e),o)}else return r}function p_(i,e){let t=f_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m_={[_a]:"Linear",[va]:"Reinhard",[ya]:"Cineon",[_s]:"ACESFilmic",[Sa]:"AgX",[ba]:"Neutral",[Ma]:"Custom"};function g_(i,e){let t=m_[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zl=new G;function x_(){it.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function v_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function La(i){return i!==""}function Jd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(M_,S_)}function S_(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uh(t)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(b_,w_)}function w_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var E_={[xa]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function T_(i){return E_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A_={[lr]:"ENVMAP_MODE_REFRACTION"};function R_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C_={[ah]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function P_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C_[i.combine]||"ENVMAP_BLENDING_NONE"}function I_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=T_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=R_(t),p=P_(t),d=__(t),f=v_(r),m=s.createProgram(),M,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(La).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(La).join(`
`),x.length>0&&(x+=`
`)):(M=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),x=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?nt.tonemapping_pars_fragment:"",t.toneMapping!==di?g_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,p_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),a=Uh(a),a=Jd(a,t),a=Kd(a,t),o=Uh(o),o=Jd(o,t),o=Kd(o,t),a=Qd(a),o=Qd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+M+a,T=g+x+o,S=Yd(s,s.VERTEX_SHADER,y),L=Yd(s,s.FRAGMENT_SHADER,T);s.attachShader(m,S),s.attachShader(m,L),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function P(O){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(m)||"",h=s.getShaderInfoLog(S)||"",R=s.getShaderInfoLog(L)||"",I=z.trim(),D=h.trim(),H=R.trim(),F=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,L);else{let V=$d(s,S,"vertex"),Y=$d(s,L,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+I+`
`+V+`
`+Y)}else I!==""?qe("WebGLProgram: Program Info Log:",I):(D===""||H==="")&&(Q=!1);Q&&(O.diagnostics={runnable:F,programLog:I,vertexShader:{log:D,prefix:M},fragmentShader:{log:H,prefix:x}})}s.deleteShader(S),s.deleteShader(L),_=new ur(s,m),b=y_(s,m)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,h_)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=L,this}var L_=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}};function D_(i){return i===ns||i===Ca||i===Pa}function N_(i,e,t,n,s,r){let a=new Zr,o=new Fh,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,B,O,z,h){let R=O.fog,I=z.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?O.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||D,H),Q=d[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=Y!==void 0?Y.length:0,oe=0;I.morphAttributes.position!==void 0&&(oe=1),I.morphAttributes.normal!==void 0&&(oe=2),I.morphAttributes.color!==void 0&&(oe=3);let ge,Z,ce,de;if(Q){let Ce=pi[Q];ge=Ce.vertexShader,Z=Ce.fragmentShader}else{ge=_.vertexShader,Z=_.fragmentShader;let Ce=o.getVertexShaderStage(_),ut=o.getFragmentShaderStage(_);o.update(_,Ce,ut),ce=Ce.id,de=ut.id}let Ue=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Xe=z.isInstancedMesh===!0,ot=z.isBatchedMesh===!0,Ve=!!_.map,lt=!!_.matcap,ct=!!F,tt=ct&&F.isPMREMTexture===!0,It=!!_.aoMap,Rt=!!_.lightMap,Vt=!!_.bumpMap&&_.wireframe===!1,mt=!!_.normalMap,In=!!_.displacementMap,Bt=!!_.emissiveMap,En=!!_.metalnessMap,Tn=!!_.roughnessMap,xn=_.anisotropy>0,W=_.clearcoat>0,fn=_.diffuseRoughness>0,xt=_.dispersion>0,_t=_.retroreflectivity>0,Ae=_.iridescence>0,Lt=_.sheen>0,We=_.transmission>0,Ye=xn&&!!_.anisotropyMap,U=W&&!!_.clearcoatMap,w=W&&!!_.clearcoatNormalMap,q=W&&!!_.clearcoatRoughnessMap,he=fn&&!!_.diffuseRoughnessMap,se=Ae&&!!_.iridescenceMap,ve=Ae&&!!_.iridescenceThicknessMap,be=Lt&&!!_.sheenColorMap,ee=Lt&&!!_.sheenRoughnessMap,ne=!!_.specularMap,Me=!!_.specularColorMap,k=!!_.specularIntensityMap,ie=We&&!!_.transmissionMap,j=We&&!!_.thicknessMap,ye=!!_.gradientMap,fe=!!_.alphaMap,pe=_.alphaTest>0,He=!!_.alphaHash,Qe=!!_.extensions,ue=di;_.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ge=tt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Je={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:ge,fragmentShader:Z,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:ot,batchingColor:ot&&z._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&z.instanceColor!==null,instancingMorph:Xe&&z.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:lt,envMap:ct,envMapMode:ct&&F.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ge.length-1:null,envMapSize:tt?Ge[0].width:null,aoMap:It,lightMap:Rt,bumpMap:Vt,normalMap:mt,displacementMap:In,emissiveMap:Bt,normalMapObjectSpace:mt&&_.normalMapType===xd,normalMapTangentSpace:mt&&_.normalMapType===ql,packedNormalMap:mt&&_.normalMapType===ql&&D_(_.normalMap.format),metalnessMap:En,roughnessMap:Tn,anisotropy:xn,anisotropyMap:Ye,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:fn,diffuseRoughnessMap:he,dispersion:xt,retroreflection:_t,iridescence:Ae,iridescenceMap:se,iridescenceThicknessMap:ve,sheen:Lt,sheenColorMap:be,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:Me,specularIntensityMap:k,transmission:We,transmissionMap:ie,thicknessMap:j,gradientMap:ye,opaque:_.transparent===!1&&_.blending===or&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:pe,alphaHash:He,combine:_.combine,mapUv:Ve&&f(_.map.channel),aoMapUv:It&&f(_.aoMap.channel),lightMapUv:Rt&&f(_.lightMap.channel),bumpMapUv:Vt&&f(_.bumpMap.channel),normalMapUv:mt&&f(_.normalMap.channel),displacementMapUv:In&&f(_.displacementMap.channel),emissiveMapUv:Bt&&f(_.emissiveMap.channel),metalnessMapUv:En&&f(_.metalnessMap.channel),roughnessMapUv:Tn&&f(_.roughnessMap.channel),anisotropyMapUv:Ye&&f(_.anisotropyMap.channel),clearcoatMapUv:U&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(_.sheenRoughnessMap.channel),specularMapUv:ne&&f(_.specularMap.channel),specularColorMapUv:Me&&f(_.specularColorMap.channel),specularIntensityMapUv:k&&f(_.specularIntensityMap.channel),transmissionMapUv:ie&&f(_.transmissionMap.channel),thicknessMapUv:j&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(mt||xn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!I.attributes.uv&&(Ve||fe),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_e,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:h.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yt,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&_.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function M(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)b.push(B),b.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(x(b,_),g(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let b=d[_.type],B;if(b){let O=pi[b];B=Fi.clone(O.uniforms)}else B=_.uniforms;return B}function T(_,b){let B=u.get(b);return B!==void 0?++B.usedTimes:(B=new I_(i,b,_,s),c.push(B),u.set(b,B)),B}function S(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function L(_){o.remove(_)}function P(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:L,programs:c,dispose:P}}function U_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,M,x,g){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:x,group:g},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=M,y.renderOrder=d.renderOrder,y.z=x,y.group=g),e++,y}function l(d,f,m,M,x,g,y){y.reversedDepth===!0&&(x=-x);let T=o(d,f,m,M,x,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(d,f,m,M,x,g){let y=o(d,f,m,M,x,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||F_),n.length>1&&n.sort(f||ef),s.length>1&&s.sort(f||ef)}function p(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function O_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tf,i.set(n,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Be};break;case"SpotLight":t={position:new G,direction:new G,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k_=0;function H_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G_(i){let e=new B_,t=z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new rt,a=new rt;function o(c){let u=0,p=0,d=0;for(let h=0;h<9;h++)n.probe[h].set(0,0,0);let f=0,m=0,M=0,x=0,g=0,y=0,T=0,S=0,L=0,P=0,_=0,b=0,B=0,O=0;c.sort(H_);for(let h=0,R=c.length;h<R;h++){let I=c[h],D=I.color,H=I.intensity,F=I.distance,Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ns?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=D.r*H,p+=D.g*H,d+=D.b*H;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],H);O++}else if(I.isSunLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,$=t.get(I);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=Q;let oe=Y.getViewportCount();for(let ge=0;ge<oe;ge++)n.sunShadowMatrix[M+ge]=Y.getMatrix(ge),n.sunShadowCascade[M+ge]=Y._cascadeData[ge];M+=oe,m++}n.sun[f]=V,f++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,$=t.get(I);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.directionalShadow[x]=$,n.directionalShadowMap[x]=Q,n.directionalShadowMatrix[x]=I.shadow.matrix,L++}n.directional[x]=V,x++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(D).multiplyScalar(H),V.distance=F,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[y]=V;let Y=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Y.updateMatrices(I),I.castShadow&&B++),n.spotLightMatrix[y]=Y.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=Q,_++}y++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(D).multiplyScalar(H),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=V,T++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let Y=I.shadow,$=t.get(I);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=I.shadow.matrix,P++}n.point[g]=V,g++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(H),V.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[S]=V,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let z=n.hash;(z.sunLength!==f||z.directionalLength!==x||z.pointLength!==g||z.spotLength!==y||z.rectAreaLength!==T||z.hemiLength!==S||z.numSunShadows!==m||z.numDirectionalShadows!==L||z.numPointShadows!==P||z.numSpotShadows!==_||z.numSpotMaps!==b||z.numLightProbes!==O)&&(n.sun.length=f,n.directional.length=x,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-B,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=O,z.sunLength=f,z.directionalLength=x,z.pointLength=g,z.spotLength=y,z.rectAreaLength=T,z.hemiLength=S,z.numSunShadows=m,z.numDirectionalShadows=L,z.numPointShadows=P,z.numSpotShadows=_,z.numSpotMaps=b,z.numLightProbes=O,n.version=k_++)}function l(c,u){let p=0,d=0,f=0,m=0,M=0,x=0,g=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let S=c[y];if(S.isSunLight){let L=n.sun[p];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(g),p++}else if(S.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),d++}else if(S.isSpotLight){let L=n.spot[m];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let L=n.rectArea[M];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let L=n.hemi[x];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function nf(i){let e=new G_(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function V_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nf(i),e.set(s,[o])):r>=a.length?(o=new nf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,q_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Y_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],sf=new rt,Ia=new G,Ih=new G;function Z_(i,e,t){let n=new Yi,s=new Ee,r=new Ee,a=new bt,o=new qo,l=new Yo,c={},u=t.maxTextureSize,p={[ts]:hn,[hn]:ts,[yt]:yt},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Fe(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let g=this.type;this.render=function(P,_,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===Zu&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let B=i.getRenderTarget(),O=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),h=i.state;h.setBlending(Di),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let R=g!==this.type;R&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=P.length;I<D;I++){let H=P[I],F=H.shadow;if(F===void 0){qe("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Q=F.getFrameExtents();s.multiply(Q),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,F.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ar){if(H.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Wt(s.x,s.y,{format:ns,type:un,minFilter:cn,magFilter:cn,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new Pi(s.x,s.y,Hn),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=Ti,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Kt,F.map.depthTexture.magFilter=Kt}else H.isPointLight?(F.map=new Da(s.x),F.map.depthTexture=new sa(s.x,Qn)):(F.map=new Wt(s.x,s.y),F.map.depthTexture=new Pi(s.x,s.y,Qn)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=Ti,this.type===xa?(F.map.depthTexture.compareFunction=V?mh:ph,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Kt,F.map.depthTexture.magFilter=Kt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,b);let $=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let oe=0;oe<Y;oe++){let ge=F.getCamera(oe);if(H.isPointLight){let Z=F.camera,ce=F.matrix,de=H.distance||Z.far;de!==Z.far&&(Z.far=de,Z.updateProjectionMatrix()),Ia.setFromMatrixPosition(H.matrixWorld),Z.position.copy(Ia),Ih.copy(Z.position),Ih.add(q_[oe]),Z.up.copy(Y_[oe]),Z.lookAt(Ih),Z.updateMatrixWorld(),ce.makeTranslation(-Ia.x,-Ia.y,-Ia.z),sf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(sf,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(oe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),h.viewport(a)}n=F.getFrustum(oe),S(_,b,ge,H,$,this.type)}F.isPointLightShadow!==!0&&this.type===ar&&y(F,b),F.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(B,O,z)};function y(P,_){let b=e.update(M);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null?P.mapPass=new Wt(s.x,s.y,{format:ns,type:un}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,M,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(_,null,b,f,M,null)}function T(P,_,b,B){let O=null,z=b.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(z!==void 0)O=z;else if(O=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let h=O.uuid,R=_.uuid,I=c[h];I===void 0&&(I={},c[h]=I);let D=I[R];D===void 0&&(D=O.clone(),I[R]=D,_.addEventListener("dispose",L)),O=D}if(O.visible=_.visible,O.wireframe=_.wireframe,B===ar?O.side=_.shadowSide!==null?_.shadowSide:_.side:O.side=_.shadowSide!==null?_.shadowSide:p[_.side],O.alphaMap=_.alphaMap,O.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,O.map=_.map,O.clipShadows=_.clipShadows,O.clippingPlanes=_.clippingPlanes,O.clipIntersection=_.clipIntersection,O.displacementMap=_.displacementMap,O.displacementScale=_.displacementScale,O.displacementBias=_.displacementBias,O.wireframeLinewidth=_.wireframeLinewidth,O.linewidth=_.linewidth,b.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let h=i.properties.get(O);h.light=b}return O}function S(P,_,b,B,O,z){if(P.visible===!1)return;if(P.layers.test(O)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&z===ar)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,P.matrixWorld);let I=e.update(P),D=P.material;if(Array.isArray(D)){let H=I.groups;for(let F=0,Q=H.length;F<Q;F++){let V=H[F],Y=D[V.materialIndex];if(Y&&Y.visible){let $=T(P,Y,B,z);P.onBeforeShadow(i,P,_,b,I,$,V),i.renderBufferDirect(b,null,I,$,P,V),P.onAfterShadow(i,P,_,b,I,$,V)}}}else if(D.visible){let H=T(P,D,B,z);P.onBeforeShadow(i,P,_,b,I,H,null),i.renderBufferDirect(b,null,I,H,P,null),P.onAfterShadow(i,P,_,b,I,H,null)}}let R=P.children;for(let I=0,D=R.length;I<D;I++)S(R[I],_,b,B,O,z)}function L(P){P.target.removeEventListener("dispose",L);for(let b in c){let B=c[b],O=P.target.uuid;O in B&&(B[O].dispose(),delete B[O])}}}function $_(i,e){function t(){let k=!1,ie=new bt,j=null,ye=new bt(0,0,0,0);return{setMask:function(fe){j!==fe&&!k&&(i.colorMask(fe,fe,fe,fe),j=fe)},setLocked:function(fe){k=fe},setClear:function(fe,pe,He,Qe,ue){ue===!0&&(fe*=Qe,pe*=Qe,He*=Qe),ie.set(fe,pe,He,Qe),ye.equals(ie)===!1&&(i.clearColor(fe,pe,He,Qe),ye.copy(ie))},reset:function(){k=!1,j=null,ye.set(-1,0,0,0)}}}function n(){let k=!1,ie=!1,j=null,ye=null,fe=null;return{setReversed:function(pe){if(ie!==pe){let He=e.get("EXT_clip_control");pe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ie=pe;let Qe=fe;fe=null,this.setClear(Qe)}},getReversed:function(){return ie},setTest:function(pe){pe?_e(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(pe){j!==pe&&!k&&(i.depthMask(pe),j=pe)},setFunc:function(pe){if(ie&&(pe=Rd[pe]),ye!==pe){switch(pe){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=pe}},setLocked:function(pe){k=pe},setClear:function(pe){fe!==pe&&(fe=pe,ie&&(pe=1-pe),i.clearDepth(pe))},reset:function(){k=!1,j=null,ye=null,fe=null,ie=!1}}}function s(){let k=!1,ie=null,j=null,ye=null,fe=null,pe=null,He=null,Qe=null,ue=null;return{setTest:function(Ge){k||(Ge?_e(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Ge){ie!==Ge&&!k&&(i.stencilMask(Ge),ie=Ge)},setFunc:function(Ge,Je,Ce){(j!==Ge||ye!==Je||fe!==Ce)&&(i.stencilFunc(Ge,Je,Ce),j=Ge,ye=Je,fe=Ce)},setOp:function(Ge,Je,Ce){(pe!==Ge||He!==Je||Qe!==Ce)&&(i.stencilOp(Ge,Je,Ce),pe=Ge,He=Je,Qe=Ce)},setLocked:function(Ge){k=Ge},setClear:function(Ge){ue!==Ge&&(i.clearStencil(Ge),ue=Ge)},reset:function(){k=!1,ie=null,j=null,ye=null,fe=null,pe=null,He=null,Qe=null,ue=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},p={},d={},f=new WeakMap,m=[],M=null,x=!1,g=null,y=null,T=null,S=null,L=null,P=null,_=null,b=new Be(0,0,0),B=0,O=!1,z=null,h=null,R=null,I=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=Q>=2);let Y=null,$={},oe=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Z=new bt().fromArray(oe),ce=new bt().fromArray(ge);function de(k,ie,j,ye){let fe=new Uint8Array(4),pe=i.createTexture();i.bindTexture(k,pe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<j;He++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ie+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return pe}let Ue={};Ue[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Ys),Vt(!1),mt(th),_e(i.CULL_FACE),It(Di);function _e(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Xe(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function ot(k,ie){return d[k]!==ie?(i.bindFramebuffer(k,ie),d[k]=ie,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ie),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ve(k,ie){let j=m,ye=!1;if(k){j=f.get(ie),j===void 0&&(j=[],f.set(ie,j));let fe=k.textures;if(j.length!==fe.length||j[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,He=fe.length;pe<He;pe++)j[pe]=i.COLOR_ATTACHMENT0+pe;j.length=fe.length,ye=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ye=!0);ye&&i.drawBuffers(j)}function lt(k){return M!==k?(i.useProgram(k),M=k,!0):!1}let ct={[xs]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};ct[Qu]=i.MIN,ct[ju]=i.MAX;let tt={[ed]:i.ZERO,[td]:i.ONE,[nd]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function It(k,ie,j,ye,fe,pe,He,Qe,ue,Ge){if(k===Di){x===!0&&(Xe(i.BLEND),x=!1);return}if(x===!1&&(_e(i.BLEND),x=!0),k!==$u){if(k!==g||Ge!==O){if((y!==xs||L!==xs)&&(i.blendEquation(i.FUNC_ADD),y=xs,L=xs),Ge)switch(k){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",k);break}else switch(k){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",k);break}T=null,S=null,P=null,_=null,b.set(0,0,0),B=0,g=k,O=Ge}return}fe=fe||ie,pe=pe||j,He=He||ye,(ie!==y||fe!==L)&&(i.blendEquationSeparate(ct[ie],ct[fe]),y=ie,L=fe),(j!==T||ye!==S||pe!==P||He!==_)&&(i.blendFuncSeparate(tt[j],tt[ye],tt[pe],tt[He]),T=j,S=ye,P=pe,_=He),(Qe.equals(b)===!1||ue!==B)&&(i.blendColor(Qe.r,Qe.g,Qe.b,ue),b.copy(Qe),B=ue),g=k,O=!1}function Rt(k,ie){k.side===yt?Xe(i.CULL_FACE):_e(i.CULL_FACE);let j=k.side===hn;ie&&(j=!j),Vt(j),k.blending===or&&k.transparent===!1?It(Di):It(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ye=k.stencilWrite;o.setTest(ye),ye&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Bt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(k){z!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),z=k)}function mt(k){k!==qu?(_e(i.CULL_FACE),k!==h&&(k===th?i.cullFace(i.BACK):k===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),h=k}function In(k){k!==R&&(F&&i.lineWidth(k),R=k)}function Bt(k,ie,j){k?(_e(i.POLYGON_OFFSET_FILL),(I!==ie||D!==j)&&(I=ie,D=j,a.getReversed()&&(ie=-ie,j=-j),i.polygonOffset(ie,j))):Xe(i.POLYGON_OFFSET_FILL)}function En(k){k?_e(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function Tn(k){k===void 0&&(k=i.TEXTURE0+H-1),Y!==k&&(i.activeTexture(k),Y=k)}function xn(k,ie,j){j===void 0&&(Y===null?j=i.TEXTURE0+H-1:j=Y);let ye=$[j];ye===void 0&&(ye={type:void 0,texture:void 0},$[j]=ye),(ye.type!==k||ye.texture!==ie)&&(Y!==j&&(i.activeTexture(j),Y=j),i.bindTexture(k,ie||Ue[k]),ye.type=k,ye.texture=ie)}function W(){let k=$[Y];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function fn(){try{i.compressedTexImage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function _t(){try{i.texSubImage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function Ye(){try{i.texStorage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function U(){try{i.texStorage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function w(){try{i.texImage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function q(){try{i.texImage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function he(k){return p[k]!==void 0?p[k]:i.getParameter(k)}function se(k,ie){p[k]!==ie&&(i.pixelStorei(k,ie),p[k]=ie)}function ve(k){Z.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Z.copy(k))}function be(k){ce.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ce.copy(k))}function ee(k,ie){let j=c.get(ie);j===void 0&&(j=new WeakMap,c.set(ie,j));let ye=j.get(k);ye===void 0&&(ye=i.getUniformBlockIndex(ie,k.name),i.uniformBlockBinding(ie,ye,ye),j.set(k,ye))}function ne(k,ie,j){let fe=c.get(ie).get(k);l[fe]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,j),l[fe]=j)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},Y=null,$={},d={},l={},f=new WeakMap,m=[],M=null,x=!1,g=null,y=null,T=null,S=null,L=null,P=null,_=null,b=new Be(0,0,0),B=0,O=!1,z=null,h=null,R=null,I=null,D=null,Z.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Xe,bindFramebuffer:ot,drawBuffers:Ve,useProgram:lt,setBlending:It,setMaterial:Rt,setFlipSided:Vt,setCullFace:mt,setLineWidth:In,setPolygonOffset:Bt,setScissorTest:En,activeTexture:Tn,bindTexture:xn,unbindTexture:W,compressedTexImage2D:fn,compressedTexImage3D:xt,texImage2D:w,texImage3D:q,pixelStorei:se,getParameter:he,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Ye,texStorage3D:U,texSubImage2D:_t,texSubImage3D:Ae,compressedTexSubImage2D:Lt,compressedTexSubImage3D:We,scissor:ve,viewport:be,reset:Me}}function J_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,p=new Set,d,f=new WeakMap,m=new Set,M=new FinalizationRegistry(U=>m.delete(U)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,w){return x?new OffscreenCanvas(U,w):Xr("canvas")}function y(U,w,q){let he=1,se=Ye(U);if((se.width>q||se.height>q)&&(he=q/Math.max(se.width,se.height)),he<1)if(typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&U instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&U instanceof ImageBitmap||typeof VideoFrame!="undefined"&&U instanceof VideoFrame){let ve=Math.floor(he*se.width),be=Math.floor(he*se.height);d===void 0&&(d=g(ve,be));let ee=w?g(ve,be):d;return ee.width=ve,ee.height=be,ee.getContext("2d").drawImage(U,0,0,ve,be),qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ve+"x"+be+")."),ee}else return"data"in U&&qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),U;return U}function T(U){return U.generateMipmaps}function S(U){i.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(U,w,q,he,se,ve=!1){if(U!==null){if(i[U]!==void 0)return i[U];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let be;he&&(be=e.get("EXT_texture_norm16"),be||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===i.RED&&(q===i.FLOAT&&(ee=i.R32F),q===i.HALF_FLOAT&&(ee=i.R16F),q===i.UNSIGNED_BYTE&&(ee=i.R8),q===i.UNSIGNED_SHORT&&be&&(ee=be.R16_EXT),q===i.SHORT&&be&&(ee=be.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.R8UI),q===i.UNSIGNED_SHORT&&(ee=i.R16UI),q===i.UNSIGNED_INT&&(ee=i.R32UI),q===i.BYTE&&(ee=i.R8I),q===i.SHORT&&(ee=i.R16I),q===i.INT&&(ee=i.R32I)),w===i.RG&&(q===i.FLOAT&&(ee=i.RG32F),q===i.HALF_FLOAT&&(ee=i.RG16F),q===i.UNSIGNED_BYTE&&(ee=i.RG8),q===i.UNSIGNED_SHORT&&be&&(ee=be.RG16_EXT),q===i.SHORT&&be&&(ee=be.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RG8UI),q===i.UNSIGNED_SHORT&&(ee=i.RG16UI),q===i.UNSIGNED_INT&&(ee=i.RG32UI),q===i.BYTE&&(ee=i.RG8I),q===i.SHORT&&(ee=i.RG16I),q===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),q===i.UNSIGNED_INT&&(ee=i.RGB32UI),q===i.BYTE&&(ee=i.RGB8I),q===i.SHORT&&(ee=i.RGB16I),q===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),q===i.UNSIGNED_INT&&(ee=i.RGBA32UI),q===i.BYTE&&(ee=i.RGBA8I),q===i.SHORT&&(ee=i.RGBA16I),q===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&be&&(ee=be.RGB16_EXT),q===i.SHORT&&be&&(ee=be.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){let ne=ve?Wr:it.getTransfer(se);q===i.FLOAT&&(ee=i.RGBA32F),q===i.HALF_FLOAT&&(ee=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ee=ne===dt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&be&&(ee=be.RGBA16_EXT),q===i.SHORT&&be&&(ee=be.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(U,w){let q;return U?w===null||w===Qn||w===ys?q=i.DEPTH24_STENCIL8:w===Hn?q=i.DEPTH32F_STENCIL8:w===cr&&(q=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qn||w===ys?q=i.DEPTH_COMPONENT24:w===Hn?q=i.DEPTH_COMPONENT32F:w===cr&&(q=i.DEPTH_COMPONENT16),q}function b(U,w){return T(U)===!0||U.isFramebufferTexture&&U.minFilter!==Kt&&U.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function B(U){let w=new WeakRef(U);n.get(U).__ref=w,m.add(w),M.register(U,w,w)}function O(U){let w=n.get(U).__ref;w!==void 0&&(m.delete(w),M.unregister(w))}function z(U){R(U.target)}function h(U){I(U.target)}function R(U){U.removeEventListener("dispose",z),O(U),H(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&p.delete(U)}function I(U){U.removeEventListener("dispose",h),O(U),Q(U)}function D(){for(let U of m){let w=U.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):R(w))}m.clear(),p.clear()}function H(U){let w=n.get(U);if(w.__webglInit===void 0)return;let q=U.source,he=f.get(q);if(he){let se=he[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&F(U),Object.keys(he).length===0&&f.delete(q)}n.remove(U)}function F(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let q=U.source,he=f.get(q);delete he[w.__cacheKey],a.memory.textures--}function Q(U){let w=n.get(U);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=U.depthTexture;if(q&&q.renderTarget===U&&R(q),U.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let ve=0;ve<w.__webglFramebuffer[se].length;ve++)i.deleteFramebuffer(w.__webglFramebuffer[se][ve]);else i.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)i.deleteFramebuffer(w.__webglFramebuffer[se]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let he=U.textures;for(let se=0,ve=he.length;se<ve;se++){let be=n.get(he[se]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(he[se])}n.remove(U)}let V=0;function Y(){V=0}function $(){return V}function oe(U){V=U}function ge(){let U=V;return U>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,U}function Z(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.mipmapsAutoUpdate),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function ce(U,w){let q=n.get(U);if(U.isVideoTexture&&Lt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){let he=U.image;if(he===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(q,U,w);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function de(U,w){let q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){Rt(q,U,w);return}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function Ue(U,w){let q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){Rt(q,U,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function _e(U,w){let q=n.get(U);if(U.version>0&&q.__version!==U.version){Vt(q,U,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let Xe={[Zs]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},ot={[Kt]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[wa]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Ve={[vd]:i.NEVER,[gh]:i.ALWAYS,[yd]:i.LESS,[ph]:i.LEQUAL,[Md]:i.EQUAL,[mh]:i.GEQUAL,[Sd]:i.GREATER,[bd]:i.NOTEQUAL};function lt(U,w){if(w.type===Hn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===cn||w.magFilter===ll||w.magFilter===wa||w.magFilter===Kn||w.minFilter===cn||w.minFilter===ll||w.minFilter===wa||w.minFilter===Kn)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Xe[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Xe[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Xe[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ot[w.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ot[w.minFilter]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Kt||w.minFilter!==wa&&w.minFilter!==Kn||w.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ct(U,w){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",z),B(w));let he=w.source,se=f.get(he);se===void 0&&(se={},f.set(he,se));let ve=Z(w);if(ve!==U.__cacheKey){se[ve]===void 0&&(se[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),se[ve].usedTimes++;let be=se[U.__cacheKey];be!==void 0&&(se[U.__cacheKey].usedTimes--,be.usedTimes===0&&F(w)),U.__cacheKey=ve,U.__webglTexture=se[ve].texture}return q}function tt(U,w,q){return Math.floor(Math.floor(U/q)/w)}function It(U,w,q,he){let ve=U.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,he,w.data);else{ve.sort((k,ie)=>k.start-ie.start);let be=0;for(let k=1;k<ve.length;k++){let ie=ve[be],j=ve[k],ye=ie.start+ie.count,fe=tt(j.start,w.width,4),pe=tt(ie.start,w.width,4);j.start<=ye+1&&fe===pe&&tt(j.start+j.count-1,w.width,4)===fe?ie.count=Math.max(ie.count,j.start+j.count-ie.start):(++be,ve[be]=j)}ve.length=be+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let k=0,ie=ve.length;k<ie;k++){let j=ve[k],ye=Math.floor(j.start/4),fe=Math.ceil(j.count/4),pe=ye%w.width,He=Math.floor(ye/w.width),Qe=fe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,pe,He,Qe,ue,q,he,w.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function Rt(U,w,q){let he=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=i.TEXTURE_3D);let se=ct(U,w),ve=w.source;t.bindTexture(he,U.__webglTexture,i.TEXTURE0+q);let be=n.get(ve);if(ve.version!==be.__version||se===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let ue=it.getPrimaries(it.workingColorSpace),Ge=w.colorSpace===Ui?null:it.getPrimaries(w.colorSpace),Je=w.colorSpace===Ui||ue===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ne=y(w.image,!1,s.maxTextureSize);ne=We(w,ne);let Me=r.convert(w.format,w.colorSpace),k=r.convert(w.type),ie=P(w.internalFormat,Me,k,w.normalized,w.colorSpace,w.isVideoTexture);lt(he,w);let j,ye=w.mipmaps,fe=w.isVideoTexture!==!0,pe=be.__version===void 0||se===!0,He=ve.dataReady,Qe=b(w,ne);if(w.isDepthTexture)ie=_(w.format===Ni,w.type),pe&&(fe?t.texStorage2D(i.TEXTURE_2D,1,ie,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,ie,ne.width,ne.height,0,Me,k,null));else if(w.isDataTexture)if(ye.length>0){fe&&pe&&t.texStorage2D(i.TEXTURE_2D,Qe,ie,ye[0].width,ye[0].height);for(let ue=0,Ge=ye.length;ue<Ge;ue++)j=ye[ue],fe?He&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,Me,k,j.data):t.texImage2D(i.TEXTURE_2D,ue,ie,j.width,j.height,0,Me,k,j.data);w.generateMipmaps=!1}else fe?(pe&&t.texStorage2D(i.TEXTURE_2D,Qe,ie,ne.width,ne.height),He&&It(w,ne,Me,k)):t.texImage2D(i.TEXTURE_2D,0,ie,ne.width,ne.height,0,Me,k,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,ie,ye[0].width,ye[0].height,ne.depth);for(let ue=0,Ge=ye.length;ue<Ge;ue++)if(j=ye[ue],w.format!==jn)if(Me!==null)if(fe){if(He)if(w.layerUpdates.size>0){let Je=wh(j.width,j.height,w.format,w.type);for(let Ce of w.layerUpdates){let ut=j.data.subarray(Ce*Je/j.data.BYTES_PER_ELEMENT,(Ce+1)*Je/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ce,j.width,j.height,1,Me,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,ne.depth,Me,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ie,j.width,j.height,ne.depth,0,j.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,ne.depth,Me,k,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ie,j.width,j.height,ne.depth,0,Me,k,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{fe&&pe&&t.texStorage2D(i.TEXTURE_2D,Qe,ie,ye[0].width,ye[0].height);for(let ue=0,Ge=ye.length;ue<Ge;ue++)j=ye[ue],w.format!==jn?Me!==null?fe?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,Me,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ie,j.width,j.height,0,j.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?He&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,Me,k,j.data):t.texImage2D(i.TEXTURE_2D,ue,ie,j.width,j.height,0,Me,k,j.data)}else if(w.isDataArrayTexture)if(fe){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,ie,ne.width,ne.height,ne.depth),He)if(w.layerUpdates.size>0){let ue=wh(ne.width,ne.height,w.format,w.type);for(let Ge of w.layerUpdates){let Je=ne.data.subarray(Ge*ue/ne.data.BYTES_PER_ELEMENT,(Ge+1)*ue/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,ne.width,ne.height,1,Me,k,Je)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Me,k,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,Me,k,ne.data);else if(w.isData3DTexture)fe?(pe&&t.texStorage3D(i.TEXTURE_3D,Qe,ie,ne.width,ne.height,ne.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Me,k,ne.data)):t.texImage3D(i.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,Me,k,ne.data);else if(w.isFramebufferTexture){if(pe)if(fe)t.texStorage2D(i.TEXTURE_2D,Qe,ie,ne.width,ne.height);else{let ue=ne.width,Ge=ne.height;for(let Je=0;Je<Qe;Je++)t.texImage2D(i.TEXTURE_2D,Je,ie,ue,Ge,0,Me,k,null),ue>>=1,Ge>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ne.parentNode!==ue){ue.appendChild(ne),p.add(w),ue.onpaint=Ge=>{let Je=Ge.changedElements;for(let Ce of p)Je.includes(Ce.image)&&(Ce.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let Je=i.RGBA,Ce=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Ce,ut,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(fe&&pe){let ue=Ye(ye[0]);t.texStorage2D(i.TEXTURE_2D,Qe,ie,ue.width,ue.height)}for(let ue=0,Ge=ye.length;ue<Ge;ue++)j=ye[ue],fe?He&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Me,k,j):t.texImage2D(i.TEXTURE_2D,ue,ie,Me,k,j);w.generateMipmaps=!1}else if(fe){if(pe){let ue=Ye(ne);t.texStorage2D(i.TEXTURE_2D,Qe,ie,ue.width,ue.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,k,ne)}else t.texImage2D(i.TEXTURE_2D,0,ie,Me,k,ne);T(w)&&w.mipmapsAutoUpdate===!0&&S(he),be.__version=ve.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function Vt(U,w,q){if(w.image.length!==6)return;let he=ct(U,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+q);let ve=n.get(se);if(se.version!==ve.__version||he===!0){t.activeTexture(i.TEXTURE0+q);let be=it.getPrimaries(it.workingColorSpace),ee=w.colorSpace===Ui?null:it.getPrimaries(w.colorSpace),ne=w.colorSpace===Ui||be===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,ie=[];for(let Ce=0;Ce<6;Ce++)!Me&&!k?ie[Ce]=y(w.image[Ce],!0,s.maxCubemapSize):ie[Ce]=k?w.image[Ce].image:w.image[Ce],ie[Ce]=We(w,ie[Ce]);let j=ie[0],ye=r.convert(w.format,w.colorSpace),fe=r.convert(w.type),pe=P(w.internalFormat,ye,fe,w.normalized,w.colorSpace),He=w.isVideoTexture!==!0,Qe=ve.__version===void 0||he===!0,ue=se.dataReady,Ge=b(w,j);lt(i.TEXTURE_CUBE_MAP,w);let Je;if(w.isDepthTexture){if(pe=_(w.format===Ni,w.type),Qe)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,j.width,j.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,pe,j.width,j.height,0,ye,fe,null)}else if(Me){He&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,pe,j.width,j.height);for(let Ce=0;Ce<6;Ce++){Je=ie[Ce].mipmaps;for(let ut=0;ut<Je.length;ut++){let Dt=Je[ut];w.format!==jn?ye!==null?He?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ut,0,0,Dt.width,Dt.height,ye,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ut,pe,Dt.width,Dt.height,0,Dt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ut,0,0,Dt.width,Dt.height,ye,fe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ut,pe,Dt.width,Dt.height,0,ye,fe,Dt.data)}}}else{if(Je=w.mipmaps,He&&Qe){Je.length>0&&Ge++;let Ce=Ye(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,pe,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(k){He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ie[Ce].width,ie[Ce].height,ye,fe,ie[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,pe,ie[Ce].width,ie[Ce].height,0,ye,fe,ie[Ce].data);for(let ut=0;ut<Je.length;ut++){let si=Je[ut].image[Ce].image;He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ut+1,0,0,si.width,si.height,ye,fe,si.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ut+1,pe,si.width,si.height,0,ye,fe,si.data)}}else{He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ye,fe,ie[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,pe,ye,fe,ie[Ce]);for(let ut=0;ut<Je.length;ut++){let Dt=Je[ut];He?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ut+1,0,0,ye,fe,Dt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ut+1,pe,ye,fe,Dt.image[Ce])}}}T(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ve.__version=se.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function mt(U,w,q,he,se,ve){let be=r.convert(q.format,q.colorSpace),ee=r.convert(q.type),ne=P(q.internalFormat,be,ee,q.normalized,q.colorSpace),Me=n.get(w),k=n.get(q);if(k.__renderTarget=w,!Me.__hasExternalTextures){let ie=Math.max(1,w.width>>ve),j=Math.max(1,w.height>>ve);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ve,ne,ie,j,w.depth,0,be,ee,null):t.texImage2D(se,ve,ne,ie,j,0,be,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Ae(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,se,k.__webglTexture,0,_t(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,se,k.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function In(U,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let he=w.depthTexture,se=he&&he.isDepthTexture?he.type:null,ve=_(w.stencilBuffer,se),be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(w),ve,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(w),ve,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ve,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,U)}else{let he=w.textures;for(let se=0;se<he.length;se++){let ve=he[se],be=r.convert(ve.format,ve.colorSpace),ee=r.convert(ve.type),ne=P(ve.internalFormat,be,ee,ve.normalized,ve.colorSpace);Ae(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(w),ne,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(w),ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(U,w,q){let he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(w.depthTexture);se.__renderTarget=w;let ve=he?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||ve.width!==w.width||ve.height!==w.height)&&(ve.width=w.width,ve.height=w.height,w.depthTexture.needsUpdate=!0),he?_e(w.depthTexture,0):ce(w.depthTexture,0);let be=se.__webglTexture,ee=_t(w),ne=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Me=w.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ti)Ae(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ne,be,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ne,be,0);else if(w.depthTexture.format===Ni)Ae(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ne,be,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ne,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(U){let w=n.get(U),q=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let he=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",se)};he.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=he}if(U.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let he=0;he<6;he++)Bt(w.__webglFramebuffer[he],U,he);else U.texture.mipmaps.length>0?Bt(w.__webglFramebuffer[0],U,0):Bt(w.__webglFramebuffer,U,0);else if(q){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=i.createRenderbuffer(),In(w.__webglDepthbuffer[he],U,!1);else{let se=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ve)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),In(w.__webglDepthbuffer,U,!1);else{let se=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(U,w,q){let he=n.get(U);w!==void 0&&mt(he.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&En(U)}function xn(U){let w=U.texture,q=n.get(U),he=n.get(w);U.addEventListener("dispose",h),B(U);let se=U.textures,ve=U.isWebGLCubeRenderTarget===!0,be=se.length>1;if(be||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=w.version,a.memory.textures++),ve){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let ne=0;ne<w.mipmaps.length;ne++)q.__webglFramebuffer[ee][ne]=i.createFramebuffer()}else q.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)q.__webglFramebuffer[ee]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(be)for(let ee=0,ne=se.length;ee<ne;ee++){let Me=n.get(se[ee]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Ae(U)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let ne=se[ee];q.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);let Me=r.convert(ne.format,ne.colorSpace),k=r.convert(ne.type),ie=P(ne.internalFormat,Me,k,ne.normalized,ne.colorSpace,U.isXRRenderTarget===!0),j=_t(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,ie,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),In(q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),lt(i.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)mt(q.__webglFramebuffer[ee][ne],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else mt(q.__webglFramebuffer[ee],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);T(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ee=0,ne=se.length;ee<ne;ee++){let Me=se[ee],k=n.get(Me),ie=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ie=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,k.__webglTexture),lt(ie,Me),mt(q.__webglFramebuffer,U,Me,i.COLOR_ATTACHMENT0+ee,ie,0),T(Me)&&S(ie)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ee=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,he.__webglTexture),lt(ee,w),w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)mt(q.__webglFramebuffer[ne],U,w,i.COLOR_ATTACHMENT0,ee,ne);else mt(q.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,ee,0);T(w)?S(ee):w.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&En(U)}function W(U){let w=U.textures;for(let q=0,he=w.length;q<he;q++){let se=w[q];if(T(se)&&se.mipmapsAutoUpdate===!0){let ve=L(U),be=n.get(se).__webglTexture;t.bindTexture(ve,be),S(ve),t.unbindTexture()}}}let fn=[];function xt(U){if(U.samples>0){if(Ae(U)===!1){let w=U.textures,q=U.width,he=U.height,se=i.COLOR_BUFFER_BIT,ve=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(U),ee=w.length>1;if(ee)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let k=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,q,he,0,0,q,he,se,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+Me),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&fn.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let k=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function _t(U){return Math.min(s.maxSamples,U.samples)}function Ae(U){let w=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Lt(U){let w=a.render.frame;u.get(U)!==w&&(u.set(U,w),U.update())}function We(U,w){let q=U.colorSpace,he=U.format,se=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==Vr&&q!==Ui&&(it.getTransfer(q)===dt?(he!==jn||se!==Rn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",q)),w}function Ye(U){return typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame!="undefined"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=oe,this.setTexture2D=ce,this.setTexture2DArray=de,this.setTexture3D=Ue,this.setTextureCube=_e,this.rebindTextures=Tn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Ae,this.dispose=D}function K_(i,e){function t(n,s=Ui){let r,a=it.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lh)return i.BYTE;if(n===ch)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===fh)return i.RGB;if(n===jn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Ca||n===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Hl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Pa||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:Q_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,f=null,m=null,M=typeof XRWebGLBinding!="undefined",x=new Bh,g={},y=t.getContextAttributes(),T=null,S=null,L=[],P=[],_=new Ee,b=null,B=null,O=new on;O.viewport=new bt;let z=new on;z.viewport=new bt;let h=[O,z],R=new sl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=L[Z];return ce===void 0&&(ce=new Qs,L[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=L[Z];return ce===void 0&&(ce=new Qs,L[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=L[Z];return ce===void 0&&(ce=new Qs,L[Z]=ce),ce.getHandSpace()};function H(Z){let ce=P.indexOf(Z.inputSource);if(ce===-1)return;let de=L[ce];de!==void 0&&(de.update(Z.inputSource,Z.frame,c||a),de.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<L.length;Z++){let ce=P[Z];ce!==null&&(P[Z]=null,L[Z].disconnect(ce))}I=null,D=null,x.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(T),f=null,d=null,p=null,s=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),B!==null){let Z=B.camera;Z.fov=B.fov,Z.zoom=B.zoom,Z.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ue=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?Ni:Ti,Ue=y.stencil?ys:Qn);let Xe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Wt(d.textureWidth,d.textureHeight,{format:jn,type:Rn,depthTexture:new Pi(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Wt(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(Z){for(let ce=0;ce<Z.removed.length;ce++){let de=Z.removed[ce],Ue=P.indexOf(de);Ue>=0&&(P[Ue]=null,L[Ue].disconnect(de))}for(let ce=0;ce<Z.added.length;ce++){let de=Z.added[ce],Ue=P.indexOf(de);if(Ue===-1){for(let Xe=0;Xe<L.length;Xe++)if(Xe>=P.length){P.push(de),Ue=Xe;break}else if(P[Xe]===null){P[Xe]=de,Ue=Xe;break}if(Ue===-1)break}let _e=L[Ue];_e&&_e.connect(de)}}function V(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ce=Z.near,de=Z.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(de=x.depthFar)),R.near=z.near=O.near=ce,R.far=z.far=O.far=de,(I!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,D=R.far),R.layers.mask=Z.layers.mask|6,O.layers.mask=R.layers.mask&-5,z.layers.mask=R.layers.mask&-3;let Ue=Z.parent,_e=R.cameras;V(R,Ue);for(let Xe=0;Xe<_e.length;Xe++)V(_e[Xe],Ue);R.projectionMatrix.copy(O.projectionMatrix),R.projectionMatrixInverse.copy(O.projectionMatrixInverse),B===null&&Z.isPerspectiveCamera&&(B={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,R,Ue)};function Y(Z,ce,de){de===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(de.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(Z){return g[Z]};let $=null;function oe(Z,ce){if(u=ce.getViewerPose(c||a),m=ce,u!==null){let de=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ue=!1;de.length!==R.cameras.length&&(R.cameras.length=0,Ue=!0);for(let Ve=0;Ve<de.length;Ve++){let lt=de[Ve],ct=null;if(f!==null)ct=f.getViewport(lt);else{let It=p.getViewSubImage(d,lt);ct=It.viewport,Ve===0&&(e.setRenderTargetTextures(S,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(S))}let tt=h[Ve];tt===void 0&&(tt=new on,tt.layers.enable(Ve),tt.viewport=new bt,h[Ve]=tt),tt.matrix.fromArray(lt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(lt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ct.x,ct.y,ct.width,ct.height),Ve===0&&(R.matrix.copy(tt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ue===!0&&R.cameras.push(tt)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let Ve=p.getDepthInformation(de[0]);Ve&&Ve.isValid&&Ve.texture&&x.init(Ve,s.renderState)}if(_e&&_e.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let Ve=0;Ve<de.length;Ve++){let lt=de[Ve].camera;if(lt){let ct=g[lt];ct||(ct=new ra,g[lt]=ct);let tt=p.getCameraImage(lt);ct.sourceTexture=tt}}}}for(let de=0;de<L.length;de++){let Ue=P[de],_e=L[de];Ue!==null&&_e!==void 0&&_e.update(Ue,ce,c||a)}$&&$(Z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let ge=new rf;ge.setAnimationLoop(oe),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}},ev=new rt,mf=new $e;mf.set(-1,0,0,0,1,0,0,0,1);function tv(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Mh(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,y,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),p(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&f(x,g,S)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),M(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,y,T):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===hn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===hn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=e.get(g),T=y.envMap,S=y.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(mf),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,y,T){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=T*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function p(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function M(x,g){let y=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nv(i,e,t,n){let s={},r={};function a(y,T){let S=T.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,T){let S=s[y.id];S===void 0&&(m(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",x));let L=T.program;n.updateUBOMapping(y,L);let P=e.render.frame;r[y.id]!==P&&(c(y),r[y.id]=P)}function l(y){let T=i.createBuffer(),S=y.__size,L=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,L),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],S=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let P=0,_=S.length;P<_;P++){let b=S[P];if(Array.isArray(b))for(let B=0,O=b.length;B<O;B++)u(b[B],P,B,L);else u(b,P,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,S,L){if(d(y,T,S,L)===!0){let P=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let B=0;B<_.length;B++){let O=_[B],z=M(O,!0);p(O,y.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,y.__data)}}function p(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function d(y,T,S,L){let P=y.value,_=T+"_"+S;if(Array.isArray(P)){L[_]===void 0&&(L[_]=[]);let b=L[_],B=!1;for(let O=0;O<P.length;O++)f(P[O],b,O)===!0&&(B=!0);return B}return f(P,L,_)}function f(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let L=T[S];if(typeof y=="number"||typeof y=="boolean"){if(L!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(L.equals(y)===!1)return L.copy(y),!0}}return!1}function m(y){let T=y.uniforms,S=0,L=16;for(let _=0,b=T.length;_<b;_++){let B=Array.isArray(T[_])?T[_]:[T[_]];for(let O=0,z=B.length;O<z;O++){let h=B[O],R=Array.isArray(h.value)?h.value:[h.value],I=Array.isArray(T[_])||Array.isArray(h.value),D=S;for(let F=0,Q=R.length;F<Q;F++){let V=R[F],Y=M(V,I),$=S%L,oe=$%Y.boundary,ge=$+oe;S+=oe,ge!==0&&L-ge<Y.storage&&(S+=L-ge),F===0&&(D=S),S+=Y.storage}let H=h.type==="int"?Int32Array:h.type==="uint"?Uint32Array:Float32Array;h.__data=new H((S-D)/Float32Array.BYTES_PER_ELEMENT),h.__offset=D}}let P=S%L;return P>0&&(S+=L-P),y.__size=S,y.__cache={},this}function M(y,T){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(y){let T=y.target;T.removeEventListener("dispose",x),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function sv(){return fi===null&&(fi=new ea(iv,16,16,ns,un),fi.name="DFG_LUT",fi.minFilter=cn,fi.magFilter=cn,fi.wrapS=oi,fi.wrapT=oi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Jl=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=f,x=new Set([ml,pl,fl]),g=new Set([Rn,Qn,cr,ys,hl,ul]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},L=null,P=null,_=[],b=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,z=!1,h=null,R=null,I=null,D=null;this._outputColorSpace=an;let H=0,F=0,Q=null,V=-1,Y=null,$=new bt,oe=new bt,ge=null,Z=new Be(0),ce=0,de=t.width,Ue=t.height,_e=1,Xe=null,ot=null,Ve=new bt(0,0,de,Ue),lt=new bt(0,0,de,Ue),ct=!1,tt=new Yi,It=new ko,Rt=!1,Vt=!1,mt=new rt,In=new G,Bt=new bt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function xn(){return Q===null?_e:1}let W=n;function fn(E,v){return t.getContext(E,v)}let xt,_t,Ae,Lt,We,Ye,U,w,q,he,se,ve,be,ee,ne,Me,k,ie,j,ye,fe,pe,He;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),W===null){let v="webgl2";if(W=fn(v,E),W===null)throw fn(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(E){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ze("WebGLRenderer: "+E.message),E}function Qe(){xt=new mx(W),xt.init(),fe=new K_(W,xt),_t=new sx(W,xt,e,fe),Ae=new $_(W,xt),_t.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),R=W.createFramebuffer(),I=W.createFramebuffer(),D=W.createFramebuffer(),Lt=new _x(W),We=new U_,Ye=new J_(W,xt,Ae,We,_t,fe,Lt),U=new px(O),w=new y0(W),pe=new nx(W,w),q=new gx(W,w,Lt,pe),he=new yx(W,q,w,pe,Lt),ie=new vx(W,_t,Ye),ne=new rx(We),se=new N_(O,U,xt,_t,pe,ne),ve=new tv(O,We),be=new O_,ee=new V_(xt),k=new tx(O,U,Ae,he,m,l),Me=new Z_(O,he,_t),He=new nv(W,Lt,_t,Ae),j=new ix(W,xt,Lt),ye=new xx(W,xt,Lt),Lt.programs=se.programs,O.capabilities=_t,O.extensions=xt,O.properties=We,O.renderLists=be,O.shadowMap=Me,O.state=Ae,O.info=Lt}M!==Rn&&(B=new Sx(M,t.width,t.height,o,s,r));let ue=new zh(O,W);this.xr=ue,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(E){E!==void 0&&(_e=E,this.setSize(de,Ue,!1))},this.getSize=function(E){return E.set(de,Ue)},this.setSize=function(E,v,A=!0){if(ue.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,Ue=v,t.width=Math.floor(E*_e),t.height=Math.floor(v*_e),A===!0&&(t.style.width=E+"px",t.style.height=v+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,E,v)},this.getDrawingBufferSize=function(E){return E.set(de*_e,Ue*_e).floor()},this.setDrawingBufferSize=function(E,v,A){de=E,Ue=v,_e=A,t.width=Math.floor(E*A),t.height=Math.floor(v*A),this.setViewport(0,0,E,v)},this.setEffects=function(E){if(M===Rn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let v=0;v<E.length;v++)if(E[v].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(Ve)},this.setViewport=function(E,v,A,C){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,v,A,C),Ae.viewport($.copy(Ve).multiplyScalar(xn()).round())},this.getScissor=function(E){return E.copy(lt)},this.setScissor=function(E,v,A,C){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,v,A,C),Ae.scissor(oe.copy(lt).multiplyScalar(xn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(E){Ae.setScissorTest(ct=E)},this.setOpaqueSort=function(E){Xe=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(E=!0,v=!0,A=!0){let C=0;if(E){let N=!1;if(Q!==null){let X=Q.texture.format;N=x.has(X)}if(N){let X=Q.texture.type,J=g.has(X),K=k.getClearColor(),re=k.getClearAlpha(),le=K.r,Pe=K.g,ze=K.b;J?(y[0]=le,y[1]=Pe,y[2]=ze,y[3]=re,W.clearBufferuiv(W.COLOR,0,y)):(T[0]=le,T[1]=Pe,T[2]=ze,T[3]=re,W.clearBufferiv(W.COLOR,0,T))}else C|=W.COLOR_BUFFER_BIT}v&&(C|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),A&&(C|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&W.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),h=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),k.dispose(),be.dispose(),ee.dispose(),Ye.dispose(),We.dispose(),U.dispose(),he.dispose(),q.dispose(),pe.dispose(),He.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Rr),ue.removeEventListener("sessionend",$a),ri.stop()};function Ge(E){E.preventDefault(),_h("WebGLRenderer: Context Lost."),z=!0}function Je(){_h("WebGLRenderer: Context Restored."),z=!1;let E=Lt.autoReset,v=Me.enabled,A=Me.autoUpdate,C=Me.needsUpdate,N=Me.type;Qe(),Lt.autoReset=E,Me.enabled=v,Me.autoUpdate=A,Me.needsUpdate=C,Me.type=N}function Ce(E){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ut(E){let v=E.target;v.removeEventListener("dispose",ut),Dt(v)}function Dt(E){si(E),We.remove(E)}function si(E){let v=We.get(E).programs;v!==void 0&&(v.forEach(function(A){se.releaseProgram(A)}),E.isShaderMaterial&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,v,A,C,N,X){v===null&&(v=En);let J=N.isMesh&&N.matrixWorld.determinantAffine()<0,K=mc(E,v,A,C,N);Ae.setMaterial(C,J);let re=A.index,le=1;if(C.wireframe===!0){if(re=q.getWireframeAttribute(A),re===void 0)return;le=2}let Pe=A.drawRange,ze=A.attributes.position,Se=Pe.start*le,we=(Pe.start+Pe.count)*le;X!==null&&(Se=Math.max(Se,X.start*le),we=Math.min(we,(X.start+X.count)*le)),re!==null?(Se=Math.max(Se,0),we=Math.min(we,re.count)):ze!=null&&(Se=Math.max(Se,0),we=Math.min(we,ze.count));let me=we-Se;if(me<0||me===1/0)return;pe.setup(N,C,K,A,re);let ke,at=j;if(re!==null&&(ke=w.get(re),at=ye,at.setIndex(ke)),N.isMesh)C.wireframe===!0?(Ae.setLineWidth(C.wireframeLinewidth*xn()),at.setMode(W.LINES)):at.setMode(W.TRIANGLES);else if(N.isLine){let Ne=C.linewidth;Ne===void 0&&(Ne=1),Ae.setLineWidth(Ne*xn()),N.isLineSegments?at.setMode(W.LINES):N.isLineLoop?at.setMode(W.LINE_LOOP):at.setMode(W.LINE_STRIP)}else N.isPoints?at.setMode(W.POINTS):N.isSprite&&at.setMode(W.TRIANGLES);if(N.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))at.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ne=N._multiDrawStarts,te=N._multiDrawCounts,gt=N._multiDrawCount,Ke=re?w.get(re).bytesPerElement:1,_n=We.get(C).currentProgram.getUniforms();for(let Zt=0;Zt<gt;Zt++)_n.setValue(W,"_gl_DrawID",Zt),at.render(Ne[Zt]/Ke,te[Zt])}else if(N.isInstancedMesh)at.renderInstances(Se,me,N.count);else if(A.isInstancedBufferGeometry){let Ne=A._maxInstanceCount!==void 0?A._maxInstanceCount:1/0,te=Math.min(A.instanceCount,Ne);at.renderInstances(Se,me,te)}else at.render(Se,me)};function Za(E,v,A,C){h!==null&&E.isNodeMaterial&&h.setObject(C,E),Rt===!0&&ne.setState(E,A,!1),E.transparent===!0&&E.side===yt&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,_i(E,v,C),E.side=ts,E.needsUpdate=!0,_i(E,v,C),E.side=yt):_i(E,v,C)}this.compile=function(E,v,A=null){A===null&&(A=E),h!==null&&h.renderStart(E,v,A),P=ee.get(A),P.init(v),b.push(P),A.traverseVisible(function(N){N.isLight&&N.layers.test(v.layers)&&(P.pushLight(N),N.castShadow&&P.pushShadow(N))}),E!==A&&E.traverseVisible(function(N){N.isLight&&N.layers.test(v.layers)&&(P.pushLight(N),N.castShadow&&P.pushShadow(N))}),P.setupLights(),h!==null&&h.updateLights(P.state.lightsArray),Vt=this.localClippingEnabled,Rt=ne.init(this.clippingPlanes,Vt),Rt===!0&&ne.setGlobalState(this.clippingPlanes,v),h!==null&&Me.render(P.state.shadowsArray,A,v);let C=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let X=N.material;if(X)if(Array.isArray(X))for(let J=0;J<X.length;J++){let K=X[J];Za(K,A,v,N),C.add(K)}else Za(X,A,v,N),C.add(X)}),P=b.pop(),h!==null&&h.renderEnd(),C},this.compileAsync=function(E,v,A=null){let C=this.compile(E,v,A);return new Promise(N=>{function X(){if(C.forEach(function(J){let re=We.get(J).currentProgram;(re===void 0||re.isReady())&&C.delete(J)}),C.size===0){N(E);return}setTimeout(X,10)}xt.get("KHR_parallel_shader_compile")!==null?X():setTimeout(X,10)})};let Ar=null;function ae(E){Ar&&Ar(E)}function Rr(){ri.stop()}function $a(){ri.start()}let ri=new rf;ri.setAnimationLoop(ae),typeof self!="undefined"&&ri.setContext(self),this.setAnimationLoop=function(E){Ar=E,ue.setAnimationLoop(E),E===null?ri.stop():ri.start()},ue.addEventListener("sessionstart",Rr),ue.addEventListener("sessionend",$a),this.render=function(E,v){if(v!==void 0&&v.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;h!==null&&h.renderStart(E,v);let A=ue.enabled===!0&&ue.isPresenting===!0,C=B!==null&&(Q===null||A)&&B.begin(O,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(v),v=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(O,E,v,Q),P=ee.get(E,b.length),P.init(v),P.state.textureUnits=Ye.getTextureUnits(),b.push(P),mt.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera?It.setFromArrayCamera(v):tt.setFromProjectionMatrix(mt,kn,v.reversedDepth),Vt=this.localClippingEnabled,Rt=ne.init(this.clippingPlanes,Vt),L=be.get(E,_.length),L.init(),_.push(L),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let J=O.xr.getDepthSensingMesh();J!==null&&Xn(J,v,-1/0,O.sortObjects)}Xn(E,v,0,O.sortObjects),L.finish(),h!==null&&h.updateLights(P.state.lightsArray),O.sortObjects===!0&&L.sort(Xe,ot),Tn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Tn&&k.addToRenderList(L,E),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&ne.beginShadows();let N=P.state.shadowsArray;if(Me.render(N,E,v),Rt===!0&&ne.endShadows(),(C&&B.hasRenderPass())===!1){let J=L.opaque,K=L.transmissive;if(P.setupLights(),v.isArrayCamera){let re=v.cameras;if(K.length>0)for(let le=0,Pe=re.length;le<Pe;le++){let ze=re[le];Ja(J,K,E,ze)}Tn&&k.render(E);for(let le=0,Pe=re.length;le<Pe;le++){let ze=re[le];Cr(L,E,ze,ze.viewport)}}else K.length>0&&Ja(J,K,E,v),Tn&&k.render(E),Cr(L,E,v)}Q!==null&&F===0&&(Ye.updateMultisampleRenderTarget(Q),Ye.updateRenderTargetMipmap(Q)),C&&B.end(O),E.isScene===!0&&E.onAfterRender(O,E,v),pe.resetDefaultState(),V=-1,Y=null,b.pop(),b.length>0?(P=b[b.length-1],Ye.setTextureUnits(P.state.textureUnits),Rt===!0&&ne.setGlobalState(O.clippingPlanes,P.state.camera)):P=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,h!==null&&h.renderEnd()};function Xn(E,v,A,C){if(E.visible===!1)return;if(E.layers.test(v.layers)){if(E.isGroup)A=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(v);else if(E.isLight)P.pushLight(E),E.castShadow&&P.pushShadow(E);else if(E.isSprite){let J=v.isArrayCamera?It:tt;if(!E.frustumCulled||E.intersectsFrustum(J)){C&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(mt);let K=he.update(E),re=E.material;re.visible&&L.push(E,K,re,A,Bt.z,null,v)}}else if(E.isMesh||E.isLine||E.isPoints){let J=v.isArrayCamera?It:tt;if(!E.frustumCulled||E.intersectsFrustum(J)){let K=he.update(E),re=E.material;if(C&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),Bt.copy(K.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(mt)),Array.isArray(re)){let le=K.groups;for(let Pe=0,ze=le.length;Pe<ze;Pe++){let Se=le[Pe],we=re[Se.materialIndex];we&&we.visible&&L.push(E,K,we,A,Bt.z,Se,v)}}else re.visible&&L.push(E,K,re,A,Bt.z,null,v)}}}let X=E.children;for(let J=0,K=X.length;J<K;J++)Xn(X[J],v,A,C)}function Cr(E,v,A,C){let{opaque:N,transmissive:X,transparent:J}=E;P.setupLightsView(A),Rt===!0&&ne.setGlobalState(O.clippingPlanes,A),C&&Ae.viewport($.copy(C)),N.length>0&&Cs(N,v,A),X.length>0&&Cs(X,v,A),J.length>0&&Cs(J,v,A),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Ja(E,v,A,C){if((A.isScene===!0?A.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[C.id]===void 0){let Se=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[C.id]=new Wt(1,1,{generateMipmaps:!0,type:Se?un:Rn,minFilter:Kn,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let X=P.state.transmissionRenderTarget[C.id],J=C.viewport||$;X.setSize(J.z*O.transmissionResolutionScale,J.w*O.transmissionResolutionScale);let K=O.getRenderTarget(),re=O.getActiveCubeFace(),le=O.getActiveMipmapLevel();O.setRenderTarget(X),O.getClearColor(Z),ce=O.getClearAlpha(),ce<1&&O.setClearColor(16777215,.5),O.clear(),Tn&&k.render(A);let Pe=O.toneMapping;O.toneMapping=di;let ze=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),P.setupLightsView(C),Rt===!0&&ne.setGlobalState(O.clippingPlanes,C),Cs(E,A,C),Ye.updateMultisampleRenderTarget(X),Ye.updateRenderTargetMipmap(X),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let we=0,me=v.length;we<me;we++){let ke=v[we],{object:at,geometry:Ne,material:te,group:gt}=ke;if(te.side===yt&&at.layers.test(C.layers)){let Ke=te.side;te.side=hn,te.needsUpdate=!0,Ka(at,A,C,Ne,te,gt),te.side=Ke,te.needsUpdate=!0,Se=!0}}Se===!0&&(Ye.updateMultisampleRenderTarget(X),Ye.updateRenderTargetMipmap(X))}O.setRenderTarget(K,re,le),O.setClearColor(Z,ce),ze!==void 0&&(C.viewport=ze),O.toneMapping=Pe}function Cs(E,v,A){let C=v.isScene===!0?v.overrideMaterial:null;for(let N=0,X=E.length;N<X;N++){let J=E[N],{object:K,geometry:re,group:le}=J,Pe=J.material;Pe.allowOverride===!0&&C!==null&&(Pe=C),K.layers.test(A.layers)&&Ka(K,v,A,re,Pe,le)}}function Ka(E,v,A,C,N,X){h!==null&&N.isNodeMaterial&&h.setObject(E,N),E.onBeforeRender(O,v,A,C,N,X),E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(O,v,A,C,E,X),N.transparent===!0&&N.side===yt&&N.forceSinglePass===!1?(N.side=hn,N.needsUpdate=!0,O.renderBufferDirect(A,v,C,N,E,X),N.side=ts,N.needsUpdate=!0,O.renderBufferDirect(A,v,C,N,E,X),N.side=yt):O.renderBufferDirect(A,v,C,N,E,X),E.onAfterRender(O,v,A,C,N,X)}function Bi(E){let v=0;for(let A of E)A.texture!==null&&v++;return v}function _i(E,v,A){v.isScene!==!0&&(v=En);let C=We.get(E),N=P.state.lights,X=P.state.shadowsArray,J=N.state.version,K=se.getParameters(E,N.state,X,v,A,P.state.lightProbeGridArray),re=se.getProgramCacheKey(K),le=C.programs;C.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?v.environment:null,C.fog=v.fog;let Pe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;C.envMap=U.get(E.envMap||C.environment,Pe),C.envMapRotation=C.environment!==null&&E.envMap===null?v.environmentRotation:E.envMapRotation,le===void 0&&(E.addEventListener("dispose",ut),le=new Map,C.programs=le,C.programVariants=new Map);let ze=le.get(re);if(ze!==void 0){if(C.currentProgram===ze&&C.lightsStateVersion===J)return Pr(E,K),ze}else K.uniforms=se.getUniforms(E),h!==null&&E.isNodeMaterial&&h.build(E,A,K),E.onBeforeCompile(K,O),ze=se.acquireProgram(K,re),le.set(re,ze),C.uniforms=K.uniforms;let Se=C.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=ne.uniform),Pr(E,K),C.needsLights=gc(E),C.lightsStateVersion=J,C.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.lightProbe.value=N.state.probe,Se.sunLights.value=N.state.sun,Se.sunLightShadows.value=N.state.sunShadow,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.sunShadowMatrix.value=N.state.sunShadowMatrix,Se.sunShadowCascade.value=N.state.sunShadowCascade,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),C.numLightProbeGrids=Bi(P.state.lightProbeGridArray),C.currentProgram=ze,C.uniformsList=null,ze}function pc(E,v,A,C,N){let X=We.get(E),J=X.currentProgram.id+","+C+","+N,K=X.programVariants.get(J);return K===void 0?(K=_i(E,v,A),X.programVariants.set(J,K)):(X.currentProgram=K,X.uniformsList=null,X.outputColorSpace=C,X.toneMapping=N),K}function Qa(E){if(E.uniformsList===null){let v=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(v.seq,E.uniforms)}return E.uniformsList}function Pr(E,v){let A=We.get(E);A.outputColorSpace=v.outputColorSpace,A.batching=v.batching,A.batchingColor=v.batchingColor,A.instancing=v.instancing,A.instancingColor=v.instancingColor,A.instancingMorph=v.instancingMorph,A.skinning=v.skinning,A.morphTargets=v.morphTargets,A.morphNormals=v.morphNormals,A.morphColors=v.morphColors,A.morphTargetsCount=v.morphTargetsCount,A.numClippingPlanes=v.numClippingPlanes,A.numIntersection=v.numClipIntersection,A.vertexAlphas=v.vertexAlphas,A.vertexTangents=v.vertexTangents,A.toneMapping=v.toneMapping}function mc(E,v,A,C,N){v.isScene!==!0&&(v=En),Ye.resetTextureUnits();let X=v.fog,J=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?v.environment:null,K=Q===null?O.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:it.workingColorSpace,re=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,le=U.get(C.envMap||J,re),Pe=C.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,ze=!!A.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Se=!!A.morphAttributes.position,we=!!A.morphAttributes.normal,me=!!A.morphAttributes.color,ke=di;C.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ke=O.toneMapping);let at=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Ne=at!==void 0?at.length:0,te=We.get(C),gt=P.state.lights;if(Rt===!0&&(Vt===!0||E!==Y)){let wt=E===Y&&C.id===V;ne.setState(C,E,wt)}let Ke=!1,_n=!1;C.version===te.__version?te.needsLights&&te.lightsStateVersion!==gt.state.version||N.isBatchedMesh&&te.batching===!1||!N.isBatchedMesh&&te.batching===!0||N.isBatchedMesh&&te.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&te.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&te.instancing===!1||!N.isInstancedMesh&&te.instancing===!0||N.isSkinnedMesh&&te.skinning===!1||!N.isSkinnedMesh&&te.skinning===!0||N.isInstancedMesh&&te.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&te.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&te.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&te.instancingMorph===!1&&N.morphTexture!==null||te.envMap!==le||C.fog===!0&&te.fog!==X||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==ne.numPlanes||te.numIntersection!==ne.numIntersection)||te.vertexAlphas!==Pe||te.vertexTangents!==ze||te.morphTargets!==Se||te.morphNormals!==we||te.morphColors!==me||te.morphTargetsCount!==Ne||te.numLightProbeGrids!==Bi(P.state.lightProbeGridArray)?Ke=!0:(te.outputColorSpace!==K||te.toneMapping!==ke)&&(_n=!0):(Ke=!0,te.__version=C.version);let Zt=te.currentProgram;(Ke===!0||_n===!0)&&(Zt=_n===!0?pc(C,v,N,K,ke):_i(C,v,N),h&&C.isNodeMaterial&&h.onUpdateProgram(C,Zt,te));let Ps=!1,zi=!1,ls=!1,ht=Zt.getUniforms(),rn=te.uniforms;if(Ae.useProgram(Zt.program)&&(Ps=!0,zi=!0,ls=!0),C.id!==V&&(V=C.id,zi=!0),Ps||Y!==E){Ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(W,"projectionMatrix",E.projectionMatrix),ht.setValue(W,"viewMatrix",E.matrixWorldInverse);let $t=ht.map.cameraPosition;$t!==void 0&&$t.setValue(W,In.setFromMatrixPosition(E.matrixWorld)),_t.logarithmicDepthBuffer&&ht.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&ht.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,zi=!0,ls=!0)}if(te.needsLights&&(gt.state.sunShadowMap.length>0&&ht.setValue(W,"sunShadowMap",gt.state.sunShadowMap,Ye),gt.state.directionalShadowMap.length>0&&ht.setValue(W,"directionalShadowMap",gt.state.directionalShadowMap,Ye),gt.state.spotShadowMap.length>0&&ht.setValue(W,"spotShadowMap",gt.state.spotShadowMap,Ye),gt.state.pointShadowMap.length>0&&ht.setValue(W,"pointShadowMap",gt.state.pointShadowMap,Ye)),N.isSkinnedMesh){ht.setOptional(W,N,"bindMatrix"),ht.setOptional(W,N,"bindMatrixInverse");let wt=N.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ht.setValue(W,"boneTexture",wt.boneTexture,Ye))}N.isBatchedMesh&&(ht.setOptional(W,N,"batchingTexture"),ht.setValue(W,"batchingTexture",N._matricesTexture,Ye),ht.setOptional(W,N,"batchingIdTexture"),ht.setValue(W,"batchingIdTexture",N._indirectTexture,Ye),ht.setOptional(W,N,"batchingColorTexture"),N._colorsTexture!==null&&ht.setValue(W,"batchingColorTexture",N._colorsTexture,Ye));let qn=A.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ie.update(N,A,Zt),(zi||te.receiveShadow!==N.receiveShadow)&&(te.receiveShadow=N.receiveShadow,ht.setValue(W,"receiveShadow",N.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&v.environment!==null&&(rn.envMapIntensity.value=v.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=sv()),zi){if(ht.setValue(W,"toneMappingExposure",O.toneMappingExposure),te.needsLights&&Ir(rn,ls),X&&C.fog===!0&&ve.refreshFogUniforms(rn,X),ve.refreshMaterialUniforms(rn,C,_e,Ue,P.state.transmissionRenderTarget[E.id]),te.needsLights&&te.numLightProbeGrids>0){let wt=S,$t=0;for(let vi of P.state.lightProbeGridArray)vi.texture!==null&&(wt.textures[$t]=vi.texture,wt.min[$t]=vi.boundingBox.min,wt.max[$t]=vi.boundingBox.max,wt.resolution[$t]=vi.resolution,$t++);for(let vi in wt)wt[vi].length=$t;rn.probesSH.value=wt.textures,rn.probesMin.value=wt.min,rn.probesMax.value=wt.max,rn.probesResolution.value=wt.resolution}ur.upload(W,Qa(te),rn,Ye)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(ur.upload(W,Qa(te),rn,Ye),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&ht.setValue(W,"center",N.center),ht.setValue(W,"modelViewMatrix",N.modelViewMatrix),ht.setValue(W,"normalMatrix",N.normalMatrix),ht.setValue(W,"modelMatrix",N.matrixWorld),C.uniformsGroups!==void 0){let wt=C.uniformsGroups;for(let $t=0,vi=wt.length;$t<vi;$t++){let uu=wt[$t];He.update(uu,Zt),He.bind(uu,Zt)}}return Zt}function Ir(E,v){E.ambientLightColor.needsUpdate=v,E.lightProbe.needsUpdate=v,E.sunLights.needsUpdate=v,E.sunLightShadows.needsUpdate=v,E.directionalLights.needsUpdate=v,E.directionalLightShadows.needsUpdate=v,E.pointLights.needsUpdate=v,E.pointLightShadows.needsUpdate=v,E.spotLights.needsUpdate=v,E.spotLightShadows.needsUpdate=v,E.rectAreaLights.needsUpdate=v,E.hemisphereLights.needsUpdate=v}function gc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,v,A){let C=We.get(E);C.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),We.get(E.texture).__webglTexture=v,We.get(E.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:A,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,v){let A=We.get(E);A.__webglFramebuffer=v,A.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(E,v=0,A=0){Q=E,H=v,F=A;let C=null,N=!1,X=!1;if(E){let K=We.get(E);if(K.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(W.FRAMEBUFFER,K.__webglFramebuffer),$.copy(E.viewport),oe.copy(E.scissor),ge=E.scissorTest,Ae.viewport($),Ae.scissor(oe),Ae.setScissorTest(ge),V=-1;return}else if(K.__webglFramebuffer===void 0)Ye.setupRenderTarget(E);else if(K.__hasExternalTextures)Ye.rebindTextures(E,We.get(E.texture).__webglTexture,We.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(K.__boundDepthTexture!==Pe){if(Pe!==null&&We.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(E)}}let re=E.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(X=!0);let le=We.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(le[v])?C=le[v][A]:C=le[v],N=!0):E.samples>0&&Ye.useMultisampledRTT(E)===!1?C=We.get(E).__webglMultisampledFramebuffer:Array.isArray(le)?C=le[A]:C=le,$.copy(E.viewport),oe.copy(E.scissor),ge=E.scissorTest}else $.copy(Ve).multiplyScalar(_e).floor(),oe.copy(lt).multiplyScalar(_e).floor(),ge=ct;if(A!==0&&(C=R),Ae.bindFramebuffer(W.FRAMEBUFFER,C)&&Ae.drawBuffers(E,C),Ae.viewport($),Ae.scissor(oe),Ae.setScissorTest(ge),N){let K=We.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+v,K.__webglTexture,A)}else if(X){let K=v;for(let re=0;re<E.textures.length;re++){let le=We.get(E.textures[re]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+re,le.__webglTexture,A,K)}}else if(E!==null&&A!==0){let K=We.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,K.__webglTexture,A)}V=-1};function ja(E){let v=We.get(E);return(v.__readFormat!==E.format||v.__readType!==E.type)&&(v.__readFormat=E.format,v.__readType=E.type,v.__formatReadable=_t.textureFormatReadable(E.format),v.__typeReadable=_t.textureTypeReadable(E.type)),v}this.readRenderTargetPixels=function(E,v,A,C,N,X,J,K=0){if(!(E&&E.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=We.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&J!==void 0&&(re=re[J],Array.isArray(re)&&(re=re[0])),re){Ae.bindFramebuffer(W.FRAMEBUFFER,re);try{let le=E.textures[K],Pe=le.format,ze=le.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+K);let Se=ja(le);if(Se.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=E.width-C&&A>=0&&A<=E.height-N&&W.readPixels(v,A,C,N,fe.convert(Pe),fe.convert(ze),X)}finally{let le=Q!==null?We.get(Q).__webglFramebuffer:null;Ae.bindFramebuffer(W.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(E,v,A,C,N,X,J,K=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=We.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&J!==void 0&&(re=re[J],Array.isArray(re)&&(re=re[0])),re)if(v>=0&&v<=E.width-C&&A>=0&&A<=E.height-N){Ae.bindFramebuffer(W.FRAMEBUFFER,re);let le=E.textures[K],Pe=le.format,ze=le.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+K);let Se=ja(le);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,we),W.bufferData(W.PIXEL_PACK_BUFFER,X.byteLength,W.STREAM_READ),W.readPixels(v,A,C,N,fe.convert(Pe),fe.convert(ze),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let me=Q!==null?We.get(Q).__webglFramebuffer:null;Ae.bindFramebuffer(W.FRAMEBUFFER,me);let ke=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Ad(W,ke,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,we),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,X),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(we),W.deleteSync(ke),X}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,v=null,A=0){let C=Math.pow(2,-A),N=Math.floor(E.image.width*C),X=Math.floor(E.image.height*C),J=v!==null?v.x:0,K=v!==null?v.y:0;Ye.setTexture2D(E,0),W.copyTexSubImage2D(W.TEXTURE_2D,A,0,0,J,K,N,X),Ae.unbindTexture()},this.copyTextureToTexture=function(E,v,A=null,C=null,N=0,X=0){let J,K,re,le,Pe,ze,Se,we,me,ke=E.isCompressedTexture?E.mipmaps[X]:E.image;if(A!==null)J=A.max.x-A.min.x,K=A.max.y-A.min.y,re=A.isBox3?A.max.z-A.min.z:1,le=A.min.x,Pe=A.min.y,ze=A.isBox3?A.min.z:0;else{let ht=Math.pow(2,-N);J=Math.floor(ke.width*ht),K=Math.floor(ke.height*ht),E.isDataArrayTexture?re=ke.depth:E.isData3DTexture?re=Math.floor(ke.depth*ht):re=1,le=0,Pe=0,ze=0}C!==null?(Se=C.x,we=C.y,me=C.z):(Se=0,we=0,me=0);let at=fe.convert(v.format),Ne=fe.convert(v.type),te;v.isData3DTexture?(Ye.setTexture3D(v,0),te=W.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(Ye.setTexture2DArray(v,0),te=W.TEXTURE_2D_ARRAY):(Ye.setTexture2D(v,0),te=W.TEXTURE_2D),Ae.activeTexture(W.TEXTURE0),Ae.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,v.flipY),Ae.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),Ae.pixelStorei(W.UNPACK_ALIGNMENT,v.unpackAlignment);let gt=Ae.getParameter(W.UNPACK_ROW_LENGTH),Ke=Ae.getParameter(W.UNPACK_IMAGE_HEIGHT),_n=Ae.getParameter(W.UNPACK_SKIP_PIXELS),Zt=Ae.getParameter(W.UNPACK_SKIP_ROWS),Ps=Ae.getParameter(W.UNPACK_SKIP_IMAGES);Ae.pixelStorei(W.UNPACK_ROW_LENGTH,ke.width),Ae.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ke.height),Ae.pixelStorei(W.UNPACK_SKIP_PIXELS,le),Ae.pixelStorei(W.UNPACK_SKIP_ROWS,Pe),Ae.pixelStorei(W.UNPACK_SKIP_IMAGES,ze);let zi=E.isDataArrayTexture||E.isData3DTexture,ls=v.isDataArrayTexture||v.isData3DTexture;if(E.isDepthTexture){let ht=We.get(E),rn=We.get(v),qn=We.get(ht.__renderTarget),wt=We.get(rn.__renderTarget);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,qn.__webglFramebuffer),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let $t=0;$t<re;$t++)zi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.get(E).__webglTexture,N,ze+$t),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.get(v).__webglTexture,X,me+$t)),W.blitFramebuffer(le,Pe,le+J,Pe+K,Se,we,Se+J,we+K,W.DEPTH_BUFFER_BIT,W.NEAREST);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||We.has(E)){let ht=We.get(E),rn=We.get(v);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,I),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,D);for(let qn=0;qn<re;qn++)zi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ht.__webglTexture,N,ze+qn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ht.__webglTexture,N),ls?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rn.__webglTexture,X,me+qn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,rn.__webglTexture,X),N!==0?W.blitFramebuffer(le,Pe,le+J,Pe+K,Se,we,Se+J,we+K,W.COLOR_BUFFER_BIT,W.NEAREST):ls?W.copyTexSubImage3D(te,X,Se,we,me+qn,le,Pe,J,K):W.copyTexSubImage2D(te,X,Se,we,le,Pe,J,K);Ae.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ls?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(te,X,Se,we,me,J,K,re,at,Ne,ke.data):v.isCompressedArrayTexture?W.compressedTexSubImage3D(te,X,Se,we,me,J,K,re,at,ke.data):W.texSubImage3D(te,X,Se,we,me,J,K,re,at,Ne,ke):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,Se,we,J,K,at,Ne,ke.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,Se,we,ke.width,ke.height,at,ke.data):W.texSubImage2D(W.TEXTURE_2D,X,Se,we,J,K,at,Ne,ke);Ae.pixelStorei(W.UNPACK_ROW_LENGTH,gt),Ae.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ke),Ae.pixelStorei(W.UNPACK_SKIP_PIXELS,_n),Ae.pixelStorei(W.UNPACK_SKIP_ROWS,Zt),Ae.pixelStorei(W.UNPACK_SKIP_IMAGES,Ps),X===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0&&W.generateMipmap(te),Ae.unbindTexture()},this.initRenderTarget=function(E){We.get(E).__webglFramebuffer===void 0&&Ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ye.setTextureCube(E,0):E.isData3DTexture?Ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ye.setTexture2DArray(E,0):Ye.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){H=0,F=0,Q=null,Ae.reset(),pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var pr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rv=new gs(-1,1,1,-1,0,1),kh=class extends vt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},av=new kh,is=class{constructor(e){this._mesh=new Fe(av,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mr=class extends On{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fi.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new is(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ua=class extends On{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jl=class extends On{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ec=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mr(pr),this.copyPass.material.blending=Di,this.timer=new ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ua!==void 0&&(a instanceof Ua?n=!0:a instanceof jl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tc=class extends On{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Be}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var gf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class i extends On{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(r,a,{type:un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Wt(r,a,{type:un,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new Wt(r,a,{type:un,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=gf;this.highPassUniforms=Fi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fi.clone(pr.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:pr.vertexShader,fragmentShader:pr.fragmentShader,premultipliedAlpha:!0,blending:Ut,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new et,this._fsQuad=new is(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new en({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};gr.BlurDirectionX=new Ee(1,0);gr.BlurDirectionY=new Ee(0,1);var Fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nc=class extends On{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fi.clone(Fa.uniforms),this.material=new nr({name:Fa.name,uniforms:this.uniforms,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader}),this._fsQuad=new is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===va?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_s?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ma&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xf={jelly:["\u30DF\u30BA\u30AF\u30E9\u30B2","\u5098\u306E\u56DB\u3064\u8449\u3082\u3088\u3046\u306F\u80C3\u3002\u3075\u308F\u308A\u3068\u6C88\u307F\u3001\u3075\u308F\u308A\u3068\u6607\u308B\u3002"],sardine:["\u30DE\u30A4\u30EF\u30B7\u306E\u7FA4\u308C","\u4F55\u5343\u5339\u304C\u3072\u3068\u3064\u306E\u751F\u304D\u7269\u306E\u3088\u3046\u306B\u6E26\u3092\u5DFB\u304F\u3002"],manta:["\u30AA\u30CB\u30A4\u30C8\u30DE\u30AD\u30A8\u30A4","\u3064\u3070\u3055\u306E\u7AEF\u304B\u3089\u7AEF\u307E\u3067\u4E94\u30E1\u30FC\u30C8\u30EB\u3002\u97F3\u3082\u306A\u304F\u98DB\u3076\u3002"],turtle:["\u30A2\u30AA\u30A6\u30DF\u30AC\u30E1","\u6D77\u8349\u304C\u597D\u7269\u3002\u606F\u3064\u304E\u306B\u3001\u3086\u3063\u304F\u308A\u4E0A\u304C\u3063\u3066\u3044\u304F\u3002"],firefly:["\u30DB\u30BF\u30EB\u30A4\u30AB","\u8155\u306E\u5148\u306E\u5149\u3092\u3001\u9752\u304F\u307E\u305F\u305F\u304B\u305B\u308B\u3002"],barreleye:["\u30C7\u30E1\u30CB\u30AE\u30B9","\u982D\u304C\u900F\u660E\u306A\u30C9\u30FC\u30E0\u3002\u7DD1\u306E\u76EE\u3067\u771F\u4E0A\u3092\u306B\u3089\u3080\u3002"],siph:["\u30AF\u30C0\u30AF\u30E9\u30B2","\u305F\u304F\u3055\u3093\u306E\u500B\u4F53\u304C\u3064\u306A\u304C\u3063\u305F\u3001\u5149\u306E\u304F\u3055\u308A\u3002"],frill:["\u30E9\u30D6\u30AB","\u53E4\u3044\u59FF\u306E\u307E\u307E\u306E\u30B5\u30E1\u3002\u3048\u3089\u306E\u3075\u3061\u304C\u30D5\u30EA\u30EB\u306E\u3088\u3046\u3002"],colossal:["\u6DF1\u6DF5\u306E\u4E3B","\u80F4\u3060\u3051\u3067\u4E8C\u5341\u30E1\u30FC\u30C8\u30EB\u3002\u7720\u308A\u306F\u6D45\u3044\u3002"],dumbo:["\u30E1\u30F3\u30C0\u30B3","\u8033\u306E\u3088\u3046\u306A\u3072\u308C\u3092\u3001\u3071\u305F\u3071\u305F\u52D5\u304B\u3057\u3066\u6CF3\u3050\u3002"],seapig:["\u30BB\u30F3\u30B8\u30E5\u30CA\u30DE\u30B3","\u6D77\u5E95\u3092\u6B69\u304F\u30CA\u30DE\u30B3\u3002\u7FA4\u308C\u3067\u3048\u3055\u3092\u63A2\u3059\u3002"],gulper:["\u30D5\u30AF\u30ED\u30A6\u30CA\u30AE","\u53E3\u304C\u4F53\u3088\u308A\u5927\u304D\u3044\u3002\u3057\u3063\u307D\u306E\u5148\u304C\u5149\u308B\u3002"],angler:["\u30C1\u30E7\u30A6\u30C1\u30F3\u30A2\u30F3\u30B3\u30A6","\u982D\u306E\u63D0\u706F\u3067\u3001\u3048\u3082\u306E\u3092\u304A\u3073\u304D\u5BC4\u305B\u308B\u3002"],tube:["\u30C1\u30E5\u30FC\u30D6\u30EF\u30FC\u30E0","\u53E3\u3082\u80C3\u3082\u306A\u3044\u3002\u4F53\u306E\u4E2D\u306E\u7D30\u83CC\u304C\u98DF\u3079\u7269\u3092\u3064\u304F\u308B\u3002"],squat:["\u30B4\u30A8\u30E2\u30F3\u30B3\u30B7\u30AA\u30EA\u30A8\u30D3","\u71B1\u6C34\u306E\u305D\u3070\u3067\u3001\u6BDB\u306B\u7D30\u83CC\u3092\u80B2\u3066\u3066\u98DF\u3079\u308B\u3002"],scaly:["\u30B9\u30B1\u30FC\u30EA\u30FC\u30D5\u30C3\u30C8","\u9244\u306E\u3046\u308D\u3053\u3092\u307E\u3068\u3063\u305F\u5DFB\u304D\u8C9D\u3002"],sleeper:["\u30AA\u30F3\u30C7\u30F3\u30B6\u30E1","\u51B7\u305F\u3044\u6DF1\u6D77\u3092\u3001\u3068\u3066\u3082\u3086\u3063\u304F\u308A\u6CF3\u3050\u5927\u304D\u306A\u30B5\u30E1\u3002"],isopod:["\u30C0\u30A4\u30AA\u30A6\u30B0\u30BD\u30AF\u30E0\u30B7","\u6D77\u5E95\u306E\u305D\u3046\u3058\u5C4B\u3002\u4F55\u5E74\u3082\u98DF\u3079\u305A\u306B\u3044\u3089\u308C\u308B\u3002"],snailfish:["\u30B7\u30F3\u30AB\u30A4\u30AF\u30B5\u30A6\u30AA","\u516B\u5343\u30E1\u30FC\u30C8\u30EB\u3088\u308A\u6DF1\u304F\u306B\u3082\u3059\u3080\u3001\u900F\u3051\u305F\u9B5A\u3002"],dragon:["\u304B\u3089\u304F\u308A\u6D77\u9F8D","\u5B9D\u8239\u3092\u5B88\u308B\u3001\u771F\u936E\u3068\u6B6F\u8ECA\u306E\u9F8D\u3002\u3060\u308C\u304C\u4F5C\u3063\u305F\u306E\u304B\u3002"]},_f={jelly:["Moon jelly","The four-leaf pattern is its stomach. It sinks, then rises."],sardine:["Sardine school","Thousands of fish turning like one animal."],manta:["Giant manta","Five metres wingtip to wingtip, flying without a sound."],turtle:["Green sea turtle","Loves seagrass. Rises slowly for a breath."],firefly:["Firefly squid","Blinks blue lights at the tips of its arms."],barreleye:["Barreleye","A clear dome for a head. Green eyes stare straight up."],siph:["Siphonophore","Many animals joined into one chain of light."],frill:["Frilled shark","An old, old kind of shark with frilly gills."],colossal:["The Lord of the Deep","Twenty metres of body alone. A light sleeper."],dumbo:["Dumbo octopus","Swims by flapping fins that look like ears."],seapig:["Sea pig","A sea cucumber that walks the floor in herds."],gulper:["Gulper eel","Its mouth is bigger than its body. The tail tip glows."],angler:["Anglerfish","Dangles a lantern to bring dinner close."],tube:["Giant tube worm","No mouth, no stomach. Bacteria inside make its food."],squat:["Yeti crab","Farms bacteria on its hairy arms by the vents."],scaly:["Scaly-foot snail","A snail wearing armour made of iron."],sleeper:["Sleeper shark","A big shark that swims very slowly in the cold."],isopod:["Giant isopod","Cleaner of the sea floor. Can go years without food."],snailfish:["Hadal snailfish","A see-through fish that lives below 8,000 metres."],dragon:["Clockwork Sea Dragon","Brass and gears, guarding the treasure ship. Who built it?"]},vf={ja:{title:"\u6DF1\u6DF5\u8CC7\u6E90",subtitle:`\u5C0F\u3055\u306A\u6F5C\u6C34\u8247\u3067\u3001\u65E5\u672C\u6D77\u6E9D\u306E\u5E95\u306B\u7720\u308B\u5B9D\u8239\u3078\u3002
\u7F8E\u3057\u3044\u3082\u306E\u3082\u3001\u5DE8\u304D\u306A\u3082\u306E\u3082\u3001\u8D77\u3053\u3055\u306A\u3044\u3088\u3046\u306B\u3002`,playtime:"\u7D0410\u5206 \u30FB \u6C34\u6DF16,100m\u3078\u6F5C\u308B\u3001\u4E00\u4EBA\u79F0\u306E\u6DF1\u6D77\u63A2\u691C\u30A2\u30C8\u30E9\u30AF\u30B7\u30E7\u30F3",controlsPC:"W/S \u524D\u9032\u30FB\u5F8C\u9000 \u30FB A/D \u6A2A \u30FB \u30DE\u30A6\u30B9 \u898B\u56DE\u3059\uFF08\u898B\u305F\u65B9\u3078\u9032\u3080\uFF09 \u30FB E \u8ABF\u3079\u308B \u30FB F \u30E9\u30A4\u30C8 \u30FB H \u30D2\u30F3\u30C8",controlsTouch:"\u5DE6\u4E0B\u30B9\u30C6\u30A3\u30C3\u30AF \u9032\u3080\u30FB\u6B69\u304F \u30FB \u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059 \u30FB \u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D",start:"\u6F5C\u822A\u3059\u308B",lang:"English",hint:"\u30D2\u30F3\u30C8",settings:"\u8A2D\u5B9A",sound:"\u97F3",clickToPlay:"\u30AF\u30EA\u30C3\u30AF\u3067\u518D\u958B",noWebgl:"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F3D\u8868\u793A\uFF08WebGL\uFF09\u304C\u4F7F\u3048\u306A\u3044\u305F\u3081\u3001\u904A\u3079\u307E\u305B\u3093\u3002\u5225\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",sens:"\u8996\u70B9\u306E\u611F\u5EA6",fov:"\u8996\u91CE\u89D2",quality:"\u753B\u8CEA",qHigh:"\u9AD8",qLow:"\u8EFD\u91CF",shake:"\u63FA\u308C",on:"\u30AA\u30F3",off:"\u30AA\u30D5",close:"\u9589\u3058\u308B",relax:"\u306E\u3093\u3073\u308A\u904A\u89A7\uFF08\u8D77\u3053\u3055\u306A\u3044\u30FB\u58CA\u308C\u306A\u3044\uFF09",btn:{use:"\u8ABF\u3079\u308B",light:"\u30E9\u30A4\u30C8",fire:"\u9B5A\u96F7"},hud:{depth:"m",zukan:"\u56F3\u9451",noise:"\u6C17\u914D",hull:"\u8239\u4F53",battery:"\u96FB\u6C60",coins:"\u5C0F\u5224"},captain:"\u8239\u9577\uFF08\u4F1D\u58F0\u7BA1\uFF09",zone:["","\u5149\u306E\u5C64","\u305F\u305D\u304C\u308C\u5C64","\u7720\u308B\u5DE8\u5927\u751F\u7269\u306E\u8C37","\u71B1\u6C34\u5674\u51FA\u5B54","\u5B9D\u8239","\u6D6E\u4E0A"],zones:["\u6C34\u6DF1 12m","\u6C34\u6DF1 1,000m","\u6C34\u6DF1 3,000m","\u6C34\u6DF1 4,500m","\u6C34\u6DF1 6,100m","\u6D6E\u4E0A"],p:{sit:"\u64CD\u7E26\u5E2D\u306B\u5EA7\u308B",stand:"\u5E2D\u3092\u7ACB\u3064",tube:"\u4F1D\u58F0\u7BA1",light:"\u30E9\u30A4\u30C8\uFF08\u4ECA\uFF1A{s}\uFF09",lightOn:"\u3064\u3051\u3066\u3044\u308B",lightOff:"\u6D88\u3057\u3066\u3044\u308B",pick:"\u8272\u30AC\u30E9\u30B9\u3092\u53D6\u308B\uFF08{c}\uFF09",slotIn:"{c}\u306E\u30AC\u30E9\u30B9\u3092\u306F\u3081\u308B",slotOut:"{c}\u306E\u30AC\u30E9\u30B9\u3092\u5916\u3059",slotEmpty:"\u8272\u30AC\u30E9\u30B9\u306E\u53F0\uFF08\u7A7A\uFF09",blink:"\u70B9\u6EC5\u3092\u5207\u308A\u66FF\u3048\u308B\uFF08\u4ECA\uFF1A{s}\uFF09",book:"\u56F3\u9451\u3092\u8AAD\u3080",log:"\u822A\u6D77\u65E5\u8A8C\u3092\u8AAD\u3080",valve:"{n}\u306E\u53D6\u6C34\u30D0\u30EB\u30D6\uFF08{s}\uFF09",open:"\u958B",shut:"\u9589",restart:"\u518D\u59CB\u52D5\u30EC\u30D0\u30FC",rack:"\u9B5A\u96F7\u3092\u8FBC\u3081\u308B",rackDone:"\u9B5A\u96F7\uFF08\u88C5\u586B\u305A\u307F\uFF09",hatch:"\u9B5A\u96F7\u5BA4\u306E\u6249\uFF08\u9589\u307E\u3063\u3066\u3044\u308B\uFF09",dial:"\u9320\u3092\u56DE\u3059\uFF08{s}\uFF09",chest:"\u5343\u4E21\u7BB1\u3092\u3064\u304B\u3080",look:"\u3058\u3063\u3068\u898B\u308B",chestHome:"\u5343\u4E21\u7BB1"},color:{red:"\u8D64",green:"\u7DD1",blue:"\u9752"},blinkName:["\u70B9\u706F","\u3086\u3063\u304F\u308A","\u306F\u3084\u3044"],valveName:["\u5DE6\u8237","\u53F3\u8237","\u4E0B\u90E8"],sym:["\u9DB4","\u4E80","\u677E","\u6CE2"],place:["\u8233\u5148","\u306A\u304B\u307B\u3069","\u826B"],intro:`\u300C\u805E\u3053\u3048\u308B\u304B\u3001\u307B\u304A\u305A\u304D\u53F7\u3002\u6BCD\u8239\u306E\u8239\u9577\u3060\u3002\u300D
\u300C\u5B9D\u8239\u306F\u3053\u306E\u4E0B\u3001\u516D\u5343\u767E\u30E1\u30FC\u30C8\u30EB\u3002\u307E\u305A\u306F\u64CD\u7E26\u5E2D\u3078\u3002\u300D`,howWalkPC:`W/S/A/D \u3067\u6B69\u304F\u3002\u30DE\u30A6\u30B9\u3067\u898B\u56DE\u3059\u3002
\u524D\u306E\u90E8\u5C4B\u306E\u64CD\u7E26\u5E2D\u3092\u898B\u3066\u3001E \u3067\u5EA7\u308B\u3002`,howWalkTouch:`\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u6B69\u304F\u3002\u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059\u3002
\u524D\u306E\u90E8\u5C4B\u306E\u64CD\u7E26\u5E2D\u306B\u767D\u3044\u8F2A\u304C\u51FA\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D\u3002`,seatedPC:`\u300C\u3088\u3057\u3002W \u3067\u524D\u3078\u3002\u898B\u3066\u3044\u308B\u65B9\u3078\u8247\u306F\u66F2\u304C\u308B\u3002\u300D
\u751F\u304D\u7269\u3092\u3058\u3063\u3068\u898B\u3064\u3081\u308B\u3068\u3001\u56F3\u9451\u306B\u8A18\u9332\u3067\u304D\u308B\u3002`,seatedTouch:`\u300C\u3088\u3057\u3002\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u4E0A\u3067\u524D\u3078\u3002\u898B\u3066\u3044\u308B\u65B9\u3078\u8247\u306F\u66F2\u304C\u308B\u3002\u300D
\u751F\u304D\u7269\u3092\u3058\u3063\u3068\u898B\u3064\u3081\u308B\u3068\u3001\u56F3\u9451\u306B\u8A18\u9332\u3067\u304D\u308B\u3002`,z1goal:"\u300C\u5C0F\u5224\u304C\u70B9\u3005\u3068\u843D\u3061\u3068\u308B\u3002\u305F\u3069\u3063\u3066\u884C\u3051\u3070\u3001\u6D77\u6E9D\u306E\u3075\u3061\u306B\u51FA\u308B\u3002\u300D",descent:["","\u300C\u6D77\u6E9D\u306E\u3075\u3061\u3060\u3002\u3053\u3053\u304B\u3089\u4E00\u6C17\u306B\u6C88\u3080\u305E\u3002\u300D","\u300C\u629C\u3051\u305F\u306A\u3002\u6B21\u306F\u4E09\u5343\u30E1\u30FC\u30C8\u30EB\u3002\u300D","\u300C\u2026\u2026\u629C\u3051\u305F\u304B\u3002\u751F\u304D\u305F\u5FC3\u5730\u304C\u305B\u3093\u306A\u3002\u6B21\u306F\u71B1\u6C34\u306E\u8C37\u3060\u3002\u300D","\u300C\u6A5F\u95A2\u3001\u597D\u8ABF\u3002\u6700\u5F8C\u306E\u6F5C\u822A\u3060\u3002\u300D"],z2:"\u300C\u6C34\u6DF1\u5343\u30E1\u30FC\u30C8\u30EB\u3001\u305F\u305D\u304C\u308C\u5C64\u3002\u2026\u2026\u524D\u3092\u3075\u3055\u3044\u3067\u3044\u308B\u306E\u306F\u3001\u30AF\u30C0\u30AF\u30E9\u30B2\u306E\u7FA4\u308C\u3060\u3002\u300D",z2b:"\u300C\u5149\u306E\u5408\u56F3\u3092\u3088\u304F\u898B\u308D\u3002\u3042\u306E\u9023\u4E2D\u306F\u3001\u4EF2\u9593\u306E\u5408\u56F3\u306B\u3057\u304B\u9053\u3092\u3042\u3051\u3093\u3002\u300D",z2filter:"\u300C\u6A19\u672C\u5BA4\u306E\u68DA\u306B\u3001\u8272\u30AC\u30E9\u30B9\u304C\u3042\u308B\u3002\u5149\u306E\u8272\u3092\u5909\u3048\u3089\u308C\u308B\u305E\u3002\u300D",z2blink:"\u300C\u8272\u306F\u5408\u3063\u3068\u308B\u3002\u70B9\u6EC5\u306E\u901F\u3055\u3082\u3001\u5408\u308F\u305B\u308B\u3093\u3060\u3002\u300D",z2color:"\u300C\u901F\u3055\u306F\u5408\u3063\u3068\u308B\u3002\u2026\u2026\u8272\u304C\u9055\u3046\u306A\u3002\u300D",z2wrong:"\u3075\u3063\u3001\u3068\u5149\u306E\u5E55\u304C\u6697\u304F\u306A\u3063\u305F\u3002\u2026\u2026\u5408\u56F3\u304C\u9055\u3046\u3089\u3057\u3044\u3002",z2open:"\u5149\u306E\u5E55\u304C\u3001\u3086\u3063\u304F\u308A\u5DE6\u53F3\u306B\u5206\u304B\u308C\u3066\u3044\u304F\u3002",shadow:"\u2026\u2026\u4ECA\u3001\u7A93\u306E\u5916\u3092\u4F55\u304B\u304C\u6A2A\u5207\u3063\u305F\u3002",z3:"\u300C\u4E09\u5343\u30E1\u30FC\u30C8\u30EB\u3002\u2026\u2026\u9759\u304B\u306B\u3002\u3053\u306E\u8C37\u306B\u306F\u3001\u4E3B\uFF08\u306C\u3057\uFF09\u304C\u7720\u3063\u3068\u308B\u3002\u300D",z3b:"\u300C\u901F\u304F\u52D5\u304F\u304B\u3001\u767D\u3044\u5149\u3092\u5F53\u3066\u308B\u3068\u3001\u6C17\u914D\u3067\u76EE\u3092\u899A\u307E\u3059\u3002\u6C17\u914D\u306E\u76EE\u76DB\u308A\u306B\u6C17\u3092\u3064\u3051\u308D\u3002\u300D",z3red:"\u300C\u56F3\u9451\u3092\u8AAD\u3093\u3060\u304B\uFF1F\u3000\u6DF1\u6D77\u306E\u751F\u304D\u7269\u306E\u591A\u304F\u306F\u3001\u8D64\u3044\u5149\u304C\u898B\u3048\u3093\u3002\u300D",z3arm:"\u982D\u306E\u4E0A\u3092\u3001\u5DE8\u5927\u306A\u8155\u304C\u307E\u305F\u3044\u3067\u3044\u308B\u3002",z3eye:"\u300C\u76EE\u304C\u5408\u3063\u305F\u3002\u2026\u2026\u52D5\u304F\u306A\u3002\u300D",z3eyeShut:"\u2026\u2026\u307E\u3076\u305F\u304C\u3001\u3086\u3063\u304F\u308A\u9589\u3058\u305F\u3002",z3wake:"\u8C37\u3058\u3085\u3046\u306E\u76AE\u819A\u304C\u3001\u4E00\u6589\u306B\u5149\u3063\u305F\uFF01\u3000\u62BC\u3057\u6D41\u3055\u308C\u308B\u2026\u2026",z3back:"\u300C\u2026\u2026\u7720\u308A\u306B\u623B\u3063\u305F\u304B\u3002\u3086\u3063\u304F\u308A\u3001\u3086\u3063\u304F\u308A\u3060\u3002\u300D",z3touch:"\u306C\u308B\u308A\u3002\u8155\u306B\u89E6\u308C\u3066\u3057\u307E\u3063\u305F\uFF01",z4:"\u300C\u56DB\u5343\u4E94\u767E\u30E1\u30FC\u30C8\u30EB\u3001\u71B1\u6C34\u306E\u8C37\u3002\u7159\u7A81\u306E\u6C34\u306F\u56DB\u767E\u5EA6\u3002\u8FD1\u3065\u304F\u306A\u3088\u3002\u300D",z4alarm:"\u30D3\u30FC\u30C3\uFF01\u3000\u6A5F\u95A2\u304C\u71B1\u3092\u3082\u3061\u3059\u304E\u305F\u3002\u8247\u304C\u6B62\u307E\u3063\u305F\u3002",z4b:"\u300C\u71B1\u3044\u6C34\u3092\u5438\u3044\u3053\u3093\u3069\u308B\u3002\u6A5F\u95A2\u5BA4\u3067\u53D6\u6C34\u30D0\u30EB\u30D6\u3092\u5207\u308A\u66FF\u3048\u3066\u3001\u518D\u59CB\u52D5\u30EC\u30D0\u30FC\u3092\u5F15\u3051\u3002\u300D",z4c:"\u300C\u30D0\u30EB\u30D6\u306E\u6A2A\u306E\u6E29\u5EA6\u8A08\u3092\u898B\u308D\u3002\u71B1\u3044\u6C34\u3092\u5438\u3046\u53E3\u306F\u9589\u3081\u3066\u3001\u51B7\u305F\u3044\u53E3\u3060\u3051\u958B\u3051\u308B\u3093\u3060\u3002\u300D",z4wrong:"\u30D7\u30B7\u30E5\u30FC\u30C3\uFF01\u3000\u84B8\u6C17\u304C\u5674\u3044\u305F\u3002\u307E\u3060\u71B1\u3044\u6C34\u3092\u5438\u3063\u3066\u3044\u308B\u3002",z4fixed:"\u30B4\u30A6\u30F3\u2026\u2026\u6A5F\u95A2\u304C\u304B\u304B\u3063\u305F\u3002\u300C\u3088\u3057\u3001\u5E2D\u306B\u623B\u308C\u3002\u300D",z4hot:"\u71B1\u3044\uFF01",z5:"\u300C\u516D\u5343\u767E\u30E1\u30FC\u30C8\u30EB\u3002\u2026\u2026\u3042\u3063\u305F\u305E\u3002\u5343\u77F3\u8239\u3060\u3002\u300D",z5b:"\u300C\u5009\u306B\u306F\u9320\u304C\u304B\u304B\u3063\u3068\u308B\u306F\u305A\u3060\u3002\u6A19\u672C\u5BA4\u306E\u822A\u6D77\u65E5\u8A8C\u3092\u8AAD\u3093\u3067\u307F\u308D\u3002\u300D",log:`\u822A\u6D77\u65E5\u8A8C\u306E\u5207\u308C\u7AEF\uFF1A
\u300C\u5009\u306E\u9320\u306F\u4E09\u3064\u3002\u8233\u5148\u304B\u3089\u826B\u3078\u3001\u8239\u8179\u306E\u91D1\u306E\u5F6B\u308A\u7269\u3068\u540C\u3058\u9806\u306B\u5408\u308F\u305B\u308B\u3053\u3068\u3002\u300D`,logHint:"\u8239\u8179\u306E\u91D1\u306E\u5F6B\u308A\u7269\u306F\u3001\u30E9\u30A4\u30C8\u3092\u5F53\u3066\u308B\u3068\u5149\u308B\u3002\u4E09\u3064\u63A2\u3057\u3066\u3001\u3058\u3063\u3068\u898B\u3088\u3046\u3002",carve:"\u91D1\u306E\u5F6B\u308A\u7269\uFF1A{p}\u306F\u300C{s}\u300D",carveAll:"\u5F6B\u308A\u7269\u306F\u4E09\u3064\u3068\u3082\u898B\u3064\u3051\u305F\u3002{list}",dialSet:"\u9320\u306E{n}\u3064\u3081\uFF1A{s}",z5open:"\u30AB\u30C1\u30EA\u3002\u2026\u2026\u5009\u306E\u6238\u304C\u3001\u958B\u3044\u305F\u3002",z5wrongAll:"\u9320\u306F\u56DE\u308B\u304C\u3001\u958B\u304B\u306A\u3044\u3002\u2026\u2026\u9806\u756A\u304C\u9055\u3046\u306E\u304B\u3002",z5chest:"\u5343\u4E21\u7BB1\u3060\uFF01\u3000\u8247\u306E\u30A2\u30FC\u30E0\u3067\u3064\u304B\u3093\u3067\u3001\u5F15\u304D\u4E0A\u3052\u305F\u3002",z5quake:"\u30B4\u30B4\u30B4\u2026\u2026\uFF01\u3000\u30DE\u30B9\u30C8\u306B\u5DFB\u304D\u3064\u3044\u3066\u3044\u305F\u3082\u306E\u306E\u3001\u76EE\u304C\u706F\u3063\u305F\u3002",z5c:"\u300C\u304B\u3089\u304F\u308A\u6D77\u9F8D\u3060\uFF01\u3000\u9B5A\u96F7\u5BA4\u306E\u6249\u3092\u958B\u3051\u305F\u3002\u9B5A\u96F7\u3092\u8FBC\u3081\u3066\u3001\u5E2D\u306B\u623B\u308C\uFF01\u300D",loaded:"\u9B5A\u96F7\u3092\u8FBC\u3081\u305F\u3002\u2026\u2026\u4E00\u756A\u5965\u306E\u4E00\u672C\u306F\u3001\u9583\u5149\u9B5A\u96F7\u3060\u3002",loadFirst:"\u300C\u9B5A\u96F7\u304C\u307E\u3060\u3060\uFF01\u3000\u8247\u306E\u5F8C\u308D\u306E\u9B5A\u96F7\u5BA4\u3078\uFF01\u300D",z6PC:"\u300C\u6D6E\u4E0A\u3059\u308B\u305E\uFF01\u3000\u30AF\u30EA\u30C3\u30AF\u3067\u9B5A\u96F7\u3002\u5CA9\u3068\u6A5F\u96F7\u3092\u6483\u3061\u843D\u3068\u305B\u3002\u9F8D\u306E\u5149\u308B\u6B6F\u8ECA\u3092\u72D9\u3048\uFF01\u300D",z6Touch:"\u300C\u6D6E\u4E0A\u3059\u308B\u305E\uFF01\u300C\u9B5A\u96F7\u300D\u30DC\u30BF\u30F3\u3067\u6483\u3066\u3002\u5CA9\u3068\u6A5F\u96F7\u3092\u6483\u3061\u843D\u3068\u305B\u3002\u9F8D\u306E\u5149\u308B\u6B6F\u8ECA\u3092\u72D9\u3048\uFF01\u300D",z6joint:"\u6B6F\u8ECA\u3092\u3072\u3068\u3064\u6B62\u3081\u305F\uFF01\uFF08{n}/5\uFF09",z6crack:"\u6B6F\u8ECA\u306B\u3072\u3073\u304C\u5165\u3063\u305F\uFF01\u3000\u3082\u3046\u4E00\u767A\uFF01",z6armor:"\u88C5\u7532\u306B\u5F3E\u304B\u308C\u305F\u3002\u5149\u3063\u3066\u958B\u3044\u305F\u6B6F\u8ECA\u3092\u72D9\u3048\uFF01",z6rock:"\u5CA9\u304C\u843D\u3061\u3066\u304F\u308B\uFF01",z6charge:"\u300C\u53E3\u3092\u958B\u3051\u3066\u6765\u308B\u305E\uFF01\u3000\u9583\u5149\u9B5A\u96F7\u3092\u3001\u53E3\u306E\u4E2D\u3078\uFF01\u300D",z6miss:"\u300C\u5916\u308C\u305F\uFF01\u3000\u3082\u3046\u4E00\u5EA6\u6765\u308B\u305E\uFF01\u300D",z6win:"\u767D\u3044\u5149\u304C\u7206\u305C\u305F\u3002\u9F8D\u306F\u304D\u3057\u307F\u306A\u304C\u3089\u3001\u6DF1\u307F\u3078\u3086\u3063\u304F\u308A\u6C88\u3093\u3067\u3044\u3063\u305F\u3002",z6hull:"\u8239\u4F53\u304C\u304D\u3057\u3080\uFF01",z6sunk:"\u8239\u4F53\u304C\u3082\u305F\u306A\u3044\uFF01\u3000\u2026\u2026\u3082\u3046\u4E00\u5EA6\u3001\u6D6E\u4E0A\u3060\u3002",z6up:"\u300C\u3042\u3068\u306F\u6607\u308B\u3060\u3051\u3060\u3002\u2026\u2026\u5149\u304C\u898B\u3048\u3066\u304D\u305F\u305E\u3002\u300D",z6dragon:"\u300C\u6765\u305F\u305E\u2026\u2026\u304B\u3089\u304F\u308A\u6D77\u9F8D\u3060\uFF01\u300D",z6bite:"\u53E3\u3092\u958B\u3051\u3066\u7A81\u3063\u3053\u3093\u3067\u304F\u308B\uFF01\u3000\u6A2A\u3078\u3088\u3051\u308D\uFF01",surface:"\u3056\u3076\u3093\u3002\u2026\u2026\u671D\u3060\u3002",book:`\u56F3\u9451 {n}/{t}
\u6DF1\u6D77\u306E\u77E5\u6075\uFF1A\u8D64\u3044\u5149\u306F\u3001\u6DF1\u6D77\u306E\u751F\u304D\u7269\u306E\u591A\u304F\u306B\u306F\u898B\u3048\u306A\u3044\u3002\u30AF\u30C0\u30AF\u30E9\u30B2\u306F\u4EF2\u9593\u3068\u540C\u3058\u8272\u30FB\u540C\u3058\u901F\u3055\u306E\u5149\u306B\u3060\u3051\u9053\u3092\u3042\u3051\u308B\u3002`,zukanGot:"\u56F3\u9451\u306B\u8A18\u9332\uFF1A{name}",coin:"\u5C0F\u5224",hint:{walk:"\u524D\u306E\u90E8\u5C4B\uFF08\u8247\u306E\u5148\u982D\uFF09\u306E\u64CD\u7E26\u5E2D\u3092\u898B\u3066\u3001\u5EA7\u308D\u3046\u3002",z1:"\u5C0F\u5224\u3092\u305F\u3069\u3063\u3066\u9032\u3082\u3046\u3002\u751F\u304D\u7269\u3092\u3058\u3063\u3068\u898B\u308B\u3068\u56F3\u9451\u306B\u6B8B\u308B\u3002",z2:"\u30AF\u30C0\u30AF\u30E9\u30B2\u306E\u5149\u308A\u65B9\u3092\u898B\u3088\u3046\u3002\u6A19\u672C\u5BA4\u306E\u8272\u30AC\u30E9\u30B9\u3092\u64CD\u7E26\u5E2D\u306E\u53F0\u306B\u306F\u3081\u3001\u70B9\u6EC5\u306E\u901F\u3055\u3092\u5408\u308F\u305B\u3066\u3001\u30E9\u30A4\u30C8\u3092\u5E55\u306B\u5411\u3051\u308B\u3002",z3:"\u3086\u3063\u304F\u308A\u9032\u3080\u3002\u767D\u3044\u30E9\u30A4\u30C8\u306F\u5F53\u3066\u306A\u3044\uFF08F\u3067\u6D88\u3059\u304B\u3001\u8D64\u3044\u30AC\u30E9\u30B9\u306B\u66FF\u3048\u308B\uFF09\u3002\u8155\u306B\u306F\u89E6\u308C\u306A\u3044\u3002\u76EE\u304C\u958B\u3044\u305F\u3089\u6B62\u307E\u308B\u3002",z4:"\u6A5F\u95A2\u5BA4\uFF08\u8247\u306E\u5F8C\u308D\u304B\u30892\u756A\u76EE\u306E\u90E8\u5C4B\uFF09\u3067\u3001\u6E29\u5EA6\u8A08\u304C\u8D64\u3044\u30D0\u30EB\u30D6\u3092\u9589\u3081\u3001\u9752\u3044\u30D0\u30EB\u30D6\u3092\u958B\u3051\u3001\u518D\u59CB\u52D5\u30EC\u30D0\u30FC\u3002",z4seat:"\u76F4\u3063\u305F\u3002\u64CD\u7E26\u5E2D\u306B\u623B\u3063\u3066\u9032\u3082\u3046\u3002",z4pre:"\u7159\u7A81\u306E\u9ED2\u3044\u7159\u306B\u306F\u8FD1\u3065\u304B\u305A\u3001\u5C0F\u5224\u3092\u305F\u3069\u3063\u3066\u8C37\u3092\u9032\u3082\u3046\u3002",z5:"\u6A19\u672C\u5BA4\u306E\u822A\u6D77\u65E5\u8A8C\u3092\u8AAD\u3080\u3002\u8239\u8179\u306E\u91D1\u306E\u5F6B\u308A\u72693\u3064\u3092\u30E9\u30A4\u30C8\u3067\u7167\u3089\u3057\u3066\u898B\u3066\u3001\u9320\u306E3\u3064\u306E\u30C0\u30A4\u30E4\u30EB\u3092\u8233\u5148\u304B\u3089\u9806\u306B\u5408\u308F\u305B\u308B\u3002",z5chest:"\u958B\u3044\u305F\u5009\u306E\u4E2D\u306E\u5343\u4E21\u7BB1\u3092\u898B\u3066\u3001\u3064\u304B\u3082\u3046\u3002",z5load:"\u4E00\u756A\u5F8C\u308D\u306E\u9B5A\u96F7\u5BA4\u3067\u9B5A\u96F7\u3092\u8FBC\u3081\u3066\u3001\u64CD\u7E26\u5E2D\u306B\u623B\u308D\u3046\u3002",z6:"\u5CA9\u30FB\u6A5F\u96F7\u30FB\u9F8D\u306E\u5149\u308B\u6B6F\u8ECA\u3092\u6483\u3068\u3046\u3002\u6700\u5F8C\u306F\u9F8D\u306E\u53E3\u306B\u9583\u5149\u9B5A\u96F7\u3002"},ending:{title:"\u5E30\u6E2F",lines:["\u5343\u4E21\u7BB1\u306E\u4E2D\u306B\u306F\u3001\u5C0F\u5224\u3068\u3001\u3072\u3068\u7C92\u306E\u5927\u304D\u306A\u771F\u73E0\u3002","\u6DF1\u6D77\u306B\u306F\u3001\u307E\u3060\u898B\u306C\u3082\u306E\u304C\u3044\u304F\u3089\u3067\u3082\u3044\u308B\u3002","\u2026\u2026\u307E\u305F\u3001\u6F5C\u308D\u3046\u3002"],time:"\u6642\u9593",zukan:"\u56F3\u9451",wakes:"\u8D77\u3053\u3057\u305F\u56DE\u6570",acc:"\u547D\u4E2D\u7387",coins:"\u5C0F\u5224",noWake:"\u4E00\u5EA6\u3082\u8D77\u3053\u3055\u306A\u304B\u3063\u305F",all:"\u56F3\u9451\u30B3\u30F3\u30D7\u30EA\u30FC\u30C8",sharp:"\u540D\u5C04\u624B",rich:"\u5C0F\u5224\u3042\u3064\u3081",album:"\u6DF1\u6D77\u30A2\u30EB\u30D0\u30E0",support:"\u904A\u3093\u3067\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u6C17\u306B\u5165\u3063\u305F\u3089\u3001\u6295\u3052\u92AD\u3067\u5FDC\u63F4\u3057\u3066\u3082\u3089\u3048\u308B\u3068\u6B21\u306E\u4F5C\u54C1\u306E\u529B\u306B\u306A\u308A\u307E\u3059\u3002",prev:"NIGHT DIORAMA \u30B7\u30EA\u30FC\u30BA\u306E\u4ED6\u306E\u4F5C\u54C1\u3082\u3001\u305C\u3072\u3002",again:"\u3082\u3046\u4E00\u5EA6\u6F5C\u308B"},zukan:Object.fromEntries(Object.entries(xf).map(([i,e])=>[i,e[0]])),znote:Object.fromEntries(Object.entries(xf).map(([i,e])=>[i,e[1]]))},en:{title:"Abyssal Riches",subtitle:`A tiny submarine, a treasure ship asleep at the bottom of the Japan Trench.
Beautiful things, enormous things. Try not to wake them.`,playtime:"About 10 minutes \xB7 A first-person deep-sea ride down to 6,100 m",controlsPC:"W/S forward/back \xB7 A/D sideways \xB7 Mouse look (you steer where you look) \xB7 E use \xB7 F light \xB7 H hint",controlsTouch:'Stick bottom-left to move or walk \xB7 Drag the screen to look \xB7 Tap "Use" when the dot becomes a ring',start:"Dive",lang:"\u65E5\u672C\u8A9E",hint:"Hint",settings:"Settings",sound:"Sound",clickToPlay:"Click to resume",noWebgl:"This browser cannot show 3D (WebGL), so the game cannot run. Please try another browser.",sens:"Look sensitivity",fov:"Field of view",quality:"Quality",qHigh:"High",qLow:"Light",shake:"Shake",on:"On",off:"Off",close:"Close",relax:"Sightseeing mode (nothing wakes, no damage)",btn:{use:"Use",light:"Light",fire:"Fire"},hud:{depth:"m",zukan:"Log",noise:"Noise",hull:"Hull",battery:"Batt",coins:"Koban"},captain:"Captain (speaking tube)",zone:["","The Sunlit Layer","The Twilight Layer","Valley of the Sleeping Giant","Hydrothermal Vents","The Treasure Ship","Ascent"],zones:["Depth 12 m","Depth 1,000 m","Depth 3,000 m","Depth 4,500 m","Depth 6,100 m","Ascent"],p:{sit:"Sit at the helm",stand:"Stand up",tube:"Speaking tube",light:"Light ({s})",lightOn:"on",lightOff:"off",pick:"Take the glass ({c})",slotIn:"Fit the {c} glass",slotOut:"Remove the {c} glass",slotEmpty:"Glass holder (empty)",blink:"Change the blink ({s})",book:"Read the field guide",log:"Read the captain's log",valve:"{n} intake valve ({s})",open:"open",shut:"shut",restart:"Restart lever",rack:"Load the torpedoes",rackDone:"Torpedoes (loaded)",hatch:"Torpedo room door (shut)",dial:"Turn the lock ({s})",chest:"Grab the treasure chest",look:"Keep looking",chestHome:"Treasure chest"},color:{red:"red",green:"green",blue:"blue"},blinkName:["steady","slow","fast"],valveName:["Port","Starboard","Bottom"],sym:["Crane","Turtle","Pine","Wave"],place:["bow","middle","stern"],intro:`"Can you hear me, Hozuki? Captain here, on the mother ship."
"The treasure ship lies 6,100 metres below. Get to the helm first."`,howWalkPC:`W/S/A/D to walk. Mouse to look.
Look at the helm seat in the front room and press E to sit.`,howWalkTouch:`Walk with the stick bottom-left. Drag the screen to look.
When the helm seat in the front room shows a ring, tap "Use".`,seatedPC:`"Good. W to go. The sub turns toward where you look."
Keep looking at a creature to add it to your field guide.`,seatedTouch:`"Good. Push the stick up to go. The sub turns toward where you look."
Keep looking at a creature to add it to your field guide.`,z1goal:`"There's a trail of gold koban. Follow it to the edge of the trench."`,descent:["",'"The edge of the trench. Now we sink, fast."','"Through! Next stop, 3,000 metres."','"...We made it. My heart. Next, the vent valley."',`"Engine's good. Last dive."`],z2:'"1,000 metres, the twilight layer. ...That wall of light ahead is a siphonophore swarm."',z2b:'"Watch their signal. They only make way for a signal like their own."',z2filter:'"There are coloured glasses on the shelf in the specimen room. They change your light."',z2blink:'"Right colour. Now match the speed of the blinking too."',z2color:'"Right speed... wrong colour."',z2wrong:"The wall of light dims for a moment. ...Wrong signal, it seems.",z2open:"Slowly, the curtain of light parts to the left and right.",shadow:"...Something just passed the window.",z3:'"3,000 metres. ...Quiet now. Something sleeps in this valley."',z3b:'"Move fast or shine white light on it and it will stir. Watch the noise gauge."',z3red:`"Read the field guide? Most deep-sea animals can't see red light."`,z3arm:"A giant arm arches over your head.",z3eye:`"It's looking at us. ...Don't move."`,z3eyeShut:"...The eyelid slowly closes.",z3wake:"The whole valley flashes with light! You are swept back...",z3back:'"...Back to sleep. Slowly now. Slowly."',z3touch:"Slick. You brushed an arm!",z4:'"4,500 metres, the vent valley. The chimney water is 400 degrees. Keep away."',z4alarm:"BEEEP! The engine has overheated. The sub has stopped.",z4b:`"It's drinking hot water. Go to the engine room, switch the intake valves, then pull the restart lever."`,z4c:'"Check the thermometer by each valve. Shut the ones drinking hot water. Open only the cold one."',z4wrong:"PSSSHT! Steam bursts out. It's still drinking hot water.",z4fixed:'Vrrrm... the engine catches. "Good. Back to the helm."',z4hot:"Hot!",z5:'"6,100 metres. ...There she is. A sengoku-bune."',z5b:'"The hold will be locked. Read the old log in the specimen room."',log:`A torn page from the log:
"The hold has three locks. Set them bow to stern, in the order of the gold carvings on the hull."`,logHint:"The gold carvings on the hull shine when your light hits them. Find all three and keep looking.",carve:'Gold carving: the {p} shows "{s}"',carveAll:"All three carvings found. {list}",dialSet:"Lock {n}: {s}",z5open:"Click. ...The hold door swings open.",z5wrongAll:"The locks turn, but nothing opens. ...Wrong order?",z5chest:"A treasure chest! The arm grabs it and pulls it aboard.",z5quake:"RUMBLE... Eyes light up on the thing coiled around the mast.",z5c:`"The Clockwork Sea Dragon! I've opened the torpedo room. Load up and get back to the helm!"`,loaded:"Torpedoes loaded. ...The last one in the rack is a flash torpedo.",loadFirst:'"No torpedoes yet! The torpedo room, at the back!"',z6PC:`"We're going up! Click to fire. Shoot the rocks and mines. Aim for the dragon's glowing gears!"`,z6Touch:`"We're going up! Tap Fire. Shoot the rocks and mines. Aim for the dragon's glowing gears!"`,z6joint:"A gear stops! ({n}/5)",z6crack:"The gear cracks! One more!",z6armor:"It glanced off the armour. Aim for the gear that glows open!",z6rock:"Rocks falling!",z6charge:`"Mouth open, it's coming! The flash torpedo, right down its throat!"`,z6miss:`"Missed! It's coming round again!"`,z6win:"A white flash. Creaking, the dragon sinks slowly into the deep.",z6hull:"The hull groans!",z6sunk:"The hull can't take it! ...Up again, from the start of the climb.",z6up:'"Nothing left but to rise. ...I can see light."',z6dragon:'"Here it comes... the Clockwork Sea Dragon!"',z6bite:"It lunges, jaws open! Dodge sideways!",surface:"Splash. ...It's morning.",book:`Field guide {n}/{t}
Deep-sea wisdom: most deep animals cannot see red light. Siphonophores only make way for light of their own colour and rhythm.`,zukanGot:"Logged: {name}",coin:"Koban",hint:{walk:"Look at the helm seat in the front room (the nose of the sub) and sit.",z1:"Follow the koban. Keep looking at creatures to log them.",z2:"Watch how the siphonophores blink. Fit a coloured glass from the specimen room into the holder at the helm, match the blink speed, then point your light at them.",z3:"Go slowly. Keep white light off it (F turns the light off, or fit the red glass). Don't touch the arms. If the eye opens, stop.",z4:"In the engine room (second room from the back): shut the valves with red thermometers, open the blue one, pull the restart lever.",z4seat:"Fixed. Back to the helm and carry on.",z4pre:"Keep clear of the black smoke from the chimneys and follow the koban down the valley.",z5:"Read the log in the specimen room. Light up the three gold carvings on the hull and keep looking. Set the three lock dials in order from the bow.",z5chest:"Look at the chest in the open hold and grab it.",z5load:"Load the torpedoes in the torpedo room at the very back, then return to the helm.",z6:"Shoot rocks, mines and the dragon's glowing gears. At the end, a flash torpedo into its mouth."},ending:{title:"Home Port",lines:["Inside the chest: gold koban, and one large pearl.","The deep is full of things no one has seen yet.","...Let's dive again."],time:"Time",zukan:"Guide",wakes:"Woke it",acc:"Accuracy",coins:"Koban",noWake:"Never woke it",all:"Full field guide",sharp:"Sharpshooter",rich:"Koban collector",album:"Deep-sea album",support:"Thank you for playing. If you liked it, a small tip helps the next one get made.",prev:"Try the other games in the NIGHT DIORAMA series too.",again:"Dive again"},zukan:Object.fromEntries(Object.entries(_f).map(([i,e])=>[i,e[0]])),znote:Object.fromEntries(Object.entries(_f).map(([i,e])=>[i,e[1]]))}},Cn=(i,e)=>i.replace(/\{(\w+)\}/g,(t,n)=>e[n]!==void 0?e[n]:"");var ic=class{constructor(){this.ctx=null,this.muted=!1,this.music="none",this.mi=0,this.mNext=0,this.alarmOn=!1,this.alarmNext=0,this.pingNext=0,this.creakNext=0,this.bubNext=0}init(){if(this.ctx){this.ctx.resume();return}let e=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext);if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.9,this.master.connect(t.destination);let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(this.master),this.bus=t.createGain(),this.bus.connect(n),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(3.2),this.verbIn=t.createGain(),this.verbIn.gain.value=.28,this.verbIn.connect(this.verb),this.verb.connect(this.bus),this.dry=t.createGain(),this.dry.connect(this.bus),this.dry.connect(this.verbIn),this.musicBus=t.createGain(),this.musicBus.gain.value=0,this.musicBus.connect(this.dry),this.noiseBuf=this.noiseBuffer(2),this.loops(),this.timer=setInterval(()=>this.tick(),40)}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.05)}impulse(e){let t=this.ctx,n=Math.floor(t.sampleRate*e),s=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r);for(let o=0;o<n;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/n,2.5)}return s}noiseBuffer(e){let t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;return n}env(e,t,n,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(s,2e-4),t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+r)}tone(e,t,n,s=.1,r=0,a=null,o=null,l=.008){if(!this.ctx)return;let c=this.ctx.currentTime+r,u=this.ctx.createOscillator(),p=this.ctx.createGain();u.type=t,u.frequency.setValueAtTime(e,c),a&&u.frequency.exponentialRampToValueAtTime(a,c+n),this.env(p,c,l,s,n),u.connect(p).connect(o||this.dry),u.start(c),u.stop(c+n+l+.05)}noise(e,t,n=.1,s=0,r="lowpass",a=1,o=.005,l=null,c=null){if(!this.ctx)return;let u=this.ctx.currentTime+s,p=this.ctx.createBufferSource();p.buffer=this.noiseBuf,p.loop=!0;let d=this.ctx.createBiquadFilter();d.type=r,d.frequency.setValueAtTime(t,u),d.Q.value=a,c&&d.frequency.exponentialRampToValueAtTime(c,u+e);let f=this.ctx.createGain();this.env(f,u,o,n,e),p.connect(d).connect(f).connect(l||this.dry),p.start(u,Math.random()),p.stop(u+e+o+.1)}loops(){let e=this.ctx,t=(s,r,a)=>{let o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;let l=e.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=e.createGain();return c.gain.value=0,o.connect(l).connect(c).connect(this.dry),o.start(),{fl:l,g:c}},n=(s,r)=>{let a=e.createOscillator(),o=e.createGain();return a.type=s,a.frequency.value=r,o.gain.value=0,a.connect(o).connect(this.dry),a.start(),{o:a,g:o}};this.water=t("lowpass",260,.6),this.hum=n("sawtooth",46),this.humF=e.createBiquadFilter(),this.humF.type="lowpass",this.humF.frequency.value=220,this.hum.g.disconnect(),this.hum.g.connect(this.humF).connect(this.dry),this.drone=n("sine",38),this.drone2=n("sine",57.3),this.heat=t("bandpass",1400,.8),this.sea=t("lowpass",600,.4)}update(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=.15;this.o=e;let s=e.zone>=1&&e.zone<=6&&e.mode!=="title",r=Math.min(1,e.speed/7);this.water.g.gain.setTargetAtTime(s?.03+r*.12+(e.mode==="descent"?.12:0):0,t,n),this.water.fl.frequency.setTargetAtTime(200+r*500+(e.mode==="descent"?600:0),t,n),this.hum.g.gain.setTargetAtTime(s&&!e.stalled?.03+r*.05:0,t,n),this.hum.o.frequency.setTargetAtTime(42+r*22,t,n);let a=Math.min(1,e.depth/6e3);this.drone.g.gain.setTargetAtTime(s?.03+a*.06+(e.noise||0)*.05:0,t,.5),this.drone2.g.gain.setTargetAtTime(s?.015+a*.03:0,t,.5),this.drone.o.frequency.setTargetAtTime(40-a*6+Math.sin(t*.13)*1.5,t,.5),this.heat.g.gain.setTargetAtTime(e.zone===4?.01+(e.heat||0)*.12:0,t,.2),this.sea.g.gain.setTargetAtTime(e.zone===7?.12+Math.sin(t*.6)*.05:0,t,.4);let o=e.zone===5&&e.mode!=="descent"?"koto":"none";this.setMusic(o),this.musicBus.gain.setTargetAtTime(this.music==="none"?0:.2,t,.8)}tick(){if(!this.ctx||!this.o)return;let e=this.ctx,t=e.currentTime,n=this.o,s=n.zone>=2&&n.zone<=6;s&&t>this.pingNext&&(this.pingNext=t+7+Math.random()*6,this.ping()),s&&t>this.creakNext&&(this.creakNext=t+9+Math.random()*12,n.depth>2e3&&this.creak(Math.random()*.5+.5)),n.zone>=1&&n.zone<=6&&t>this.bubNext&&(this.bubNext=t+.6+Math.random()*2.5,this.bubble()),this.alarmOn&&t>this.alarmNext&&(this.alarmNext=t+.9,this.tone(880,"square",.35,.05),this.tone(660,"square",.35,.05,.42)),this.tickMusic()}click(){this.tone(1100,"square",.03,.04),this.tone(500,"sine",.05,.04,.02)}clank(){this.tone(240,"square",.08,.06,0,160),this.noise(.12,2400,.06,0,"bandpass",3),this.tone(1800,"sine",.3,.02,.02)}page(){this.noise(.25,3e3,.05,0,"highpass",.7,.03)}seat(){this.noise(.2,300,.06),this.tone(90,"sine",.15,.05)}valve(){for(let e=0;e<5;e++)this.tone(300+e*40,"square",.04,.03,e*.09);this.noise(.5,900,.05,.1,"bandpass",2)}steam(){this.noise(1.6,3e3,.25,0,"highpass",.6,.02,null,1200),this.tone(120,"sawtooth",.4,.06,0,80)}engineStart(){this.tone(40,"sawtooth",1.4,.12,0,70,null,.3),this.noise(1.2,200,.12,0,"lowpass",1,.2),this.clank()}door(){this.tone(70,"sawtooth",1.2,.06,0,50),this.noise(1,300,.06,0,"bandpass",2,.2),this.clank()}descend(){this.noise(5.5,200,.18,0,"lowpass",.6,.8,null,900),this.tone(110,"sine",5.5,.05,0,55,null,1),this.bubble(),this.bubble()}startDive(){this.tone(220,"sine",.6,.06),this.tone(330,"sine",.8,.05,.3);for(let e=0;e<6;e++)this.bubble(e*.2)}whoosh(){this.noise(2.6,160,.14,0,"lowpass",.7,.8,null,420)}chime(){this.tone(1046,"sine",.6,.07),this.tone(1568,"sine",.8,.05,.08),this.tone(2093,"triangle",1,.03,.16)}chimeBig(){[523,659,784,1046,1318].forEach((e,t)=>this.tone(e,"sine",1.6,.05,t*.12))}dim(){this.tone(400,"sine",.6,.05,0,200)}coin(){this.tone(1975,"square",.06,.035),this.tone(2637,"square",.18,.03,.06)}ping(){this.tone(1480,"sine",1.6,.04,0,null,null,.004),this.tone(1480,"sine",1.4,.015,.9)}creak(e=1){this.tone(60+Math.random()*20,"sawtooth",1.2,.04*e,0,45,null,.3),this.noise(.9,180,.04*e,.2,"bandpass",4,.2)}bubble(e=0){this.tone(300+Math.random()*400,"sine",.07,.025,e,900+Math.random()*500)}squelch(){this.noise(.5,400,.15,0,"lowpass",3,.05,null,120),this.tone(80,"sine",.4,.08,0,50)}moan(){this.tone(55,"sawtooth",3.5,.12,0,38,null,.8),this.tone(82,"sawtooth",3,.06,.4,60,null,.8),this.noise(3.5,120,.1,0,"lowpass",2,1)}rumble(){this.noise(2.5,90,.3,0,"lowpass",1,.1)}sizzle(){this.noise(.8,4e3,.12,0,"highpass",.7,.01)}alarm(e){e!==this.alarmOn&&(this.alarmOn=e)}roar(){this.tone(90,"sawtooth",1.8,.14,0,60,null,.2);for(let e=0;e<8;e++)this.tone(300+e*60,"square",.05,.03,e*.07);this.noise(1.6,500,.12,0,"bandpass",2,.1,null,200)}launch(){this.noise(.6,600,.18,0,"bandpass",1,.005,null,2200),this.tone(160,"sine",.3,.1,0,60);for(let e=0;e<4;e++)this.bubble(e*.05)}boom(){this.noise(1.4,260,.35,0,"lowpass",.7,.003,null,60),this.tone(70,"sine",.8,.2,0,35)}gearBreak(){this.boom();for(let e=0;e<6;e++)this.tone(2e3+Math.random()*1500,"square",.05,.04,.1+e*.06,800)}flashBoom(){this.boom(),this.tone(2600,"sine",2.5,.06,0,900),this.noise(3,3e3,.1,.1,"highpass",.5,.01,null,500)}thud(){this.noise(.4,200,.3,0,"lowpass"),this.tone(60,"sine",.5,.2,0,35),this.creak(1.5)}splash(){this.noise(1.4,1800,.3,0,"lowpass",.5,.004,null,300);for(let e=0;e<10;e++)this.bubble(Math.random()*.8)}gulls(){for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=1+e*1.7+t*.16;this.tone(1500+Math.random()*200,"sawtooth",.12,.025,n,900)}}setMusic(e){e!==this.music&&(this.music=e,this.mi=0,this.ctx&&(this.mNext=this.ctx.currentTime+.5))}koto(e,t,n){let s=this.ctx,r=s.createOscillator(),a=s.createOscillator(),o=s.createGain(),l=s.createBiquadFilter();r.type="triangle",a.type="sawtooth",r.frequency.value=e,a.frequency.value=e*2.001,l.type="lowpass",l.frequency.setValueAtTime(3200,t),l.frequency.exponentialRampToValueAtTime(700,t+.6);let c=s.createGain();c.gain.value=.25,o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(n,t+.006),o.gain.exponentialRampToValueAtTime(1e-4,t+2.2),r.connect(l),a.connect(c).connect(l),l.connect(o).connect(this.musicBus),r.start(t),a.start(t),r.stop(t+2.3),a.stop(t+2.3)}tickMusic(){if(!this.ctx||this.music==="none")return;let e=this.ctx,t=r=>440*Math.pow(2,(r-69)/12),n=[[64,2],[65,1],[69,3],[0,1],[71,2],[72,1],[71,1],[69,3],[0,2],[65,2],[64,1],[65,1],[69,2],[64,4],[0,3],[76,2],[77,1],[76,1],[72,2],[71,2],[69,3],[0,1],[65,1],[69,1],[71,2],[64,5],[0,4]],s=.42;for(;this.mNext<e.currentTime+.2;){let[r,a]=n[this.mi%n.length];r&&(this.koto(t(r),this.mNext,.08),a>=3&&this.koto(t(r-12),this.mNext+.02,.04)),this.mNext+=a*s,this.mi++}}};var sc={};function ov(i){if(sc[i])return sc[i];let e;i==="box"?e=new ui(1,1,1):i==="ico"?e=new Nt(1,0):i==="ico1"?e=new Nt(1,1):i==="cyl"?e=new An(1,1,1,10,1):i==="cyl6"?e=new An(1,1,1,6,1):i==="cone"?e=new Zi(1,1,10,1):i==="cone4"?e=new Zi(1,1,4,1):i==="dome"?e=new jt(1,12,6,0,Math.PI*2,0,Math.PI/2):i==="sphere"?e=new jt(1,8,6):i==="tri"&&(e=new vt,e.setAttribute("position",new je([-.5,0,0,.5,0,0,0,1,0],3)));let t=e.index?e.toNonIndexed():e;return sc[i]=t.attributes.position.array,sc[i]}var xr=new rt,yf=new Tt,Hh=new yn,Oa=new G,Mf=new G,ss=new Be,Le=class{constructor(){this.p=[],this.c=[]}addPrim(e,t,n,s=0){let r=ov(e),a=this.p,o=this.c;ss.set(n);for(let l=0;l<r.length;l+=9){let c=ss.r,u=ss.g,p=ss.b;if(s){let d=1+(Math.random()-.5)*s;c*=d,u*=d,p*=d}for(let d=0;d<9;d+=3)Oa.set(r[l+d],r[l+d+1],r[l+d+2]).applyMatrix4(t),a.push(Oa.x,Oa.y,Oa.z),o.push(c,u,p)}return this}shape(e,t,n,s,r,a,o,l,c=0,u=0){return typeof c=="number"?Hh.set(0,c,0):Hh.set(c[0],c[1],c[2],c[3]||"XYZ"),yf.setFromEuler(Hh),xr.compose(Oa.set(t,n,s),yf,Mf.set(r,a,o)),this.addPrim(e,xr.clone(),l,u)}box(e,t,n,s,r,a,o,l=0,c=0){return this.shape("box",e,t,n,s,r,a,o,l,c)}orientedBox(e,t,n,s,r,a,o,l,c=0){return xr.makeBasis(t,n,s),xr.scale(Mf.set(r,a,o)),xr.setPosition(e),this.addPrim("box",xr.clone(),l,c)}beam(e,t,n,s,r=new G(0,1,0),a=null){let o=new G().subVectors(t,e),l=o.length();if(l<1e-4)return this;let c=o.clone().normalize(),u=new G().crossVectors(r,c);u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();let p=new G().crossVectors(c,u).normalize();return this.orientedBox(e.clone().add(t).multiplyScalar(.5),u,p,c,n,a!=null?a:n,l,s)}tri(e,t,n,s){ss.set(s),this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let r=0;r<3;r++)this.c.push(ss.r,ss.g,ss.b);return this}quad(e,t,n,s,r){return this.tri(e,t,n,r),this.tri(e,n,s,r),this}geometry(){let e=new vt;return e.setAttribute("position",new je(this.p,3)),e.setAttribute("color",new je(this.c,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}mesh(e){let t=new Fe(this.geometry(),e);return t.castShadow=!1,t.receiveShadow=!0,t}get empty(){return this.p.length===0}},Ct=(i={})=>new ft({vertexColors:!0,flatShading:!0,roughness:.92,metalness:0,...i});function rc(i,e){let t=i*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function lv(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=rc(t,n),c=rc(t+1,n),u=rc(t,n+1),p=rc(t+1,n+1);return l+(c-l)*a+(u-l)*o+(l-c-u+p)*a*o}function _r(i,e,t=4){let n=0,s=.5,r=1,a=0;for(let o=0;o<t;o++)n+=lv(i*r,e*r)*s,a+=s,s*=.5,r*=2.03;return n/a}function kt(i){let e=i>>>0||1;return()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769|0,e^=e>>>13,(e>>>0)%1e6/1e6)}function Ba(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new ia(s);return n&&(a.wrapS=a.wrapT=Zs),a.colorSpace=an,a.magFilter=cn,a.minFilter=Kn,a}function ei(i,e={}){return new et({color:i,toneMapped:!1,...e})}function Ss(i=10474751,e=.35,t={}){return new ft({color:i,transparent:!0,opacity:e,roughness:.2,metalness:0,depthWrite:!1,flatShading:!0,...t})}var za=(i,e,t)=>i+(e-i)*t,Sf=i=>Math.max(0,Math.min(1,i)),mi=(i,e,t)=>{let n=Sf((t-i)/(e-i));return n*n*(3-2*n)};function bs(i,e,t=0){let n=Math.hypot(e.x,e.z);i.rotation.set(Math.atan2(e.y,n),Math.atan2(-e.x,-e.z),t,"YXZ")}var Ot=G,Ft=1.7,Gn=-1.15,Bn=-5.6,Pn=5.8,Wh=[-3,0,3],Pt={y:-.3,r:.78},bf=new Ot(0,.2,-4.42),vr=.42,gi={y:.22,r:1.12},Gh=[{side:1,z:-4.1,r:.3},{side:-1,z:-4.1,r:.3},{side:-1,z:-1.65,r:.34},{side:-1,z:2,r:.34},{side:1,z:4.35,r:.3}],Vh=.25,Re={paint:4020816,paint2:3428415,cream:13483930,iron:2828840,brass:12095807,brassD:8348456,wood:7030057,woodL:9067832,leather:6957854,red:11022378,white:15262416,rubber:1907997,copper:10902842};function wf(){let i=new Oe,e=new Le,t=Ct({roughness:.8}),n={},s=(R,I,D)=>new Ot(R,I,D),r=30,a=[];for(let R=Bn;R<=Pn+1e-6;R+=.2)a.push(+R.toFixed(3));let o=R=>R.side>0?Math.asin(Vh/Ft):Math.PI-Math.asin(Vh/Ft),l=(R,I,D,H)=>{let F=(R+I)/2,Q=(D+H)/2;for(let V of Gh){let Y=Math.abs(F-o(V));if(Y=Math.min(Y,Math.PI*2-Y),Math.abs(Q-V.z)<V.r*1.15&&Y*Ft<V.r*1.15)return!0}return!1};for(let R=0;R<a.length-1;R++){let I=a[R],D=a[R+1];for(let H=0;H<r;H++){let F=H/r*Math.PI*2,Q=(H+1)/r*Math.PI*2,V=Math.sin(F)*Ft,Y=Math.sin(Q)*Ft;if(Math.max(V,Y)<Gn+.02||l(F,Q,I,D))continue;let $=(Z,ce)=>s(Math.cos(Z)*Ft,Math.sin(Z)*Ft,ce),oe=(V+Y)/2,ge=oe>1.25?Re.paint2:oe>-.05&&oe<.55?Re.paint:oe<-.55?Re.cream:Re.paint;oe<-.55&&(ge=R%6<3?12562572:13220501),e.quad($(F,I),$(F,D),$(Q,D),$(Q,I),ge)}}for(let R=Bn+.5;R<Pn-.2;R+=.8)if(!Wh.some(I=>Math.abs(I-R)<.25))for(let I=0;I<r;I++){let D=I/r*Math.PI*2,H=(I+1)/r*Math.PI*2;if(Math.sin(D)*Ft<Gn+.05||Math.sin(H)*Ft<Gn+.05||Gh.some(Y=>Math.abs(Y.z-R)<Y.r*1.35&&Math.abs(Math.sin(D)*Ft-Vh)<.5&&Math.sign(Math.cos(D))===Y.side))continue;let Q=s(Math.cos(D)*(Ft-.05),Math.sin(D)*(Ft-.05),R),V=s(Math.cos(H)*(Ft-.05),Math.sin(H)*(Ft-.05),R);e.beam(Q,V,.07,Re.iron,new Ot(0,0,1),.1),I%2===0&&e.shape("ico",Q.x*.985,Q.y*.985,R,.025,.025,.025,Re.brassD)}let c=Math.sqrt(Ft*Ft-Gn*Gn);for(let R=Bn+.05;R<Pn;R+=.5)for(let I=-c;I<c-.01;I+=.25){let D=((Math.floor(I*4)+Math.floor(R*2))%3+3)%3;e.box(I+.125,Gn-.02,R+.25,.235,.04,.48,[Re.wood,Re.woodL,6109986][D])}e.box(-c+.04,Gn+.03,.1,.05,.06,Pn-Bn-.4,Re.brassD),e.box(c-.04,Gn+.03,.1,.05,.06,Pn-Bn-.4,Re.brassD);for(let[R,I,D,H]of[[-.55,1.5,.06,Re.copper],[-.35,1.58,.045,Re.brass],[.45,1.53,.07,Re.iron],[.7,1.42,.04,Re.copper]]){e.shape("cyl",R,I,.1,D,Pn-Bn-.3,D,H,[Math.PI/2,0,0]);for(let F=Bn+.6;F<Pn;F+=1.6)e.shape("cyl",R,I,F,D*1.35,.06,D*1.35,Re.brassD,[Math.PI/2,0,0])}let u=Ss(7321048,.1),p=[],d=(R,I,D,H=.07)=>{let F=new Tt().setFromUnitVectors(new Ot(0,0,1),I),Q=18;for(let V=0;V<Q;V++){let Y=V/Q*Math.PI*2,$=(V+1)/Q*Math.PI*2,oe=new Ot(Math.cos(Y)*D,Math.sin(Y)*D,0).applyQuaternion(F).add(R),ge=new Ot(Math.cos($)*D,Math.sin($)*D,0).applyQuaternion(F).add(R);e.beam(oe,ge,H,Re.brass,I,H*.8);let Z=new Ot(Math.cos(Y)*(D+H*1.3),Math.sin(Y)*(D+H*1.3),0).applyQuaternion(F).add(R);V%2===0&&e.shape("ico",Z.x,Z.y,Z.z,.022,.022,.022,Re.brassD)}},f=(R,I,D,H,F)=>{let Q=new Li;Q.moveTo(-D,-D),Q.lineTo(D,-D),Q.lineTo(D,D),Q.lineTo(-D,D),Q.closePath();let V=new Ii;V.absarc(0,0,H,0,Math.PI*2,!0),Q.holes.push(V);let Y=new Ji(Q,16).toNonIndexed(),$=new Tt().setFromUnitVectors(new Ot(0,0,1),I),oe=Y.attributes.position;for(let ge=0;ge<oe.count;ge+=3){let Z=[0,1,2].map(ce=>new Ot(oe.getX(ge+ce),oe.getY(ge+ce),0).applyQuaternion($).add(R));e.tri(Z[0],Z[1],Z[2],F)}},m=[];for(let R of Gh){let I=o(R),D=new Ot(-Math.cos(I),-Math.sin(I),0),H=new Ot(Math.cos(I)*(Ft-.03),Math.sin(I)*(Ft-.03),R.z);f(H,D,R.r*1.32,R.r,Re.paint),d(H.clone().addScaledVector(D,.03),D,R.r+.02,.06);let F=new Fe(new Qt(R.r,20),u);F.position.copy(H).addScaledVector(D,-.01),F.lookAt(H.clone().add(D)),p.push(F),m.push({c:H.clone(),n:D.clone().negate(),r:R.r,side:R.side})}{let R=new Li;R.absarc(0,0,Ft+.02,0,Math.PI*2,!1);let I=new Ii;I.absarc(0,gi.y,gi.r,0,Math.PI*2,!0),R.holes.push(I);let D=new Ji(R,40).toNonIndexed(),H=D.attributes.position;for(let Q=0;Q<H.count;Q+=3){let V=[0,1,2].map($=>s(H.getX(Q+$),Math.max(Gn-.05,H.getY(Q+$)),Bn)),Y=(V[0].y+V[1].y+V[2].y)/3;e.tri(V[0],V[1],V[2],Y<-.55?12562572:Re.paint)}d(s(0,gi.y,Bn+.06),new Ot(0,0,1),gi.r+.03,.1),d(s(0,gi.y,Bn+.02),new Ot(0,0,1),gi.r+.17,.05);let F=new Fe(new Qt(gi.r,40),Ss(8176868,.07));F.position.set(0,gi.y,Bn-.01),p.push(F),m.push({c:s(0,gi.y,Bn),n:new Ot(0,0,-1),r:gi.r,front:!0})}{let R=new Li;R.absarc(0,0,Ft+.02,0,Math.PI*2,!1);let I=new Ji(R,40).toNonIndexed(),D=I.attributes.position;for(let H=0;H<D.count;H+=3){let F=[0,1,2].map(Q=>s(D.getX(H+Q),Math.max(Gn-.05,D.getY(H+Q)),Pn));e.tri(F[0],F[2],F[1],Re.paint2)}e.shape("cyl",0,-.1,Pn-.12,.42,.24,.42,Re.brass,[Math.PI/2,0,0]),e.shape("cyl",0,-.1,Pn-.25,.34,.04,.34,Re.iron,[Math.PI/2,0,0]);for(let H=0;H<8;H++){let F=H/8*Math.PI*2;e.shape("ico",Math.cos(F)*.38,-.1+Math.sin(F)*.38,Pn-.25,.03,.03,.03,Re.brassD)}e.box(.38,-.1,Pn-.3,.05,.25,.06,Re.brass)}let M=t,x=[];for(let R of Wh){let I=new Li;I.absarc(0,0,Ft+.02,0,Math.PI*2,!1);let D=new Ii;D.absarc(0,Pt.y,Pt.r,0,Math.PI*2,!0),I.holes.push(D);let H=new Ji(I,36).toNonIndexed(),F=H.attributes.position;for(let Y of[-1,1])for(let $=0;$<F.count;$+=3){let oe=[0,1,2].map(ce=>s(F.getX($+ce),Math.max(Gn-.05,F.getY($+ce)),R+Y*.06)),ge=(oe[0].y+oe[1].y+oe[2].y)/3,Z=ge<-.55?12167814:ge>1?Re.paint2:Re.paint;Y>0?e.tri(oe[0],oe[1],oe[2],Z):e.tri(oe[0],oe[2],oe[1],Z)}d(s(0,Pt.y,R-.08),new Ot(0,0,-1),Pt.r+.02,.09),d(s(0,Pt.y,R+.08),new Ot(0,0,1),Pt.r+.02,.09);let Q=new Oe,V=new Le;V.shape("cyl",-Pt.r,0,0,Pt.r*.98,.08,Pt.r*.98,Re.paint2,[Math.PI/2,0,0]),V.shape("cyl",-Pt.r,0,.05,Pt.r*.7,.03,Pt.r*.7,Re.brassD,[Math.PI/2,0,0]),V.shape("cyl",-Pt.r,0,-.05,Pt.r*.7,.03,Pt.r*.7,Re.brassD,[Math.PI/2,0,0]),V.box(-Pt.r,0,.09,.5,.05,.04,Re.brass),V.box(-Pt.r,0,-.09,.5,.05,.04,Re.brass);for(let Y=0;Y<10;Y++){let $=Y/10*Math.PI*2;V.shape("ico",-Pt.r+Math.cos($)*Pt.r*.85,Math.sin($)*Pt.r*.85,.05,.025,.025,.025,Re.brass)}Q.add(V.mesh(t)),Q.position.set(Pt.r+.02,Pt.y,R+.12),Q.userData.open=R!==3,Q.rotation.y=Q.userData.open?-1.9:0,Q.userData.z=R,x.push(Q),i.add(Q)}n.torpedoDoor=x.find(R=>R.userData.z===3),e.box(0,-.85,-5.3,2.3,.6,.55,Re.wood),e.orientedBox(s(0,-.5,-5.18),new Ot(1,0,0),new Ot(0,.8,.6).normalize(),new Ot(0,-.6,.8).normalize(),2.25,.32,.05,3095348),e.box(0,-.53,-5,2.3,.05,.12,Re.brass);let g=Ba(128,128,(R,I,D)=>{R.fillStyle="#efe6cf",R.beginPath(),R.arc(64,64,62,0,7),R.fill(),R.strokeStyle="#2b2620",R.lineWidth=3;for(let H=0;H<=10;H++){let F=Math.PI*.75+H/10*Math.PI*1.5;R.beginPath(),R.moveTo(64+Math.cos(F)*46,64+Math.sin(F)*46),R.lineTo(64+Math.cos(F)*58,64+Math.sin(F)*58),R.stroke()}R.strokeStyle="#b43a2c",R.lineWidth=6,R.beginPath(),R.arc(64,64,52,Math.PI*1.95,Math.PI*2.25),R.stroke()},!1),y=new ft({map:g,roughness:.6,emissive:16769712,emissiveIntensity:.12,emissiveMap:g});n.needles=[];let T=(R,I,D,H)=>{let F=new Oe;F.position.set(R,I,D),F.rotation.x=-.65;let Q=new Fe(new Qt(H,20),y);Q.position.z=.012,F.add(Q);let V=new Le;V.shape("cyl",0,0,0,H*1.15,.04,H*1.15,Re.brass,[Math.PI/2,0,0]),F.add(V.mesh(t));let Y=new Oe;Y.position.z=.02;let $=new Le;return $.box(0,H*.4,0,.012,H*.8,.006,1710618),$.shape("cyl",0,0,0,.018,.01,.018,Re.red,[Math.PI/2,0,0]),Y.add($.mesh(t)),F.add(Y),i.add(F),n.needles.push(Y),F};T(-.25,-.42,-5.22,.11),T(.05,-.42,-5.22,.11),T(-.85,-.47,-5.18,.08),T(.85,-.47,-5.18,.08),e.shape("cyl",-.55,-.4,-5.2,.1,.05,.1,Re.brass,[-.65,0,0]),n.slotPos=s(-.55,-.36,-5.17),n.slotLens=new Fe(new Qt(.08,16),new et({color:16724016,transparent:!0,opacity:.85})),n.slotLens.position.set(-.55,-.37,-5.18),n.slotLens.rotation.x=-.65,n.slotLens.visible=!1,i.add(n.slotLens),e.box(.55,-.44,-5.2,.24,.05,.12,Re.iron),n.blinkLever=new Oe,n.blinkLever.position.set(.55,-.42,-5.2);{let R=new Le;R.box(0,.08,0,.025,.16,.025,Re.brass),R.shape("sphere",0,.17,0,.035,.035,.035,Re.red),n.blinkLever.add(R.mesh(t))}i.add(n.blinkLever),n.blinkPos=s(.55,-.3,-5.18);for(let R=0;R<3;R++)e.shape("ico",.47+R*.08,-.4,-5.27,.015,.015,.015,15262416);n.lightSwitch=new Oe,n.lightSwitch.position.set(.3,-.45,-5.15);{let R=new Le;R.box(0,.05,0,.03,.1,.03,Re.white),n.lightSwitch.add(R.mesh(t))}i.add(n.lightSwitch),n.lightPos=s(.3,-.38,-5.12),n.lightLamp=new Fe(new jt(.02,8,6),ei(9240476)),n.lightLamp.position.set(.3,-.42,-5.23),i.add(n.lightLamp),e.box(0,-.78,-4.3,.62,.12,.55,Re.leather),e.box(0,-.98,-4.3,.12,.3,.12,Re.iron),e.box(0,-.35,-3.98,.6,.75,.1,Re.leather,[.15,0,0]),e.box(-.36,-.62,-4.3,.08,.06,.45,Re.woodL),e.box(.36,-.62,-4.3,.08,.06,.45,Re.woodL),n.seatPos=s(0,-.6,-4.3),n.standLever=new Oe,n.standLever.position.set(.48,-.6,-4.85);{let R=new Le;R.box(0,.07,0,.02,.14,.02,Re.brass),R.shape("sphere",0,.15,0,.03,.03,.03,2763306),n.standLever.add(R.mesh(t))}i.add(n.standLever),n.standPos=s(.48,-.47,-4.85),e.box(.48,-.66,-4.85,.1,.04,.1,Re.iron),e.beam(s(-.85,1.6,-4.9),s(-.85,.65,-4.9),.06,Re.brass),e.beam(s(-.85,.65,-4.9),s(-.72,.42,-4.9),.06,Re.brass),e.shape("cone",-.7,.38,-4.9,.11,.16,.11,Re.brass,[Math.PI,0,0]),n.tubePos=s(-.7,.36,-4.9),e.shape("cyl",.95,.75,-4.9,.13,.04,.13,Re.brass,[0,0,Math.PI/2-.3]),n.alarmLamps=[];for(let R of[-4.5,1.5]){e.shape("cyl",0,1.55,R,.07,.05,.07,Re.iron);let I=new Fe(new jt(.06,10,6),new et({color:4198416}));I.position.set(0,1.48,R),i.add(I),n.alarmLamps.push(I)}e.box(1.12,-.05,-1.6,.36,.04,2.2,Re.woodL),e.box(1.12,.55,-1.6,.36,.04,2.2,Re.woodL),e.box(1.12,-.6,-1.6,.36,.04,2.2,Re.woodL);for(let R of[-2.68,-.52])e.box(1.12,0,R,.36,1.2,.04,Re.wood);n.lenses={};let S={red:16722474,green:3538810,blue:3833087};[["red",-2.2],["green",-1.6],["blue",-1]].forEach(([R,I])=>{let D=new Oe;D.position.set(1.05,.12,I);let H=new Le;H.shape("cyl",0,0,0,.1,.03,.1,Re.brass,[0,0,Math.PI/2]),H.box(.02,-.11,0,.12,.03,.1,Re.iron),D.add(H.mesh(t));let F=new Fe(new Qt(.085,16),new et({color:S[R],transparent:!0,opacity:.8,side:yt}));F.rotation.y=-Math.PI/2,F.position.x=-.017,D.add(F),i.add(D),n.lenses[R]=D}),n.lensCol=S;let L=Ss(12576472,.3),P=new Le;for(let R=0;R<7;R++){let I=-2.5+R*.32,D=R%2?.7:-.45,H=new Fe(new An(.09,.09,.22,10),L);H.position.set(1.12,D+.11,I),i.add(H),P.shape("cyl",1.12,D+.235,I,.095,.03,.095,Re.brassD),P.shape("ico",1.12,D+.08,I,.05,.06,.05,[14191210,15124640,10119871,13126218,8372128,14721104,12558560][R])}i.add(P.mesh(t)),e.box(-1,-.32,-1.6,.5,.05,1.5,Re.woodL),e.box(-1,-.75,-2.25,.4,.8,.05,Re.wood),e.box(-1,-.75,-.95,.4,.8,.05,Re.wood),e.box(-.98,-.27,-2,.24,.05,.32,2968171,.1),e.box(-.98,-.243,-2,.22,.01,.3,15260864),e.box(-.99,-.278,-1.15,.2,.02,.27,14272412,[0,.25,0]),e.box(-.96,-.27,-1.18,.18,.01,.24,13351049,[0,-.1,0]),n.bookPos=s(-.98,-.24,-2),n.logPos=s(-.97,-.26,-1.15),e.shape("cyl",-1.12,-.2,-1.6,.04,.2,.04,Re.brass),e.shape("cone",-1.05,-.02,-1.6,.12,.12,.12,3103290),n.chest=new Oe,n.chest.position.set(.62,Gn+.18,-.55),n.chest.visible=!1;{let R=new Le;R.box(0,0,0,.5,.32,.36,5911576),R.box(0,.19,0,.52,.08,.38,4860434);for(let I of[-.2,0,.2])R.box(I,.04,0,.04,.42,.39,13936192);R.box(0,.05,.19,.08,.1,.02,15253584),n.chest.add(R.mesh(t))}i.add(n.chest),e.shape("cyl",.75,.95,1.5,.42,2.4,.42,4868678,[Math.PI/2,0,0]);for(let R=.5;R<=2.6;R+=.35)e.shape("cyl",.75,.95,R,.46,.05,.46,Re.brassD,[Math.PI/2,0,0]);n.flywheel=new Oe,n.flywheel.position.set(-.95,.85,2.55);{let R=new Le;R.shape("cyl",0,0,0,.42,.08,.42,Re.iron,[0,0,Math.PI/2]);for(let I=0;I<6;I++){let D=I/6*Math.PI*2;R.box(0,Math.cos(D)*.22,Math.sin(D)*.22,.1,.06,.06,Re.brass,[D,0,0])}n.flywheel.add(R.mesh(t))}i.add(n.flywheel),n.valves=[],n.therms=[],n.valveLamps=[],[.75,1.45,2.15].forEach((R,I)=>{e.beam(s(1.35,-.1,R),s(1.08,-.1,R),.09,Re.copper),e.beam(s(1.35,-.1,R),s(1.35,-1.1,R),.09,Re.copper);let D=new Oe;D.position.set(.98,-.1,R);let H=new Le,F=14;for(let Y=0;Y<F;Y++){let $=Y/F*Math.PI*2,oe=(Y+1)/F*Math.PI*2;H.beam(s(0,Math.cos($)*.17,Math.sin($)*.17),s(0,Math.cos(oe)*.17,Math.sin(oe)*.17),.035,I===2?2845616:11549226,new Ot(1,0,0))}for(let Y=0;Y<3;Y++){let $=Y/3*Math.PI*2;H.beam(s(0,0,0),s(0,Math.cos($)*.17,Math.sin($)*.17),.025,Re.brass,new Ot(1,0,0))}H.shape("cyl",.02,0,0,.04,.06,.04,Re.brass,[0,0,Math.PI/2]),D.add(H.mesh(t)),i.add(D),n.valves.push(D),e.box(1.2,.35,R,.04,.36,.08,Re.white),e.shape("sphere",1.18,.15,R,.035,.035,.035,Re.white);let Q=new Fe(new ui(.02,.32,.03),new et({color:3833087}));Q.geometry.translate(0,.16,0),Q.position.set(1.17,.18,R),i.add(Q),n.therms.push(Q);let V=new Fe(new jt(.025,8,6),ei(4259696));V.position.set(1.16,.12,R+.12),i.add(V),n.valveLamps.push(V)}),n.valvePos=[.75,1.45,2.15].map(R=>s(.98,-.1,R)),[.75,1.45,2.15].forEach((R,I)=>{for(let D=0;D<=I;D++)e.shape("ico",1.17,.62,R-.05*I+D*.1,.02,.02,.02,Re.white)});let _=Ba(512,320,(R,I,D)=>{R.fillStyle="#e8dfc6",R.fillRect(0,0,I,D),R.strokeStyle="#5a4a38",R.lineWidth=6,R.strokeRect(8,8,I-16,D-16),R.fillStyle="#c9bc9a",R.strokeStyle="#3a3028",R.lineWidth=4,R.beginPath(),R.ellipse(256,168,64,120,0,0,7),R.fill(),R.stroke(),R.fillStyle="#3a3028",R.font="bold 30px sans-serif",R.textAlign="center",R.fillText("\u25B2",256,70);let H=(F,Q,V,Y,$)=>{R.strokeStyle=$,R.lineWidth=10,R.beginPath(),R.moveTo(F,Q),R.lineTo(V,Y),R.stroke()};H(192,168,70,168,"#b03a2a"),H(320,168,442,168,"#b03a2a"),H(256,290,256,250,"#2b6bb0"),R.fillStyle="#3a3028",R.font="bold 26px sans-serif",R.fillText("1",50,160),R.fillText("2",462,160),R.fillText("3",296,300),R.font="22px sans-serif",R.fillText("\u25CF",50,200),R.fillText("\u25CF\u25CF",462,200),R.fillText("\u25CF\u25CF\u25CF",330,270),R.fillStyle="#b03a2a",R.font="bold 22px sans-serif",R.fillText("PORT",64,230),R.fillText("STBD",446,230),R.fillText("KEEL",256,238)},!1),b=new Fe(new Mn(.72,.45),new ft({map:_,roughness:.8}));b.position.set(-1.32,.3,1),b.rotation.y=Math.PI/2-.08,i.add(b),e.box(-1.34,.3,1,.02,.5,.77,Re.wood,[0,-.08,0]),e.box(.95,-.55,2.7,.2,.3,.18,Re.iron),n.restart=new Oe,n.restart.position.set(.95,-.4,2.7);{let R=new Le;R.box(0,.22,0,.04,.44,.04,Re.brass),R.shape("sphere",0,.45,0,.055,.055,.055,Re.red),n.restart.add(R.mesh(t))}n.restart.rotation.z=.5,i.add(n.restart),n.restartPos=s(.85,-.05,2.7),n.torps=[];for(let R of[-1,1])for(let I of[-.55,.05]){e.box(R*.95,I-.17,4.4,.35,.04,2.2,Re.iron);let D=new Le;D.shape("cyl",0,0,0,.13,1.8,.13,7040611,[Math.PI/2,0,0]),D.shape("cone",0,0,-1.05,.13,.3,.13,9409156,[-Math.PI/2,0,0]),D.box(0,.12,.85,.02,.15,.12,3816500),D.box(.12,0,.85,.15,.02,.12,3816500);let H=D.mesh(t);H.position.set(R*.95,I,4.4),i.add(H),n.torps.push(H)}{let R=new Le;R.shape("cyl",0,0,0,.13,1.8,.13,15262416,[Math.PI/2,0,0]),R.shape("cone",0,0,-1.05,.13,.3,.13,11549226,[-Math.PI/2,0,0]),R.shape("cyl",0,0,-.4,.135,.12,.135,11549226,[Math.PI/2,0,0]);let I=R.mesh(t);I.position.set(.95,.6,4.4),i.add(I),n.torps.push(I),e.box(.95,.43,4.4,.35,.04,2.2,Re.iron)}n.rackPos=s(.8,-.1,4),n.loadLamp=new Fe(new jt(.04,8,6),new et({color:4198416})),n.loadLamp.position.set(.3,.45,Pn-.08),i.add(n.loadLamp);let B=e.mesh(t);i.add(B);for(let R of p)i.add(R);let O=[],z=ei(16766362);for(let R of[-4.2,-1.5,1.6,4.4]){let I=new Fn(16756842,2.4,5.5,1.6);I.position.set(0,1.25,R),i.add(I),O.push(I);let D=new Fe(new jt(.06,8,6),z);D.position.set(0,1.4,R),i.add(D);let H=new Le;for(let F=0;F<4;F++){let Q=F/4*Math.PI*2;H.beam(s(Math.cos(Q)*.09,1.52,R+Math.sin(Q)*.09),s(Math.cos(Q)*.09,1.33,R+Math.sin(Q)*.09),.012,Re.brass)}i.add(H.mesh(t))}let h=new Fn(16722458,0,7,1.4);return h.position.set(0,1,-1.5),i.add(h),{group:i,parts:n,windows:m,lights:O,alarm:h,hatchDoors:x}}function Xh(i,e,t){for(let n of i.windows){let s=t.dot(n.n);if(s<=.05)continue;let r=n.c.clone().sub(e).dot(n.n)/s;if(r<=0)continue;if(e.clone().addScaledVector(t,r).distanceTo(n.c)<n.r*.95)return!0}return!1}function Ef(i,e){i.x=Math.max(-.92,Math.min(.92,i.x)),i.z=Math.max(Bn+.65,Math.min(Pn-.45,i.z));for(let r of Wh){if(r===3&&!e){i.z>r-.32&&(i.z=r-.32);continue}if(Math.abs(i.z-r)<.3&&Math.abs(i.x)>.38){let o=i.z-r;Math.abs(i.x)-.38<.3-Math.abs(o)?i.x=Math.sign(i.x)*.38:i.z=r+Math.sign(o||1)*.3}}let n=i.x,s=i.z+4.3;return Math.abs(n)<.5&&Math.abs(s)<.42&&(Math.abs(n)/.5>Math.abs(s)/.42?i.x=Math.sign(n)*.5:i.z=-4.3+Math.sign(s||1)*.42),i.z<-5&&(i.z=-5),i.z>-2.4&&i.z<-.8&&i.x<-.6&&(i.x=-.6),i.z>-2.7&&i.z<-.5&&i.x>.72&&(i.x=.72),i.z>.4&&i.z<2.5&&i.x>.66&&(i.x=.66),i.z>3.2&&Math.abs(i.x)>.62&&(i.x=Math.sign(i.x)*.62),i}var Mt=G,ti=yt,At=Ct({side:ti,roughness:.75}),De=(i,e,t)=>new Mt(i,e,t),tn=Math.PI*2;function nn(i,e,t,n,s){return{id:i,obj:e,r:t,glow:n,update:s||(()=>{}),at:()=>e.getWorldPosition(new Mt),home:e.position.clone()}}function ac(i,e,t,n,s,r){if(new Mt().subVectors(n,t).cross(new Mt().subVectors(e,t)).y<0){let l=t;t=n,n=l}i.tri(e,t,n,s);let o=new Mt(0,-.02,0);i.tri(e.clone().add(o),n.clone().add(o),t.clone().add(o),r)}var lc=class{constructor(e=600){this.pts=[],this.max=e}push(e){let t=this.pts[0];if(t&&t.distanceToSquared(e)<.0025){t.copy(e);return}this.pts.unshift(e.clone()),this.pts.length>this.max&&this.pts.pop()}sample(e,t,n){let s=this.pts;if(s.length<2){t.copy(s[0]||t),n.set(0,0,-1);return}let r=0;for(let a=0;a<s.length-1;a++){let o=s[a].distanceTo(s[a+1]);if(r+o>=e||a===s.length-2){let l=o>1e-6?Math.min(1,(e-r)/o):0;t.lerpVectors(s[a],s[a+1],l),n.subVectors(s[a],s[a+1]).normalize();return}r+=o}}},cv=new ft({color:14216959,transparent:!0,opacity:.42,emissive:8370400,emissiveIntensity:.45,roughness:.3,depthWrite:!1,side:ti,flatShading:!0});function Tf(i,e=1){let t=kt(e),n=new Oe;n.position.copy(i);let s=new Fe(new jt(.55,12,5,0,tn,0,Math.PI/2),cv);s.scale.y=.55,n.add(s);let r=new Le;for(let c=0;c<4;c++){let u=c/4*tn+.4;r.shape("ico",Math.cos(u)*.17,.08,Math.sin(u)*.17,.11,.03,.11,15769800)}for(let c=0;c<4;c++){let u=c/4*tn;r.shape("cone",Math.cos(u)*.08,-.25,Math.sin(u)*.08,.06,.5,.06,16052479,[Math.PI,0,0])}for(let c=0;c<20;c++){let u=c/20*tn;r.beam(De(Math.cos(u)*.53,0,Math.sin(u)*.53),De(Math.cos(u)*.5,-.55-t()*.3,Math.sin(u)*.5),.012,14676223)}let a=r.mesh(new ft({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.75,emissive:8405088,emissiveIntensity:.4,depthWrite:!1,side:ti}));n.add(a);let o=t()*tn,l=.6+t()*.5;return nn("jelly",n,.9,!1,c=>{let u=Math.sin(c*1.9+o);s.scale.set(1+u*.1,.55*(1-u*.16),1+u*.1),a.scale.set(1+u*.06,1-u*.08,1+u*.06),n.position.y=i.y+Math.sin(c*.35*l+o)*1.2,n.position.x=i.x+Math.sin(c*.13+o)*.8,n.rotation.y=c*.1+o})}var hv=(()=>{let i=new Le;return i.shape("cone",0,0,-.07,.045,.14,.032,11912918,[-Math.PI/2,0,0]),i.shape("cone",0,0,.07,.045,.14,.032,9085110,[Math.PI/2,0,0]),i.tri(De(0,0,.13),De(0,.06,.2),De(0,-.06,.2),8229802),i.geometry()})();function Af(i,e=240,t=3){let n=kt(t),s=new Oe;s.position.copy(i);let r=new qi(hv,new ft({vertexColors:!0,flatShading:!0,metalness:.35,roughness:.3,side:ti}),e);r.frustumCulled=!1;let a=[];for(let d=0;d<e;d++)a.push({r:1+n()*3.2,w:.7+n()*.35,ph:n()*tn,y:(n()-.5)*2.6,s:.8+n()*.5});s.add(r);let o=new rt,l=new Tt,c=new yn,u=new Mt,p=new Mt;return nn("sardine",s,3.5,!1,d=>{for(let f=0;f<e;f++){let m=a[f],M=d*m.w+m.ph;u.set(Math.cos(M)*m.r,m.y+Math.sin(M*2+m.ph)*.35,Math.sin(M)*m.r*.8),c.set(0,-M+Math.PI,Math.sin(M*6+m.ph)*.2),l.setFromEuler(c),p.setScalar(m.s*1.6),o.compose(u,l,p),r.setMatrixAt(f,o)}r.instanceMatrix.needsUpdate=!0,s.rotation.y=Math.sin(d*.1)*.6})}function Rf(i){let e=new Oe;e.position.copy(i);let t=2503485,n=15265007,s=new Le,r=De(0,.05,-1.1),a=De(-.62,0,-.35),o=De(.62,0,-.35),l=De(0,.02,.95),c=De(0,.28,-.25);for(let[d,f]of[[r,a],[a,l],[l,o],[o,r]])ac(s,c,d,f,t,n);ac(s,r,a,o,t,n),s.box(-.32,-.04,-1.18,.1,.12,.36,t,[0,.25,0]),s.box(.32,-.04,-1.18,.1,.12,.36,t,[0,-.25,0]),s.beam(De(0,.02,.9),De(0,.06,2.4),.04,t),e.add(s.mesh(At));let u=[-1,1].map(d=>{let f=new Oe;f.position.set(d*.58,.01,0);let m=new Le,M=De(0,0,-.75),x=De(0,0,.8),g=De(d*2,0,.35),y=De(d*1.2,.02,-.25);return ac(m,M,y,x,t,n),ac(m,y,g,x,t,n),f.add(m.mesh(At)),e.add(f),f});return e.scale.setScalar(1.25),nn("manta",e,2.6,!1,d=>{let f=Math.sin(d*1.25);u[0].rotation.z=-f*.45,u[1].rotation.z=f*.45,e.children[0].position.y=-f*.06})}function Cf(i){let e=new Oe;e.position.copy(i);let t=new Le;t.shape("dome",0,0,0,.62,.34,.82,6122042,0,.15);for(let s=0;s<5;s++)t.shape("ico",0,.3,-.45+s*.22,.14,.05,.12,8026690);for(let s=0;s<4;s++)for(let r of[-1,1])t.shape("ico",r*.34,.2,-.36+s*.24,.13,.05,.11,7039546);t.shape("cyl",0,-.03,0,.6,.06,.8,14207120),t.shape("ico1",0,.02,-.98,.2,.16,.24,9079386),t.shape("ico",.1,.07,-1.08,.03,.03,.03,1118481),t.shape("ico",-.1,.07,-1.08,.03,.03,.03,1118481),e.add(t.mesh(At));let n=[];for(let[s,r,a]of[[-1,-.45,.95],[1,-.45,.95],[-1,.55,.38],[1,.55,.38]]){let o=new Oe;o.position.set(s*.5,-.02,r);let l=new Le;l.orientedBox(De(s*a/2,0,a*.15),new Mt(1,0,0),new Mt(0,1,0),new Mt(0,0,1),a,.05,a*.32,8226384),o.add(l.mesh(At)),e.add(o),n.push({f:o,s,front:r<0})}return e.scale.setScalar(1.1),nn("turtle",e,1.3,!1,s=>{let r=Math.sin(s*1.1);for(let a of n)a.f.rotation.z=a.s*(a.front?r*.55:r*.2),a.f.rotation.y=a.s*(a.front?r*.3:0)})}function qh(i,e=140,t=5){let n=kt(t),s=new Oe;s.position.copy(i);let r=new Float32Array(e*3),a=[];for(let d=0;d<e;d++){let f=De((n()-.5)*9,(n()-.5)*5,(n()-.5)*9);a.push({p:f,ph:n()*tn})}let o=new vt;o.setAttribute("position",new ln(r,3));let l=new hi({color:5223679,size:.16,transparent:!0,opacity:.95,blending:Ut,depthWrite:!1}),c=new Ci(o,l);c.frustumCulled=!1,s.add(c);let u=new Le;for(let d=0;d<18;d++){let f=a[d].p;u.shape("cone",f.x,f.y,f.z+.05,.03,.12,.03,10113136,[Math.PI/2,0,0])}let p=u.mesh(At);return s.add(p),nn("firefly",s,3.5,!0,d=>{for(let f=0;f<e;f++){let m=a[f];r[f*3]=m.p.x+Math.sin(d*.4+m.ph)*.3,r[f*3+1]=m.p.y+Math.sin(d*.7+m.ph*2)*.25,r[f*3+2]=m.p.z+Math.cos(d*.35+m.ph)*.3}o.attributes.position.needsUpdate=!0,l.opacity=.55+.45*Math.abs(Math.sin(d*2.3)),s.rotation.y=d*.05})}function Pf(i){let e=new Oe;e.position.copy(i);let t=new Le;t.shape("cone",0,0,-.05,.13,.5,.16,3812390,[-Math.PI/2,0,0]),t.shape("cone",0,0,.4,.13,.5,.16,2958368,[Math.PI/2,0,0]),t.tri(De(0,0,.62),De(0,.16,.82),De(0,-.16,.82),5915704);for(let r of[-1,1])t.tri(De(r*.12,-.03,0),De(r*.42,-.06,.18),De(r*.14,-.05,.2),6969936);t.shape("ico",0,-.02,-.34,.06,.05,.08,2760732),e.add(t.mesh(At));let n=new Le;for(let r of[-1,1])n.shape("cyl",r*.05,.08,-.12,.04,.13,.04,5439354);e.add(n.mesh(new et({vertexColors:!0})));let s=new Fe(new jt(.16,10,6,0,tn,0,Math.PI/2),Ss(13169919,.3,{emissive:2113616,emissiveIntensity:.4,side:ti}));return s.position.set(0,.06,-.15),s.scale.set(.9,1.1,1.4),e.add(s),e.scale.setScalar(1.8),nn("barreleye",e,.9,!0,r=>{e.children[0].rotation.y=Math.sin(r*3)*.05})}function If(i,e,t,n=9){let s=kt(n),r=new Oe;r.position.copy(i.p),r.quaternion.setFromRotationMatrix(new rt().makeBasis(i.r,i.u,i.t.clone().negate()));let a=[],o=15,l=26,c=new Nt(.16,0),u=new et({color:6160304,transparent:!0,opacity:.75,blending:Ut,depthWrite:!1}),p=new qi(c,u,o*l);p.frustumCulled=!1,r.add(p);let d=new Le;for(let T=0;T<o;T++){let S=-e/2+(T+.5)*e/o+(s()-.5)*.5;a.push({x:S,ph:s()*tn,top:t*(.55+s()*.35),len:t*(.75+s()*.2)})}let f=new Fe(new vt,new et({color:2787952,transparent:!0,opacity:.5,blending:Ut,depthWrite:!1}));f.frustumCulled=!1,r.add(f);let m=new rt,M=new Tt,x=new Mt,g=new Mt,y=nn("siph",r,Math.max(e,t)*.35,!0);return y.open=0,y.dim=0,y.pulse=1,y.update=(T,S)=>{let L=0,P=[],_=y.dim>0?.15:.55+.45*(Math.sin(T*tn*2.2)>0?1:.15);u.color.setRGB(.16*_,.95*_,.62*_);for(let B of a){let z=(B.x<0?-1:1)*(e/2+1.5);for(let h=0;h<l;h++){let R=h/(l-1),I=Math.sin(T*.6+B.ph+R*3)*.35*R,D=B.x+(z-B.x)*y.open*(.6+.4*R)+I,H=B.top-R*B.len;x.set(D,H,Math.sin(T*.4+B.ph+R*2)*.3),g.setScalar(.7+.5*Math.abs(Math.sin(h*1.7+B.ph))),m.compose(x,M,g),p.setMatrixAt(L++,m),h>0,P.push(x.clone())}}p.instanceMatrix.needsUpdate=!0;let b=[];for(let B=0;B<a.length;B++)for(let O=0;O<l-1;O++){let z=P[B*l+O],h=P[B*l+O+1];b.push(z.x-.015,z.y,z.z,z.x+.015,z.y,z.z,h.x,h.y,h.z)}f.geometry.setAttribute("position",new je(b,3)),y.dim>0&&(y.dim-=S)},y}function Yh(i,e,t,n,s=!1){let r=new Oe,a=[];for(let p=0;p<e;p++){let d=new Oe;d.add(n(p,e)),r.add(d),a.push(d)}let o=new lc(400),l=nn(i,r,t*e*.35,s);l.trail=o,l.parts=a,l.head=new Mt;let c=new Mt,u=new Mt;return l.place=p=>{l.head.copy(p),o.push(p);for(let d=0;d<e;d++)o.sample(d*t,c,u),a[d].position.copy(c),bs(a[d],u)},l.at=()=>a[Math.floor(e*.3)].getWorldPosition(new Mt),l}function Lf(){return Yh("frill",12,.24,(i,e)=>{let t=new Le,n=i/e,s=.16*(1-n*.75);if(t.shape("cyl",0,0,0,s,.28,s*1.1,4863014,[Math.PI/2,0,0]),i===0&&(t.shape("cone",0,0,-.22,s,.22,s*.8,5652526,[-Math.PI/2,0,0]),t.shape("ico",.1,.05,-.15,.03,.03,.03,10477823),t.shape("ico",-.1,.05,-.15,.03,.03,.03,10477823)),i===1)for(let r=0;r<6;r++){let a=r/6*tn;t.shape("ico",Math.cos(a)*s*1.1,Math.sin(a)*s*1.1,0,.06,.06,.03,8014394)}if(i===e-2&&t.tri(De(0,0,-.1),De(0,.2,.2),De(0,-.12,.2),3811872),i===4)for(let r of[-1,1])t.tri(De(r*.1,-.05,-.1),De(r*.3,-.12,.1),De(r*.1,-.08,.12),4863014);return t.mesh(At)})}function Df(){let i=Yh("gulper",16,.28,(e,t)=>{let n=new Le,s=e/t;if(e===0)return n.shape("cone",0,-.12,-.1,.42,.7,.32,1315860,[-Math.PI/2,0,0]),n.shape("ico",0,.12,-.25,.14,.08,.32,1907997),n.shape("ico",0,.16,-.42,.025,.025,.025,7327999),n.mesh(At);let r=.09*(1-s*.9)+.01;if(n.shape("cyl",0,0,0,r,.3,r,1447446,[Math.PI/2,0,0]),e===t-1){let a=new Fe(new Nt(.07,0),ei(16732064));a.position.z=.15;let o=new Oe;return o.add(n.mesh(At),a),o}return n.mesh(At)},!0);return i.r=1.4,i}function Nf(){return Yh("sleeper",8,.62,(i,e)=>{let t=new Le,n=i/e,s=.55*Math.sin(Math.PI*(.18+n*.8))+.05;if(t.shape("cyl",0,0,0,s,.66,s*1.05,3817024,[Math.PI/2,0,0],.1),i===0&&(t.shape("cone",0,-.02,-.4,s*.95,.5,s*.9,4212298,[-Math.PI/2,0,0]),t.shape("ico",.22,.08,-.35,.04,.04,.04,9089216),t.shape("ico",-.22,.08,-.35,.04,.04,.04,9089216)),i===2)for(let r of[-1,1])t.tri(De(r*s*.8,-s*.5,-.2),De(r*(s+.6),-s*.9,.3),De(r*s*.8,-s*.6,.3),3422266);return i===3&&t.tri(De(0,s,-.2),De(0,s+.35,.15),De(0,s,.3),3422266),i===e-1&&t.tri(De(0,0,-.2),De(0,.9,.5),De(0,-.5,.35),3422266),t.mesh(At)})}function Uf(i){let e=new Oe,t=5904932,n=7480880,s=14195338,r=new et({color:16734858,transparent:!0,opacity:.9,blending:Ut,depthWrite:!1}),a=new Le,o=new Le,l=new Mt().subVectors(i.back,i.head),c=l.length();l.normalize();let u=new Mt().crossVectors(l,new Mt(0,1,0)).normalize(),p=new Mt().crossVectors(u,l).normalize(),d=$=>$<.1?2.6+$*6:3.2*Math.sin(Math.PI*(.25+$*.75))+.25,f=14,m=16,M=$=>{let oe=$/m,ge=i.head.clone().addScaledVector(l,2.2+oe*(c-2.2)),Z=d(oe);return Array.from({length:f},(ce,de)=>{let Ue=de/f*tn;return ge.clone().addScaledVector(u,Math.cos(Ue)*Z*1.05).addScaledVector(p,Math.sin(Ue)*Z*.85)})},x=kt(77);for(let $=0;$<m;$++){let oe=M($),ge=M($+1);for(let Z=0;Z<f;Z++){let ce=(Z+1)%f;if(a.quad(oe[Z],ge[Z],ge[ce],oe[ce],($+Z)%3?t:n),x()<.35){let de=oe[Z].clone().lerp(ge[ce],.5);o.shape("ico",de.x,de.y,de.z,.22,.22,.22,16777215)}}}let g=i.back.clone();for(let $ of[-1,1])a.tri(g.clone().addScaledVector(l,-4),g.clone().addScaledVector(u,$*4.5).addScaledVector(l,-1),g.clone().addScaledVector(l,.8),n);a.shape("ico1",i.head.x,i.head.y,i.head.z,2.7,2.3,2.7,t,0,.1),e.add(a.mesh(At));let y=new Oe;y.position.copy(i.head).addScaledVector(i.eyeDir,2.75).addScaledVector(l,-.5),y.lookAt(y.position.clone().add(i.eyeDir));let T=new Le;T.shape("ico1",0,0,-.1,1.25,1.25,.5,3804692),y.add(T.mesh(At));let S=new Oe;y.add(S);let L=new Fe(new Qt(.82,24),new et({color:16757575}));L.position.z=.55,S.add(L);let P=new Fe(new ps(.55,.82,24),new et({color:16769162,transparent:!0,opacity:.6,blending:Ut,depthWrite:!1}));P.position.z=.6,S.add(P);let _=new Fe(new Qt(.42,20),new et({color:328195}));_.position.z=.64,_.scale.y=1.25,S.add(_);let b=new Fe(new Qt(.08,8),new et({color:16777215}));b.position.set(.18,.2,.68),S.add(b);let B=new jt(1,16,6,0,tn,0,Math.PI/2),O=Ct({side:ti,color:6955056}),z=new Fe(B,new ft({color:6955568,flatShading:!0,side:ti,roughness:.7})),h=new Fe(B,z.material);z.scale.set(1,1,.75),h.scale.set(1,1,.75);let R=new Oe,I=new Oe;R.add(z),I.add(h),h.rotation.x=Math.PI,y.add(R,I),z.rotation.x=0,e.add(y);let D=[],H=new Le;for(let[$,oe,ge]of i.arms){let Z=new $i($,oe.clone().multiplyScalar(2).sub($.clone().add(ge).multiplyScalar(.5)),ge),ce=26;for(let de=0;de<ce;de++){let Ue=Z.getPoint(de/ce),_e=Z.getPoint((de+1)/ce),Xe=de/ce,ot=.75*(1-Xe*.7)+.12;H.beam(Ue,_e,ot*1.5,de%2?t:n);let Ve=new Mt(0,-1,0);de%2===0&&H.shape("ico",(Ue.x+_e.x)/2+Ve.x*ot*.7,(Ue.y+_e.y)/2-ot*.75,(Ue.z+_e.z)/2,ot*.3,ot*.18,ot*.3,s),de%3===1&&o.shape("ico",Ue.x,Ue.y+ot*.7,Ue.z,.16,.16,.16,16777215),D.push({p:Ue.clone().lerp(_e,.5),r:ot*.95+.25})}}let F=H.mesh(At);e.add(F);let Q=o.mesh(r);e.add(Q);let V=nn("colossal",e,3.5,!0);V.eye=y,V.eyeOpen=0,V.lookAt=null,V.armSegs=D,V.flash=0,V.wake=0,V.at=()=>y.getWorldPosition(new Mt),V.r=1.6;let Y=new Mt;return V.update=($,oe)=>{let ge=V.eyeOpen;R.rotation.x=-ge*1,I.rotation.x=ge*1,S.visible=ge>.03,V.lookAt&&(Y.copy(V.lookAt),y.worldToLocal(Y),Y.normalize(),S.rotation.y+=(Math.atan2(Y.x,Y.z)*.6-S.rotation.y)*Math.min(1,oe*3),S.rotation.x+=(-Math.asin(Math.max(-1,Math.min(1,Y.y)))*.6-S.rotation.x)*Math.min(1,oe*3)),_.scale.x=1-ge*.15+Math.sin($*.7)*.05;let Z=.25+.15*Math.sin($*.6)+V.wake*.5,ce=Math.max(0,V.flash);r.color.setRGB(1*(Z+ce*2),.35*(Z+ce*2),.55*(Z+ce*2.5)),V.flash>0&&(V.flash-=oe*.8),F.position.y=Math.sin($*.25)*.15+(V.flash>0?Math.sin($*30)*.2:0)},V}function Ff(i){let e=new Oe;e.position.copy(i);let t=new Le;t.shape("dome",0,0,0,.35,.42,.35,15764042,0,.08);for(let s=0;s<8;s++){let r=s/8*tn;t.tri(De(0,0,0),De(Math.cos(r)*.45,-.22,Math.sin(r)*.45),De(Math.cos(r+.4)*.45,-.22,Math.sin(r+.4)*.45),16162928)}t.shape("ico",.15,.18,-.25,.05,.05,.05,1708048),t.shape("ico",-.15,.18,-.25,.05,.05,.05,1708048),e.add(t.mesh(At));let n=[-1,1].map(s=>{let r=new Oe;r.position.set(s*.3,.3,0);let a=new Le;return a.shape("ico",s*.14,0,0,.16,.03,.1,16162928),r.add(a.mesh(At)),e.add(r),{e:r,s}});return e.scale.setScalar(1.6),nn("dumbo",e,.9,!1,s=>{for(let r of n)r.e.rotation.z=r.s*Math.sin(s*3.5)*.5;e.position.y=i.y+Math.sin(s*.8)*.4,e.rotation.y=Math.sin(s*.2)*.8})}function Of(i,e=5){let t=new Oe;t.position.copy(i);let n=kt(21),s=[];for(let r=0;r<e;r++){let a=new Oe;a.position.set((n()-.5)*3,0,(n()-.5)*3),a.rotation.y=n()*tn;let o=new Le;o.shape("ico1",0,.18,0,.18,.15,.32,15378612);for(let l=0;l<5;l++)for(let c of[-1,1])o.shape("cone",c*.13,.04,-.2+l*.1,.03,.12,.03,15775936,[Math.PI,0,c*.2]);o.shape("cone",.07,.36,-.15,.03,.14,.03,16041164),o.shape("cone",-.07,.36,-.15,.03,.14,.03,16041164),a.add(o.mesh(new ft({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.85,emissive:3805208,side:ti}))),t.add(a),s.push({p:a,sp:.05+n()*.05})}return t.scale.setScalar(1.5),nn("seapig",t,2,!1,(r,a)=>{for(let o of s)o.p.translateZ(-o.sp*a),o.p.rotation.y+=Math.sin(r*.3+o.sp*40)*a*.1})}function Bf(i){let e=new Oe;e.position.copy(i);let t=new Le;t.shape("ico1",0,0,0,.45,.4,.5,2761760,0,.12),t.shape("cone",0,-.02,.6,.18,.45,.12,2367002,[Math.PI/2,0,0]),t.tri(De(0,0,.8),De(0,.25,1.05),De(0,-.25,1.05),3156002);for(let a=0;a<9;a++){let o=-.9+a*.22;t.shape("cone",Math.sin(o)*.36,-.08,-.38+Math.abs(Math.sin(o))*.15,.025,.14,.025,15261904,[0,0,Math.PI]),t.shape("cone",Math.sin(o)*.33,-.28,-.36+Math.abs(Math.sin(o))*.15,.025,.12,.025,15261904)}t.shape("ico",0,-.18,-.36,.3,.08,.06,656902),t.shape("ico",.2,.15,-.3,.04,.04,.04,11583680),t.shape("ico",-.2,.15,-.3,.04,.04,.04,11583680),t.beam(De(0,.38,-.15),De(0,.72,-.45),.03,3813416),t.beam(De(0,.72,-.45),De(0,.62,-.72),.025,3813416),e.add(t.mesh(At));let n=new Fe(new Nt(.08,0),ei(11532031));n.position.set(0,.58,-.76),e.add(n);let s=new Fe(new Nt(.2,1),new et({color:6280959,transparent:!0,opacity:.25,blending:Ut,depthWrite:!1}));s.position.copy(n.position),e.add(s);let r=new Fn(8382207,.8,4,1.5);return r.position.copy(n.position),e.add(r),e.scale.setScalar(1.6),nn("angler",e,1,!0,a=>{let o=.7+.3*Math.sin(a*2.7);s.scale.setScalar(o),r.intensity=.6*o,e.position.y=i.y+Math.sin(a*.5)*.2,e.rotation.y=Math.sin(a*.17)*.5})}function zf(i,e=34,t=31){let n=new Oe;n.position.copy(i);let s=kt(t),r=new Le,a=new Le;for(let l=0;l<e;l++){let c=s()*tn,u=Math.sqrt(s())*1.6,p=Math.cos(c)*u,d=Math.sin(c)*u,f=.8+s()*1.8,m=(s()-.5)*.4;r.shape("cyl",p,f/2,d,.06,f,.06,15262418,[m,0,(s()-.5)*.4]),a.shape("ico",p+m*f*0,f+.08,d-Math.sin(m)*f*.5,.12,.2,.12,s()<.5?14164010:16726586)}n.add(r.mesh(At));let o=a.mesh(new ft({vertexColors:!0,flatShading:!0,emissive:4198416,side:ti}));return n.add(o),nn("tube",n,1.6,!1,l=>{o.rotation.z=Math.sin(l*.9)*.02,o.position.x=Math.sin(l*.9)*.05})}function kf(i,e=40,t=41){let n=new Oe;n.position.copy(i);let s=kt(t),r=new Le;for(let a=0;a<e;a++){let o=s()*tn,l=s()*2.4,c=.9-l*.15,u=Math.cos(o)*c,p=Math.sin(o)*c,d=-o,f=new Oe;r.shape("ico",u,l,p,.09,.05,.13,15920352,[0,d,0]);for(let m of[-1,1])r.beam(De(u,l,p),De(u+Math.cos(o+m*.9)*.2,l+.03,p+Math.sin(o+m*.9)*.2),.03,16052456)}return n.add(r.mesh(At)),nn("squat",n,1.3,!1)}function Hf(i,e=16,t=51){let n=new Oe;n.position.copy(i);let s=kt(t),r=new Le;for(let a=0;a<e;a++){let o=(s()-.5)*1.6,l=(s()-.5)*1.6;for(let c=0;c<3;c++)r.shape("ico",o+c*.03,.08+c*.07,l,.12-c*.03,.08,.12-c*.03,c%2?2763824:3948356);r.shape("ico",o-.08,.03,l,.1,.04,.08,4865076)}return n.add(r.mesh(new ft({vertexColors:!0,flatShading:!0,metalness:.4,roughness:.35,side:ti}))),nn("scaly",n,1,!1)}function cc(i,e=0){let t=new Oe;t.position.copy(i),t.rotation.y=e;let n=new Le;for(let s=0;s<8;s++){let r=.32-Math.abs(s-3.5)*.03;n.shape("dome",0,0,-.35+s*.1,r,.16,.08,s%2?13154464:12101774)}n.shape("dome",0,0,-.45,.22,.12,.1,11575432),n.shape("ico",.12,.06,-.5,.04,.03,.03,1710618),n.shape("ico",-.12,.06,-.5,.04,.03,.03,1710618);for(let s of[-1,1]){n.beam(De(s*.08,.04,-.5),De(s*.35,.02,-.85),.02,11049088);for(let r=0;r<7;r++)n.beam(De(s*.25,0,-.3+r*.1),De(s*.36,-.08,-.3+r*.1),.025,11049088)}return n.tri(De(0,.02,.45),De(.2,0,.62),De(-.2,0,.62),11049086),t.add(n.mesh(At)),t.scale.setScalar(1.7),nn("isopod",t,1,!1,(s,r)=>{t.translateZ(-.05*r),t.rotation.y+=Math.sin(s*.2+e)*r*.05})}function Zh(i){let e=new Oe;e.position.copy(i);let t=new Le;t.shape("ico1",0,0,-.1,.18,.17,.22,15911116),t.shape("cone",0,0,.3,.12,.6,.09,15777988,[Math.PI/2,0,0]),t.shape("ico",.08,.06,-.26,.03,.03,.03,2105376),t.shape("ico",-.08,.06,-.26,.03,.03,.03,2105376);let n=t.mesh(new ft({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.78,emissive:4202536,side:ti,depthWrite:!1}));return e.add(n),e.scale.setScalar(2),nn("snailfish",e,.8,!1,s=>{n.rotation.y=Math.sin(s*2.2)*.15,e.position.y=i.y+Math.sin(s*.6)*.3})}var oc=[6,13,20,27,34];function Gf(){let t=new Oe,n=11569722,s=3421754,r=2237482,a=[],o=[];for(let y=0;y<42;y++){let T=new Oe,S=new Le,L=y/42,P=.75*(1-L*.75)+.12;S.shape("cyl",0,0,0,P,.95*.8,P,y%2?s:r,[Math.PI/2,0,0]),S.shape("cyl",0,0,.95*.42,P*1.1,.08,P*1.1,n,[Math.PI/2,0,0]),S.tri(De(0,P,-.3),De(0,P+.45*(1-L*.6),.1),De(0,P,.35),n);for(let b of[-1,1])S.shape("ico",b*P*.95,0,0,.06,.06,.06,n);if(y===41&&S.tri(De(0,0,0),De(0,1,.9),De(0,-.6,.8),n),y===3||y===17)for(let b of[-1,1])S.beam(De(b*P,-P*.3,0),De(b*(P+.6),-P-.3,.2),.12,s),S.shape("cone",b*(P+.65),-P-.4,.15,.12,.3,.12,n,[0,0,Math.PI]);if(T.add(S.mesh(At)),oc.indexOf(y)>=0){let b=new et({color:16752688}),B=new Oe,O=new Le;O.shape("cyl",0,0,0,P*1.15,.22,P*1.15,16777215,[0,0,Math.PI/2]);for(let z=0;z<10;z++){let h=z/10*tn;O.box(0,Math.cos(h)*P*1.3,Math.sin(h)*P*1.3,.2,.2,.2,16777215,[h,0,0])}B.add(O.mesh(b)),T.add(B),T.userData.gear=B,o.push(b)}t.add(T),a.push(T)}let l=new Oe,c=new Le;c.box(0,.15,-.6,1.3,.7,1.6,s),c.box(0,.35,-1.3,.9,.35,.8,r),c.box(0,.62,-.4,1.1,.14,1.2,n);for(let y of[-1,1])c.beam(De(y*.45,.6,-.3),De(y*.9,1.5,.7),.16,n),c.beam(De(y*.9,1.5,.7),De(y*1.1,1.9,1.3),.1,n),c.beam(De(y*.6,.1,-1.6),De(y*1.4,-.1,-1.2),.05,n);for(let y=0;y<6;y++)c.shape("cone",-.45+y*.18,-.25,-1.55,.06,.25,.06,15261896,[Math.PI,0,0]);l.add(c.mesh(At));let u=new et({color:4198416});for(let y of[-1,1]){let T=new Fe(new Nt(.16,0),u);T.position.set(y*.55,.42,-1.05),l.add(T)}let p=new Oe;p.position.set(0,-.15,-.1);let d=new Le;d.box(0,-.15,-.8,1.1,.25,1.6,r);for(let y=0;y<6;y++)d.shape("cone",-.42+y*.17,.05,-1.5,.06,.25,.06,15261896);p.add(d.mesh(At)),l.add(p);let f=new Fe(new Nt(.4,1),new et({color:16736288,transparent:!0,opacity:0,blending:Ut,depthWrite:!1}));f.position.set(0,-.15,-.9),l.add(f),l.scale.setScalar(1.35),t.add(l);let m=new lc(900),M=nn("dragon",t,2.2,!1);Object.assign(M,{parts:a,head:l,jaw:p,eyeM:u,mouthGlow:f,trail:m,jointMats:o,segLen:.95,N:42,alive:[!0,!0,!0,!0,!0],open:[!1,!1,!1,!1,!1],jhp:[2,2,2,2,2],awake:0,hp:5,dead:!1});let x=new Mt,g=new Mt;return M.place=(y,T)=>{m.push(y),l.position.copy(y),bs(l,T);for(let S=0;S<42;S++)m.sample((S+1.3)*.95,x,g),a[S].position.copy(x),bs(a[S],g,Math.sin(S*.5)*.05)},M.jointPos=y=>a[oc[y]].getWorldPosition(new Mt),M.at=()=>l.getWorldPosition(new Mt),M.update=(y,T)=>{let S=M.awake;u.color.setRGB(.25+S*1.2,.06+S*.12,.05);for(let L=0;L<5;L++){let P=M.alive[L],_=P&&M.open[L],b=P?_?.9+S*(.7+.5*Math.sin(y*9+L)):.12+S*.18:.04;o[L].color.setRGB(b*1,b*(_?.62:.5),b*(_?.15:.2));let B=a[oc[L]].userData.gear;if(B){P&&(B.rotation.x+=T*S*(_?7:2)*(L%2?1:-1));let O=_?1.28:1;B.scale.y+=(O-B.scale.y)*Math.min(1,T*8),B.scale.z=B.scale.y}}},M}var ws=G,Sn=Math.PI*2,xe=(i,e,t)=>new ws(i,e,t),Vf=new ws(0,1,0),Es=class{constructor(e,t=600){this.curve=new er(e,!1,"centripetal"),this.n=t,this.P=[],this.T=[],this.Rt=[],this.U=[],this.S=[0];for(let n=0;n<=t;n++){let s=n/t,r=this.curve.getPointAt(s),a=this.curve.getTangentAt(s).normalize(),o=new ws().crossVectors(a,Vf).normalize(),l=new ws().crossVectors(o,a).normalize();this.P.push(r),this.T.push(a),this.Rt.push(o),this.U.push(l),n&&this.S.push(this.S[n-1]+r.distanceTo(this.P[n-1]))}this.len=this.S[t]}nearest(e,t=-1){let n=0,s=1/0,r=t<0?0:Math.max(0,t-30),a=t<0?this.n:Math.min(this.n,t+30);for(let o=r;o<=a;o++){let l=this.P[o].distanceToSquared(e);l<s&&(s=l,n=o)}return n}frame(e){let t=Math.max(0,Math.min(this.n,e*this.n)),n=Math.min(this.n-1,Math.floor(t)),s=t-n;return{p:this.P[n].clone().lerp(this.P[n+1],s),t:this.T[n].clone().lerp(this.T[n+1],s).normalize(),r:this.Rt[n].clone().lerp(this.Rt[n+1],s).normalize(),u:this.U[n].clone().lerp(this.U[n+1],s).normalize()}}at(e,t=0,n=0){let s=this.frame(e);return s.p.addScaledVector(s.r,t).addScaledVector(s.u,n)}uOfS(e){e=Math.max(0,Math.min(this.len,e));let t=0,n=this.n;for(;n-t>1;){let r=t+n>>1;this.S[r]<e?t=r:n=r}let s=(e-this.S[t])/Math.max(1e-6,this.S[n]-this.S[t]);return(t+s)/this.n}};function ka(i,e){let{w:t,h:n,top:s,seed:r=1,open:a=!1,colFloor:o,colWall:l,colTop:c,step:u=3}=e,p=new Le,d=22,f=[],m=Math.ceil(i.len/u);for(let M=0;M<=m;M++){let x=M/m,g=i.frame(x),y=typeof t=="function"?t(x):t,T=typeof n=="function"?n(x):n,S=typeof s=="function"?s(x):s,L=[];for(let P=0;P<d;P++){let _=P/d*Sn-Math.PI/2,b=Math.sin(_),B=-Math.cos(_),O=1+.32*_r(M*.11+r,P*.6+r*3,3)+(B<0?.04:.18*_r(M*.05,P*.3+9,2)),z=b*y*O,h=B<0?B*T:B*S*O;B<-.55&&(h=-T*(1+.12*_r(M*.2+3,P+r,2))-(Math.abs(b)>.5?.6:0),z*=1.08),L.push(g.p.clone().addScaledVector(g.r,z).addScaledVector(g.u,h))}f.push({ring:L,c:g.p})}for(let M=0;M<f.length-1;M++){let x=f[M].ring,g=f[M+1].ring;for(let y=0;y<d;y++){let T=(y+1)%d,S=(y+.5)/d*Sn-Math.PI/2,L=-Math.cos(S);if(a&&L>.15)continue;let P=_r(M*.3,y*.9+r,2),_=new Be(L<-.6?o:L>.5?c:l).multiplyScalar(.75+P*.5);p.quad(x[y],g[y],g[T],x[T],_)}}return p.mesh(Ct({side:yt,roughness:.95}))}function Ts(i,e,t,n,s){for(let r=0;r<t;r++){let a=n.u0+e()*(n.u1-n.u0),o=e()<.5?-1:1,l=o*(n.lmin+e()*(n.lmax-n.lmin));s(i.at(a,l,-n.h),a,l,o)}}function Ha(i,e,t,n,s){i.shape("ico",e.x,e.y,e.z,n*(.8+t()*.6),n*(.5+t()*.6),n*(.8+t()*.6),s,[t(),t()*Sn,t()],.15)}function Jh(i,e,t,n,s,r,a,o,l=0,c=1){let u=new Le;for(let p=0;p<t;p++){let d=l+(p+e()*.8)/t*(c-l),f=e()<.5?-1:1,m=f*(n+e()*(s-n)),M=i.frame(d),x=(r+a)*(.5+e()*.5),g=4+Math.floor(e()*3);for(let y=0;y<g;y++){let T=y/g,S=(1.6+e()*.9)*(1-T*.45),L=M.p.clone().addScaledVector(M.r,m+f*T*.8).addScaledVector(M.u,-r+T*x+x/g/2);u.shape("ico",L.x,L.y,L.z,S,x/g*.75,S,new Be(o).multiplyScalar(.8+e()*.4).getHex(),[e(),e()*Sn,e()],.25)}}return u.mesh(Ct({side:yt}))}function Kh(i,e,t,n,s,r,a=0,o=1){let l=new Le;for(let c=0;c<t;c++){let u=a+e()*(o-a),p=e()<.5?-1:1,d=-r*.9+e()*r*1.6,f=i.at(u,p*(s*(.9+e()*.12)),d),m=.09+e()*.12,M=n[Math.floor(e()*n.length)];if(l.shape("ico",f.x,f.y,f.z,m,m,m,M),e()<.4)for(let x=0;x<3;x++)l.shape("ico",f.x+(e()-.5)*.6,f.y+(e()-.5)*.6,f.z+(e()-.5)*.6,m*.6,m*.6,m*.6,M)}return l.mesh(ei(16777215,{vertexColors:!0}))}var dv=(()=>{let i=new An(.22,.22,.04,10);return i.scale(1,1,1.6),i.rotateX(Math.PI/2),i})(),fv=new ft({color:16764746,emissive:9067024,emissiveIntensity:.6,roughness:.35,metalness:.2,flatShading:!0});function Ga(i){let e=new Fe(dv,fv);return e.position.copy(i),e.userData.taken=!1,e}function yr(i,e,t){let n=new Oe;return n.visible=!1,Object.assign({id:i,y:e,group:n,creatures:[],coins:[],targets:[],fog:0,fogD:.03,hemi:[2241348,0,.2],spawn:null},t,{group:n})}function pv(i){let e=new Es([xe(0,-14,30),xe(0,-16,-20),xe(10,-22,-75),xe(-6,-30,-130),xe(4,-42,-185),xe(14,-55,-230),xe(8,-68,-270)]),t=yr(1,-14,{path:e,w:22,h:9,top:40,fog:1007494,fogD:.021,hemi:[9427199,1722970,1.5],surface:-3}),n=kt(11);t.group.add(ka(e,{w:26,h:g=>9+g*4,top:30,seed:2,open:!0,colFloor:14206874,colWall:7309946,colTop:5929586}));let s=new Mn(700,700,40,40).rotateX(Math.PI/2),r=s.attributes.position;for(let g=0;g<r.count;g++)r.setY(g,Math.sin(r.getX(g)*.15)*.3+Math.cos(r.getZ(g)*.12)*.3);s.computeVertexNormals();let a=new Fe(s,new et({color:12579583,transparent:!0,opacity:.9,side:yt}));a.position.set(0,0,-120),t.group.add(a);let o=new et({color:10479359,transparent:!0,opacity:.04,blending:Ut,depthWrite:!1,side:yt,fog:!1});for(let g=0;g<22;g++){let y=n(),T=e.at(y,(n()-.5)*40,0),S=new Fe(new An(.6+n()*1.2,2.5+n()*3,80,6,1,!0),o);S.position.set(T.x,-40,T.z),S.rotation.z=.25,S.rotation.x=.1,t.group.add(S)}let l=new Le;Ts(e,n,140,{u0:0,u1:1,lmin:4,lmax:24,h:9.5},g=>Ha(l,g,n,1.4,[8030842,9076848,6978164][Math.floor(n()*3)]));let c=[16743018,16756842,13134552,16769146,7002312];Ts(e,n,200,{u0:0,u1:.85,lmin:3,lmax:22,h:9.2},g=>{let y=c[Math.floor(n()*c.length)],T=n();if(T<.35)for(let S=0;S<5;S++)l.shape("cyl",g.x+(n()-.5)*.6,g.y+.4+n()*.4,g.z+(n()-.5)*.6,.06,.8+n()*.6,.06,y,[(n()-.5)*.6,0,(n()-.5)*.6]);else if(T<.6)l.shape("ico1",g.x,g.y+.3,g.z,.7+n()*.5,.5,.7+n()*.5,y,0,.2);else if(T<.8)l.orientedBox(g.clone().add(xe(0,.9,0)),new ws(Math.cos(T*9),0,Math.sin(T*9)),Vf,new ws(-Math.sin(T*9),0,Math.cos(T*9)),1.6,1.6,.04,y);else for(let S=0;S<9;S++)l.shape("cone",g.x+(n()-.5)*1.2,g.y+.6,g.z+(n()-.5)*1.2,.05,1.3+n(),.05,5212730)}),t.group.add(l.mesh(Ct({side:yt})));let u=new Le,p=e.frame(.985);for(let g=-6;g<=6;g++){let y=p.p.clone().addScaledVector(p.r,g*5).addScaledVector(p.u,-11);u.shape("ico",y.x,y.y-4,y.z,4,6,4,4872794,[0,g,0],.2)}t.group.add(u.mesh(Ct()));let d=new Fe(new Mn(140,80),new et({color:134168,fog:!1})),f=e.at(1,0,-14);d.position.copy(f).addScaledVector(e.frame(1).t,18),d.rotation.x=-Math.PI/2,t.group.add(d);for(let g=0;g<14;g++)t.creatures.push(Tf(e.at(.08+n()*.35,(n()-.5)*22,-2+n()*8),g+1));let m=Af(e.at(.42,-6,1));t.creatures.push(m);let M=Rf(e.at(.25,6,5));M.flyAt=.2,t.creatures.push(M);let x=Cf(e.at(.6,-4,4));x.flyAt=.55,t.creatures.push(x);for(let g=0;g<26;g++){let y=.06+g*.035;t.coins.push(Ga(e.at(y,Math.sin(g*.7)*5,-1.5+Math.cos(g*.5)*2)))}return t.spawn={u:.01,yaw:Math.PI},t}function mv(){let i=new Es([xe(0,-985,20),xe(0,-990,-30),xe(-8,-998,-80),xe(6,-1008,-135),xe(0,-1015,-180),xe(-10,-1025,-230),xe(-4,-1040,-275)]),e=yr(2,-1e3,{path:i,w:9,h:6,top:13,fog:666698,fogD:.03,hemi:[2775690,660512,2.8]}),t=kt(22);e.group.add(ka(i,{w:10,h:6.5,top:14,seed:5,colFloor:5662842,colWall:4083812,colTop:2240060}));let n=new Le;Ts(i,t,120,{u0:0,u1:1,lmin:1.5,lmax:9,h:6.6},p=>Ha(n,p,t,.9,4872296)),Ts(i,t,50,{u0:0,u1:1,lmin:2,lmax:8,h:6.6},p=>{for(let d=0;d<3;d++)n.shape("cone",p.x+d*.2,p.y+.6,p.z,.08,1.2+t(),.08,13154464)}),e.group.add(n.mesh(Ct({side:yt})));let s=500,r=new Float32Array(s*3);for(let p=0;p<s;p++){let d=i.at(t(),(t()-.5)*18,(t()-.3)*14);r.set([d.x,d.y,d.z],p*3)}let a=new vt;a.setAttribute("position",new ln(r,3)),e.group.add(new Ci(a,new hi({color:7325951,size:.09,transparent:!0,opacity:.8,blending:Ut,depthWrite:!1}))),e.creatures.push(qh(i.at(.22,2,2))),e.creatures.push(qh(i.at(.75,-2,3),120,7)),e.curtainU=.5;let o=i.frame(e.curtainU);o.p.addScaledVector(o.u,-1);let l=If(o,20,16);e.curtain=l,e.creatures.push(l);let c=Pf(i.at(.44,3,2));e.barreleye=c,e.creatures.push(c);let u=Lf();u.event="window",e.frill=u,e.creatures.push(u),u.obj.visible=!1;for(let p=0;p<6;p++)e.coins.push(Ga(i.at(.1+p*.14,p%2?3:-3,1)));return e.spawn={u:.02,yaw:Math.PI},e}function gv(){let i=new Es([xe(0,-2985,30),xe(0,-2990,-20),xe(6,-2996,-70),xe(-4,-3002,-120),xe(-2,-3006,-170),xe(8,-3010,-215),xe(2,-3016,-262),xe(-6,-3022,-310),xe(0,-3030,-350)]),e=yr(3,-3e3,{path:i,w:11,h:7,top:16,fog:467002,fogD:.03,hemi:[3430526,790552,2.6],quiet:!0}),t=kt(33);e.group.add(ka(i,{w:12,h:7.5,top:17,seed:8,colFloor:6184550,colWall:4474970,colTop:2237484}));let n=new Le;Ts(i,t,140,{u0:0,u1:1,lmin:2,lmax:11,h:7.6},d=>Ha(n,d,t,1.1,5395550));{let d=i.at(.12,5,-7.4),f=i.frame(.12).t;for(let m=0;m<9;m++){let M=d.clone().addScaledVector(f,m*1.1-4.4);for(let x of[-1,1]){let g=M.clone(),y=M.clone().add(xe(x*1.6,1.6,0)),T=M.clone().add(xe(x*2.2,.1,0));n.beam(g,y,.14,15261900),n.beam(y,T,.12,15261900)}}n.beam(d.clone().addScaledVector(f,-6),d.clone().addScaledVector(f,6),.3,14537918),n.shape("ico",d.x-f.x*8,d.y+.3,d.z-f.z*8,1.4,.8,2.2,14735556)}e.group.add(n.mesh(Ct({side:yt}))),e.group.add(Kh(i,t,260,[4184264,5941503,10124031],12,7)),e.group.add(Jh(i,t,34,9.8,11.5,7.5,12,4869724));let s=i.at(.58,-8.2,-3.5),r=i.at(.36,-9.5,-2.5),a=i.frame(.58),o=a.r.clone().multiplyScalar(.85).add(a.t.clone().multiplyScalar(-.35)).add(a.u.clone().multiplyScalar(.25)).normalize(),l=[],c=(d,f,m,M,x,g,y)=>{let T=i.at(d,m,M),S=i.at(f,x,g),L=i.at((d+f)/2,(m+x)/2*.3,y);l.push([T,L,S])};c(.6,.64,-9,-6,11,-7,-1),c(.62,.69,-9,-5,11,-4,7.5),c(.64,.75,-10,9,11,-7,2.5),c(.63,.82,-9,-6,12,-6,.5),c(.6,.88,-9,-5,12,4,8);let u=Uf({head:s,back:r,eyeDir:o,arms:l});e.giant=u,e.creatures.push(u),e.eyeU=.58,e.creatures.push(Ff(i.at(.08,-4,-4))),e.creatures.push(Of(i.at(.2,3,-7.5)));let p=Df();p.wander={u:.26,l:4,h:2,rx:5,ry:1.5,sp:.35},e.creatures.push(p),e.creatures.push(Bf(i.at(.92,3,1)));for(let d=0;d<5;d++)e.coins.push(Ga(i.at(.05+d*.06,d%2?4:-2,-4)));return e.checkpoints=[.02,.3,.6],e.spawn={u:.02,yaw:Math.PI},e}function xv(){let i=new Es([xe(0,-4485,20),xe(0,-4490,-30),xe(-6,-4496,-80),xe(4,-4502,-130),xe(0,-4508,-180),xe(-6,-4514,-230),xe(0,-4522,-270)]),e=yr(4,-4500,{path:i,w:10,h:6,top:15,fog:2757644,fogD:.028,hemi:[8014904,3805704,2.4]}),t=kt(44);e.group.add(ka(i,{w:11,h:6.5,top:16,seed:12,colFloor:6180934,colWall:4865078,colTop:2234904}));let n=new Le,s=new Le;Ts(i,t,100,{u0:0,u1:1,lmin:2,lmax:10,h:6.6},u=>Ha(n,u,t,1,4865592)),e.chimneys=[];let r=(u,p,d)=>{let f=i.at(u,p,-6.6);for(let M=0;M<7;M++){let x=M/7,g=1.6*(1-x*.6);n.shape("cyl6",f.x+Math.sin(M)*.15,f.y+x*d+d/14,f.z+Math.cos(M)*.15,g,d/7+.1,g,M%2?3813936:4865592,[0,M,0],.15)}for(let M=0;M<6;M++){let x=M*1.1;s.shape("ico",f.x+Math.cos(x)*1.4,f.y+.3+M*.5,f.z+Math.sin(x)*1.4,.15,.4,.15,16738848)}let m=f.clone().add(xe(0,d+.5,0));e.chimneys.push({base:f,top:m,H:d})};[[.12,7,9],[.22,8,12],[.33,6.5,10],[.45,7,14],[.56,8,9],[.68,6.8,12],[.8,7.5,11],[.3,-8,7],[.62,-8.5,8]].forEach(([u,p,d])=>r(u,p,d)),e.group.add(n.mesh(Ct({side:yt}))),e.group.add(s.mesh(ei(16777215,{vertexColors:!0}))),e.group.add(Kh(i,t,140,[16747072,16760928],11,6)),e.group.add(Jh(i,t,22,9,10.5,6.5,11,4865078));let a=new Nt(1,0),o=new ft({color:1709588,transparent:!0,opacity:.55,flatShading:!0,depthWrite:!1,emissive:2755072,emissiveIntensity:.3}),l=new qi(a,o,e.chimneys.length*10);l.frustumCulled=!1,e.group.add(l),e.puffs=l;for(let[u,p]of[[1,"tube"],[3,"tube"],[3,"squat"],[5,"scaly"],[6,"tube"],[2,"squat"]]){let d=e.chimneys[u],f=d.base.clone().add(xe(-2.2,0,.5));e.creatures.push(p==="tube"?zf(f,30,u*7):p==="squat"?kf(d.base.clone().add(xe(0,.5,0)),40,u*3):Hf(f,16,u))}let c=Nf();c.obj.visible=!1,e.sleeper=c,e.creatures.push(c),e.alarmU=.45;for(let u=0;u<5;u++)e.coins.push(Ga(i.at(.1+u*.17,u%2?-3:1,-3)));return e.spawn={u:.02,yaw:Math.PI},e}var _v=[(i,e)=>{i.beginPath(),i.arc(0,-e*.3,e*.12,0,Sn),i.fill(),i.beginPath(),i.moveTo(0,-e*.2),i.quadraticCurveTo(-e*.1,e*.1,0,e*.3),i.lineWidth=e*.08,i.stroke(),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(-e*.5,-e*.5,-e*.75,-e*.1),i.quadraticCurveTo(-e*.4,-e*.1,0,e*.05),i.fill(),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(e*.5,-e*.5,e*.75,-e*.1),i.quadraticCurveTo(e*.4,-e*.1,0,e*.05),i.fill(),i.beginPath(),i.moveTo(e*.1,-e*.32),i.lineTo(e*.4,-e*.28),i.stroke()},(i,e)=>{i.beginPath(),i.ellipse(0,0,e*.42,e*.32,0,0,Sn),i.fill(),i.beginPath(),i.arc(e*.55,0,e*.11,0,Sn),i.fill();for(let[t,n]of[[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]])i.beginPath(),i.ellipse(t*e,n*e*1.1,e*.12,e*.07,.5,0,Sn),i.fill();i.strokeStyle="rgba(40,20,0,0.6)",i.lineWidth=e*.03,i.beginPath();for(let t=0;t<6;t++){let n=t/6*Sn;i.lineTo(Math.cos(n)*e*.16,Math.sin(n)*e*.13)}i.closePath(),i.stroke()},(i,e)=>{i.fillRect(-e*.05,e*.1,e*.1,e*.4);for(let[t,n]of[[-.35,.3],[-.12,.5],[.12,.65]])i.beginPath(),i.ellipse(0,t*e,n*e,e*.12,0,0,Sn),i.fill()},(i,e)=>{i.lineWidth=e*.08;for(let t=0;t<3;t++)i.beginPath(),i.arc(0,e*(.35-t*0),e*(.22+t*.15),Math.PI,Sn),i.stroke();i.beginPath(),i.arc(0,e*.35,e*.08,0,Sn),i.fill()}];function $h(i,e="#2a1a0a",t="#ffd76a"){return Ba(128,128,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=t,n.lineWidth=6,n.strokeRect(8,8,s-16,r-16),n.translate(64,64),n.fillStyle=t,n.strokeStyle=t,_v[i](n,90)},!1)}function vv(i,e){let t=new Oe,n=new Le,s=30,r=[4863012,5652524,4074526],a=6973016,o=_=>{let b=(_+s/2)/s,B=4.2*Math.sin(Math.PI*Math.min(1,.15+b*.95))+.4,O=4.2+(b<.2?(.2-b)*18:0)+(b>.85?(b-.85)*10:0);return{half:B,deck:O,keel:0}},l=24,c=6,u=[];for(let _=0;_<=l;_++){let b=-s/2+_/l*s,B=o(b),O=[];for(let z=0;z<=c;z++){let h=z/c*Math.PI/2;O.push({y:B.keel+(1-Math.cos(h))*B.deck,z:Math.sin(h)*B.half*(.55+.45*(z/c))})}u.push({x:b,row:O})}for(let _=0;_<l;_++)for(let b=0;b<c;b++)for(let B of[-1,1]){let O=u[_].row[b],z=u[_+1].row[b],h=u[_+1].row[b+1],R=u[_].row[b+1],I=b<1?a:r[(_+b)%3];n.quad(xe(u[_].x,O.y,B*O.z),xe(u[_+1].x,z.y,B*z.z),xe(u[_+1].x,h.y,B*h.z),xe(u[_].x,R.y,B*R.z),I)}for(let _=0;_<l;_++){let b=u[_],B=u[_+1],O=b.row[c],z=B.row[c];n.quad(xe(b.x,O.y-.4,-O.z),xe(B.x,z.y-.4,-z.z),xe(B.x,z.y-.4,z.z),xe(b.x,O.y-.4,O.z),5916210)}n.box(10,6.2,0,7,3,6.5,3811868),n.box(10,7.9,0,7.6,.4,7.2,2760212),n.box(15.6,2.5,0,.5,5,3.2,3811868,[0,0,-.15]),n.beam(xe(-15,5.5,0),xe(-21,9.5,0),.35,3811868),n.shape("cyl",-1,13,0,.45,18,.45,3811868),n.box(-1,19.5,0,.4,.4,12,3811868);for(let _=0;_<9;_++){let b=-5+_*1.25,B=4+_*7%5;n.box(-.9,19.3-B/2,b,.06,B,1.1,_%2?13155488:11576456)}for(let _ of[-4,4])n.beam(xe(-1,19,0),xe(-8,5.5,_),.06,2760728);for(let _=0;_<14;_++)n.shape("ico",-s/2+_*2.3,.1,(_%2?1:-1)*4.6,2.2,1,1.6,a,[0,_,0],.2);t.add(n.mesh(Ct({side:yt})));let p=[-10,-2.5,8.5];i.carvings=p.map((_,b)=>{let B=o(_),O=B.half*.97+.12,z=3,h=new Fe(new Mn(1.7,1.7),new ft({map:$h(e[b]),roughness:.35,metalness:.1,emissive:16760896,emissiveMap:$h(e[b],"#000","#ffd76a"),emissiveIntensity:0}));return h.position.set(_,z,O),h.rotation.y=-.05,t.add(h),{mesh:h,sym:e[b],k:b,seen:!1}});let d=3.2,f=o(d),m=f.half*.97+.15,M=new Oe;M.position.set(d-1.3,2.4,m);let x=new Le;x.box(1.3,0,0,2.6,2.6,.2,3022868);for(let _=0;_<4;_++)x.box(1.3,-1+_*.66,.12,2.5,.1,.06,9071146);M.add(x.mesh(Ct())),t.add(M);let g=new Fe(new Mn(2.5,2.5),new et({color:328450}));g.position.set(d,2.4,m-.05),t.add(g);let y=new Oe;y.position.set(d,1.6,m-.8);{let _=new Le;_.box(0,0,0,1.2,.8,.8,5911576),_.box(0,.45,0,1.25,.18,.85,4860434);for(let b of[-.45,0,.45])_.box(b,.1,0,.08,1,.86,13936192);y.add(_.mesh(Ct()))}y.visible=!1,t.add(y);let T=6,S=o(T).half*.97+.18,L=new Le;L.box(T,2.6,S-.05,2.6,1.2,.12,2763304),L.box(T,3.25,S,2.7,.12,.15,9071146),L.box(T,1.95,S,2.7,.12,.15,9071146),t.add(L.mesh(Ct()));let P=[0,1,2,3].map(_=>$h(_,"#1a1208","#e8c060"));return i.dials=[0,1,2].map(_=>{let b=new Oe;b.position.set(T-.85+_*.85,2.6,S+.06);let B=new Le;B.shape("cyl",0,0,0,.38,.12,.38,9071146,[Math.PI/2,0,0]),b.add(B.mesh(Ct()));let O=new Fe(new Mn(.55,.55),new ft({map:P[0],emissive:16777215,emissiveMap:P[0],emissiveIntensity:.25,roughness:.5}));return O.position.z=.07,b.add(O),t.add(b),{group:b,face:O,k:_}}),i.symTexs=P,i.door=M,i.chest=y,t.position.set(0,-6100,0),t.rotation.z=.05,t.rotation.y=0,t}function yv(i){let e=yr(5,-6100,{path:null,arena:{c:xe(0,-6100,0),r:46,floor:-6099.2,top:-6062},fog:530990,fogD:.026,hemi:[3428460,790036,2.4]}),t=kt(55),n=new Qt(80,40,0,Sn);n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let p=0;p<s.count;p++){let d=s.getX(p),f=s.getZ(p),m=Math.hypot(d,f);s.setY(p,_r(d*.05+3,f*.05,3)*2.4+Math.max(0,m-40)*.6)}let r=new Fe(n.toNonIndexed(),new ft({color:5921362,flatShading:!0,roughness:1}));r.geometry.computeVertexNormals(),r.position.set(0,-6101,0),e.group.add(r);let a=new Le;for(let p=0;p<70;p++){let d=t()*Sn,f=16+t()*50;a.shape("ico",Math.cos(d)*f,-6100.5,Math.sin(d)*f,1+t()*2.5,.6+t()*2,1+t()*2.5,3815990,[t(),t(),t()],.2)}for(let p=0;p<30;p++){let d=p/30*Sn,f=62+t()*10;a.shape("ico",Math.cos(d)*f,-6085,Math.sin(d)*f,10,26,10,2237482,[0,d,0],.2)}e.group.add(a.mesh(Ct()));for(let p=0;p<8;p++){let d=.9+t()*1.3,f=9+t()*18;e.coins.push(Ga(xe(Math.cos(d)*f,-6098.5+t(),Math.sin(d)*f)))}e.order=i,e.ship=vv(e,i),e.group.add(e.ship);let o=Gf();e.dragon=o,e.creatures.push(o);let l=xe(-1,-6100,0);for(let p=300;p>=0;p--){let d=p*.11,f=4+p*.045;o.trail.push(xe(l.x+Math.cos(d)*1.4,l.y+f,l.z+Math.sin(d)*1.4))}let c=xe(l.x+1.6,l.y+18.5,l.z+2.2);o.place(c,xe(.3,-.3,1).normalize()),e.creatures.push(cc(xe(6,-6100.3,14),.4),cc(xe(-8,-6100.3,12),2.2),cc(xe(14,-6100.3,8),-1));let u=Zh(xe(7,-6097,10));return e.snail=u,e.creatures.push(u,Zh(xe(-4,-6096,15))),e.spawn={pos:xe(0,-6093,34),yaw:0},e}function Mv(){let i=new Es([xe(400,-6088,0),xe(400,-6084,-60),xe(412,-6066,-150),xe(392,-6040,-250),xe(404,-6004,-350),xe(398,-5960,-440),xe(386,-5910,-520),xe(400,-5860,-590),xe(410,-5800,-660),xe(400,-5730,-730),xe(400,-5650,-790)],900),e=yr(6,-6e3,{path:i,w:12,h:8,top:12,fog:467002,fogD:.024,hemi:[3430526,658966,2.8]}),t=kt(66);e.group.add(ka(i,{w:o=>13+(o>.55&&o<.85?Math.sin((o-.55)/.3*Math.PI)*9:0),h:9,top:13,seed:15,colFloor:5396578,colWall:3949136,colTop:2237998}));let n=new Le;Ts(i,t,150,{u0:0,u1:1,lmin:2,lmax:13,h:9.1},o=>Ha(n,o,t,1.3,4869720)),e.group.add(n.mesh(Ct({side:yt}))),e.group.add(Kh(i,t,420,[4184264,5941503],13,8)),e.group.add(Jh(i,t,40,11,13,9,10,3949136));let s=400,r=new Float32Array(s*3);for(let o=0;o<s;o++){let l=i.at(.4+t()*.6,(t()-.5)*22,(t()-.3)*16);r.set([l.x,l.y,l.z],o*3)}let a=new vt;return a.setAttribute("position",new ln(r,3)),e.group.add(new Ci(a,new hi({color:8376575,size:.1,transparent:!0,opacity:.8,blending:Ut,depthWrite:!1}))),e.holdU=.7,e.spawn={u:0,yaw:Math.PI},e}function Sv(){let i=new Oe;i.visible=!1;let e=-3e3,t=new Fe(new jt(900,24,12),new et({side:hn,fog:!1,vertexColors:!0}));{let d=t.geometry.attributes.position,f=[];for(let m=0;m<d.count;m++){let M=d.getY(m)/900,x=d.getZ(m)/900,g=new Be(2771578).lerp(new Be(16752752),Math.max(0,1-Math.max(0,M)*3.2)*Math.max(0,-x*.5+.6));M<0&&g.set(801370),f.push(g.r,g.g,g.b)}t.geometry.setAttribute("color",new je(f,3))}t.position.set(e,0,0),i.add(t);let n=new Fe(new Qt(30,24),new et({color:16769184,fog:!1}));n.position.set(e,40,-800),i.add(n);let s=new Mn(1600,1600,60,60).rotateX(-Math.PI/2),r=s.attributes.position;for(let d=0;d<r.count;d++)r.setY(d,Math.sin(r.getX(d)*.08)*.25+Math.cos(r.getZ(d)*.11+r.getX(d)*.03)*.3);let a=new Fe(s.toNonIndexed(),new ft({color:2779786,roughness:.3,flatShading:!0,side:yt,transparent:!0,opacity:.92}));a.geometry.computeVertexNormals(),a.position.set(e,0,0),i.add(a);let o=new Fe(new Mn(40,700),new et({color:16763024,transparent:!0,opacity:.35,blending:Ut,depthWrite:!1,fog:!1}));o.rotation.x=-Math.PI/2,o.position.set(e,.4,-380),i.add(o);let l=new Le;l.box(0,2,0,9,4,40,2763312),l.box(0,6,8,7,5,10,15262420),l.box(0,10,9,4,3,5,15262420),l.shape("cyl",0,14,9,.3,6,.3,2763312),l.box(0,5,-15,.5,8,.5,14174762),l.beam(xe(0,9,-15),xe(0,5,-22),.3,14174762);let c=l.mesh(Ct());c.position.set(e+30,-1,-170),c.rotation.y=1.1,i.add(c);let u=new es(16765104,1060928,1.6);i.add(u);let p=new sr(16763024,2.5);return p.position.set(e,60,-800),p.target.position.set(e,0,0),i.add(p,p.target),{group:i,pos:xe(e,-.12,30),yaw:0,fog:9083568,fogD:.0022}}function bv(){let i=new Oe;i.visible=!1;let e=xe(0,4e3,0);i.position.copy(e);let t=new Le,n=16,s=3.2,r=24,a=[3842256,2390440,1527930,930644,663608,464166,331032],o=new Le;for(let m=0;m<a.length;m++)o.box(0,r/2-(m+.5)*r/a.length,0,n,r/a.length,s,a[m]);let l=o.mesh(new ft({vertexColors:!0,transparent:!0,opacity:.78,roughness:.2,flatShading:!0,depthWrite:!1,emissive:530986,emissiveIntensity:.6}));i.add(l);let c=[[-8,12],[-6.5,9],[-5,5],[-3.6,0],[-3,-5],[-2.2,-9],[-1.2,-11.6],[1.2,-11.6],[2.4,-8],[3.4,-3],[4.5,2],[6,7],[7,10],[8,11]];for(let m=0;m<c.length-1;m++){let[M,x]=c[m],[g,y]=c[m+1],T=-r/2-.6;for(let S of[-s/2-.01,s/2+.01])t.quad(xe(M,x,S),xe(g,y,S),xe(g,T,S),xe(M,T,S),m%2?3814448:4866618);t.quad(xe(M,x,-s/2),xe(g,y,-s/2),xe(g,y,s/2),xe(M,x,s/2),6970960)}t.box(0,-r/2-1.2,0,n+1.4,1.2,s+1.4,5913122),t.box(0,-r/2-.5,0,n+.8,.3,s+.8,12095807);for(let m of[-n/2-.2,n/2+.2])for(let M of[-s/2-.2,s/2+.2])t.box(m,0,M,.25,r+.6,.25,12095807);t.box(0,r/2+.3,s/2+.2,n+.6,.25,.25,12095807),t.box(0,r/2+.3,-s/2-.2,n+.6,.25,.25,12095807);for(let m=0;m<=6;m++)t.box(n/2+.45,r/2-m*r/6,s/2+.2,.4,.06,.06,15262416);t.shape("ico",0,7.5,0,.5,.35,.8,16757322),t.box(0,7.9,0,.2,.25,.3,16757322),t.beam(xe(0,7.9,0),xe(0,12.2,0),.03,2236962);for(let m=0;m<5;m++)t.shape("ico1",-5+m*1.1,10+m%2*.8,.4,.25,.15,.25,14216959);t.shape("ico1",3.2,-1.2,0,1.6,.55,.6,9054768,[0,0,.25]),t.shape("ico1",1.6,-.6,0,.6,.5,.5,9054768);for(let m=0;m<4;m++)t.beam(xe(1.2,-.7,0),xe(-.3-m*.4,-1.8+m*.4,.3),.12,8003624);for(let m=0;m<3;m++)t.shape("cyl6",2.4+m*.6,-7.2+m*.4,.2,.25,1.4+m*.4,.25,3813418);t.box(0,-11,0,2.2,.8,.7,4863012),t.shape("cyl",-.1,-9.6,0,.06,2.2,.06,3811868),i.add(t.mesh(Ct({side:yt})));let u=new Le;for(let m=0;m<40;m++){let M=m*37%97/97,x=m*61%89/89;u.shape("ico",-6+M*12,-2+x*10,1.62,.05,.05,.05,m%3?6279423:8388528)}for(let m=0;m<3;m++)u.shape("ico",2.4+m*.6,-6.4+m*.6,.3,.15,.3,.15,16742954);u.shape("ico",2.3,-1.6,.7,.18,.18,.18,16760928);for(let m=0;m<8;m++)u.shape("ico",-1.2+Math.cos(m)*.5,-10.2+m*.25,Math.sin(m)*.5,.1,.1,.1,16756784);i.add(u.mesh(ei(16777215,{vertexColors:!0})));let p=new es(12574975,3153946,1.6);i.add(p);let d=new sr(16769216,2.2);d.position.set(10,20,18),d.target.position.copy(e),i.add(d);let f=new Fn(8374527,30,40,1.2);return f.position.set(-10,6,8),i.add(f),{group:i,center:e.clone(),H:r}}function wv(i=900){let e=new Float32Array(i*3),t=kt(9);for(let o=0;o<i;o++)e.set([(t()-.5)*40,(t()-.5)*30,(t()-.5)*40],o*3);let n=new vt;n.setAttribute("position",new ln(e,3));let s=new hi({color:13162720,size:.05,transparent:!0,opacity:.6,depthWrite:!1}),r=new Ci(n,s);r.frustumCulled=!1;let a=new ws;return{pts:r,mat:s,update(o,l,c=0){a.y+=c*l;let u=n.attributes.position;for(let p=0;p<i;p++){let d=u.getX(p),f=u.getY(p)-l*.15+c*l,m=u.getZ(p),M=((d-o.x)%40+60)%40-20,x=((f-o.y)%30+45)%30-15,g=((m-o.z)%40+60)%40-20;u.setXYZ(p,o.x+M,o.y+x,o.z+g)}u.needsUpdate=!0}}}function Wf(i,e){let t=[null,pv(i),mv(),gv(),xv(),yv(e),Mv()];for(let n of t.slice(1)){for(let s of n.creatures)n.group.add(s.obj);for(let s of n.coins)n.group.add(s)}return{zones:t,surface:Sv(),dio:bv(),snow:wv(i?500:900)}}var Gt=G,Ht=(i,e,t)=>new Gt(i,e,t),Mr=Math.PI*2,Va=["jelly","sardine","manta","turtle","firefly","barreleye","siph","frill","colossal","dumbo","seapig","gulper","angler","tube","squat","scaly","sleeper","isopod","snailfish","dragon"],Xf=[0,12,1e3,3e3,4500,6100,6100],Ev={1:[17,-7,14],2:[6.2,-4.4,9],3:[8,-5.6,11],4:[7,-4.4,10]};function qf({scene:i,camera:e,sfx:t,ui:n,text:s,lowSpec:r=!1,seed:a=0}){let o=()=>s(),l=(v,...A)=>{t&&typeof t[v]=="function"&&t[v](...A)},c=a?kt(a):Math.random,u=[0,1,2,3].sort(()=>c()-.5).slice(0,3),p=wf();i.add(p.group);let d=Wf(r,u);for(let v of d.zones.slice(1))i.add(v.group);i.add(d.surface.group,d.dio.group,d.snow.pts),i.add(e);let f=p.parts,m=new es(2241348,0,.3);i.add(m);let M=new ma(16773852,0,60,.5,.6,1);i.add(M,M.target);let x=new Fn(16773852,0,14,1.2);i.add(x),i.fog=new $r(330260,.02),i.background=new Be(330260);let g=new Fe(new Qt(.05,16),new et({color:16777215,transparent:!0,opacity:.8,depthTest:!1})),y=new Fe(new ps(.05,.062,20),new et({color:13148240,depthTest:!1}));g.add(y),g.position.set(.16,-.12,-.35),g.rotation.set(-.3,-.4,0),g.renderOrder=10,y.renderOrder=11,g.visible=!1,e.add(g);let T=new An(.12,.12,1.1,8).rotateX(Math.PI/2),S=new ft({color:9079428,metalness:.5,roughness:.4,flatShading:!0}),L=new Nt(.25,0),P=new Nt(1,1),_=new ft({color:5918792,flatShading:!0,roughness:1}),b=new ft({color:3815998,flatShading:!0,metalness:.6,roughness:.4}),B=new et({color:16724e3}),O=new Oe;i.add(O);let z=new Fn(16760960,0,30,1.2);i.add(z);let h={mode:"title",zone:0,time:0,t:0,pos:new Gt,yaw:0,tilt:0,v:0,side:0,vy:0,lYaw:0,lPitch:0,wYaw:0,wPitch:0,wpos:Ht(0,vr,-1.6),eye:Ht(0,vr,-1.6),light:!0,filter:null,blink:0,carry:null,lensAt:{red:"shelf",green:"shelf",blue:"shelf"},zukan:new Set,coins:0,coinTotal:0,wakes:0,shots:0,hits:0,pi:-1,u:0,holdId:null,holdT:0,seated:!1,everSat:!1,noise:0,checkpoint:0,eyeT:0,eyeDone:!1,waking:0,touchCd:0,curtainCd:0,curtainT:0,curtainOpen:!1,curtainWarned:!1,stalled:!1,alarmed:!1,valves:[!1,!0,!0],fixed:!1,steamCd:0,hotCd:0,carve:[!1,!1,!1],dial:[0,0,0],dialTouched:[!1,!1,!1],readLog:!1,opened:!1,chest:!1,quakeT:-1,torpOpen:!1,loaded:!1,hull:5,shake:0,flash:0,flashCol:new Be(1,1,1),alarm:0,heat:0,wake:0,depthShown:12,descent:null,queue:[],relax:!1,shakeOn:!0,sinceSay:0},R=new Set,I=v=>R.has(v)?!1:(R.add(v),!0),D=(v,A=5200)=>{n.say(v,A),h.sinceSay=0},H=(v,A)=>h.queue.push({t:h.t+v,fn:A}),F=null,Q=v=>d.zones[v],V=new Tt,Y=new Tt,$=new Tt,oe=new yn,ge=new Gt,Z=new Gt,ce=new Gt,de=new Gt,Ue=new Gt,_e=new Gt,Xe=new Gt,ot=new Gt;function Ve(){oe.set(h.tilt,h.yaw,0,"YXZ"),V.setFromEuler(oe),p.group.position.copy(h.pos),p.group.quaternion.copy(V),p.group.updateMatrixWorld(!0),de.set(0,0,-1).applyQuaternion(V),Ue.set(1,0,0).applyQuaternion(V),_e.set(0,1,0).applyQuaternion(V)}let lt=v=>Math.atan2(-v.x,-v.z),ct=()=>p.group.localToWorld(Ht(0,-.3,-6));function tt(v){for(let A of d.zones.slice(1))A.group.visible=!1;d.surface.group.visible=!1,d.dio.group.visible=!1,v&&(v.visible=!0)}function It(v){let A=Q(v);return{fog:new Be(A.fog),d:A.fogD,h:A.hemi}}let Rt={fog:new Be(330260),d:.02};function Vt(v){Rt=v,i.fog.color.copy(v.fog),i.fog.density=v.d,i.background.copy(v.fog),v.h&&(m.color.set(v.h[0]),m.groundColor.set(v.h[1]),m.intensity=v.h[2])}function mt(v){if(h.zone=v,F=Q(v),tt(F.group),Vt(It(v)),h.pi=-1,h.v=0,h.side=0,h.vy=0,F.path){let A=F.path.frame(F.spawn.u);h.pos.copy(A.p),h.yaw=lt(A.t),h.u=F.spawn.u,h.l=0,h.h=0}else h.pos.copy(F.spawn.pos),h.yaw=F.spawn.yaw;h.tilt=0,h.lYaw=0,h.lPitch=0,h.depthShown=Xf[v],Ve()}let In=["red","green","blue"],Bt=[{id:"seat",p:f.seatPos,r:.3,ok:()=>h.mode==="walk",label:()=>o().p.sit,act:()=>_t()},{id:"stand",p:f.standPos,r:.12,ok:()=>h.mode==="helm"&&h.zone!==6,label:()=>o().p.stand,act:()=>Ae()},{id:"tube",p:f.tubePos,r:.12,ok:()=>!0,label:()=>o().p.tube,act:()=>{l("click"),D(Pr(),8e3)}},{id:"light",p:f.lightPos,r:.1,ok:()=>!0,label:()=>Cn(o().p.light,{s:h.light?o().p.lightOn:o().p.lightOff}),act:()=>xt()},{id:"blink",p:f.blinkPos,r:.11,ok:()=>!0,label:()=>Cn(o().p.blink,{s:o().blinkName[h.blink]}),act:()=>{h.blink=(h.blink+1)%3,l("click"),f.blinkLever.rotation.x=[-.4,0,.4][h.blink]}},{id:"slot",p:f.slotPos,r:.11,ok:()=>!0,label:()=>h.carry?Cn(o().p.slotIn,{c:o().color[h.carry]}):h.filter?Cn(o().p.slotOut,{c:o().color[h.filter]}):o().p.slotEmpty,act:()=>{if(h.carry){let v=h.filter;h.filter=h.carry,h.lensAt[h.carry]="slot",h.carry=v,v&&(h.lensAt[v]="hand"),l("clank")}else h.filter&&(h.carry=h.filter,h.lensAt[h.filter]="hand",h.filter=null,l("clank"))}},...In.map(v=>({id:"lens_"+v,p:f.lenses[v].position,r:.13,ok:()=>h.lensAt[v]==="shelf",label:()=>Cn(o().p.pick,{c:o().color[v]}),act:()=>{h.carry&&(h.lensAt[h.carry]="shelf"),h.carry=v,h.lensAt[v]="hand",l("clank")}})),{id:"book",p:f.bookPos,r:.16,ok:()=>!0,label:()=>o().p.book,act:()=>{l("page"),h.readBook=!0,D(Cn(o().book,{n:h.zukan.size,t:Va.length}),9e3)}},{id:"log",p:f.logPos,r:.15,ok:()=>!0,label:()=>o().p.log,act:()=>{l("page"),h.readLog=!0,D(o().log+`
`+o().logHint,1e4)}},...[0,1,2].map(v=>({id:"valve"+v,p:f.valvePos[v],r:.2,ok:()=>!0,label:()=>Cn(o().p.valve,{n:o().valveName[v],s:h.valves[v]?o().p.open:o().p.shut}),act:()=>{h.valves[v]=!h.valves[v],l("valve"),h.valveSpin=h.valveSpin||[0,0,0],h.valveSpin[v]=1}})),{id:"restart",p:f.restartPos,r:.16,ok:()=>!0,label:()=>o().p.restart,act:()=>Lt()},{id:"rack",p:f.rackPos,r:.35,ok:()=>h.torpOpen,label:()=>h.loaded?o().p.rackDone:o().p.rack,act:()=>We()},{id:"hatch",p:Ht(0,-.15,3),r:.4,ok:()=>!h.torpOpen,label:()=>o().p.hatch,act:null},{id:"chestHome",p:f.chest.position,r:.3,ok:()=>f.chest.visible,label:()=>o().p.chestHome,act:null}];function En(){let v=h.eye,A=ce,C=null,N=1.75;for(let X of Bt){if(!X.ok())continue;let J=X.p.clone().sub(v),K=J.dot(A);if(K<=.05||K>N)continue;J.addScaledVector(A,-K).length()<X.r&&(C=X,N=K)}return C}function Tn(v,A){if(h.zone===1||A)return!0;let C=v.distanceTo(ge);if(C<7)return!0;if(!h.light||C>34)return!1;let N=v.clone().sub(M.position).normalize(),X=M.target.position.clone().sub(M.position).normalize();return N.dot(X)>Math.cos(.36+.08)}function xn(){let v=[];if(!F)return v;for(let A of F.creatures)h.zukan.has(A.id)||!A.obj.visible||A.id==="dragon"||v.push({id:"cr_"+A.id,p:A.at(),r:A.r,hold:1,cr:A,label:()=>o().p.look});return h.zone===5&&(F.carvings.forEach((A,C)=>{h.carve[C]||v.push({id:"carve"+C,p:A.mesh.getWorldPosition(new Gt),r:.95,hold:.8,carve:A,label:()=>o().p.look})}),F.dials.forEach((A,C)=>v.push({id:"dial"+C,p:A.group.getWorldPosition(new Gt),r:.4,use:!0,max:18,dial:C,label:()=>Cn(o().p.dial,{s:o().sym[h.dial[C]]})})),h.opened&&!h.chest&&v.push({id:"chest",p:F.chest.getWorldPosition(new Gt),r:1,use:!0,max:22,label:()=>o().p.chest})),v}function W(){let v=h.eye;if(!Xh(p,v,ce))return null;let C=null,N=60;for(let X of xn()){let J=X.p.clone().sub(ge),K=J.dot(Z);if(K<=.5||K>N||K>(X.max||45))continue;if(J.addScaledVector(Z,-K).length()<X.r+K*.025){if(X.cr&&!Tn(X.p,X.cr.glow)||X.carve&&X.carve.mesh.material.emissiveIntensity<.5)continue;C=X,N=K}}return C}function fn(v){if(h.zukan.has(v.id))return;h.zukan.add(v.id);let A=o();l("chime"),n.stamp(A.zukan[v.id],h.zukan.size,Va.length,v.id),D(Cn(A.zukanGot,{name:A.zukan[v.id]})+`
`+A.znote[v.id],4800)}function xt(){h.light=!h.light,l("click"),f.lightSwitch.rotation.x=h.light?0:.7}function _t(){if(h.zone===5&&h.loaded){h.mode="helm",h.seated=!0,l("seat"),Rr();return}h.mode="helm",h.seated=!0,h.lYaw=0,h.lPitch=-.05,l("seat"),h.everSat||(h.everSat=!0,D(n.isTouch?o().seatedTouch:o().seatedPC,7500),H(8,()=>D(o().z1goal))),h.zone===5&&h.chest&&!h.loaded&&D(o().loadFirst),h.zone===4&&h.fixed&&I("z4go")&&D(o().hint.z4seat,3e3)}function Ae(){h.mode="walk",h.seated=!1,h.wpos.set(0,vr,-3.6),h.wYaw=Math.PI,h.wPitch=-.05,l("seat")}function Lt(){let v=h.valves[0]&&!h.valves[1]&&!h.valves[2];if(f.restart.rotation.z=-.5,H(.6,()=>{f.restart.rotation.z=.5}),!h.stalled){l("clank");return}v?(h.stalled=!1,h.fixed=!0,l("engineStart"),D(o().z4fixed),h.alarm=0):(l("steam"),h.flash=.35,h.flashCol.set(16777215),h.shake=.5,D(o().z4wrong+`
`+o().z4c,7e3))}function We(){h.loaded||(h.loaded=!0,l("clank"),H(.4,()=>l("clank")),f.loadLamp.material.color.set(4259696),D(o().loaded))}function Ye(v){h.dial[v]=(h.dial[v]+1)%4,h.dialTouched[v]=!0;let A=F.dials[v];A.face.material.map=F.symTexs[h.dial[v]],A.face.material.emissiveMap=F.symTexs[h.dial[v]],A.face.material.needsUpdate=!0,A.group.rotation.z-=Mr/4,l("click");let C=Cn(o().dialSet,{n:v+1,s:o().sym[h.dial[v]]});if(h.dial.every((N,X)=>N===u[X])){U();return}h.dialTouched.every(Boolean)&&(C+=`
`+o().z5wrongAll),D(C,3600)}function U(){h.opened=!0,F.chest.visible=!0,l("door"),D(o().z5open),h.doorSwing=0}function w(){h.chest=!0,F.chest.visible=!1,f.chest.visible=!0,l("clank"),D(o().z5chest,4e3),h.quakeT=0,H(3,()=>{D(o().z5quake,4500),l("roar"),fn(F.dragon)}),H(7.5,()=>{D(o().z5c,7e3),h.torpOpen=!0,l("door")})}function q(v){h.mode="descent",h.descent={t:0,from:h.zone,to:v,swapped:!1,d0:h.depthShown,fromEnv:Rt},h.v=0,h.mode="descent",D(o().descent[h.zone]||"",5e3),l("descend")}function he(v){let A=h.descent;A.t+=v;let C=A.t,N={fog:new Be(66052),d:.16,h:[330256,0,.05]};if(C<1.6)se(A.fromEnv,N,mi(0,1.6,C));else if(A.swapped)se(N,A.toEnv,mi(4,6,C));else{A.swapped=!0;let X=h.light;mt(A.to),h.light=X,A.toEnv=It(A.to),Vt(N)}if(h.depthShown=za(A.d0,Xf[A.to],mi(.3,5.4,C)),A.t>3.2&&!A.toasted&&(A.toasted=!0,n.toast(o().zone[A.to])),A.t>=6){h.mode="helm",h.descent=null,Vt(It(h.zone));let X=o();h.zone===2&&(D(X.z2,6e3),H(7,()=>D(X.z2b,6e3))),h.zone===3&&(D(X.z3,6e3),H(7,()=>D(X.z3b,7e3))),h.zone===4&&D(X.z4,6e3),h.zone===5&&(D(X.z5,5e3),H(6,()=>D(X.z5b,6500)))}}function se(v,A,C){let N=v.fog.clone().lerp(A.fog,C);i.fog.color.copy(N),i.background.copy(N),i.fog.density=za(v.d,A.d,C),v.h&&A.h&&(m.color.set(v.h[0]).lerp(new Be(A.h[0]),C),m.intensity=za(v.h[2],A.h[2],C))}function ve(v){let A=F.path,C=A.nearest(h.pos,h.pi);h.pi=C;let N=A.P[C],X=A.Rt[C],J=A.U[C],K=A.T[C],re=h.pos.clone().sub(N),le=re.dot(X),Pe=re.dot(J),ze=re.dot(K),[Se,we,me]=Ev[h.zone],ke=A.S[C]+ze;ke<1&&(ke=1),h.zone===2&&!h.curtainOpen&&(ke=Math.min(ke,A.len*F.curtainU-9));let at=Math.abs(le)>Se||Pe<we||Pe>me;le=Math.max(-Se,Math.min(Se,le)),Pe=Math.max(we,Math.min(me,Pe)),ze=ke-A.S[C],h.pos.copy(N).addScaledVector(X,le).addScaledVector(J,Pe).addScaledVector(K,ze),h.zone===1&&h.pos.y>-5&&(h.pos.y=-5),at&&Math.abs(h.v)>2&&(h.v*=.9),h.u=ke/A.len,h.l=le,h.h=Pe}function be(v,A,C){let N=v.clone().sub(A),X=N.length();return X<C&&X>1e-4?(h.pos.addScaledVector(N,(C-X)/X),!0):!1}function ee(){return[h.pos.clone(),p.group.localToWorld(Ht(0,0,-4.6)),p.group.localToWorld(Ht(0,0,4.4))]}function ne(v,A){let C=h.stalled,N=h.zone===3?3.6:h.zone===5?4:5.2,X=C?0:A.mz||0,J=C?0:A.mx||0,K=X>=0?X*N:X*N*.5;h.v+=(K-h.v)*Math.min(1,v*(Math.abs(K)>Math.abs(h.v)?.9:1.4)),h.side+=(J*2.2-h.side)*Math.min(1,v*2);let re=Math.max(-1,Math.min(1,h.lYaw))*Math.min(1,Math.abs(h.v)/2+Math.abs(h.side)*.2)*.75*v,le=C?0:Math.sign(h.lYaw)*Math.max(0,Math.abs(h.lYaw)-.5)*1.2*v*(1-Math.min(1,Math.abs(h.v)/2));h.yaw+=re+le,h.lYaw-=re+le;let Pe=h.v*Math.sin(h.lPitch)*.95;h.vy+=(Pe-h.vy)*Math.min(1,v*2),h.tilt+=(Math.max(-.12,Math.min(.12,h.vy*.03))-h.tilt)*Math.min(1,v*2);let ze=Ht(-Math.sin(h.yaw),0,-Math.cos(h.yaw)),Se=Ht(Math.cos(h.yaw),0,-Math.sin(h.yaw));h.pos.addScaledVector(ze,h.v*v).addScaledVector(Se,h.side*v),h.pos.y+=h.vy*v}function Me(v){h.v*=Math.max(0,1-v*1.5),h.side*=Math.max(0,1-v*2),h.vy*=Math.max(0,1-v*2);let A=Ht(-Math.sin(h.yaw),0,-Math.cos(h.yaw));h.pos.addScaledVector(A,h.v*v),h.pos.y+=h.vy*v}function k(v){F.path&&h.zone!==6&&ve(v),h.zone===3&&Qe(v),h.zone===4&&Ge(v),h.zone===5&&Za()}function ie(v){for(let A of F.creatures)if(A.flyAt!==void 0){if(!A.fly&&h.u>A.flyAt-.04){let C=ct(),N=C.clone().addScaledVector(de,18).addScaledVector(Ue,A.id==="manta"?-14:12).addScaledVector(_e,A.id==="manta"?4:-1),X=C.clone().addScaledVector(de,2).addScaledVector(Ue,A.id==="manta"?16:-14).addScaledVector(_e,A.id==="manta"?.5:2.5),J=C.clone().addScaledVector(de,6.5).addScaledVector(_e,A.id==="manta"?1.8:.8);A.fly={t:0,curve:new $i(N,J.clone().multiplyScalar(2).sub(N.clone().add(X).multiplyScalar(.5)),X),dur:A.id==="manta"?7:9},l("whoosh")}if(A.fly){let C=A.fly;C.t+=v;let N=Math.min(1,C.t/C.dur);if(N<1){let X=C.curve.getPoint(N),J=C.curve.getPoint(Math.min(1,N+.01));A.obj.position.copy(X),bs(A.obj,J.sub(X).normalize(),(N-.5)*-.6),C.dir=C.curve.getTangent(N)}else A.obj.position.addScaledVector(C.dir,v*2.5)}}h.u>.97&&q(2)}let j={2:"frill",4:"sleeper"};function ye(v,A){let C=F[A];if(!C)return;let N=h.mode==="walk"&&(h.zone===2?h.wpos.z>-3&&h.wpos.z<0:h.wpos.z>0&&h.wpos.z<3.1),X=h.zone===2?-1.65:2;if(!C.pass&&N&&h.t-(C.lastPass||-99)>18){C.pass={t:0,z0:X-11,z1:X+13,sp:h.zone===2?2.6:1.7},C.trail.pts=[];for(let J=30;J>=0;J--)C.trail.push(p.group.localToWorld(Ht(-2.4,.15,C.pass.z0-J*.15)));C.obj.visible=!0,I("shadow"+h.zone)&&H(2.5,()=>D(o().shadow,3500))}if(C.pass){let J=C.pass;J.t+=v,J.z===void 0&&(J.z=J.z0);let K=Math.abs(J.z-X);J.z+=v*J.sp*(K<.6?.22:K<3?.22+.78*(K-.6)/2.4:1);let re=J.z,le=p.group.localToWorld(Ht(-2.35+Math.sin(J.t*1.3)*.12,.15+Math.sin(J.t*.9)*.1,re));C.place(le),re>J.z1+4&&(C.pass=null,C.lastPass=h.t,C.obj.visible=!1)}}function fe(v){let A=F.curtain,C=o(),N=F.barreleye;if(N.done)N.leave!==void 0&&N.leave<8&&(N.leave+=v,N.obj.position.addScaledVector(_e,v*.8).addScaledVector(Ue,-v*.6));else{let X=ct(),J=X.distanceTo(N.home);if(!N.come&&J<22&&(N.come=0,N.home2=N.obj.position.clone()),N.come!==void 0){N.come+=v;let K=X.clone().addScaledVector(de,1.6).addScaledVector(_e,.55);N.come<9&&!(h.zukan.has("barreleye")&&N.come>(N.gotAt||99)+2.5)?(N.obj.position.lerp(K,Math.min(1,v*.9)),bs(N.obj,ge.clone().sub(N.obj.position).normalize()),h.zukan.has("barreleye")&&!N.gotAt&&(N.gotAt=N.come)):(N.done=!0,N.leave=0)}}if(ye(v,"frill"),A.open<1&&h.curtainOpen&&(A.open=Math.min(1,A.open+v*.25)),!h.curtainOpen){let X=A.obj.position,J=X.distanceTo(h.pos)<30;J&&I("z2filter")&&H(4,()=>D(C.z2filter,6e3));let K=M.target.position.clone().sub(M.position).normalize(),re=h.light&&h.mode==="helm"&&J&&X.clone().sub(M.position).normalize().dot(K)>Math.cos(.42);if(h.curtainCd-=v,re&&h.curtainCd<=0){if(h.curtainT+=v,h.curtainT>1.5){h.curtainT=0;let le=h.filter==="green",Pe=h.blink===2;le&&Pe?(h.curtainOpen=!0,l("chimeBig"),D(C.z2open),fn(A)):(A.dim=1.6,h.curtainCd=3.5,l("dim"),D(le?C.z2blink:Pe?C.z2color:C.z2wrong,5e3))}}else h.curtainT=Math.max(0,h.curtainT-v)}h.u>.985&&q(3)}let pe=[];function He(){if(pe.length)return pe;let v=F.giant;for(let A=0;A<v.armSegs.length;A+=3)pe.push(v.armSegs[A].p);return pe}function Qe(){let v=F.giant,A=!1;for(let X of ee())for(let J of v.armSegs){let K=J.r+1.3;if(X.distanceToSquared(J.p)<K*K){let re=X.clone().sub(J.p),le=re.length();h.pos.addScaledVector(re,(K-le)/Math.max(le,.01)),A=!0}}let C=F.path.at(.58,-8.2,-3.5),N=F.path.at(.36,-9.5,-2.5);for(let X of ee()){let J=N.clone().sub(C),K=Math.max(0,Math.min(1,X.clone().sub(C).dot(J)/J.lengthSq()));be(X,C.clone().addScaledVector(J,K),5.2)&&(A=!0)}A&&(h.v*=.5,h.touchCd<=0&&(h.touchCd=2.5,h.relax||(h.noise=Math.min(1,h.noise+.3)),D(o().z3touch,2500),l("squelch"),h.shake=.35))}function ue(v){let A=F.giant,C=o();h.touchCd-=v;for(let Pe of F.creatures)if(Pe.wander){let ze=Pe.wander,Se=h.t*ze.sp;Pe.place(F.path.at(ze.u+Math.sin(Se)*.03,ze.l+Math.cos(Se)*ze.rx,ze.h+Math.sin(Se*1.7)*ze.ry))}if(h.waking>0){h.waking+=v,h.waking>1.6&&!h.wokeBack&&(h.wokeBack=!0,n.fade(!0),H(.7,()=>{let Pe=F.checkpoints.filter(we=>we<=h.u-.02),ze=Pe.length?Pe[Pe.length-1]:F.checkpoints[0],Se=F.path.frame(ze);h.pos.copy(Se.p),h.yaw=lt(Se.t),h.pi=-1,h.v=0,h.lYaw=0,h.lPitch=0,h.noise=0,A.wake=0,A.eyeOpen=0,h.eyeT=0,n.fade(!1),h.waking=0,h.wokeBack=!1,D(C.z3back,4e3),I("z3red")&&H(4.5,()=>D(C.z3red,6500))}));return}let N=1e9,X=A.at();for(let Pe of He())N=Math.min(N,Pe.distanceTo(h.pos));N=Math.min(N,X.distanceTo(h.pos),F.path.at(.47,-9,-3).distanceTo(h.pos));let J=1-mi(38,60,N),K=0,re=Math.abs(h.v)+Math.abs(h.side)*.6;if(re>2.3&&(K+=(re-2.3)*.2*J),h.light&&h.filter!=="red"&&h.mode==="helm"){let Pe=M.target.position.clone().sub(M.position).normalize(),ze=Math.cos(.36+.1);[X,F.path.at(.47,-9,-3),...He()].some(we=>{let me=we.clone().sub(M.position),ke=me.length();return ke<34&&me.dot(Pe)/ke>ze})?(K+=.3,h.lightOnGiant=!0,I("z3redhint")&&H(1.2,()=>D(C.z3red,6500))):h.lightOnGiant=!1}else h.lightOnGiant=!1;let le=X.distanceTo(ge);!h.eyeDone&&le<15?(A.eyeOpen=Math.min(1,A.eyeOpen+v*.5),A.lookAt=ge.clone(),I("z3eye")&&(D(C.z3eye,4e3),l("moan")),A.eyeOpen>.6&&(re<.45?h.eyeT+=v:re>.7&&(K+=.5),h.eyeT>3&&(h.eyeDone=!0,D(C.z3eyeShut,3500),l("creak")))):A.eyeOpen>0&&(A.eyeOpen=Math.max(0,A.eyeOpen-v*(h.eyeDone?.35:.6))),h.relax&&(K=0),K>0?h.noise=Math.min(1,h.noise+K*v):h.noise=Math.max(0,h.noise-v*.12),A.wake=h.noise*.6,h.u>.6&&I("z3arm")&&D(C.z3arm,3500),h.noise>=1&&!h.relax&&(h.wakes++,h.waking=.01,A.flash=1.4,A.wake=1,A.eyeOpen=1,h.flash=.55,h.flashCol.set(16734858),h.shake=1.2,l("moan"),l("rumble"),D(C.z3wake,3500),h.v=-3),h.u>.985&&q(4)}function Ge(){let v=!1;for(let A of F.chimneys)for(let C of ee()){let N=C.x-A.base.x,X=C.z-A.base.z,J=Math.hypot(N,X);C.y<A.top.y&&J<3.2?(h.pos.x+=N/Math.max(J,.01)*(3.2-J),h.pos.z+=X/Math.max(J,.01)*(3.2-J)):C.y>=A.top.y-.5&&C.y<A.top.y+16&&J<3.4&&(v=!0,h.pos.x+=N/Math.max(J,.01)*(3.4-J),h.pos.z+=X/Math.max(J,.01)*(3.4-J))}v&&h.hotCd<=0&&(h.hotCd=2.5,D(o().z4hot,1800),l("sizzle"),h.shake=.4,h.flash=.25,h.flashCol.set(16744512),h.v*=.3)}let Je=new rt,Ce=new Tt,ut=new Gt,Dt=new Gt;function si(v){h.hotCd-=v;let A=0,C=0;for(let N of F.chimneys){for(let J=0;J<10;J++){let K=(h.t*.12+J/10+N.H*.1)%1;ut.set(N.top.x+Math.sin(J*3+h.t*.5)*K*1.4,N.top.y+K*15,N.top.z+Math.cos(J*2+h.t*.4)*K*1.4),Dt.setScalar(.6+K*2.6),Ce.setFromEuler(oe.set(J,h.t*.2+J,0)),Je.compose(ut,Ce,Dt),F.puffs.setMatrixAt(A++,Je)}let X=Math.hypot(ge.x-N.top.x,ge.z-N.top.z);C=Math.max(C,1-mi(4,11,X))}F.puffs.instanceMatrix.needsUpdate=!0,h.heat=C,!h.alarmed&&h.u>F.alarmU&&(h.alarmed=!0,h.stalled=!0,l("alarm",!0),D(o().z4alarm,4500),H(5,()=>D(o().z4b,7500))),h.stalled?(h.alarm=.5+.5*Math.sin(h.t*6),ye(v,"sleeper")):(h.alarm=0,l("alarm",!1)),h.stalled&&h.mode==="walk"&&h.wpos.z>0&&I("z4c")&&H(1.5,()=>D(o().z4c,7e3)),h.u>.985&&q(5)}function Za(){let v=F.arena,A=Ht(h.pos.x-v.c.x,0,h.pos.z-v.c.z),C=A.length();C>v.r&&h.pos.addScaledVector(A,-(C-v.r)/C),h.pos.y=Math.max(v.floor+1.9,Math.min(v.top,h.pos.y));for(let N of ee()){let X=N.x,J=N.y+6100,K=N.z;if(X>-17.5&&X<18&&J<9.2&&Math.abs(K)<6.6){let le=[X+17.5,18-X,9.2-J,6.6-Math.abs(K)],Pe=le.indexOf(Math.min(...le));Pe===0?h.pos.x-=le[0]:Pe===1?h.pos.x+=le[1]:Pe===2?h.pos.y+=le[2]:h.pos.z+=Math.sign(K||1)*le[3]}let re=Math.hypot(N.x+1,N.z);J<21&&re<3.4&&(h.pos.x+=(N.x+1)/Math.max(re,.01)*(3.4-re),h.pos.z+=N.z/Math.max(re,.01)*(3.4-re))}}function Ar(v){let A=M.target.position.clone().sub(M.position).normalize();for(let X of F.carvings){let J=X.mesh.getWorldPosition(new Gt),K=J.clone().sub(M.position),re=K.length(),Pe=h.light&&re<28&&K.dot(A)/re>Math.cos(.36+.06)?1.3+Math.sin(h.t*5+X.k)*.25:X.seen?.2:.02;X.mesh.material.emissiveIntensity+=(Pe-X.mesh.material.emissiveIntensity)*Math.min(1,v*4)}h.doorSwing!==void 0&&h.doorSwing<1&&(h.doorSwing=Math.min(1,h.doorSwing+v*.5),F.door.rotation.y=-1.7*mi(0,1,h.doorSwing));let C=F.dragon;if(h.quakeT>=0&&(h.quakeT+=v,h.quakeT<6&&(h.shake=Math.max(h.shake,.25+.2*Math.sin(h.quakeT*3))),C.awake=Math.min(1,mi(2.5,6,h.quakeT)),C.awake>0)){let X=Ht(.6,-6081.5,2.2),J=C.awake,K=X.clone().add(Ht(Math.sin(h.t*.7)*2.5*J,J*4+Math.sin(h.t*1.1)*.6,Math.cos(h.t*.5)*2.5*J+J*3));C.place(K,ge.clone().sub(K).normalize()),C.jaw.rotation.x=.25+Math.sin(h.t*2)*.15*J}let N=F.snail;N&&!N.came&&ct().distanceTo(N.home)<16&&(N.came=!0)}let ae={s:0,ol:0,oh:0,cd:0,torps:[],rocks:[],bursts:[],spawnT:2,mineT:4,dragonOn:!1,phase:"lead",phaseT:0,biteT:0,charge:null,dead:!1,sinkT:0,gate:.82,speed:6.5};function Rr(){n.fade(!0),H(.9,()=>{let v=d.zones[5].dragon;d.zones[6].group.add(v.obj),d.zones[6].creatures.push(v),v.trail.pts=[],mt(6),Object.assign(ae,{s:0,ol:0,oh:0,cd:0,spawnT:3,mineT:6,dragonOn:!1,phase:"lead",phaseT:0,dead:!1,sinkT:0,charge:null}),v.obj.visible=!1,h.hull=5,h.mode="helm",h.seated=!0,n.fade(!1),D(n.isTouch?o().z6Touch:o().z6PC,7e3),l("engineStart")})}function $a(){let v=F.path,A=v.uOfS(ae.s),C=v.frame(A);return{u:A,f:C}}function ri(v,A,C){let N;if(C){N=new Oe,N.add(new Fe(new Nt(A,0),b));for(let J=0;J<8;J++){let K=new Fe(new Zi(.12,.6,5),b),re=new Gt().randomDirection();K.position.copy(re).multiplyScalar(A+.15),K.quaternion.setFromUnitVectors(new Gt(0,1,0),re),N.add(K)}let X=new Fe(new Nt(.16,0),B);X.position.y=A+.05,N.add(X)}else{let X=new Nt(A,0),J=X.attributes.position;for(let K=0;K<J.count;K++)J.setXYZ(K,J.getX(K)*(.8+Math.abs(Math.sin(K*7.1))*.4),J.getY(K)*.85,J.getZ(K)*(.8+Math.abs(Math.cos(K*3.3))*.4));X.computeVertexNormals(),N=new Fe(X,_)}N.position.copy(v),O.add(N),ae.rocks.push({m:N,r:A,mine:C,vy:C?0:-(3+c()*2),spin:Ht(c(),c(),c()).multiplyScalar(1.5),y0:v.y,ph:c()*Mr})}function Xn(v,A=16756832,C=3){let N=new Fe(P,new et({color:A,transparent:!0,opacity:.9,blending:Ut,depthWrite:!1}));N.position.copy(v),O.add(N),ae.bursts.push({m:N,t:0,size:C}),z.position.copy(v),z.intensity=60,z.color.set(A)}function Cr(){if(ae.cd>0)return;ae.cd=.9;let v=ae.phase==="charge",A=new Fe(T,S),C=new Fe(L,new et({color:v?16777215:10479871,transparent:!0,opacity:.9,blending:Ut,depthWrite:!1}));C.position.z=.7,C.scale.setScalar(v?1.8:1),A.add(C);let N=ct();A.position.copy(N),O.add(A);let X=Z.clone();A.quaternion.setFromUnitVectors(new Gt(0,0,-1),X),ae.torps.push({m:A,dir:X,t:0,flash:v}),h.shots++,l("launch")}function Ja(){let v=ae.rocks.map(C=>({p:C.m.position,kind:"rock",o:C})),A=d.zones[5].dragon;return ae.dragonOn&&!ae.dead&&(A.alive.forEach((C,N)=>{C&&v.push({p:A.jointPos(N),kind:A.open[N]?"joint":"armor",k:N})}),ae.phase==="charge"&&v.push({p:A.at(),kind:"head"})),v}function Cs(v,A){let C=d.zones[5].dragon,N=o(),X=h.relax,J=F.path.len*ae.gate,K=ae.speed+(ae.dead?8*mi(0,4,ae.sinkT):0);ae.s=Math.min(ae.dead?F.path.len:J,ae.s+K*v),ae.ol=Math.max(-8,Math.min(8,ae.ol+(A.mx||0)*6.5*v)),ae.oh=Math.max(-5.5,Math.min(6.5,ae.oh+(A.mz||0)*5.5*v));let{u:re,f:le}=$a();h.u=re,h.pos.copy(le.p).addScaledVector(le.r,ae.ol).addScaledVector(le.u,ae.oh);let ze=lt(le.t)-h.yaw;for(;ze>Math.PI;)ze-=Mr;for(;ze<-Math.PI;)ze+=Mr;if(h.yaw+=ze*Math.min(1,v*3),h.tilt+=(Math.asin(Math.max(-1,Math.min(1,le.t.y)))*.7+(A.mz||0)*.06-h.tilt)*Math.min(1,v*2),h.depthShown=za(6088,220,re),ae.cd-=v,A.fire&&Cr(),ae.spawnT-=v,ae.mineT-=v,re>.04&&re<.95&&!ae.dead&&ae.spawnT<=0){ae.spawnT=(ae.phase==="charge"?4:2.2)+c()*1.4;let we=F.path.at(F.path.uOfS(ae.s+34+c()*10),(c()-.5)*14,11+c()*3);ri(we,1+c()*.9,!1),I("z6rock")&&D(N.z6rock,2500)}if(re>.1&&re<.9&&!ae.dead&&ae.mineT<=0&&(ae.mineT=4.5+c()*2,ri(F.path.at(F.path.uOfS(ae.s+55),(c()-.5)*12,(c()-.5)*7),.9,!0)),!ae.dragonOn&&re>.18){ae.dragonOn=!0,C.obj.visible=!0,ae.phase="lead",ae.phaseT=0;let we=F.path.at(F.path.uOfS(ae.s+70),0,-8);C.trail.pts=[];for(let me=60;me>=0;me--)C.trail.push(F.path.at(F.path.uOfS(ae.s+70-me*.8),Math.sin(me*.3)*3,-8-me*.1));C.place(we,le.t.clone()),D(N.z6dragon,3500),l("roar")}if(ae.dragonOn&&!ae.dead){if(ae.phaseT+=v,C.awake=1,ae.openT=(ae.openT===void 0?1.5:ae.openT)-v,ae.openT<=0){let we=C.open.indexOf(!0);if(we>=0)C.open[we]=!1,ae.openT=1.2,l("clank");else if(ae.phase==="lead"){let me=[0,1,2,3,4].filter(ke=>C.alive[ke]);if(me.length){let ke=me[Math.floor(c()*me.length)];C.open[ke]=!0,ae.openT=X?7:4.6,l("valve")}}else ae.openT=.5}if(ae.phase==="lead"){let we=F.path.at(F.path.uOfS(ae.s+40),Math.sin(h.t*.55)*7,Math.cos(h.t*.8)*4),me=we.clone().sub(C.at());me.lengthSq()<1e-4&&me.copy(le.t),C.place(Ka(C.at(),we,Math.min(1,v*1.5)),me.normalize()),C.jaw.rotation.x=.1,(ae.phaseT>11||C.alive.every(ke=>!ke)&&ae.phaseT>2)&&(C.open.fill(!1),C.alive.every(ke=>!ke)?(ae.phase="charge",ae.phaseT=0,ae.charge={d:48},D(N.z6charge,5e3),l("roar")):(ae.phase="bite",ae.phaseT=0,ae.bite={from:C.at(),aim:h.pos.clone()},D(N.z6bite,2500),l("roar")))}else if(ae.phase==="bite"){let we=Math.min(1,ae.phaseT/3.2),me=ae.bite.aim.clone().addScaledVector(le.t,ae.speed*ae.phaseT*.6),ke=ae.bite.from.clone().lerp(me,mi(0,1,we)).addScaledVector(le.u,Math.sin(we*Math.PI)*4);C.place(ke,me.clone().sub(ae.bite.from).normalize()),C.jaw.rotation.x=.2+.5*we,!ae.bite.done&&ke.distanceTo(h.pos)<3.6&&(ae.bite.done=!0,_i(2)),we>=1&&(ae.phase="lead",ae.phaseT=0)}else if(ae.phase==="charge"){ae.charge.d-=v*9;let we=h.pos.clone().addScaledVector(de,Math.max(2,ae.charge.d)).addScaledVector(le.r,Math.sin(h.t*1.4)*2);C.place(we,de.clone().negate()),C.jaw.rotation.x=.7+Math.sin(h.t*8)*.08,C.mouthGlow.material.opacity=.6+Math.sin(h.t*10)*.3,ae.charge.d<3.5&&(_i(2),D(N.z6miss,3e3),ae.charge.d=52)}}if(ae.dead&&(ae.sinkT+=v,ae.sinkT<10?C.place(C.at().add(Ht(0,-v*4,0)).addScaledVector(le.t,-v*6),Ht(0,-1,0)):C.obj.visible=!1),ae.dragonOn&&C.obj.visible)for(let we of C.trail.pts){Xe.subVectors(we,h.pos);let me=Math.max(-4.5,Math.min(4.5,Xe.dot(de)));ot.copy(h.pos).addScaledVector(de,me),Xe.subVectors(we,ot);let ke=Xe.length();ke<3.4&&ke>.001&&we.copy(ot).addScaledVector(Xe,3.4/ke)}let Se=Ja();for(let we=ae.torps.length-1;we>=0;we--){let me=ae.torps[we];me.t+=v;let ke=null,at=.97;for(let te of Se){if(te.kind==="armor")continue;let gt=te.p.clone().sub(me.m.position),Ke=gt.length();if(Ke<60){let _n=gt.dot(me.dir)/Ke;_n>at&&(at=_n,ke=gt.normalize())}}ke&&me.dir.lerp(ke,Math.min(1,v*2.2)).normalize(),me.m.position.addScaledVector(me.dir,32*v),me.m.quaternion.setFromUnitVectors(new Gt(0,0,-1),me.dir);let Ne=!1;for(let te of Se){let gt=te.kind==="rock"?te.o.r+.9:te.kind==="joint"||te.kind==="armor"?2:3.2;if(me.m.position.distanceTo(te.p)<gt){if(Ne=!0,te.kind==="rock")Bi(te.o),Xn(te.p.clone(),te.o.mine?16740416:16763024,te.o.mine?4:2.6),l("boom"),h.hits++;else if(te.kind==="joint")if(h.hits++,C.jhp[te.k]--,C.jhp[te.k]<=0){C.alive[te.k]=!1,C.open[te.k]=!1,ae.openT=Math.min(ae.openT,.6),Xn(te.p.clone(),16756800,3.4),l("gearBreak"),h.shake=.5;let Ke=C.alive.filter(_n=>!_n).length;D(Cn(N.z6joint,{n:Ke}),2500)}else Xn(te.p.clone(),16765056,1.8),l("boom"),D(N.z6crack,1800);else te.kind==="armor"?(Xn(te.p.clone(),12634320,1.2),l("clank"),(I("z6armor")||c()<.25)&&D(N.z6armor,2500)):te.kind==="head"&&(me.flash?(ae.dead=!0,C.dead=!0,Xn(te.p.clone(),16777215,9),h.flash=.9,h.flashCol.set(16777215),h.shake=1,l("flashBoom"),h.hits++,D(N.z6win,6e3),ae.phase="dead",C.mouthGlow.material.opacity=0,C.awake=.1):(Xn(te.p.clone(),16756832,2),l("boom")));break}}(Ne||me.t>3)&&(O.remove(me.m),ae.torps.splice(we,1))}for(let we=ae.rocks.length-1;we>=0;we--){let me=ae.rocks[we];me.mine?me.m.position.y=me.y0+Math.sin(h.t*1.2+me.ph)*.6:(me.m.position.y+=me.vy*v,me.m.rotation.x+=me.spin.x*v,me.m.rotation.y+=me.spin.y*v);let ke=!1;for(let Ne of ee())Ne.distanceTo(me.m.position)<me.r+1.6&&(ke=!0);if(ke){Bi(me),Xn(me.m.position.clone(),16752736,3),l("boom"),_i(1);continue}(me.m.position.clone().sub(h.pos).dot(le.t)<-12||me.m.position.y<h.pos.y-30)&&Bi(me)}for(let we=ae.bursts.length-1;we>=0;we--){let me=ae.bursts[we];me.t+=v,me.m.scale.setScalar(.5+me.t*me.size*2.2),me.m.material.opacity=Math.max(0,.9-me.t*1.6),me.t>.6&&(O.remove(me.m),ae.bursts.splice(we,1))}z.intensity=Math.max(0,z.intensity-v*160),ae.dead&&re>.9&&I("z6up")&&D(N.z6up,5e3),ae.dead&&re>.985&&h.mode!=="surface"&&pc()}let Ka=(v,A,C)=>v.clone().lerp(A,C);function Bi(v){O.remove(v.m);let A=ae.rocks.indexOf(v);A>=0&&ae.rocks.splice(A,1)}function _i(v){if(!ae.dead&&(h.shake=.9,h.flash=.4,h.flashCol.set(16736320),l("thud"),!h.relax)){if(h.hull-=v,h.hull>0){D(o().z6hull,1800);return}D(o().z6sunk,4e3),n.fade(!0),H(1,()=>{for(let A of[...ae.rocks])Bi(A);ae.s=Math.max(0,ae.s-50),ae.ol=0,ae.oh=0,h.hull=5,ae.phase==="charge"?ae.charge={d:52}:(ae.phase="lead",ae.phaseT=0),n.fade(!1)})}}function pc(){h.mode="surface",h.surfT=0,n.fade(!0),l("splash"),H(1.2,()=>{tt(d.surface.group),h.zone=7;for(let v of[...ae.rocks])Bi(v);h.pos.copy(d.surface.pos),h.yaw=0,h.tilt=0,h.lYaw=0,h.lPitch=.05,Vt({fog:new Be(d.surface.fog),d:d.surface.fogD,h:[16765104,1060928,.4]}),h.light=!1,h.depthShown=0,n.fade(!1),D(o().surface,5e3),l("gulls"),H(7,()=>{h.mode="end",n.ending(Qa())})})}function Qa(){return{time:h.time,zukan:h.zukan.size,total:Va.length,wakes:h.wakes,shots:h.shots,hits:h.hits,coins:h.coins,coinTotal:h.coinTotal,ids:[...h.zukan]}}function Pr(){let v=o().hint;if(!h.everSat)return v.walk;switch(h.zone){case 1:return v.z1;case 2:return v.z2;case 3:return v.z3;case 4:return h.stalled?v.z4:h.fixed?v.z4seat:v.z4pre;case 5:return h.opened?h.chest?v.z5load:v.z5chest:v.z5;default:return v.z6}}function mc(){h.mode="walk",h.time=0,mt(1),h.coinTotal=d.zones.slice(1).reduce((v,A)=>v+A.coins.length,0),h.wpos.set(0,vr,-1.4),h.wYaw=0,h.wPitch=-.08,h.eye.copy(h.wpos),D(o().intro,7e3),H(7.5,()=>{h.everSat||D(n.isTouch?o().howWalkTouch:o().howWalkPC,9e3)}),l("startDive")}let Ir={a:0};function gc(v,A={}){h.t+=v;for(let Ne=h.queue.length-1;Ne>=0;Ne--)if(h.t>=h.queue[Ne].t){let te=h.queue[Ne];h.queue.splice(Ne,1),te.fn()}if(h.sinceSay+=v,h.mode==="title"){ja(v);return}h.mode!=="end"&&(h.time+=v);let C=A.dYaw||0,N=A.dPitch||0;if(h.mode==="walk"?(h.wYaw-=C,h.wPitch=Math.max(-1.35,Math.min(1.35,h.wPitch-N))):(h.lYaw=Math.max(-1.22,Math.min(1.22,h.lYaw-C)),h.lPitch=Math.max(-1.05,Math.min(1.05,h.lPitch-N))),A.light&&h.mode!=="end"&&xt(),h.mode==="descent")he(v);else if(h.mode==="helm"&&h.zone>=1&&h.zone<=5)ne(v,A),k(v);else if(h.mode==="walk"){Me(v),k(v);let Ne=1.7,te=Ht(-Math.sin(h.wYaw),0,-Math.cos(h.wYaw)),gt=Ht(Math.cos(h.wYaw),0,-Math.sin(h.wYaw));h.wpos.addScaledVector(te,(A.mz||0)*Ne*v).addScaledVector(gt,(A.mx||0)*Ne*v),Ef(h.wpos,h.torpOpen),h.walkPh=(h.walkPh||0)+Math.hypot(A.mx||0,A.mz||0)*v*9}else(h.mode==="surface"||h.mode==="end")&&(h.pos.y=d.surface.pos.y+Math.sin(h.t*.8)*.08,h.tilt=Math.sin(h.t*.6)*.03);h.zone===6&&h.mode==="helm"&&Cs(v,A),Ve();let X=h.mode==="walk"?h.wpos.clone().setY(vr+Math.sin(h.walkPh||0)*.02):bf;if(h.eye.lerp(X,Math.min(1,v*7)),h.mode==="walk"?oe.set(h.wPitch,h.wYaw,0,"YXZ"):oe.set(h.lPitch,h.lYaw,0,"YXZ"),$.setFromEuler(oe),ce.set(0,0,-1).applyQuaternion($),ge.copy(p.group.localToWorld(h.eye.clone())),Y.copy(V).multiply($),h.shake>0&&h.shakeOn){let Ne=h.shake*.04;ge.add(Ht((Math.random()-.5)*Ne,(Math.random()-.5)*Ne,(Math.random()-.5)*Ne))}h.shake=Math.max(0,h.shake-v*1.5),e.position.copy(ge),e.quaternion.copy(Y),Z.set(0,0,-1).applyQuaternion(Y);let J=h.filter?f.lensCol[h.filter]:16773852;M.color.set(J),x.color.set(J);let K=h.blink===0?1:h.blink===1?Math.sin(h.t*Mr*.8)>0?1:.06:Math.sin(h.t*Mr*2.2)>0?1:.06,re=h.light&&h.zone>=1&&h.zone<=6&&h.mode!=="descent",le=h.filter?.75:1;M.intensity=re?280*K*le:0,x.intensity=re?5*K*le:0,M.position.copy(ct()),x.position.copy(M.position).addScaledVector(de,1.5),h.mode==="walk"?M.target.position.copy(M.position).addScaledVector(de,20):M.target.position.copy(M.position).addScaledVector(Z,20),M.target.updateMatrixWorld(),f.lightLamp.material.color.set(h.light?9240476:3153952),f.slotLens.visible=!!h.filter,h.filter&&f.slotLens.material.color.set(f.lensCol[h.filter]);for(let Ne of In)f.lenses[Ne].visible=h.lensAt[Ne]==="shelf";g.visible=!!h.carry,h.carry&&g.material.color.set(f.lensCol[h.carry]),f.needles.forEach((Ne,te)=>{Ne.rotation.z=[-(h.depthShown/7e3)*4+2,-Math.abs(h.v)*.4+1,h.stalled?-1.3:.4+Math.sin(h.t*3)*.05,(h.noise||0)*-2.4+1.2][te]}),f.flywheel.rotation.x+=v*(h.stalled?.3:2+Math.abs(h.v)*1.5),h.valveSpin&&h.valveSpin.forEach((Ne,te)=>{Ne>0&&(f.valves[te].rotation.x+=v*9*(h.valves[te]?1:-1),h.valveSpin[te]=Math.max(0,Ne-v*1.6))});let Pe=[3833087,16722464,16738864],ze=[.3,1,.85];if(f.therms.forEach((Ne,te)=>{Ne.material.color.set(Pe[te]),Ne.scale.y=ze[te]}),f.valveLamps.forEach((Ne,te)=>Ne.material.color.set(h.valves[te]?4259696:6295568)),p.alarm.intensity=h.alarm*3.2,f.alarmLamps.forEach(Ne=>Ne.material.color.setRGB(.2+h.alarm*.8,.03,.02)),p.lights.forEach((Ne,te)=>{Ne.intensity=h.stalled?1.2+(Math.sin(h.t*13+te*2)>.7?.8:0):2.4}),h.torpOpen){let Ne=f.torpedoDoor;Ne.rotation.y+=(-1.9-Ne.rotation.y)*Math.min(1,v*2),Ne.userData.open=!0}if(F&&h.zone<=6){for(let Ne of F.creatures)Ne.update(h.t,v);for(let Ne of F.coins){if(Ne.userData.taken)continue;Ne.rotation.y+=v*2;let te=p.group.worldToLocal(Ne.position.clone()),gt=Math.max(-5.6,Math.min(5.8,te.z));Math.hypot(te.x,te.y,te.z-gt)<2.6&&(Ne.userData.taken=!0,Ne.visible=!1,h.coins++,l("coin"))}}h.mode!=="descent"&&F&&(h.zone===1?ie(v):h.zone===2?fe(v):h.zone===3?ue(v):h.zone===4?si(v):h.zone===5&&Ar(v)),d.snow.update(ge,v,h.mode==="descent"?14:h.zone===6?-4:0),d.snow.pts.visible=h.zone>=1&&h.zone<=6;let Se=null,we=null,me=!1,ke=0;if(!(h.mode==="descent"||h.mode==="surface"||h.mode==="end"||h.waking>0)){let Ne=En();if(Ne)Se=Ne.label(),me=!0,we=Ne.act?"use":"info",A.use&&Ne.act&&Ne.act(),h.holdId=null,h.holdT=0;else if(h.zone!==6){let te=W();if(te){if(me=!0,Se=te.label(),te.use)we="use",A.use&&(te.dial!==void 0?Ye(te.dial):te.id==="chest"&&w());else if(we="stamp",h.holdId!==te.id&&(h.holdId=te.id,h.holdT=0),h.holdT+=v,ke=Math.min(1,h.holdT/te.hold),h.holdT>=te.hold){if(h.holdId=null,h.holdT=0,te.cr)fn(te.cr);else if(te.carve){let gt=te.carve.k;h.carve[gt]=!0,te.carve.seen=!0,l("chime");let Ke=o(),_n=Cn(Ke.carve,{p:Ke.place[gt],s:Ke.sym[te.carve.sym]});h.carve.every(Boolean)&&(_n+=`
`+Cn(Ke.carveAll,{list:u.map((Zt,Ps)=>Ke.place[Ps]+"\u300C"+Ke.sym[Zt]+"\u300D").join(" ")})),D(_n,6e3)}}}else h.holdId=null,h.holdT=0}}n.prompt(Se,we,me,ke),h.flash=Math.max(0,h.flash-v*.8),n.hud({mode:h.mode,zone:h.zone,depth:h.depthShown,zukan:h.zukan.size,total:Va.length,coins:h.coins,noise:h.zone===3&&h.mode!=="descent"?h.noise:-1,hull:h.zone===6&&h.mode==="helm"?h.hull:-1,light:h.light,filter:h.filter,blink:h.blink,carry:h.carry,fire:h.zone===6&&h.mode==="helm",canLight:h.zone>=2&&h.zone<=6}),l("update",{zone:h.zone,mode:h.mode,speed:Math.abs(h.v)+(h.zone===6?3:0),depth:h.depthShown,noise:h.noise,stalled:h.stalled,heat:h.heat,light:h.light&&h.blink>0?K:0})}function ja(v){tt(d.dio.group),Ir.a+=v*.12,e.fov!==34&&(e.fov=34,e.updateProjectionMatrix());let A=d.dio.center,C=e.aspect>1.2,N=Math.sin(Ir.a*2.2)*.2,X=Math.tan(e.fov*Math.PI/360),J=Math.max(15/X,11.5/(X*e.aspect));e.position.set(A.x+Math.sin(N)*J,A.y+.4+Math.sin(Ir.a*1.5)*.6,A.z+Math.cos(N)*J),e.lookAt(A.x,A.y-.7,A.z),C&&e.rotateY(.17),i.fog.density=.004,i.fog.color.set(330260),i.background.set(330260),m.intensity=.2,M.intensity=0,x.intensity=0,d.snow.update(e.position,v,.3),d.snow.pts.visible=!0,ge.copy(e.position)}return{S:h,ZUKAN:Va,step:gc,start:mc,hint:Pr,debug:{W:d,sub:p,C:ae,order:u,get Z(){return F},probe(){return{tw:Xh(p,h.eye,ce),eye:h.eye.toArray().map(v=>+v.toFixed(2)),dir:ce.toArray().map(v=>+v.toFixed(2)),list:xn().map(v=>{let A=v.p.clone().sub(ge),C=A.dot(Z);return v.id+" t"+C.toFixed(1)+" perp"+A.addScaledVector(Z,-C).length().toFixed(2)})}},enterZone:v=>{mt(v),h.mode="helm",h.seated=!0,h.everSat=!0},aimLocal(v){let A=v.clone().sub(h.eye).normalize();h.mode==="walk"?(h.wYaw=Math.atan2(-A.x,-A.z),h.wPitch=Math.asin(A.y)):(h.lYaw=Math.atan2(-A.x,-A.z),h.lPitch=Math.asin(A.y))},aimWorld(v){let A=p.group.worldToLocal(v.clone());this.aimLocal(A)},toClimb:Rr,startDescent:q,sit:_t,stand:Ae,camPos:ge,camDir:Z},order:u,setRelax:v=>{h.relax=v},setShake:v=>{h.shakeOn=v},look:()=>({flash:h.flash,flashCol:h.flashCol,alarm:h.alarm,heat:h.heat,wake:h.zone===3?h.noise:0,deep:h.zone>=2&&h.zone<=6?1:0,descent:h.mode==="descent"?1:0}),fov:()=>h.zone===6&&h.mode==="helm"?4:0,fire:()=>{h.zone===6&&h.mode==="helm"&&Cr()}}}var Wa={label:"NIGHT DIORAMA",no:"06"},Tv="Wonderloom",su="abyssalriches",Te=i=>document.querySelector(i),Qh=new URLSearchParams(location.search),Oi=(navigator.language||"en").toLowerCase().startsWith("ja")?"ja":"en";(Qh.get("lang")==="ja"||Qh.get("lang")==="en")&&(Oi=Qh.get("lang"));var as=()=>vf[Oi],ni="ontouchstart"in window||window.matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",ni);var pt={sens:1,fov:78,shake:!0,quality:ni?"low":"high",relax:!1};try{Object.assign(pt,JSON.parse(localStorage.getItem(su+".settings")||"{}"))}catch{}var qa=()=>{try{localStorage.setItem(su+".settings",JSON.stringify(pt))}catch{}},wn=Te("#scene"),Vn;try{if(Vn=new Jl({canvas:wn,antialias:!ni,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),!Vn.getContext())throw new Error("no webgl")}catch(i){throw Te("#title .card").innerHTML=`<h1>${as().title}</h1><p>${as().noWebgl}</p>`,Te("#title").classList.add("show"),i}Vn.toneMapping=_s;Vn.toneMappingExposure=1.05;Vn.outputColorSpace=an;var ep=new Jr,rs=new on(pt.fov,1,.05,9500),Er=new ic,As=new ec(Vn);As.addPass(new tc(ep,rs));var dc=new gr(new Ee(256,256),.75,.55,.62);As.addPass(dc);var ru=new mr({uniforms:{tDiffuse:{value:null},uTime:{value:0},uDeep:{value:0},uAlarm:{value:0},uHeat:{value:0},uWake:{value:0},uDescent:{value:0},uFlash:{value:0},uFlashCol:{value:new Be(1,1,1)},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uDeep, uAlarm, uHeat, uWake, uDescent, uFlash, uAspect; uniform vec3 uFlashCol; varying vec2 vUv;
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
    }`});As.addPass(ru);As.addPass(new nc);var Xa=Te("#msg"),Av=Te("#msgText"),Yf=null,Zf=null,$f=null,jh=0,Jf=new Be(1,1,1),uc=null,tp={},au={isTouch:ni,say(i,e=4500){let t=/^[「"]/.test(i);Xa.classList.toggle("captain",t),Te("#who").textContent=as().captain,Av.textContent=i,Xa.classList.add("show"),clearTimeout(Yf),Yf=setTimeout(()=>Xa.classList.remove("show"),e)},prompt(i,e,t,n){let s=Te("#cross");s.classList.toggle("aim",!!t),s.classList.toggle("stamp",e==="stamp"),e==="stamp"&&s.style.setProperty("--p",(n||0).toFixed(3)),document.body.classList.toggle("canuse",!!i&&e==="use");let r=Te("#prompt");if(!i){r.classList.remove("show");return}let a=(e==="use"&&!ni?"[E] ":"")+i;r.textContent!==a&&(r.textContent=a),r.classList.add("show")},fade(i){Te("#fade").classList.toggle("show",i)},flash(){},shake(){},hud:i=>Pv(i),toast(i){let e=Te("#toast"),t=dn.S.zone;e.querySelector("small").textContent=as().zones[t-1]||"",e.querySelector("b").textContent=i,e.classList.add("show"),clearTimeout(Zf),Zf=setTimeout(()=>e.classList.remove("show"),3200)},stamp(i,e,t,n){uc={name:i,n:e,total:t,id:n}},ending:i=>setTimeout(()=>np(i),400)},dn=qf({scene:ep,camera:rs,sfx:Er,ui:au,text:as,lowSpec:ni});dn.setShake(pt.shake);dn.setRelax(pt.relax);var Sr=Te("#cardCv"),eu=Sr.getContext("2d"),br=document.createElement("canvas");br.width=180;br.height=120;var Rv=br.getContext("2d");function Cv(i){let e=Vn.domElement.width,t=Vn.domElement.height,n=t*.62,s=n*1.5;s>e&&(s=e,n=e/1.5),eu.drawImage(Vn.domElement,(e-s)/2,(t-n)/2,s,n,0,0,Sr.width,Sr.height);let r=eu.getImageData(0,0,Sr.width,Sr.height),a=r.data;for(let u=0;u<a.length;u+=4)a[u]=Math.min(255,a[u]*1.08+6),a[u+1]=Math.min(255,a[u+1]*1.05+6),a[u+2]=Math.min(255,a[u+2]*.98+8);eu.putImageData(r,0,0),Te("#cardCap").textContent=i.name,Te("#cardNo").textContent=`${i.n}/${i.total}`;let o=Te("#card");o.classList.remove("show"),o.offsetWidth;let l=o.querySelector(".st");l.style.animation="none",l.offsetWidth,l.style.animation="",o.classList.add("show"),clearTimeout($f),$f=setTimeout(()=>o.classList.remove("show"),3e3);let c=Te("#flash");c.style.setProperty("--fo","0.4"),c.classList.remove("on"),c.offsetWidth,c.classList.add("on"),Rv.drawImage(Sr,0,0,br.width,br.height),tp[i.id]={url:br.toDataURL("image/jpeg",.75)}}var bn={};function Pv(i){let e=as(),t=document.body.classList,n=Math.round(i.depth).toLocaleString("en-US");n!==bn.dep&&(Te("#depth").textContent=n,bn.dep=n);let s=e.zone[i.zone]||"";s!==bn.zn&&(Te("#zoneName").textContent=s,bn.zn=s);let r=`${e.hud.zukan} ${i.zukan}/${i.total}`;r!==bn.zk&&(Te("#zk").textContent=r,bn.zk=r);let a=i.coins?`${e.hud.coins} ${i.coins}`:"";a!==bn.kb&&(Te("#kb").textContent=a,bn.kb=a);let o={red:"#ff6a5a",green:"#7dffa0",blue:"#79b6ff"},l=i.canLight?`${i.light}|${i.filter}|${i.blink}`:"";if(l!==bn.lk)if(bn.lk=l,!i.canLight)Te("#lt").innerHTML="";else{let u=`<i style="background:${i.light?o[i.filter]||"#fff6d8":"#3a4a50"}"></i>`,p=[e.btn.light+" "+(i.light?e.p.lightOn:e.p.lightOff)];i.light&&i.filter&&p.push(e.color[i.filter]),i.light&&i.blink&&p.push(e.blinkName[i.blink]),Te("#lt").innerHTML=u+p.join(" \xB7 ")}Te("#lightBtn").classList.toggle("on",!!i.light);let c=i.mode==="helm";if(t.toggle("shownoise",i.noise>=0),i.noise>=0){let u=Math.round(i.noise*100);u!==bn.nz&&(Te("#noise i").style.width=u+"%",bn.nz=u),t.toggle("loud",i.noise>.6)}if(t.toggle("showhull",i.hull>=0),i.hull>=0&&i.hull!==bn.hull){let u=Te("#hull .pips");u.children.length!==5&&(u.innerHTML="<i></i>".repeat(5)),[...u.children].forEach((p,d)=>p.classList.toggle("off",d>=i.hull)),bn.hull=i.hull}t.toggle("canlight",!!i.canLight&&(c||i.mode==="walk")),t.toggle("canfire",!!i.fire),t.toggle("firing",!!i.fire)}function Iv(i){let e=Math.floor(i/60),t=Math.floor(i%60);return`${e}:${String(t).padStart(2,"0")}`}var Kf=null;function np(i){Kf=i;try{localStorage.setItem(su+".cleared","1")}catch{}document.pointerLockElement&&document.exitPointerLock();let e=as(),t=e.ending,n=i.shots?Math.round(i.hits/i.shots*100):0,s=[i.wakes===0&&!pt.relax&&t.noWake,i.zukan>=i.total&&t.all,i.shots>=10&&n>=80&&t.sharp,i.coins>=Math.ceil(i.coinTotal*.8)&&t.rich].filter(Boolean),r=dn.ZUKAN.map((o,l)=>{let c=tp[o],u=i.ids.includes(o),p=l*37%7-3;return c?`<figure style="--r:${p}deg"><img src="${c.url}" alt=""><figcaption>${e.zukan[o]}</figcaption></figure>`:`<figure class="miss" style="--r:0deg"><div>${u?"\u25CE":"?"}</div><figcaption>${u?e.zukan[o]:"&nbsp;"}</figcaption></figure>`}).join(""),a=Te("#ending");a.innerHTML=`
    <div class="card">
      <div class="series">${Wa.label} ${Wa.no}</div>
      <h2>${t.title}</h2>
      ${t.lines.map(o=>`<p>${o}</p>`).join("")}
      <div class="stats">
        <span>${t.time}<b>${Iv(i.time)}</b></span><span>${t.zukan}<b>${i.zukan}/${i.total}</b></span>
        <span>${t.wakes}<b>${i.wakes}</b></span><span>${t.acc}<b>${n}%</b></span><span>${t.coins}<b>${i.coins}/${i.coinTotal}</b></span>
      </div>
      ${s.length?`<div class="badges">${s.map(o=>`<span>${o}</span>`).join("")}</div>`:""}
      <h4>${t.album}</h4>
      <div class="strip">${r}</div>
      <p class="support">${t.support}</p>
      <p class="dim small">${t.prev}</p>
      <p class="credit">${e.title} \xB7 ${Tv} \xB7 Made with three.js</p>
      <div class="row"><button id="againBtn" class="primary">${t.again}</button><button id="endLang">${e.lang}</button></div>
    </div>`,a.classList.add("show"),lu=!0,document.body.classList.remove("playing"),Te("#againBtn").addEventListener("click",()=>location.reload()),Te("#endLang").addEventListener("click",()=>{Oi=Oi==="ja"?"en":"ja",os(),np(Kf)})}function os(){let i=as();document.documentElement.lang=Oi,document.title=i.title+" \xB7 "+Wa.label,document.querySelectorAll(".series").forEach(e=>{e.textContent=`${Wa.label} ${Wa.no}`}),Te("#tTitle").textContent=i.title,Te("#tEn").textContent=Oi==="ja"?"ABYSSAL RICHES":"\u6DF1\u6DF5\u8CC7\u6E90",Te("#tSub").textContent=i.subtitle,Te("#tPlay").textContent=i.playtime,Te("#tCtrl").textContent=ni?i.controlsTouch:i.controlsPC,Te("#startBtn").textContent=i.start,Te("#langBtn").textContent=i.lang,Te("#langBtn2").textContent=i.lang,Te("#hintBtn").textContent=i.hint,Te("#setBtn").textContent=i.settings,Te("#soundBtn").textContent=i.sound+(Er.muted?" \xD7":""),Te("#pauseText").textContent=i.clickToPlay,Te("#useBtn").textContent=i.btn.use,Te("#lightBtn").textContent=i.btn.light,Te("#fireBtn").textContent=i.btn.fire,Te("#noise small").textContent=i.hud.noise,Te("#hull small").textContent=i.hud.hull,Te("#who").textContent=i.captain,Te("#relaxLabel").textContent=i.relax,Te("#relaxBtn").textContent=pt.relax?i.on:i.off,Te("#sensLabel").textContent=i.sens,Te("#fovLabel").textContent=i.fov,Te("#shakeLabel").textContent=i.shake,Te("#qLabel").textContent=i.quality,Te("#shakeBtn").textContent=pt.shake?i.on:i.off,Te("#qBtn").textContent=pt.quality==="high"?i.qHigh:i.qLow,Te("#setTitle").textContent=i.settings,Te("#closeSet").textContent=i.close,bn={}}function ou(){let i=pt.quality==="high";Vn.setPixelRatio(Math.min(window.devicePixelRatio||1,i?2:1)),dc.enabled=!0,dc.strength=i?.75:.6,op()}var Tr=new Set,sn={dYaw:0,dPitch:0,use:!1,light:!1,fire:!1},Wn={id:null,mx:0,mz:0},ii=!1,lu=!1,wr=!1,xi=!1;window.addEventListener("keydown",i=>{if(!ii)return;let e=i.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&i.preventDefault(),Tr.add(e),!i.repeat&&((e==="KeyE"||e==="Enter")&&(sn.use=!0),(e==="KeyF"||e==="KeyL")&&(sn.light=!0),e==="Space"&&(xi=!0),e==="KeyH"&&au.say(dn.hint(),9e3))});window.addEventListener("keyup",i=>{Tr.delete(i.code),i.code==="Space"&&(xi=!1)});window.addEventListener("blur",()=>{Tr.clear(),xi=!1});var Qf=()=>.0022*pt.sens,Ya=!("requestPointerLock"in wn);document.addEventListener("mousemove",i=>{ii&&(document.pointerLockElement!==wn&&!(Ya&&i.buttons)||(sn.dYaw+=i.movementX*Qf(),sn.dPitch+=i.movementY*Qf()))});document.addEventListener("pointerlockerror",()=>{Ya=!0,wr=!1,Te("#pause").classList.remove("show")});wn.addEventListener("mousedown",i=>{if(!(!ii||ni)){if(document.pointerLockElement!==wn&&!Ya){fc();return}i.button===0&&(dn.S.zone===6&&dn.S.mode==="helm"?xi=!0:sn.use=!0),i.button===2&&(sn.light=!0)}});wn.addEventListener("mouseup",i=>{i.button===0&&(xi=!1)});wn.addEventListener("contextmenu",i=>i.preventDefault());function fc(){if(!(ni||Ya))try{let i=wn.requestPointerLock({unadjustedMovement:!1});i&&i.catch&&i.catch(()=>wn.requestPointerLock())}catch{wn.requestPointerLock()}}document.addEventListener("pointerlockchange",()=>{ni||(wr=ii&&!lu&&!Ya&&document.pointerLockElement!==wn,Te("#pause").classList.toggle("show",wr&&!Te("#settings").classList.contains("show")),wr&&(Tr.clear(),xi=!1))});Te("#pause").addEventListener("click",()=>{fc()});var hc=56,tu=.12,cu=new Map,Rs=Te("#stick"),ip=Te("#knob");function Lv(){let i=Rs.getBoundingClientRect();return{x:i.left+i.width/2,y:i.top+i.height/2}}function sp(i){let e=Lv(),t=i.clientX-e.x,n=i.clientY-e.y,s=Math.hypot(t,n);s>hc&&(t*=hc/s,n*=hc/s);let r=Math.min(1,s/hc),a=r<tu?0:Math.pow((r-tu)/(1-tu),1.2),o=Math.atan2(n,t);Wn.mx=Math.cos(o)*a,Wn.mz=-Math.sin(o)*a,ip.style.transform=`translate(${t}px, ${n}px)`}function Dv(){Wn.id=null,Wn.mx=0,Wn.mz=0,ip.style.transform="",Rs.classList.remove("on")}Rs.addEventListener("touchstart",i=>{if(i.preventDefault(),i.stopPropagation(),!ii||Wn.id!==null)return;let e=i.changedTouches[0];Wn.id=e.identifier,Rs.classList.add("on"),sp(e)},{passive:!1});Rs.addEventListener("touchmove",i=>{i.preventDefault(),i.stopPropagation();for(let e of i.changedTouches)e.identifier===Wn.id&&sp(e)},{passive:!1});var rp=i=>{for(let e of i.changedTouches)e.identifier===Wn.id&&Dv()};Rs.addEventListener("touchend",rp);Rs.addEventListener("touchcancel",rp);wn.addEventListener("touchstart",i=>{if(ii){for(let e of i.changedTouches)cu.set(e.identifier,{x:e.clientX,y:e.clientY});i.preventDefault()}},{passive:!1});wn.addEventListener("touchmove",i=>{if(ii){for(let e of i.changedTouches){let t=cu.get(e.identifier);t&&(sn.dYaw+=(e.clientX-t.x)*.0058*pt.sens,sn.dPitch+=(e.clientY-t.y)*.0058*pt.sens,t.x=e.clientX,t.y=e.clientY)}i.preventDefault()}},{passive:!1});var ap=i=>{for(let e of i.changedTouches)cu.delete(e.identifier)};wn.addEventListener("touchend",ap);wn.addEventListener("touchcancel",ap);var hu=(i,e,t)=>{let n=Te(i);n.addEventListener("touchstart",s=>{s.preventDefault(),s.stopPropagation(),e(),n.classList.add("down")},{passive:!1}),n.addEventListener("touchend",s=>{s.preventDefault(),n.classList.remove("down"),t&&t()}),n.addEventListener("touchcancel",()=>{n.classList.remove("down"),t&&t()}),n.addEventListener("mousedown",s=>{s.stopPropagation(),e()}),t&&n.addEventListener("mouseup",t)};hu("#useBtn",()=>{sn.use=!0});hu("#lightBtn",()=>{sn.light=!0});hu("#fireBtn",()=>{xi=!0},()=>{xi=!1});Te("#startBtn").addEventListener("click",()=>{Er.init(),Te("#title").classList.remove("show"),document.body.classList.add("playing"),ii=!0,dn.start(),fc()});Te("#langBtn").addEventListener("click",()=>{let i=new URL(location.href);i.searchParams.set("lang",Oi==="ja"?"en":"ja"),location.replace(i.toString())});Te("#langBtn2").addEventListener("click",i=>{i.stopPropagation(),Oi=Oi==="ja"?"en":"ja",os()});Te("#hintBtn").addEventListener("click",i=>{i.stopPropagation(),Er.click(),au.say(dn.hint(),9e3)});Te("#soundBtn").addEventListener("click",i=>{i.stopPropagation(),Er.setMuted(!Er.muted),os()});Te("#setBtn").addEventListener("click",i=>{i.stopPropagation(),document.pointerLockElement&&document.exitPointerLock(),Te("#settings").classList.add("show"),Te("#pause").classList.remove("show")});Te("#closeSet").addEventListener("click",()=>{Te("#settings").classList.remove("show"),ii&&!lu&&(ni?wr=!1:fc())});Te("#sens").value=pt.sens;Te("#fov").value=pt.fov;Te("#sens").addEventListener("input",i=>{pt.sens=+i.target.value,qa()});Te("#fov").addEventListener("input",i=>{pt.fov=+i.target.value,qa()});Te("#relaxBtn").addEventListener("click",()=>{pt.relax=!pt.relax,dn.setRelax(pt.relax),qa(),os()});Te("#shakeBtn").addEventListener("click",()=>{pt.shake=!pt.shake,dn.setShake(pt.shake),qa(),os()});Te("#qBtn").addEventListener("click",()=>{pt.quality=pt.quality==="high"?"low":"high",qa(),ou(),os()});Xa.addEventListener("click",()=>Xa.classList.remove("show"));document.addEventListener("visibilitychange",()=>{document.hidden&&(Tr.clear(),xi=!1)});function op(){let i=window.innerWidth,e=window.innerHeight;Vn.setSize(i,e,!1),As.setSize(i,e),As.setPixelRatio(Vn.getPixelRatio()),dc.resolution.set(i/2,e/2),rs.aspect=i/e,rs.updateProjectionMatrix(),ru.uniforms.uAspect.value=i/e}window.addEventListener("resize",op);var jf=performance.now(),nu=0,iu=60;function lp(i){let e=Math.min(.05,(i-jf)/1e3);if(jf=i,iu=iu*.95+1/Math.max(e,.001)*.05,ii&&pt.quality==="high"&&iu<38?(nu+=e,nu>4&&(pt.quality="low",ou(),os())):nu=0,ii&&!wr&&!Te("#settings").classList.contains("show")){let a=c=>Tr.has(c),o=(a("KeyW")||a("ArrowUp")?1:0)-(a("KeyS")||a("ArrowDown")?1:0),l=(a("KeyD")||a("ArrowRight")?1:0)-(a("KeyA")||a("ArrowLeft")?1:0);Wn.id!==null&&(o=Wn.mz,l=Wn.mx),dn.step(e,{mx:l,mz:o,dYaw:sn.dYaw,dPitch:sn.dPitch,use:sn.use,light:sn.light,fire:xi})}else dn.step(e,{});sn.dYaw=0,sn.dPitch=0,sn.use=!1,sn.light=!1;let t=pt.fov+(pt.shake?dn.fov():dn.fov()*.4);dn.S.mode!=="title"&&Math.abs(rs.fov-t)>.05&&(rs.fov+=(t-rs.fov)*Math.min(1,e*4),rs.updateProjectionMatrix());let n=dn.look(),s=ru.uniforms;s.uTime.value=i/1e3%100,n.flash>jh&&Jf.copy(n.flashCol),jh=n.flash,s.uFlash.value=Math.min(.85,jh),s.uFlashCol.value.copy(Jf);let r=(a,o,l)=>a+(o-a)*Math.min(1,e*l);s.uDeep.value=r(s.uDeep.value,n.deep,1.5),s.uAlarm.value=r(s.uAlarm.value,n.alarm?1:0,4),s.uHeat.value=r(s.uHeat.value,pt.shake?n.heat:n.heat*.4,3),s.uWake.value=r(s.uWake.value,n.wake,3),s.uDescent.value=r(s.uDescent.value,n.descent,2),As.render(),uc&&(Cv(uc),uc=null),requestAnimationFrame(lp)}os();ou();Te("#title").classList.add("show");requestAnimationFrame(lp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
