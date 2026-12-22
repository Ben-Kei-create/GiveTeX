(()=>{var fh=0,kl=1,dh=2;var Ir=1,ph=2,Vs=3,Gi=0,mn=1,In=2,Si=0,Hs=1,Vi=2,zl=3,Gl=4,mh=5;var rs=100,gh=101,xh=102,_h=103,vh=104,yh=200,Mh=201,Sh=202,bh=203,Vl=204,Hl=205,Th=206,wh=207,Eh=208,Ah=209,Rh=210,Ch=211,Ph=212,Ih=213,Lh=214,Aa=0,Ra=1,Ca=2,Cs=3,Pa=4,Ia=5,La=6,Da=7,Wl=0,Dh=1,Nh=2,ri=0,Lr=1,Dr=2,Nr=3,as=4,Ur=5,Or=6,Br=7;var Xl=300,os=301,Ws=302,ro=303,ao=304,Ps=1e3,ni=1001,Na=1002,Qt=1003,Uh=1004;var Fr=1005;var Wt=1006,oo=1007;var qn=1008;var Sn=1009,ql=1010,Yl=1011,Xs=1012,lo=1013,Yn=1014,Zn=1015,sn=1016,co=1017,ho=1018,ls=1020,Zl=35902,$l=35899,Jl=1021,Kl=1022,$n=1023,vi=1026,bi=1027,Ql=1028,uo=1029,Hi=1030,fo=1031;var po=1033,kr=33776,zr=33777,Gr=33778,Vr=33779,mo=35840,go=35841,xo=35842,_o=35843,vo=36196,yo=37492,Mo=37496,So=37488,bo=37489,Hr=37490,To=37491,wo=37808,Eo=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Io=37814,Lo=37815,Do=37816,No=37817,Uo=37818,Oo=37819,Bo=37820,Fo=37821,ko=36492,zo=36494,Go=36495,Vo=36283,Ho=36284,Wr=36285,Wo=36286;var fr=2300,Ua=2301,wa=2302,Ll=2303,Dl=2400,Nl=2401,Ul=2402;var Oh=3200;var Xo=0,Bh=1,Ti="",Ut="srgb",dr="srgb-linear",pr="linear",dt="srgb";var Ea=7680;var Fh=519,kh=512,zh=513,Gh=514,jl=515,Vh=516,Hh=517,ec=518,tc=519,Wh=35044;var nc="300 es",Un=2e3,Is=2001;function df(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xh(){let n=mr("canvas");return n.style.display="block",n}var Hc={},Ls=null;function ic(...n){let e="THREE."+n.shift();Ls?Ls("log",e,...n):console.log(e,...n)}function qh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=qh(n);let e="THREE."+n.shift();if(Ls)Ls("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=qh(n);let e="THREE."+n.shift();if(Ls)Ls("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ur(...n){let e=n.join(" ");e in Hc||(Hc[e]=!0,qe(...n))}function Yh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zh={[Aa]:Aa,[Ca]:La,[Pa]:Pa,[Cs]:Ia,[Ra]:Ra,[La]:Ca,[Da]:Da,[Ia]:Cs},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hl=Math.PI/180,Oa=180/Math.PI;function Xr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function mf(n,e){return(n%e+e)%e}function ul(n,e,t){return(1-t)*n+t*e}function $h(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gf(n,e){if(e.constructor===Float32Array)return n;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function xf(n,e){if(e.constructor===Float32Array)return n;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var cc=class cc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cc.prototype.isVector2=!0;var Ve=cc,On=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],_=r[a+1],v=r[a+2],A=r[a+3];if(f!==A||l!==d||c!==_||u!==v){let m=l*d+c*_+u*v+f*A;m<0&&(d=-d,_=-_,v=-v,A=-A,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),h=Math.sin(S);g=Math.sin(g*S)/h,o=Math.sin(o*S)/h,l=l*g+d*o,c=c*g+_*o,u=u*g+v*o,f=f*g+A*o}else{l=l*g+d*o,c=c*g+_*o,u=u*g+v*o,f=f*g+A*o;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],d=r[a+1],_=r[a+2],v=r[a+3];return e[t]=o*v+u*f+l*_-c*d,e[t+1]=l*v+u*d+c*f-o*_,e[t+2]=c*v+u*_+o*d-l*f,e[t+3]=u*v-o*f-l*d-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),d=l(i/2),_=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*_*v,this._y=c*_*f-d*u*v,this._z=c*u*v+d*_*f,this._w=c*u*f-d*_*v;break;case"YXZ":this._x=d*u*f+c*_*v,this._y=c*_*f-d*u*v,this._z=c*u*v-d*_*f,this._w=c*u*f+d*_*v;break;case"ZXY":this._x=d*u*f-c*_*v,this._y=c*_*f+d*u*v,this._z=c*u*v+d*_*f,this._w=c*u*f-d*_*v;break;case"ZYX":this._x=d*u*f-c*_*v,this._y=c*_*f+d*u*v,this._z=c*u*v-d*_*f,this._w=c*u*f+d*_*v;break;case"YZX":this._x=d*u*f+c*_*v,this._y=c*_*f+d*u*v,this._z=c*u*v-d*_*f,this._w=c*u*f-d*_*v;break;case"XZY":this._x=d*u*f-c*_*v,this._y=c*_*f-d*u*v,this._z=c*u*v+d*_*f,this._w=c*u*f+d*_*v;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){let _=.5/Math.sqrt(d+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>f){let _=2*Math.sqrt(1+i-o-f);this._w=(u-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>f){let _=2*Math.sqrt(1+o-i-f);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+f-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hc=class hc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hc.prototype.isVector3=!0;var F=hc,fl=new F,Wc=new On,uc=class uc{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],_=i[5],v=i[8],A=s[0],m=s[3],g=s[6],S=s[1],h=s[4],b=s[7],R=s[2],w=s[5],x=s[8];return r[0]=a*A+o*S+l*R,r[3]=a*m+o*h+l*w,r[6]=a*g+o*b+l*x,r[1]=c*A+u*S+f*R,r[4]=c*m+u*h+f*w,r[7]=c*g+u*b+f*x,r[2]=d*A+_*S+v*R,r[5]=d*m+_*h+v*w,r[8]=d*g+_*b+v*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,_=c*r-a*l,v=t*f+i*d+s*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/v;return e[0]=f*A,e[1]=(s*c-u*i)*A,e[2]=(o*i-s*a)*A,e[3]=d*A,e[4]=(u*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=_*A,e[7]=(i*l-c*t)*A,e[8]=(a*t-i*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(e,t)),this}rotate(e){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-e)),this}translate(e,t){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};uc.prototype.isMatrix3=!0;var $e=uc,dl=new $e,Xc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _f(){let n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:e,whitePoint:i,transfer:pr,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var st=_f();function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ms,Ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ms===void 0&&(ms=mr("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_i(t[i]/255)*255):t[i]=_i(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vf=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var yf=0,ml=new F,fn=class n extends si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,r=Wt,a=qn,o=$n,l=Sn,c=n.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Xr(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Xl;fn.DEFAULT_ANISOTROPY=1;var fc=class fc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],_=l[5],v=l[9],A=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-A)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+A)<.1&&Math.abs(v+m)<.1&&Math.abs(c+_+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let h=(c+1)/2,b=(_+1)/2,R=(g+1)/2,w=(u+d)/4,x=(f+A)/4,E=(v+m)/4;return h>b&&h>R?h<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(h),s=w/i,r=x/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-v)*(m-v)+(f-A)*(f-A)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(f-A)/S,this.z=(d-u)/S,this.w=Math.acos((c+_+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fc.prototype.isVector4=!0;var Pt=fc,Fa=class extends si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Fa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gr=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var so=class so{constructor(e,t,i,s,r,a,o,l,c,u,f,d,_,v,A,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,d,_,v,A,m)}set(e,t,i,s,r,a,o,l,c,u,f,d,_,v,A,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=_,g[7]=v,g[11]=A,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new so().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,_=a*f,v=o*u,A=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=_+v*c,t[5]=d-A*c,t[9]=-o*l,t[2]=A-d*c,t[6]=v+_*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,_=l*f,v=c*u,A=c*f;t[0]=d+A*o,t[4]=v*o-_,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=_*o-v,t[6]=A+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,_=l*f,v=c*u,A=c*f;t[0]=d-A*o,t[4]=-a*f,t[8]=v+_*o,t[1]=_+v*o,t[5]=a*u,t[9]=A-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,_=a*f,v=o*u,A=o*f;t[0]=l*u,t[4]=v*c-_,t[8]=d*c+A,t[1]=l*f,t[5]=A*c+d,t[9]=_*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,_=a*c,v=o*l,A=o*c;t[0]=l*u,t[4]=A-d*f,t[8]=v*f+_,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=_*f+v,t[10]=d-A*f}else if(e.order==="XZY"){let d=a*l,_=a*c,v=o*l,A=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+A,t[5]=a*u,t[9]=_*f-v,t[2]=v*f-_,t[6]=o*u,t[10]=A*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mf,e,Sf)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ci.crossVectors(i,En),Ci.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ci.crossVectors(i,En)),Ci.normalize(),ra.crossVectors(En,Ci),s[0]=Ci.x,s[4]=ra.x,s[8]=En.x,s[1]=Ci.y,s[5]=ra.y,s[9]=En.y,s[2]=Ci.z,s[6]=ra.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],_=i[13],v=i[2],A=i[6],m=i[10],g=i[14],S=i[3],h=i[7],b=i[11],R=i[15],w=s[0],x=s[4],E=s[8],p=s[12],I=s[1],U=s[5],B=s[9],q=s[13],D=s[2],H=s[6],J=s[10],X=s[14],re=s[3],Y=s[7],ne=s[11],ie=s[15];return r[0]=a*w+o*I+l*D+c*re,r[4]=a*x+o*U+l*H+c*Y,r[8]=a*E+o*B+l*J+c*ne,r[12]=a*p+o*q+l*X+c*ie,r[1]=u*w+f*I+d*D+_*re,r[5]=u*x+f*U+d*H+_*Y,r[9]=u*E+f*B+d*J+_*ne,r[13]=u*p+f*q+d*X+_*ie,r[2]=v*w+A*I+m*D+g*re,r[6]=v*x+A*U+m*H+g*Y,r[10]=v*E+A*B+m*J+g*ne,r[14]=v*p+A*q+m*X+g*ie,r[3]=S*w+h*I+b*D+R*re,r[7]=S*x+h*U+b*H+R*Y,r[11]=S*E+h*B+b*J+R*ne,r[15]=S*p+h*q+b*X+R*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],_=e[14],v=e[3],A=e[7],m=e[11],g=e[15],S=l*_-c*d,h=o*_-c*f,b=o*d-l*f,R=a*_-c*u,w=a*d-l*u,x=a*f-o*u;return t*(A*S-m*h+g*b)-i*(v*S-m*R+g*w)+s*(v*h-A*R+g*x)-r*(v*b-A*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],_=e[11],v=e[12],A=e[13],m=e[14],g=e[15],S=t*o-i*a,h=t*l-s*a,b=t*c-r*a,R=i*l-s*o,w=i*c-r*o,x=s*c-r*l,E=u*A-f*v,p=u*m-d*v,I=u*g-_*v,U=f*m-d*A,B=f*g-_*A,q=d*g-_*m,D=S*q-h*B+b*U+R*I-w*p+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return e[0]=(o*q-l*B+c*U)*H,e[1]=(s*B-i*q-r*U)*H,e[2]=(A*x-m*w+g*R)*H,e[3]=(d*w-f*x-_*R)*H,e[4]=(l*I-a*q-c*p)*H,e[5]=(t*q-s*I+r*p)*H,e[6]=(m*b-v*x-g*h)*H,e[7]=(u*x-d*b+_*h)*H,e[8]=(a*B-o*I+c*E)*H,e[9]=(i*I-t*B-r*E)*H,e[10]=(v*w-A*b+g*S)*H,e[11]=(f*b-u*w-_*S)*H,e[12]=(o*p-a*U-l*E)*H,e[13]=(t*U-i*p+s*E)*H,e[14]=(A*h-v*R-m*S)*H,e[15]=(u*R-f*h+d*S)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,_=r*u,v=r*f,A=a*u,m=a*f,g=o*f,S=l*c,h=l*u,b=l*f,R=i.x,w=i.y,x=i.z;return s[0]=(1-(A+g))*R,s[1]=(_+b)*R,s[2]=(v-h)*R,s[3]=0,s[4]=(_-b)*w,s[5]=(1-(d+g))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(v+h)*x,s[9]=(m-S)*x,s[10]=(1-(d+A))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,u=1/o,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,t.setFromRotationMatrix(zn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Un,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),_=(i+s)/(i-s),v,A;if(l)v=r/(a-r),A=a*r/(a-r);else if(o===Un)v=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Is)v=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Un,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),_=-(i+s)/(i-s),v,A;if(l)v=1/(a-r),A=a/(a-r);else if(o===Un)v=-2/(a-r),A=-(a+r)/(a-r);else if(o===Is)v=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=v,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};so.prototype.isMatrix4=!0;var Et=so,gs=new F,zn=new Et,Mf=new F(0,0,0),Sf=new F(1,1,1),Ci=new F,ra=new F,En=new F,Yc=new Et,Zc=new On,Rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bf=0,$c=new F,xs=new On,di=new Et,aa=new F,or=new F,Tf=new F,wf=new On,Jc=new F(1,0,0),Kc=new F(0,1,0),Qc=new F(0,0,1),jc={type:"added"},Ef={type:"removed"},_s={type:"childadded",child:null},gl={type:"childremoved",child:null},Mn=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Rn,i=new On,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new $e}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return $c.copy(e).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?aa.copy(e):aa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(or,aa,this.up):di.lookAt(aa,or,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(di),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),_s.child=e,this.dispatchEvent(_s),_s.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ef),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,Tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),_=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),_.length>0&&(i.animations=_),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new F(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Af={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,i),g=this._getHandJoint(c,A);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),_=.02,v=.005;c.inputState.pinching&&d>_+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=_-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Af)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=mf(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xl(a,r,e+1/3),this.g=xl(a,r,e),this.b=xl(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=Jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return st.workingToColorSpace(hn.copy(this),e),Math.round(lt(hn.r*255,0,255))*65536+Math.round(lt(hn.g*255,0,255))*256+Math.round(lt(hn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(hn.copy(this),t);let i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Ut){st.workingToColorSpace(hn.copy(this),e);let t=hn.r,i=hn.g,s=hn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(oa);let i=ul(Pi.h,oa.h,t),s=ul(Pi.s,oa.s,t),r=ul(Pi.l,oa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Be;Be.NAMES=Jh;var _r=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new F,pi=new F,_l=new F,mi=new F,vs=new F,ys=new F,eh=new F,vl=new F,yl=new F,Ml=new F,Sl=new Pt,bl=new Pt,Tl=new Pt,Ni=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),pi.subVectors(i,t),_l.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(pi),l=Gn.dot(_l),c=pi.dot(pi),u=pi.dot(_l),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,_=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-_-v,v,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Sl.setScalar(0),bl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,i),Tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),pi.subVectors(e,t),Gn.cross(pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;vs.subVectors(s,i),ys.subVectors(r,i),vl.subVectors(e,i);let l=vs.dot(vl),c=ys.dot(vl);if(l<=0&&c<=0)return t.copy(i);yl.subVectors(e,s);let u=vs.dot(yl),f=ys.dot(yl);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(vs,a);Ml.subVectors(e,r);let _=vs.dot(Ml),v=ys.dot(Ml);if(v>=0&&_<=v)return t.copy(r);let A=_*c-l*v;if(A<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(ys,o);let m=u*v-_*f;if(m<=0&&f-u>=0&&_-v>=0)return eh.subVectors(r,s),o=(f-u)/(f-u+(_-v)),t.copy(s).addScaledVector(eh,o);let g=1/(m+A+d);return a=A*g,o=d*g,t.copy(i).addScaledVector(vs,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ca.subVectors(this.max,lr),Ms.subVectors(e.a,lr),Ss.subVectors(e.b,lr),bs.subVectors(e.c,lr),Ii.subVectors(Ss,Ms),Li.subVectors(bs,Ss),es.subVectors(Ms,bs);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-es.y,es.x,0];return!wl(t,Ms,Ss,bs,ca)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,Ms,Ss,bs,ca))?!1:(ha.crossVectors(Ii,Li),t=[ha.x,ha.y,ha.z],wl(t,Ms,Ss,bs,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new F,new F,new F,new F,new F,new F,new F,new F],Vn=new F,la=new Ui,Ms=new F,Ss=new F,bs=new F,Ii=new F,Li=new F,es=new F,lr=new F,ca=new F,ha=new F,ts=new F;function wl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ts.fromArray(n,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),u=i.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var zt=new F,ua=new Ve,Rf=0,ii=class extends si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.array)}};var yr=class extends ii{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Mr=class extends ii{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _t=class extends ii{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cf=new Ui,cr=new F,El=new F,Us=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(El)),this.expandByPoint(cr.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pf=0,Nn=new Et,Al=new Mn,Ts=new F,An=new Ui,hr=new Ui,Kt=new F,jt=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(df(e)?Mr:yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,i){return Nn.makeTranslation(e,t,i),this.applyMatrix4(Nn),this}scale(e,t,i){return Nn.makeScale(e,t,i),this.applyMatrix4(Nn),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(An.min,hr.min),An.expandByPoint(Kt),Kt.addVectors(An.max,hr.max),An.expandByPoint(Kt)):(An.expandByPoint(hr.min),An.expandByPoint(hr.max))}An.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kt.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),Kt.add(Ts)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ii(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let p=0;p<i.count;p++)o[p]=new F,l[p]=new F;let u=new F,f=new F,d=new F,_=new Ve,v=new Ve,A=new Ve,m=new F,g=new F;function S(p,I,U){c[p]=c[I]=c[U]=1,u.fromBufferAttribute(i,p),f.fromBufferAttribute(i,I),d.fromBufferAttribute(i,U),_.fromBufferAttribute(r,p),v.fromBufferAttribute(r,I),A.fromBufferAttribute(r,U),f.sub(u),d.sub(u),v.sub(_),A.sub(_);let B=1/(v.x*A.y-A.x*v.y);isFinite(B)&&(m.copy(f).multiplyScalar(A.y).addScaledVector(d,-v.y).multiplyScalar(B),g.copy(d).multiplyScalar(v.x).addScaledVector(f,-A.x).multiplyScalar(B),o[p].add(m),o[I].add(m),o[U].add(m),l[p].add(g),l[I].add(g),l[U].add(g))}let h=this.groups;h.length===0&&(h=[{start:0,count:e.count}]);for(let p=0,I=h.length;p<I;++p){let U=h[p],B=U.start,q=U.count;for(let D=B,H=B+q;D<H;D+=3)S(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new F,R=new F,w=new F,x=new F;function E(p){w.fromBufferAttribute(s,p),x.copy(w);let I=o[p];b.copy(I),b.sub(w.multiplyScalar(w.dot(I))).normalize(),R.crossVectors(x,I);let B=R.dot(l[p])<0?-1:1;a.setXYZW(p,b.x,b.y,b.z,B)}for(let p=0,I=i.count;p<I;++p)c[p]&&E(p);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ii(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,_=i.count;d<_;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let d=0,_=e.count;d<_;d+=3){let v=e.getX(d+0),A=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(A,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,_=t.count;d<_;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),_=0,v=0;for(let A=0,m=l.length;A<m;A++){o.isInterleavedBufferAttribute?_=l[A]*o.data.stride+o.offset:_=l[A]*u;for(let g=0;g<u;g++)d[v++]=c[_++]}return new ii(d,u,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],_=e(d,i);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let _=c[f];u.push(_.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,_=f.length;d<_;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rl=new F,If=new F,Lf=new $e,Hn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rl.subVectors(i,t).cross(If.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lf.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Df=0,Oi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Hs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Hl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new F,Cl=new F,fa=new F,da=new F,za=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Cl.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),da.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=da.dot(this.direction),l=-da.dot(fa),c=da.lengthSq(),u=Math.abs(1-a*a),f,d,_,v;if(u>0)if(f=a*l-o,d=a*o-l,v=r*u,f>=0)if(d>=-v)if(d<=v){let A=1/u;f*=A,d*=A,_=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),_=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),_=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),_=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),_=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),_=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),_=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cl).addScaledVector(fa,d),_}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,_=e.z-a.z,v=t.x-a.x,A=t.y-a.y,m=t.z-a.z,g=i.x-a.x,S=i.y-a.y,h=i.z-a.z,b=Math.abs(l),R=Math.abs(c),w=Math.abs(u),x,E,p,I,U,B,q,D,H,J,X,re;if(b>=R&&b>=w?(p=l,B=f,H=v,re=g,l>=0?(x=c,E=u,I=d,U=_,q=A,D=m,J=S,X=h):(x=u,E=c,I=_,U=d,q=m,D=A,J=h,X=S)):R>=w?(p=c,B=d,H=A,re=S,c>=0?(x=u,E=l,I=_,U=f,q=m,D=v,J=h,X=g):(x=l,E=u,I=f,U=_,q=v,D=m,J=g,X=h)):(p=u,B=_,H=m,re=h,u>=0?(x=l,E=c,I=f,U=d,q=v,D=A,J=g,X=S):(x=c,E=l,I=d,U=f,q=A,D=v,J=S,X=g)),p===0)return null;let Y=x/p,ne=E/p,ie=1/p,Ae=I-Y*B,He=U-ne*B,Q=q-Y*H,Me=D-ne*H,we=J-Y*re,Oe=X-ne*re,be=we*Me-Oe*Q,Ne=Ae*Oe-He*we,St=Q*He-Me*Ae;if(s){if(be<0||Ne<0||St<0)return null}else if((be<0||Ne<0||St<0)&&(be>0||Ne>0||St>0))return null;let Fe=be+Ne+St;if(Fe===0)return null;let ct=ie*(be*B+Ne*H+St*re);return(Fe>0?ct<0:ct>0)?null:this.at(ct/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},th=new Et,ns=new za,pa=new Us,nh=new F,ma=new F,ga=new F,xa=new F,Pl=new F,_a=new F,ih=new F,va=new F,ft=class extends Mn{constructor(e=new jt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Pl.fromBufferAttribute(f,e),a?_a.addScaledVector(Pl,u):_a.addScaledVector(Pl.sub(t),u))}t.add(_a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(pa.containsPoint(ns.origin)===!1&&(ns.intersectSphere(pa,nh)===null||ns.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),ns.copy(e.ray).applyMatrix4(th),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,A=d.length;v<A;v++){let m=d[v],g=a[m.materialIndex],S=Math.max(m.start,_.start),h=Math.min(o.count,Math.min(m.start+m.count,_.start+_.count));for(let b=S,R=h;b<R;b+=3){let w=o.getX(b),x=o.getX(b+1),E=o.getX(b+2);s=ya(this,g,e,i,c,u,f,w,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,_.start),A=Math.min(o.count,_.start+_.count);for(let m=v,g=A;m<g;m+=3){let S=o.getX(m),h=o.getX(m+1),b=o.getX(m+2);s=ya(this,a,e,i,c,u,f,S,h,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,A=d.length;v<A;v++){let m=d[v],g=a[m.materialIndex],S=Math.max(m.start,_.start),h=Math.min(l.count,Math.min(m.start+m.count,_.start+_.count));for(let b=S,R=h;b<R;b+=3){let w=b,x=b+1,E=b+2;s=ya(this,g,e,i,c,u,f,w,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,_.start),A=Math.min(l.count,_.start+_.count);for(let m=v,g=A;m<g;m+=3){let S=m,h=m+1,b=m+2;s=ya(this,a,e,i,c,u,f,S,h,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nf(n,e,t,i,s,r,a,o){let l;if(e.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:n}}function ya(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ma),n.getVertexPosition(l,ga),n.getVertexPosition(c,xa);let u=Nf(n,e,t,i,ma,ga,xa,ih);if(u){let f=new F;Ni.getBarycoord(ih,ma,ga,xa,f),s&&(u.uv=Ni.getInterpolatedAttribute(s,o,l,c,f,new Ve)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,o,l,c,f,new Ve)),a&&(u.normal=Ni.getInterpolatedAttribute(a,o,l,c,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ni.getNormal(ma,ga,xa,d.normal),u.face=d,u.barycoord=f}return u}var Ga=class extends fn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Qt,u=Qt,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=new Us,Uf=new Ve(.5,.5),Ma=new F,Bi=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],_=r[7],v=r[8],A=r[9],m=r[10],g=r[11],S=r[12],h=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,_-u,g-v,R-S).normalize(),s[1].setComponents(c+a,_+u,g+v,R+S).normalize(),s[2].setComponents(c+o,_+f,g+A,R+h).normalize(),s[3].setComponents(c-o,_-f,g-A,R-h).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,_-d,g-m,R-b).normalize();else if(s[4].setComponents(c-l,_-d,g-m,R-b).normalize(),t===Un)s[5].setComponents(c+l,_+d,g+m,R+b).normalize();else if(t===Is)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Uf.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sh=new Et,Va=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bi),i[s].setFromProjectionMatrix(sh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Sr=class extends fn{constructor(e,t,i,s,r=Wt,a=Wt,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var br=class extends fn{constructor(e=[],t=os,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wn=class extends fn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends fn{constructor(e,t,i=Yn,s,r,a,o=Qt,l=Qt,c,u=vi,f=1){if(u!==vi&&u!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tr=class extends yi{constructor(e,t=Yn,i=os,s,r,a=Qt,o=Qt,l,c=vi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class n extends jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,_=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function v(A,m,g,S,h,b,R,w,x,E,p){let I=b/x,U=R/E,B=b/2,q=R/2,D=w/2,H=x+1,J=E+1,X=0,re=0,Y=new F;for(let ne=0;ne<J;ne++){let ie=ne*U-q;for(let Ae=0;Ae<H;Ae++){let He=Ae*I-B;Y[A]=He*S,Y[m]=ie*h,Y[g]=D,c.push(Y.x,Y.y,Y.z),Y[A]=0,Y[m]=0,Y[g]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(Ae/x),f.push(1-ne/E),X+=1}}for(let ne=0;ne<E;ne++)for(let ie=0;ie<x;ie++){let Ae=d+ie+H*ne,He=d+ie+H*(ne+1),Q=d+(ie+1)+H*(ne+1),Me=d+(ie+1)+H*ne;l.push(Ae,He,Me),l.push(He,Q,Me),re+=6}o.addGroup(_,re,p),_+=re,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ss=class n extends jt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],_=[],v=0,A=[],m=i/2,g=0;S(),a===!1&&(e>0&&h(!0),t>0&&h(!1)),this.setIndex(u),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(_,2));function S(){let b=new F,R=new F,w=0,x=(t-e)/i;for(let E=0;E<=r;E++){let p=[],I=E/r,U=I*(t-e)+e;for(let B=0;B<=s;B++){let q=B/s,D=q*l+o,H=Math.sin(D),J=Math.cos(D);R.x=U*H,R.y=-I*i+m,R.z=U*J,f.push(R.x,R.y,R.z),b.set(H,x,J).normalize(),d.push(b.x,b.y,b.z),_.push(q,1-I),p.push(v++)}A.push(p)}for(let E=0;E<s;E++)for(let p=0;p<r;p++){let I=A[p][E],U=A[p+1][E],B=A[p+1][E+1],q=A[p][E+1];(e>0||p!==0)&&(u.push(I,U,q),w+=3),(t>0||p!==r-1)&&(u.push(U,B,q),w+=3)}c.addGroup(g,w,0),g+=w}function h(b){let R=v,w=new Ve,x=new F,E=0,p=b===!0?e:t,I=b===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*I,0),d.push(0,I,0),_.push(.5,.5),v++;let U=v;for(let B=0;B<=s;B++){let D=B/s*l+o,H=Math.cos(D),J=Math.sin(D);x.x=p*J,x.y=m*I,x.z=p*H,f.push(x.x,x.y,x.z),d.push(0,I,0),w.x=H*.5+.5,w.y=J*.5*I+.5,_.push(w.x,w.y),v++}for(let B=0;B<s;B++){let q=R+B,D=U+B;b===!0?u.push(D,D+1,q):u.push(D+1,D,q),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class n extends ss{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class n extends jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let h=new F,b=new F,R=new F;for(let w=0;w<t.length;w+=3)_(t[w+0],h),_(t[w+1],b),_(t[w+2],R),l(h,b,R,S)}function l(S,h,b,R){let w=R+1,x=[];for(let E=0;E<=w;E++){x[E]=[];let p=S.clone().lerp(b,E/w),I=h.clone().lerp(b,E/w),U=w-E;for(let B=0;B<=U;B++)B===0&&E===w?x[E][B]=p:x[E][B]=p.clone().lerp(I,B/U)}for(let E=0;E<w;E++)for(let p=0;p<2*(w-E)-1;p++){let I=Math.floor(p/2);p%2===0?(d(x[E][I+1]),d(x[E+1][I]),d(x[E][I])):(d(x[E][I+1]),d(x[E+1][I+1]),d(x[E+1][I]))}}function c(S){let h=new F;for(let b=0;b<r.length;b+=3)h.x=r[b+0],h.y=r[b+1],h.z=r[b+2],h.normalize().multiplyScalar(S),r[b+0]=h.x,r[b+1]=h.y,r[b+2]=h.z}function u(){let S=new F;for(let h=0;h<r.length;h+=3){S.x=r[h+0],S.y=r[h+1],S.z=r[h+2];let b=m(S)/2/Math.PI+.5,R=g(S)/Math.PI+.5;a.push(b,1-R)}v(),f()}function f(){for(let S=0;S<a.length;S+=6){let h=a[S+0],b=a[S+2],R=a[S+4],w=Math.max(h,b,R),x=Math.min(h,b,R);w>.9&&x<.1&&(h<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),R<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function _(S,h){let b=S*3;h.x=e[b+0],h.y=e[b+1],h.z=e[b+2]}function v(){let S=new F,h=new F,b=new F,R=new F,w=new Ve,x=new Ve,E=new Ve;for(let p=0,I=0;p<r.length;p+=9,I+=6){S.set(r[p+0],r[p+1],r[p+2]),h.set(r[p+3],r[p+4],r[p+5]),b.set(r[p+6],r[p+7],r[p+8]),w.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),E.set(a[I+4],a[I+5]),R.copy(S).add(h).add(b).divideScalar(3);let U=m(R);A(w,I+0,S,U),A(x,I+2,h,U),A(E,I+4,b,U)}}function A(S,h,b,R){R<0&&S.x===1&&(a[h]=S.x-1),b.x===0&&b.z===0&&(a[h]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Bs=class n extends Ha{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var qt=class n extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,d=t/l,_=[],v=[],A=[],m=[];for(let g=0;g<u;g++){let S=g*d-a;for(let h=0;h<c;h++){let b=h*f-r;v.push(b,-S,0),A.push(0,0,1),m.push(h/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let h=S+c*g,b=S+c*(g+1),R=S+1+c*(g+1),w=S+1+c*g;_.push(h,b,w),_.push(b,R,w)}this.setIndex(_),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(A,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fs=class n extends jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,d=new F,_=[],v=[],A=[],m=[];for(let g=0;g<=i;g++){let S=[],h=g/i,b=a+h*o,R=e*Math.cos(b),w=Math.sqrt(e*e-R*R),x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let p=E/t,I=s+p*r;f.x=-w*Math.cos(I),f.y=R,f.z=w*Math.sin(I),v.push(f.x,f.y,f.z),d.copy(f).normalize(),A.push(d.x,d.y,d.z),m.push(p+x,1-h),S.push(c++)}u.push(S)}for(let g=0;g<i;g++)for(let S=0;S<t;S++){let h=u[g][S+1],b=u[g][S],R=u[g+1][S],w=u[g+1][S+1];(g!==0||a>0)&&_.push(h,b,w),(g!==i-1||l<Math.PI)&&_.push(b,R,w)}this.setIndex(_),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(A,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(rh(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(rh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=cs(n[t]);for(let s in i)e[s]=i[s]}return e}function rh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Of(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var wi={clone:cs,merge:dn},Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ks=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xn=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wa=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Fi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,o=2*t-i;break;case Ul:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:a=e,l=2*i-t;break;case Ul:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,_=this._weightNext,v=(i-t)/(s-t),A=v*v,m=A*v,g=-d*m+2*d*A-d*v,S=(1+d)*m+(-1.5-2*d)*A+(-.5+d)*v+1,h=(-1-_)*m+(1.5+_)*A+.5*v,b=_*m-_*A;for(let R=0;R!==o;++R)r[R]=g*a[u+R]+S*a[c+R]+h*a[l+R]+b*a[f+R];return r}},Ya=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},Za=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$a=class extends Fi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(i-t)/(s-t),A=1-v;for(let m=0;m!==o;++m)r[m]=a[c+m]*A+a[l+m]*v;return r}let d=o*2,_=e-1;for(let v=0;v!==o;++v){let A=a[c+v],m=a[l+v],g=_*d+v*2,S=f[g],h=f[g+1],b=e*d+v*2,R=u[b],w=u[b+1],x=zf(i,t,S,R,s);r[v]=Kh(x,A,h,w,m)}return r}};function Kh(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function kf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function zf(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Kh(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=kf(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Sa(e.settings)&&(i.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break;case Ll:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Sa(this.settings)&&(ah(this.settings.inTangents,e),ah(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Sa(this.settings)&&(oh(this.settings.inTangents,e),oh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,d=f-i,_=f+i;for(let v=0;v!==i;++v){let A=t[f+v];if(A!==t[d+v]||A!==t[_+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let _=0;_!==i;++_)t[d+_]=t[f+_]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ah(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function oh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ua;var ki=class extends Pn{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=fr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Ka.prototype.ValueTypeName="number";var Qa=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},Er=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Pn{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=fr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};ja.prototype.ValueTypeName="vector";var eo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let _=c[f],v=c[f+1];if(_.global&&(_.lastIndex=0),_.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qh=new eo,to=class{constructor(e){this.manager=e!==void 0?e:Qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rr=class extends Ar{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Il=new Et,lh=new F,ch=new F,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(lh),ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ch),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ba=new F,Ta=new On,ti=new F,Cr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ba,Ta,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ta,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ba,Ta,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ta,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new F,hh=new Ve,uh=new Ve,un=class extends Cr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,hh,uh),t.subVectors(uh,hh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ol=class extends no{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},Mi=class extends Ar{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends Cr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Es=-90,As=1,Gs=class extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Es,As,e,t);s.layers=this.layers,this.add(s);let r=new un(Es,As,e,t);r.layers=this.layers,this.add(r);let a=new un(Es,As,e,t);a.layers=this.layers,this.add(a);let o=new un(Es,As,e,t);o.layers=this.layers,this.add(o);let l=new un(Es,As,e,t);l.layers=this.layers,this.add(l);let c=new un(Es,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let A=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=A,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,_),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},io=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Pr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Gf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Gf(){this._document.hidden===!1&&this.reset()}var ac="\\[\\]\\.:\\/",Vf=new RegExp("["+ac+"]","g"),oc="[^"+ac+"]",Hf="[^"+ac.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",oc),Xf=/(WCOD+)?/.source.replace("WCOD",Hf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),Yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),Zf=new RegExp("^"+Wf+Xf+qf+Yf+"$"),$f=["material","materials","bones","map"],Bl=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vf,"")}static parseTrackName(e){let t=Zf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$f.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Bl;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yx=new Float32Array(1);var dc=class dc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};dc.prototype.isMatrix2=!0;var Fl=dc;function lc(n,e,t,i){let s=Jf(i);switch(t){case Jl:return n*e;case Ql:return n*e/s.components*s.byteLength;case uo:return n*e/s.components*s.byteLength;case Hi:return n*e*2/s.components*s.byteLength;case fo:return n*e*2/s.components*s.byteLength;case Kl:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case po:return n*e*4/s.components*s.byteLength;case kr:case zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case go:case _o:return Math.max(n,16)*Math.max(e,8)/4;case mo:case xo:return Math.max(n,8)*Math.max(e,8)/2;case vo:case yo:case So:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case Hr:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ko:case zo:case Go:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vo:case Ho:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wr:case Wo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jf(n){switch(n){case Sn:case ql:return{byteLength:1,components:1};case Xs:case Yl:case sn:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case Yn:case lo:case Zn:return{byteLength:4,components:1};case Zl:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qf(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let _;if(c instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)_=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=n.SHORT;else if(c instanceof Uint32Array)_=n.UNSIGNED_INT;else if(c instanceof Int32Array)_=n.INT;else if(c instanceof Int8Array)_=n.BYTE;else if(c instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((_,v)=>_.start-v.start);let d=0;for(let _=1;_<f.length;_++){let v=f[d],A=f[_];A.start<=v.start+v.count+1?v.count=Math.max(v.count,A.start+A.count-v.start):(++d,f[d]=A)}f.length=d+1;for(let _=0,v=f.length;_<v;_++){let A=f[_];n.bufferSubData(c,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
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
#endif`,td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fd=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,bd=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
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
#endif`,Jd=`uniform sampler2D dfgLUT;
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
}`,Kd=`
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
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
}`,Fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform float backgroundBlurriness;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,ym=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Tm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:jf,alphahash_pars_fragment:ed,alphamap_fragment:td,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:ad,batching_pars_vertex:od,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:fd,bumpmap_pars_fragment:dd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:xd,color_fragment:_d,color_pars_fragment:vd,color_pars_vertex:yd,color_vertex:Md,common:Sd,defaultnormal_vertex:bd,displacementmap_pars_vertex:Td,displacementmap_vertex:wd,emissivemap_fragment:Ed,emissivemap_pars_fragment:Ad,colorspace_fragment:Rd,colorspace_pars_fragment:Cd,envmap_fragment:Pd,envmap_common_pars_fragment:Id,envmap_pars_fragment:Ld,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:Wd,envmap_vertex:Nd,fog_vertex:Ud,fog_pars_vertex:Od,fog_fragment:Bd,fog_pars_fragment:Fd,gradientmap_pars_fragment:kd,lightmap_pars_fragment:zd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Hd,lights_toon_fragment:Xd,lights_toon_pars_fragment:qd,lights_phong_fragment:Yd,lights_phong_pars_fragment:Zd,lights_physical_fragment:$d,lights_physical_pars_fragment:Jd,lights_fragment_begin:Kd,lights_fragment_maps:Qd,lights_fragment_end:jd,lightprobes_pars_fragment:ep,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:sp,map_fragment:rp,map_pars_fragment:ap,map_particle_fragment:op,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:hp,morphinstance_vertex:up,morphcolor_vertex:fp,morphnormal_vertex:dp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:xp,normal_pars_fragment:_p,normal_pars_vertex:vp,normal_vertex:yp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:wp,opaque_fragment:Ep,packing:Ap,premultiplied_alpha_fragment:Rp,project_vertex:Cp,dithering_fragment:Pp,dithering_pars_fragment:Ip,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Up,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:Fp,skinning_pars_vertex:kp,skinning_vertex:zp,skinnormal_vertex:Gp,specularmap_fragment:Vp,specularmap_pars_fragment:Hp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:Yp,uv_pars_fragment:Zp,uv_pars_vertex:$p,uv_vertex:Jp,worldpos_vertex:Kp,background_vert:Qp,background_frag:jp,backgroundCube_vert:em,backgroundCube_frag:tm,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:rm,distance_vert:am,distance_frag:om,equirect_vert:lm,equirect_frag:cm,linedashed_vert:hm,linedashed_frag:um,meshbasic_vert:fm,meshbasic_frag:dm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:vm,meshphong_vert:ym,meshphong_frag:Mm,meshphysical_vert:Sm,meshphysical_frag:bm,meshtoon_vert:Tm,meshtoon_frag:wm,points_vert:Em,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Pm,sprite_frag:Im},Te={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},oi={basic:{uniforms:dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:dn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:dn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:dn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Be(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:dn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:dn([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:dn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:dn([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:dn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:dn([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:dn([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:dn([Te.lights,Te.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};oi.physical={uniforms:dn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var qo={r:0,b:0,g:0},Lm=new Et,Mu=new $e;Mu.set(-1,0,0,0,1,0,0,0,1);function Dm(n,e,t,i,s,r){let a=new Be(0),o=s===!0?0:1,l,c,u=null,f=0,d=null;function _(S){let h=S.isScene===!0?S.background:null;if(h&&h.isTexture){let b=S.backgroundBlurriness>0;h=e.get(h,b)}return h}function v(S){let h=!1,b=_(S);b===null?m(a,o):b&&b.isColor&&(m(b,1),h=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||h)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function A(S,h){let b=_(h);b&&b.isCubeTexture?(c===void 0&&(c=new ft(new Cn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:cs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(h.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mu),c.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,(u!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ft(new qt(2,2),new en({name:"BackgroundMaterial",uniforms:cs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,l.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,h){S.getRGB(qo,rc(n)),t.buffers.color.setClear(qo.r,qo.g,qo.b,h,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,h=1){a.set(S),o=h,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:v,addToRenderList:A,dispose:g}}function Nm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(U,B,q,D,H){let J=!1,X=f(U,D,q,B);r!==X&&(r=X,c(r.object)),J=_(U,D,q,H),J&&v(U,D,q,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(U,B,q,D),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function f(U,B,q,D){let H=D.wireframe===!0,J=i[B.id];J===void 0&&(J={},i[B.id]=J);let X=U.isInstancedMesh===!0?U.id:0,re=J[X];re===void 0&&(re={},J[X]=re);let Y=re[q.id];Y===void 0&&(Y={},re[q.id]=Y);let ne=Y[H];return ne===void 0&&(ne=d(l()),Y[H]=ne),ne}function d(U){let B=[],q=[],D=[];for(let H=0;H<t;H++)B[H]=0,q[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:D,object:U,attributes:{},index:null}}function _(U,B,q,D){let H=r.attributes,J=B.attributes,X=0,re=q.getAttributes();for(let Y in re)if(re[Y].location>=0){let ie=H[Y],Ae=J[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(Ae=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(Ae=U.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function v(U,B,q,D){let H={},J=B.attributes,X=0,re=q.getAttributes();for(let Y in re)if(re[Y].location>=0){let ie=J[Y];ie===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor));let Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),H[Y]=Ae,X++}r.attributes=H,r.attributesNum=X,r.index=D}function A(){let U=r.newAttributes;for(let B=0,q=U.length;B<q;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let q=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;q[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),H[U]!==B&&(n.vertexAttribDivisor(U,B),H[U]=B)}function S(){let U=r.newAttributes,B=r.enabledAttributes;for(let q=0,D=B.length;q<D;q++)B[q]!==U[q]&&(n.disableVertexAttribArray(q),B[q]=0)}function h(U,B,q,D,H,J,X){X===!0?n.vertexAttribIPointer(U,B,q,H,J):n.vertexAttribPointer(U,B,q,D,H,J)}function b(U,B,q,D){A();let H=D.attributes,J=q.getAttributes(),X=B.defaultAttributeValues;for(let re in J){let Y=J[re];if(Y.location>=0){let ne=H[re];if(ne===void 0&&(re==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),re==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor)),ne!==void 0){let ie=ne.normalized,Ae=ne.itemSize,He=e.get(ne);if(He===void 0)continue;let Q=He.buffer,Me=He.type,we=He.bytesPerElement,Oe=Me===n.INT||Me===n.UNSIGNED_INT||ne.gpuType===lo;if(ne.isInterleavedBufferAttribute){let be=ne.data,Ne=be.isInterleavedBuffer===!0?be.stride:be.itemSize,St=ne.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Fe=0;Fe<Y.locationSize;Fe++)g(Y.location+Fe,be.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Fe=0;Fe<Y.locationSize;Fe++)m(Y.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Fe=0;Fe<Y.locationSize;Fe++)h(Y.location+Fe,Ae/Y.locationSize,Me,ie,Ne*we,(St+Ae/Y.locationSize*Fe)*we,Oe)}else{if(ne.isInstancedBufferAttribute){for(let be=0;be<Y.locationSize;be++)g(Y.location+be,ne.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<Y.locationSize;be++)m(Y.location+be);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let be=0;be<Y.locationSize;be++)h(Y.location+be,Ae/Y.locationSize,Me,ie,Ae*we,Ae/Y.locationSize*be*we,Oe)}}else if(X!==void 0){let ie=X[re];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(Y.location,ie);break;case 3:n.vertexAttrib3fv(Y.location,ie);break;case 4:n.vertexAttrib4fv(Y.location,ie);break;default:n.vertexAttrib1fv(Y.location,ie)}}}}S()}function R(){p();for(let U in i){let B=i[U];for(let q in B){let D=B[q];for(let H in D){let J=D[H];for(let X in J)u(J[X].object),delete J[X];delete D[H]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let q in B){let D=B[q];for(let H in D){let J=D[H];for(let X in J)u(J[X].object),delete J[X];delete D[H]}}delete i[U.id]}function x(U){for(let B in i){let q=i[B];for(let D in q){let H=q[D];if(H[U.id]===void 0)continue;let J=H[U.id];for(let X in J)u(J[X].object),delete J[X];delete H[U.id]}}}function E(U){for(let B in i){let q=i[B],D=U.isInstancedMesh===!0?U.id:0,H=q[D];if(H!==void 0){for(let J in H){let X=H[J];for(let re in X)u(X[re].object),delete X[re];delete H[J]}delete q[D],Object.keys(q).length===0&&delete i[B]}}}function p(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:p,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:A,enableAttribute:m,disableUnusedAttributes:S}}function Um(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let _=0;_<u;_++)d+=c[_];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Om(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==$n&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==Zn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),h=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:_,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:h,maxFragmentUniforms:b,maxSamples:R,samples:w}}function Bm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Hn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let _=f.length!==0||d||i!==0||s;return s=d,i=f.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,_){let v=f.clippingPlanes,A=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{let S=r?0:i,h=S*4,b=g.clippingState||null;l.value=b,b=u(v,d,h,_);for(let R=0;R!==h;++R)b[R]=t[R];g.clippingState=b,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,_,v){let A=f!==null?f.length:0,m=null;if(A!==0){if(m=l.value,v!==!0||m===null){let g=_+A*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let h=0,b=_;h!==A;++h,b+=4)a.copy(f[h]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}var Zr=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Si});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=Wt),new Gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},jh=256,Fm=3,km=20,Su=256,bu=16,zm=3,Gm=new F,Vm=new Be,Zo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new ft(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Gm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,_=l.autoClearDepth,v=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(Vm));let m=new Gs(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=_,l.autoClearStencil=v,e.background=A,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jh,$h(e))}_fromTexture(e,t){e.mapping===os||e.mapping===Ws?this._setSize(e.image.length===0?jh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=eu(e,!1,!1),i=Math.log2(e)-Fm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===os||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hm(),this._integrationMaterial=Wm());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-zm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Su*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xm());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function eu(n,e,t){return new Zr(n,{minFilter:qn,generateMipmaps:e,type:sn,colorSpace:dr,depthBuffer:t})}function $r(n,e,t){return new en({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:mn,blending:Si,depthTest:!1,depthWrite:!1})}function Hm(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Su}u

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
	`)}function Wm(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bu}},`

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
	`)}function Xm(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${km}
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
	`)}function tu(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nu(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,_=!1){return d==null?null:_?a(d):r(d)}function r(d){if(d&&d.isTexture){let _=d.mapping;if(_===ro||_===ao)if(e.has(d)){let v=e.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let A=new Zr(v.height);return A.fromEquirectangularTexture(n,d),e.set(d,A),d.addEventListener("dispose",c),o(A.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let _=d.mapping,v=_===ro||_===ao,A=_===os||_===Ws;if(v||A){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Zo(n)),m=v?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return v&&S&&S.height>0||A&&S&&l(S)?(i===null&&(i=new Zo(n)),m=v?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,_){return _===ro?d.mapping=os:_===ao&&(d.mapping=Ws),d}function l(d){let _=0,v=6;for(let A=0;A<v;A++)d[A]!==void 0&&_++;return _===v}function c(d){let _=d.target;_.removeEventListener("dispose",c);let v=e.get(_);v!==void 0&&(e.delete(_),v.dispose())}function u(d){let _=d.target;_.removeEventListener("dispose",u);let v=t.get(_);v!==void 0&&(t.delete(_),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Ym(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ur("WebGLRenderer: "+i+" extension not supported."),s}}}function Zm(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let A=r.get(v);A&&(e.remove(A),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function u(v){let A=v.attributes;for(let m in A)e.update(A[m],n.ARRAY_BUFFER)}function f(v){let A=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let S=A!==null?A.array.length:m.array.length/3-1,h=m.count>=65535?Mr:yr,b=new h(Math.ceil(S/3)*6,1),R=b.array;if(A!==null){let x=A.array;g=A.version;for(let E=0,p=0;E<S;E+=3){let I=x[E+0],U=x[E+1],B=x[E+2];R[p++]=I,R[p++]=U,R[p++]=U,R[p++]=B,R[p++]=B,R[p++]=I}}else{g=m.version;for(let x=0,E=0;x<S;x+=3){let p=x+0,I=x+1,U=x+2;R[E++]=p,R[E++]=I,R[E++]=I,R[E++]=U,R[E++]=U,R[E++]=p}}b.version=g;let w=r.get(v);w&&e.remove(w),r.set(v,b)}function d(v){let A=r.get(v);if(A){let m=v.index;m!==null&&A.version<m.version&&f(v)}else f(v);return r.get(v)}function _(){for(let v in s){let A=s[v].deref();A!==void 0&&l(A)}}return{get:c,update:u,getWireframeAttribute:d,dispose:_}}function $m(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,_){_!==0&&(n.drawElementsInstanced(i,d,r,f*a,_),t.update(d,i,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,_);let A=0;for(let m=0;m<_;m++)A+=d[m];t.update(A,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Jm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Km(n,e,t){let i=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let p=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],h=0;_===!0&&(h=1),v===!0&&(h=2),A===!0&&(h=3);let b=o.attributes.position.count*h,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*R*4*f),x=new gr(w,b,R,f);x.type=Zn,x.needsUpdate=!0;let E=h*4;for(let I=0;I<f;I++){let U=m[I],B=g[I],q=S[I],D=b*R*4*I;for(let H=0;H<U.count;H++){let J=H*E;_===!0&&(s.fromBufferAttribute(U,H),w[D+J+0]=s.x,w[D+J+1]=s.y,w[D+J+2]=s.z,w[D+J+3]=0),v===!0&&(s.fromBufferAttribute(B,H),w[D+J+4]=s.x,w[D+J+5]=s.y,w[D+J+6]=s.z,w[D+J+7]=0),A===!0&&(s.fromBufferAttribute(q,H),w[D+J+8]=s.x,w[D+J+9]=s.y,w[D+J+10]=s.z,w[D+J+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Ve(b,R)},i.set(o,d),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let A=0;A<c.length;A++)_+=c[A];let v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Qm(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==u&&(_.update(),r.set(_,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var jm={[Lr]:"LINEAR_TONE_MAPPING",[Dr]:"REINHARD_TONE_MAPPING",[Nr]:"CINEON_TONE_MAPPING",[as]:"ACES_FILMIC_TONE_MAPPING",[Or]:"AGX_TONE_MAPPING",[Br]:"NEUTRAL_TONE_MAPPING",[Ur]:"CUSTOM_TONE_MAPPING"};function e0(n,e,t,i,s,r){let a=new Xt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new jt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new ks({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(u,f),_=new zs(-1,1,1,-1,0,1),v=null,A=null,m=!1,g,S=null,h=[],b=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),l!==null&&l.setSize(R,w);for(let x=0;x<h.length;x++){let E=h[x];E.setSize&&E.setSize(R,w)}},this.setEffects=function(R){h=R,b=h.length>0&&h[0].isRenderPass===!0;let w=a.width,x=a.height;h.length>0&&o===null&&(o=new Xt(w,x,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(w,x,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&h.some(p=>p.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new yi(w,x),r===!0&&(c.format=bi,c.type=ls)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let p=0;p<h.length;p++){let I=h[p];I.setSize&&I.setSize(w,x),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,w){if(m||R.toneMapping===ri&&h.length===0)return!1;if(S=w,w!==null){let x=w.width,E=w.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return b===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=ri,!0},this.hasRenderPass=function(){return b},this.end=function(R,w){R.toneMapping=g,m=!0;let x=a,E=o;for(let p=0;p<h.length;p++){let I=h[p];I.enabled!==!1&&(I.render(R,E,x,w),I.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(v!==R.outputColorSpace||A!==R.toneMapping){v=R.outputColorSpace,A=R.toneMapping,f.defines={},st.getTransfer(v)===dt&&(f.defines.SRGB_TRANSFER="");let p=jm[A];p&&(f.defines[p]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(S),R.render(d,_),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Tu=new fn,wu=new yi(1,1),Eu=new Tr(1),Au=new gr,Ru=new ka,Cu=new br,iu=[],su=[],ru=new Float32Array(16),au=new Float32Array(9),ou=new Float32Array(4);function Ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=iu[s];if(r===void 0&&(r=new Float32Array(s),iu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jo(n,e){let t=su[e];t===void 0&&(t=new Int32Array(e),su[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function r0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;ou.set(i),n.uniformMatrix2fv(this.addr,!1,ou),Zt(t,i)}}function a0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;au.set(i),n.uniformMatrix3fv(this.addr,!1,au),Zt(t,i)}}function o0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;ru.set(i),n.uniformMatrix4fv(this.addr,!1,ru),Zt(t,i)}}function l0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function h0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function u0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function f0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function p0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function m0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function Ko(n){return n.version===0&&(n.compareFunction=tc,n.needsUpdate=!0),n}function g0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ko(wu):r=Tu,t.setTexture2D(e||r,s)}function x0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ru,s)}function _0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ko(Eu):r=Cu,t.setTextureCube(e||r,s)}function v0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Au,s)}function y0(n){switch(n){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return f0;case 36294:return d0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return v0}}function M0(n,e){n.uniform1fv(this.addr,e)}function S0(n,e){let t=Ys(e,this.size,2);n.uniform2fv(this.addr,t)}function b0(n,e){let t=Ys(e,this.size,3);n.uniform3fv(this.addr,t)}function T0(n,e){let t=Ys(e,this.size,4);n.uniform4fv(this.addr,t)}function w0(n,e){let t=Ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function E0(n,e){let t=Ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A0(n,e){let t=Ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function R0(n,e){n.uniform1iv(this.addr,e)}function C0(n,e){n.uniform2iv(this.addr,e)}function P0(n,e){n.uniform3iv(this.addr,e)}function I0(n,e){n.uniform4iv(this.addr,e)}function L0(n,e){n.uniform1uiv(this.addr,e)}function D0(n,e){n.uniform2uiv(this.addr,e)}function N0(n,e){n.uniform3uiv(this.addr,e)}function U0(n,e){n.uniform4uiv(this.addr,e)}function O0(n,e,t){let i=this.cache,s=e.length,r=Jo(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ko(wu):a=Tu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function B0(n,e,t){let i=this.cache,s=e.length,r=Jo(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ru,r[a])}function F0(n,e,t){let i=this.cache,s=e.length,r=Jo(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ko(Eu):a=Cu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function k0(n,e,t){let i=this.cache,s=e.length,r=Jo(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Au,r[a])}function z0(n){switch(n){case 5126:return M0;case 35664:return S0;case 35665:return b0;case 35666:return T0;case 35674:return w0;case 35675:return E0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return I0;case 5125:return L0;case 36294:return D0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return k0}}var gc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=y0(t.type)}},xc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},_c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},pc=/(\w+)(\])?(\[|\.)?/g;function lu(n,e){n.seq.push(e),n.map[e.id]=e}function G0(n,e,t){let i=n.name,s=i.length;for(pc.lastIndex=0;;){let r=pc.exec(i),a=pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lu(t,c===void 0?new gc(o,n,e):new xc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new _c(o),lu(t,f)),t=f}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);G0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function cu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var V0=37297,H0=0;function W0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var hu=new $e;function X0(n){st._getMatrix(hu,st.workingColorSpace,n);let e=`mat3( ${hu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case pr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function uu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+W0(n.getShaderSource(e),o)}else return r}function q0(n,e){let t=X0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y0={[Lr]:"Linear",[Dr]:"Reinhard",[Nr]:"Cineon",[as]:"ACESFilmic",[Or]:"AgX",[Br]:"Neutral",[Ur]:"Custom"};function Z0(n,e){let t=Y0[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new F;function $0(){st.getLuminanceCoefficients(Yo);let n=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function K0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Q0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Yr(n){return n!==""}function fu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function du(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(n){return n.replace(j0,eg)}function eg(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vc(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(n){return n.replace(tg,ng)}function ng(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ig={[Ir]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function sg(n){return ig[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rg={[Ws]:"ENVMAP_MODE_REFRACTION"};function ag(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var og={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Dh]:"ENVMAP_BLENDING_MIX",[Nh]:"ENVMAP_BLENDING_ADD"};function lg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":og[n.combine]||"ENVMAP_BLENDING_NONE"}function cg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=sg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ag(t),f=lg(t),d=J0(t),_=K0(r),v=s.createProgram(),A,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Yr).join(`
`),A.length>0&&(A+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Yr).join(`
`),m.length>0&&(m+=`
`)):(A=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),m=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?tt.tonemapping_pars_fragment:"",t.toneMapping!==ri?Z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),$0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),a=vc(a),a=fu(a,t),a=du(a,t),o=vc(o),o=fu(o,t),o=du(o,t),a=pu(a),o=pu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,A=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,m=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+A+a,h=g+m+o,b=cu(s,s.VERTEX_SHADER,S),R=cu(s,s.FRAGMENT_SHADER,h);s.attachShader(v,b),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(b)||"",q=s.getShaderInfoLog(R)||"",D=U.trim(),H=B.trim(),J=q.trim(),X=!0,re=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,R);else{let Y=uu(s,b,"vertex"),ne=uu(s,R,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+Y+`
`+ne)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(H===""||J==="")&&(re=!1);re&&(I.diagnostics={runnable:X,programLog:D,vertexShader:{log:H,prefix:A},fragmentShader:{log:J,prefix:m}})}s.deleteShader(b),s.deleteShader(R),x=new qs(s,v),E=Q0(s,v)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let p=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(v,V0)),p},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=R,this}var hg=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mc(e),t.set(e,i)),i}},Mc=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function ug(n){return n===Hi||n===Hr||n===Wr}function fg(n,e,t,i,s,r){let a=new xr,o=new yc,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,E,p,I,U,B){let q=I.fog,D=U.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||H,J),re=d[x.type],Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ne=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=ne!==void 0?ne.length:0,Ae=0;D.morphAttributes.position!==void 0&&(Ae=1),D.morphAttributes.normal!==void 0&&(Ae=2),D.morphAttributes.color!==void 0&&(Ae=3);let He,Q,Me,we;if(re){let ve=oi[re];He=ve.vertexShader,Q=ve.fragmentShader}else{He=x.vertexShader,Q=x.fragmentShader;let ve=o.getVertexShaderStage(x),mt=o.getFragmentShaderStage(x);o.update(x,ve,mt),Me=ve.id,we=mt.id}let Oe=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,Fe=!!x.map,ct=!!x.matcap,Re=!!X,Se=Re&&X.isPMREMTexture===!0,ht=!!x.aoMap,vt=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,Gt=!!x.displacementMap,Rt=!!x.emissiveMap,Bt=!!x.metalnessMap,_n=!!x.roughnessMap,vn=x.anisotropy>0,O=x.clearcoat>0,an=x.diffuseRoughness>0,We=x.dispersion>0,yt=x.retroreflectivity>0,_e=x.iridescence>0,Nt=x.sheen>0,Ge=x.transmission>0,Ye=vn&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,y=O&&!!x.clearcoatNormalMap,z=O&&!!x.clearcoatRoughnessMap,ae=an&&!!x.diffuseRoughnessMap,te=_e&&!!x.iridescenceMap,he=_e&&!!x.iridescenceThicknessMap,me=Nt&&!!x.sheenColorMap,Z=Nt&&!!x.sheenRoughnessMap,j=!!x.specularMap,de=!!x.specularColorMap,L=!!x.specularIntensityMap,ee=Ge&&!!x.transmissionMap,$=Ge&&!!x.thicknessMap,pe=!!x.gradientMap,le=!!x.alphaMap,fe=x.alphaTest>0,Ce=!!x.alphaHash,je=!!x.extensions,oe=ri;x.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(oe=n.toneMapping);let ke=Se?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Je={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:Q,defines:x.defines,customVertexShaderID:Me,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:ct,envMap:Re,envMapMode:Re&&X.mapping,envMapPMREM:Se,envMapMaxLod:Se?ke.length-1:null,envMapSize:Se?ke[0].width:null,aoMap:ht,lightMap:vt,bumpMap:Dt,normalMap:pt,displacementMap:Gt,emissiveMap:Rt,normalMapObjectSpace:pt&&x.normalMapType===Bh,normalMapTangentSpace:pt&&x.normalMapType===Xo,packedNormalMap:pt&&x.normalMapType===Xo&&ug(x.normalMap.format),metalnessMap:Bt,roughnessMap:_n,anisotropy:vn,anisotropyMap:Ye,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:an,diffuseRoughnessMap:ae,dispersion:We,retroreflection:yt,iridescence:_e,iridescenceMap:te,iridescenceThicknessMap:he,sheen:Nt,sheenColorMap:me,sheenRoughnessMap:Z,specularMap:j,specularColorMap:de,specularIntensityMap:L,transmission:Ge,transmissionMap:ee,thicknessMap:$,gradientMap:pe,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:Ce,combine:x.combine,mapUv:Fe&&_(x.map.channel),aoMapUv:ht&&_(x.aoMap.channel),lightMapUv:vt&&_(x.lightMap.channel),bumpMapUv:Dt&&_(x.bumpMap.channel),normalMapUv:pt&&_(x.normalMap.channel),displacementMapUv:Gt&&_(x.displacementMap.channel),emissiveMapUv:Rt&&_(x.emissiveMap.channel),metalnessMapUv:Bt&&_(x.metalnessMap.channel),roughnessMapUv:_n&&_(x.roughnessMap.channel),anisotropyMapUv:Ye&&_(x.anisotropyMap.channel),clearcoatMapUv:C&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&_(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&_(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&_(x.sheenRoughnessMap.channel),specularMapUv:j&&_(x.specularMap.channel),specularColorMapUv:de&&_(x.specularColorMap.channel),specularIntensityMapUv:L&&_(x.specularIntensityMap.channel),transmissionMapUv:ee&&_(x.transmissionMap.channel),thicknessMapUv:$&&_(x.thicknessMap.channel),alphaMapUv:le&&_(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(pt||vn),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Fe||le),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:be,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&p.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:Rt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===In,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function A(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let p in x.defines)E.push(p),E.push(x.defines[p]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let E=d[x.type],p;if(E){let I=oi[E];p=wi.clone(I.uniforms)}else p=x.uniforms;return p}function h(x,E){let p=u.get(E);return p!==void 0?++p.usedTimes:(p=new cg(n,E,x,s),c.push(p),u.set(E,p)),p}function b(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:A,getUniforms:S,acquireProgram:h,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:w}}function dg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function pg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let _=0;return d.isInstancedMesh&&(_+=2),d.isSkinnedMesh&&(_+=1),_}function o(d,_,v,A,m,g){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:_,material:v,materialVariant:a(d),groupOrder:A,renderOrder:d.renderOrder,z:m,group:g},n[e]=S):(S.id=d.id,S.object=d,S.geometry=_,S.material=v,S.materialVariant=a(d),S.groupOrder=A,S.renderOrder=d.renderOrder,S.z=m,S.group=g),e++,S}function l(d,_,v,A,m,g,S){S.reversedDepth===!0&&(m=-m);let h=o(d,_,v,A,m,g);v.transmission>0?i.push(h):v.transparent===!0?s.push(h):t.push(h)}function c(d,_,v,A,m,g){let S=o(d,_,v,A,m,g);v.transmission>0?i.unshift(S):v.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,_){t.length>1&&t.sort(d||pg),i.length>1&&i.sort(_||gu),s.length>1&&s.sort(_||gu)}function f(){for(let d=e,_=n.length;d<_;d++){let v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function mg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new xu,n.set(i,[a])):s>=r.length?(a=new xu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Be};break;case"SpotLight":t={position:new F,direction:new F,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function xg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _g=0;function vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yg(n){let e=new gg,t=xg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Et,a=new Et;function o(c){let u=0,f=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let _=0,v=0,A=0,m=0,g=0,S=0,h=0,b=0,R=0,w=0,x=0,E=0,p=0,I=0;c.sort(vg);for(let B=0,q=c.length;B<q;B++){let D=c[B],H=D.color,J=D.intensity,X=D.distance,re=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Hi?re=D.shadow.map.texture:re=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=H.r*J,f+=H.g*J,d+=H.b*J;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],J);I++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ne=D.shadow,ie=t.get(D);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[v]=ie,i.sunShadowMap[v]=re;let Ae=ne.getViewportCount();for(let He=0;He<Ae;He++)i.sunShadowMatrix[A+He]=ne.getMatrix(He),i.sunShadowCascade[A+He]=ne._cascadeData[He];A+=Ae,v++}i.sun[_]=Y,_++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ne=D.shadow,ie=t.get(D);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=re,i.directionalShadowMatrix[m]=D.shadow.matrix,R++}i.directional[m]=Y,m++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(H).multiplyScalar(J),Y.distance=X,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[S]=Y;let ne=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,ne.updateMatrices(D),D.castShadow&&p++),i.spotLightMatrix[S]=ne.matrix,D.castShadow){let ie=t.get(D);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,i.spotShadow[S]=ie,i.spotShadowMap[S]=re,x++}S++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(H).multiplyScalar(J),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[h]=Y,h++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let ne=D.shadow,ie=t.get(D);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=re,i.pointShadowMatrix[g]=D.shadow.matrix,w++}i.point[g]=Y,g++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(J),Y.groundColor.copy(D.groundColor).multiplyScalar(J),i.hemi[b]=Y,b++}}h>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let U=i.hash;(U.sunLength!==_||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==S||U.rectAreaLength!==h||U.hemiLength!==b||U.numSunShadows!==v||U.numDirectionalShadows!==R||U.numPointShadows!==w||U.numSpotShadows!==x||U.numSpotMaps!==E||U.numLightProbes!==I)&&(i.sun.length=_,i.directional.length=m,i.spot.length=S,i.rectArea.length=h,i.point.length=g,i.hemi.length=b,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-p,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=p,i.numLightProbes=I,U.sunLength=_,U.directionalLength=m,U.pointLength=g,U.spotLength=S,U.rectAreaLength=h,U.hemiLength=b,U.numSunShadows=v,U.numDirectionalShadows=R,U.numPointShadows=w,U.numSpotShadows=x,U.numSpotMaps=E,U.numLightProbes=I,i.version=_g++)}function l(c,u){let f=0,d=0,_=0,v=0,A=0,m=0,g=u.matrixWorldInverse;for(let S=0,h=c.length;S<h;S++){let b=c[S];if(b.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(b.isSpotLight){let R=i.spot[v];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),v++}else if(b.isRectAreaLight){let R=i.rectArea[A];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),A++}else if(b.isPointLight){let R=i.point[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),_++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function _u(n){let e=new yg(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new _u(n),e.set(s,[o])):r>=a.length?(o=new _u(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`,Tg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],wg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],vu=new Et,qr=new F,mc=new F;function Eg(n,e,t){let i=new Bi,s=new Ve,r=new Ve,a=new Pt,o=new Wa,l=new Xa,c={},u=t.maxTextureSize,f={[Gi]:mn,[mn]:Gi,[In]:In},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),_=d.clone();_.defines.HORIZONTAL_PASS=1;let v=new jt;v.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ft(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let g=this.type;this.render=function(w,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===ph&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let p=n.getRenderTarget(),I=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Si),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=g!==this.type;q&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=w.length;D<H;D++){let J=w[D],X=J.shadow;if(X===void 0){qe("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let re=X.getFrameExtents();s.multiply(re),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,X.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||q===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Vs){if(J.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Xt(s.x,s.y,{format:Hi,type:sn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new yi(s.x,s.y,Zn),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=vi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qt,X.map.depthTexture.magFilter=Qt}else J.isPointLight?(X.map=new Zr(s.x),X.map.depthTexture=new Tr(s.x,Yn)):(X.map=new Xt(s.x,s.y),X.map.depthTexture=new yi(s.x,s.y,Yn)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=vi,this.type===Ir?(X.map.depthTexture.compareFunction=Y?ec:jl,X.map.depthTexture.minFilter=Wt,X.map.depthTexture.magFilter=Wt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qt,X.map.depthTexture.magFilter=Qt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ne=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,E);let ie=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let Ae=0;Ae<ne;Ae++){let He=X.getCamera(Ae);if(J.isPointLight){let Q=X.camera,Me=X.matrix,we=J.distance||Q.far;we!==Q.far&&(Q.far=we,Q.updateProjectionMatrix()),qr.setFromMatrixPosition(J.matrixWorld),Q.position.copy(qr),mc.copy(Q.position),mc.add(Tg[Ae]),Q.up.copy(wg[Ae]),Q.lookAt(mc),Q.updateMatrixWorld(),Me.makeTranslation(-qr.x,-qr.y,-qr.z),vu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),X._frustum.setFromProjectionMatrix(vu,Q.coordinateSystem,Q.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(X.map),n.clear());let Q=X.getViewport(Ae);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(a)}i=X.getFrustum(Ae),b(x,E,He,J,ie,this.type)}X.isPointLightShadow!==!0&&this.type===Vs&&S(X,E),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(p,I,U)};function S(w,x){let E=e.update(A);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,_.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,_.needsUpdate=!0),w.mapPass===null?w.mapPass=new Xt(s.x,s.y,{format:Hi,type:sn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,E,d,A,null),_.uniforms.shadow_pass.value=w.mapPass.texture,_.uniforms.resolution.value.set(w.map.width,w.map.height),_.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,E,_,A,null)}function h(w,x,E,p){let I=null,U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)I=U;else if(I=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=I.uuid,q=x.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let H=D[q];H===void 0&&(H=I.clone(),D[q]=H,x.addEventListener("dispose",R)),I=H}if(I.visible=x.visible,I.wireframe=x.wireframe,p===Vs?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:f[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=E}return I}function b(w,x,E,p,I,U){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Vs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let D=e.update(w),H=w.material;if(Array.isArray(H)){let J=D.groups;for(let X=0,re=J.length;X<re;X++){let Y=J[X],ne=H[Y.materialIndex];if(ne&&ne.visible){let ie=h(w,ne,p,U);w.onBeforeShadow(n,w,x,E,D,ie,Y),n.renderBufferDirect(E,null,D,ie,w,Y),w.onAfterShadow(n,w,x,E,D,ie,Y)}}}else if(H.visible){let J=h(w,H,p,U);w.onBeforeShadow(n,w,x,E,D,J,null),n.renderBufferDirect(E,null,D,J,w,null),w.onAfterShadow(n,w,x,E,D,J,null)}}let q=w.children;for(let D=0,H=q.length;D<H;D++)b(q[D],x,E,p,I,U)}function R(w){w.target.removeEventListener("dispose",R);for(let E in c){let p=c[E],I=w.target.uuid;I in p&&(p[I].dispose(),delete p[I])}}}function Ag(n,e){function t(){let L=!1,ee=new Pt,$=null,pe=new Pt(0,0,0,0);return{setMask:function(le){$!==le&&!L&&(n.colorMask(le,le,le,le),$=le)},setLocked:function(le){L=le},setClear:function(le,fe,Ce,je,oe){oe===!0&&(le*=je,fe*=je,Ce*=je),ee.set(le,fe,Ce,je),pe.equals(ee)===!1&&(n.clearColor(le,fe,Ce,je),pe.copy(ee))},reset:function(){L=!1,$=null,pe.set(-1,0,0,0)}}}function i(){let L=!1,ee=!1,$=null,pe=null,le=null;return{setReversed:function(fe){if(ee!==fe){let Ce=e.get("EXT_clip_control");fe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ee=fe;let je=le;le=null,this.setClear(je)}},getReversed:function(){return ee},setTest:function(fe){fe?be(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(fe){$!==fe&&!L&&(n.depthMask(fe),$=fe)},setFunc:function(fe){if(ee&&(fe=Zh[fe]),pe!==fe){switch(fe){case Aa:n.depthFunc(n.NEVER);break;case Ra:n.depthFunc(n.ALWAYS);break;case Ca:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=fe}},setLocked:function(fe){L=fe},setClear:function(fe){le!==fe&&(le=fe,ee&&(fe=1-fe),n.clearDepth(fe))},reset:function(){L=!1,$=null,pe=null,le=null,ee=!1}}}function s(){let L=!1,ee=null,$=null,pe=null,le=null,fe=null,Ce=null,je=null,oe=null;return{setTest:function(ke){L||(ke?be(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!L&&(n.stencilMask(ke),ee=ke)},setFunc:function(ke,Je,ve){($!==ke||pe!==Je||le!==ve)&&(n.stencilFunc(ke,Je,ve),$=ke,pe=Je,le=ve)},setOp:function(ke,Je,ve){(fe!==ke||Ce!==Je||je!==ve)&&(n.stencilOp(ke,Je,ve),fe=ke,Ce=Je,je=ve)},setLocked:function(ke){L=ke},setClear:function(ke){oe!==ke&&(n.clearStencil(ke),oe=ke)},reset:function(){L=!1,ee=null,$=null,pe=null,le=null,fe=null,Ce=null,je=null,oe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},f={},d={},_=new WeakMap,v=[],A=null,m=!1,g=null,S=null,h=null,b=null,R=null,w=null,x=null,E=new Be(0,0,0),p=0,I=!1,U=null,B=null,q=null,D=null,H=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=re>=2);let ne=null,ie={},Ae=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),Q=new Pt().fromArray(Ae),Me=new Pt().fromArray(He);function we(L,ee,$,pe){let le=new Uint8Array(4),fe=n.createTexture();n.bindTexture(L,fe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<$;Ce++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(ee+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return fe}let Oe={};Oe[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(n.DEPTH_TEST),a.setFunc(Cs),Dt(!1),pt(kl),be(n.CULL_FACE),ht(Si);function be(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ne(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function St(L,ee){return d[L]!==ee?(n.bindFramebuffer(L,ee),d[L]=ee,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ee),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Fe(L,ee){let $=v,pe=!1;if(L){$=_.get(ee),$===void 0&&($=[],_.set(ee,$));let le=L.textures;if($.length!==le.length||$[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ce=le.length;fe<Ce;fe++)$[fe]=n.COLOR_ATTACHMENT0+fe;$.length=le.length,pe=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,pe=!0);pe&&n.drawBuffers($)}function ct(L){return A!==L?(n.useProgram(L),A=L,!0):!1}let Re={[rs]:n.FUNC_ADD,[gh]:n.FUNC_SUBTRACT,[xh]:n.FUNC_REVERSE_SUBTRACT};Re[_h]=n.MIN,Re[vh]=n.MAX;let Se={[yh]:n.ZERO,[Mh]:n.ONE,[Sh]:n.SRC_COLOR,[Vl]:n.SRC_ALPHA,[Rh]:n.SRC_ALPHA_SATURATE,[Eh]:n.DST_COLOR,[Th]:n.DST_ALPHA,[bh]:n.ONE_MINUS_SRC_COLOR,[Hl]:n.ONE_MINUS_SRC_ALPHA,[Ah]:n.ONE_MINUS_DST_COLOR,[wh]:n.ONE_MINUS_DST_ALPHA,[Ch]:n.CONSTANT_COLOR,[Ph]:n.ONE_MINUS_CONSTANT_COLOR,[Ih]:n.CONSTANT_ALPHA,[Lh]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(L,ee,$,pe,le,fe,Ce,je,oe,ke){if(L===Si){m===!0&&(Ne(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),L!==mh){if(L!==g||ke!==I){if((S!==rs||R!==rs)&&(n.blendEquation(n.FUNC_ADD),S=rs,R=rs),ke)switch(L){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vi:n.blendFunc(n.ONE,n.ONE);break;case zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",L);break}else switch(L){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zl:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",L);break}h=null,b=null,w=null,x=null,E.set(0,0,0),p=0,g=L,I=ke}return}le=le||ee,fe=fe||$,Ce=Ce||pe,(ee!==S||le!==R)&&(n.blendEquationSeparate(Re[ee],Re[le]),S=ee,R=le),($!==h||pe!==b||fe!==w||Ce!==x)&&(n.blendFuncSeparate(Se[$],Se[pe],Se[fe],Se[Ce]),h=$,b=pe,w=fe,x=Ce),(je.equals(E)===!1||oe!==p)&&(n.blendColor(je.r,je.g,je.b,oe),E.copy(je),p=oe),g=L,I=!1}function vt(L,ee){L.side===In?Ne(n.CULL_FACE):be(n.CULL_FACE);let $=L.side===mn;ee&&($=!$),Dt($),L.blending===Hs&&L.transparent===!1?ht(Si):ht(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let pe=L.stencilWrite;o.setTest(pe),pe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Rt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(L){U!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),U=L)}function pt(L){L!==fh?(be(n.CULL_FACE),L!==B&&(L===kl?n.cullFace(n.BACK):L===dh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),B=L}function Gt(L){L!==q&&(X&&n.lineWidth(L),q=L)}function Rt(L,ee,$){L?(be(n.POLYGON_OFFSET_FILL),(D!==ee||H!==$)&&(D=ee,H=$,a.getReversed()&&(ee=-ee,$=-$),n.polygonOffset(ee,$))):Ne(n.POLYGON_OFFSET_FILL)}function Bt(L){L?be(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function _n(L){L===void 0&&(L=n.TEXTURE0+J-1),ne!==L&&(n.activeTexture(L),ne=L)}function vn(L,ee,$){$===void 0&&(ne===null?$=n.TEXTURE0+J-1:$=ne);let pe=ie[$];pe===void 0&&(pe={type:void 0,texture:void 0},ie[$]=pe),(pe.type!==L||pe.texture!==ee)&&(ne!==$&&(n.activeTexture($),ne=$),n.bindTexture(L,ee||Oe[L]),pe.type=L,pe.texture=ee)}function O(){let L=ie[ne];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function an(){try{n.compressedTexImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function We(){try{n.compressedTexImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function yt(){try{n.texSubImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function _e(){try{n.texSubImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Nt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Ye(){try{n.texStorage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function C(){try{n.texStorage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function y(){try{n.texImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function z(){try{n.texImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function ae(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function te(L,ee){f[L]!==ee&&(n.pixelStorei(L,ee),f[L]=ee)}function he(L){Q.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Q.copy(L))}function me(L){Me.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Me.copy(L))}function Z(L,ee){let $=c.get(ee);$===void 0&&($=new WeakMap,c.set(ee,$));let pe=$.get(L);pe===void 0&&(pe=n.getUniformBlockIndex(ee,L.name),n.uniformBlockBinding(ee,pe,pe),$.set(L,pe))}function j(L,ee,$){let le=c.get(ee).get(L);l[le]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,$),l[le]=$)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},ne=null,ie={},d={},l={},_=new WeakMap,v=[],A=null,m=!1,g=null,S=null,h=null,b=null,R=null,w=null,x=null,E=new Be(0,0,0),p=0,I=!1,U=null,B=null,q=null,D=null,H=null,Q.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Ne,bindFramebuffer:St,drawBuffers:Fe,useProgram:ct,setBlending:ht,setMaterial:vt,setFlipSided:Dt,setCullFace:pt,setLineWidth:Gt,setPolygonOffset:Rt,setScissorTest:Bt,activeTexture:_n,bindTexture:vn,unbindTexture:O,compressedTexImage2D:an,compressedTexImage3D:We,texImage2D:y,texImage3D:z,pixelStorei:te,getParameter:ae,updateUBOMapping:Z,uniformBlockBinding:j,texStorage2D:Ye,texStorage3D:C,texSubImage2D:yt,texSubImage3D:_e,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ge,scissor:he,viewport:me,reset:de}}function Rg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,u=new WeakMap,f=new Set,d,_=new WeakMap,v=new Set,A=new FinalizationRegistry(C=>v.delete(C)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return m?new OffscreenCanvas(C,y):mr("canvas")}function S(C,y,z){let ae=1,te=Ye(C);if((te.width>z||te.height>z)&&(ae=z/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let he=Math.floor(ae*te.width),me=Math.floor(ae*te.height);d===void 0&&(d=g(he,me));let Z=y?g(he,me):d;return Z.width=he,Z.height=me,Z.getContext("2d").drawImage(C,0,0,he,me),qe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+me+")."),Z}else return"data"in C&&qe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function h(C){return C.generateMipmaps}function b(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,y,z,ae,te,he=!1){if(C!==null){if(n[C]!==void 0)return n[C];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8),z===n.UNSIGNED_SHORT&&me&&(Z=me.R16_EXT),z===n.SHORT&&me&&(Z=me.R16_SNORM_EXT)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),y===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8),z===n.UNSIGNED_SHORT&&me&&(Z=me.RG16_EXT),z===n.SHORT&&me&&(Z=me.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&(z===n.UNSIGNED_SHORT&&me&&(Z=me.RGB16_EXT),z===n.SHORT&&me&&(Z=me.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),y===n.RGBA){let j=he?pr:st.getTransfer(te);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=j===dt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&me&&(Z=me.RGBA16_EXT),z===n.SHORT&&me&&(Z=me.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(C,y){let z;return C?y===null||y===Yn||y===ls?z=n.DEPTH24_STENCIL8:y===Zn?z=n.DEPTH32F_STENCIL8:y===Xs&&(z=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yn||y===ls?z=n.DEPTH_COMPONENT24:y===Zn?z=n.DEPTH_COMPONENT32F:y===Xs&&(z=n.DEPTH_COMPONENT16),z}function E(C,y){return h(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==Wt?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function p(C){let y=new WeakRef(C);i.get(C).__ref=y,v.add(y),A.register(C,y,y)}function I(C){let y=i.get(C).__ref;y!==void 0&&(v.delete(y),A.unregister(y))}function U(C){q(C.target)}function B(C){D(C.target)}function q(C){C.removeEventListener("dispose",U),I(C),J(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function D(C){C.removeEventListener("dispose",B),I(C),re(C)}function H(){for(let C of v){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?D(y):q(y))}v.clear(),f.clear()}function J(C){let y=i.get(C);if(y.__webglInit===void 0)return;let z=C.source,ae=_.get(z);if(ae){let te=ae[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&X(C),Object.keys(ae).length===0&&_.delete(z)}i.remove(C)}function X(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let z=C.source,ae=_.get(z);delete ae[y.__cacheKey],a.memory.textures--}function re(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&q(z),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let he=0;he<y.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(y.__webglFramebuffer[te][he]);else n.deleteFramebuffer(y.__webglFramebuffer[te]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)n.deleteFramebuffer(y.__webglFramebuffer[te]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let te=0;te<y.__webglColorRenderbuffer.length;te++)y.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[te]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ae=C.textures;for(let te=0,he=ae.length;te<he;te++){let me=i.get(ae[te]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(ae[te])}i.remove(C)}let Y=0;function ne(){Y=0}function ie(){return Y}function Ae(C){Y=C}function He(){let C=Y;return C>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function Q(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Me(C,y){let z=i.get(C);if(C.isVideoTexture&&Nt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let ae=C.image;if(ae===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(z,C,y);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function we(C,y){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){vt(z,C,y);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function Oe(C,y){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){vt(z,C,y);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function be(C,y){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Dt(z,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}let Ne={[Ps]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},St={[Qt]:n.NEAREST,[Uh]:n.NEAREST_MIPMAP_NEAREST,[Fr]:n.NEAREST_MIPMAP_LINEAR,[Wt]:n.LINEAR,[oo]:n.LINEAR_MIPMAP_NEAREST,[qn]:n.LINEAR_MIPMAP_LINEAR},Fe={[kh]:n.NEVER,[tc]:n.ALWAYS,[zh]:n.LESS,[jl]:n.LEQUAL,[Gh]:n.EQUAL,[ec]:n.GEQUAL,[Vh]:n.GREATER,[Hh]:n.NOTEQUAL};function ct(C,y){if(y.type===Zn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Wt||y.magFilter===oo||y.magFilter===Fr||y.magFilter===qn||y.minFilter===Wt||y.minFilter===oo||y.minFilter===Fr||y.minFilter===qn)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ne[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ne[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ne[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,St[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,St[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Fe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qt||y.minFilter!==Fr&&y.minFilter!==qn||y.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Re(C,y){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",U),p(y));let ae=y.source,te=_.get(ae);te===void 0&&(te={},_.set(ae,te));let he=Q(y);if(he!==C.__cacheKey){te[he]===void 0&&(te[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[he].usedTimes++;let me=te[C.__cacheKey];me!==void 0&&(te[C.__cacheKey].usedTimes--,me.usedTimes===0&&X(y)),C.__cacheKey=he,C.__webglTexture=te[he].texture}return z}function Se(C,y,z){return Math.floor(Math.floor(C/z)/y)}function ht(C,y,z,ae){let he=C.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,z,ae,y.data);else{he.sort((L,ee)=>L.start-ee.start);let me=0;for(let L=1;L<he.length;L++){let ee=he[me],$=he[L],pe=ee.start+ee.count,le=Se($.start,y.width,4),fe=Se(ee.start,y.width,4);$.start<=pe+1&&le===fe&&Se($.start+$.count-1,y.width,4)===le?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++me,he[me]=$)}he.length=me+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let L=0,ee=he.length;L<ee;L++){let $=he[L],pe=Math.floor($.start/4),le=Math.ceil($.count/4),fe=pe%y.width,Ce=Math.floor(pe/y.width),je=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,fe,Ce,je,oe,z,ae,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function vt(C,y,z){let ae=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ae=n.TEXTURE_3D);let te=Re(C,y),he=y.source;t.bindTexture(ae,C.__webglTexture,n.TEXTURE0+z);let me=i.get(he);if(he.version!==me.__version||te===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap!="undefined"&&y.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),ke=y.colorSpace===Ti?null:st.getPrimaries(y.colorSpace),Je=y.colorSpace===Ti||oe===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let j=S(y.image,!1,s.maxTextureSize);j=Ge(y,j);let de=r.convert(y.format,y.colorSpace),L=r.convert(y.type),ee=w(y.internalFormat,de,L,y.normalized,y.colorSpace,y.isVideoTexture);ct(ae,y);let $,pe=y.mipmaps,le=y.isVideoTexture!==!0,fe=me.__version===void 0||te===!0,Ce=he.dataReady,je=E(y,j);if(y.isDepthTexture)ee=x(y.format===bi,y.type),fe&&(le?t.texStorage2D(n.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,de,L,null));else if(y.isDataTexture)if(pe.length>0){le&&fe&&t.texStorage2D(n.TEXTURE_2D,je,ee,pe[0].width,pe[0].height);for(let oe=0,ke=pe.length;oe<ke;oe++)$=pe[oe],le?Ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,L,$.data):t.texImage2D(n.TEXTURE_2D,oe,ee,$.width,$.height,0,de,L,$.data);y.generateMipmaps=!1}else le?(fe&&t.texStorage2D(n.TEXTURE_2D,je,ee,j.width,j.height),Ce&&ht(y,j,de,L)):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,de,L,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,ee,pe[0].width,pe[0].height,j.depth);for(let oe=0,ke=pe.length;oe<ke;oe++)if($=pe[oe],y.format!==$n)if(de!==null)if(le){if(Ce)if(y.layerUpdates.size>0){let Je=lc($.width,$.height,y.format,y.type);for(let ve of y.layerUpdates){let mt=$.data.subarray(ve*Je/$.data.BYTES_PER_ELEMENT,(ve+1)*Je/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ve,$.width,$.height,1,de,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,j.depth,de,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ee,$.width,$.height,j.depth,0,$.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,j.depth,de,L,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ee,$.width,$.height,j.depth,0,de,L,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(n.TEXTURE_2D,je,ee,pe[0].width,pe[0].height);for(let oe=0,ke=pe.length;oe<ke;oe++)$=pe[oe],y.format!==$n?de!==null?le?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,$.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ee,$.width,$.height,0,$.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,L,$.data):t.texImage2D(n.TEXTURE_2D,oe,ee,$.width,$.height,0,de,L,$.data)}else if(y.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,ee,j.width,j.height,j.depth),Ce)if(y.layerUpdates.size>0){let oe=lc(j.width,j.height,y.format,y.type);for(let ke of y.layerUpdates){let Je=j.data.subarray(ke*oe/j.data.BYTES_PER_ELEMENT,(ke+1)*oe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,j.width,j.height,1,de,L,Je)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,de,L,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,de,L,j.data);else if(y.isData3DTexture)le?(fe&&t.texStorage3D(n.TEXTURE_3D,je,ee,j.width,j.height,j.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,de,L,j.data)):t.texImage3D(n.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,de,L,j.data);else if(y.isFramebufferTexture){if(fe)if(le)t.texStorage2D(n.TEXTURE_2D,je,ee,j.width,j.height);else{let oe=j.width,ke=j.height;for(let Je=0;Je<je;Je++)t.texImage2D(n.TEXTURE_2D,Je,ee,oe,ke,0,de,L,null),oe>>=1,ke>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),j.parentNode!==oe){oe.appendChild(j),f.add(y),oe.onpaint=ke=>{let Je=ke.changedElements;for(let ve of f)Je.includes(ve.image)&&(ve.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Je=n.RGBA,ve=n.RGBA,mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Je,ve,mt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(le&&fe){let oe=Ye(pe[0]);t.texStorage2D(n.TEXTURE_2D,je,ee,oe.width,oe.height)}for(let oe=0,ke=pe.length;oe<ke;oe++)$=pe[oe],le?Ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,de,L,$):t.texImage2D(n.TEXTURE_2D,oe,ee,de,L,$);y.generateMipmaps=!1}else if(le){if(fe){let oe=Ye(j);t.texStorage2D(n.TEXTURE_2D,je,ee,oe.width,oe.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,L,j)}else t.texImage2D(n.TEXTURE_2D,0,ee,de,L,j);h(y)&&y.mipmapsAutoUpdate===!0&&b(ae),me.__version=he.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Dt(C,y,z){if(y.image.length!==6)return;let ae=Re(C,y),te=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let he=i.get(te);if(te.version!==he.__version||ae===!0){t.activeTexture(n.TEXTURE0+z);let me=st.getPrimaries(st.workingColorSpace),Z=y.colorSpace===Ti?null:st.getPrimaries(y.colorSpace),j=y.colorSpace===Ti||me===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let de=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,ee=[];for(let ve=0;ve<6;ve++)!de&&!L?ee[ve]=S(y.image[ve],!0,s.maxCubemapSize):ee[ve]=L?y.image[ve].image:y.image[ve],ee[ve]=Ge(y,ee[ve]);let $=ee[0],pe=r.convert(y.format,y.colorSpace),le=r.convert(y.type),fe=w(y.internalFormat,pe,le,y.normalized,y.colorSpace),Ce=y.isVideoTexture!==!0,je=he.__version===void 0||ae===!0,oe=te.dataReady,ke=E(y,$);ct(n.TEXTURE_CUBE_MAP,y);let Je;if(y.isDepthTexture){if(fe=x(y.format===bi,y.type),je)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,$.width,$.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,$.width,$.height,0,pe,le,null)}else if(de){Ce&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,fe,$.width,$.height);for(let ve=0;ve<6;ve++){Je=ee[ve].mipmaps;for(let mt=0;mt<Je.length;mt++){let Ft=Je[mt];y.format!==$n?pe!==null?Ce?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt,0,0,Ft.width,Ft.height,pe,Ft.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt,fe,Ft.width,Ft.height,0,Ft.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt,0,0,Ft.width,Ft.height,pe,le,Ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt,fe,Ft.width,Ft.height,0,pe,le,Ft.data)}}}else{if(Je=y.mipmaps,Ce&&je){Je.length>0&&ke++;let ve=Ye(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,fe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(L){Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ee[ve].width,ee[ve].height,pe,le,ee[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,ee[ve].width,ee[ve].height,0,pe,le,ee[ve].data);for(let mt=0;mt<Je.length;mt++){let ui=Je[mt].image[ve].image;Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt+1,0,0,ui.width,ui.height,pe,le,ui.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt+1,fe,ui.width,ui.height,0,pe,le,ui.data)}}else{Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,pe,le,ee[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,pe,le,ee[ve]);for(let mt=0;mt<Je.length;mt++){let Ft=Je[mt];Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt+1,0,0,pe,le,Ft.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt+1,fe,pe,le,Ft.image[ve])}}}h(y)&&y.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),he.__version=te.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function pt(C,y,z,ae,te,he){let me=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),j=w(z.internalFormat,me,Z,z.normalized,z.colorSpace),de=i.get(y),L=i.get(z);if(L.__renderTarget=y,!de.__hasExternalTextures){let ee=Math.max(1,y.width>>he),$=Math.max(1,y.height>>he);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,he,j,ee,$,y.depth,0,me,Z,null):t.texImage2D(te,he,j,ee,$,0,me,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),_e(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,te,L.__webglTexture,0,yt(y)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,te,L.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(C,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let ae=y.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,he=x(y.stencilBuffer,te),me=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(y),he,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(y),he,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,he,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,C)}else{let ae=y.textures;for(let te=0;te<ae.length;te++){let he=ae[te],me=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),j=w(he.internalFormat,me,Z,he.normalized,he.colorSpace);_e(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(y),j,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(y),j,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,j,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(C,y,z){let ae=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(y.depthTexture);te.__renderTarget=y;let he=ae?y.depthTexture.image[0]:y.depthTexture.image;(!te.__webglTexture||he.width!==y.width||he.height!==y.height)&&(he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0),ae?be(y.depthTexture,0):Me(y.depthTexture,0);let me=te.__webglTexture,Z=yt(y),j=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,de=y.depthTexture.format===bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===vi)_e(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,j,me,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,j,me,0);else if(y.depthTexture.format===bi)_e(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,j,me,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,j,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(C){let y=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ae){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=ae}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)Rt(y.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?Rt(y.__webglFramebuffer[0],C,0):Rt(y.__webglFramebuffer,C,0);else if(z){y.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ae]),y.__webglDepthbuffer[ae]===void 0)y.__webglDepthbuffer[ae]=n.createRenderbuffer(),Gt(y.__webglDepthbuffer[ae],C,!1);else{let te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Gt(y.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _n(C,y,z){let ae=i.get(C);y!==void 0&&pt(ae.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Bt(C)}function vn(C){let y=C.texture,z=i.get(C),ae=i.get(y);C.addEventListener("dispose",B),p(C);let te=C.textures,he=C.isWebGLCubeRenderTarget===!0,me=te.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=y.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let j=0;j<y.mipmaps.length;j++)z.__webglFramebuffer[Z][j]=n.createFramebuffer()}else z.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)z.__webglFramebuffer[Z]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(me)for(let Z=0,j=te.length;Z<j;Z++){let de=i.get(te[Z]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&_e(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let j=te[Z];z.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let de=r.convert(j.format,j.colorSpace),L=r.convert(j.type),ee=w(j.internalFormat,de,L,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),$=yt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ct(n.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)pt(z.__webglFramebuffer[Z][j],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else pt(z.__webglFramebuffer[Z],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);h(y)?b(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Z=0,j=te.length;Z<j;Z++){let de=te[Z],L=i.get(de),ee=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,L.__webglTexture),ct(ee,de),pt(z.__webglFramebuffer,C,de,n.COLOR_ATTACHMENT0+Z,ee,0),h(de)&&b(ee)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ae.__webglTexture),ct(Z,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)pt(z.__webglFramebuffer[j],C,y,n.COLOR_ATTACHMENT0,Z,j);else pt(z.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,Z,0);h(y)?b(Z):y.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Bt(C)}function O(C){let y=C.textures;for(let z=0,ae=y.length;z<ae;z++){let te=y[z];if(h(te)&&te.mipmapsAutoUpdate===!0){let he=R(C),me=i.get(te).__webglTexture;t.bindTexture(he,me),b(he),t.unbindTexture()}}}let an=[];function We(C){if(C.samples>0){if(_e(C)===!1){let y=C.textures,z=C.width,ae=C.height,te=n.COLOR_BUFFER_BIT,he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(C),Z=y.length>1;if(Z)for(let de=0;de<y.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<y.length;de++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let L=i.get(y[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,z,ae,0,0,z,ae,te,n.NEAREST),l===!0&&(an.length=0,an.push(n.COLOR_ATTACHMENT0+de),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&an.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<y.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let L=i.get(y[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function yt(C){return Math.min(s.maxSamples,C.samples)}function _e(C){let y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Nt(C){let y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Ge(C,y){let z=C.colorSpace,ae=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==dr&&z!==Ti&&(st.getTransfer(z)===dt?(ae!==$n||te!==Sn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",z)),y}function Ye(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=ne,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=Me,this.setTexture2DArray=we,this.setTexture3D=Oe,this.setTextureCube=be,this.rebindTextures=_n,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=_e,this.dispose=H}function Cg(n,e){function t(i,s=Ti){let r,a=st.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===co)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ho)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$l)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ql)return n.BYTE;if(i===Yl)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===lo)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===sn)return n.HALF_FLOAT;if(i===Jl)return n.ALPHA;if(i===Kl)return n.RGB;if(i===$n)return n.RGBA;if(i===vi)return n.DEPTH_COMPONENT;if(i===bi)return n.DEPTH_STENCIL;if(i===Ql)return n.RED;if(i===uo)return n.RED_INTEGER;if(i===Hi)return n.RG;if(i===fo)return n.RG_INTEGER;if(i===po)return n.RGBA_INTEGER;if(i===kr||i===zr||i===Gr||i===Vr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===xo||i===_o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vo||i===yo||i===Mo||i===So||i===bo||i===Hr||i===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vo||i===yo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===So)return r.COMPRESSED_R11_EAC;if(i===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hr)return r.COMPRESSED_RG11_EAC;if(i===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wo||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo||i===Oo||i===Bo||i===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ro)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===No)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===zo||i===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ko)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vo||i===Ho||i===Wr||i===Wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends si{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,_=null,v=null,A=typeof XRWebGLBinding!="undefined",m=new Sc,g={},S=t.getContextAttributes(),h=null,b=null,R=[],w=[],x=new Ve,E=null,p=null,I=new un;I.viewport=new Pt;let U=new un;U.viewport=new Pt;let B=[I,U],q=new io,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Me=R[Q];return Me===void 0&&(Me=new Ns,R[Q]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(Q){let Me=R[Q];return Me===void 0&&(Me=new Ns,R[Q]=Me),Me.getGripSpace()},this.getHand=function(Q){let Me=R[Q];return Me===void 0&&(Me=new Ns,R[Q]=Me),Me.getHandSpace()};function J(Q){let Me=w.indexOf(Q.inputSource);if(Me===-1)return;let we=R[Me];we!==void 0&&(we.update(Q.inputSource,Q.frame,c||a),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",re);for(let Q=0;Q<R.length;Q++){let Me=w[Q];Me!==null&&(w[Q]=null,R[Q].disconnect(Me))}D=null,H=null,m.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(h),_=null,d=null,f=null,s=null,b=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),p!==null){let Q=p.camera;Q.fov=p.fov,Q.zoom=p.zoom,Q.updateProjectionMatrix(),p=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:_},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Oe=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=S.stencil?bi:vi,Oe=S.stencil?ls:Yn);let Ne={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Xt(d.textureWidth,d.textureHeight,{format:$n,type:Sn,depthTexture:new yi(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),b=new Xt(_.framebufferWidth,_.framebufferHeight,{format:$n,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(Q){for(let Me=0;Me<Q.removed.length;Me++){let we=Q.removed[Me],Oe=w.indexOf(we);Oe>=0&&(w[Oe]=null,R[Oe].disconnect(we))}for(let Me=0;Me<Q.added.length;Me++){let we=Q.added[Me],Oe=w.indexOf(we);if(Oe===-1){for(let Ne=0;Ne<R.length;Ne++)if(Ne>=w.length){w.push(we),Oe=Ne;break}else if(w[Ne]===null){w[Ne]=we,Oe=Ne;break}if(Oe===-1)break}let be=R[Oe];be&&be.connect(we)}}function Y(Q,Me){Me===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Me.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Me=Q.near,we=Q.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(we=m.depthFar)),q.near=U.near=I.near=Me,q.far=U.far=I.far=we,(D!==q.near||H!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),D=q.near,H=q.far),q.layers.mask=Q.layers.mask|6,I.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;let Oe=Q.parent,be=q.cameras;Y(q,Oe);for(let Ne=0;Ne<be.length;Ne++)Y(be[Ne],Oe);q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse),p===null&&Q.isPerspectiveCamera&&(p={camera:Q,fov:Q.fov,zoom:Q.zoom}),ne(Q,q,Oe)};function ne(Q,Me,we){we===null?Q.matrix.copy(Me.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Me.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Me.projectionMatrix),Q.projectionMatrixInverse.copy(Me.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Oa*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&_===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(Q){return g[Q]};let ie=null;function Ae(Q,Me){if(u=Me.getViewerPose(c||a),v=Me,u!==null){let we=u.views;_!==null&&(e.setRenderTargetFramebuffer(b,_.framebuffer),e.setRenderTarget(b));let Oe=!1;we.length!==q.cameras.length&&(q.cameras.length=0,Oe=!0);for(let Fe=0;Fe<we.length;Fe++){let ct=we[Fe],Re=null;if(_!==null)Re=_.getViewport(ct);else{let ht=f.getViewSubImage(d,ct);Re=ht.viewport,Fe===0&&(e.setRenderTargetTextures(b,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(b))}let Se=B[Fe];Se===void 0&&(Se=new un,Se.layers.enable(Fe),Se.viewport=new Pt,B[Fe]=Se),Se.matrix.fromArray(ct.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(ct.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Re.x,Re.y,Re.width,Re.height),Fe===0&&(q.matrix.copy(Se.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Oe===!0&&q.cameras.push(Se)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){f=i.getBinding();let Fe=f.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(be&&be.includes("camera-access")&&A){e.state.unbindTexture(),f=i.getBinding();for(let Fe=0;Fe<we.length;Fe++){let ct=we[Fe].camera;if(ct){let Re=g[ct];Re||(Re=new wr,g[ct]=Re);let Se=f.getCameraImage(ct);Re.sourceTexture=Se}}}}for(let we=0;we<R.length;we++){let Oe=w[we],be=R[we];Oe!==null&&be!==void 0&&be.update(Oe,Me,c||a)}ie&&ie(Q,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),v=null}let He=new yu;He.setAnimationLoop(Ae),this.setAnimationLoop=function(Q){ie=Q},this.dispose=function(){}}},Lg=new Et,Pu=new $e;Pu.set(-1,0,0,0,1,0,0,0,1);function Dg(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,rc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,h,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&_(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),A(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,h):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),h=S.envMap,b=S.envMapRotation;h&&(m.envMap.value=h,m.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(b)).transpose(),h.isCubeTexture&&h.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,h){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=h*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function _(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function A(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ng(n,e,t,i){let s={},r={};function a(S,h){let b=h.program;i.uniformBlockBinding(S,b,s[S.id])}function o(S,h){let b=s[S.id];b===void 0&&(v(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",m));let R=h.program;i.updateUBOMapping(S,R);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let h=n.createBuffer(),b=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,h),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),h}function c(S){let h=s[S.id],b=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,h);for(let w=0,x=b.length;w<x;w++){let E=b[w];if(Array.isArray(E))for(let p=0,I=E.length;p<I;p++)u(E[p],w,p,R);else u(E,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,h,b,R){if(d(S,h,b,R)===!0){let w=S.__offset,x=S.value;if(Array.isArray(x)){let E=0;for(let p=0;p<x.length;p++){let I=x[p],U=A(I,!0);f(I,S.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function f(S,h,b){typeof S=="number"||typeof S=="boolean"?h[b]=S:S.isMatrix3?(h[b]=S.elements[0],h[b+1]=S.elements[1],h[b+2]=S.elements[2],h[b+3]=0,h[b+4]=S.elements[3],h[b+5]=S.elements[4],h[b+6]=S.elements[5],h[b+7]=0,h[b+8]=S.elements[6],h[b+9]=S.elements[7],h[b+10]=S.elements[8],h[b+11]=0):ArrayBuffer.isView(S)?h.set(S.subarray(0,h.length-b),b):S.toArray(h,b)}function d(S,h,b,R){let w=S.value,x=h+"_"+b;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let E=R[x],p=!1;for(let I=0;I<w.length;I++)_(w[I],E,I)===!0&&(p=!0);return p}return _(w,R,x)}function _(S,h,b){if(h[b]===void 0)return typeof S=="number"||typeof S=="boolean"?h[b]=S:ArrayBuffer.isView(S)?h[b]=S.slice():h[b]=S.clone(),!0;{let R=h[b];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return h[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function v(S){let h=S.uniforms,b=0,R=16;for(let x=0,E=h.length;x<E;x++){let p=Array.isArray(h[x])?h[x]:[h[x]];for(let I=0,U=p.length;I<U;I++){let B=p[I],q=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(h[x])||Array.isArray(B.value),H=b;for(let X=0,re=q.length;X<re;X++){let Y=q[X],ne=A(Y,D),ie=b%R,Ae=ie%ne.boundary,He=ie+Ae;b+=Ae,He!==0&&R-He<ne.storage&&(b+=R-He),X===0&&(H=b),b+=ne.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((b-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let w=b%R;return w>0&&(b+=R-w),S.__size=b,S.__cache={},this}function A(S,h){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",S),h===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let h=S.target;h.removeEventListener("dispose",m),n.deleteBuffer(s[h.id]),delete s[h.id],delete r[h.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Og(){return ai===null&&(ai=new Ga(Ug,16,16,Hi,sn),ai.name="DFG_LUT",ai.minFilter=Wt,ai.magFilter=Wt,ai.wrapS=ni,ai.wrapT=ni,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var $o=class{constructor(e={}){let{canvas:t=Xh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:_=Sn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let A=_,m=new Set([po,fo,uo]),g=new Set([Sn,Yn,Xs,ls,co,ho]),S=new Uint32Array(4),h=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,w=null,x=[],E=[],p=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,B=null,q=null,D=null,H=null;this._outputColorSpace=Ut;let J=0,X=0,re=null,Y=-1,ne=null,ie=new Pt,Ae=new Pt,He=null,Q=new Be(0),Me=0,we=t.width,Oe=t.height,be=1,Ne=null,St=null,Fe=new Pt(0,0,we,Oe),ct=new Pt(0,0,we,Oe),Re=!1,Se=new Bi,ht=new Va,vt=!1,Dt=!1,pt=new Et,Gt=new F,Rt=new Pt,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function vn(){return re===null?be:1}let O=i;function an(M,N){return t.getContext(M,N)}let We,yt,_e,Nt,Ge,Ye,C,y,z,ae,te,he,me,Z,j,de,L,ee,$,pe,le,fe,Ce;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){let N="webgl2";if(O=an(N,M),O===null)throw an(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(M){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ze("WebGLRenderer: "+M.message),M}function je(){We=new Ym(O),We.init(),le=new Cg(O,We),yt=new Om(O,We,e,le),_e=new Ag(O,We),yt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),q=O.createFramebuffer(),D=O.createFramebuffer(),H=O.createFramebuffer(),Nt=new Jm(O),Ge=new dg,Ye=new Rg(O,We,_e,Ge,yt,le,Nt),C=new qm(I),y=new Qf(O),fe=new Nm(O,y),z=new Zm(O,y,Nt,fe),ae=new Qm(O,z,y,fe,Nt),ee=new Km(O,yt,Ye),j=new Bm(Ge),te=new fg(I,C,We,yt,fe,j),he=new Dg(I,Ge),me=new mg,Z=new Mg(We),L=new Dm(I,C,_e,ae,v,l),de=new Eg(I,ae,yt),Ce=new Ng(O,Nt,yt,_e),$=new Um(O,We,Nt),pe=new $m(O,We,Nt),Nt.programs=te.programs,I.capabilities=yt,I.extensions=We,I.properties=Ge,I.renderLists=me,I.shadowMap=de,I.state=_e,I.info=Nt}A!==Sn&&(p=new e0(A,t.width,t.height,o,s,r));let oe=new bc(I,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=We.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=We.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(M){M!==void 0&&(be=M,this.setSize(we,Oe,!1))},this.getSize=function(M){return M.set(we,Oe)},this.setSize=function(M,N,W=!0){if(oe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=M,Oe=N,t.width=Math.floor(M*be),t.height=Math.floor(N*be),W===!0&&(t.style.width=M+"px",t.style.height=N+"px"),p!==null&&p.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(we*be,Oe*be).floor()},this.setDrawingBufferSize=function(M,N,W){we=M,Oe=N,be=W,t.width=Math.floor(M*W),t.height=Math.floor(N*W),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(A===Sn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}p.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(Fe)},this.setViewport=function(M,N,W,G){M.isVector4?Fe.set(M.x,M.y,M.z,M.w):Fe.set(M,N,W,G),_e.viewport(ie.copy(Fe).multiplyScalar(vn()).round())},this.getScissor=function(M){return M.copy(ct)},this.setScissor=function(M,N,W,G){M.isVector4?ct.set(M.x,M.y,M.z,M.w):ct.set(M,N,W,G),_e.scissor(Ae.copy(ct).multiplyScalar(vn()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(M){_e.setScissorTest(Re=M)},this.setOpaqueSort=function(M){Ne=M},this.setTransparentSort=function(M){St=M},this.getClearColor=function(M){return M.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,W=!0){let G=0;if(M){let V=!1;if(re!==null){let ye=re.texture.format;V=m.has(ye)}if(V){let ye=re.texture.type,Ie=g.has(ye),ge=L.getClearColor(),Ee=L.getClearAlpha(),Ue=ge.r,Ke=ge.g,at=ge.b;Ie?(S[0]=Ue,S[1]=Ke,S[2]=at,S[3]=Ee,O.clearBufferuiv(O.COLOR,0,S)):(h[0]=Ue,h[1]=Ke,h[2]=at,h[3]=Ee,O.clearBufferiv(O.COLOR,0,h))}else G|=O.COLOR_BUFFER_BIT}N&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),L.dispose(),me.dispose(),Z.dispose(),Ye.dispose(),Ge.dispose(),C.dispose(),ae.dispose(),z.dispose(),fe.dispose(),Ce.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",K),oe.removeEventListener("sessionend",se),ce.stop()};function ke(M){M.preventDefault(),ic("WebGLRenderer: Context Lost."),U=!0}function Je(){ic("WebGLRenderer: Context Restored."),U=!1;let M=Nt.autoReset,N=de.enabled,W=de.autoUpdate,G=de.needsUpdate,V=de.type;je(),Nt.autoReset=M,de.enabled=N,de.autoUpdate=W,de.needsUpdate=G,de.type=V}function ve(M){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function mt(M){let N=M.target;N.removeEventListener("dispose",mt),Ft(N)}function Ft(M){ui(M),Ge.remove(M)}function ui(M){let N=Ge.get(M).programs;N!==void 0&&(N.forEach(function(W){te.releaseProgram(W)}),M.isShaderMaterial&&te.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,W,G,V,ye){N===null&&(N=Bt);let Ie=V.isMesh&&V.matrixWorld.determinantAffine()<0,ge=bt(M,N,W,G,V);_e.setMaterial(G,Ie);let Ee=W.index,Ue=1;if(G.wireframe===!0){if(Ee=z.getWireframeAttribute(W),Ee===void 0)return;Ue=2}let Ke=W.drawRange,at=W.attributes.position,Le=Ke.start*Ue,ot=(Ke.start+Ke.count)*Ue;ye!==null&&(Le=Math.max(Le,ye.start*Ue),ot=Math.min(ot,(ye.start+ye.count)*Ue)),Ee!==null?(Le=Math.max(Le,0),ot=Math.min(ot,Ee.count)):at!=null&&(Le=Math.max(Le,0),ot=Math.min(ot,at.count));let kt=ot-Le;if(kt<0||kt===1/0)return;fe.setup(V,G,ge,W,Ee);let wt,Tt=$;if(Ee!==null&&(wt=y.get(Ee),Tt=pe,Tt.setIndex(wt)),V.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*vn()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(V.isLine){let on=G.linewidth;on===void 0&&(on=1),_e.setLineWidth(on*vn()),V.isLineSegments?Tt.setMode(O.LINES):V.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else V.isPoints?Tt.setMode(O.POINTS):V.isSprite&&Tt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let on=V._multiDrawStarts,De=V._multiDrawCounts,pn=V._multiDrawCount,xt=Ee?y.get(Ee).bytesPerElement:1,Qi=Ge.get(G).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)Qi.setValue(O,"_gl_DrawID",ln),Tt.render(on[ln]/xt,De[ln])}else if(V.isInstancedMesh)Tt.renderInstances(Le,kt,V.count);else if(W.isInstancedBufferGeometry){let on=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,on);Tt.renderInstances(Le,kt,De)}else Tt.render(Le,kt)};function T(M,N,W,G){B!==null&&M.isNodeMaterial&&B.setObject(G,M),vt===!0&&j.setState(M,W,!1),M.transparent===!0&&M.side===In&&M.forceSinglePass===!1?(M.side=mn,M.needsUpdate=!0,Xe(M,N,G),M.side=Gi,M.needsUpdate=!0,Xe(M,N,G),M.side=In):Xe(M,N,G)}this.compile=function(M,N,W=null){W===null&&(W=M),B!==null&&B.renderStart(M,N,W),w=Z.get(W),w.init(N),E.push(w),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),M!==W&&M.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Dt=this.localClippingEnabled,vt=j.init(this.clippingPlanes,Dt),vt===!0&&j.setGlobalState(this.clippingPlanes,N),B!==null&&de.render(w.state.shadowsArray,W,N);let G=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ye=V.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let ge=ye[Ie];T(ge,W,N,V),G.add(ge)}else T(ye,W,N,V),G.add(ye)}),w=E.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(M,N,W=null){let G=this.compile(M,N,W);return new Promise(V=>{function ye(){if(G.forEach(function(Ie){let Ee=Ge.get(Ie).currentProgram;(Ee===void 0||Ee.isReady())&&G.delete(Ie)}),G.size===0){V(M);return}setTimeout(ye,10)}We.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let P=null;function k(M){P&&P(M)}function K(){ce.stop()}function se(){ce.start()}let ce=new yu;ce.setAnimationLoop(k),typeof self!="undefined"&&ce.setContext(self),this.setAnimationLoop=function(M){P=M,oe.setAnimationLoop(M),M===null?ce.stop():ce.start()},oe.addEventListener("sessionstart",K),oe.addEventListener("sessionend",se),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(M,N);let W=oe.enabled===!0&&oe.isPresenting===!0,G=p!==null&&(re===null||W)&&p.begin(I,re);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(p===null||p.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,N,re),w=Z.get(M,E.length),w.init(N),w.state.textureUnits=Ye.getTextureUnits(),E.push(w),pt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ht.setFromArrayCamera(N):Se.setFromProjectionMatrix(pt,Un,N.reversedDepth),Dt=this.localClippingEnabled,vt=j.init(this.clippingPlanes,Dt),R=me.get(M,x.length),R.init(),x.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ie=I.xr.getDepthSensingMesh();Ie!==null&&Qe(Ie,N,-1/0,I.sortObjects)}Qe(M,N,0,I.sortObjects),R.finish(),B!==null&&B.updateLights(w.state.lightsArray),I.sortObjects===!0&&R.sort(Ne,St),_n=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,_n&&L.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),vt===!0&&j.beginShadows();let V=w.state.shadowsArray;if(de.render(V,M,N),vt===!0&&j.endShadows(),(G&&p.hasRenderPass())===!1){let Ie=R.opaque,ge=R.transmissive;if(w.setupLights(),N.isArrayCamera){let Ee=N.cameras;if(ge.length>0)for(let Ue=0,Ke=Ee.length;Ue<Ke;Ue++){let at=Ee[Ue];ze(Ie,ge,M,at)}_n&&L.render(M);for(let Ue=0,Ke=Ee.length;Ue<Ke;Ue++){let at=Ee[Ue];et(R,M,at,at.viewport)}}else ge.length>0&&ze(Ie,ge,M,N),_n&&L.render(M),et(R,M,N)}re!==null&&X===0&&(Ye.updateMultisampleRenderTarget(re),Ye.updateRenderTargetMipmap(re)),G&&p.end(I),M.isScene===!0&&M.onAfterRender(I,M,N),fe.resetDefaultState(),Y=-1,ne=null,E.pop(),E.length>0?(w=E[E.length-1],Ye.setTextureUnits(w.state.textureUnits),vt===!0&&j.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,B!==null&&B.renderEnd()};function Qe(M,N,W,G){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ie=N.isArrayCamera?ht:Se;if(!M.frustumCulled||M.intersectsFrustum(Ie)){G&&Rt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(pt);let ge=ae.update(M),Ee=M.material;Ee.visible&&R.push(M,ge,Ee,W,Rt.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Ie=N.isArrayCamera?ht:Se;if(!M.frustumCulled||M.intersectsFrustum(Ie)){let ge=ae.update(M),Ee=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Rt.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Rt.copy(ge.boundingSphere.center)),Rt.applyMatrix4(M.matrixWorld).applyMatrix4(pt)),Array.isArray(Ee)){let Ue=ge.groups;for(let Ke=0,at=Ue.length;Ke<at;Ke++){let Le=Ue[Ke],ot=Ee[Le.materialIndex];ot&&ot.visible&&R.push(M,ge,ot,W,Rt.z,Le,N)}}else Ee.visible&&R.push(M,ge,Ee,W,Rt.z,null,N)}}}let ye=M.children;for(let Ie=0,ge=ye.length;Ie<ge;Ie++)Qe(ye[Ie],N,W,G)}function et(M,N,W,G){let{opaque:V,transmissive:ye,transparent:Ie}=M;w.setupLightsView(W),vt===!0&&j.setGlobalState(I.clippingPlanes,W),G&&_e.viewport(ie.copy(G)),V.length>0&&nt(V,N,W),ye.length>0&&nt(ye,N,W),Ie.length>0&&nt(Ie,N,W),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ze(M,N,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Le=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Xt(1,1,{generateMipmaps:!0,type:Le?sn:Sn,minFilter:qn,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ye=w.state.transmissionRenderTarget[G.id],Ie=G.viewport||ie;ye.setSize(Ie.z*I.transmissionResolutionScale,Ie.w*I.transmissionResolutionScale);let ge=I.getRenderTarget(),Ee=I.getActiveCubeFace(),Ue=I.getActiveMipmapLevel();I.setRenderTarget(ye),I.getClearColor(Q),Me=I.getClearAlpha(),Me<1&&I.setClearColor(16777215,.5),I.clear(),_n&&L.render(W);let Ke=I.toneMapping;I.toneMapping=ri;let at=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),vt===!0&&j.setGlobalState(I.clippingPlanes,G),nt(M,W,G),Ye.updateMultisampleRenderTarget(ye),Ye.updateRenderTargetMipmap(ye),We.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ot=0,kt=N.length;ot<kt;ot++){let wt=N[ot],{object:Tt,geometry:on,material:De,group:pn}=wt;if(De.side===In&&Tt.layers.test(G.layers)){let xt=De.side;De.side=mn,De.needsUpdate=!0,rt(Tt,W,G,on,De,pn),De.side=xt,De.needsUpdate=!0,Le=!0}}Le===!0&&(Ye.updateMultisampleRenderTarget(ye),Ye.updateRenderTargetMipmap(ye))}I.setRenderTarget(ge,Ee,Ue),I.setClearColor(Q,Me),at!==void 0&&(G.viewport=at),I.toneMapping=Ke}function nt(M,N,W){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ye=M.length;V<ye;V++){let Ie=M[V],{object:ge,geometry:Ee,group:Ue}=Ie,Ke=Ie.material;Ke.allowOverride===!0&&G!==null&&(Ke=G),ge.layers.test(W.layers)&&rt(ge,N,W,Ee,Ke,Ue)}}function rt(M,N,W,G,V,ye){B!==null&&V.isNodeMaterial&&B.setObject(M,V),M.onBeforeRender(I,N,W,G,V,ye),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(I,N,W,G,M,ye),V.transparent===!0&&V.side===In&&V.forceSinglePass===!1?(V.side=mn,V.needsUpdate=!0,I.renderBufferDirect(W,N,G,V,M,ye),V.side=Gi,V.needsUpdate=!0,I.renderBufferDirect(W,N,G,V,M,ye),V.side=In):I.renderBufferDirect(W,N,G,V,M,ye),M.onAfterRender(I,N,W,G,V,ye)}function Pe(M){let N=0;for(let W of M)W.texture!==null&&N++;return N}function Xe(M,N,W){N.isScene!==!0&&(N=Bt);let G=Ge.get(M),V=w.state.lights,ye=w.state.shadowsArray,Ie=V.state.version,ge=te.getParameters(M,V.state,ye,N,W,w.state.lightProbeGridArray),Ee=te.getProgramCacheKey(ge),Ue=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=C.get(M.envMap||G.environment,Ke),G.envMapRotation=G.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ue===void 0&&(M.addEventListener("dispose",mt),Ue=new Map,G.programs=Ue,G.programVariants=new Map);let at=Ue.get(Ee);if(at!==void 0){if(G.currentProgram===at&&G.lightsStateVersion===Ie)return wn(M,ge),at}else ge.uniforms=te.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,W,ge),M.onBeforeCompile(ge,I),at=te.acquireProgram(ge,Ee),Ue.set(Ee,at),G.uniforms=ge.uniforms;let Le=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Le.clippingPlanes=j.uniform),wn(M,ge),G.needsLights=$t(M),G.lightsStateVersion=Ie,G.needsLights&&(Le.ambientLightColor.value=V.state.ambient,Le.lightProbe.value=V.state.probe,Le.sunLights.value=V.state.sun,Le.sunLightShadows.value=V.state.sunShadow,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.sunShadowMatrix.value=V.state.sunShadowMatrix,Le.sunShadowCascade.value=V.state.sunShadowCascade,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Pe(w.state.lightProbeGridArray),G.currentProgram=at,G.uniformsList=null,at}function Vt(M,N,W,G,V){let ye=Ge.get(M),Ie=ye.currentProgram.id+","+G+","+V,ge=ye.programVariants.get(Ie);return ge===void 0?(ge=Xe(M,N,W),ye.programVariants.set(Ie,ge)):(ye.currentProgram=ge,ye.uniformsList=null,ye.outputColorSpace=G,ye.toneMapping=V),ge}function gt(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=qs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function wn(M,N){let W=Ge.get(M);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function bt(M,N,W,G,V){N.isScene!==!0&&(N=Bt),Ye.resetTextureUnits();let ye=N.fog,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ge=re===null?I.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:st.workingColorSpace,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ue=C.get(G.envMap||Ie,Ee),Ke=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,at=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,kt=!!W.morphAttributes.color,wt=ri;G.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(wt=I.toneMapping);let Tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,on=Tt!==void 0?Tt.length:0,De=Ge.get(G),pn=w.state.lights;if(vt===!0&&(Dt===!0||M!==ne)){let It=M===ne&&G.id===Y;j.setState(G,M,It)}let xt=!1,Qi=!1;G.version===De.__version?De.needsLights&&De.lightsStateVersion!==pn.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==Ue||G.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==j.numPlanes||De.numIntersection!==j.numIntersection)||De.vertexAlphas!==Ke||De.vertexTangents!==at||De.morphTargets!==Le||De.morphNormals!==ot||De.morphColors!==kt||De.morphTargetsCount!==on||De.numLightProbeGrids!==Pe(w.state.lightProbeGridArray)?xt=!0:(De.outputColorSpace!==ge||De.toneMapping!==wt)&&(Qi=!0):(xt=!0,De.__version=G.version);let ln=De.currentProgram;(xt===!0||Qi===!0)&&(ln=Qi===!0?Vt(G,N,V,ge,wt):Xe(G,N,V),B&&G.isNodeMaterial&&B.onUpdateProgram(G,ln,De));let sa=!1,Ri=!1,ji=!1,ut=ln.getUniforms(),nn=De.uniforms;if(_e.useProgram(ln.program)&&(sa=!0,Ri=!0,ji=!0),G.id!==Y&&(Y=G.id,Ri=!0),sa||ne!==M){_e.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ut.setValue(O,"projectionMatrix",M.projectionMatrix),ut.setValue(O,"viewMatrix",M.matrixWorldInverse);let Jt=ut.map.cameraPosition;Jt!==void 0&&Jt.setValue(O,Gt.setFromMatrixPosition(M.matrixWorld)),yt.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ut.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),ne!==M&&(ne=M,Ri=!0,ji=!0)}if(De.needsLights&&(pn.state.sunShadowMap.length>0&&ut.setValue(O,"sunShadowMap",pn.state.sunShadowMap,Ye),pn.state.directionalShadowMap.length>0&&ut.setValue(O,"directionalShadowMap",pn.state.directionalShadowMap,Ye),pn.state.spotShadowMap.length>0&&ut.setValue(O,"spotShadowMap",pn.state.spotShadowMap,Ye),pn.state.pointShadowMap.length>0&&ut.setValue(O,"pointShadowMap",pn.state.pointShadowMap,Ye)),V.isSkinnedMesh){ut.setOptional(O,V,"bindMatrix"),ut.setOptional(O,V,"bindMatrixInverse");let It=V.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ut.setValue(O,"boneTexture",It.boneTexture,Ye))}V.isBatchedMesh&&(ut.setOptional(O,V,"batchingTexture"),ut.setValue(O,"batchingTexture",V._matricesTexture,Ye),ut.setOptional(O,V,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",V._indirectTexture,Ye),ut.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",V._colorsTexture,Ye));let kn=W.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&ee.update(V,W,ln),(Ri||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,ut.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Og()),Ri){if(ut.setValue(O,"toneMappingExposure",I.toneMappingExposure),De.needsLights&&yn(nn,ji),ye&&G.fog===!0&&he.refreshFogUniforms(nn,ye),he.refreshMaterialUniforms(nn,G,be,Oe,w.state.transmissionRenderTarget[M.id]),De.needsLights&&De.numLightProbeGrids>0){let It=b,Jt=0;for(let fi of w.state.lightProbeGridArray)fi.texture!==null&&(It.textures[Jt]=fi.texture,It.min[Jt]=fi.boundingBox.min,It.max[Jt]=fi.boundingBox.max,It.resolution[Jt]=fi.resolution,Jt++);for(let fi in It)It[fi].length=Jt;nn.probesSH.value=It.textures,nn.probesMin.value=It.min,nn.probesMax.value=It.max,nn.probesResolution.value=It.resolution}qs.upload(O,gt(De),nn,Ye)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qs.upload(O,gt(De),nn,Ye),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ut.setValue(O,"center",V.center),ut.setValue(O,"modelViewMatrix",V.modelViewMatrix),ut.setValue(O,"normalMatrix",V.normalMatrix),ut.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let It=G.uniformsGroups;for(let Jt=0,fi=It.length;Jt<fi;Jt++){let Vc=It[Jt];Ce.update(Vc,ln),Ce.bind(Vc,ln)}}return ln}function yn(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function $t(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(M,N,W){let G=Ge.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ge.get(M.texture).__webglTexture=N,Ge.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let W=Ge.get(M);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,W=0){re=M,J=N,X=W;let G=null,V=!1,ye=!1;if(M){let ge=Ge.get(M);if(ge.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(O.FRAMEBUFFER,ge.__webglFramebuffer),ie.copy(M.viewport),Ae.copy(M.scissor),He=M.scissorTest,_e.viewport(ie),_e.scissor(Ae),_e.setScissorTest(He),Y=-1;return}else if(ge.__webglFramebuffer===void 0)Ye.setupRenderTarget(M);else if(ge.__hasExternalTextures)Ye.rebindTextures(M,Ge.get(M.texture).__webglTexture,Ge.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ke=M.depthTexture;if(ge.__boundDepthTexture!==Ke){if(Ke!==null&&Ge.has(Ke)&&(M.width!==Ke.image.width||M.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(M)}}let Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let Ue=Ge.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?G=Ue[N][W]:G=Ue[N],V=!0):M.samples>0&&Ye.useMultisampledRTT(M)===!1?G=Ge.get(M).__webglMultisampledFramebuffer:Array.isArray(Ue)?G=Ue[W]:G=Ue,ie.copy(M.viewport),Ae.copy(M.scissor),He=M.scissorTest}else ie.copy(Fe).multiplyScalar(be).floor(),Ae.copy(ct).multiplyScalar(be).floor(),He=Re;if(W!==0&&(G=q),_e.bindFramebuffer(O.FRAMEBUFFER,G)&&_e.drawBuffers(M,G),_e.viewport(ie),_e.scissor(Ae),_e.setScissorTest(He),V){let ge=Ge.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,W)}else if(ye){let ge=N;for(let Ee=0;Ee<M.textures.length;Ee++){let Ue=Ge.get(M.textures[Ee]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ee,Ue.__webglTexture,W,ge)}}else if(M!==null&&W!==0){let ge=Ge.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,W)}Y=-1};function Fn(M){let N=Ge.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=yt.textureFormatReadable(M.format),N.__typeReadable=yt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,W,G,V,ye,Ie,ge=0){if(!(M&&M.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){_e.bindFramebuffer(O.FRAMEBUFFER,Ee);try{let Ue=M.textures[ge],Ke=Ue.format,at=Ue.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let Le=Fn(Ue);if(Le.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-G&&W>=0&&W<=M.height-V&&O.readPixels(N,W,G,V,le.convert(Ke),le.convert(at),ye)}finally{let Ue=re!==null?Ge.get(re).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(M,N,W,G,V,ye,Ie,ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(N>=0&&N<=M.width-G&&W>=0&&W<=M.height-V){_e.bindFramebuffer(O.FRAMEBUFFER,Ee);let Ue=M.textures[ge],Ke=Ue.format,at=Ue.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let Le=Fn(Ue);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(N,W,G,V,le.convert(Ke),le.convert(at),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let kt=re!==null?Ge.get(re).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,kt);let wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Yh(O,wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ot),O.deleteSync(wt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,W=0){let G=Math.pow(2,-W),V=Math.floor(M.image.width*G),ye=Math.floor(M.image.height*G),Ie=N!==null?N.x:0,ge=N!==null?N.y:0;Ye.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Ie,ge,V,ye),_e.unbindTexture()},this.copyTextureToTexture=function(M,N,W=null,G=null,V=0,ye=0){let Ie,ge,Ee,Ue,Ke,at,Le,ot,kt,wt=M.isCompressedTexture?M.mipmaps[ye]:M.image;if(W!==null)Ie=W.max.x-W.min.x,ge=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,Ke=W.min.y,at=W.isBox3?W.min.z:0;else{let ut=Math.pow(2,-V);Ie=Math.floor(wt.width*ut),ge=Math.floor(wt.height*ut),M.isDataArrayTexture?Ee=wt.depth:M.isData3DTexture?Ee=Math.floor(wt.depth*ut):Ee=1,Ue=0,Ke=0,at=0}G!==null?(Le=G.x,ot=G.y,kt=G.z):(Le=0,ot=0,kt=0);let Tt=le.convert(N.format),on=le.convert(N.type),De;N.isData3DTexture?(Ye.setTexture3D(N,0),De=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ye.setTexture2DArray(N,0),De=O.TEXTURE_2D_ARRAY):(Ye.setTexture2D(N,0),De=O.TEXTURE_2D),_e.activeTexture(O.TEXTURE0),_e.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),_e.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),_e.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let pn=_e.getParameter(O.UNPACK_ROW_LENGTH),xt=_e.getParameter(O.UNPACK_IMAGE_HEIGHT),Qi=_e.getParameter(O.UNPACK_SKIP_PIXELS),ln=_e.getParameter(O.UNPACK_SKIP_ROWS),sa=_e.getParameter(O.UNPACK_SKIP_IMAGES);_e.pixelStorei(O.UNPACK_ROW_LENGTH,wt.width),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wt.height),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,Ue),_e.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,at);let Ri=M.isDataArrayTexture||M.isData3DTexture,ji=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let ut=Ge.get(M),nn=Ge.get(N),kn=Ge.get(ut.__renderTarget),It=Ge.get(nn.__renderTarget);_e.bindFramebuffer(O.READ_FRAMEBUFFER,kn.__webglFramebuffer),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Jt=0;Jt<Ee;Jt++)Ri&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(M).__webglTexture,V,at+Jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,ye,kt+Jt)),O.blitFramebuffer(Ue,Ke,Ue+Ie,Ke+ge,Le,ot,Le+Ie,ot+ge,O.DEPTH_BUFFER_BIT,O.NEAREST);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||Ge.has(M)){let ut=Ge.get(M),nn=Ge.get(N);_e.bindFramebuffer(O.READ_FRAMEBUFFER,D),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let kn=0;kn<Ee;kn++)Ri?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ut.__webglTexture,V,at+kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ut.__webglTexture,V),ji?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,ye,kt+kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,ye),V!==0?O.blitFramebuffer(Ue,Ke,Ue+Ie,Ke+ge,Le,ot,Le+Ie,ot+ge,O.COLOR_BUFFER_BIT,O.NEAREST):ji?O.copyTexSubImage3D(De,ye,Le,ot,kt+kn,Ue,Ke,Ie,ge):O.copyTexSubImage2D(De,ye,Le,ot,Ue,Ke,Ie,ge);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ji?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(De,ye,Le,ot,kt,Ie,ge,Ee,Tt,on,wt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(De,ye,Le,ot,kt,Ie,ge,Ee,Tt,wt.data):O.texSubImage3D(De,ye,Le,ot,kt,Ie,ge,Ee,Tt,on,wt):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Le,ot,Ie,ge,Tt,on,wt.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Le,ot,wt.width,wt.height,Tt,wt.data):O.texSubImage2D(O.TEXTURE_2D,ye,Le,ot,Ie,ge,Tt,on,wt);_e.pixelStorei(O.UNPACK_ROW_LENGTH,pn),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,Qi),_e.pixelStorei(O.UNPACK_SKIP_ROWS,ln),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,sa),ye===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(De),_e.unbindTexture()},this.initRenderTarget=function(M){Ge.get(M).__webglFramebuffer===void 0&&Ye.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ye.setTextureCube(M,0):M.isData3DTexture?Ye.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ye.setTexture2DArray(M,0):Ye.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){J=0,X=0,re=null,_e.reset(),fe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var $s={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Bg=new zs(-1,1,1,-1,0,1),Tc=class extends jt{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}},Fg=new Tc,Wi=class{constructor(e){this._mesh=new ft(Fg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Js=class extends Ln{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wi.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Jr=class extends Ln{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Qo=class extends Ln{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var jo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ve);this._width=i.width,this._height=i.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Js($s),this.copyPass.material.blending=Si,this.timer=new Pr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jr!==void 0&&(a instanceof Jr?i=!0:a instanceof Qo&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var el=class extends Ln{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Be}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Iu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ks=class n extends Ln{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,a,{type:sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Xt(r,a,{type:sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Xt(r,a,{type:sn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Iu;this.highPassUniforms=wi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ve(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wi.clone($s.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,premultipliedAlpha:!0,blending:Vi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new Lt,this._fsQuad=new Wi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new en({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(.5,.5)},direction:{value:new Ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Ks.BlurDirectionX=new Ve(1,0);Ks.BlurDirectionY=new Ve(0,1);var Kr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var tl=class extends Ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=wi.clone(Kr.uniforms),this.material=new ks({name:Kr.name,uniforms:this.uniforms,vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader}),this._fsQuad=new Wi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===as?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ur&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lu={ja:{title:"\u8CB8\u5207\u30B7\u30CD\u30DE\u3067\u9B3C\u3054\u3063\u3053",subtitle:`\u76EE\u304C\u899A\u3081\u308B\u3068\u3001\u8AB0\u3082\u3044\u306A\u3044\u6620\u753B\u9928\u306E\u5BA2\u5E2D\u3060\u3063\u305F\u3002
\u4E0A\u6620\u3060\u3051\u304C\u3001\u307E\u3060\u7D9A\u3044\u3066\u3044\u308B\u3002`,playtime:"\u7D0410\u5206 \u30FB 10\u968E\u5EFA\u3066\u306E\u7121\u4EBA\u306E\u6620\u753B\u9928\u304B\u3089\u629C\u3051\u51FA\u3059\u3001\u4E00\u4EBA\u79F0\u30DB\u30E9\u30FC",controlsPC:"W/A/S/D \u6B69\u304F \u30FB Shift \u8D70\u308B \u30FB \u30DE\u30A6\u30B9 \u898B\u56DE\u3059 \u30FB E \u8ABF\u3079\u308B\u30FB\u5EA7\u308B \u30FB Q \u5E2D\u3092\u7ACB\u3064 \u30FB G \u30DD\u30C3\u30D7\u30B3\u30FC\u30F3\u3092\u98DF\u3079\u308B \u30FB H \u30D2\u30F3\u30C8",controlsTouch:"\u5DE6\u4E0B\u30B9\u30C6\u30A3\u30C3\u30AF \u6B69\u304F\uFF08\u5927\u304D\u304F\u5012\u3059\u3068\u8D70\u308B\uFF09 \u30FB \u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059 \u30FB \u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D",start:"\u5165\u5834\u3059\u308B",lang:"English",hintBtn:"\u30D2\u30F3\u30C8",settings:"\u8A2D\u5B9A",sound:"\u97F3",clickToPlay:"\u30AF\u30EA\u30C3\u30AF\u3067\u518D\u958B",noWebgl:"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F3D\u8868\u793A\uFF08WebGL\uFF09\u304C\u4F7F\u3048\u307E\u305B\u3093\u3002",noWebglFix:"PC\u306EChrome\u306A\u3089\u300C\u8A2D\u5B9A &gt; \u30B7\u30B9\u30C6\u30E0\u300D\u306E\u300C\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u304C\u4F7F\u7528\u53EF\u80FD\u306A\u5834\u5408\u306F\u4F7F\u7528\u3059\u308B\u300D\u3092\u30AA\u30F3\u306B\u3057\u3066\u3001Chrome\u3092\u518D\u8D77\u52D5\u3059\u308B\u3068\u904A\u3079\u308B\u3053\u3068\u304C\u591A\u3044\u3067\u3059\u3002\u307B\u304B\u306E\u30D6\u30E9\u30A6\u30B6\u306B\u3082\u300C\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u300D\u306E\u8A2D\u5B9A\u304C\u3042\u308A\u307E\u3059\u3002",sens:"\u8996\u70B9\u306E\u611F\u5EA6",fov:"\u8996\u91CE\u89D2",quality:"\u753B\u8CEA",qHigh:"\u9AD8",qLow:"\u8EFD\u91CF",shake:"\u63FA\u308C",on:"\u30AA\u30F3",off:"\u30AA\u30D5",close:"\u9589\u3058\u308B",relax:"\u306E\u3093\u3073\u308A\u9451\u8CDE\uFF08\u3064\u304B\u307E\u3089\u306A\u3044\u30FB\u30B9\u30C8\u30EC\u30B9\u3086\u308B\u3081\uFF09",films:"\u6620\u753B\u306E\u6620\u50CF",filmsOn:"\u6D41\u3059",filmsOff:"\u6D41\u3055\u306A\u3044\uFF08\u901A\u4FE1\u91CF\u30BC\u30ED\uFF09",btn:{use:"\u8ABF\u3079\u308B",stand:"\u5E2D\u3092\u7ACB\u3064",eat:"\u98DF\u3079\u308B",run:"\u8D70\u308B"},hud:{stress:"\u30B9\u30C8\u30EC\u30B9",inv:"\u6301\u3061\u7269"},floors:{10:"\u30B7\u30A2\u30BF\u30FC10",9:"\u58F2\u5E97\u3068\u30B7\u30A2\u30BF\u30FC9",8:"\u30B7\u30A2\u30BF\u30FC8",7:"\u6620\u5199\u6A5F\u306E\u5009\u5EAB",6:"\u30B7\u30A2\u30BF\u30FC6",5:"\u9589\u9396\u30D5\u30ED\u30A2",4:"\u30B7\u30A2\u30BF\u30FC4",3:"\u5927\u5287\u5834",2:"\u30C1\u30B1\u30C3\u30C8\u30DB\u30FC\u30EB",1:"\u30A8\u30F3\u30C8\u30E9\u30F3\u30B9"},item:{stub:"\u534A\u5238",popcorn:"\u30DD\u30C3\u30D7\u30B3\u30FC\u30F3",can:"\u30D5\u30A3\u30EB\u30E0\u7F36",fuse:"\u4E88\u5099\u30D2\u30E5\u30FC\u30BA",key:"\u6620\u5199\u5BA4\u306E\u9375"},clear:"\u30AF\u30EA\u30A2",p:{sitTh:"\u5EA7\u308B\uFF08{r}\u5217 {n}\u756A\uFF09",sitBench:"\u30D9\u30F3\u30C1\u3067\u4F11\u3080",eatNow:"\u30DD\u30C3\u30D7\u30B3\u30FC\u30F3\u3092\u305D\u306E\u5834\u3067\u98DF\u3079\u308B",pick:"{n}\u3092\u62FE\u3046",key:"\u30DC\u30BF\u30F3\u300C{k}\u300D",stairs:"\u968E\u6BB5\u3092\u4E0B\u308A\u308B",elevator:"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC",elevGo:"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3067\u4E0B\u308A\u308B",elevOff:"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\uFF08\u96FB\u6C17\u304C\u6765\u3066\u3044\u306A\u3044\uFF09",breaker:"\u5206\u96FB\u76E4",breakerFuse:"\u5206\u96FB\u76E4\u306B\u30D2\u30E5\u30FC\u30BA\u3092\u306F\u3081\u308B",breakerOn:"\u5206\u96FB\u76E4\uFF08\u5FA9\u65E7\u305A\u307F\uFF09",locked:"\u6620\u5199\u5BA4\uFF08\u9375\u304C\u304B\u304B\u3063\u3066\u3044\u308B\uFF09",unlock:"\u6620\u5199\u5BA4\u306E\u9375\u3092\u958B\u3051\u308B",projector:"\u6620\u5199\u6A5F\uFF08\u30D5\u30A3\u30EB\u30E0\u304C\u306A\u3044\uFF09",load:"\u30D5\u30A3\u30EB\u30E0\u3092\u304B\u3051\u3066\u4E0A\u6620\u3059\u308B",projOn:"\u6620\u5199\u6A5F\uFF08\u4E0A\u6620\u4E2D\uFF09",backstairs:"\u821E\u53F0\u88CF\u306E\u968E\u6BB5\u3092\u4E0B\u308A\u308B"},s:{intro:`\u76EE\u304C\u899A\u3081\u308B\u3068\u3001\u6620\u753B\u9928\u306E\u5BA2\u5E2D\u306B\u3044\u305F\u3002
\u8AB0\u3082\u3044\u306A\u3044\u3002\u4E0A\u6620\u3060\u3051\u304C\u7D9A\u3044\u3066\u3044\u308B\u3002\u2026\u2026\u3068\u306A\u308A\u306E\u5E2D\u306B\u3001\u4F55\u304B\u843D\u3061\u3066\u3044\u308B\u3002`,stub:`\u534A\u5238\u3060\u3002\u300C10F \u30B7\u30A2\u30BF\u30FC10 {r}\u5217 {n}\u756A\u300D
\u2026\u2026\u4ECA\u3001\u5EA7\u3063\u3066\u3044\u305F\u5E2D\u3060\u3002`,torn:"\u534A\u5238\u306F\u3001\u3082\u304E\u3089\u308C\u305F\u3002",sitTheatre:"\u4E0A\u6620\u4E2D\u306E\u5E2D\u306B\u5EA7\u308B\u3068\u3001\u6620\u753B\u306B\u3088\u3063\u3066\u6C17\u6301\u3061\u304C\u843D\u3061\u7740\u304F\u2026\u2026\u3053\u3068\u3082\u3001\u304B\u3048\u3063\u3066\u3056\u308F\u3064\u304F\u3053\u3068\u3082\u3042\u308B\u3002",sitBench:"\u660E\u308B\u3044\u30ED\u30D3\u30FC\u306E\u30D9\u30F3\u30C1\u306A\u3089\u3001\u5C11\u3057\u843D\u3061\u7740\u3051\u308B\u3002",popTip:"\u30DD\u30C3\u30D7\u30B3\u30FC\u30F3\u3002\u98DF\u3079\u308B\u3068\u30B9\u30C8\u30EC\u30B9\u304C\u3059\u3063\u3068\u4E0B\u304C\u308B\uFF08G\uFF09\u3002",full:"\u6301\u3061\u7269\u304C\u3044\u3063\u3071\u3044\u3060\u3002",eat:"\u30DD\u30C3\u30D7\u30B3\u30FC\u30F3\u3092\u98DF\u3079\u305F\u3002\u5C11\u3057\u843D\u3061\u7740\u3044\u305F\u3002",can:"\u30D5\u30A3\u30EB\u30E0\u7F36\u3002\u30E9\u30D9\u30EB\u306B\u300C\u30CE\u30B9\u30D5\u30A7\u30E9\u30C8\u30A5\u30003F \u5927\u5287\u5834\u300D\u3002",fuse:"\u4E88\u5099\u306E\u30D2\u30E5\u30FC\u30BA\u3060\u3002\u3069\u3053\u304B\u306E\u5206\u96FB\u76E4\u306B\u4F7F\u3048\u305D\u3046\u3002",key:"\u6620\u5199\u5BA4\u306E\u9375\u3060\u3002",warn:"\u606F\u304C\u82E6\u3057\u3044\u2026\u2026\u3002\u30B9\u30C8\u30EC\u30B9\u304C\u3044\u3063\u3071\u3044\u306B\u306A\u308B\u524D\u306B\u3001\u5EA7\u308C\u308B\u5834\u6240\u304B\u30DD\u30C3\u30D7\u30B3\u30FC\u30F3\u3092\u3002",again:"\u2026\u2026\u307E\u305F\u3001\u3053\u306E\u5E2D\u3067\u76EE\u304C\u899A\u3081\u305F\u3002",caught:"\u3071\u3061\u3093\u3002\u2026\u2026\u5207\u7B26\u3092\u3001\u5207\u3089\u308C\u305F\u3002",run:"\u3082\u304E\u308A\u3055\u3093\u3060\u2026\u2026\uFF01\u3000\u8D70\u308C\uFF01",hide:"\u4E0A\u6620\u4E2D\u306E\u30B7\u30A2\u30BF\u30FC\u3067\u5EA7\u308C\u3070\u3001\u3084\u308A\u904E\u3054\u305B\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u3002\u2026\u2026\u305F\u3060\u3057\u3001\u7ACB\u305F\u306A\u3044\u3053\u3068\u3002",rise:"\u5BA2\u5E2D\u306E\u8AB0\u304B\u304C\u3001\u3086\u3063\u304F\u308A\u7ACB\u3061\u4E0A\u304C\u3063\u305F\u3002",gone:"\u2026\u2026\u5F8C\u308D\u306E\u6C17\u914D\u304C\u3001\u6D88\u3048\u305F\u3002",behind:`\u3059\u3050\u5F8C\u308D\u306E\u5E2D\u306B\u3001\u8AB0\u304B\u5EA7\u3063\u305F\u3002
\u2026\u2026\u632F\u308A\u5411\u304B\u306A\u3044\u3067\u3002\u7ACB\u305F\u306A\u3044\u3067\u3002`,e9:`\u58F2\u5E97\u304C\u3042\u308B\u3002\u7518\u3044\u5302\u3044\u3002
\u3068\u306A\u308A\u306E\u30B7\u30A2\u30BF\u30FC\u3067\u306F\u3001\u3084\u3055\u3057\u3044\u6620\u753B\u3092\u3084\u3063\u3066\u3044\u308B\u3002`,e8:`\u30ED\u30D3\u30FC\u306E\u5965\u306B\u3001\u8D64\u3044\u5236\u670D\u306E\u4EBA\u5F71\u304C\u7ACB\u3063\u3066\u3044\u308B\u3002
\u2026\u2026\u3053\u3061\u3089\u3092\u898B\u3066\u3044\u308B\u3002`,e7:"\u3053\u3053\u306F\u6620\u5199\u6A5F\u306E\u5009\u5EAB\u3060\u3002\u6697\u304F\u3066\u3001\u901A\u8DEF\u304C\u5165\u308A\u7D44\u3093\u3067\u3044\u308B\u3002",e6:"\u30B7\u30A2\u30BF\u30FC6\u3002\u2026\u2026\u5BA2\u304C\u4E00\u4EBA\u3001\u5EA7\u3063\u3066\u3044\u308B\uFF1F",e5:`\u771F\u3063\u6697\u3060\u3002\u9632\u706B\u30B7\u30E3\u30C3\u30BF\u30FC\u3067\u968E\u6BB5\u3082\u3075\u3055\u304C\u308C\u3066\u3044\u308B\u3002
\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u306F\u2026\u2026\u96FB\u6C17\u304C\u6765\u3066\u3044\u306A\u3044\u3002`,e4:"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u304C\u958B\u3044\u305F\u3002\u30B7\u30A2\u30BF\u30FC4\u3002",e3:`\u5927\u5287\u5834\u306E\u968E\u3002\u3053\u3053\u3082\u9632\u706B\u30B7\u30E3\u30C3\u30BF\u30FC\u304C\u4E0B\u308A\u3066\u3044\u308B\u3002
\u771F\u3093\u4E2D\u306B\u6620\u5199\u5BA4\u304C\u3042\u308B\u3002`,e2:"\u821E\u53F0\u88CF\u304B\u3089\u3001\u30C1\u30B1\u30C3\u30C8\u30DB\u30FC\u30EB\u306B\u51FA\u305F\u3002\u4E0B\u308A\u306E\u30A8\u30B9\u30AB\u30EC\u30FC\u30BF\u30FC\u304C\u898B\u3048\u308B\u3002",e1:`\u30A8\u30F3\u30C8\u30E9\u30F3\u30B9\u3002\u6B63\u9762\u306E\u6249\u306B\u306F\u30B7\u30E3\u30C3\u30BF\u30FC\u3002
\u2026\u2026\u3069\u3053\u304B\u306B\u975E\u5E38\u53E3\u304C\u3042\u308B\u306F\u305A\u3060\u3002`,gate10:"\u968E\u6BB5\u306E\u524D\u306B\u3001\u534A\u5238\u3092\u78BA\u304B\u3081\u308B\u53F0\u304C\u3042\u308B\u3002\u534A\u5238\u3092\u6301\u3063\u3066\u3044\u306A\u3044\u3068\u901A\u308C\u306A\u3044\u3089\u3057\u3044\u3002",gate8:"\u968E\u6BB5\u306E\u524D\u306B\u3001\u3082\u304E\u308A\u3055\u3093\u306E\u6C17\u914D\u304C\u307E\u3068\u308F\u308A\u3064\u304F\u3002\u2026\u2026\u3084\u308A\u904E\u3054\u3055\u306A\u3044\u3068\u3001\u901A\u3057\u3066\u3082\u3089\u3048\u306A\u3044\u3002",gate7:"\u968E\u6BB5\u306E\u672D\uFF1A\u300C\u30D5\u30A3\u30EB\u30E0\u7F36\u3092\u6301\u305F\u305A\u306B\u4E0B\u308A\u306A\u3044\u3053\u3068\u300D\u3002\u2026\u2026\u5009\u5EAB\u306E\u3069\u3053\u304B\u306B\u3042\u308B\u306F\u305A\u3002",gate6:"\u3053\u306E\u4E0B\u306F\u771F\u3063\u6697\u3089\u3057\u3044\u3002\u4F55\u304B\u3001\u96FB\u6C17\u3092\u623B\u305B\u308B\u3082\u306E\u3092\u6301\u3063\u3066\u3044\u304B\u306A\u3044\u3068\u3002",gate5:"\u9632\u706B\u30B7\u30E3\u30C3\u30BF\u30FC\u304C\u4E0B\u308A\u3066\u3044\u308B\u3002\u3053\u306E\u968E\u304B\u3089\u306F\u3001\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3057\u304B\u306A\u3044\u3002",gate4:"\u968E\u6BB5\u306E\u672D\uFF1A\u300C\u6620\u5199\u5BA4\u306E\u9375\u3092\u6301\u3063\u3066\u4E0B\u308A\u308B\u3053\u3068\u300D\u3002",gate3:"\u9632\u706B\u30B7\u30E3\u30C3\u30BF\u30FC\u304C\u4E0B\u308A\u3066\u3044\u308B\u3002\u2026\u2026\u307B\u304B\u306B\u4E0B\u308A\u308B\u9053\u3092\u63A2\u305D\u3046\u3002",elevOff:"\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3082\u3001\u4F55\u3082\u8D77\u304D\u306A\u3044\u3002\u96FB\u6C17\u304C\u6765\u3066\u3044\u306A\u3044\u3002",fuseFirst:"\u5148\u306B\u5206\u96FB\u76E4\u3092\u76F4\u305D\u3046\u3002",elevUp:"\u3053\u306E\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u306F\u3001\u4E0A\u306B\u3057\u304B\u884C\u304B\u306A\u3044\u3089\u3057\u3044\u3002",breakerNo:"\u5206\u96FB\u76E4\u306E\u30D2\u30E5\u30FC\u30BA\u304C\u3001\u4E00\u672C\u306A\u3044\u3002",breakerDone:"\u3082\u3046\u76F4\u3063\u3066\u3044\u308B\u3002",power:"\u30AC\u30B3\u30F3\u3002\u2026\u2026\u660E\u304B\u308A\u304C\u3064\u3044\u305F\uFF01\u3000\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u306E\u30E9\u30F3\u30D7\u304C\u7DD1\u306B\u306A\u3063\u305F\u3002",boothLocked:"\u6620\u5199\u5BA4\u306B\u306F\u9375\u304C\u304B\u304B\u3063\u3066\u3044\u308B\u3002",boothOpen:"\u30AB\u30C1\u30E3\u30EA\u3002\u6620\u5199\u5BA4\u306E\u6249\u304C\u958B\u3044\u305F\u3002",projNo:"\u6620\u5199\u6A5F\u306B\u306F\u30D5\u30A3\u30EB\u30E0\u304C\u304B\u304B\u3063\u3066\u3044\u306A\u3044\u3002",projOn:"\u30D5\u30A3\u30EB\u30E0\u304C\u56DE\u3063\u3066\u3044\u308B\u3002",projStart:`\u30D5\u30A3\u30EB\u30E0\u3092\u304B\u3051\u305F\u3002\u30AB\u30BF\u30AB\u30BF\u30AB\u30BF\u2026\u2026\u5927\u5287\u5834\u3067\u4E0A\u6620\u304C\u59CB\u307E\u3063\u305F\u3002
\u2026\u2026\u5BA2\u5E2D\u306B\u3001\u4EBA\u5F71\u304C\u3044\u3063\u3071\u3044\uFF1F`,curtain:"\u30B9\u30AF\u30EA\u30FC\u30F3\u306E\u6A2A\u306E\u5E55\u304C\u3001\u3086\u3063\u304F\u308A\u958B\u3044\u305F\u3002\u5965\u306B\u901A\u8DEF\u3068\u3001\u7DD1\u306E\u975E\u5E38\u706F\u3002",backShut:"\u5E55\u304C\u9589\u3058\u3066\u3044\u308B\u3002",wrong:"\u30D6\u30FC\u30C3\u3002\u756A\u53F7\u304C\u9055\u3046\u3002"},tut:{label:"\u306F\u3058\u3081\u3066\u306E\u4E0A\u6620",skip:"\u30B9\u30AD\u30C3\u30D7",skipKey:"X \u3067\u30B9\u30AD\u30C3\u30D7",look:["\u30DE\u30A6\u30B9\u3092\u52D5\u304B\u3057\u3066\u3001\u307E\u308F\u308A\u3092\u898B\u56DE\u305D\u3046\u3002","\u753B\u9762\u3092\u306A\u305E\u3063\u3066\u3001\u307E\u308F\u308A\u3092\u898B\u56DE\u305D\u3046\u3002"],pick:["\u3068\u306A\u308A\u306E\u5E2D\u306B\u843D\u3061\u3066\u3044\u308B\u7269\u3092\u898B\u3088\u3046\u3002\u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089 E \u3067\u62FE\u3046\u3002","\u3068\u306A\u308A\u306E\u5E2D\u306B\u843D\u3061\u3066\u3044\u308B\u7269\u3092\u898B\u3088\u3046\u3002\u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D\u3067\u62FE\u3046\u3002"],stand:["Q \u3067\u5E2D\u3092\u7ACB\u3068\u3046\u3002","\u300C\u5E2D\u3092\u7ACB\u3064\u300D\u30DC\u30BF\u30F3\u3067\u7ACB\u3068\u3046\u3002"],walk:["W/A/S/D \u3067\u6B69\u304F\u3002Shift \u3067\u8D70\u308C\u308B\u3002","\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u6B69\u304F\u3002\u5927\u304D\u304F\u5012\u3059\u3068\u8D70\u308C\u308B\u3002"],sit:["\u5E2D\u3084\u30D9\u30F3\u30C1\u3092\u898B\u3066 E \u3067\u5EA7\u308C\u308B\u3002\u5EA7\u308B\u3068\u30B9\u30C8\u30EC\u30B9\u304C\u5909\u308F\u308B\uFF08\u753B\u9762\u4E0A\u306E\u30E1\u30FC\u30BF\u30FC\uFF09\u3002","\u5E2D\u3084\u30D9\u30F3\u30C1\u3092\u898B\u3066\u300C\u8ABF\u3079\u308B\u300D\u3067\u5EA7\u308C\u308B\u3002\u5EA7\u308B\u3068\u30B9\u30C8\u30EC\u30B9\u304C\u5909\u308F\u308B\uFF08\u753B\u9762\u4E0A\u306E\u30E1\u30FC\u30BF\u30FC\uFF09\u3002"],done:["\u6E96\u5099\u5B8C\u4E86\u3002\u30B9\u30C8\u30EC\u30B9\u304C\u6E80\u30BF\u30F3\u306B\u306A\u308B\u3068\u2026\u2026\u6700\u5F8C\u306B\u5EA7\u3063\u305F\u5E2D\u306B\u623B\u3055\u308C\u308B\u3002\u56F0\u3063\u305F\u3089 H\u3002","\u6E96\u5099\u5B8C\u4E86\u3002\u30B9\u30C8\u30EC\u30B9\u304C\u6E80\u30BF\u30F3\u306B\u306A\u308B\u3068\u2026\u2026\u6700\u5F8C\u306B\u5EA7\u3063\u305F\u5E2D\u306B\u623B\u3055\u308C\u308B\u3002\u56F0\u3063\u305F\u3089\u53F3\u4E0A\u306E\u300C\u30D2\u30F3\u30C8\u300D\u3002"]},hint:{f10:"\u3068\u306A\u308A\u306E\u5E2D\u306E\u534A\u5238\u3092\u62FE\u3063\u3066\u3001\u30ED\u30D3\u30FC\u53F3\u5965\u306E\u968E\u6BB5\u3078\u3002",f10b:"\u30B7\u30A2\u30BF\u30FC\u3092\u51FA\u3066\u3001\u30ED\u30D3\u30FC\u53F3\u5965\u306E\u968E\u6BB5\u3092\u4E0B\u308A\u3088\u3046\u3002",f9:"\u30B7\u30A2\u30BF\u30FC9\u306E\u6620\u753B\u306F\u6C17\u6301\u3061\u304C\u843D\u3061\u7740\u304F\u3002\u58F2\u5E97\u306E\u30DD\u30C3\u30D7\u30B3\u30FC\u30F3\u3082\u62FE\u3063\u3066\u304A\u3053\u3046\u3002\u968E\u6BB5\u306F\u53F3\u5965\u3002",f8:"\u3082\u304E\u308A\u3055\u3093\u306B\u898B\u3064\u304B\u3063\u305F\u3089\u3001\u4E0A\u6620\u4E2D\u306E\u30B7\u30A2\u30BF\u30FC\u306E\u5E2D\u306B\u5EA7\u3063\u3066\u3001\u3058\u3063\u3068\u3084\u308A\u904E\u3054\u305D\u3046\u3002",down:"\u53F3\u5965\u306E\u968E\u6BB5\u3092\u4E0B\u308A\u3088\u3046\u3002",f7:"\u5009\u5EAB\u306E\u5965\uFF08\u53F3\u306E\u7A81\u304D\u5F53\u305F\u308A\uFF09\u306B\u30D5\u30A3\u30EB\u30E0\u7F36\u304C\u3042\u308B\u3002\u68DA\u306E\u8FF7\u8DEF\u3092\u629C\u3051\u3088\u3046\u3002",f6:"\u30B9\u30AF\u30EA\u30FC\u30F3\u306E\u5DE6\u4E0B\u3001\u821E\u53F0\u306E\u4E0A\u306E\u7BB1\u306B\u4E88\u5099\u30D2\u30E5\u30FC\u30BA\u304C\u3042\u308B\u3002\u5BA2\u5E2D\u306E\u300C\u5BA2\u300D\u306B\u8FD1\u3065\u304D\u3059\u304E\u306A\u3044\u3053\u3068\u3002",f5:"\u771F\u3063\u6697\u306A\u4E2D\u3092\u3001\u5DE6\u5965\u306E\u5206\u96FB\u76E4\u3078\u3002\u30D2\u30E5\u30FC\u30BA\u304C\u3044\u308B\uFF086F\uFF09\u3002",f5a:"\u5DE6\u5965\u306E\u5206\u96FB\u76E4\u306B\u30D2\u30E5\u30FC\u30BA\u3092\u306F\u3081\u3088\u3046\u3002",f5b:"\u96FB\u6C17\u304C\u623B\u3063\u305F\u3002\u4E2D\u592E\u306E\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3067\u4E0B\u3078\u3002",f4:"\u30B7\u30A2\u30BF\u30FC4\u306E\u3044\u3061\u3070\u3093\u524D\u306E\u5217\u306E\u5E2D\u306B\u3001\u9375\u304C\u7F6E\u3044\u3066\u3042\u308B\u3002",f3a:"\u30ED\u30D3\u30FC\u4E2D\u592E\u306E\u6620\u5199\u5BA4\u3092\u30014F\u306E\u9375\u3067\u958B\u3051\u3088\u3046\u3002",f3b:"\u6620\u5199\u5BA4\u306E\u6620\u5199\u6A5F\u306B\u30017F\u306E\u30D5\u30A3\u30EB\u30E0\u7F36\u3092\u304B\u3051\u3088\u3046\u3002",f3c:"\u4E0A\u6620\u304C\u59CB\u307E\u3063\u305F\u3089\u3001\u5927\u5287\u5834\u3078\u3002\u30B9\u30AF\u30EA\u30FC\u30F3\u6A2A\u306E\u5E55\u304C\u958B\u304F\u306E\u3092\u5F85\u3068\u3046\u3002",f3d:"\u5927\u5287\u5834\u306E\u30B9\u30AF\u30EA\u30FC\u30F3\u306E\u5DE6\u6A2A\u3001\u5E55\u306E\u5965\u306E\u901A\u8DEF\u304B\u3089\u3001\u53F3\u306E\u821E\u53F0\u88CF\u306E\u968E\u6BB5\u3078\u3002",f2:"\u30A8\u30B9\u30AB\u30EC\u30FC\u30BF\u30FC\u30671\u968E\u3078\u3002\u3082\u304E\u308A\u3055\u3093\u304C\u8FFD\u3063\u3066\u304F\u308B\u3002",f1:"\u5DE6\u5965\u306E\u901A\u8DEF\u306E\u975E\u5E38\u53E3\u3002\u6697\u8A3C\u756A\u53F7\u306F\u3001\u6700\u521D\u306B\u5EA7\u3063\u305F\u5E2D\uFF08{r}\u5217 {n}\u756A\uFF09\u3002A=01\u3002"},fin:"\u7D42",ending:{title:"\u307E\u305F \u306E\u304A\u8D8A\u3057\u3092",lines:["\u975E\u5E38\u53E3\u306E\u5411\u3053\u3046\u306F\u3001\u591C\u306E\u8857\u3060\u3063\u305F\u3002","\u632F\u308A\u5411\u304F\u3068\u3001\u3082\u304E\u308A\u3055\u3093\u304C\u6DF1\u304F\u304A\u3058\u304E\u3092\u3057\u3066\u3044\u305F\u3002","\u2026\u2026\u6B21\u306E\u4E0A\u6620\u3082\u3001\u3069\u3046\u305E\u8CB8\u5207\u3067\u3002"],time:"\u6642\u9593",deaths:"\u7D42\u308F\u3063\u305F\u56DE\u6570",caught:"\u5207\u3089\u308C\u305F\u5207\u7B26",pop:"\u30DD\u30C3\u30D7\u30B3\u30FC\u30F3",hides:"\u3084\u308A\u904E\u3054\u3057",films:"\u89B3\u305F\u6620\u753B",none:"\u306A\u3057",noDeath:"\u4E00\u5EA6\u3082\u300C\u7D42\u300D\u3092\u898B\u306A\u304B\u3063\u305F",noCatch:"\u4E00\u5EA6\u3082\u3064\u304B\u307E\u3089\u306A\u304B\u3063\u305F",allFilms:"\u5168\u4F5C\u54C1\u3092\u9451\u8CDE",code:"\u6697\u8A3C\u756A\u53F7",credit:"\u4E0A\u6620\u4F5C\u54C1\uFF08\u3059\u3079\u3066\u30D1\u30D6\u30EA\u30C3\u30AF\u30C9\u30E1\u30A4\u30F3\u3002\u6620\u50CF\u306E\u307F\u4F7F\u7528\u3057\u3001\u97F3\u306F\u30B2\u30FC\u30E0\u306E\u30AA\u30EA\u30B8\u30CA\u30EB\uFF09",support:"\u904A\u3093\u3067\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u6C17\u306B\u5165\u3063\u305F\u3089\u3001\u6295\u3052\u92AD\u3067\u5FDC\u63F4\u3057\u3066\u3082\u3089\u3048\u308B\u3068\u6B21\u306E\u4F5C\u54C1\u306E\u529B\u306B\u306A\u308A\u307E\u3059\u3002",prev:"NIGHT DIORAMA \u30B7\u30EA\u30FC\u30BA\u306E\u4ED6\u306E\u4F5C\u54C1\u3082\u3001\u305C\u3072\u3002",again:"\u3082\u3046\u4E00\u5EA6\u5165\u5834\u3059\u308B"},filmTitle:{moon:"\u6708\u4E16\u754C\u65C5\u884C\uFF08\u30B8\u30E7\u30EB\u30B8\u30E5\u30FB\u30E1\u30EA\u30A8\u30B9\u30011902\uFF09",hotel:"\u96FB\u6C17\u3058\u304B\u3051\u306E\u30DB\u30C6\u30EB\uFF08\u30BB\u30B0\u30F3\u30C9\u30FB\u30C7\u30FB\u30B7\u30E7\u30FC\u30E2\u30F3\u30011908\uFF09",manoir:"\u60AA\u9B54\u306E\u9928\uFF08\u30B8\u30E7\u30EB\u30B8\u30E5\u30FB\u30E1\u30EA\u30A8\u30B9\u30011896\uFF09",nosferatu:"\u5438\u8840\u9B3C\u30CE\u30B9\u30D5\u30A7\u30E9\u30C8\u30A5\uFF08F\u30FBW\u30FB\u30E0\u30EB\u30CA\u30A6\u30011922\uFF09"}},en:{title:"Tag in the Empty Cinema",subtitle:`You wake up in a cinema seat. No one else is here.
The films are still playing.`,playtime:"About 10 minutes \xB7 first-person horror: escape an empty ten-floor cinema",controlsPC:"WASD walk \xB7 Shift run \xB7 Mouse look \xB7 E use / sit \xB7 Q stand up \xB7 G eat popcorn \xB7 H hint",controlsTouch:"Bottom-left stick walks (push far to run) \xB7 Drag to look \xB7 When the dot becomes a ring, tap Use",start:"Enter",lang:"\u65E5\u672C\u8A9E",hintBtn:"Hint",settings:"Settings",sound:"Sound",clickToPlay:"Click to resume",noWebgl:"This browser can\u2019t show 3D (WebGL).",noWebglFix:"On a PC with Chrome, go to Settings &gt; System, turn on \u201CUse graphics acceleration when available\u201D, then restart Chrome. Other browsers have a similar \u201Chardware acceleration\u201D setting.",sens:"Look sensitivity",fov:"Field of view",quality:"Quality",qHigh:"High",qLow:"Light",shake:"Shake",on:"On",off:"Off",close:"Close",relax:"Relaxed viewing (never caught, gentler stress)",films:"Film footage",filmsOn:"Play",filmsOff:"Don't play (no data)",btn:{use:"Use",stand:"Stand",eat:"Eat",run:"Run"},hud:{stress:"Stress",inv:"Items"},floors:{10:"Theatre 10",9:"Concessions & Theatre 9",8:"Theatre 8",7:"Projector Store",6:"Theatre 6",5:"Closed Floor",4:"Theatre 4",3:"Grand Theatre",2:"Ticket Hall",1:"Entrance"},item:{stub:"Ticket stub",popcorn:"Popcorn",can:"Film can",fuse:"Spare fuse",key:"Booth key"},clear:"Clear",p:{sitTh:"Sit (row {r}, seat {n})",sitBench:"Rest on the bench",eatNow:"Eat the popcorn now",pick:"Pick up: {n}",key:'Press "{k}"',stairs:"Go downstairs",elevator:"Elevator",elevGo:"Take the elevator down",elevOff:"Elevator (no power)",breaker:"Breaker panel",breakerFuse:"Fit the fuse in the breaker",breakerOn:"Breaker panel (fixed)",locked:"Projection booth (locked)",unlock:"Unlock the projection booth",projector:"Projector (no film)",load:"Thread the film and run it",projOn:"Projector (running)",backstairs:"Take the backstage stairs down"},s:{intro:`You wake up in a cinema seat.
No one is here. The film keeps playing. ...Something is lying on the next seat.`,stub:`A ticket stub: "10F Theatre 10, row {r}, seat {n}".
...The seat you just woke up in.`,torn:"Your stub was torn.",sitTheatre:"Sitting through a film can calm you down... or set your nerves on edge. It depends on the film.",sitBench:"A bench in a bright lobby calms you a little.",popTip:"Popcorn. Eating it brings your stress right down (G).",full:"Your hands are full.",eat:"You eat the popcorn. A little calmer.",can:'A film can. The label says "NOSFERATU \u2014 3F Grand Theatre".',fuse:"A spare fuse. A breaker somewhere needs it.",key:"The key to the projection booth.",warn:"Hard to breathe... Before your stress fills up, find a seat or some popcorn.",again:"...You wake up in this seat again.",caught:"Click. ...Your ticket was punched.",run:"The usher...! Run!",hide:"Sit down in a theatre with a film playing and she might pass you by. ...Just don't stand up.",rise:"Someone in the seats slowly stands up.",gone:"...Whatever was behind you is gone.",behind:`Someone just sat down right behind you.
...Don't turn around. Don't stand up.`,e9:`A concession stand. Something sweet in the air.
Next door, a gentle film is playing.`,e8:`At the far end of the lobby stands a figure in a red uniform.
...Looking this way.`,e7:"A store room full of projectors. Dark, and the aisles twist.",e6:"Theatre 6. ...Is someone sitting in there?",e5:`Pitch dark. A fire shutter blocks the stairs.
The elevator... has no power.`,e4:"The elevator opens. Theatre 4.",e3:`The Grand Theatre floor. A fire shutter is down here too.
The projection booth sits in the middle.`,e2:"Out from backstage into the ticket hall. An escalator leads down.",e1:`The entrance. The front doors are shuttered.
...There must be an emergency exit.`,gate10:"A ticket check stands by the stairs. You can't pass without a stub.",gate8:"Her presence clings to the stairs. ...You need to shake her off first.",gate7:'A sign by the stairs: "Do not go down without the film can." ...It must be somewhere in the store.',gate6:"It's dark down there. Bring something that can get the power back.",gate5:"A fire shutter is down. From this floor, only the elevator.",gate4:'A sign by the stairs: "Take the booth key down with you."',gate3:"A fire shutter is down. ...Find another way down.",elevOff:"You press the button. Nothing. No power.",fuseFirst:"Fix the breaker first.",elevUp:"This elevator only seems to go up.",breakerNo:"A fuse is missing from the breaker.",breakerDone:"Already fixed.",power:"Clunk. ...The lights are back! The elevator lamp turns green.",boothLocked:"The projection booth is locked.",boothOpen:"Click. The booth door opens.",projNo:"There's no film on the projector.",projOn:"The film is running.",projStart:`You thread the film. Clatter, clatter... the Grand Theatre starts its show.
...Are the seats full of people?`,curtain:"The curtain beside the screen slowly parts. Behind it: a passage, and a green exit light.",backShut:"The curtain is closed.",wrong:"Bzzt. Wrong number."},tut:{label:"First screening",skip:"Skip",skipKey:"X to skip",look:["Move the mouse to look around.","Drag the screen to look around."],pick:["Look at the thing on the next seat. When the dot becomes a ring, press E to pick it up.","Look at the thing on the next seat. When the dot becomes a ring, tap Use to pick it up."],stand:["Press Q to stand up.","Tap Stand to get up."],walk:["WASD to walk. Hold Shift to run.","Bottom-left stick to walk. Push it far to run."],sit:["Look at a seat or bench and press E to sit. Sitting changes your stress (the bar at the top).","Look at a seat or bench and tap Use to sit. Sitting changes your stress (the bar at the top)."],done:["Ready. If your stress fills up... you go back to the last seat you sat in. Stuck? Press H.","Ready. If your stress fills up... you go back to the last seat you sat in. Stuck? Tap Hint."]},hint:{f10:"Pick up the stub on the next seat, then take the stairs at the far right of the lobby.",f10b:"Leave the theatre and take the stairs at the far right of the lobby.",f9:"Theatre 9's film is calming. Grab the popcorn at the stand. Stairs at the far right.",f8:"If the usher spots you, sit in a theatre with a film on and stay still until she leaves.",down:"Take the stairs at the far right.",f7:"The film can is at the far right end of the store. Work through the maze of racks.",f6:`The spare fuse is in the box on the stage, lower left of the screen. Don't get too close to the "patron".`,f5:"In the dark, find the breaker at the far left. It needs a fuse (6F).",f5a:"Fit the fuse in the breaker at the far left.",f5b:"Power is back. Take the elevator in the middle down.",f4:"The key is on a seat in the front row of Theatre 4.",f3a:"Open the projection booth in the middle of the lobby with the key from 4F.",f3b:"Put the film can from 7F on the booth's projector.",f3c:"Once the film starts, go into the Grand Theatre and wait for the curtain beside the screen.",f3d:"Through the curtain left of the screen, along the passage to the backstage stairs on the right.",f2:"Take the escalator down to 1F. She is coming.",f1:"The emergency exit is down the back-left corridor. The code is your first seat (row {r}, seat {n}). A=01."},fin:"FIN",ending:{title:"Please Come Again",lines:["Beyond the emergency exit lay the night city.","Looking back, you saw the usher bowing deeply.","...Next show, the whole house is yours again."],time:"Time",deaths:"Fins",caught:"Tickets punched",pop:"Popcorn",hides:"Hid from her",films:"Films watched",none:"None",noDeath:"Never saw FIN",noCatch:"Never caught",allFilms:"Saw every film",code:"Exit code",credit:"Now showing (all public domain; picture only, all sound is original to the game)",support:"Thank you for playing. If you liked it, a small tip helps the next one get made.",prev:"Try the other games in the NIGHT DIORAMA series too.",again:"Enter again"},filmTitle:{moon:"A Trip to the Moon (Georges M\xE9li\xE8s, 1902)",hotel:"The Electric Hotel (Segundo de Chom\xF3n, 1908)",manoir:"The House of the Devil (Georges M\xE9li\xE8s, 1896)",nosferatu:"Nosferatu (F. W. Murnau, 1922)"}}};var nl=class{constructor(){this.ctx=null,this.muted=!1,this.music="none",this.mi=0,this.mNext=0,this.beatNext=0,this.stepNext=0,this.clickNext=0,this.creakNext=0,this.gStepNext=0,this.o=null}init(){if(this.ctx){this.ctx.resume();return}let e=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext);if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.9,this.master.connect(t.destination);let i=t.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,i.connect(this.master),this.bus=t.createGain(),this.bus.connect(i),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(2.6),this.verbIn=t.createGain(),this.verbIn.gain.value=.3,this.verbIn.connect(this.verb),this.verb.connect(this.bus),this.dry=t.createGain(),this.dry.connect(this.bus),this.dry.connect(this.verbIn),this.musicBus=t.createGain(),this.musicBus.gain.value=0,this.musicBus.connect(this.dry),this.noiseBuf=this.noiseBuffer(2),this.loops(),this.timer=setInterval(()=>this.tick(),40)}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.05)}impulse(e){let t=this.ctx,i=Math.floor(t.sampleRate*e),s=t.createBuffer(2,i,t.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r);for(let o=0;o<i;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/i,2.4)}return s}noiseBuffer(e){let t=Math.floor(this.ctx.sampleRate*e),i=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=i.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;return i}env(e,t,i,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(s,2e-4),t+i),e.gain.exponentialRampToValueAtTime(1e-4,t+i+r)}tone(e,t,i,s=.1,r=0,a=null,o=null,l=.008){if(!this.ctx)return;let c=this.ctx.currentTime+r,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=t,u.frequency.setValueAtTime(e,c),a&&u.frequency.exponentialRampToValueAtTime(a,c+i),this.env(f,c,l,s,i),u.connect(f).connect(o||this.dry),u.start(c),u.stop(c+i+l+.05)}noise(e,t,i=.1,s=0,r="lowpass",a=1,o=.005,l=null,c=null){if(!this.ctx)return;let u=this.ctx.currentTime+s,f=this.ctx.createBufferSource();f.buffer=this.noiseBuf,f.loop=!0;let d=this.ctx.createBiquadFilter();d.type=r,d.frequency.setValueAtTime(t,u),d.Q.value=a,c&&d.frequency.exponentialRampToValueAtTime(c,u+e);let _=this.ctx.createGain();this.env(_,u,o,i,e),f.connect(d).connect(_).connect(l||this.dry),f.start(u,Math.random()),f.stop(u+e+o+.1)}loops(){let e=this.ctx,t=(s,r,a)=>{let o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;let l=e.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=e.createGain();return c.gain.value=0,o.connect(l).connect(c).connect(this.dry),o.start(),{fl:l,g:c}},i=(s,r)=>{let a=e.createOscillator(),o=e.createGain();return a.type=s,a.frequency.value=r,o.gain.value=0,a.connect(o).connect(this.dry),a.start(),{o:a,g:o}};this.room=t("lowpass",180,.5),this.whirr=t("bandpass",900,3),this.motor=i("sawtooth",50),this.motorF=e.createBiquadFilter(),this.motorF.type="lowpass",this.motorF.frequency.value=180,this.motor.g.disconnect(),this.motor.g.connect(this.motorF).connect(this.dry),this.dread=i("sine",41),this.dread2=i("sine",43.6),this.hiss=t("highpass",5200,.7)}update(e){if(!this.ctx)return;let t=this.ctx.currentTime,i=.2;this.o=e;let s=e.mode!=="title"&&e.mode!=="end";this.room.g.gain.setTargetAtTime(s?.035+e.dark*.03:.02,t,.5);let r=e.film!=="none"?e.film.endsWith("Far")?.35:1:0,a=Math.max(r,e.projector||0);this.whirr.g.gain.setTargetAtTime(s?a*.035:0,t,i),this.motor.g.gain.setTargetAtTime(s?a*.025:0,t,i);let o=s?e.near:0;this.dread.g.gain.setTargetAtTime(o*.09+(e.behind?.08:0),t,.3),this.dread2.g.gain.setTargetAtTime(o*.07+(e.behind?.07:0),t,.3),this.hiss.g.gain.setTargetAtTime(s?Math.max(0,e.stress-.7)*.03:0,t,.5);let l="none";e.mode==="title"?l="box":e.mode==="end"?l="end":e.film==="calm"||e.film==="calmFar"?l="box":e.film==="scary"||e.film==="scaryFar"?l="organ":(e.film==="uneasy"||e.film==="uneasyFar")&&(l="detune"),this.setMusic(l);let c=e.film&&e.film.endsWith&&e.film.endsWith("Far");this.musicBus.gain.setTargetAtTime(this.music==="none"?0:c?.07:e.mode==="sit"?.24:.16,t,.8)}tick(){if(!this.ctx||!this.o)return;let e=this.ctx,t=e.currentTime,i=this.o,s=i.mode==="walk"||i.mode==="sit"||i.mode==="fade";if(s&&i.stress>.4&&t>this.beatNext){let r=(i.stress-.4)/.6,a=1.1-r*.62;this.beatNext=t+a,this.heart(.05+r*.13)}i.mode==="walk"&&i.moving>.2&&t>this.stepNext&&(this.stepNext=t+(i.running?.3:.48),this.noise(.09,500,i.running?.05:.025,0,"lowpass",1,.01)),s&&i.film!=="none"&&t>this.clickNext&&(this.clickNext=t+1/12,Math.random()<.6&&this.noise(.012,3200,i.film.endsWith("Far")?.006:.014,0,"bandpass",5,.001)),s&&i.near>.05&&t>this.gStepNext&&(this.gStepNext=t+(i.chase?.32:.62),this.heel(i.near)),s&&t>this.creakNext&&(this.creakNext=t+8+Math.random()*12,this.creak()),this.tickMusic()}heart(e){this.tone(52,"sine",.14,e,0,40),this.tone(48,"sine",.12,e*.7,.2,38)}heel(e){this.tone(1600,"square",.02,.012+e*.05,0,900),this.noise(.05,2600,.012+e*.04,0,"bandpass",6,.002)}creak(){this.tone(70+Math.random()*30,"sawtooth",.9,.025,0,55,null,.25),this.noise(.6,240,.025,.1,"bandpass",5,.2)}click(){this.tone(1100,"square",.03,.04),this.tone(500,"sine",.05,.04,.02)}tap(){this.tone(1320,"sine",.09,.05),this.tone(880,"triangle",.14,.035,.02)}tutTick(){this.tone(880,"sine",.12,.04),this.tone(1320,"sine",.2,.035,.07)}seat(){this.noise(.25,260,.07,0,"lowpass",1,.02),this.tone(110,"sine",.18,.05,.02,80),this.tone(340,"triangle",.08,.02,.12,300)}pick(){this.noise(.12,2600,.05,0,"bandpass",2),this.tone(1046,"sine",.3,.05,.04),this.tone(1568,"sine",.4,.035,.1)}nope(){this.tone(180,"square",.1,.04),this.tone(150,"square",.14,.04,.11)}munch(){for(let e=0;e<6;e++)this.noise(.06,1400+Math.random()*1600,.07,e*.12+Math.random()*.03,"bandpass",2);this.tone(660,"sine",.5,.03,.8),this.tone(880,"sine",.6,.03,.95)}stairs(){for(let e=0;e<7;e++)this.noise(.08,420,.05,e*.13,"lowpass",1,.005);this.tone(90,"sine",.6,.03,.2,70)}elevator(){this.tone(70,"sawtooth",1.4,.04,0,60,null,.3),this.noise(1.6,300,.05,0,"lowpass",1,.3),this.ding(1.4)}ding(e=0){this.tone(1318,"sine",1.4,.07,e),this.tone(1046,"sine",1.6,.06,e+.35)}clunk(){this.tone(80,"square",.12,.09,0,50),this.noise(.15,900,.1,0,"bandpass",2)}powerOn(){this.tone(50,"sawtooth",1.4,.07,0,120,null,.4),this.noise(.8,5e3,.05,.2,"highpass",.6,.05),this.ding(1.2)}unlock(){this.tone(900,"square",.04,.05),this.tone(600,"square",.06,.05,.08),this.noise(.2,1400,.06,.12,"bandpass",3),this.creak()}projector(){this.noise(2,300,.08,0,"lowpass",1,.6,null,1200),this.tone(40,"sawtooth",1.8,.06,0,70,null,.6);for(let e=0;e<12;e++)this.noise(.015,3e3,.03,.8+e/12,"bandpass",4,.001)}curtain(){this.noise(3,700,.09,0,"lowpass",.8,.6,null,300),this.tone(196,"sine",2.4,.03,.4),this.tone(247,"sine",2.4,.025,.8)}beep(){this.tone(1760,"square",.06,.03)}buzz(){this.tone(110,"square",.45,.06),this.tone(116,"square",.45,.05)}exitOpen(){this.tone(523,"sine",.3,.06),this.tone(659,"sine",.3,.06,.12),this.tone(784,"sine",.8,.06,.24),this.noise(2.2,600,.12,.3,"lowpass",.6,.4,null,2600)}appear(){this.tone(1046,"triangle",.05,.05),this.tone(1046,"triangle",.05,.05,.14),this.noise(.05,3e3,.05,.28,"bandpass",6)}spotted(){this.tone(55,"sawtooth",1.3,.14,0,40,null,.02),this.noise(.9,1800,.1,0,"bandpass",1.5,.005,null,500),this.tone(2200,"sine",.9,.035,0,1400)}grab(){this.noise(.6,600,.35,0,"lowpass",.7,.003,null,120),this.tone(70,"sine",.8,.22,0,35);for(let e=0;e<3;e++)this.tone(1600,"square",.03,.05,.1+e*.07)}rise(){this.noise(.6,240,.07,0,"lowpass",1,.05),this.tone(300,"triangle",.2,.025,.1,280)}sitBehind(){this.rise(),this.tone(36,"sine",3,.1,.3,34,null,1.2)}whisper(){this.noise(1.4,3600,.06,0,"bandpass",6,.2,null,2400),this.noise(1.2,2600,.04,.3,"bandpass",8,.3,null,3400)}wake(){this.noise(1.6,400,.05,0,"lowpass",1,.6),this.tone(392,"sine",1.2,.03,.4)}fin(){this.tone(98,"sawtooth",2.6,.08,0,80,null,.05),this.tone(116.5,"sawtooth",2.6,.06,.05,98,null,.05),this.noise(2.8,260,.15,0,"lowpass",1,.02,null,80);for(let e=0;e<8;e++)this.noise(.012,3e3,.025,e/10,"bandpass",5,.001)}setMusic(e){e!==this.music&&(this.music=e,this.mi=0,this.ctx&&(this.mNext=this.ctx.currentTime+.4))}box(e,t,i){let s=this.ctx,r=s.createOscillator(),a=s.createOscillator(),o=s.createGain(),l=s.createGain();r.type="sine",a.type="sine",r.frequency.value=e,a.frequency.value=e*4.02,o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(i,t+.004),o.gain.exponentialRampToValueAtTime(1e-4,t+1.6),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(i*.3,t+.003),l.gain.exponentialRampToValueAtTime(1e-4,t+.25),r.connect(o).connect(this.musicBus),a.connect(l).connect(this.musicBus),r.start(t),a.start(t),r.stop(t+1.7),a.stop(t+.3)}organ(e,t,i,s){let r=this.ctx,a=r.createGain(),o=r.createBiquadFilter();o.type="lowpass",o.frequency.value=1400,a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(s,t+.25),a.gain.setValueAtTime(s,t+i-.4),a.gain.exponentialRampToValueAtTime(1e-4,t+i),o.connect(a).connect(this.musicBus);for(let l of e)for(let[c,u,f]of[[1,"sawtooth",.5],[2,"square",.15],[.5,"sine",.6]]){let d=r.createOscillator(),_=r.createGain();d.type=u,d.frequency.value=l*c,d.detune.value=(Math.random()-.5)*8,_.gain.value=f/e.length,d.connect(_).connect(o),d.start(t),d.stop(t+i+.05)}}tickMusic(){if(!this.ctx||this.music==="none")return;let e=this.ctx,t=i=>440*Math.pow(2,(i-69)/12);if(this.music==="box"||this.music==="end"||this.music==="detune"){let i=[[77,1],[76,1],[77,1],[72,3],[69,1],[72,1],[77,1],[81,3],[79,1],[77,1],[76,1],[74,2],[70,1],[72,3],[77,1],[76,1],[77,1],[79,2],[77,1],[76,1],[72,1],[74,1],[76,2],[72,1],[74,1],[76,1],[77,3],[0,3]],s={0:53,6:57,12:58,15:53,21:55,24:48},a=.34*(this.music==="detune"?1.35:this.music==="end"?1.12:1);for(;this.mNext<e.currentTime+.2;){let[o,l]=i[this.mi%i.length],c=this.music==="detune"?Math.pow(2,Math.sin(this.mi*1.7)*38/1200):1;o&&this.box(t(o)*c,this.mNext,.07);let u=s[this.mi%i.length];u&&this.box(t(u-12)*c,this.mNext,.05),this.mNext+=l*a,this.mi++}return}if(this.music==="organ"){let i=[[50,53,57],[48,51,55],[46,50,53],[45,49,52],[50,53,57],[43,46,50],[45,48,52],[45,49,52]];for(;this.mNext<e.currentTime+.2;){let s=i[this.mi%i.length].map(t);this.organ(s,this.mNext,3.4,.07),this.mi%2===1&&this.box(t(i[this.mi%i.length][2]+24),this.mNext+1.6,.025),this.mNext+=3.2,this.mi++}}}};var il={};function kg(n){if(il[n])return il[n];let e;n==="box"?e=new Cn(1,1,1):n==="ico"?e=new Bs(1,0):n==="ico1"?e=new Bs(1,1):n==="cyl"?e=new ss(1,1,1,10,1):n==="cyl6"?e=new ss(1,1,1,6,1):n==="cone"?e=new Os(1,1,10,1):n==="cone4"?e=new Os(1,1,4,1):n==="dome"?e=new Fs(1,12,6,0,Math.PI*2,0,Math.PI/2):n==="sphere"?e=new Fs(1,8,6):n==="tri"&&(e=new jt,e.setAttribute("position",new _t([-.5,0,0,.5,0,0,0,1,0],3)));let t=e.index?e.toNonIndexed():e;return il[n]=t.attributes.position.array,il[n]}var Qs=new Et,Du=new On,wc=new Rn,Qr=new F,Nu=new F,Xi=new Be,tn=class{constructor(){this.p=[],this.c=[]}addPrim(e,t,i,s=0){let r=kg(e),a=this.p,o=this.c;Xi.set(i);for(let l=0;l<r.length;l+=9){let c=Xi.r,u=Xi.g,f=Xi.b;if(s){let d=1+(Math.random()-.5)*s;c*=d,u*=d,f*=d}for(let d=0;d<9;d+=3)Qr.set(r[l+d],r[l+d+1],r[l+d+2]).applyMatrix4(t),a.push(Qr.x,Qr.y,Qr.z),o.push(c,u,f)}return this}shape(e,t,i,s,r,a,o,l,c=0,u=0){return typeof c=="number"?wc.set(0,c,0):wc.set(c[0],c[1],c[2],c[3]||"XYZ"),Du.setFromEuler(wc),Qs.compose(Qr.set(t,i,s),Du,Nu.set(r,a,o)),this.addPrim(e,Qs.clone(),l,u)}box(e,t,i,s,r,a,o,l=0,c=0){return this.shape("box",e,t,i,s,r,a,o,l,c)}orientedBox(e,t,i,s,r,a,o,l,c=0){return Qs.makeBasis(t,i,s),Qs.scale(Nu.set(r,a,o)),Qs.setPosition(e),this.addPrim("box",Qs.clone(),l,c)}beam(e,t,i,s,r=new F(0,1,0),a=null){let o=new F().subVectors(t,e),l=o.length();if(l<1e-4)return this;let c=o.clone().normalize(),u=new F().crossVectors(r,c);u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();let f=new F().crossVectors(c,u).normalize();return this.orientedBox(e.clone().add(t).multiplyScalar(.5),u,f,c,i,a!=null?a:i,l,s)}tri(e,t,i,s){Xi.set(s),this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,i.x,i.y,i.z);for(let r=0;r<3;r++)this.c.push(Xi.r,Xi.g,Xi.b);return this}quad(e,t,i,s,r){return this.tri(e,t,i,r),this.tri(e,i,s,r),this}geometry(){let e=new jt;return e.setAttribute("position",new _t(this.p,3)),e.setAttribute("color",new _t(this.c,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}mesh(e){let t=new ft(this.geometry(),e);return t.castShadow=!1,t.receiveShadow=!0,t}get empty(){return this.p.length===0}},jr=(n={})=>new Xn({vertexColors:!0,flatShading:!0,roughness:.92,metalness:0,...n});function js(n){let e=n>>>0||1;return()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769|0,e^=e>>>13,(e>>>0)%1e6/1e6)}function qi(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let a=new Wn(s);return i&&(a.wrapS=a.wrapT=Ps),a.colorSpace=Ut,a.magFilter=Wt,a.minFilter=qn,a}function Uu(n,e={}){return new Lt({color:n,toneMapped:!1,...e})}var Mt=(n,e,t)=>n+(e-n)*t,hs=n=>Math.max(0,Math.min(1,n)),Ou=(n,e,t)=>{let i=hs((t-n)/(e-n));return i*i*(3-2*i)};var zg="https://upload.wikimedia.org/wikipedia/commons/",Bu=n=>encodeURIComponent(n).replace(/%2C/g,","),fs={moon:{file:"Le_Voyage_dans_la_lune_(black_and_white,_1902).webm",h:"6/6c",start:150,len:150,mood:"calm",year:1902},hotel:{file:"L'Hotel_\xE9lectrique_(1908).webm",h:"b/b6",start:40,len:170,mood:"calm",year:1908},manoir:{file:"Le_Manoir_du_Diable_(1896)_by_Georges_M\xE9li\xE8s.webm",h:"a/a2",start:0,len:200,mood:"scary",year:1896},nosferatu:{file:"Nosferatu_(1922).webm",h:"7/78",start:4800,len:180,mood:"scary",year:1922},leader:{mood:"calm"},static:{mood:"uneasy"}},Fu=n=>fs[n].file?"https://commons.wikimedia.org/wiki/File:"+Bu(fs[n].file):null;function Gg(n,e){let t=Bu(n.file),i=zg+"transcoded/"+n.h+"/"+t+"/"+t,s=[i+".360p.vp9.webm",i+".360p.webm"],r=[i+".360p.mp4"];return e?s.concat(r):r.concat(s)}function ku(){if(typeof document=="undefined"||typeof window=="undefined"||typeof location!="undefined"&&/[?&]films=off/.test(location.search)||!zu)return!1;let n=document.createElement("video");return!!(n&&n.canPlayType)}var us=null,zu=!0;function Ec(n){zu=!!n,us=null}var sl=class{constructor(e){this.key=e,this.spec=fs[e],this.cv=document.createElement("canvas"),this.cv.width=256,this.cv.height=192,this.g=this.cv.getContext("2d"),this.canvasTex=new Wn(this.cv),this.canvasTex.colorSpace=Ut,this.tex=this.canvasTex,this.video=null,this.live=!1,this.vtex=null,us===null&&(us=ku()),this.failed=!this.spec.file||!us,this.col=new Be(.5,.5,.5),this.lum=.5,this.t=0,this.drawT=0,this.sampleT=0,this.offT=0,this.on=!1,this.onTex=null,this.sample=document.createElement("canvas"),this.sample.width=4,this.sample.height=3,this.sg=this.sample.getContext("2d",{willReadFrequently:!0}),this.draw(0)}setTex(e){this.tex!==e&&(this.tex=e,this.onTex&&this.onTex(e))}update(e,t){if(this.on=e,!e){this.offT+=t,this.video&&!this.video.paused&&this.offT>4&&this.video.pause(),this.video&&this.offT>40&&this.unload();return}this.offT=0,this.t+=t,this.failed||(this.video?this.video.paused&&this.live&&this.video.play().catch(()=>{}):this.start(),!this.live&&this.waitT!==void 0&&(this.waitT+=t,this.waitT>25&&this.next())),this.live||(this.drawT+=t,this.drawT>1/15&&(this.drawT=0,this.draw(this.t),this.canvasTex.needsUpdate=!0)),this.sampleT+=t,this.sampleT>.2&&(this.sampleT=0,this.measure())}start(){let e=this.video=document.createElement("video");e.crossOrigin="anonymous",e.muted=!0,e.defaultMuted=!0,e.playsInline=!0,e.setAttribute("playsinline",""),e.setAttribute("muted",""),e.preload="auto";let t=!!e.canPlayType('video/webm; codecs="vp9"');this.srcs=Gg(this.spec,t),this.si=-1,e.addEventListener("error",()=>this.next()),e.addEventListener("loadedmetadata",()=>{let i=e.duration||0,s=this.spec,r=s.start;i&&r+20>i&&(r=Math.max(0,i*.3)),this.seg0=r,this.segLen=i?Math.min(s.len,i-r-.5):s.len;try{e.currentTime=r}catch{}}),e.addEventListener("playing",()=>this.goLive()),e.addEventListener("timeupdate",()=>{this.seg0!==void 0&&(e.currentTime>this.seg0+this.segLen||e.ended)&&(e.currentTime=this.seg0)}),e.addEventListener("ended",()=>{this.seg0!==void 0&&(e.currentTime=this.seg0,e.play().catch(()=>{}))}),this.next()}next(){if(!(!this.video||this.failed)){if(this.si++,this.si>=this.srcs.length){this.fail();return}this.waitT=0,this.live=!1,this.video.src=this.srcs[this.si],this.video.load(),this.video.play().catch(()=>{})}}goLive(){if(!(this.live||this.failed)){try{this.sg.drawImage(this.video,0,0,4,3),this.sg.getImageData(0,0,1,1)}catch{this.fail();return}this.vtex||(this.vtex=new Sr(this.video),this.vtex.colorSpace=Ut),this.live=!0,this.waitT=void 0,this.setTex(this.vtex)}}fail(){if(this.failed=!0,this.live=!1,this.video)try{this.video.pause(),this.video.removeAttribute("src"),this.video.load()}catch{}this.video=null,this.setTex(this.canvasTex)}unload(){try{this.video.pause(),this.video.removeAttribute("src"),this.video.load()}catch{}this.video=null,this.live=!1,this.waitT=void 0,this.setTex(this.canvasTex)}measure(){let e=this.live?this.video:this.cv;try{this.sg.drawImage(e,0,0,4,3);let t=this.sg.getImageData(0,0,4,3).data,i=0,s=0,r=0;for(let o=0;o<t.length;o+=4)i+=t[o],s+=t[o+1],r+=t[o+2];let a=t.length/4*255;this.col.setRGB(i/a,s/a,r/a),this.lum=(i+s+r)/(3*a)}catch{this.col.setRGB(.5,.5,.5),this.lum=.5}}draw(e){let t=this.g,i=256,s=192,r=.9+.1*Math.sin(e*37)*Math.sin(e*23);t.save(),t.fillStyle="#111",t.fillRect(0,0,i,s);let a=this.key;if(a==="leader")Vg(t,e,i,s);else if(a==="static")Hg(t,e,i,s);else{let l=e%30;l<5?Xg(t,a,i,s):qg[a](t,l-5,i,s)}let o=t.createRadialGradient(i/2,s/2,s*.3,i/2,s/2,s*.85);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,0.75)"),t.fillStyle=o,t.fillRect(0,0,i,s),t.fillStyle=`rgba(0,0,0,${(1-r).toFixed(3)})`,t.fillRect(0,0,i,s);for(let l=0;l<60;l++){let c=li(e*60+l)*i,u=li(e*91+l*7)*s;t.fillStyle=li(l+e)>.5?"rgba(255,255,255,0.25)":"rgba(0,0,0,0.35)",t.fillRect(c,u,1,1)}li(Math.floor(e*6))>.6&&(t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(li(Math.floor(e*6)+3)*i,0,1,s)),a!=="leader"&&a!=="static"&&(t.globalCompositeOperation="multiply",t.fillStyle="#efe4cc",t.fillRect(0,0,i,s),t.globalCompositeOperation="source-over"),t.restore()}};function li(n){let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Vg(n,e,t,i){let s=8-Math.floor(e%6),r=e%1;n.fillStyle="#9a9a92",n.fillRect(0,0,t,i),n.fillStyle="#6a6a64",n.beginPath(),n.moveTo(t/2,i/2),n.arc(t/2,i/2,160,-Math.PI/2,-Math.PI/2+r*Math.PI*2),n.closePath(),n.fill(),n.strokeStyle="#eee",n.lineWidth=3,n.beginPath(),n.arc(t/2,i/2,70,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(t/2,i/2,58,0,Math.PI*2),n.stroke(),n.lineWidth=2,n.beginPath(),n.moveTo(0,i/2),n.lineTo(t,i/2),n.moveTo(t/2,0),n.lineTo(t/2,i),n.stroke(),n.fillStyle="#111",n.font="bold 84px serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.max(3,s)),t/2,i/2+4)}function Hg(n,e,t,i){let s=n.createImageData(t/2,i/2),r=s.data,a=Math.floor(e*30)*7919;for(let l=0;l<r.length;l+=4){a=a*16807%2147483647;let c=a%255*.55;r[l]=r[l+1]=r[l+2]=c,r[l+3]=255}n.putImageData(s,0,0),n.drawImage(n.canvas,0,0,t/2,i/2,0,0,t,i);let o=e*40%(i+40)-20;n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(0,o,t,18),Math.sin(e*.7)>.93&&(n.fillStyle="rgba(0,0,0,0.6)",n.beginPath(),n.ellipse(t/2,i*.48,22,28,0,0,Math.PI*2),n.fill(),n.fillRect(t/2-36,i*.62,72,i*.4))}var Wg={moon:["LE VOYAGE","DANS LA LUNE","1902"],hotel:["L'H\xD4TEL","\xC9LECTRIQUE","1908"],manoir:["LE MANOIR","DU DIABLE","1896"],nosferatu:["NOSFERATU","eine Symphonie des Grauens","1922"]};function Xg(n,e,t,i){n.fillStyle="#0c0c0c",n.fillRect(0,0,t,i),n.strokeStyle="#ddd",n.lineWidth=2,n.strokeRect(14,12,t-28,i-24),n.strokeRect(19,17,t-38,i-34);let[s,r,a]=Wg[e];n.fillStyle="#eee",n.textAlign="center",n.textBaseline="middle",n.font="bold 26px serif",n.fillText(s,t/2,i*.36),n.font=(e==="nosferatu"?"italic 15px":"bold 24px")+" serif",n.fillText(r,t/2,i*.53),n.font="14px serif",n.fillText("\u2014 "+a+" \u2014",t/2,i*.74)}var qg={moon(n,e,t,i){let s=n.createLinearGradient(0,0,0,i);s.addColorStop(0,"#2a2a2a"),s.addColorStop(1,"#555"),n.fillStyle=s,n.fillRect(0,0,t,i);for(let d=0;d<30;d++){let _=.5+.5*Math.sin(e*3+d);n.fillStyle=`rgba(255,255,255,${_})`,n.fillRect(li(d)*t,li(d+9)*i*.7,2,2)}let r=t*.5,a=i*.45,o=52+Math.min(20,e*2);n.fillStyle="#ddd",n.beginPath(),n.arc(r,a,o,0,Math.PI*2),n.fill(),n.fillStyle="#bbb";for(let d=0;d<6;d++)n.beginPath(),n.arc(r+(li(d+40)-.5)*o*1.4,a+(li(d+50)-.5)*o*1.4,4+li(d)*6,0,Math.PI*2),n.fill();n.fillStyle="#333";let l=e%4<.15?.2:1;n.beginPath(),n.ellipse(r-o*.32,a-o*.15,6,6*l,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(r+o*.32,a-o*.15,6,6*l,0,0,Math.PI*2),n.fill(),n.lineWidth=3,n.strokeStyle="#333",n.beginPath(),n.arc(r,a+o*.15,o*.35,.2,Math.PI-.2),n.stroke();let c=Math.min(1,e/12),u=-30+(r+o*.32- -30)*c,f=i*.9+(a-o*.15-i*.9)*c;n.save(),n.translate(u,f),n.rotate(-.6),n.fillStyle="#eee",n.beginPath(),n.moveTo(14,0),n.lineTo(-14,-6),n.lineTo(-14,6),n.closePath(),n.fill(),n.restore(),c>=1&&(n.fillStyle="#ccc",n.font="bold 13px serif",n.textAlign="center",n.fillText("!",r+o*.32,a-o*.42))},hotel(n,e,t,i){n.fillStyle="#777",n.fillRect(0,0,t,i),n.fillStyle="#5a5a5a",n.fillRect(0,i*.72,t,i*.28),n.fillStyle="#444",n.fillRect(t*.7,i*.2,46,i*.52),n.fillStyle="#999",n.fillRect(t*.12,i*.18,60,40),n.strokeStyle="#555",n.lineWidth=2,n.strokeRect(t*.12,i*.18,60,40);for(let r=0;r<3;r++){let a=(e*30+r*70)%(t+60)-40,o=i*.72-22-Math.abs(Math.sin(e*6+r))*6;n.fillStyle=["#333","#222","#3a3a3a"][r],n.fillRect(a,o,30,22),n.fillRect(a+11,o-5,8,5)}let s=t*.4+Math.sin(e*2)*30;n.fillStyle="#222",n.fillRect(s,i*.35,20,6);for(let r=0;r<6;r++)n.fillRect(s+2+r*3,i*.35+6,1,6);Math.sin(e*5)>.7&&(n.strokeStyle="#fff",n.lineWidth=2,n.beginPath(),n.moveTo(t*.5,0),n.lineTo(t*.46,i*.12),n.lineTo(t*.52,i*.12),n.lineTo(t*.47,i*.26),n.stroke())},manoir(n,e,t,i){n.fillStyle="#6a6a6a",n.fillRect(0,0,t,i),n.fillStyle="#2a2a2a",n.fillRect(t*.1,i*.3,40,i*.7),n.fillRect(t*.72,i*.25,46,i*.75),n.beginPath(),n.moveTo(t*.1-6,i*.3),n.lineTo(t*.1+20,i*.12),n.lineTo(t*.1+46,i*.3),n.fill(),n.beginPath(),n.moveTo(t*.72-6,i*.25),n.lineTo(t*.72+23,i*.05),n.lineTo(t*.72+52,i*.25),n.fill(),n.fillStyle="#1a1a1a",n.beginPath(),n.ellipse(t*.48,i*.86,34,18,0,0,Math.PI*2),n.fill();let s=Math.min(1,e%12/5);for(let l=0;l<5;l++)n.fillStyle=`rgba(230,230,230,${.25-l*.04})`,n.beginPath(),n.arc(t*.48+Math.sin(e*2+l)*8,i*.78-l*16*s,14+l*4,0,Math.PI*2),n.fill();s>=1&&(n.fillStyle="#111",n.beginPath(),n.ellipse(t*.48,i*.4,14,17,0,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(t*.48-12,i*.3),n.lineTo(t*.48-7,i*.2),n.lineTo(t*.48-3,i*.3),n.fill(),n.beginPath(),n.moveTo(t*.48+12,i*.3),n.lineTo(t*.48+7,i*.2),n.lineTo(t*.48+3,i*.3),n.fill(),n.fillRect(t*.48-26,i*.5,52,40));let r=e*50%(t+40)-20,a=i*.2+Math.sin(e*3)*10,o=Math.sin(e*18)*8;n.fillStyle="#111",n.beginPath(),n.moveTo(r-14,a-o),n.lineTo(r,a),n.lineTo(r+14,a-o),n.lineTo(r,a+4),n.fill()},nosferatu(n,e,t,i){n.fillStyle="#8a8a84",n.fillRect(0,0,t,i),n.fillStyle="#5c5c58";for(let o=0;o<9;o++)n.fillRect(t*.05+o*26,i*.95-o*18,t,18);n.strokeStyle="#3c3c38",n.lineWidth=3,n.beginPath(),n.moveTo(t*.05,i*.72),n.lineTo(t*.95,i*.05),n.stroke();let s=e%14/14,r=t*.1+s*t*.6,a=i*.85-s*i*.55;n.fillStyle="rgba(20,20,20,0.85)",n.beginPath(),n.ellipse(r,a-52,11,15,.2,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(r-6,a-64),n.lineTo(r-2,a-78),n.lineTo(r+2,a-64),n.fill(),n.fillRect(r-9,a-40,18,52),n.save(),n.translate(r+8,a-34),n.rotate(-.5),n.fillRect(0,-2,40,5);for(let o=0;o<4;o++)n.fillRect(38,-4+o*3,18,1.6);n.restore()}};function Gu(){return us===null&&(us=ku()),us}var er=6,Qn=3.6,Jn=4.3,Ot=(n,e,t)=>new F(n,e,t),ue={wall:3808294,wallLo:2363930,trim:11569738,ceil:1709080,slab:2761254,metal:4868688,thWall:3935510,thPanel:4986144,thFloor:2233882,step:3022370,seat:10098728,seatBack:7344160,arm:2365466,curtain:7998488,curtainDk:5244946,frame:789004,conc:5789788,concDk:3815998,wood:5912610,gold:14200928,stairs:4868168,green:3211136,red:16724032,warm:16767136,sil:460039},Kn=null;function Hu(){return Kn||(Kn={},Kn.carpet=qi(128,128,(n,e,t)=>{n.fillStyle="#5a1222",n.fillRect(0,0,e,t),n.strokeStyle="#7a2a30",n.lineWidth=3;for(let i=-1;i<3;i++)n.beginPath(),n.moveTo(i*64,0),n.lineTo(i*64+64,64),n.lineTo(i*64,128),n.stroke();n.fillStyle="#c8a050";for(let[i,s]of[[32,32],[96,96],[96,32],[32,96]])n.beginPath(),n.arc(i,s,5,0,Math.PI*2),n.fill();n.fillStyle="#3a0a14";for(let[i,s]of[[64,64],[0,0],[0,128],[128,0],[128,128]])n.beginPath(),n.arc(i,s,9,0,Math.PI*2),n.fill()}),Kn.city=qi(512,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#05060c"),i.addColorStop(.55,"#141026"),i.addColorStop(1,"#2a1a20"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=js(11);for(let r=0;r<70;r++){let a=s()*e,o=8+s()*26,l=20+Math.pow(s(),2)*150;n.fillStyle=`rgb(${10+s()*10},${10+s()*8},${18+s()*14})`,n.fillRect(a,t-l,o,l);for(let c=t-l+4;c<t-2;c+=5)for(let u=a+2;u<a+o-2;u+=4)s()>.62&&(n.fillStyle=s()>.85?"#ffd890":s()>.5?"#ffe8c0":"#90b8ff",n.globalAlpha=.5+s()*.5,n.fillRect(u,c,2,2),n.globalAlpha=1)}for(let r=0;r<6;r++)n.fillStyle="#ff3040",n.fillRect(s()*e,t-40-s()*120,2,2)},!1),Kn.poster={},Kn)}function Yg(n){if(Kn.poster[n])return Kn.poster[n];let e=qi(128,192,(t,i,s)=>{let r={moon:"#1c2a48",hotel:"#3a2a14",manoir:"#2a0c12",nosferatu:"#141414",leader:"#2a2a2a",static:"#1a1a22",soon:"#3a1424"}[n]||"#222";if(t.fillStyle=r,t.fillRect(0,0,i,s),t.strokeStyle="#d8b060",t.lineWidth=3,t.strokeRect(5,5,i-10,s-10),t.fillStyle="#efe2c4",t.textAlign="center",n==="moon"&&(t.beginPath(),t.arc(64,78,34,0,Math.PI*2),t.fill(),t.fillStyle=r,t.beginPath(),t.arc(78,70,30,0,Math.PI*2),t.fill(),t.fillStyle="#efe2c4",t.beginPath(),t.moveTo(96,40),t.lineTo(80,56),t.lineTo(88,60),t.fill()),n==="hotel"&&(t.fillRect(30,60,30,22),t.fillRect(66,70,34,26),t.fillStyle="#ffd060",t.beginPath(),t.moveTo(70,20),t.lineTo(58,52),t.lineTo(68,52),t.lineTo(56,90),t.lineTo(80,44),t.lineTo(70,44),t.fill()),n==="manoir"&&(t.fillStyle="#c04040",t.beginPath(),t.moveTo(40,110),t.lineTo(52,40),t.lineTo(64,60),t.lineTo(76,40),t.lineTo(88,110),t.fill(),t.fillStyle="#efe2c4",t.beginPath(),t.moveTo(30,30),t.lineTo(64,46),t.lineTo(98,30),t.lineTo(64,38),t.fill()),n==="nosferatu"){t.fillStyle="#d8d0c0",t.beginPath(),t.ellipse(64,70,20,28,0,0,Math.PI*2),t.fill(),t.fillStyle="#141414",t.fillRect(54,64,6,4),t.fillRect(68,64,6,4),t.fillStyle="#d8d0c0";for(let l=0;l<4;l++)t.fillRect(80+l*6,100,3,30)}(n==="soon"||n==="leader"||n==="static")&&(t.font="bold 40px serif",t.fillText(n==="soon"?"?":"8",64,96)),t.fillStyle="#efe2c4";let a={moon:["LE VOYAGE","DANS LA LUNE"],hotel:["L'H\xD4TEL","\xC9LECTRIQUE"],manoir:["LE MANOIR","DU DIABLE"],nosferatu:["NOSFERATU",""],leader:["NOW","SHOWING"],static:["LATE","SHOW"],soon:["COMING","SOON"]}[n]||["",""];t.font="bold 15px serif",t.fillText(a[0],64,150),t.font="bold 13px serif",t.fillText(a[1],64,168);let o={moon:"1902",hotel:"1908",manoir:"1896",nosferatu:"1922"}[n];o&&(t.font="10px serif",t.fillText(o,64,182))},!1);return Kn.poster[n]=e,e}function bn(n,e={}){let t=e.w||256,i=e.h||128;return qi(t,i,s=>{s.fillStyle=e.bg||"#101010",s.fillRect(0,0,t,i),e.border&&(s.strokeStyle=e.border,s.lineWidth=6,s.strokeRect(6,6,t-12,i-12)),s.fillStyle=e.fg||"#f0e0c0",s.textAlign="center",s.textBaseline="middle";let r=n.length;n.forEach((a,o)=>{s.font=(o===0?e.big||64:e.small||26)+"px "+(e.font||"sans-serif"),s.fillText(a,t/2,i*(r===1?.52:.38+o*.36))}),e.draw&&e.draw(s,t,i)},!1)}function Zg(){return qi(128,64,(n,e,t)=>{n.fillStyle="#18c060",n.fillRect(0,0,e,t),n.fillStyle="#f4fff4",n.fillRect(6,6,40,52),n.fillStyle="#18c060",n.beginPath(),n.arc(30,16,5,0,Math.PI*2),n.fill(),n.lineWidth=5,n.strokeStyle="#18c060",n.lineCap="round",n.beginPath(),n.moveTo(28,22),n.lineTo(22,36),n.lineTo(30,44),n.lineTo(26,54),n.moveTo(22,36),n.lineTo(14,46),n.moveTo(27,26),n.lineTo(36,32),n.moveTo(26,26),n.lineTo(16,30),n.stroke(),n.fillStyle="#f4fff4",n.beginPath(),n.moveTo(56,32),n.lineTo(74,18),n.lineTo(74,26),n.lineTo(118,26),n.lineTo(118,38),n.lineTo(74,38),n.lineTo(74,46),n.fill()},!1)}var Ac=class{constructor(e){this.f=e,this.y0=(e-1)*er,this.group=new Ht,this.group.name="floor"+e,this.g=new tn,this.gl=new tn,this.cg=new tn,this.ceil=new tn,this.walls=[],this.low=[],this.regions=[],this.seats=[],this.theaters=[],this.items=[],this.uses=[],this.lights=[],this.nodes=[],this.lit=[],this.baseLit=1,this.doors={},this.extra=new Ht,this.group.add(this.extra),this.carpets=[],this.cutMeshes=[]}Y(e){return this.y0+e}box(e,t,i,s,r,a,o,l=0,c=0){this.g.box(e,this.y0+t,i,s,r,a,o,l,c)}glow(e,t,i,s,r,a,o,l=0){this.gl.box(e,this.y0+t,i,s,r,a,o,l)}solid(e,t,i,s,r=!1){(r?this.low:this.walls).push({x0:Math.min(e,i),z0:Math.min(t,s),x1:Math.max(e,i),z1:Math.max(t,s)})}region(e,t,i,s,r){this.regions.push({x0:e,z0:t,x1:i,z1:s,fn:r})}heightAt(e,t){for(let i of this.regions)if(e>=i.x0&&e<=i.x1&&t>=i.z0&&t<=i.z1)return i.fn(e,t);return 0}light(e,t,i,s,r,a){this.lights.push({p:Ot(e,this.y0+t,i),col:new Be(s),i:r,d:a})}node(e,t){this.nodes.push([e,t])}wallX(e,t,i,s={}){this._wall("x",e,t,i,s)}wallZ(e,t,i,s={}){this._wall("z",e,t,i,s)}_wall(e,t,i,s,r){var m,g,S,h,b;let a=(m=r.h)!=null?m:Qn,o=(g=r.t)!=null?g:.24,l=(S=r.y)!=null?S:0,c=(h=r.col)!=null?h:ue.wall,u=(b=r.doorH)!=null?b:2.5,f=r.cut?this.cg:this.g,d=(R,w,x,E,p=c,I=o)=>{if(w-R<.01||E-x<.01)return;let U=(R+w)/2,B=w-R;e==="x"?f.box(U,this.y0+(x+E)/2,t,B,E-x,I,p):f.box(t,this.y0+(x+E)/2,U,I,E-x,B,p)},_=(R,w)=>{w-R<.01||(r.wains?(d(R,w,l,l+1,r.wains,o+.05),d(R,w,l+1,l+1.06,ue.trim,o+.08),d(R,w,l+1.06,l+a,c)):d(R,w,l,l+a,c),r.solid!==!1&&(e==="x"?this.solid(R,t-o/2,w,t+o/2):this.solid(t-o/2,R,t+o/2,w)))},v=(r.gaps||[]).slice().sort((R,w)=>R[0]-w[0]),A=i;for(let[R,w]of v)_(A,R),d(R,w,l+u,l+a),A=w;_(A,s)}carpet(e,t,i,s,r=0,a="carpet",o=16777215){let l=i-e,c=s-t,u=new qt(l,c).rotateX(-Math.PI/2),f=u.attributes.uv;for(let d=0;d<f.count;d++)f.setXY(d,f.getX(d)*l/2,f.getY(d)*c/2);u.translate((e+i)/2,this.y0+r+.005,(t+s)/2),this.carpets.push({g:u,tex:a,tint:o})}quadTex(e,t,i,s,r,a,o,l={}){var f,d,_;let c=l.basic?new Lt({map:e,toneMapped:!1,color:(f=l.color)!=null?f:16777215}):new Xn({map:e,roughness:.8,emissive:(d=l.emissive)!=null?d:0,emissiveMap:l.emissive?e:null,emissiveIntensity:(_=l.ei)!=null?_:1}),u=new ft(new qt(r,a),c);return u.position.set(t,this.y0+i,s),u.rotation.y=o,this.extra.add(u),l.cut&&this.cutMeshes.push(u),u}finish(e){let t=(i,s,r)=>{if(i.empty)return null;let a=i.mesh(s);return a.name=r,this.group.add(a),a};this.main=t(this.g,e.flat,"main"),this.glowMesh=t(this.gl,e.glow,"glow"),this.cutMesh=t(this.cg,e.flat,"cut"),this.ceilMesh=t(this.ceil,e.flat,"ceil");for(let i of this.carpets){let s=new ft(i.g,e.carpet);s.name="carpet",this.group.add(s)}}};function $g(n,e,t,i,s=!1){let r=s?-1:1;n.box(e,t+.22,i,.12,.44,.12,ue.arm),n.box(e,t+.45,i+.02*r,.54,.12,.5,ue.seat,0,.1),n.box(e,t+.82,i-.24*r,.54,.66,.12,ue.seatBack,[.12*r,0,0],.1),n.box(e,t+1.12,i-.27*r,.5,.1,.12,ue.seat)}function Wu(n,e,t,i){let s=n.g,r=n.y0;s.box(e,r+.42,t,1.8,.14,.55,6953508,i,.05),s.box(e,r+.2,t,1.6,.3,.4,ue.wood,i);let a=Math.sin(i)*.24,o=Math.cos(i)*.24;s.box(e+a,r+.72,t+o,1.8,.5,.12,6953508,i)}function Jg(n,e,t){n.box(e,.3,t,.5,.6,.5,3811874);for(let i=0;i<6;i++){let s=i*1.05;n.g.shape("cone4",e+Math.cos(s)*.12,n.y0+1,t+Math.sin(s)*.12,.25,.9,.25,2775600,[Math.cos(s)*.35,0,Math.sin(s)*.35],.2)}}function Yi(n,e,t={}){let i=n.y0;n.box(0,-.15,-8,32,.3,8,ue.slab),n.carpet(-16,-12,16,-4),n.ceil.box(0,i+Qn+.1,-8,32,.2,8,ue.ceil);let s=[-12,-6,0,6];for(let a of s)n.gl.box(a,i+Qn-.02,-8,1.6,.04,.5,t.dark?2105368:16771264),n.box(a,Qn-.05,-8,1.8,.06,.7,ue.trim);if(t.noWindows)n.wallX(-12,-16,16,{cut:!0,wains:ue.wallLo});else{n.wallX(-12,-16,16,{h:.9,cut:!0,col:ue.wallLo}),n.cg.box(0,i+(2.9+Qn)/2,-12,32,Qn-2.9,.24,ue.wall);for(let o=-16;o<=16;o+=4)n.cg.box(o,i+1.9,-12,.14,2,.26,ue.trim);let a=new ft(new qt(32,2),e.glass);a.position.set(0,i+1.9,-12.02),n.extra.add(a),n.cutMeshes.push(a)}n.wallZ(-16,-12,-4,{wains:ue.wallLo}),n.wallZ(16,-12,-4,{wains:ue.wallLo});let r=(t.doors||[]).map(a=>[a-.8,a+.8]);n.wallX(-4,-16,16,{gaps:t.closedDoors?[]:r,wains:ue.wallLo,h:Jn,cut:!0});for(let a of t.doors||[])n.box(a-.86,1.25,-4.14,.12,2.5,.1,ue.trim),n.box(a+.86,1.25,-4.14,.12,2.5,.1,ue.trim),n.box(a,2.56,-4.14,1.84,.12,.1,ue.trim),t.closedDoors&&(n.box(a-.4,1.25,-4.16,.76,2.4,.08,3805720),n.box(a+.4,1.25,-4.16,.76,2.4,.08,3805720),n.box(a,1.2,-4.24,1.6,.06,.06,9079440,[0,0,.25]),n.box(a,1.2,-4.24,1.6,.06,.06,9079440,[0,0,-.25])),n.glow(a,2.9,-4.14,.56,.28,.04,t.dark?4200472:16767120);if(t.thNo){let a=String(t.thNo),o=a.length>2;n.quadTex(bn([a],{w:o?256:128,h:64,big:44,bg:"#1a0a0e",fg:"#ffd890",font:"serif"}),0,3.35,-4.13,o?1.8:.9,.45,Math.PI,{cut:!0})}(t.posters||[]).forEach(([a,o])=>{n.box(o,1.7,-4.13,1,1.4,.06,ue.trim),n.quadTex(Yg(a),o,1.7,-4.17,.86,1.26,Math.PI,{emissive:t.dark?0:6710886,ei:.5,cut:!0})}),Kg(n,e,t);for(let a of t.benches||[-6,6])Wu(n,a,-5.2,0),n.solid(a-.95,-5.5,a+.95,-4.9,!0),n.seats.push({p:Ot(a,i+1.12,-5.15),yaw:0,bench:!0,x:a,z:-5.15,f:n.f}),n.seats.push({p:Ot(a+.6,i+1.12,-5.15),yaw:0,bench:!0,x:a+.6,z:-5.15,f:n.f});for(let a of t.plants||[-15.2,11.2])Jg(n,a,-11.3),n.solid(a-.3,-11.6,a+.3,-11,!0);if(!t.dark)for(let a of[-10,0,10])n.light(a,3,-8,16767144,7,14);for(let a of[-14,-9,-4,1,6,10.5])n.node(a,-8);for(let a of[-14,-4,6])n.node(a,-10.6);n.lit.push({x0:-16,z0:-12,x1:12,z1:-4,v:t.dark?0:1})}function Kg(n,e,t){let i=n.y0;n.wallZ(12,-12,-7,{gaps:[[-10.7,-9.1]],wains:ue.concDk,col:ue.conc}),n.wallX(-7,12,16,{col:ue.conc}),n.box(14,-.15,-9.5,4,.3,5,ue.concDk),n.ceil.box(14,i+Qn+.1,-9.5,4,.2,5,ue.concDk);for(let s=0;s<8;s++)n.box(14.7,-.1-s*.22,-8.6-s*.4,2.1,.2,.42,ue.stairs);if(n.box(14.7,-2.2,-11.6,2.4,.1,.8,ue.stairs),n.box(13.55,.5,-9.8,.06,1,3.2,ue.metal),n.box(13.55,1,-9.8,.1,.06,3.3,9079440),n.box(14.7,.5,-8.25,2.3,1,.06,ue.metal),n.box(14.7,1,-8.25,2.4,.06,.1,9079440),n.solid(13.5,-12,16,-8.2,!0),n.uses.push({id:"stairs",p:Ot(14.6,i+.1,-9.2),r:.9}),n.arrive={x:12.9,z:-9.9,yaw:Math.PI/2},n.node(12.9,-9.9),n.node(11.2,-9.9),n.box(11.86,1.25,-10.76,.1,2.5,.12,ue.trim),n.box(11.86,1.25,-9.04,.1,2.5,.12,ue.trim),t.shutter){n.box(13.62,1.2,-10.1,.08,2.4,3.6,6974064);for(let s=0;s<12;s++)n.box(13.56,.1+s*.2,-10.1,.04,.04,3.6,4868688);n.quadTex(bn(["\u9632\u706B\u30B7\u30E3\u30C3\u30BF\u30FC","FIRE SHUTTER"],{w:256,h:96,big:30,small:18,bg:"#e0c020",fg:"#1a1a1a"}),13.53,1.5,-10.1,.9,.34,-Math.PI/2)}n.quadTex(bn([n.f+"F"],{w:128,h:128,big:70,bg:"#121014",fg:"#f0e0c0",font:"serif"}),11.86,1.7,-11.5,.6,.6,-Math.PI/2,{emissive:4473924}),n.quadTex(e.exit,11.86,2.75,-9.9,.5,.25,-Math.PI/2,{basic:!0}),n.glow(14,Qn-.05,-9.5,.4,.04,.4,8454064),n.light(14,2.8,-9.4,7405472,3,7)}function tr(n,e,t){var Y,ne,ie,Ae,He,Q,Me,we,Oe,be,Ne,St,Fe,ct;let i=n.y0,s=(Y=t.x0)!=null?Y:-10,r=(ne=t.x1)!=null?ne:10,a=-4,o=(ie=t.zf)!=null?ie:12,l=(Ae=t.rows)!=null?Ae:8,c=(He=t.step)!=null?He:.18,u=(Q=t.pitch)!=null?Q:1.1,f=a+1.4,d=f+l*u,_=-l*c,v=(Me=t.stageZ)!=null?Me:o-2.4,A=_+.3,m=(we=t.sw)!=null?we:5.8,g=(Oe=t.sh)!=null?Oe:4.35,S=(be=t.scrZ)!=null?be:o-.4,h=A+.7+g/2,b=(s+r)/2,R=(Ne=t.seatHalf)!=null?Ne:7.2,w={id:t.id,film:t.film,x0:s,x1:r,zb:a,zf:o,n:l,step:c,pitch:u,r0:f,pitY:_,stageY:A,seats:[],rows:[],f:n.f};n.region(s,a,r,o,(Re,Se)=>Se<f?0:Se<d?-Math.floor((Se-f)/u)*c:Se<v?_:A),n.wallZ(s,a,o,{h:Jn-_+.1,y:_-.1,col:ue.thWall,wains:2755088}),n.wallZ(r,a,o,{h:Jn-_+.1,y:_-.1,col:ue.thWall,wains:2755088}),n.wallX(o,s,r,{h:Jn-_+.1,col:ue.frame,y:_-.1});for(let Re=a+2;Re<o-1;Re+=2.4)for(let Se of[s+.16,r-.16])n.box(Se,2.4,Re,.08,2.6,1.6,ue.thPanel),n.glow(Se+(Se<b?.06:-.06),3,Re,.04,.3,.18,16756848);n.box(b,-.15,a+.7,r-s,.3,1.4,ue.thFloor);for(let Re=0;Re<l;Re++){let Se=f+Re*u,ht=-Re*c;n.box(b,ht-.15-c*.5,Se+u/2,r-s,.3+c,u,Re%2?ue.thFloor:ue.step);for(let vt of[s+.3,r-.3])n.glow(vt,ht+.03,Se+.05,.12,.03,.05,16756816)}n.box(b,_-.15,(d+v)/2,r-s,.3,v-d,ue.thFloor),n.box(b,A-.2,(v+o)/2,r-s,.4,o-v,2757656),n.box(b,A-.02,v,r-s,.06,.08,ue.trim),n.ceil.box(b,i+Jn+.1,(a+o)/2,r-s,.2,o-a,1313808);for(let Re=a+1;Re<o;Re+=3)n.ceil.box(b,i+Jn-.06,Re,r-s-.4,.12,.3,2364954);let x=new ft(new qt(m,g),new Lt({color:15262940,toneMapped:!1,side:In}));x.position.set(b,i+h,S),x.rotation.y=Math.PI,x.name="screen",n.extra.add(x),n.box(b,h,S+.08,m+.8,g+.8,.1,ue.frame);let E=Jn-A;for(let Re of[-1,1])for(let Se=0;Se<6;Se++){let ht=b+Re*(m/2+.3+Se*.32);n.box(ht,A+E/2,S-.25-Se%2*.12,.34,E,.14,Se%2?ue.curtain:ue.curtainDk,0,.08)}n.box(b,Jn-.35,S-.3,m+4.6,.7,.2,ue.curtain);let p=new sl(t.film);x.material.map=p.tex,x.material.needsUpdate=!0,p.onTex=Re=>{x.material.map=Re,x.material.needsUpdate=!0};let I=Ot(b,i+((St=t.winY)!=null?St:3.4),a+.05);n.glow(b,(Fe=t.winY)!=null?Fe:3.4,a+.14,.6,.36,.04,16773328);let U=new jt,B=[Ot(b-m/2,i+h-g/2,S-.05),Ot(b+m/2,i+h-g/2,S-.05),Ot(b+m/2,i+h+g/2,S-.05),Ot(b-m/2,i+h+g/2,S-.05)],q=[];for(let Re=0;Re<4;Re++){let Se=B[Re],ht=B[(Re+1)%4];q.push(I.x,I.y,I.z,Se.x,Se.y,Se.z,ht.x,ht.y,ht.z)}U.setAttribute("position",new _t(q,3)),U.setAttribute("uv",new _t([.5,0,0,1,1,1,.5,0,0,1,1,1,.5,0,0,1,1,1,.5,0,0,1,1,1],2));let D=new ft(U,e.beam.clone());D.name="beam",n.extra.add(D);let H=new tn,J=js(n.f*31+7);for(let Re=0;Re<l;Re++){let Se=f+Re*u+.55,ht=-Re*c,vt={i:Re,zc:Se,y:ht,seats:[]};for(let Dt=-R;Dt<=R+.01;Dt+=.8){let pt=b+Dt;if(t.gap&&Math.abs(Dt)<t.gap)continue;$g(n.g,pt,i+ht,Se);let Gt={p:Ot(pt,i+ht+1.12,Se),yaw:Math.PI,th:w,row:Re,x:pt,z:Se,f:n.f,no:Math.round((R-Dt)/.8)+1,letter:String.fromCharCode(65+(l-1-Re))};if(vt.seats.push(Gt),w.seats.push(Gt),n.seats.push(Gt),J()<((ct=t.crowd)!=null?ct:.42)){let Rt=(J()-.5)*.2;H.box(pt,i+ht+.78,Se+.02,.46,.56,.28,ue.sil,[0,0,Rt]),H.shape("sphere",pt+Rt*.4,i+ht+1.18,Se+.02,.13,.15,.14,ue.sil)}}n.solid(b-R-.36,Se-.36,b+R+.36,Se+.34,!0),w.rows.push(vt)}w.audience=H.mesh(e.flat),w.audience.visible=!1,w.audience.name="audience",n.group.add(w.audience),Object.assign(w,{screen:x,reel:p,beam:D,win:I,sw:m,sh:g,scrZ:S,scrY:i+h,cx:b,center:Ot(b,i+h,S)}),n.theaters.push(w),w.lightPos=Ot(b,i+h-.4,S-3.2);let X=b-R-1.4,re=b+R+1.4;for(let Re of[X,re])for(let Se of[a+.7,f+2.2,f+4.6,d+.35])n.node(Math.max(s+.6,Math.min(r-.6,Re)),Se);return n.node(b,a+.7),n.node(b-4,a+.7),n.node(b+4,a+.7),n.node(b-4,(d+v)/2),n.node(b,(d+v)/2),n.node(b+4,(d+v)/2),n.lit.push({x0:s,z0:a,x1:r,z1:o,v:.35}),w}function Xu(n){let e=new tn;if(n==="stub")e.box(0,.003,0,.18,.006,.08,15919312),e.box(-.05,.007,0,.02,.004,.08,12591152),e.box(.03,.007,0,.08,.003,.02,3811882);else if(n==="popcorn"){for(let i=0;i<8;i++){let s=i/8*Math.PI*2;e.box(Math.cos(s)*.1,.14,Math.sin(s)*.1,.07,.28,.03,i%2?14164016:16052456,-s+Math.PI/2)}e.shape("cyl",0,.14,0,.1,.27,.1,15261904);for(let i=0;i<14;i++)e.shape("ico",(Math.random()-.5)*.16,.3+Math.random()*.06,(Math.random()-.5)*.16,.035,.03,.035,16771232)}else n==="can"?(e.shape("cyl",0,.03,0,.2,.06,.2,10132128),e.shape("cyl",0,.065,0,.17,.01,.17,12105920),e.box(0,.072,0,.16,.004,.06,15786160)):n==="fuse"?(e.shape("cyl",0,.06,0,.035,.08,.035,15921384),e.shape("cyl",0,.015,0,.04,.03,.04,12094016),e.shape("cyl",0,.105,0,.04,.03,.04,12094016)):n==="key"&&(e.box(0,.01,0,.12,.012,.02,14200912),e.shape("cyl",-.08,.01,0,.035,.012,.035,14200912),e.box(.05,.01,.015,.012,.012,.03,14200912),e.box(-.16,.008,0,.09,.008,.05,12591152));let t=e.mesh(jr({roughness:.6}));return t.name="item_"+n,t}function Dn(n,e,t,i,s,r){let a=Xu(e);a.position.set(t,n.y0+i,s),n.extra.add(a);let o=new ft(new qt(.5,.5),n.M.glint);o.position.set(0,.15,0),o.name="glint",a.add(o);let l={id:r||e+n.f,kind:e,mesh:a,glint:o,p:Ot(t,n.y0+i+.08,s),taken:!1,f:n.f};return n.items.push(l),l}function Qg(n,e,t){Yi(n,e,{doors:[-8.75,8.75],thNo:10,posters:[["leader",-4],["moon",0],["soon",4]]});let s=tr(n,e,{id:10,film:"leader"}).rows[2+Math.floor(t()*4)],r=Math.floor(s.seats.length/2),a=r-3+Math.floor(t()*6);n.startSeat=s.seats[a];let o=s.seats[a+1];Dn(n,"stub",o.x,o.p.y-n.y0-.62,o.z+.02,"stub"),n.stubSeat=n.startSeat}function jg(n,e){Yi(n,e,{doors:[-8.75,8.75],thNo:9,posters:[["moon",-4],["hotel",0],["manoir",4]],benches:[2,7]}),tr(n,e,{id:9,film:"moon"});let t=n.y0;n.box(-13.4,.55,-8,.8,1.1,6.4,9050658),n.box(-13.4,1.12,-8,.95,.06,6.6,ue.gold),n.solid(-13.9,-11.3,-12.9,-4.7,!0),n.box(-15.5,1,-8,.8,2,7.4,4856346),n.glow(-15.4,1.5,-9.6,.7,.9,1,16769136),n.box(-15.4,.6,-9.6,.75,.3,1.05,11540520),n.box(-15.4,2.02,-9.6,.75,.12,1.05,11540520),n.quadTex(bn(["POPCORN","\u30DD\u30C3\u30D7\u30B3\u30FC\u30F3 \u30FB \u30C9\u30EA\u30F3\u30AF"],{w:256,h:96,big:40,small:20,bg:"#2a0808",fg:"#ffe080",border:"#d8b060"}),-15.85,2.7,-8,2.6,.95,Math.PI/2,{emissive:11184810});for(let i=0;i<4;i++)n.box(-15.4,1.6,-7.2+i*.5,.3,.5,.3,[12591152,2121920,14721056,2138192][i]);Dn(n,"popcorn",-13.4,1.15,-9.2,"pop9a"),Dn(n,"popcorn",-13.4,1.15,-6.6,"pop9b"),n.light(-12.5,2.8,-8,16767120,9,10),n.lit.push({x0:-16,z0:-12,x1:-11,z1:-4,v:1.4})}function ex(n,e){Yi(n,e,{doors:[-8.75,8.75],thNo:8,posters:[["static",-4],["nosferatu",0],["soon",4]]}),tr(n,e,{id:8,film:"static"})}var Vu=["..#....#..",".##.##.#.#","....#..#..","#.#.#.##.#","..#...#...",".###.##.#.","...#....#.","#.....#..."];function tx(n,e){Yi(n,e,{doors:[-8.75,8.75],thNo:7,posters:[["soon",-4],["nosferatu",0],["manoir",4]],dim:!0});let t=n.y0;n.wallZ(-10,-4,12,{col:ue.concDk}),n.wallZ(10,-4,12,{col:ue.concDk}),n.wallX(12,-10,10,{col:ue.concDk}),n.box(0,-.15,4,20,.3,16,2763310),n.ceil.box(0,t+3.1,4,20,.2,16,1710622);for(let i=0;i<Vu.length;i++)for(let s=0;s<10;s++){let r=-9+s*2,a=-3+i*2;if(Vu[i][s]==="#"){if(n.box(r,1.5,a,2,3,2,3947072,0,.1),(i+s)%2)n.box(r,1.2,a,1.2,.5,.7,5921378),n.g.shape("cyl",r,t+1.75,a-.2,.32,.08,.32,9079440,[Math.PI/2,0,0]),n.g.shape("cyl",r,t+1.75,a+.25,.32,.08,.32,9079440,[Math.PI/2,0,0]),n.glow(r+.6,1.3,a,.04,.06,.06,i*s%3?16728112:4259696);else for(let o=0;o<3;o++)n.g.shape("cyl",r,t+.6+o*.6,a,.4,.1,.4,6974066);n.solid(r-1,a-1,r+1,a+1)}else n.node(r,a),(i*7+s*3)%5===0&&n.glow(r,3,a,.3,.04,.3,16769200)}n.light(-7,2.6,1,16765088,5,10),n.light(5,2.6,7,16765088,5,10),n.light(1,2.6,-1,16763024,4,9),n.light(-3,2.6,9,16763024,4,9),n.box(9,.45,11.5,1.4,.9,.8,4868688),Dn(n,"can",9,.92,11.4,"can"),n.quadTex(bn(["NOSFERATU","3F \u5927\u5287\u5834 / Grand Theatre"],{w:256,h:96,big:34,small:18,bg:"#e8e0c8",fg:"#2a1a1a"}),9,1.6,11.86,1.2,.45,Math.PI),Dn(n,"popcorn",-7,.05,11,"pop7"),n.lit.push({x0:-10,z0:-4,x1:10,z1:12,v:.25}),n.mazeFloor=!0,n.region(-10,-4,10,12,()=>0)}function nx(n,e){Yi(n,e,{doors:[-8.75,8.75],thNo:6,posters:[["hotel",-4],["moon",0],["static",4]]});let t=tr(n,e,{id:6,film:"hotel"});n.box(-6.2,t.stageY+1,11.2,.6,.8,.2,6974048),Dn(n,"fuse",-6.2,t.stageY+.9,10.9,"fuse"),Dn(n,"popcorn",9.2,.05,-3.2,"pop6")}function ix(n,e){Yi(n,e,{doors:[-8.75,8.75],closedDoors:!0,thNo:5,posters:[["soon",-4],["soon",0],["soon",4]],dark:!0,shutter:!0,benches:[4]}),n.baseLit=0,n.wallZ(-12,-12,-7,{gaps:[[-10.7,-9.1]],col:ue.conc,wains:ue.concDk}),n.wallX(-7,-16,-12,{col:ue.conc}),n.box(-15.85,1.4,-9.8,.2,1.4,1,5921374),n.glow(-15.74,1.9,-9.5,.02,.05,.05,16724e3),n.uses.push({id:"breaker",p:Ot(-15.7,n.y0+1.4,-9.8),r:.6}),n.quadTex(bn(["\u5206\u96FB\u76E4","BREAKER"],{w:128,h:64,big:26,small:16,bg:"#e8e0c8",fg:"#2a1a1a"}),-15.74,2.35,-9.8,.5,.25,Math.PI/2),n.node(-13,-9.9),n.node(-14.8,-9.9),qu(n,-5,"down"),Dn(n,"popcorn",-13.6,.05,-11.3,"pop5"),n.light(-14,2.6,-9.9,7405472,1.6,6),n.dark=!0}function qu(n,e,t){n.box(e,1.3,-11.86,2,2.6,.12,9079442),n.box(e-.48,1.2,-11.8,.94,2.4,.04,10526888),n.box(e+.48,1.2,-11.8,.94,2.4,.04,10526888),n.box(e+1.3,1.2,-11.85,.22,.4,.06,3815998);let i=new ft(new Cn(.1,.1,.03),new Lt({color:3153952,toneMapped:!1}));i.position.set(e+1.3,n.y0+1.2,-11.8),n.extra.add(i),n.elevatorLamp=i,n.glow(e,2.75,-11.8,.6,.18,.02,4206624),n.uses.push({id:"elevator",p:Ot(e+1.3,n.y0+1.2,-11.8),r:.5}),n.elevatorAt={x:e,z:-10.9,yaw:Math.PI},n.node(e,-10.9)}function sx(n,e){Yi(n,e,{doors:[-8.75,8.75],thNo:4,posters:[["manoir",-4],["nosferatu",0],["hotel",4]],benches:[6]});let t=tr(n,e,{id:4,film:"manoir"});qu(n,-5,"up");let i=t.rows[t.rows.length-1],s=i.seats[4];Dn(n,"key",s.x,s.p.y-n.y0-.62,s.z+.02,"key"),Dn(n,"popcorn",-9.3,-1.4,9,"pop4")}function rx(n,e){Yi(n,e,{doors:[-12.8,12.8],thNo:"GRAND",posters:[["nosferatu",-8],["nosferatu",8],["soon",-4.6],["soon",4.6]],shutter:!0,benches:[-8]});let t=n.y0;n.wallX(-7.6,-3,3,{gaps:[[-.8,.8]],col:2761256,wains:ue.wallLo,h:Qn}),n.wallZ(-3,-7.6,-4,{col:2761256,wains:ue.wallLo}),n.wallZ(3,-7.6,-4,{col:2761256,wains:ue.wallLo}),n.quadTex(bn(["\u6620\u5199\u5BA4","PROJECTION"],{w:128,h:64,big:26,small:16,bg:"#1a1014",fg:"#f0e0c0"}),0,2.75,-7.73,.6,.3,Math.PI);let i=new ft(new Cn(1.6,2.5,.08),new Xn({color:4860448,roughness:.8,flatShading:!0}));i.geometry.translate(.8,0,0),i.position.set(-.8,t+1.25,-7.6),n.extra.add(i),n.doors.booth={mesh:i,box:{x0:-.8,z0:-7.7,x1:.8,z1:-7.5},open:!1},n.walls.push(n.doors.booth.box),n.uses.push({id:"boothDoor",p:Ot(.5,t+1.1,-7.7),r:.6}),n.box(0,.5,-5.2,.8,1,1.2,3816e3),n.box(0,1.25,-5.2,.6,.5,1.1,5921378),n.g.shape("cyl",0,t+1.85,-5.6,.36,.08,.36,9079440,[0,0,Math.PI/2]),n.g.shape("cyl",0,t+1.85,-4.85,.36,.08,.36,9079440,[0,0,Math.PI/2]),n.g.shape("cyl",0,t+1.4,-4.5,.09,.3,.09,2763310,[Math.PI/2,0,0]),n.solid(-.5,-5.9,.5,-4.5,!0),n.uses.push({id:"projector",p:Ot(0,t+1.5,-5.3),r:.6});let s=Xu("can");s.position.set(0,t+1.84,-5.2),s.rotation.x=Math.PI/2,s.visible=!1,n.extra.add(s),n.loadedCan=s,n.box(-2.4,.45,-6.4,.9,.9,1.6,ue.wood),n.light(0,2.8,-6,16769200,2.5,6),n.node(0,-8.6),n.node(0,-6.6);let r=tr(n,e,{id:3,film:"nosferatu",x0:-14,x1:14,rows:10,step:.22,pitch:1.05,zf:12,stageZ:9.2,scrZ:10.2,sw:7.7,sh:5.8,seatHalf:11.2,winY:2.6,crowd:.55}),a=r.stageY;n.box(0,a-.2,11.2,28,.4,1.6,1708564),n.wallX(10.45,-14,14,{gaps:[[-7.4,-6]],h:Jn-a,y:a,col:ue.frame,solid:!1}),n.solid(-14,10.35,-7.4,10.55),n.solid(-6,10.35,14,10.55);let o={x0:-7.4,z0:10,x1:-6,z1:10.6};n.walls.push(o),n.doors.curtain={box:o,open:!1,parts:[]};for(let l=0;l<4;l++){let c=new ft(new Cn(.36,Jn-a,.14),new Xn({color:l%2?ue.curtain:ue.curtainDk,flatShading:!0,roughness:.9}));c.position.set(-7.2+l*.36,t+a+(Jn-a)/2,10.2),n.extra.add(c),n.doors.curtain.parts.push(c)}n.glow(-6.7,a+2.3,10.5,.5,.25,.02,3211136);for(let l=0;l<6;l++)n.box(12+l*.36,a-.1-l*.24,11.2,.36,.2,1.4,ue.stairs);n.solid(11.8,10.6,14,12,!0),n.uses.push({id:"backstairs",p:Ot(12.6,t+a-.2,11.2),r:.9}),n.light(-6.7,a+2,11.2,6356880,0,5),n.light(10,a+2.4,11.2,16763024,1.4,6),n.node(-6.7,9.6),n.node(-6.7,11.2),n.node(0,11.2),n.node(6,11.2),n.node(11.2,11.2),n.region(-14,10.36,14,12,()=>a),n.grand=r,Dn(n,"popcorn",13.2,-2.2+.05,8.4,"pop3")}var ci={x:1.15,z0:-10,z1:1};function ax(n,e){let t=n.y0;n.carpet(-16,-12,-1.8,12),n.carpet(1.8,-12,16,12),n.carpet(-1.8,1,1.8,12),n.carpet(-1.8,-12,1.8,-10),n.box(-8.9,-.15,0,14.2,.3,24,ue.slab),n.box(8.9,-.15,0,14.2,.3,24,ue.slab),n.box(0,-.15,6.5,3.6,.3,11,ue.slab),n.box(0,-.15,-11,3.6,.3,2,ue.slab),n.ceil.box(0,t+Qn+.1,0,32,.2,24,ue.ceil);for(let s=-12;s<=12;s+=6)for(let r=-8;r<=8;r+=8)n.gl.box(s,t+Qn-.02,r,1,.04,1,16771264);n.wallX(-12,-16,16,{cut:!0,wains:ue.wallLo}),n.wallX(12,-16,16,{wains:ue.wallLo}),n.wallZ(-16,-12,12,{wains:ue.wallLo}),n.wallZ(16,-12,12,{wains:ue.wallLo}),n.wallZ(12,7,12,{gaps:[[9.2,10.8]],col:ue.conc}),n.wallX(7,12,16,{col:ue.conc}),n.box(14,-.15,9.5,4,.3,5,ue.concDk),n.arrive={x:12.9,z:10,yaw:Math.PI/2},n.quadTex(bn(["2F"],{w:128,h:128,big:70,bg:"#121014",fg:"#f0e0c0",font:"serif"}),11.86,1.7,8.4,.6,.6,-Math.PI/2,{emissive:4473924});let i=(s,r,a,o)=>{n.box((s+a)/2,.55,(r+o)/2,Math.abs(a-s)+.08,1.1,Math.abs(o-r)+.08,10137792),n.solid(s-.06,r-.06,a+.06,o+.06)};i(-1.9,-10,-1.9,1),i(1.9,-10,1.9,1),i(-1.9,-10.05,1.9,-10.05),ox(n,e);for(let s of[-10,10])for(let r of[-6,4])n.box(s,1.8,r,.8,3.6,.8,4860464),n.box(s,3.5,r,1,.2,1,ue.trim),n.solid(s-.4,r-.4,s+.4,r+.4);for(let[s,r,a]of[[-8,-3,6.5],[3,8,-3],[-8,-4,-6.5]]){for(let o=s;o<=r;o+=1.25)n.box(o,.5,a,.08,1,.08,ue.gold);n.box((s+r)/2,.85,a,r-s,.05,.05,11538464),n.solid(s,a-.1,r,a+.1,!0)}n.box(-13.8,1.2,0,1.2,2.4,8,3807778),n.solid(-14.4,-4,-13.2,4),n.quadTex(bn(["\u30C1\u30B1\u30C3\u30C8","TICKETS"],{w:256,h:96,big:36,small:22,bg:"#2a0a10",fg:"#ffd890"}),-13.18,2,0,2.2,.8,Math.PI/2,{emissive:8947848}),n.light(-6,3,6,16767144,5,13),n.light(6,3,-6,16767144,5,13),n.light(8,3,8,16767144,4,12);for(let[s,r]of[[12.9,10],[9,9.5],[4,9.5],[0,9],[-4,9.5],[-8,9.5],[-13,9.5],[-12.4,0],[-12,-9],[-6,-9.5],[-6,-2],[6,-9.5],[6,2],[12,-9.5],[13,0],[-6,2.5],[0,2.5],[5,5]])n.node(s,r);n.lit.push({x0:-16,z0:-12,x1:16,z1:12,v:.8}),n.benches=[],Wu(n,6,10.8,Math.PI),n.solid(5.05,10.5,6.95,11.1,!0),n.seats.push({p:Ot(6,t+1.12,10.75),yaw:Math.PI,bench:!0,x:6,z:10.75,f:2}),Dn(n,"popcorn",-13.8,2.45,-2,"pop2")}function ox(n){let e=n.y0,{x:t,z0:i,z1:s}=ci,r=s-i,a=er,o=c=>(c-s)/r*a;n.region(-t,i-.01,t,s+.5,(c,u)=>u>s?0:Math.max(-a,o(u)));for(let c=0;c<26;c++){let u=s-c*(r/26),f=o(u);n.box(0,f-.08,u-r/52,1.9,.16,r/26+.02,c%2?3816e3:4868688)}let l=Math.atan2(a,r);for(let c of[-1,1]){let u=Ot(c*1.2,e+o((i+s)/2)+.4,(i+s)/2);n.g.box(u.x,u.y,u.z,.12,1.1,Math.hypot(r,a),11581632,[-l,0,0]),n.g.box(u.x,u.y+.6,u.z,.14,.08,Math.hypot(r,a),1710618,[-l,0,0]),n.solid(c*1.2-.07,i,c*1.2+.07,s)}n.g.box(0,e-a/2-.5,(i+s)/2,2.4,.4,Math.hypot(r,a),2763312,[-l,0,0]);for(let c=0;c<6;c++)n.node(0,s-.6-c*(r/5.4))}function lx(n,e){let t=n.y0;n.carpet(-16,-12,16,1.2),n.box(0,-.15,-5.4,32,.3,13.2,ue.slab),n.wallX(-12,-16,16,{h:5.6,cut:!0,col:2759200,wains:ue.wallLo});for(let c of[-6,-2,2,6]){n.cg.box(c,t+1.4,-11.95,3.6,2.8,.06,6974066);for(let u=0;u<14;u++)n.cg.box(c,t+.1+u*.2,-11.9,3.6,.04,.04,4868688)}n.quadTex(bn(["\u672C\u65E5\u306E\u55B6\u696D\u306F\u7D42\u4E86\u3057\u307E\u3057\u305F","CLOSED FOR THE NIGHT"],{w:512,h:96,big:34,small:22,bg:"#e8e0c8",fg:"#2a1a1a"}),0,2.5,-11.86,2.6,.5,0,{emissive:5592405}),n.wallZ(-16,-12,12,{h:5.6,wains:ue.wallLo}),n.wallZ(16,-12,1.2,{h:5.6,wains:ue.wallLo}),n.wallX(1.2,-16,16,{gaps:[[-15.4,-13.2]],h:5.6,wains:ue.wallLo,cut:!0}),n.ceil.box(0,t+5.7,-5.4,32,.2,13.2,ue.ceil);for(let c of[-10,-5,5,10])n.gl.box(c,t+5.55,-6,.8,.06,.8,16771264);n.box(9,.55,-6,4,1.1,1.2,9050658),n.box(9,1.12,-6,4.2,.06,1.4,ue.gold),n.solid(7,-6.6,11,-5.4),n.box(-9,.7,-5,3,1.4,3,3807778),n.solid(-10.5,-6.5,-7.5,-3.5),n.quadTex(bn(["INFORMATION"],{w:256,h:64,big:30,bg:"#1a0a10",fg:"#ffd890"}),-9,1.75,-6.52,1.6,.4,Math.PI,{emissive:7829367}),n.region(-ci.x,ci.z0-.01,ci.x,ci.z1+.5,(c,u)=>Math.min(er,Math.max(0,(u-ci.z0)/(ci.z1-ci.z0)*er)));for(let c of[-1,1])n.solid(c*1.2-.07,ci.z0,c*1.2+.07,ci.z1);n.carpet(-16,1.2,-8,12),n.box(-12,-.15,6.6,8,.3,10.8,ue.slab),n.wallZ(-8,1.2,12,{h:3.4,wains:ue.wallLo}),n.wallX(12,-16,-8,{h:3.4}),n.ceil.box(-12,t+3.5,6.6,8,.2,10.8,ue.ceil),n.wallZ(-16,1.2,12,{h:3.4,gaps:[[8.9,10.5]],wains:ue.wallLo});let i=new ft(new Cn(.1,2.4,1.6),new Xn({color:6978160,roughness:.7,flatShading:!0}));i.geometry.translate(0,0,.8),i.position.set(-16.02,t+1.2,8.9),n.extra.add(i),n.doors.exit={mesh:i,box:{x0:-16.3,z0:8.9,x1:-15.9,z1:10.5},open:!1},n.walls.push(n.doors.exit.box),n.quadTex(e.exit,-15.85,2.75,9.7,.6,.3,Math.PI/2,{basic:!0}),n.light(-14.5,2.6,9.7,6356880,3.5,7);let s={c:Ot(-15.86,t+1.35,7.9),keys:[],disp:null};n.box(-15.92,1.35,7.9,.08,.5,.34,2763310),["1","2","3","4","5","6","7","8","9","C","0","OK"].forEach((c,u)=>{let f=Math.floor(u/3),d=u%3,_=Ot(-15.86,t+1.42-f*.075,7.9-(d-1)*.085);n.box(-15.88,_.y-t,_.z,.02,.06,.07,c==="OK"?2787904:c==="C"?9054762:6974064),s.keys.push({l:c,p:_})});let a=document.createElement("canvas");a.width=128,a.height=32;let o=new Wn(a);o.colorSpace=Ut;let l=new ft(new qt(.26,.065),new Lt({map:o,toneMapped:!1}));l.position.set(-15.85,t+1.52,7.9),l.rotation.y=Math.PI/2,n.extra.add(l),s.disp={cv:a,tex:o},n.keypad=s,n.quadTex(bn(["\u975E\u5E38\u53E3\u306E\u6697\u8A3C\u756A\u53F7\u306F","\u6700\u521D\u306B\u5EA7\u3063\u305F\u5E2D\uFF1A\u5217(A=01)\uFF0B\u756A\u53F7"],{w:512,h:128,big:34,small:28,bg:"#f0ead8",fg:"#2a1a1a"}),-15.86,2.05,7.2,.86,.22,Math.PI/2,{emissive:3355443}),n.noteEn=n.quadTex(bn(["EXIT CODE:","your first seat \u2014 row (A=01) + number"],{w:512,h:128,big:34,small:26,bg:"#f0ead8",fg:"#2a1a1a"}),-15.86,1.82,7.2,.86,.22,Math.PI/2,{emissive:3355443}),n.light(-6,4.6,-7,16767144,5,14),n.light(6,4.6,-7,16767144,5,14),n.light(-12,3,4,16765088,2.5,9);for(let[c,u]of[[0,-11],[-4,-11],[4,-11],[-12,-9.5],[-13,-2],[-14.3,.4],[-14.3,3],[-12,6],[-14.5,9.7],[12,-9.5],[13,-2],[5,-2],[-5,-2]])n.node(c,u);n.lit.push({x0:-16,z0:-12,x1:16,z1:1.2,v:.9},{x0:-16,z0:1.2,x1:-8,z1:12,v:.4}),Dn(n,"popcorn",9.6,1.15,-6,"pop1")}function nr(n,e,t,i,s,r=0){let a=i-e,o=s-t;for(let l of n){let c=0,u=1,f=l.x0-r,d=l.x1+r,_=l.z0-r,v=l.z1+r;if(Math.abs(a)<1e-9){if(e<f||e>d)continue}else{let A=(f-e)/a,m=(d-e)/a;if(A>m&&([A,m]=[m,A]),c=Math.max(c,A),u=Math.min(u,m),c>u)continue}if(Math.abs(o)<1e-9){if(t<_||t>v)continue}else{let A=(_-t)/o,m=(v-t)/o;if(A>m&&([A,m]=[m,A]),c=Math.max(c,A),u=Math.min(u,m),c>u)continue}return!0}return!1}function cx(n){let e=Object.values(n.doors).map(r=>r.box),t=n.walls.concat(n.low).filter(r=>!e.includes(r)),i=(r,a)=>t.some(o=>r>o.x0-.3&&r<o.x1+.3&&a>o.z0-.3&&a<o.z1+.3),s=n.nodes.filter(([r,a])=>!i(r,a)).map(([r,a])=>({x:r,z:a,links:[]}));for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[r],l=s[a],c=Math.hypot(o.x-l.x,o.z-l.z);c>(n.mazeFloor?9:14)||c<.05||nr(t,o.x,o.z,l.x,l.z,.32)||Math.abs(n.heightAt(o.x,o.z)-n.heightAt(l.x,l.z))>2.5&&c<3||(o.links.push({j:a,d:c}),l.links.push({j:r,d:c}))}n.nav=s}function hx(n){let e=new Ht,t=new ft(new qt(420,130),new Lt({map:Hu().city,toneMapped:!1,color:10132136,fog:!1}));t.position.set(0,0,-150),e.add(t);let i=new ft(new qt(400,160).rotateX(-Math.PI/2),new Lt({color:789010,fog:!1}));i.position.set(0,-1,-90),e.add(i);let s=new tn;for(let a=-6;a<=6;a++)s.box(a*12,4,-22,.2,8,.2,3355448);e.add(s.mesh(n.flat));let r=new tn;for(let a=-6;a<=6;a++)r.box(a*12,8.1,-22,.6,.2,.4,16767136);return e.add(r.mesh(n.glow)),e.userData.city=t,e}function ux(n){let e=new tn,t=new tn,i=10*er;e.box(0,i+.2,0,32.6,.4,24.6,1709080),e.box(-16.2,i/2,0,.3,i,24.4,2759200),e.box(16.2,i/2,0,.3,i,24.4,2759200),e.box(0,i/2,12.2,32.4,i,.3,2759200);for(let a=1;a<=10;a++)e.box(0,(a-1)*er-.35,0,32.6,.4,24.6,1708564);e.box(0,i+3.2,-10,20,5,.4,2755088);for(let a=-9;a<=9;a+=1.5)t.box(a,i+.95,-10.2,.3,.3,.1,16767120);for(let a=-9;a<=9;a+=1.5)t.box(a,i+5.45,-10.2,.3,.3,.1,16767120);let s=new Ht;s.add(e.mesh(n.flat)),s.add(t.mesh(n.glow));let r=new ft(new qt(18,3.6),new Lt({map:bn(["CINEMA \u8CB8\u5207"],{w:512,h:102,big:70,bg:"#2a0a10",fg:"#ff4060",font:"serif"}),toneMapped:!1}));return r.position.set(0,i+3.2,-10.22),r.rotation.y=Math.PI,s.add(r),s}function Yu(n=!1,e=1){Hu();let t=js(e),i={flat:jr(),glow:Uu(16777215,{vertexColors:!0}),carpet:new Xn({map:Kn.carpet,roughness:1}),glass:new Lt({color:1054762,transparent:!0,opacity:.22,depthWrite:!1}),beam:new Lt({color:16773336,transparent:!0,opacity:.05,depthWrite:!1,blending:Vi,side:In,toneMapped:!1,map:qi(64,64,(l,c,u)=>{let f=l.createImageData(c,u);for(let d=0;d<u;d++)for(let _=0;_<c;_++){let v=(_+.5)/c,A=(d+.5)/u,m=(1-A*.8)*Math.pow(Math.sin(Math.PI*v),.8)*(.85+.15*Math.sin(v*37+A*5)),g=(d*c+_)*4,S=Math.max(0,Math.min(255,m*255));f.data[g]=S,f.data[g+1]=S,f.data[g+2]=S,f.data[g+3]=255}l.putImageData(f,0,0)},!1)}),glint:new Lt({map:qi(64,64,(l,c,u)=>{let f=l.createRadialGradient(c/2,u/2,0,c/2,u/2,c/2);f.addColorStop(0,"rgba(255,240,200,0.9)"),f.addColorStop(.25,"rgba(255,220,150,0.25)"),f.addColorStop(1,"rgba(255,200,120,0)"),l.fillStyle=f,l.fillRect(0,0,c,u)},!1),transparent:!0,depthWrite:!1,blending:Vi,toneMapped:!1}),exit:Zg()},s={},r={10:Qg,9:jg,8:ex,7:tx,6:nx,5:ix,4:sx,3:rx,2:ax,1:lx};for(let l=10;l>=1;l--){let c=new Ac(l);c.M=i,r[l](c,i,t),c.finish(i),cx(c),s[l]=c}let a=hx(i),o=ux(i);return o.visible=!1,{floors:s,M:i,outside:a,shell:o,lowSpec:n}}function Zu(){let n=jr({roughness:.8}),e=new Ht;e.name="usher";let t=new Ht;e.add(t);let i=new tn;i.shape("cone",0,.55,0,.36,.7,.3,9047064,0,.06),i.box(-.09,.12,0,.08,.3,.08,1708564),i.box(.09,.12,0,.08,.3,.08,1708564),i.box(-.09,.02,-.03,.09,.05,.16,657416),i.box(.09,.02,-.03,.09,.05,.16,657416);let s=i.mesh(n);t.add(s);let r=new tn;r.box(0,1.08,0,.42,.56,.24,10489888,0,.05),r.box(0,1.33,0,.46,.08,.26,10489888),r.box(0,1.34,-.02,.2,.08,.24,11051160);for(let A=0;A<3;A++)r.box(.06,.94+A*.12,-.125,.03,.03,.02,14200912);r.box(0,.84,0,.44,.05,.26,2755088),r.box(.12,1.2,-.125,.08,.05,.01,14200912);let a=new Ht;a.add(r.mesh(n)),t.add(a);let o=A=>{let m=new tn;m.box(0,-.25,0,.1,.5,.11,10489888),m.box(0,-.53,0,.08,.08,.09,15260880),A>0&&(m.box(0,-.6,-.06,.03,.14,.03,11579576),m.box(0,-.66,-.12,.04,.04,.1,11579576));let g=new Ht;return g.position.set(A*.27,1.32,0),g.add(m.mesh(n)),a.add(g),g},l=o(-1),c=o(1),u=new tn;u.shape("ico1",0,0,0,.12,.15,.13,15260884),u.box(0,.02,.06,.29,.3,.2,328709),u.box(0,-.25,.08,.3,.5,.12,328709),u.box(-.13,-.12,-.03,.06,.42,.2,328709),u.box(.13,-.12,-.03,.06,.42,.2,328709),u.box(0,.06,-.115,.26,.11,.05,328709),u.box(0,-.085,-.128,.05,.012,.01,5904928),u.shape("cyl",0,.17,.01,.1,.08,.1,10489888),u.shape("cyl",0,.145,.01,.102,.02,.102,14200912);let f=new Ht;f.position.set(0,1.56,0),f.add(u.mesh(n)),a.add(f);let d=new Lt({color:16724016,toneMapped:!1,transparent:!0,opacity:0}),_=new Ht;for(let A of[-1,1]){let m=new ft(new qt(.018,.01),d);m.position.set(A*.045,.03,-.145),m.rotation.y=Math.PI,_.add(m)}f.add(_);let v=new Mi(16724032,0,3.2,1.6);return v.position.set(0,1.1,-.4),e.add(v),e.userData={body:t,torso:a,head:f,armL:l,armR:c,legs:s,eyeMat:d,glow:v,pose:"stand",sitK:0},e}function Rc(n,e,t,i,s=0,r=0,a=0){let o=n.userData,l=Math.sin(e*2.1)*.02*(1-i);o.body.position.y=.06+l-i*.42,o.legs.rotation.x=-i*1.2,o.legs.position.set(0,i*.48,-i*.3),o.torso.rotation.x=t*.18+i*.05,o.armL.rotation.x=-a*1.3+Math.sin(e*1.3)*.04,o.armR.rotation.x=-a*1.4+.1,o.armL.rotation.z=.08,o.armR.rotation.z=-.08,o.head.rotation.set(r+Math.sin(e*.7)*.03,s,Math.sin(e*.5)*.06+(t>.5?.12:0))}var rl=F,Zi=(n,e,t)=>new rl(n,e,t),Cc=1.58,$i=.28,fx=2.6,dx=4.5,Pc=3,ir=["look","pick","stand","walk","sit","done"],ea=(n,e)=>n.replace(/\{(\w+)\}/g,(t,i)=>{var s;return(s=e[i])!=null?s:""}),$u=n=>String(n).padStart(2,"0");function Ju({scene:n,camera:e,sfx:t,ui:i,text:s,lowSpec:r=!1,seed:a=0}){let o=()=>s(),l=(T,...P)=>{t&&typeof t[T]=="function"&&t[T](...P)},c=a?js(a):Math.random,u=Yu(r,a||1+Math.floor(Math.random()*99999)),f=u.floors;for(let T=1;T<=10;T++)n.add(f[T].group);n.add(u.outside,u.shell,e);let d=new Rr(16769744,1707024,.35);n.add(d);let _=[];for(let T=0;T<(r?4:6);T++){let P=new Mi(16777215,0,12,1.5);n.add(P),_.push(P)}let v=new Mi(16777215,0,18,1.3);n.add(v);let A=new Mi(16773856,0,10,1.2);n.add(A),n.fog=new _r(656904,.03),n.background=new Be(328454);let m=Zu();n.add(m),m.visible=!1;let g=(()=>{let T=document.createElement("canvas");T.width=64,T.height=64;let P=T.getContext("2d");return P.fillStyle="#000",P.beginPath(),P.ellipse(32,22,11,14,0,0,Math.PI*2),P.fill(),P.fillRect(27,30,10,8),P.beginPath(),P.ellipse(32,60,26,22,0,Math.PI,0),P.fill(),P.fillRect(22,6,20,6),new Wn(T)})(),S=new ft(new qt(1,1),new Lt({map:g,transparent:!0,opacity:.85,color:0,depthWrite:!1,toneMapped:!1}));S.visible=!1,S.rotation.y=Math.PI,S.renderOrder=3,n.add(S);let h={mode:"title",floor:10,t:0,time:0,pos:Zi(0,0,0),yaw:Math.PI,pitch:0,eye:Zi(0,0,0),bob:0,moving:0,running:!1,seat:null,lastSeat:null,stress:0,relief:0,inv:[],flags:{},code:"",typed:"",deadT:0,endT:0,fadeT:0,pending:null,shake:0,flash:0,flashCol:new Be(1,.1,.1),stats:{deaths:0,caught:0,pop:0,hides:0,watched:new Set,stared:0},watchT:{},relax:!1,shakeOn:!0,tut:null,queue:[],sinceSay:99,lookAtHer:0,curtainT:-1},b=new Set,R=T=>b.has(T)?!1:(b.add(T),!0),w=(T,P=5200)=>{i.say(T,P),h.sinceSay=0},x=(T,P)=>h.queue.push({t:h.t+T,fn:P}),E=f[10].startSeat;h.code=$u(E.letter.charCodeAt(0)-64)+$u(E.no);let p={floor:0,state:"off",pos:Zi(0,0,0),yaw:0,path:null,pathT:0,goal:null,seen:Zi(0,0,0),lostT:0,idleT:0,returnT:0,seat:null,sitK:0,sitT:0,fake:!1,speed:0,moveK:0,seekN:{},stunT:0,lookYaw:0,reach:0,firstChase:!0},I=new rl,U=new rl,B=new rl,q=new Rn(0,0,0,"YXZ"),D=()=>f[h.floor],H=T=>T._all||(T._all=T.walls.concat(T.low)),J=T=>{T._all=null};function X(T,P){let k=H(T);for(let K=0;K<3;K++)for(let se of k){let ce=Math.max(se.x0,Math.min(se.x1,P.x)),Qe=Math.max(se.z0,Math.min(se.z1,P.z)),et=P.x-ce,ze=P.z-Qe,nt=et*et+ze*ze;if(nt<$i*$i)if(nt<1e-8){let rt=[P.x-se.x0,se.x1-P.x,P.z-se.z0,se.z1-P.z],Pe=Math.min(...rt),Xe=rt.indexOf(Pe);Xe===0?P.x=se.x0-$i:Xe===1?P.x=se.x1+$i:Xe===2?P.z=se.z0-$i:P.z=se.z1+$i}else{let rt=Math.sqrt(nt);P.x=ce+et/rt*$i,P.z=Qe+ze/rt*$i}}P.x=Math.max(-15.7,Math.min(15.7,P.x)),P.z=Math.max(-11.7,Math.min(11.7,P.z))}let re=(T,P,k)=>{let K=T.baseLit;for(let se of T.lit)P>=se.x0&&P<=se.x1&&k>=se.z0&&k<=se.z1&&(K=se.v);return T.dark&&!h.flags.power&&(K=0),K},Y=(T,P,k,K,se)=>!nr(T.walls,P,k,K,se,0),ne=(T,P,k)=>T.theaters.find(K=>P>K.x0&&P<K.x1&&k>K.zb&&k<K.zf)||null,ie=T=>T&&(T.id!==3||h.flags.loaded),Ae=()=>h.floor<=2?[1,2]:[h.floor];function He(T){for(let P=1;P<=10;P++)f[P].group.visible=T.includes(P)}function Q(T){for(let P=1;P<=10;P++){let k=f[P];k.cutMesh&&(k.cutMesh.visible=!T);for(let K of k.cutMeshes)K.visible=!T;for(let K of k.theaters)K.audience.visible=T||K.id===3&&h.flags.loaded}u.shell.visible=T}function Me(T){let k=f[T].dark&&!h.flags.power;d.intensity=k?.16:T===7?.5:.75,n.fog.density=k?.07:T===7?.05:.03,n.fog.color.set(k?131844:656904),u.outside.position.y=0}function we(T,P,k=!1){let K=h.floor;h.floor=T;let se=f[T];He(Ae()),Me(T),P&&(h.pos.set(P.x,se.y0+se.heightAt(P.x,P.z),P.z),h.yaw=P.yaw,h.pitch=0,h.eye.set(P.x,h.pos.y+Cc,P.z)),k||(i.toast(T+"F",o().floors[T]),Fe(T),be(T,K))}function Oe(T,P,k="stairs"){h.mode!=="fade"&&(h.mode="fade",h.fadeT=0,i.fade(!0),l(k),h.pending=()=>{h.seat&&(h.seat=null),we(T,P),h.mode="walk",i.fade(!1)})}function be(T){let P=o().s;T===9&&R("e9")&&x(1.5,()=>w(P.e9,6500)),T===8&&R("e8")&&x(1.2,()=>w(P.e8,6e3)),T===7&&R("e7")&&x(1.2,()=>w(P.e7,6e3)),T===6&&R("e6")&&x(1.2,()=>w(P.e6,6e3)),T===5&&R("e5")&&x(.8,()=>w(P.e5,6500)),T===4&&R("e4")&&x(1.2,()=>w(P.e4,6e3)),T===3&&R("e3")&&x(1.2,()=>w(P.e3,6500)),T===2&&R("e2")&&x(.6,()=>w(P.e2,5e3)),T===1&&R("e1")&&x(.5,()=>w(P.e1,6e3))}function Ne(T,P,k,K=0){let se=f[T];p.floor=T,p.pos.set(P,se.y0+se.heightAt(P,k),k),p.yaw=K,p.path=null,p.sitK=0,p.seat=null}function St(T,P=12){let k=T.nav;if(!k.length)return null;let K=k.filter(ce=>Math.hypot(ce.x-h.pos.x,ce.z-h.pos.z)>P),se=K.length?K:k;return se[Math.floor(c()*se.length)]}function Fe(T){if(p.state="off",p.fake=!1,p.stunT=0,T>=9)return;let P=f[T];if(T===8){if(h.flags.hid8){p.state="off";return}Ne(8,-12.5,-8,-Math.PI/2),p.state="idle",p.idleTo=6;return}if(T===7){p.state="away",p.returnT=16,p.floor=7;return}if(T===6){if(!We("fuse")&&!h.flags.fuseUsed){let k=P.theaters[0],K=k.rows[5].seats[k.rows[5].seats.length-2];Ne(6,K.x,K.z,Math.PI),p.seat=K,p.sitK=1,p.state="fake",p.fake=!0;return}p.state="away",p.returnT=10,p.floor=6;return}if(T===5){Ne(5,-9,-10.6,0),p.state="patrol",p.idleT=2;return}if(T===4){p.floor=4,p.state=h.flags.keyTaken?"away":"wait",p.returnT=12;return}if(T===3){if(p.floor=3,!h.flags.loaded){p.state="wait";return}p.state="away",p.returnT=10;return}if(T===2){p.floor=2,p.state="away",p.returnT=3.5,p.hunt=!0;return}if(T===1){if(p.floor===2&&(p.state==="hunt"||p.state==="chase"))return;p.floor=2,p.state="away",p.returnT=4,p.hunt=!0}}function ct(){let T=f[p.floor];if(p.floor===2&&h.floor<=2){if(Math.hypot(h.pos.x-12.9,h.pos.z-10)>3.5)Ne(2,12.9,10,Math.PI/2);else{let K=St(T,9);Ne(2,K.x,K.z)}p.state="hunt",l("appear");return}if(p.floor===1){let k=St(T,11);Ne(1,k.x,k.z),p.state="hunt";return}let P=T.arrive||T.elevatorAt;if(P&&Math.hypot(h.pos.x-P.x,h.pos.z-P.z)>7)Ne(p.floor,P.x,P.z,P.yaw);else{let k=St(T,10);if(!k)return;Ne(p.floor,k.x,k.z)}p.state="patrol",p.idleT=1.5,l("appear")}function Re(T,P,k,K,se){let ce=T.nav,Qe=H(T),et=(gt,wn)=>{let bt=-1,yn=1e9;for(let $t=0;$t<ce.length;$t++){let Fn=Math.hypot(ce[$t].x-gt,ce[$t].z-wn);Fn<yn&&!nr(Qe,gt,wn,ce[$t].x,ce[$t].z,.22)&&(yn=Fn,bt=$t)}if(bt<0)for(let $t=0;$t<ce.length;$t++){let Fn=Math.hypot(ce[$t].x-gt,ce[$t].z-wn);Fn<yn&&(yn=Fn,bt=$t)}return bt},ze=et(P,k),nt=et(K,se);if(ze<0||nt<0)return[];let rt=new Array(ce.length).fill(1/0),Pe=new Array(ce.length).fill(-1),Xe=new Array(ce.length).fill(!1);for(rt[ze]=0;;){let gt=-1,wn=1/0;for(let bt=0;bt<ce.length;bt++)!Xe[bt]&&rt[bt]<wn&&(wn=rt[bt],gt=bt);if(gt<0||gt===nt)break;Xe[gt]=!0;for(let bt of ce[gt].links)rt[gt]+bt.d<rt[bt.j]&&(rt[bt.j]=rt[gt]+bt.d,Pe[bt.j]=gt)}let Vt=[];for(let gt=nt;gt>=0&&(Vt.unshift({x:ce[gt].x,z:ce[gt].z}),gt!==ze);gt=Pe[gt]);return Vt.push({x:K,z:se}),Vt}function Se(T,P,k,K,se=!1){let ce=f[p.floor],Qe=T,et=P;if(!se&&nr(H(ce),p.pos.x,p.pos.z,T,P,.26)){for(p.pathT-=K,(!p.path||p.pathT<=0||!p.goal||Math.hypot(p.goal.x-T,p.goal.z-P)>1.2)&&(p.path=Re(ce,p.pos.x,p.pos.z,T,P),p.pathT=.6,p.goal={x:T,z:P});p.path.length>1&&(Math.hypot(p.path[0].x-p.pos.x,p.path[0].z-p.pos.z)<.35||!nr(H(ce),p.pos.x,p.pos.z,p.path[1].x,p.path[1].z,.26));)p.path.shift();p.path.length&&(Qe=p.path[0].x,et=p.path[0].z)}else p.path=null;let ze=Qe-p.pos.x,nt=et-p.pos.z,rt=Math.hypot(ze,nt);if(rt>.001){let gt=Math.min(rt,k*K);p.pos.x+=ze/rt*gt,p.pos.z+=nt/rt*gt;let bt=Math.atan2(-ze,-nt)-p.yaw;if(bt=Math.atan2(Math.sin(bt),Math.cos(bt)),p.yaw+=bt*Math.min(1,K*6),!se){let yn={x:p.pos.x,z:p.pos.z};ht(ce,yn),p.pos.x=yn.x,p.pos.z=yn.z}}p.moveK=Mt(p.moveK,k>2?1:.4,Math.min(1,K*3));let Xe=f[p.floor].heightAt(p.pos.x,p.pos.z);p.floor===2&&Xe<-3?p.floor=1:p.floor===1&&Xe>3&&(p.floor=2);let Vt=f[p.floor];return p.pos.y=Mt(p.pos.y,Vt.y0+Vt.heightAt(p.pos.x,p.pos.z),Math.min(1,K*10)),Math.hypot(T-p.pos.x,P-p.pos.z)}function ht(T,P){for(let k of T.walls){let K=Math.max(k.x0,Math.min(k.x1,P.x)),se=Math.max(k.z0,Math.min(k.z1,P.z)),ce=P.x-K,Qe=P.z-se,et=Math.hypot(ce,Qe);et<.22&&et>1e-6&&(P.x=K+ce/et*.22,P.z=se+Qe/et*.22)}}let vt=()=>p.floor===h.floor||p.floor<=2&&h.floor<=2,Dt=()=>h.mode==="sit"&&h.seat&&h.seat.th&&ie(h.seat.th);function pt(T){let P=T.th;if(!P)return null;if(T.row===0)return{stand:!0,x:T.x,z:P.r0-.6,th:P};let k=P.rows[T.row-1],K=null,se=9;for(let ce of k.seats){let Qe=Math.abs(ce.x-T.x);Qe<se&&(se=Qe,K=ce)}return K}function Gt(T,P){let k=(T.x1-T.x0)/2;return P<T.cx?T.cx-k+1.2:T.cx+k-1.2}function Rt(){if(h.relax){p.state="away",p.returnT=10,m.visible=!1;return}if(h.stress=Math.min(100,h.stress+38),h.stats.caught++,h.flash=.75,h.flashCol.set(.8,.05,.05),h.shake=1,l("grab"),w(o().s.caught,3200),h.mode==="sit"&&an(!0),p.hunt&&h.floor<=2){let T=St(f[p.floor],10);T&&Ne(p.floor,T.x,T.z),p.stunT=2.5}else p.state="away",p.returnT=12}function Bt(){h.relax||(p.state!=="chase"&&l("spotted"),p.state="chase",p.lostT=0,p.firstChase&&(p.firstChase=!1,w(o().s.run,4500),x(4.6,()=>w(o().s.hide,6e3))))}function _n(T){let P=f[p.floor]||D();if(p.state==="off"||p.state==="wait"){m.visible=!1;return}if(p.state==="away"){m.visible=!1,vt()&&(p.returnT-=T,p.returnT<=0&&ct());return}if(m.visible=vt(),!vt())return;let k=h.pos.x-p.pos.x,K=h.pos.z-p.pos.z,se=Math.hypot(k,K),ce=Math.abs(h.pos.y-p.pos.y),Qe=se<13&&ce<2&&p.floor===h.floor&&Y(P,p.pos.x,p.pos.z,h.pos.x,h.pos.z),et=Dt();if(p.reach=Mt(p.reach,0,Math.min(1,T*3)),p.stunT>0){p.stunT-=T,p.sitK=Mt(p.sitK,0,T*4);return}if(et&&["patrol","idle","chase","search"].includes(p.state)&&p.floor===h.floor&&(p.floor===8||(p.seekN[p.floor]||0)<3)&&!(p.state==="chase"&&se<3.2&&Qe)){let ze=pt(h.seat);ze&&(p.state="seek",p.target=ze,p.seekN[p.floor]=(p.seekN[p.floor]||0)+1,p.seekStage=0,p.path=null)}switch(p.state){case"idle":{if(p.yaw=Mt(p.yaw,Math.atan2(-k,-K),Math.min(1,T*1.5)),Qe&&se<10){Bt(),h.relax&&(p.state="patrol");break}p.idleTo>0&&(p.idleTo-=T,p.idleTo<=0&&(p.state="patrol",p.goal=null,p.idleT=0));break}case"fake":{if(p.sitK=1,h.relax)break;(se<2.3&&ce<1.5||h.flags.fuseTaken&&p.floor===6)&&(p.state="rise",p.riseT=0,l("rise"),w(o().s.rise,3500));break}case"rise":{if(p.riseT+=T,p.sitK=Mt(p.sitK,0,Math.min(1,T*3)),p.yaw=Mt(p.yaw,Math.atan2(-k,-K),Math.min(1,T*3)),p.riseT>1.1)if(p.seat){let ze=Gt(p.seat.th,p.seat.x);p.exitTo={x:ze,z:p.seat.z},p.state="exitRow"}else Bt();break}case"exitRow":{Se(p.exitTo.x,p.exitTo.z,2.4,T,!0)<.2&&(p.seat=null,Bt(),h.relax&&(p.state="patrol"));break}case"patrol":{if(Qe&&!et&&(se<10||h.running&&se<12)&&(Bt(),!h.relax))break;if(!h.relax&&h.running&&se<8&&p.floor===h.floor){p.seen.copy(h.pos),p.state="search";break}if(p.idleT>0){p.idleT-=T,p.moveK=Mt(p.moveK,0,T*3);break}if(!p.goal||p.patrolDone){let nt=P.nav,rt=null;for(let Pe=0;Pe<6;Pe++){let Xe=nt[Math.floor(c()*nt.length)];(!rt||Math.hypot(Xe.x-h.pos.x,Xe.z-h.pos.z)<Math.hypot(rt.x-h.pos.x,rt.z-h.pos.z))&&(rt=Xe)}p.goal={x:rt.x,z:rt.z},p.patrolDone=!1,p.path=null}let ze=h.relax?1:1.3;if(h.relax&&se<4){p.yaw=Mt(p.yaw,Math.atan2(-k,-K),T*2);break}Se(p.goal.x,p.goal.z,ze,T)<.4&&(p.patrolDone=!0,p.idleT=1+c()*2);break}case"chase":{if(Qe?(p.seen.copy(h.pos),p.lostT=0):p.lostT+=T,p.lostT>3.5){p.state="search";break}let ze=p.floor<=2?2.5:2.75;Se(p.seen.x,p.seen.z,ze,T),se<.78&&ce<1.3&&Rt();break}case"search":{if(Qe&&!et&&se<11){Bt();break}Se(p.seen.x,p.seen.z,1.8,T)<.5&&(p.state="patrol",p.goal=null,p.idleT=2);break}case"hunt":{let ze=h.pos.x,nt=h.pos.z;if(p.floor!==h.floor&&(p.floor===2?(ze=0,nt=-7.5):(ze=0,nt=.6)),h.relax){if(se<5){p.yaw=Mt(p.yaw,Math.atan2(-k,-K),T*2);break}Se(ze,nt,1.4,T);break}Se(ze,nt,p.floor===2&&h.floor===2?2.45:2.35,T),se<.78&&ce<1.3&&Rt();break}case"seek":{if(!et){h.relax?p.state="patrol":Bt();break}let ze=p.target,nt=h.seat.th;if(p.seekStage===0){let rt=Gt(nt,ze.x);Se(rt,ze.z,1.6,T)<.4&&(p.seekStage=1)}else p.seekStage===1?Se(ze.x,ze.z,1,T,!0)<.06&&(p.seekStage=2,p.sitT=0,p.yaw=Math.PI,l("sitBehind"),w(o().s.behind,5e3)):(p.sitT+=T,ze.stand||(p.sitK=Mt(p.sitK,1,Math.min(1,T*3))),p.yaw=Mt(p.yaw,Math.PI,T*3),p.sitT>8&&(p.state="leave",p.exitTo={x:Gt(nt,ze.x),z:ze.z},l("rise"),h.stats.hides++,p.floor===8&&(h.flags.hid8=!0),x(1.5,()=>w(o().s.gone,4500))));break}case"leave":{if(p.sitK=Mt(p.sitK,0,Math.min(1,T*3)),Se(p.exitTo.x,p.exitTo.z,1.4,T,!0)<.2){let nt=P.arrive||{x:0,z:-8};(Se(nt.x,nt.z,1.6,T)<.5||(p.leaveT=(p.leaveT||0)+T)>9)&&(p.leaveT=0,p.floor===8?p.state="off":(p.state="away",p.returnT=22))}break}}}function vn(){if(S.visible=!1,!m.visible||!vt())return;let T=f[p.floor],P=ne(T,p.pos.x,p.pos.z);if(!P||!ie(P))return;let k=Zi(p.pos.x,p.pos.y+1.55-p.sitK*.42,p.pos.z),K=P.win,se=P.scrZ-.06-K.z,ce=k.z-K.z;if(ce<=.5||ce>=se)return;let Qe=se/ce,et=K.clone().add(k.clone().sub(K).multiplyScalar(Qe));if(Math.abs(et.x-P.cx)>P.sw/2+.3||Math.abs(et.y-P.scrY)>P.sh/2+.3)return;let ze=.5*Qe;S.position.set(et.x,et.y-ze*.25,P.scrZ-.05),S.scale.set(ze,ze,1),S.visible=!0}function O(T){h.mode="sit",h.seat=T,h.lastSeat=T,h.yaw=T.yaw,h.pitch=-.02,l("seat"),h.tut&&ir[h.tut.i]==="sit"&&Z(),T.th&&R("firstTheatreSit")?x(.8,()=>w(o().s.sitTheatre,5500)):T.bench&&R("firstBench")&&x(.6,()=>w(o().s.sitBench,4500))}function an(T=!1){let P=h.seat;if(!P)return;let k,K;P.th?(k=Gt(P.th,P.x),K=P.z):(k=P.x-Math.sin(P.yaw)*.75,K=P.z-Math.cos(P.yaw)*.75);let se=f[P.f];h.pos.set(k,se.y0+se.heightAt(k,K),K),h.seat=null,h.mode="walk",T||l("seat"),p.state==="seek"&&p.seekStage===2&&!h.relax&&x(.15,()=>{(p.state==="seek"||p.state==="chase")&&Rt()})}let We=T=>h.inv.includes(T),yt=T=>{let P=h.inv.indexOf(T);P>=0&&h.inv.splice(P,1)};function _e(T){let P=o();if(T.kind==="popcorn"&&h.inv.length>=Pc){T.taken=!0,T.mesh.visible=!1,Nt(!0);return}if(h.inv.length>=Pc){w(P.s.full,3500),l("nope");return}T.taken=!0,T.mesh.visible=!1,h.inv.push(T.kind),l("pick"),T.kind==="stub"?(w(ea(P.s.stub,{f:"10",r:E.letter,n:E.no}),8e3),h.tut&&ir[h.tut.i]==="pick"&&Z()):T.kind==="popcorn"?R("popTip")?w(P.s.popTip,5e3):w(P.item.popcorn,2e3):T.kind==="can"?w(P.s.can,6e3):T.kind==="fuse"?(h.flags.fuseTaken=!0,w(P.s.fuse,5e3)):T.kind==="key"&&(h.flags.keyTaken=!0,w(P.s.key,4500),Ge())}function Nt(T=!1){if(!T){if(!We("popcorn"))return;yt("popcorn")}h.relief+=40,h.stats.pop++,l("munch"),w(o().s.eat,2500)}function Ge(){if(h.floor!==4||h.relax){h.floor===4&&(Ne(4,0,10.4,0),p.state="patrol",p.idleT=3);return}Ne(4,0,10.6,0),p.state="idle",p.idleTo=0,l("appear"),x(1.2,()=>{p.state==="idle"&&Bt()})}function Ye(T){let P=o(),k=D();if(T==="stairs"){let K=C(k.f);if(K){w(K,4500),l("nope");return}k.f===10&&We("stub")&&(yt("stub"),h.flags.stubGone=!0,w(P.s.torn,3e3));let se=k.f-1;Oe(se,f[se].arrive);return}if(T==="elevator"){if(k.f===5){if(!h.flags.power){w(P.s.elevOff,3500),l("nope");return}if(We("fuse")){w(P.s.fuseFirst,3500);return}Oe(4,f[4].elevatorAt,"elevator")}else w(P.s.elevUp,3e3);return}if(T==="breaker"){if(h.flags.power){w(P.s.breakerDone,2500);return}if(!We("fuse")){w(P.s.breakerNo,4e3),l("nope");return}yt("fuse"),h.flags.fuseUsed=!0,l("clunk"),x(.8,()=>{h.flags.power=!0,l("powerOn"),f[5].elevatorLamp.material.color.set(4259696),Me(5),w(P.s.power,5e3),h.relief+=15});return}if(T==="boothDoor"){let K=k.doors.booth;if(K.open)return;if(!We("key")){w(P.s.boothLocked,3500),l("nope");return}yt("key"),K.open=!0,k.walls.splice(k.walls.indexOf(K.box),1),J(k),l("unlock"),w(P.s.boothOpen,3500);return}if(T==="projector"){if(h.flags.loaded){w(P.s.projOn,3e3);return}if(!We("can")){w(P.s.projNo,4e3),l("nope");return}yt("can"),h.flags.loaded=!0,k.loadedCan.visible=!0,l("projector"),k.grand.audience.visible=!0,w(P.s.projStart,6e3),h.curtainT=0;let K=k.grand,se=K.rows[6],ce=se.seats[se.seats.length-3];h.relax||(Ne(3,ce.x,ce.z,Math.PI),p.seat=ce,p.sitK=1,p.state="fake",p.fake=!0);return}if(T==="backstairs"){if(!h.flags.curtain){w(P.s.backShut,3e3);return}Oe(2,f[2].arrive);return}}function C(T){let P=o().s;return T===10&&!We("stub")&&!h.flags.stubGone?P.gate10:T===8&&!h.flags.hid8?P.gate8:T===5?P.gate5:T===3?P.gate3:T===7&&!We("can")&&!h.flags.loaded?P.gate7:T===6&&!We("fuse")&&!h.flags.fuseUsed?P.gate6:T===4&&!We("key")&&!h.flags.boothOpen&&!f[3].doors.booth.open?P.gate4:null}function y(T){!f[1].keypad||h.flags.exit||(l("beep"),T==="C"?h.typed="":T==="OK"?h.typed===h.code?ae():(l("buzz"),w(o().s.wrong,3e3),h.typed=""):h.typed.length<4&&(h.typed+=T),z())}function z(){let T=f[1].keypad;if(!T)return;let P=T.disp.cv.getContext("2d");P.fillStyle="#081208",P.fillRect(0,0,128,32),P.fillStyle=h.flags.exit?"#60ff90":"#40e070",P.font="bold 22px monospace",P.textAlign="center",P.textBaseline="middle",P.fillText(h.flags.exit?"OPEN":(h.typed+"____").slice(0,4).split("").join(" "),64,17),T.disp.tex.needsUpdate=!0}function ae(){h.flags.exit=!0,z();let T=f[1].doors.exit;T.open=!0,f[1].walls.splice(f[1].walls.indexOf(T.box),1),J(f[1]),l("exitOpen"),h.flash=.5,h.flashCol.set(1,1,.95),p.state="bow",x(1.6,()=>{h.mode="end",h.endT=0,i.fade(!0)}),x(3.2,()=>{ee(),i.fade(!1)})}function te(){let T=[];for(let P of Ae()){let k=f[P];for(let K of k.items)K.taken||T.push({kind:"item",it:K,p:K.p,r:K.kind==="popcorn"?.26:.2});for(let K of k.uses)T.push({kind:"use",id:K.id,p:K.p,r:K.r});if(k.keypad&&!h.flags.exit)for(let K of k.keypad.keys)T.push({kind:"key",key:K,p:K.p,r:.034,max:1.3})}return T}function he(){let T=I,P=U,k=null,K=2.5;for(let Qe of te()){let et=B.copy(Qe.p).sub(T),ze=et.dot(P);if(ze<=.05||ze>Math.min(K,Qe.max||9))continue;et.addScaledVector(P,-ze).length()<Qe.r&&(k=Qe,K=ze)}if(k||h.mode!=="walk")return k;let se=null,ce=3;for(let Qe of Ae())for(let et of f[Qe].seats){if(p.seat===et&&m.visible)continue;let ze=B.set(et.p.x,et.p.y-.55,et.p.z).sub(T),nt=ze.dot(P);if(nt<=.3||nt>ce)continue;ze.addScaledVector(P,-nt).length()<.34&&(se=et,ce=nt)}return se?{kind:"seat",seat:se}:null}function me(T){let P=o(),k=P.p;if(T.kind==="seat")return T.seat.th?ea(k.sitTh,{r:T.seat.letter,n:T.seat.no}):k.sitBench;if(T.kind==="item")return T.it.kind==="popcorn"&&h.inv.length>=Pc?k.eatNow:ea(k.pick,{n:P.item[T.it.kind]});if(T.kind==="key")return ea(k.key,{k:T.key.l==="C"?P.clear:T.key.l});let K=T.id,se=D();return K==="stairs"?k.stairs:K==="elevator"?se.f===5?h.flags.power?k.elevGo:k.elevOff:k.elevator:K==="breaker"?h.flags.power?k.breakerOn:We("fuse")?k.breakerFuse:k.breaker:K==="boothDoor"?se.doors.booth.open?null:We("key")?k.unlock:k.locked:K==="projector"?h.flags.loaded?k.projOn:We("can")?k.load:k.projector:K==="backstairs"&&h.flags.curtain?k.backstairs:null}function Z(){let T=h.tut;T.i++,T.a=0,T.t=0,l("tutTick")}function j(T,P){let k=h.tut;if(!k)return;k.t+=T;let K=ir[k.i];K==="look"?(k.a+=Math.abs(P.dYaw||0)+Math.abs(P.dPitch||0),k.a>1&&k.t>1.2&&Z()):K==="pick"?We("stub")&&Z():K==="stand"?h.mode==="walk"&&Z():K==="walk"?(k.a+=Math.min(1,Math.hypot(P.mx||0,P.mz||0))*T,k.a>1&&Z()):K==="sit"?k.t>30&&Z():k.t>7&&(h.tut=null),h.tut&&h.floor<9&&(h.tut=null)}function de(){h.mode="dead",h.deadT=0,h.stats.deaths++,l("fin"),i.fin(!0),h.seat&&(h.seat=null)}function L(){let T=h.lastSeat||E;h.stress=32,h.relief=0,we(T.f,{x:T.x,z:T.z,yaw:T.yaw},T.f===h.floor),T.f===h.floor&&Fe(T.f),O(T),h.eye.copy(T.p),p.state!=="off"&&p.state!=="wait"&&p.state!=="fake"&&(p.state="away",p.returnT=p.hunt?5:14),p.floor<=2&&T.f<=2&&(p.state="away",p.returnT=5,p.floor=2),i.fin(!1),w(o().s.again,4e3)}function ee(){h.mode="end",h.endT=0;for(let T=1;T<=10;T++)for(let P of f[T].theaters)P.reel.unload();He([1,2,3,4,5,6,7,8,9,10]),Q(!0);for(let T=1;T<=10;T++)for(let P of f[T].theaters)P.beam.visible=!0;Ne(1,-15.2,9.7,-Math.PI/2),p.state="bow",m.visible=!0,d.intensity=.6,n.fog.density=.004,n.fog.color.set(328454),x(9,()=>i.ending($()))}function $(){let T=["moon","hotel","manoir","nosferatu"];return{time:h.time,deaths:h.stats.deaths,caught:h.stats.caught,pop:h.stats.pop,hides:h.stats.hides,films:T.filter(P=>h.stats.watched.has(P)),code:h.code,seat:E.letter+"-"+E.no}}function pe(){let T=o().hint,P=h.floor;return P===10?We("stub")?T.f10b:T.f10:P===9?T.f9:P===8?h.flags.hid8?T.down:T.f8:P===7?We("can")?T.down:T.f7:P===6?We("fuse")?T.down:T.f6:P===5?h.flags.power?T.f5b:We("fuse")?T.f5a:T.f5:P===4?We("key")?T.down:T.f4:P===3?f[3].doors.booth.open?h.flags.loaded?h.flags.curtain?T.f3d:T.f3c:T.f3b:T.f3a:P===2?T.f2:ea(T.f1,{r:E.letter,n:E.no})}function le(){h.mode="walk",h.time=0,Q(!1),we(10,{x:E.x,z:E.z,yaw:Math.PI},!0),i.toast("10F",o().floors[10]),b.add("firstTheatreSit"),O(E),h.eye.copy(E.p),h.stress=18,x(.8,()=>w(o().s.intro,7500)),x(9,()=>{h.mode==="sit"&&w(o().s.sitTheatre,5500)}),h.tut={i:0,a:0,t:0},z(),l("wake")}let fe=[],Ce=0;function je(T,P={}){h.t+=T;for(let Pe=h.queue.length-1;Pe>=0;Pe--)if(h.t>=h.queue[Pe].t){let Xe=h.queue[Pe];h.queue.splice(Pe,1),Xe.fn()}if(h.sinceSay+=T,h.mode==="title"){mt(T);return}h.mode!=="end"&&(h.time+=T);let k=D();if((h.mode==="walk"||h.mode==="sit")&&(h.yaw-=P.dYaw||0,h.pitch=Math.max(-1.35,Math.min(1.35,h.pitch-(P.dPitch||0)))),j(T,P),h.mode==="fade"&&(h.fadeT+=T,h.fadeT>.85&&h.pending)){let Pe=h.pending;h.pending=null,Pe()}if(h.running=!1,h.mode==="walk"){let Pe=P.mx||0,Xe=P.mz||0,Vt=Math.hypot(Pe,Xe);Vt>1&&(Pe/=Vt,Xe/=Vt),h.running=!!P.run&&Vt>.3;let gt=(h.running?dx:fx)*(h.stress>85?.88:1),wn=Zi(-Math.sin(h.yaw),0,-Math.cos(h.yaw)),bt=Zi(Math.cos(h.yaw),0,-Math.sin(h.yaw)),yn={x:h.pos.x+(wn.x*Xe+bt.x*Pe)*gt*T,z:h.pos.z+(wn.z*Xe+bt.z*Pe)*gt*T};X(k,yn),h.pos.x=yn.x,h.pos.z=yn.z,h.moving=Math.min(1,Math.hypot(Pe,Xe)),h.bob+=h.moving*T*(h.running?13:9);let $t=k.heightAt(h.pos.x,h.pos.z);h.floor===2&&$t<-3?(we(1,null,!0),R("enter1")&&(i.toast("1F",o().floors[1]),be(1),Fe(1))):h.floor===1&&$t>3&&we(2,null,!0);let Fn=D();h.pos.y=Mt(h.pos.y,Fn.y0+Fn.heightAt(h.pos.x,h.pos.z),Math.min(1,T*14))}oe(T),_n(T),h.mode==="dead"&&(h.deadT+=T,h.deadT>3.4&&L());let K;if(h.mode==="sit"&&h.seat?K=h.seat.p:h.mode==="end"?K=null:K=B.set(h.pos.x,h.pos.y+Cc+Math.sin(h.bob)*.035*h.moving,h.pos.z),K&&h.eye.lerp(K,Math.min(1,T*(h.mode==="sit"?6:16))),h.mode==="dead"&&(h.eye.y=Mt(h.eye.y,h.pos.y+.6,T*1.2)),h.mode==="end")Ft(T);else{if(q.set(h.pitch,h.yaw,h.mode==="dead"?Math.min(.5,h.deadT*.3):0,"YXZ"),e.quaternion.setFromEuler(q),I.copy(h.eye),h.shake>0&&h.shakeOn){let Pe=h.shake*.05;I.add(Zi((Math.random()-.5)*Pe,(Math.random()-.5)*Pe,(Math.random()-.5)*Pe))}e.position.copy(I)}if(h.shake=Math.max(0,h.shake-T*1.4),U.set(0,0,-1).applyQuaternion(e.quaternion),m.visible){m.position.copy(p.pos),m.rotation.y=p.yaw;let Xe=Math.atan2(-(I.x-p.pos.x),-(I.z-p.pos.z))-p.yaw;Xe=Math.atan2(Math.sin(Xe),Math.cos(Xe)),Xe=Math.max(-1.1,Math.min(1.1,Xe)),p.lookYaw=Mt(p.lookYaw,p.state==="seek"&&p.seekStage===2?0:Xe,Math.min(1,T*3));let Vt=p.state==="chase"||p.state==="hunt";Rc(m,h.t,Vt?1:p.moveK*.5,p.sitK,p.lookYaw,p.state==="bow"?.5:0,Vt?.5+.3*Math.sin(h.t*3):p.reach),p.state==="bow"&&(m.userData.torso.rotation.x=.45);let gt=1-hs(re(f[p.floor],p.pos.x,p.pos.z));m.userData.glow.intensity=.5+gt*1.2,m.userData.eyeMat.opacity=gt*(Vt?1:.5)}vn(),ke(T),Ce-=T,Ce<=0&&(Ce=.4,Je());let se=k.dark&&!h.flags.power;if(A.position.copy(I).addScaledVector(U,.8),A.intensity=h.mode==="end"?0:se||h.floor===7?4:1,h.curtainT>=0&&!h.flags.curtain&&(h.curtainT+=T,h.curtainT>12)){h.flags.curtain=!0;let Pe=f[3].doors.curtain;f[3].walls.splice(f[3].walls.indexOf(Pe.box),1),J(f[3]),l("curtain"),h.floor===3&&w(o().s.curtain,5e3);let Xe=f[3].lights.find(Vt=>Vt.i===0);Xe&&(Xe.i=4)}h.flags.curtain&&f[3].doors.curtain.parts.forEach((Pe,Xe)=>{Pe.position.x=Mt(Pe.position.x,-7.4-(3-Xe)*.12,T*1.5),Pe.scale.x=Mt(Pe.scale.x,.4,T*1.5)});{let Pe=f[3].doors.booth;Pe.open&&(Pe.mesh.rotation.y=Mt(Pe.mesh.rotation.y,1.7,T*3))}{let Pe=f[1].doors.exit;Pe.open&&(Pe.mesh.rotation.y=Mt(Pe.mesh.rotation.y,-1.6,T*2.5))}for(let Pe of Ae())for(let Xe of f[Pe].items)Xe.taken||(Xe.mesh.rotation.y+=T*.6,Xe.glint.material.opacity=.5+.3*Math.sin(h.t*3+Xe.p.x),Xe.glint.lookAt(I));let ce=null,Qe=!1,et=null;if(!(h.mode!=="walk"&&h.mode!=="sit")){P.stand&&h.mode==="sit"&&an(),P.eat&&We("popcorn")&&Nt(),P.digit&&h.floor===1&&Math.hypot(h.pos.x+15.8,h.pos.z-7.9)<3&&y(P.digit);let Pe=he();if(Pe){let Xe=me(Pe);Xe&&(ce=Xe,Qe=!0,et="use"),P.use&&Xe&&(Pe.kind==="seat"?O(Pe.seat):Pe.kind==="item"?_e(Pe.it):Pe.kind==="key"?y(Pe.key.l):Ye(Pe.id))}}if(i.prompt(ce,et,Qe),h.flash=Math.max(0,h.flash-T*.9),h.mode==="sit"&&h.seat&&h.seat.th&&ie(h.seat.th)){let Pe=h.seat.th.film;h.watchT[Pe]=(h.watchT[Pe]||0)+T,h.watchT[Pe]>6&&!h.stats.watched.has(Pe)&&h.stats.watched.add(Pe)}let nt=m.visible?Math.hypot(h.pos.x-p.pos.x,h.pos.z-p.pos.z):99;i.hud({mode:h.mode,floor:h.floor,stress:h.stress,inv:h.inv.slice(),canStand:h.mode==="sit",canEat:We("popcorn")&&(h.mode==="walk"||h.mode==="sit"),tut:h.tut?{k:ir[h.tut.i],i:Math.min(h.tut.i+1,ir.length-1),n:ir.length-1}:null,near:m.visible?hs(1-nt/12):0,chase:m.visible&&(p.state==="chase"||p.state==="hunt")});let rt=h.seat&&h.seat.th;l("update",{floor:h.floor,mode:h.mode,stress:h.stress/100,near:m.visible?hs(1-nt/14):0,chase:m.visible&&(p.state==="chase"||p.state==="hunt"),behind:p.state==="seek"&&p.seekStage===2,running:h.running,moving:h.moving,dark:se?1:h.floor===7?.5:0,film:rt&&ie(rt)?fs[rt.film].mood:ne(k,h.pos.x,h.pos.z)&&ie(ne(k,h.pos.x,h.pos.z))?fs[ne(k,h.pos.x,h.pos.z).film].mood+"Far":"none",projector:h.floor===3&&h.flags.loaded?hs(1-Math.hypot(h.pos.x,h.pos.z+5.2)/8):h.floor===7?.25:0})}function oe(T){if(h.mode==="end"||h.mode==="dead"||h.mode==="fade")return;let P=D(),k=0,K=0;if(h.mode==="sit"&&h.seat){let se=h.seat.th;if(se&&ie(se)){let ce=fs[se.film].mood;ce==="calm"?K+=9:ce==="scary"?k+=3.2:K+=1.5}else K+=re(P,h.seat.x,h.seat.z)>.5?5:1.5}else{let se=re(P,h.pos.x,h.pos.z);se>=1?K+=1.4:se<.3?k+=P.dark&&!h.flags.power?2.2:1.2:k+=.25,h.running&&(k+=2.4)}if(m.visible&&vt()){let se=Math.hypot(h.pos.x-p.pos.x,h.pos.z-p.pos.z);se<12&&Y(f[p.floor],p.pos.x,p.pos.z,h.pos.x,h.pos.z)&&(k+=(12-se)*.5),(p.state==="chase"||p.state==="hunt")&&(k+=1.5),p.state==="seek"&&p.seekStage===2&&(k+=4.5,B.set(p.pos.x-I.x,p.pos.y+1.1-I.y,p.pos.z-I.z).normalize().dot(U)>.8?(k+=7,h.lookAtHer+=T,h.lookAtHer>1.2&&R("stare"+p.floor)&&(l("whisper"),h.stats.stared++)):h.lookAtHer=0),p.state==="fake"&&se<5&&(k+=.8)}if(h.relax&&(k*=.5),h.relief>0){let se=Math.min(h.relief,T*30);h.relief-=se,K+=se/T}h.stress=Math.max(0,Math.min(100,h.stress+(k-K)*T)),h.relax&&(h.stress=Math.min(h.stress,90)),h.stress>=100&&h.mode!=="dead"&&de(),h.stress>75&&R("warn75")&&w(o().s.warn,4500)}function ke(T){let P=h.mode==="end"||h.mode==="title"?[]:Ae(),k=null,K=1e9;for(let se=1;se<=10;se++)for(let ce of f[se].theaters){let Qe=P.includes(se)&&ie(ce),et=h.mode==="end"||h.mode==="title"?!0:Qe;if(ce.reel.update(Qe,T),!Qe&&et&&(ce.reel.t+=T,ce.reel.drawT+=T,ce.reel.drawT>.12&&(ce.reel.drawT=0,ce.reel.draw(ce.reel.t),ce.reel.canvasTex.needsUpdate=!0)),ce.screen.material.color.setScalar(ie(ce)||h.mode==="end"||h.mode==="title"?.92:.06),ce.beam.visible=Qe||h.mode==="end"||h.mode==="title",ce.beam.visible&&(ce.beam.material.opacity=.05+ce.reel.lum*.07),Qe){let ze=I.distanceTo(ce.lightPos);ze<K&&(K=ze,k=ce)}}k?(v.position.copy(k.lightPos),v.color.copy(k.reel.col).lerp(new Be(1,.95,.85),.3),v.intensity=5+k.reel.lum*14,v.distance=k.id===3?26:18):v.intensity=0}function Je(){let T=[];if(h.mode==="end"||h.mode==="title"){for(let P=1;P<=10;P++)for(let k of f[P].theaters)T.push({p:k.lightPos,col:k.reel.col,i:6,d:14});for(let P=1;P<=10;P++)f[P].lights[0]&&T.push(f[P].lights[0])}else for(let P of Ae())for(let k of f[P].lights)k.i<=0||f[P].dark&&!h.flags.power&&k.col.g<.9||T.push(k);T.sort((P,k)=>P.p.distanceTo(I)-k.p.distanceTo(I)),_.forEach((P,k)=>{let K=T[k];if(!K){P.intensity=0;return}P.position.copy(K.p),P.color.copy(K.col),P.intensity=K.i*(h.mode==="end"?2:1),P.distance=K.d})}let ve={a:0};function mt(T){ve.set||(ve.set=!0,He([1,2,3,4,5,6,7,8,9,10]),Q(!0),d.intensity=.55,n.fog.density=.004,n.fog.color.set(328454),u.outside.position.y=0),ve.a+=T*.08,e.fov!==30&&(e.fov=30,e.updateProjectionMatrix());let P=e.aspect>1.2,k=25+Math.sin(ve.a*1.3)*3,K=Math.tan(e.fov*Math.PI/360),se=Math.max(16/K,21/(K*e.aspect)),ce=Math.sin(ve.a*2)*.16;e.position.set(Math.sin(ce)*se+(P?-8:0),k+3,-Math.cos(ce)*se),e.lookAt(P?-8:0,k,2),P&&e.rotateY(-.16),I.copy(e.position),ke(T),Ce-=T,Ce<=0&&(Ce=.5,Je())}function Ft(T){h.endT+=T;let P=Ou(0,16,h.endT);e.fov!==32&&(e.fov=Mt(e.fov,32,T*2),e.updateProjectionMatrix());let k=Mt(2.2,34,P),K=Mt(18,130,P),se=Mt(-10,0,P),ce=e.aspect>1.2;e.position.set(se+(ce?-Mt(0,16,P):0),k+Mt(0,4,P),-K),e.lookAt(se+(ce?-Mt(0,16,P):0),Mt(1.8,30,P),0),ce&&e.rotateY(-.18*P),I.copy(e.position),m.visible&&(Rc(m,h.t,0,0,0,.5,0),m.userData.torso.rotation.x=.45)}return{S:h,G:p,step:je,start:le,hint:pe,debug:{W:u,FL:f,G:p,start:E,camPos:I,camDir:U,teleport(T,P,k,K=0){h.seat=null,h.mode="walk",we(T,{x:P,z:k,yaw:K}),h.eye.set(P,h.pos.y+Cc,k)},aim(T){let P=T.clone().sub(h.eye).normalize();h.yaw=Math.atan2(-P.x,-P.z),h.pitch=Math.asin(Math.max(-1,Math.min(1,P.y)))},sit:O,standUp:an,useThing:Ye,pick:_e,pressKey:y,setFloor:we,startEnding:ee,ghostIntro:Fe,placeGhost:Ne,has:We,give(T){We(T)||h.inv.push(T)},flag(T,P=!0){h.flags[T]=P},get target(){return he()},label:T=>me(T),findPath:Re},skipTut:()=>{h.tut=null},setRelax:T=>{h.relax=T},setShake:T=>{h.shakeOn=T},setFilms:T=>{for(let P=1;P<=10;P++)for(let k of f[P].theaters)T?k.reel.failed=!k.reel.spec.file||!Gu():k.reel.fail()},look:()=>({flash:h.flash,flashCol:h.flashCol,stress:h.stress/100,dead:h.mode==="dead"?hs(h.deadT/1.5):0,dark:D().dark&&!h.flags.power?1:0,chase:m.visible&&(p.state==="chase"||p.state==="hunt")?1:0,behind:p.state==="seek"&&p.seekStage===2?1:0,title:h.mode==="title"||h.mode==="end"?1:0}),fov:()=>(h.running?4:0)+(m.visible&&(p.state==="chase"||p.state==="hunt")?2:0)}}var ta={label:"NIGHT DIORAMA",no:"07"},px="Wonderloom",Uc="emptycinematag",xe=n=>document.querySelector(n),na=new URLSearchParams(location.search),Bn=(navigator.language||"en").toLowerCase().startsWith("ja")?"ja":"en";(na.get("lang")==="ja"||na.get("lang")==="en")&&(Bn=na.get("lang"));var Ji=()=>Lu[Bn],xn="ontouchstart"in window||!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches);document.body.classList.toggle("touch",xn);var it={sens:1,fov:74,shake:!0,quality:xn?"low":"high",relax:!1,films:!0};try{Object.assign(it,JSON.parse(localStorage.getItem(Uc+".settings")||"{}"))}catch{}na.get("films")==="off"&&(it.films=!1);var rr=()=>{try{localStorage.setItem(Uc+".settings",JSON.stringify(it))}catch{}};Ec(it.films);var Tn=xe("#scene"),Ei;try{if(Ei=new $o({canvas:Tn,antialias:!xn,powerPreference:"high-performance"}),!Ei.getContext())throw new Error("no webgl")}catch(n){throw xe("#title .card").innerHTML=`<h1>${Ji().title}</h1><p>${Ji().noWebgl}</p><p class="webgl-fix">${Ji().noWebglFix}</p>`,xe("#title").classList.add("show"),n}Ei.toneMapping=as;Ei.toneMappingExposure=1.05;Ei.outputColorSpace=Ut;var rf=new vr,hi=new un(it.fov,1,.05,800),ds=new nl,ps=new jo(Ei);ps.addPass(new el(rf,hi));var Oc=new Ks(new Ve(256,256),.75,.55,.62);ps.addPass(Oc);var Bc=new Js({uniforms:{tDiffuse:{value:null},uTime:{value:0},uStress:{value:0},uDead:{value:0},uDark:{value:0},uChase:{value:0},uBehind:{value:0},uTitle:{value:0},uBeat:{value:0},uFlash:{value:0},uFlashCol:{value:new Be(1,1,1)},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uStress, uDead, uDark, uChase, uBehind, uTitle, uBeat, uFlash, uAspect; uniform vec3 uFlashCol; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv; vec2 d = uv - 0.5; d.x *= uAspect; float r = length(d);
      // stress: the picture throbs a little with the heartbeat
      uv += (uv - 0.5) * uBeat * uStress * 0.012;
      vec3 c = texture2D(tDiffuse, uv).rgb;
      float ca = 0.0012 + uStress * 0.003 + uChase * 0.002;
      c.r = mix(c.r, texture2D(tDiffuse, uv + (uv - 0.5) * ca).r, 0.7);
      c.b = mix(c.b, texture2D(tDiffuse, uv - (uv - 0.5) * ca).b, 0.7);
      // she is right behind you: the colour drains, cold
      float g = dot(c, vec3(0.3, 0.59, 0.11));
      c = mix(c, vec3(g * 0.85, g * 0.95, g * 1.1), uBehind * 0.75);
      // FIN: sepia, and the iris closes
      c = mix(c, vec3(g * 1.1, g * 0.92, g * 0.7), uDead);
      // title and ending: a warm old print
      c = mix(c, c * vec3(1.06, 0.98, 0.88), uTitle * 0.5);
      // the dark closes in from the edge as stress rises; a red breath with each beat when it's high
      float vig = smoothstep(0.95 - uStress * 0.42, 0.18, r);
      c *= mix(1.0, vig, 0.55 + uStress * 0.35);
      c += vec3(0.22, 0.0, 0.02) * uBeat * smoothstep(0.55, 1.0, uStress) * smoothstep(0.25, 0.8, r);
      c = mix(c, c * vec3(1.2, 0.6, 0.6), uChase * 0.25 * smoothstep(0.3, 0.9, r));
      // grain and a flicker, like a print
      float gr = 0.03 + uTitle * 0.03 + uDead * 0.05 + uDark * 0.02;
      c += (h(vUv * vec2(1213.9, 787.2) + fract(uTime * 7.0)) - 0.5) * gr;
      c *= 1.0 + (h(vec2(floor(uTime * 18.0), 3.1)) - 0.5) * (0.03 + uTitle * 0.03 + uDead * 0.06);
      float iris = smoothstep(1.2 - uDead * 1.25, 1.18 - uDead * 1.25, r);
      c *= iris;
      c = mix(c, uFlashCol, uFlash);
      gl_FragColor = vec4(c, 1.0);
    }`});ps.addPass(Bc);ps.addPass(new tl);var ol=xe("#msg"),mx=xe("#msgText"),Ku=null,Qu=null,Ic=0,ju=new Be(1,1,1),Fc={isTouch:xn,say(n,e=4500){mx.textContent=n,ol.classList.add("show"),clearTimeout(Ku),Ku=setTimeout(()=>ol.classList.remove("show"),e)},prompt(n,e,t){xe("#cross").classList.toggle("aim",!!t),document.body.classList.toggle("canuse",!!n&&e==="use");let i=xe("#prompt");if(!n){i.classList.remove("show");return}let s=(e==="use"&&!xn?"[E] ":"")+n;i.textContent!==s&&(i.textContent=s),i.classList.add("show")},fade(n){xe("#fade").classList.toggle("show",n)},fin(n){let e=xe("#fin");n?(e.querySelector("b").textContent=Ji().fin,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")):e.classList.remove("show")},hud:n=>gx(n),toast(n,e){let t=xe("#toast");t.querySelector("small").textContent=n,t.querySelector("b").textContent=e,t.classList.add("show"),clearTimeout(Qu),Qu=setTimeout(()=>t.classList.remove("show"),3200)},ending:n=>setTimeout(()=>af(n),400)},rn=Ju({scene:rf,camera:hi,sfx:ds,ui:Fc,text:Ji,lowSpec:xn});rn.setShake(it.shake);rn.setRelax(it.relax);na.has("debug")&&(window.__game=rn);var jn={};function gx(n){let e=Ji(),t=document.body.classList,i=n.floor+"F";i!==jn.fl&&(xe("#floorNo").textContent=i,jn.fl=i);let s=e.floors[n.floor]||"";s!==jn.fn&&(xe("#floorName").textContent=s,jn.fn=s);let r=n.inv.join(",")+Bn;r!==jn.inv&&(xe("#inv").innerHTML=n.inv.map(l=>`<span class="it ${l}"><i></i>${e.item[l]}</span>`).join(""),jn.inv=r);let a=Math.round(n.stress);a!==jn.st&&(xe("#stress i").style.width=a+"%",xe("#stress em").textContent=a,jn.st=a),t.toggle("hot",n.stress>70),t.toggle("chase",!!n.chase),t.toggle("tut",!!n.tut);let o=n.tut?`${n.tut.k}|${n.tut.i}|${Bn}`:"";if(o!==jn.tk&&(jn.tk=o,n.tut)){let l=e.tut,c=n.tut.k==="done";xe("#tutLabel").textContent=c?l.label:`${l.label}  ${n.tut.i}/${n.tut.n}`,xe("#tutText").textContent=l[n.tut.k][xn?1:0],xe("#tutSkip").textContent=xn?l.skip:l.skipKey,xe("#tutSkip").style.visibility=c?"hidden":"visible",xe("#tutDots").innerHTML=Array.from({length:n.tut.n},(f,d)=>`<i class="${d<n.tut.i?"on":""}"></i>`).join("");let u=xe("#tut");u.classList.remove("flash"),u.offsetWidth,u.classList.add("flash")}t.toggle("canstand",!!n.canStand),t.toggle("caneat",!!n.canEat),t.toggle("sitting",n.mode==="sit")}function xx(n){let e=Math.floor(n/60),t=Math.floor(n%60);return`${e}:${String(t).padStart(2,"0")}`}var ef=null;function af(n){ef=n;try{localStorage.setItem(Uc+".cleared","1")}catch{}document.pointerLockElement&&document.exitPointerLock();let e=Ji(),t=e.ending,i=["moon","hotel","manoir","nosferatu"],s=[n.deaths===0&&!it.relax&&t.noDeath,n.caught===0&&!it.relax&&t.noCatch,n.films.length>=4&&t.allFilms].filter(Boolean),r=i.map(o=>{let l=n.films.includes(o),c=Fu(o);return`<li class="${l?"seen":""}"><a href="${c}" target="_blank" rel="noopener">${e.filmTitle[o]}</a></li>`}).join(""),a=xe("#ending");a.innerHTML=`
    <div class="card">
      <div class="series">${ta.label} ${ta.no}</div>
      <h2>${t.title}</h2>
      ${t.lines.map(o=>`<p>${o}</p>`).join("")}
      <div class="stats">
        <span>${t.time}<b>${xx(n.time)}</b></span><span>${t.deaths}<b>${n.deaths}</b></span>
        <span>${t.caught}<b>${n.caught}</b></span><span>${t.hides}<b>${n.hides}</b></span><span>${t.pop}<b>${n.pop}</b></span>
        <span>${t.films}<b>${n.films.length}/4</b></span><span>${t.code}<b>${n.code}</b></span>
      </div>
      ${s.length?`<div class="badges">${s.map(o=>`<span>${o}</span>`).join("")}</div>`:""}
      <h4>${t.credit}</h4>
      <ul class="films">${r}</ul>
      <p class="support">${t.support}</p>
      <p class="dim small">${t.prev}</p>
      <p class="credit">${e.title} \xB7 ${px} \xB7 Made with three.js \xB7 Films via Wikimedia Commons</p>
      <div class="row"><button id="againBtn" class="primary">${t.again}</button><button id="endLang">${e.lang}</button></div>
    </div>`,a.classList.add("show"),zc=!0,document.body.classList.remove("playing"),xe("#againBtn").addEventListener("click",()=>location.reload()),xe("#endLang").addEventListener("click",()=>{Bn=Bn==="ja"?"en":"ja",Ai(),af(ef)})}function Ai(){let n=Ji();document.documentElement.lang=Bn,document.title=n.title+" \xB7 "+ta.label,document.querySelectorAll(".series").forEach(e=>{e.textContent=`${ta.label} ${ta.no}`}),xe("#tTitle").textContent=n.title,xe("#tEn").textContent=Bn==="ja"?"TAG IN THE EMPTY CINEMA":"\u8CB8\u5207\u30B7\u30CD\u30DE\u3067\u9B3C\u3054\u3063\u3053",document.body.classList.toggle("en",Bn==="en"),xe("#tSub").textContent=n.subtitle,xe("#tPlay").textContent=n.playtime,xe("#tCtrl").textContent=xn?n.controlsTouch:n.controlsPC,xe("#startBtn").textContent=n.start,xe("#langBtn").textContent=n.lang,xe("#langBtn2").textContent=n.lang,xe("#hintBtn").textContent=n.hintBtn,xe("#setBtn").textContent=n.settings,xe("#soundBtn").textContent=n.sound+(ds.muted?" \xD7":""),xe("#pauseText").textContent=n.clickToPlay,xe("#useBtn").textContent=n.btn.use,xe("#standBtn").innerHTML=(xn?"":"<kbd>Q</kbd>")+n.btn.stand,xe("#eatBtn").innerHTML=(xn?"":"<kbd>G</kbd>")+n.btn.eat,xe("#stress small").textContent=n.hud.stress,xe("#relaxLabel").textContent=n.relax,xe("#relaxBtn").textContent=it.relax?n.on:n.off,xe("#filmsLabel").textContent=n.films,xe("#filmsBtn").textContent=it.films?n.filmsOn:n.filmsOff,xe("#sensLabel").textContent=n.sens,xe("#fovLabel").textContent=n.fov,xe("#shakeLabel").textContent=n.shake,xe("#qLabel").textContent=n.quality,xe("#shakeBtn").textContent=it.shake?n.on:n.off,xe("#qBtn").textContent=it.quality==="high"?n.qHigh:n.qLow,xe("#setTitle").textContent=n.settings,xe("#closeSet").textContent=n.close,jn={}}function kc(){let n=it.quality==="high";Ei.setPixelRatio(Math.min(window.devicePixelRatio||1,n?2:1)),Oc.strength=n?.75:.6,uf()}var ar=new Set,At={dYaw:0,dPitch:0,use:!1,stand:!1,eat:!1,digit:null},gn={id:null,mx:0,mz:0,mag:0},ei=!1,zc=!1,sr=!1;window.addEventListener("keydown",n=>{if(!ei)return;let e=n.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&n.preventDefault(),ar.add(e),n.repeat)return;(e==="KeyE"||e==="Enter"||e==="Space")&&(At.use=!0),e==="KeyQ"&&(At.stand=!0),e==="KeyX"&&rn.skipTut(),e==="KeyG"&&(At.eat=!0),e==="KeyH"&&Fc.say(rn.hint(),9e3);let t=/^(Digit|Numpad)(\d)$/.exec(e);t&&(At.digit=t[2]),e==="Backspace"&&(At.digit="C"),e==="NumpadEnter"&&(At.digit="OK")});window.addEventListener("keyup",n=>{ar.delete(n.code)});window.addEventListener("blur",()=>{ar.clear()});var tf=()=>.0022*it.sens,ia=!("requestPointerLock"in Tn);document.addEventListener("mousemove",n=>{ei&&(document.pointerLockElement!==Tn&&!(ia&&n.buttons)||(At.dYaw+=n.movementX*tf(),At.dPitch+=n.movementY*tf()))});document.addEventListener("pointerlockerror",()=>{ia=!0,sr=!1,xe("#pause").classList.remove("show")});Tn.addEventListener("mousedown",n=>{if(!(!ei||xn)){if(document.pointerLockElement!==Tn&&!ia){ll();return}n.button===0&&(At.use=!0)}});Tn.addEventListener("contextmenu",n=>n.preventDefault());function ll(){if(!(xn||ia))try{let n=Tn.requestPointerLock({unadjustedMovement:!1});n&&n.catch&&n.catch(()=>Tn.requestPointerLock())}catch{Tn.requestPointerLock()}}document.addEventListener("pointerlockchange",()=>{xn||(sr=ei&&!zc&&!ia&&document.pointerLockElement!==Tn,xe("#pause").classList.toggle("show",sr&&!xe("#settings").classList.contains("show")),sr&&ar.clear())});xe("#pause").addEventListener("click",()=>{ll()});var al=56,Lc=.12,Gc=new Map,Ki=xe("#stick"),of=xe("#knob");function _x(){let n=Ki.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+n.height/2}}function lf(n){let e=_x(),t=n.clientX-e.x,i=n.clientY-e.y,s=Math.hypot(t,i);s>al&&(t*=al/s,i*=al/s);let r=Math.min(1,s/al),a=r<Lc?0:Math.pow((r-Lc)/(1-Lc),1.2),o=Math.atan2(i,t);gn.mx=Math.cos(o)*a,gn.mz=-Math.sin(o)*a,gn.mag=a,of.style.transform=`translate(${t}px, ${i}px)`,Ki.classList.toggle("run",a>.93)}function vx(){gn.id=null,gn.mx=0,gn.mz=0,gn.mag=0,of.style.transform="",Ki.classList.remove("on","run")}Ki.addEventListener("touchstart",n=>{if(n.preventDefault(),n.stopPropagation(),!ei||gn.id!==null)return;let e=n.changedTouches[0];gn.id=e.identifier,Ki.classList.add("on"),lf(e)},{passive:!1});Ki.addEventListener("touchmove",n=>{n.preventDefault(),n.stopPropagation();for(let e of n.changedTouches)e.identifier===gn.id&&lf(e)},{passive:!1});var cf=n=>{for(let e of n.changedTouches)e.identifier===gn.id&&vx()};Ki.addEventListener("touchend",cf);Ki.addEventListener("touchcancel",cf);Tn.addEventListener("touchstart",n=>{if(ei){for(let e of n.changedTouches)Gc.set(e.identifier,{x:e.clientX,y:e.clientY});n.preventDefault()}},{passive:!1});Tn.addEventListener("touchmove",n=>{if(ei){for(let e of n.changedTouches){let t=Gc.get(e.identifier);t&&(At.dYaw+=(e.clientX-t.x)*.0058*it.sens,At.dPitch+=(e.clientY-t.y)*.0058*it.sens,t.x=e.clientX,t.y=e.clientY)}n.preventDefault()}},{passive:!1});var hf=n=>{for(let e of n.changedTouches)Gc.delete(e.identifier)};Tn.addEventListener("touchend",hf);Tn.addEventListener("touchcancel",hf);var cl=(n,e,t)=>{let i=xe(n);i.addEventListener("touchstart",s=>{s.preventDefault(),s.stopPropagation(),e(),i.classList.add("down")},{passive:!1}),i.addEventListener("touchend",s=>{s.preventDefault(),i.classList.remove("down"),t&&t()}),i.addEventListener("touchcancel",()=>{i.classList.remove("down"),t&&t()}),i.addEventListener("mousedown",s=>{s.stopPropagation(),e()}),t&&i.addEventListener("mouseup",t)};cl("#useBtn",()=>{At.use=!0});cl("#standBtn",()=>{At.stand=!0});cl("#eatBtn",()=>{At.eat=!0});cl("#tutSkip",()=>{ds.click(),rn.skipTut()});xe("#startBtn").addEventListener("click",()=>{ds.init(),xe("#title").classList.remove("show"),document.body.classList.add("playing"),ei=!0,rn.start(),hi.fov=it.fov,hi.updateProjectionMatrix(),ll()});xe("#langBtn").addEventListener("click",()=>{let n=new URL(location.href);n.searchParams.set("lang",Bn==="ja"?"en":"ja"),location.replace(n.toString())});xe("#langBtn2").addEventListener("click",n=>{n.stopPropagation(),Bn=Bn==="ja"?"en":"ja",Ai()});xe("#hintBtn").addEventListener("click",n=>{n.stopPropagation(),ds.click(),Fc.say(rn.hint(),9e3)});xe("#soundBtn").addEventListener("click",n=>{n.stopPropagation(),ds.setMuted(!ds.muted),Ai()});xe("#setBtn").addEventListener("click",n=>{n.stopPropagation(),document.pointerLockElement&&document.exitPointerLock(),xe("#settings").classList.add("show"),xe("#pause").classList.remove("show")});xe("#tSet").addEventListener("click",()=>{xe("#settings").classList.add("show")});xe("#closeSet").addEventListener("click",()=>{xe("#settings").classList.remove("show"),ei&&!zc&&(xn?sr=!1:ll())});xe("#sens").value=it.sens;xe("#fov").value=it.fov;xe("#sens").addEventListener("input",n=>{it.sens=+n.target.value,rr()});xe("#fov").addEventListener("input",n=>{it.fov=+n.target.value,rr()});xe("#relaxBtn").addEventListener("click",()=>{it.relax=!it.relax,rn.setRelax(it.relax),rr(),Ai()});xe("#filmsBtn").addEventListener("click",()=>{it.films=!it.films,Ec(it.films),rn.setFilms(it.films),rr(),Ai()});xe("#shakeBtn").addEventListener("click",()=>{it.shake=!it.shake,rn.setShake(it.shake),rr(),Ai()});xe("#qBtn").addEventListener("click",()=>{it.quality=it.quality==="high"?"low":"high",rr(),kc(),Ai()});ol.addEventListener("click",()=>ol.classList.remove("show"));document.addEventListener("visibilitychange",()=>{document.hidden&&ar.clear()});function uf(){let n=window.innerWidth,e=window.innerHeight;Ei.setSize(n,e,!1),ps.setSize(n,e),ps.setPixelRatio(Ei.getPixelRatio()),Oc.resolution.set(n/2,e/2),hi.aspect=n/e,hi.updateProjectionMatrix(),Bc.uniforms.uAspect.value=n/e}window.addEventListener("resize",uf);var nf=performance.now(),Dc=0,Nc=60,sf=0;function ff(n){let e=Math.min(.05,(n-nf)/1e3);if(nf=n,Nc=Nc*.95+1/Math.max(e,.001)*.05,ei&&it.quality==="high"&&Nc<38?(Dc+=e,Dc>4&&(it.quality="low",kc(),Ai())):Dc=0,ei&&!sr&&!xe("#settings").classList.contains("show")){let l=d=>ar.has(d),c=(l("KeyW")||l("ArrowUp")?1:0)-(l("KeyS")||l("ArrowDown")?1:0),u=(l("KeyD")||l("ArrowRight")?1:0)-(l("KeyA")||l("ArrowLeft")?1:0),f=l("ShiftLeft")||l("ShiftRight");gn.id!==null&&(c=gn.mz,u=gn.mx,f=gn.mag>.93),rn.step(e,{mx:u,mz:c,run:f,dYaw:At.dYaw,dPitch:At.dPitch,use:At.use,stand:At.stand,eat:At.eat,digit:At.digit})}else rn.step(e,{});At.dYaw=0,At.dPitch=0,At.use=!1,At.stand=!1,At.eat=!1,At.digit=null;let t=rn.S.mode;if(t!=="title"&&t!=="end"){let l=it.fov+(it.shake?rn.fov():rn.fov()*.4);Math.abs(hi.fov-l)>.05&&(hi.fov+=(l-hi.fov)*Math.min(1,e*4),hi.updateProjectionMatrix())}let i=rn.look(),s=Bc.uniforms;s.uTime.value=n/1e3%100,i.flash>Ic&&ju.copy(i.flashCol),Ic=i.flash,s.uFlash.value=Math.min(.85,Ic),s.uFlashCol.value.copy(ju);let r=(l,c,u)=>l+(c-l)*Math.min(1,e*u);s.uStress.value=r(s.uStress.value,i.stress,2),s.uDead.value=r(s.uDead.value,i.dead,4),s.uDark.value=r(s.uDark.value,i.dark,2),s.uChase.value=r(s.uChase.value,i.chase,3),s.uBehind.value=r(s.uBehind.value,i.behind,1.5),s.uTitle.value=r(s.uTitle.value,i.title,2);let a=i.stress;sf+=e*(a>.4?1/(1.1-(a-.4)/.6*.62):0);let o=sf%1;s.uBeat.value=a>.4&&it.shake?Math.exp(-o*9)+.6*Math.exp(-Math.max(0,o-.18)*9)*(o>.18?1:0):0,ps.render(),requestAnimationFrame(ff)}Ai();kc();xe("#title").classList.add("show");requestAnimationFrame(ff);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
