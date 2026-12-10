(()=>{var vu=0,Tc=1,yu=2;var Zr=1,za=2,hr=3,gi=0,gn=1,xi=2,Fi=0,ur=1,_i=2,Ec=3,Ac=4,Mu=5;var Ms=100,Su=101,bu=102,wu=103,Tu=104,Eu=200,Au=201,Ru=202,Cu=203,Rc=204,Cc=205,Pu=206,Iu=207,Lu=208,Du=209,Nu=210,Uu=211,Fu=212,Ou=213,Bu=214,ca=0,ha=1,ua=2,Ks=3,da=4,fa=5,pa=6,ma=7,Pc=0,zu=1,ku=2,vi=0,to=1,eo=2,no=3,Ss=4,io=5,so=6,ro=7;var Ic=300,bs=301,dr=302,ka=303,Ha=304,ts=1e3,di=1001,ga=1002,on=1003,Hu=1004;var oo=1005;var pn=1006,Ga=1007;var ei=1008;var Dn=1009,Lc=1010,Dc=1011,fr=1012,Va=1013,ni=1014,ii=1015,xn=1016,Wa=1017,Xa=1018,ws=1020,Nc=35902,Uc=35899,Fc=1021,Oc=1022,si=1023,Ni=1026,Oi=1027,Bc=1028,qa=1029,ls=1030,Ya=1031;var Ja=1033,ao=33776,lo=33777,co=33778,ho=33779,$a=35840,Ka=35841,Qa=35842,ja=35843,Za=36196,tl=37492,el=37496,nl=37488,il=37489,uo=37490,sl=37491,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,vl=36492,yl=36494,Ml=36495,Sl=36283,bl=36284,fo=36285,wl=36286;var Dr=2300,xa=2301,aa=2302,xc=2303,_c=2400,vc=2401,yc=2402;var Gu=3200;var Tl=0,Vu=1,Bi="",dn="srgb",Nr="srgb-linear",Ur="linear",xe="srgb";var la=7680;var Wu=519,Xu=512,qu=513,Yu=514,zc=515,Ju=516,$u=517,kc=518,Hc=519,Ku=35044;var Gc="300 es",Xn=2e3,Qs=2001;function zf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function kf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qu(){let n=Fr("canvas");return n.style.display="block",n}var Kh={},js=null;function Vc(...n){let t="THREE."+n.shift();js?js("log",t,...n):console.log(t,...n)}function ju(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=ju(n);let t="THREE."+n.shift();if(js)js("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=ju(n);let t="THREE."+n.shift();if(js)js("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Lr(...n){let t=n.join(" ");t in Kh||(Kh[t]=!0,Qt(...n))}function Zu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var td={[ca]:ca,[ua]:pa,[da]:da,[Ks]:fa,[ha]:ha,[pa]:ua,[ma]:ma,[fa]:Ks},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $l=Math.PI/180,Or=180/Math.PI;function po(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function Hf(n,t){return(n%t+t)%t}function Kl(n,t,e){return(1-e)*n+e*t}function ed(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(n,t){if(t.constructor===Float32Array)return n;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Vf(n,t){if(t.constructor===Float32Array)return n;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var $c=class $c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var Xt=$c,qn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],p=r[o+0],g=r[o+1],_=r[o+2],y=r[o+3];if(d!==y||l!==p||c!==g||u!==_){let m=l*p+c*g+u*_+d*y;m<0&&(p=-p,g=-g,_=-_,y=-y,m=-m);let x=1-a;if(m<.9995){let S=Math.acos(m),E=Math.sin(S);x=Math.sin(x*S)/E,a=Math.sin(a*S)/E,l=l*x+p*a,c=c*x+g*a,u=u*x+_*a,d=d*x+y*a}else{l=l*x+p*a,c=c*x+g*a,u=u*x+_*a,d=d*x+y*a;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],p=r[o+1],g=r[o+2],_=r[o+3];return t[e]=a*_+u*d+l*g-c*p,t[e+1]=l*_+u*p+c*d-a*g,t[e+2]=c*_+u*g+a*p-l*d,t[e+3]=u*_-a*d-l*p-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),p=l(i/2),g=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=p*u*d+c*g*_,this._y=c*g*d-p*u*_,this._z=c*u*_+p*g*d,this._w=c*u*d-p*g*_;break;case"YXZ":this._x=p*u*d+c*g*_,this._y=c*g*d-p*u*_,this._z=c*u*_-p*g*d,this._w=c*u*d+p*g*_;break;case"ZXY":this._x=p*u*d-c*g*_,this._y=c*g*d+p*u*_,this._z=c*u*_+p*g*d,this._w=c*u*d-p*g*_;break;case"ZYX":this._x=p*u*d-c*g*_,this._y=c*g*d+p*u*_,this._z=c*u*_-p*g*d,this._w=c*u*d+p*g*_;break;case"YZX":this._x=p*u*d+c*g*_,this._y=c*g*d+p*u*_,this._z=c*u*_-p*g*d,this._w=c*u*d-p*g*_;break;case"XZY":this._x=p*u*d-c*g*_,this._y=c*g*d-p*u*_,this._z=c*u*_+p*g*d,this._w=c*u*d+p*g*_;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=i+a+d;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(i>a&&i>d){let g=2*Math.sqrt(1+i-a-d);this._w=(u-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>d){let g=2*Math.sqrt(1+a-i-d);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+d-i-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kc=class Kc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kc.prototype.isVector3=!0;var H=Kc,Ql=new H,Qh=new qn,Qc=class Qc{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],g=i[5],_=i[8],y=s[0],m=s[3],x=s[6],S=s[1],E=s[4],b=s[7],R=s[2],C=s[5],v=s[8];return r[0]=o*y+a*S+l*R,r[3]=o*m+a*E+l*C,r[6]=o*x+a*b+l*v,r[1]=c*y+u*S+d*R,r[4]=c*m+u*E+d*C,r[7]=c*x+u*b+d*v,r[2]=p*y+g*S+_*R,r[5]=p*m+g*E+_*C,r[8]=p*x+g*b+_*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,p=a*l-u*r,g=c*r-o*l,_=e*d+i*p+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-u*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=g*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return Lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return Lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qc.prototype.isMatrix3=!0;var ne=Qc,jl=new ne,jh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){let n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:t,whitePoint:i,transfer:Ur,toXYZ:jh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:jh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var ce=Wf();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fs===void 0&&(Fs=Fr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xf=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?_a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var qf=0,tc=new H,An=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=di,s=di,r=pn,o=ei,a=si,l=Dn,c=n.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=po(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Ic;An.DEFAULT_ANISOTROPY=1;var jc=class jc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],g=l[5],_=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(g+1)/2,R=(x+1)/2,C=(u+p)/4,v=(d+y)/4,T=(_+m)/4;return E>b&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=C/i,r=v/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=C/s,r=T/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=v/r,s=T/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(p-u)*(p-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(d-y)/S,this.z=(p-u)/S,this.w=Math.acos((c+g+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jc.prototype.isVector4=!0;var Ue=jc,va=class extends pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends va{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Br=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ba=class Ba{constructor(t,e,i,s,r,o,a,l,c,u,d,p,g,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,d,p,g,_,y,m)}set(t,e,i,s,r,o,a,l,c,u,d,p,g,_,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=p,x[3]=g,x[7]=_,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ba().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*u,g=o*d,_=a*u,y=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=g+_*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=_+g*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,g=l*d,_=c*u,y=c*d;e[0]=p+y*a,e[4]=_*a-g,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=g*a-_,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,g=l*d,_=c*u,y=c*d;e[0]=p-y*a,e[4]=-o*d,e[8]=_+g*a,e[1]=g+_*a,e[5]=o*u,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,g=o*d,_=a*u,y=a*d;e[0]=l*u,e[4]=_*c-g,e[8]=p*c+y,e[1]=l*d,e[5]=y*c+p,e[9]=g*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,g=o*c,_=a*l,y=a*c;e[0]=l*u,e[4]=y-p*d,e[8]=_*d+g,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=g*d+_,e[10]=p-y*d}else if(t.order==="XZY"){let p=o*l,g=o*c,_=a*l,y=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+y,e[5]=o*u,e[9]=g*d-_,e[2]=_*d-g,e[6]=a*u,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yf,t,Jf)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Ji.crossVectors(i,On),Ji.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ji.crossVectors(i,On)),Ji.normalize(),Ho.crossVectors(On,Ji),s[0]=Ji.x,s[4]=Ho.x,s[8]=On.x,s[1]=Ji.y,s[5]=Ho.y,s[9]=On.y,s[2]=Ji.z,s[6]=Ho.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],g=i[13],_=i[2],y=i[6],m=i[10],x=i[14],S=i[3],E=i[7],b=i[11],R=i[15],C=s[0],v=s[4],T=s[8],F=s[12],I=s[1],z=s[5],G=s[9],J=s[13],N=s[2],$=s[6],tt=s[10],K=s[14],f=s[3],j=s[7],rt=s[11],ot=s[15];return r[0]=o*C+a*I+l*N+c*f,r[4]=o*v+a*z+l*$+c*j,r[8]=o*T+a*G+l*tt+c*rt,r[12]=o*F+a*J+l*K+c*ot,r[1]=u*C+d*I+p*N+g*f,r[5]=u*v+d*z+p*$+g*j,r[9]=u*T+d*G+p*tt+g*rt,r[13]=u*F+d*J+p*K+g*ot,r[2]=_*C+y*I+m*N+x*f,r[6]=_*v+y*z+m*$+x*j,r[10]=_*T+y*G+m*tt+x*rt,r[14]=_*F+y*J+m*K+x*ot,r[3]=S*C+E*I+b*N+R*f,r[7]=S*v+E*z+b*$+R*j,r[11]=S*T+E*G+b*tt+R*rt,r[15]=S*F+E*J+b*K+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],g=t[14],_=t[3],y=t[7],m=t[11],x=t[15],S=l*g-c*p,E=a*g-c*d,b=a*p-l*d,R=o*g-c*u,C=o*p-l*u,v=o*d-a*u;return e*(y*S-m*E+x*b)-i*(_*S-m*R+x*C)+s*(_*E-y*R+x*v)-r*(_*b-y*C+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],g=t[11],_=t[12],y=t[13],m=t[14],x=t[15],S=e*a-i*o,E=e*l-s*o,b=e*c-r*o,R=i*l-s*a,C=i*c-r*a,v=s*c-r*l,T=u*y-d*_,F=u*m-p*_,I=u*x-g*_,z=d*m-p*y,G=d*x-g*y,J=p*x-g*m,N=S*J-E*G+b*z+R*I-C*F+v*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/N;return t[0]=(a*J-l*G+c*z)*$,t[1]=(s*G-i*J-r*z)*$,t[2]=(y*v-m*C+x*R)*$,t[3]=(p*C-d*v-g*R)*$,t[4]=(l*I-o*J-c*F)*$,t[5]=(e*J-s*I+r*F)*$,t[6]=(m*b-_*v-x*E)*$,t[7]=(u*v-p*b+g*E)*$,t[8]=(o*G-a*I+c*T)*$,t[9]=(i*I-e*G-r*T)*$,t[10]=(_*C-y*b+x*S)*$,t[11]=(d*b-u*C-g*S)*$,t[12]=(a*F-o*z-l*T)*$,t[13]=(e*z-i*F+s*T)*$,t[14]=(y*E-_*R-m*S)*$,t[15]=(u*R-d*E+p*S)*$,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,p=r*c,g=r*u,_=r*d,y=o*u,m=o*d,x=a*d,S=l*c,E=l*u,b=l*d,R=i.x,C=i.y,v=i.z;return s[0]=(1-(y+x))*R,s[1]=(g+b)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(g-b)*C,s[5]=(1-(p+x))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(_+E)*v,s[9]=(m-S)*v,s[10]=(1-(p+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);let c=1/o,u=1/a,d=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,e.setFromRotationMatrix(Qn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Xn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),g=(i+s)/(i-s),_,y;if(l)_=r/(o-r),y=o*r/(o-r);else if(a===Xn)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Qs)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Xn,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),g=-(i+s)/(i-s),_,y;if(l)_=1/(o-r),y=o/(o-r);else if(a===Xn)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===Qs)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ba.prototype.isMatrix4=!0;var Pe=Ba,Os=new H,Qn=new Pe,Yf=new H(0,0,0),Jf=new H(1,1,1),Ji=new H,Ho=new H,On=new H,tu=new Pe,eu=new qn,zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,nu=new H,Bs=new qn,Ri=new Pe,Go=new H,Rr=new H,Kf=new H,Qf=new qn,iu=new H(1,0,0),su=new H(0,1,0),ru=new H(0,0,1),ou={type:"added"},jf={type:"removed"},zs={type:"childadded",child:null},ec={type:"childremoved",child:null},Ze=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new zn,i=new qn,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ne}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Go.copy(t):Go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Rr,Go,this.up):Ri.lookAt(Go,Rr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),zs.child=t,this.dispatchEvent(zs),zs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jf),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),p=o(t.skeletons),g=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new H(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var re=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zf={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),g=.02,_=.005;c.inputState.pinching&&p>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function nc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Hf(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=nc(o,r,t+1/3),this.g=nc(o,r,t),this.b=nc(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ce.workingToColorSpace(Mn.copy(this),t),Math.round(pe(Mn.r*255,0,255))*65536+Math.round(pe(Mn.g*255,0,255))*256+Math.round(pe(Mn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Mn.copy(this),e);let i=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=dn){ce.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,i=Mn.g,s=Mn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Vo);let i=Kl($i.h,Vo.h,e),s=Kl($i.s,Vo.s,e),r=Kl($i.l,Vo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new zt;zt.NAMES=nd;var kr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new H,Ci=new H,ic=new H,Pi=new H,ks=new H,Hs=new H,au=new H,sc=new H,rc=new H,oc=new H,ac=new Ue,lc=new Ue,cc=new Ue,Zi=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){jn.subVectors(s,e),Ci.subVectors(i,e),ic.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ci),l=jn.dot(ic),c=Ci.dot(Ci),u=Ci.dot(ic),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,g=(c*l-a*u)*p,_=(o*u-a*l)*p;return r.set(1-g-_,_,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,i),cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(t,e,i,s){return jn.subVectors(i,e),Ci.subVectors(t,e),jn.cross(Ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),jn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,i),Hs.subVectors(r,i),sc.subVectors(t,i);let l=ks.dot(sc),c=Hs.dot(sc);if(l<=0&&c<=0)return e.copy(i);rc.subVectors(t,s);let u=ks.dot(rc),d=Hs.dot(rc);if(u>=0&&d<=u)return e.copy(s);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(ks,o);oc.subVectors(t,r);let g=ks.dot(oc),_=Hs.dot(oc);if(_>=0&&g<=_)return e.copy(r);let y=g*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Hs,a);let m=u*_-g*d;if(m<=0&&d-u>=0&&g-_>=0)return au.subVectors(r,s),a=(d-u)/(d-u+(g-_)),e.copy(s).addScaledVector(au,a);let x=1/(m+y+p);return o=y*x,a=p*x,e.copy(i).addScaledVector(ks,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wo.copy(i.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Xo.subVectors(this.max,Cr),Gs.subVectors(t.a,Cr),Vs.subVectors(t.b,Cr),Ws.subVectors(t.c,Cr),Ki.subVectors(Vs,Gs),Qi.subVectors(Ws,Vs),gs.subVectors(Gs,Ws);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-gs.z,gs.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,gs.z,0,-gs.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-gs.y,gs.x,0];return!hc(e,Gs,Vs,Ws,Xo)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,Gs,Vs,Ws,Xo))?!1:(qo.crossVectors(Ki,Qi),e=[qo.x,qo.y,qo.z],hc(e,Gs,Vs,Ws,Xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new H,new H,new H,new H,new H,new H,new H,new H],Zn=new H,Wo=new es,Gs=new H,Vs=new H,Ws=new H,Ki=new H,Qi=new H,gs=new H,Cr=new H,Xo=new H,qo=new H,xs=new H;function hc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xs.fromArray(n,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),u=i.dot(xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var $e=new H,Yo=new Xt,tp=0,fi=class extends pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ku,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?Wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.array)}};var Gr=class extends fi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Vr=class extends fi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends fi{constructor(t,e,i){super(new Float32Array(t),e,i)}},ep=new es,Pr=new H,uc=new H,er=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ep.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(uc)),this.expandByPoint(Pr.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},np=0,Wn=new Pe,dc=new Ze,Xs=new H,Bn=new es,Ir=new es,rn=new H,an=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?Vr:Gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Bn.min,Ir.min),Bn.expandByPoint(rn),rn.addVectors(Bn.max,Ir.max),Bn.expandByPoint(rn)):(Bn.expandByPoint(Ir.min),Bn.expandByPoint(Ir.max))}Bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),rn.add(Xs)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)a[F]=new H,l[F]=new H;let u=new H,d=new H,p=new H,g=new Xt,_=new Xt,y=new Xt,m=new H,x=new H;function S(F,I,z){c[F]=c[I]=c[z]=1,u.fromBufferAttribute(i,F),d.fromBufferAttribute(i,I),p.fromBufferAttribute(i,z),g.fromBufferAttribute(r,F),_.fromBufferAttribute(r,I),y.fromBufferAttribute(r,z),d.sub(u),p.sub(u),_.sub(g),y.sub(g);let G=1/(_.x*y.y-y.x*_.y);isFinite(G)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(p,-_.y).multiplyScalar(G),x.copy(p).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(G),a[F].add(m),a[I].add(m),a[z].add(m),l[F].add(x),l[I].add(x),l[z].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,I=E.length;F<I;++F){let z=E[F],G=z.start,J=z.count;for(let N=G,$=G+J;N<$;N+=3)S(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new H,R=new H,C=new H,v=new H;function T(F){C.fromBufferAttribute(s,F),v.copy(C);let I=a[F];b.copy(I),b.sub(C.multiplyScalar(C.dot(I))).normalize(),R.crossVectors(v,I);let G=R.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,G)}for(let F=0,I=i.count;F<I;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,d=new H;if(t)for(let p=0,g=t.count;p<g;p+=3){let _=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u),g=0,_=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*u;for(let x=0;x<u;x++)p[_++]=c[g++]}return new fi(p,u,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],g=t(p,i);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let g=c[d];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,g=d.length;p<g;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fc=new H,ip=new H,sp=new ne,ti=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=fc.subVectors(i,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sp.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rp=0,ns=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=po(),this.name="",this.type="Material",this.blending=ur,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new H,pc=new H,Jo=new H,$o=new H,Ma=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pc.copy(t).add(e).multiplyScalar(.5),Jo.copy(e).sub(t).normalize(),$o.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Jo),a=$o.dot(this.direction),l=-$o.dot(Jo),c=$o.lengthSq(),u=Math.abs(1-o*o),d,p,g,_;if(u>0)if(d=o*l-a,p=o*a-l,_=r*u,d>=0)if(p>=-_)if(p<=_){let y=1/u;d*=y,p*=y,g=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*l)+c;else p<=-_?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+p*(p+2*l)+c):p<=_?(d=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pc).addScaledVector(Jo,p),g}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,p=t.y-o.y,g=t.z-o.z,_=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=i.x-o.x,S=i.y-o.y,E=i.z-o.z,b=Math.abs(l),R=Math.abs(c),C=Math.abs(u),v,T,F,I,z,G,J,N,$,tt,K,f;if(b>=R&&b>=C?(F=l,G=d,$=_,f=x,l>=0?(v=c,T=u,I=p,z=g,J=y,N=m,tt=S,K=E):(v=u,T=c,I=g,z=p,J=m,N=y,tt=E,K=S)):R>=C?(F=c,G=p,$=y,f=S,c>=0?(v=u,T=l,I=g,z=d,J=m,N=_,tt=E,K=x):(v=l,T=u,I=d,z=g,J=_,N=m,tt=x,K=E)):(F=u,G=g,$=m,f=E,u>=0?(v=l,T=c,I=d,z=p,J=_,N=y,tt=x,K=S):(v=c,T=l,I=p,z=d,J=y,N=_,tt=S,K=x)),F===0)return null;let j=v/F,rt=T/F,ot=1/F,pt=I-j*G,Ut=z-rt*G,Y=J-j*$,Mt=N-rt*$,Lt=tt-j*f,qt=K-rt*f,Tt=Lt*Mt-qt*Y,Vt=pt*qt-Ut*Lt,Te=Y*Ut-Mt*pt;if(s){if(Tt<0||Vt<0||Te<0)return null}else if((Tt<0||Vt<0||Te<0)&&(Tt>0||Vt>0||Te>0))return null;let Jt=Tt+Vt+Te;if(Jt===0)return null;let he=ot*(Tt*G+Vt*$+Te*f);return(Jt>0?he<0:he>0)?null:this.at(he/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new Pe,_s=new Ma,Ko=new er,cu=new H,Qo=new H,jo=new H,Zo=new H,mc=new H,ta=new H,hu=new H,ea=new H,ie=class extends Ze{constructor(t=new an,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(mc.fromBufferAttribute(d,t),o?ta.addScaledVector(mc,u):ta.addScaledVector(mc.sub(e),u))}e.add(ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(Ko.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Ko,cu)===null||_s.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),_s.copy(t.ray).applyMatrix4(lu),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=p.length;_<y;_++){let m=p[_],x=o[m.materialIndex],S=Math.max(m.start,g.start),E=Math.min(a.count,Math.min(m.start+m.count,g.start+g.count));for(let b=S,R=E;b<R;b+=3){let C=a.getX(b),v=a.getX(b+1),T=a.getX(b+2);s=na(this,x,t,i,c,u,d,C,v,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let m=_,x=y;m<x;m+=3){let S=a.getX(m),E=a.getX(m+1),b=a.getX(m+2);s=na(this,o,t,i,c,u,d,S,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=p.length;_<y;_++){let m=p[_],x=o[m.materialIndex],S=Math.max(m.start,g.start),E=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let b=S,R=E;b<R;b+=3){let C=b,v=b+1,T=b+2;s=na(this,x,t,i,c,u,d,C,v,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let m=_,x=y;m<x;m+=3){let S=m,E=m+1,b=m+2;s=na(this,o,t,i,c,u,d,S,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function op(n,t,e,i,s,r,o,a){let l;if(t.side===gn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;ea.copy(a),ea.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:n}}function na(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Qo),n.getVertexPosition(l,jo),n.getVertexPosition(c,Zo);let u=op(n,t,e,i,Qo,jo,Zo,hu);if(u){let d=new H;Zi.getBarycoord(hu,Qo,jo,Zo,d),s&&(u.uv=Zi.getInterpolatedAttribute(s,a,l,c,d,new Xt)),r&&(u.uv1=Zi.getInterpolatedAttribute(r,a,l,c,d,new Xt)),o&&(u.normal=Zi.getInterpolatedAttribute(o,a,l,c,d,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new H,materialIndex:0};Zi.getNormal(Qo,jo,Zo,p.normal),u.face=p,u.barycoord=d}return u}var Sa=class extends An{constructor(t=null,e=1,i=1,s,r,o,a,l,c=on,u=on,d,p){super(null,o,a,l,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=new er,ap=new Xt(.5,.5),ia=new H,is=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],g=r[7],_=r[8],y=r[9],m=r[10],x=r[11],S=r[12],E=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-o,g-u,x-_,R-S).normalize(),s[1].setComponents(c+o,g+u,x+_,R+S).normalize(),s[2].setComponents(c+a,g+d,x+y,R+E).normalize(),s[3].setComponents(c-a,g-d,x-y,R-E).normalize(),i)s[4].setComponents(l,p,m,b).normalize(),s[5].setComponents(c-l,g-p,x-m,R-b).normalize();else if(s[4].setComponents(c-l,g-p,x-m,R-b).normalize(),e===Xn)s[5].setComponents(c+l,g+p,x+m,R+b).normalize();else if(e===Qs)s[5].setComponents(l,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=ap.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new Pe,ba=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Wr=class extends An{constructor(t=[],e=bs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ys=class extends An{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends An{constructor(t,e,i=ni,s,r,o,a=on,l=on,c,u=Ni,d=1){if(u!==Ni&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends Ui{constructor(t,e=ni,i=bs,s,r,o=on,a=on,l,c=Ni){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qr=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class n extends an{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],p=0,g=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function _(y,m,x,S,E,b,R,C,v,T,F){let I=b/v,z=R/T,G=b/2,J=R/2,N=C/2,$=v+1,tt=T+1,K=0,f=0,j=new H;for(let rt=0;rt<tt;rt++){let ot=rt*z-J;for(let pt=0;pt<$;pt++){let Ut=pt*I-G;j[y]=Ut*S,j[m]=ot*E,j[x]=N,c.push(j.x,j.y,j.z),j[y]=0,j[m]=0,j[x]=C>0?1:-1,u.push(j.x,j.y,j.z),d.push(pt/v),d.push(1-rt/T),K+=1}}for(let rt=0;rt<T;rt++)for(let ot=0;ot<v;ot++){let pt=p+ot+$*rt,Ut=p+ot+$*(rt+1),Y=p+(ot+1)+$*(rt+1),Mt=p+(ot+1)+$*rt;l.push(pt,Ut,Mt),l.push(Ut,Y,Mt),f+=6}a.addGroup(g,f,F),g+=f,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mi=class n extends an{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,u=new Xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let g=i+d/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rn=class n extends an{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],g=[],_=0,y=[],m=i/2,x=0;S(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(p,3)),this.setAttribute("uv",new me(g,2));function S(){let b=new H,R=new H,C=0,v=(e-t)/i;for(let T=0;T<=r;T++){let F=[],I=T/r,z=I*(e-t)+t;for(let G=0;G<=s;G++){let J=G/s,N=J*l+a,$=Math.sin(N),tt=Math.cos(N);R.x=z*$,R.y=-I*i+m,R.z=z*tt,d.push(R.x,R.y,R.z),b.set($,v,tt).normalize(),p.push(b.x,b.y,b.z),g.push(J,1-I),F.push(_++)}y.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let I=y[F][T],z=y[F+1][T],G=y[F+1][T+1],J=y[F][T+1];(t>0||F!==0)&&(u.push(I,z,J),C+=3),(e>0||F!==r-1)&&(u.push(z,G,J),C+=3)}c.addGroup(x,C,0),x+=C}function E(b){let R=_,C=new Xt,v=new H,T=0,F=b===!0?t:e,I=b===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,m*I,0),p.push(0,I,0),g.push(.5,.5),_++;let z=_;for(let G=0;G<=s;G++){let N=G/s*l+a,$=Math.cos(N),tt=Math.sin(N);v.x=F*tt,v.y=m*I,v.z=F*$,d.push(v.x,v.y,v.z),p.push(0,I,0),C.x=$*.5+.5,C.y=tt*.5*I+.5,g.push(C.x,C.y),_++}for(let G=0;G<s;G++){let J=R+G,N=z+G;b===!0?u.push(N,N+1,J):u.push(N+1,N,J),T+=3}c.addGroup(x,T,b===!0?1:2),x+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nr=class n extends Rn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class n extends an{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let E=new H,b=new H,R=new H;for(let C=0;C<e.length;C+=3)g(e[C+0],E),g(e[C+1],b),g(e[C+2],R),l(E,b,R,S)}function l(S,E,b,R){let C=R+1,v=[];for(let T=0;T<=C;T++){v[T]=[];let F=S.clone().lerp(b,T/C),I=E.clone().lerp(b,T/C),z=C-T;for(let G=0;G<=z;G++)G===0&&T===C?v[T][G]=F:v[T][G]=F.clone().lerp(I,G/z)}for(let T=0;T<C;T++)for(let F=0;F<2*(C-T)-1;F++){let I=Math.floor(F/2);F%2===0?(p(v[T][I+1]),p(v[T+1][I]),p(v[T][I])):(p(v[T][I+1]),p(v[T+1][I+1]),p(v[T+1][I]))}}function c(S){let E=new H;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(S),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function u(){let S=new H;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];let b=m(S)/2/Math.PI+.5,R=x(S)/Math.PI+.5;o.push(b,1-R)}_(),d()}function d(){for(let S=0;S<o.length;S+=6){let E=o[S+0],b=o[S+2],R=o[S+4],C=Math.max(E,b,R),v=Math.min(E,b,R);C>.9&&v<.1&&(E<.2&&(o[S+0]+=1),b<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function g(S,E){let b=S*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function _(){let S=new H,E=new H,b=new H,R=new H,C=new Xt,v=new Xt,T=new Xt;for(let F=0,I=0;F<r.length;F+=9,I+=6){S.set(r[F+0],r[F+1],r[F+2]),E.set(r[F+3],r[F+4],r[F+5]),b.set(r[F+6],r[F+7],r[F+8]),C.set(o[I+0],o[I+1]),v.set(o[I+2],o[I+3]),T.set(o[I+4],o[I+5]),R.copy(S).add(E).add(b).divideScalar(3);let z=m(R);y(C,I+0,S,z),y(v,I+2,E,z),y(T,I+4,b,z)}}function y(S,E,b,R){R<0&&S.x===1&&(o[E]=S.x-1),b.x===0&&b.z===0&&(o[E]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function x(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ss=class n extends wa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var mn=class n extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=t/a,p=e/l,g=[],_=[],y=[],m=[];for(let x=0;x<u;x++){let S=x*p-o;for(let E=0;E<c;E++){let b=E*d-r;_.push(b,-S,0),y.push(0,0,1),m.push(E/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<a;S++){let E=S+c*x,b=S+c*(x+1),R=S+1+c*(x+1),C=S+1+c*x;g.push(E,b,C),g.push(b,R,C)}this.setIndex(g),this.setAttribute("position",new me(_,3)),this.setAttribute("normal",new me(y,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ir=class n extends an{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new H,p=new H,g=[],_=[],y=[],m=[];for(let x=0;x<=i;x++){let S=[],E=x/i,b=o+E*a,R=t*Math.cos(b),C=Math.sqrt(t*t-R*R),v=0;x===0&&o===0?v=.5/e:x===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let F=T/e,I=s+F*r;d.x=-C*Math.cos(I),d.y=R,d.z=C*Math.sin(I),_.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),m.push(F+v,1-E),S.push(c++)}u.push(S)}for(let x=0;x<i;x++)for(let S=0;S<e;S++){let E=u[x][S+1],b=u[x][S],R=u[x+1][S],C=u[x+1][S+1];(x!==0||o>0)&&g.push(E,b,C),(x!==i-1||l<Math.PI)&&g.push(b,R,C)}this.setIndex(g),this.setAttribute("position",new me(_,3)),this.setAttribute("normal",new me(y,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yr=class n extends an{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],p=new H,g=new H,_=new H;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let x=0;x<=s;x++){let S=x/s*r;g.x=(t+e*Math.cos(m))*Math.cos(S),g.y=(t+e*Math.cos(m))*Math.sin(S),g.z=e*Math.sin(m),c.push(g.x,g.y,g.z),p.x=t*Math.cos(S),p.y=t*Math.sin(S),_.subVectors(g,p).normalize(),u.push(_.x,_.y,_.z),d.push(x/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,S=(s+1)*(y-1)+m-1,E=(s+1)*(y-1)+m,b=(s+1)*y+m;l.push(x,S,b),l.push(S,E,b)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ts(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(du(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(du(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=Ts(n[e]);for(let s in i)t[s]=i[s]}return t}function du(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var zi={clone:Ts,merge:Sn},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sr=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ta=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=t,a=2*e-i;break;case yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=t,l=2*i-e;break;case yc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,g=this._weightNext,_=(i-e)/(s-e),y=_*_,m=y*_,x=-p*m+2*p*y-p*_,S=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*_+1,E=(-1-g)*m+(1.5+g)*y+.5*_,b=g*m-g*y;for(let R=0;R!==a;++R)r[R]=x*o[u+R]+S*o[c+R]+E*o[l+R]+b*o[d+R];return r}},Ra=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),d=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*u;return r}},Ca=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pa=class extends rs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(i-e)/(s-e),y=1-_;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*_;return r}let p=a*2,g=t-1;for(let _=0;_!==a;++_){let y=o[c+_],m=o[l+_],x=g*p+_*2,S=d[x],E=d[x+1],b=t*p+_*2,R=u[b],C=u[b+1],v=dp(i,e,S,R,s);r[_]=id(v,y,E,C,m)}return r}};function id(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function up(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function dp(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=id(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=up(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),sa(t.settings)&&(i.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;sa(this.settings)&&(fu(this.settings.inTangents,t),fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;sa(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&kf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,p=d-i,g=d+i;for(let _=0;_!==i;++_){let y=e[d+_];if(y!==e[p+_]||y!==e[g+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,p=o*i;for(let g=0;g!==i;++g)e[p+g]=e[d+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=xa;var os=class extends Hn{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Dr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};Ia.prototype.ValueTypeName="color";var La=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};La.prototype.ValueTypeName="number";var Da=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jr=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Hn{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Dr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};Na.prototype.ValueTypeName="vector";var Ua=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let g=c[d],_=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sd=new Ua,Fa=class{constructor(t){this.manager=t!==void 0?t:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$r=class extends rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gc=new Pe,mu=new H,gu=new H,Kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ra=new H,oa=new qn,ui=new H,Qr=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,oa,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ra,oa,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new H,xu=new Xt,_u=new Xt,fn=class extends Qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,xu,_u),e.subVectors(_u,xu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($l*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mc=class extends Kr{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Or*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},or=class extends rr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Sc=class extends Kr{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},ar=class extends rr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},lr=class extends Qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ys=-90,Js=1,cr=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ys,Js,t,e);s.layers=this.layers,this.add(s);let r=new fn(Ys,Js,t,e);r.layers=this.layers,this.add(r);let o=new fn(Ys,Js,t,e);o.layers=this.layers,this.add(o);let a=new fn(Ys,Js,t,e);a.layers=this.layers,this.add(a);let l=new fn(Ys,Js,t,e);l.layers=this.layers,this.add(l);let c=new fn(Ys,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,p,g),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Oa=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},jr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=fp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function fp(){this._document.hidden===!1&&this.reset()}var qc="\\[\\]\\.:\\/",pp=new RegExp("["+qc+"]","g"),Yc="[^"+qc+"]",mp="[^"+qc.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",Yc),xp=/(WCOD+)?/.source.replace("WCOD",mp),_p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),yp=new RegExp("^"+gp+xp+_p+vp+"$"),Mp=["material","materials","bones","map"],bc=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(t){let e=yp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=bc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var Zc=class Zc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Zc.prototype.isMatrix2=!0;var wc=Zc;function Jc(n,t,e,i){let s=Sp(i);switch(e){case Fc:return n*t;case Bc:return n*t/s.components*s.byteLength;case qa:return n*t/s.components*s.byteLength;case ls:return n*t*2/s.components*s.byteLength;case Ya:return n*t*2/s.components*s.byteLength;case Oc:return n*t*3/s.components*s.byteLength;case si:return n*t*4/s.components*s.byteLength;case Ja:return n*t*4/s.components*s.byteLength;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:case ja:return Math.max(n,16)*Math.max(t,8)/4;case $a:case Qa:return Math.max(n,8)*Math.max(t,8)/2;case Za:case tl:case nl:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case el:case uo:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vl:case yl:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sl:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fo:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sp(n){switch(n){case Dn:case Lc:return{byteLength:1,components:1};case fr:case Dc:case xn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case ni:case Va:case ii:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ed(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function wp(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((g,_)=>g.start-_.start);let p=0;for(let g=1;g<d.length;g++){let _=d[p],y=d[g];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++p,d[p]=y)}d.length=p+1;for(let g=0,_=d.length;g<_;g++){let y=d[g];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`uniform sampler2D dfgLUT;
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
}`,b0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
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
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform float backgroundBlurriness;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,Qm=`#define TOON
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
}`,jm=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Tp,alphahash_pars_fragment:Ep,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Np,begin_vertex:Up,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:Bp,bumpmap_pars_fragment:zp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Vp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Jp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Kp,displacementmap_vertex:Qp,emissivemap_fragment:jp,emissivemap_pars_fragment:Zp,colorspace_fragment:t0,colorspace_pars_fragment:e0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:d0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:x0,lights_toon_pars_fragment:_0,lights_phong_fragment:v0,lights_phong_pars_fragment:y0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:b0,lights_fragment_maps:w0,lights_fragment_end:T0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:I0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:O0,morphcolor_vertex:B0,morphnormal_vertex:z0,morphtarget_pars_vertex:k0,morphtarget_vertex:H0,normal_fragment_begin:G0,normal_fragment_maps:V0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:Q0,opaque_fragment:j0,packing:Z0,premultiplied_alpha_fragment:tm,project_vertex:em,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:om,shadowmap_pars_vertex:am,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:dm,skinnormal_vertex:fm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:xm,transmission_fragment:_m,transmission_pars_fragment:vm,uv_pars_fragment:ym,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:bm,background_vert:wm,background_frag:Tm,backgroundCube_vert:Em,backgroundCube_frag:Am,cube_vert:Rm,cube_frag:Cm,depth_vert:Pm,depth_frag:Im,distance_vert:Lm,distance_frag:Dm,equirect_vert:Nm,equirect_frag:Um,linedashed_vert:Fm,linedashed_frag:Om,meshbasic_vert:Bm,meshbasic_frag:zm,meshlambert_vert:km,meshlambert_frag:Hm,meshmatcap_vert:Gm,meshmatcap_frag:Vm,meshnormal_vert:Wm,meshnormal_frag:Xm,meshphong_vert:qm,meshphong_frag:Ym,meshphysical_vert:Jm,meshphysical_frag:$m,meshtoon_vert:Km,meshtoon_frag:Qm,points_vert:jm,points_frag:Zm,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},Rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Mi={basic:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Sn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Sn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Sn([Rt.points,Rt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Sn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Sn([Rt.common,Rt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Sn([Rt.sprite,Rt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Sn([Rt.common,Rt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Sn([Rt.lights,Rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Mi.physical={uniforms:Sn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var El={r:0,b:0,g:0},sg=new Pe,Ad=new ne;Ad.set(-1,0,0,0,1,0,0,0,1);function rg(n,t,e,i,s,r){let o=new zt(0),a=s===!0?0:1,l,c,u=null,d=0,p=null;function g(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let b=S.backgroundBlurriness>0;E=t.get(E,b)}return E}function _(S){let E=!1,b=g(S);b===null?m(o,a):b&&b.isColor&&(m(b,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,E){let b=g(E);b&&b.isCubeTexture?(c===void 0&&(c=new ie(new kn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Ts(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ad),c.material.toneMapped=ce.getTransfer(b.colorSpace)!==xe,(u!==b||d!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,p=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ie(new mn(2,2),new ln({name:"BackgroundMaterial",uniforms:Ts(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ce.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,p=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,E){S.getRGB(El,Xc(n)),e.buffers.color.setClear(El.r,El.g,El.b,E,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:_,addToRenderList:y,dispose:x}}function og(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(z,G,J,N,$){let tt=!1,K=d(z,N,J,G);r!==K&&(r=K,c(r.object)),tt=g(z,N,J,$),tt&&_(z,N,J,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,b(z,G,J,N),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function u(z){return n.deleteVertexArray(z)}function d(z,G,J,N){let $=N.wireframe===!0,tt=i[G.id];tt===void 0&&(tt={},i[G.id]=tt);let K=z.isInstancedMesh===!0?z.id:0,f=tt[K];f===void 0&&(f={},tt[K]=f);let j=f[J.id];j===void 0&&(j={},f[J.id]=j);let rt=j[$];return rt===void 0&&(rt=p(l()),j[$]=rt),rt}function p(z){let G=[],J=[],N=[];for(let $=0;$<e;$++)G[$]=0,J[$]=0,N[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:J,attributeDivisors:N,object:z,attributes:{},index:null}}function g(z,G,J,N){let $=r.attributes,tt=G.attributes,K=0,f=J.getAttributes();for(let j in f)if(f[j].location>=0){let ot=$[j],pt=tt[j];if(pt===void 0&&(j==="instanceMatrix"&&z.instanceMatrix&&(pt=z.instanceMatrix),j==="instanceColor"&&z.instanceColor&&(pt=z.instanceColor)),ot===void 0||ot.attribute!==pt||pt&&ot.data!==pt.data)return!0;K++}return r.attributesNum!==K||r.index!==N}function _(z,G,J,N){let $={},tt=G.attributes,K=0,f=J.getAttributes();for(let j in f)if(f[j].location>=0){let ot=tt[j];ot===void 0&&(j==="instanceMatrix"&&z.instanceMatrix&&(ot=z.instanceMatrix),j==="instanceColor"&&z.instanceColor&&(ot=z.instanceColor));let pt={};pt.attribute=ot,ot&&ot.data&&(pt.data=ot.data),$[j]=pt,K++}r.attributes=$,r.attributesNum=K,r.index=N}function y(){let z=r.newAttributes;for(let G=0,J=z.length;G<J;G++)z[G]=0}function m(z){x(z,0)}function x(z,G){let J=r.newAttributes,N=r.enabledAttributes,$=r.attributeDivisors;J[z]=1,N[z]===0&&(n.enableVertexAttribArray(z),N[z]=1),$[z]!==G&&(n.vertexAttribDivisor(z,G),$[z]=G)}function S(){let z=r.newAttributes,G=r.enabledAttributes;for(let J=0,N=G.length;J<N;J++)G[J]!==z[J]&&(n.disableVertexAttribArray(J),G[J]=0)}function E(z,G,J,N,$,tt,K){K===!0?n.vertexAttribIPointer(z,G,J,$,tt):n.vertexAttribPointer(z,G,J,N,$,tt)}function b(z,G,J,N){y();let $=N.attributes,tt=J.getAttributes(),K=G.defaultAttributeValues;for(let f in tt){let j=tt[f];if(j.location>=0){let rt=$[f];if(rt===void 0&&(f==="instanceMatrix"&&z.instanceMatrix&&(rt=z.instanceMatrix),f==="instanceColor"&&z.instanceColor&&(rt=z.instanceColor)),rt!==void 0){let ot=rt.normalized,pt=rt.itemSize,Ut=t.get(rt);if(Ut===void 0)continue;let Y=Ut.buffer,Mt=Ut.type,Lt=Ut.bytesPerElement,qt=Mt===n.INT||Mt===n.UNSIGNED_INT||rt.gpuType===Va;if(rt.isInterleavedBufferAttribute){let Tt=rt.data,Vt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Te=rt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Jt=0;Jt<j.locationSize;Jt++)x(j.location+Jt,Tt.meshPerAttribute);z.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Jt=0;Jt<j.locationSize;Jt++)m(j.location+Jt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Jt=0;Jt<j.locationSize;Jt++)E(j.location+Jt,pt/j.locationSize,Mt,ot,Vt*Lt,(Te+pt/j.locationSize*Jt)*Lt,qt)}else{if(rt.isInstancedBufferAttribute){for(let Tt=0;Tt<j.locationSize;Tt++)x(j.location+Tt,rt.meshPerAttribute);z.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Tt=0;Tt<j.locationSize;Tt++)m(j.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Tt=0;Tt<j.locationSize;Tt++)E(j.location+Tt,pt/j.locationSize,Mt,ot,pt*Lt,pt/j.locationSize*Tt*Lt,qt)}}else if(K!==void 0){let ot=K[f];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(j.location,ot);break;case 3:n.vertexAttrib3fv(j.location,ot);break;case 4:n.vertexAttrib4fv(j.location,ot);break;default:n.vertexAttrib1fv(j.location,ot)}}}}S()}function R(){F();for(let z in i){let G=i[z];for(let J in G){let N=G[J];for(let $ in N){let tt=N[$];for(let K in tt)u(tt[K].object),delete tt[K];delete N[$]}}delete i[z]}}function C(z){if(i[z.id]===void 0)return;let G=i[z.id];for(let J in G){let N=G[J];for(let $ in N){let tt=N[$];for(let K in tt)u(tt[K].object),delete tt[K];delete N[$]}}delete i[z.id]}function v(z){for(let G in i){let J=i[G];for(let N in J){let $=J[N];if($[z.id]===void 0)continue;let tt=$[z.id];for(let K in tt)u(tt[K].object),delete tt[K];delete $[z.id]}}}function T(z){for(let G in i){let J=i[G],N=z.isInstancedMesh===!0?z.id:0,$=J[N];if($!==void 0){for(let tt in $){let K=$[tt];for(let f in K)u(K[f].object),delete K[f];delete $[tt]}delete J[N],Object.keys(J).length===0&&delete i[G]}}}function F(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function ag(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==si&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Dn&&v!==ii&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,maxSamples:R,samples:C}}function cg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ti,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let g=d.length!==0||p||i!==0||s;return s=p,i=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,g){let _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,x=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let S=r?0:i,E=S*4,b=x.clippingState||null;l.value=b,b=u(_,p,E,g);for(let R=0;R!==E;++R)b[R]=e[R];x.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,p,g,_){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let x=g+y*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,b=g;E!==y;++E,b+=4)o.copy(d[E]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var xo=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Fi});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=pn),new cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},rd=256,hg=3,ug=20,Rd=256,Cd=16,dg=3,fg=new H,pg=new zt,Rl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new ie(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=fg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(pg));let m=new cr(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=g,l.autoClearStencil=_,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rd,ed(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===dr?this._setSize(t.image.length===0?rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=od(t,!1,!1),i=Math.log2(t)-hg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=od(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===bs||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mg(),this._integrationMaterial=gg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-dg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Rd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function od(n,t,e){return new xo(n,{minFilter:ei,generateMipmaps:t,type:xn,colorSpace:Nr,depthBuffer:e})}function _o(n,t,e){return new ln({name:n,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:gn,blending:Fi,depthTest:!1,depthWrite:!1})}function mg(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rd}u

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
	`)}function gg(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cd}},`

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
	`)}function xg(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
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
	`)}function ad(){return _o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ld(){return _o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _g(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===ka||g===Ha)if(t.has(p)){let _=t.get(p).texture;return a(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let y=new xo(_.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,_=g===ka||g===Ha,y=g===bs||g===dr;if(_||y){let m=e.get(p),x=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new Rl(n)),m=_?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let S=p.image;return _&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new Rl(n)),m=_?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,g){return g===ka?p.mapping=bs:g===Ha&&(p.mapping=dr),p}function l(p){let g=0,_=6;for(let y=0;y<_;y++)p[y]!==void 0&&g++;return g===_}function c(p){let g=p.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function u(p){let g=p.target;g.removeEventListener("dispose",u);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function vg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Lr("WebGLRenderer: "+i+" extension not supported."),s}}}function yg(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(_){let y=_.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(_){let y=_.index,m=_.attributes.position,x=0;if(m===void 0)return;let S=y!==null?y.array.length:m.array.length/3-1,E=m.count>=65535?Vr:Gr,b=new E(Math.ceil(S/3)*6,1),R=b.array;if(y!==null){let v=y.array;x=y.version;for(let T=0,F=0;T<S;T+=3){let I=v[T+0],z=v[T+1],G=v[T+2];R[F++]=I,R[F++]=z,R[F++]=z,R[F++]=G,R[F++]=G,R[F++]=I}}else{x=m.version;for(let v=0,T=0;v<S;v+=3){let F=v+0,I=v+1,z=v+2;R[T++]=F,R[T++]=I,R[T++]=I,R[T++]=z,R[T++]=z,R[T++]=F}}b.version=x;let C=r.get(_);C&&t.remove(C),r.set(_,b)}function p(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&d(_)}else d(_);return r.get(_)}function g(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:p,dispose:g}}function Mg(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),e.update(p,i,g))}function u(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let y=0;for(let m=0;m<g;m++)y+=p[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Sg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bg(n,t,e){let i=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==d){let F=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",F)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;g===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let b=a.attributes.position.count*E,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let C=new Float32Array(b*R*4*d),v=new Br(C,b,R,d);v.type=ii,v.needsUpdate=!0;let T=E*4;for(let I=0;I<d;I++){let z=m[I],G=x[I],J=S[I],N=b*R*4*I;for(let $=0;$<z.count;$++){let tt=$*T;g===!0&&(s.fromBufferAttribute(z,$),C[N+tt+0]=s.x,C[N+tt+1]=s.y,C[N+tt+2]=s.z,C[N+tt+3]=0),_===!0&&(s.fromBufferAttribute(G,$),C[N+tt+4]=s.x,C[N+tt+5]=s.y,C[N+tt+6]=s.z,C[N+tt+7]=0),y===!0&&(s.fromBufferAttribute(J,$),C[N+tt+8]=s.x,C[N+tt+9]=s.y,C[N+tt+10]=s.z,C[N+tt+11]=J.itemSize===4?s.w:1)}}p={count:d,texture:v,size:new Xt(b,R)},i.set(a,p),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function wg(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return p}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Tg={[to]:"LINEAR_TONE_MAPPING",[eo]:"REINHARD_TONE_MAPPING",[no]:"CINEON_TONE_MAPPING",[Ss]:"ACES_FILMIC_TONE_MAPPING",[so]:"AGX_TONE_MAPPING",[ro]:"NEUTRAL_TONE_MAPPING",[io]:"CUSTOM_TONE_MAPPING"};function Eg(n,t,e,i,s,r){let o=new je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new an;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));let d=new sr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ie(u,d),g=new lr(-1,1,1,-1,0,1),_=null,y=null,m=!1,x,S=null,E=[],b=!1;this.setSize=function(R,C){o.setSize(R,C),a!==null&&a.setSize(R,C),l!==null&&l.setSize(R,C);for(let v=0;v<E.length;v++){let T=E[v];T.setSize&&T.setSize(R,C)}},this.setEffects=function(R){E=R,b=E.length>0&&E[0].isRenderPass===!0;let C=o.width,v=o.height;E.length>0&&a===null&&(a=new je(C,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new je(C,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(F=>F.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ui(C,v),r===!0&&(c.format=Oi,c.type=ws)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let F=0;F<E.length;F++){let I=E[F];I.setSize&&I.setSize(C,v),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,C){if(m||R.toneMapping===vi&&E.length===0)return!1;if(S=C,C!==null){let v=C.width,T=C.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return b===!1&&R.setRenderTarget(o),x=R.toneMapping,R.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(R,C){R.toneMapping=x,m=!0;let v=o,T=a;for(let F=0;F<E.length;F++){let I=E[F];I.enabled!==!1&&(I.render(R,T,v,C),I.needsSwap!==!1&&(v=T,T=T===a?l:a))}if(_!==R.outputColorSpace||y!==R.toneMapping){_=R.outputColorSpace,y=R.toneMapping,d.defines={},ce.getTransfer(_)===xe&&(d.defines.SRGB_TRANSFER="");let F=Tg[y];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(S),R.render(p,g),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Pd=new An,Id=new Ui(1,1),Ld=new Xr(1),Dd=new Br,Nd=new ya,Ud=new Wr,cd=[],hd=[],ud=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pl(n,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ag(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function Cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function Pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;fd.set(i),n.uniformMatrix2fv(this.addr,!1,fd),en(e,i)}}function Lg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;dd.set(i),n.uniformMatrix3fv(this.addr,!1,dd),en(e,i)}}function Dg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;ud.set(i),n.uniformMatrix4fv(this.addr,!1,ud),en(e,i)}}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function Bg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function Hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function Il(n){return n.version===0&&(n.compareFunction=Hc,n.needsUpdate=!0),n}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Il(Id):r=Pd,e.setTexture2D(t||r,s)}function Vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nd,s)}function Wg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Il(Ld):r=Ud,e.setTextureCube(t||r,s)}function Xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dd,s)}function qg(n){switch(n){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(n,t){n.uniform1fv(this.addr,t)}function Jg(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function $g(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function Kg(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function Qg(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jg(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Zg(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function tx(n,t){n.uniform1iv(this.addr,t)}function ex(n,t){n.uniform2iv(this.addr,t)}function nx(n,t){n.uniform3iv(this.addr,t)}function ix(n,t){n.uniform4iv(this.addr,t)}function sx(n,t){n.uniform1uiv(this.addr,t)}function rx(n,t){n.uniform2uiv(this.addr,t)}function ox(n,t){n.uniform3uiv(this.addr,t)}function ax(n,t){n.uniform4uiv(this.addr,t)}function lx(n,t,e){let i=this.cache,s=t.length,r=Pl(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Il(Id):o=Pd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function cx(n,t,e){let i=this.cache,s=t.length,r=Pl(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nd,r[o])}function hx(n,t,e){let i=this.cache,s=t.length,r=Pl(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Il(Ld):o=Ud;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ux(n,t,e){let i=this.cache,s=t.length,r=Pl(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dd,r[o])}function dx(n){switch(n){case 5126:return Yg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return jg;case 35676:return Zg;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}var nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qg(e.type)}},ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dx(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},th=/(\w+)(\])?(\[|\.)?/g;function pd(n,t){n.seq.push(t),n.map[t.id]=t}function fx(n,t,e){let i=n.name,s=i.length;for(th.lastIndex=0;;){let r=th.exec(i),o=th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pd(e,c===void 0?new nh(a,n,t):new ih(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new sh(a),pd(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);fx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function md(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var px=37297,mx=0;function gx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var gd=new ne;function xx(n){ce._getMatrix(gd,ce.workingColorSpace,n);let t=`mat3( ${gd.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Ur:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gx(n.getShaderSource(t),a)}else return r}function _x(n,t){let e=xx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vx={[to]:"Linear",[eo]:"Reinhard",[no]:"Cineon",[Ss]:"ACESFilmic",[so]:"AgX",[ro]:"Neutral",[io]:"Custom"};function yx(n,t){let e=vx[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new H;function Mx(){ce.getLuminanceCoefficients(Al);let n=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function bx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function go(n){return n!==""}function _d(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(n){return n.replace(Tx,Ex)}function Ex(n,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rh(e)}var Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(n){return n.replace(Ax,Rx)}function Rx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Cx={[Zr]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function Px(n){return Cx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ix={[dr]:"ENVMAP_MODE_REFRACTION"};function Lx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dx={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[ku]:"ENVMAP_BLENDING_ADD"};function Nx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ux(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Px(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Lx(e),d=Nx(e),p=Sx(e),g=bx(r),_=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),m.length>0&&(m+=`
`)):(y=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?oe.tonemapping_pars_fragment:"",e.toneMapping!==vi?yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,_x("linearToOutputTexel",e.outputColorSpace),Mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=rh(o),o=_d(o,e),o=vd(o,e),a=rh(a),a=_d(a,e),a=vd(a,e),o=yd(o),a=yd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=x+y+o,E=x+m+a,b=md(s,s.VERTEX_SHADER,S),R=md(s,s.FRAGMENT_SHADER,E);s.attachShader(_,b),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(b)||"",J=s.getShaderInfoLog(R)||"",N=z.trim(),$=G.trim(),tt=J.trim(),K=!0,f=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,R);else{let j=xd(s,b,"vertex"),rt=xd(s,R,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+j+`
`+rt)}else N!==""?Qt("WebGLProgram: Program Info Log:",N):($===""||tt==="")&&(f=!1);f&&(I.diagnostics={runnable:K,programLog:N,vertexShader:{log:$,prefix:y},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(b),s.deleteShader(R),v=new pr(s,_),T=wx(s,_)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,px)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=R,this}var Fx=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ah(t),e.set(t,i)),i}},ah=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Ox(n){return n===ls||n===uo||n===fo}function Bx(n,t,e,i,s,r){let o=new zr,a=new oh,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,F,I,z,G){let J=I.fog,N=z.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,tt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=t.get(v.envMap||$,tt),f=p[v.type],j=i.precision;v.precision!==null&&(j=i.getMaxPrecision(v.precision),j!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=rt!==void 0?rt.length:0,pt=0;N.morphAttributes.position!==void 0&&(pt=1),N.morphAttributes.normal!==void 0&&(pt=2),N.morphAttributes.color!==void 0&&(pt=3);let Ut,Y,Mt,Lt;if(f){let wt=Mi[f];Ut=wt.vertexShader,Y=wt.fragmentShader}else{Ut=v.vertexShader,Y=v.fragmentShader;let wt=a.getVertexShaderStage(v),_e=a.getFragmentShaderStage(v);a.update(v,wt,_e),Mt=wt.id,Lt=_e.id}let qt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Vt=z.isInstancedMesh===!0,Te=z.isBatchedMesh===!0,Jt=!!v.map,he=!!v.matcap,Et=!!K,ae=Et&&K.isPMREMTexture===!0,ge=!!v.aoMap,Fe=!!v.lightMap,vn=!!v.bumpMap&&v.wireframe===!1,ue=!!v.normalMap,cn=!!v.displacementMap,Se=!!v.emissiveMap,En=!!v.metalnessMap,In=!!v.roughnessMap,hn=v.anisotropy>0,B=v.clearcoat>0,Ke=v.diffuseRoughness>0,Ee=v.dispersion>0,Re=v.retroreflectivity>0,St=v.iridescence>0,ke=v.sheen>0,Pt=v.transmission>0,Gt=hn&&!!v.anisotropyMap,P=B&&!!v.clearcoatMap,h=B&&!!v.clearcoatNormalMap,k=B&&!!v.clearcoatRoughnessMap,at=Ke&&!!v.diffuseRoughnessMap,et=St&&!!v.iridescenceMap,_t=St&&!!v.iridescenceThicknessMap,xt=ke&&!!v.sheenColorMap,Z=ke&&!!v.sheenRoughnessMap,nt=!!v.specularMap,vt=!!v.specularColorMap,L=!!v.specularIntensityMap,it=Pt&&!!v.transmissionMap,Q=Pt&&!!v.thicknessMap,ut=!!v.gradientMap,ht=!!v.alphaMap,mt=v.alphaTest>0,Ft=!!v.alphaHash,Kt=!!v.extensions,ft=vi;v.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let kt=ae?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,te={shaderID:f,shaderType:v.type,shaderName:v.name,vertexShader:Ut,fragmentShader:Y,defines:v.defines,customVertexShaderID:Mt,customFragmentShaderID:Lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:Te,batchingColor:Te&&z._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&z.instanceColor!==null,instancingMorph:Vt&&z.morphTexture!==null,outputColorSpace:qt===null?n.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Jt,matcap:he,envMap:Et,envMapMode:Et&&K.mapping,envMapPMREM:ae,envMapMaxLod:ae?kt.length-1:null,envMapSize:ae?kt[0].width:null,aoMap:ge,lightMap:Fe,bumpMap:vn,normalMap:ue,displacementMap:cn,emissiveMap:Se,normalMapObjectSpace:ue&&v.normalMapType===Vu,normalMapTangentSpace:ue&&v.normalMapType===Tl,packedNormalMap:ue&&v.normalMapType===Tl&&Ox(v.normalMap.format),metalnessMap:En,roughnessMap:In,anisotropy:hn,anisotropyMap:Gt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:h,clearcoatRoughnessMap:k,diffuseRoughness:Ke,diffuseRoughnessMap:at,dispersion:Ee,retroreflection:Re,iridescence:St,iridescenceMap:et,iridescenceThicknessMap:_t,sheen:ke,sheenColorMap:xt,sheenRoughnessMap:Z,specularMap:nt,specularColorMap:vt,specularIntensityMap:L,transmission:Pt,transmissionMap:it,thicknessMap:Q,gradientMap:ut,opaque:v.transparent===!1&&v.blending===ur&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:mt,alphaHash:Ft,combine:v.combine,mapUv:Jt&&g(v.map.channel),aoMapUv:ge&&g(v.aoMap.channel),lightMapUv:Fe&&g(v.lightMap.channel),bumpMapUv:vn&&g(v.bumpMap.channel),normalMapUv:ue&&g(v.normalMap.channel),displacementMapUv:cn&&g(v.displacementMap.channel),emissiveMapUv:Se&&g(v.emissiveMap.channel),metalnessMapUv:En&&g(v.metalnessMap.channel),roughnessMapUv:In&&g(v.roughnessMap.channel),anisotropyMapUv:Gt&&g(v.anisotropyMap.channel),clearcoatMapUv:P&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:h&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(v.sheenRoughnessMap.channel),specularMapUv:nt&&g(v.specularMap.channel),specularColorMapUv:vt&&g(v.specularColorMap.channel),specularIntensityMapUv:L&&g(v.specularIntensityMap.channel),transmissionMapUv:it&&g(v.transmissionMap.channel),thicknessMapUv:Q&&g(v.thicknessMap.channel),alphaMapUv:ht&&g(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ue||hn),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!N.attributes.uv&&(Jt||ht),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:pt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Jt&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===xe,decodeVideoTextureEmissive:Se&&v.emissiveMap.isVideoTexture===!0&&ce.getTransfer(v.emissiveMap.colorSpace)===xe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xi,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Kt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&v.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function y(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)T.push(F),T.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(m(T,v),x(T,v),T.push(n.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let T=p[v.type],F;if(T){let I=Mi[T];F=zi.clone(I.uniforms)}else F=v.uniforms;return F}function E(v,T){let F=u.get(T);return F!==void 0?++F.usedTimes:(F=new Ux(n,T,v,s),c.push(F),u.set(T,F)),F}function b(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function R(v){a.remove(v)}function C(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:C}}function zx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function kx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Sd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,_,y,m,x){let S=n[t];return S===void 0?(S={id:p.id,object:p,geometry:g,material:_,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:m,group:x},n[t]=S):(S.id=p.id,S.object=p,S.geometry=g,S.material=_,S.materialVariant=o(p),S.groupOrder=y,S.renderOrder=p.renderOrder,S.z=m,S.group=x),t++,S}function l(p,g,_,y,m,x,S){S.reversedDepth===!0&&(m=-m);let E=a(p,g,_,y,m,x);_.transmission>0?i.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(p,g,_,y,m,x){let S=a(p,g,_,y,m,x);_.transmission>0?i.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function u(p,g){e.length>1&&e.sort(p||kx),i.length>1&&i.sort(g||Sd),s.length>1&&s.sort(g||Sd)}function d(){for(let p=t,g=n.length;p<g;p++){let _=n[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Hx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new bd,n.set(i,[o])):s>=r.length?(o=new bd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Gx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new zt};break;case"SpotLight":e={position:new H,direction:new H,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Vx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Wx=0;function Xx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qx(n){let t=new Gx,e=Vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new Pe,o=new Pe;function a(c){let u=0,d=0,p=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let g=0,_=0,y=0,m=0,x=0,S=0,E=0,b=0,R=0,C=0,v=0,T=0,F=0,I=0;c.sort(Xx);for(let G=0,J=c.length;G<J;G++){let N=c[G],$=N.color,tt=N.intensity,K=N.distance,f=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ls?f=N.shadow.map.texture:f=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=$.r*tt,d+=$.g*tt,p+=$.b*tt;else if(N.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(N.sh.coefficients[j],tt);I++}else if(N.isSunLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let rt=N.shadow,ot=e.get(N);ot.shadowIntensity=rt.intensity,ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),i.sunShadow[_]=ot,i.sunShadowMap[_]=f;let pt=rt.getViewportCount();for(let Ut=0;Ut<pt;Ut++)i.sunShadowMatrix[y+Ut]=rt.getMatrix(Ut),i.sunShadowCascade[y+Ut]=rt._cascadeData[Ut];y+=pt,_++}i.sun[g]=j,g++}else if(N.isDirectionalLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let rt=N.shadow,ot=e.get(N);ot.shadowIntensity=rt.intensity,ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,i.directionalShadow[m]=ot,i.directionalShadowMap[m]=f,i.directionalShadowMatrix[m]=N.shadow.matrix,R++}i.directional[m]=j,m++}else if(N.isSpotLight){let j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy($).multiplyScalar(tt),j.distance=K,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,i.spot[S]=j;let rt=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,rt.updateMatrices(N),N.castShadow&&F++),i.spotLightMatrix[S]=rt.matrix,N.castShadow){let ot=e.get(N);ot.shadowIntensity=rt.intensity,ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,i.spotShadow[S]=ot,i.spotShadowMap[S]=f,v++}S++}else if(N.isRectAreaLight){let j=t.get(N);j.color.copy($).multiplyScalar(tt),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),i.rectArea[E]=j,E++}else if(N.isPointLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let rt=N.shadow,ot=e.get(N);ot.shadowIntensity=rt.intensity,ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,ot.shadowCameraNear=rt.camera.near,ot.shadowCameraFar=rt.camera.far,i.pointShadow[x]=ot,i.pointShadowMap[x]=f,i.pointShadowMatrix[x]=N.shadow.matrix,C++}i.point[x]=j,x++}else if(N.isHemisphereLight){let j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(tt),j.groundColor.copy(N.groundColor).multiplyScalar(tt),i.hemi[b]=j,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let z=i.hash;(z.sunLength!==g||z.directionalLength!==m||z.pointLength!==x||z.spotLength!==S||z.rectAreaLength!==E||z.hemiLength!==b||z.numSunShadows!==_||z.numDirectionalShadows!==R||z.numPointShadows!==C||z.numSpotShadows!==v||z.numSpotMaps!==T||z.numLightProbes!==I)&&(i.sun.length=g,i.directional.length=m,i.spot.length=S,i.rectArea.length=E,i.point.length=x,i.hemi.length=b,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-F,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=I,z.sunLength=g,z.directionalLength=m,z.pointLength=x,z.spotLength=S,z.rectAreaLength=E,z.hemiLength=b,z.numSunShadows=_,z.numDirectionalShadows=R,z.numPointShadows=C,z.numSpotShadows=v,z.numSpotMaps=T,z.numLightProbes=I,i.version=Wx++)}function l(c,u){let d=0,p=0,g=0,_=0,y=0,m=0,x=u.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let b=c[S];if(b.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(x),d++}else if(b.isDirectionalLight){let R=i.directional[p];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),p++}else if(b.isSpotLight){let R=i.spot[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),_++}else if(b.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let R=i.point[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),g++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function wd(n){let t=new qx(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wd(n),t.set(s,[a])):r>=o.length?(a=new wd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,Kx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Qx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Td=new Pe,mo=new H,eh=new H;function jx(n,t,e){let i=new is,s=new Xt,r=new Xt,o=new Ue,a=new Ta,l=new Ea,c={},u=e.maxTextureSize,d={[gi]:gn,[gn]:gi,[xi]:xi},p=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Jx,fragmentShader:$x}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let _=new an;_.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ie(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let x=this.type;this.render=function(C,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===za&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let F=n.getRenderTarget(),I=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Fi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let J=x!==this.type;J&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach($=>$.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,$=C.length;N<$;N++){let tt=C[N],K=tt.shadow;if(K===void 0){Qt("WebGLShadowMap:",tt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let f=K.getFrameExtents();s.multiply(f),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/f.x),s.x=r.x*f.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/f.y),s.y=r.y*f.y,K.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=j,K.map===null||J===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===hr){if(tt.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new je(s.x,s.y,{format:ls,type:xn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),K.map.texture.name=tt.name+".shadowMap",K.map.depthTexture=new Ui(s.x,s.y,ii),K.map.depthTexture.name=tt.name+".shadowMapDepth",K.map.depthTexture.format=Ni,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=on,K.map.depthTexture.magFilter=on}else tt.isPointLight?(K.map=new xo(s.x),K.map.depthTexture=new Xr(s.x,ni)):(K.map=new je(s.x,s.y),K.map.depthTexture=new Ui(s.x,s.y,ni)),K.map.depthTexture.name=tt.name+".shadowMap",K.map.depthTexture.format=Ni,this.type===Zr?(K.map.depthTexture.compareFunction=j?kc:zc,K.map.depthTexture.minFilter=pn,K.map.depthTexture.magFilter=pn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=on,K.map.depthTexture.magFilter=on);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let rt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();tt.isPointLight!==!0&&K.updateMatrices(tt,T);let ot=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:T.layers;for(let pt=0;pt<rt;pt++){let Ut=K.getCamera(pt);if(tt.isPointLight){let Y=K.camera,Mt=K.matrix,Lt=tt.distance||Y.far;Lt!==Y.far&&(Y.far=Lt,Y.updateProjectionMatrix()),mo.setFromMatrixPosition(tt.matrixWorld),Y.position.copy(mo),eh.copy(Y.position),eh.add(Kx[pt]),Y.up.copy(Qx[pt]),Y.lookAt(eh),Y.updateMatrixWorld(),Mt.makeTranslation(-mo.x,-mo.y,-mo.z),Td.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Td,Y.coordinateSystem,Y.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(K.map),n.clear());let Y=K.getViewport(pt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),G.viewport(o)}i=K.getFrustum(pt),b(v,T,Ut,tt,ot,this.type)}K.isPointLightShadow!==!0&&this.type===hr&&S(K,T),K.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(F,I,z)};function S(C,v){let T=t.update(y);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null?C.mapPass=new je(s.x,s.y,{format:ls,type:xn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),p.uniforms.shadow_pass.value=C.map.depthTexture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(v,null,T,p,y,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(v,null,T,g,y,null)}function E(C,v,T,F){let I=null,z=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)I=z;else if(I=T.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=I.uuid,J=v.uuid,N=c[G];N===void 0&&(N={},c[G]=N);let $=N[J];$===void 0&&($=I.clone(),N[J]=$,v.addEventListener("dispose",R)),I=$}if(I.visible=v.visible,I.wireframe=v.wireframe,F===hr?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:d[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=n.properties.get(I);G.light=T}return I}function b(C,v,T,F,I,z){if(C.visible===!1)return;if(C.layers.test(I)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&z===hr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let N=t.update(C),$=C.material;if(Array.isArray($)){let tt=N.groups;for(let K=0,f=tt.length;K<f;K++){let j=tt[K],rt=$[j.materialIndex];if(rt&&rt.visible){let ot=E(C,rt,F,z);C.onBeforeShadow(n,C,v,T,N,ot,j),n.renderBufferDirect(T,null,N,ot,C,j),C.onAfterShadow(n,C,v,T,N,ot,j)}}}else if($.visible){let tt=E(C,$,F,z);C.onBeforeShadow(n,C,v,T,N,tt,null),n.renderBufferDirect(T,null,N,tt,C,null),C.onAfterShadow(n,C,v,T,N,tt,null)}}let J=C.children;for(let N=0,$=J.length;N<$;N++)b(J[N],v,T,F,I,z)}function R(C){C.target.removeEventListener("dispose",R);for(let T in c){let F=c[T],I=C.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Zx(n,t){function e(){let L=!1,it=new Ue,Q=null,ut=new Ue(0,0,0,0);return{setMask:function(ht){Q!==ht&&!L&&(n.colorMask(ht,ht,ht,ht),Q=ht)},setLocked:function(ht){L=ht},setClear:function(ht,mt,Ft,Kt,ft){ft===!0&&(ht*=Kt,mt*=Kt,Ft*=Kt),it.set(ht,mt,Ft,Kt),ut.equals(it)===!1&&(n.clearColor(ht,mt,Ft,Kt),ut.copy(it))},reset:function(){L=!1,Q=null,ut.set(-1,0,0,0)}}}function i(){let L=!1,it=!1,Q=null,ut=null,ht=null;return{setReversed:function(mt){if(it!==mt){let Ft=t.get("EXT_clip_control");mt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),it=mt;let Kt=ht;ht=null,this.setClear(Kt)}},getReversed:function(){return it},setTest:function(mt){mt?Tt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(mt){Q!==mt&&!L&&(n.depthMask(mt),Q=mt)},setFunc:function(mt){if(it&&(mt=td[mt]),ut!==mt){switch(mt){case ca:n.depthFunc(n.NEVER);break;case ha:n.depthFunc(n.ALWAYS);break;case ua:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case da:n.depthFunc(n.EQUAL);break;case fa:n.depthFunc(n.GEQUAL);break;case pa:n.depthFunc(n.GREATER);break;case ma:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=mt}},setLocked:function(mt){L=mt},setClear:function(mt){ht!==mt&&(ht=mt,it&&(mt=1-mt),n.clearDepth(mt))},reset:function(){L=!1,Q=null,ut=null,ht=null,it=!1}}}function s(){let L=!1,it=null,Q=null,ut=null,ht=null,mt=null,Ft=null,Kt=null,ft=null;return{setTest:function(kt){L||(kt?Tt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(kt){it!==kt&&!L&&(n.stencilMask(kt),it=kt)},setFunc:function(kt,te,wt){(Q!==kt||ut!==te||ht!==wt)&&(n.stencilFunc(kt,te,wt),Q=kt,ut=te,ht=wt)},setOp:function(kt,te,wt){(mt!==kt||Ft!==te||Kt!==wt)&&(n.stencilOp(kt,te,wt),mt=kt,Ft=te,Kt=wt)},setLocked:function(kt){L=kt},setClear:function(kt){ft!==kt&&(n.clearStencil(kt),ft=kt)},reset:function(){L=!1,it=null,Q=null,ut=null,ht=null,mt=null,Ft=null,Kt=null,ft=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},d={},p={},g=new WeakMap,_=[],y=null,m=!1,x=null,S=null,E=null,b=null,R=null,C=null,v=null,T=new zt(0,0,0),F=0,I=!1,z=null,G=null,J=null,N=null,$=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,f=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(f=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=f>=1):j.indexOf("OpenGL ES")!==-1&&(f=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=f>=2);let rt=null,ot={},pt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),Y=new Ue().fromArray(pt),Mt=new Ue().fromArray(Ut);function Lt(L,it,Q,ut){let ht=new Uint8Array(4),mt=n.createTexture();n.bindTexture(L,mt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<Q;Ft++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(it+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return mt}let qt={};qt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),qt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(n.DEPTH_TEST),o.setFunc(Ks),vn(!1),ue(Tc),Tt(n.CULL_FACE),ge(Fi);function Tt(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Vt(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Te(L,it){return p[L]!==it?(n.bindFramebuffer(L,it),p[L]=it,L===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=it),L===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Jt(L,it){let Q=_,ut=!1;if(L){Q=g.get(it),Q===void 0&&(Q=[],g.set(it,Q));let ht=L.textures;if(Q.length!==ht.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Ft=ht.length;mt<Ft;mt++)Q[mt]=n.COLOR_ATTACHMENT0+mt;Q.length=ht.length,ut=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ut=!0);ut&&n.drawBuffers(Q)}function he(L){return y!==L?(n.useProgram(L),y=L,!0):!1}let Et={[Ms]:n.FUNC_ADD,[Su]:n.FUNC_SUBTRACT,[bu]:n.FUNC_REVERSE_SUBTRACT};Et[wu]=n.MIN,Et[Tu]=n.MAX;let ae={[Eu]:n.ZERO,[Au]:n.ONE,[Ru]:n.SRC_COLOR,[Rc]:n.SRC_ALPHA,[Nu]:n.SRC_ALPHA_SATURATE,[Lu]:n.DST_COLOR,[Pu]:n.DST_ALPHA,[Cu]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[Du]:n.ONE_MINUS_DST_COLOR,[Iu]:n.ONE_MINUS_DST_ALPHA,[Uu]:n.CONSTANT_COLOR,[Fu]:n.ONE_MINUS_CONSTANT_COLOR,[Ou]:n.CONSTANT_ALPHA,[Bu]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(L,it,Q,ut,ht,mt,Ft,Kt,ft,kt){if(L===Fi){m===!0&&(Vt(n.BLEND),m=!1);return}if(m===!1&&(Tt(n.BLEND),m=!0),L!==Mu){if(L!==x||kt!==I){if((S!==Ms||R!==Ms)&&(n.blendEquation(n.FUNC_ADD),S=Ms,R=Ms),kt)switch(L){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _i:n.blendFunc(n.ONE,n.ONE);break;case Ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",L);break}else switch(L){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ec:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",L);break}E=null,b=null,C=null,v=null,T.set(0,0,0),F=0,x=L,I=kt}return}ht=ht||it,mt=mt||Q,Ft=Ft||ut,(it!==S||ht!==R)&&(n.blendEquationSeparate(Et[it],Et[ht]),S=it,R=ht),(Q!==E||ut!==b||mt!==C||Ft!==v)&&(n.blendFuncSeparate(ae[Q],ae[ut],ae[mt],ae[Ft]),E=Q,b=ut,C=mt,v=Ft),(Kt.equals(T)===!1||ft!==F)&&(n.blendColor(Kt.r,Kt.g,Kt.b,ft),T.copy(Kt),F=ft),x=L,I=!1}function Fe(L,it){L.side===xi?Vt(n.CULL_FACE):Tt(n.CULL_FACE);let Q=L.side===gn;it&&(Q=!Q),vn(Q),L.blending===ur&&L.transparent===!1?ge(Fi):ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ut=L.stencilWrite;a.setTest(ut),ut&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function vn(L){z!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),z=L)}function ue(L){L!==vu?(Tt(n.CULL_FACE),L!==G&&(L===Tc?n.cullFace(n.BACK):L===yu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),G=L}function cn(L){L!==J&&(K&&n.lineWidth(L),J=L)}function Se(L,it,Q){L?(Tt(n.POLYGON_OFFSET_FILL),(N!==it||$!==Q)&&(N=it,$=Q,o.getReversed()&&(it=-it,Q=-Q),n.polygonOffset(it,Q))):Vt(n.POLYGON_OFFSET_FILL)}function En(L){L?Tt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function In(L){L===void 0&&(L=n.TEXTURE0+tt-1),rt!==L&&(n.activeTexture(L),rt=L)}function hn(L,it,Q){Q===void 0&&(rt===null?Q=n.TEXTURE0+tt-1:Q=rt);let ut=ot[Q];ut===void 0&&(ut={type:void 0,texture:void 0},ot[Q]=ut),(ut.type!==L||ut.texture!==it)&&(rt!==Q&&(n.activeTexture(Q),rt=Q),n.bindTexture(L,it||qt[L]),ut.type=L,ut.texture=it)}function B(){let L=ot[rt];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function Re(){try{n.texSubImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function St(){try{n.texSubImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function Gt(){try{n.texStorage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function P(){try{n.texStorage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function h(){try{n.texImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function k(){try{n.texImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function at(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function et(L,it){d[L]!==it&&(n.pixelStorei(L,it),d[L]=it)}function _t(L){Y.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function xt(L){Mt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Mt.copy(L))}function Z(L,it){let Q=c.get(it);Q===void 0&&(Q=new WeakMap,c.set(it,Q));let ut=Q.get(L);ut===void 0&&(ut=n.getUniformBlockIndex(it,L.name),n.uniformBlockBinding(it,ut,ut),Q.set(L,ut))}function nt(L,it,Q){let ht=c.get(it).get(L);l[ht]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ht,Q),l[ht]=Q)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},rt=null,ot={},p={},l={},g=new WeakMap,_=[],y=null,m=!1,x=null,S=null,E=null,b=null,R=null,C=null,v=null,T=new zt(0,0,0),F=0,I=!1,z=null,G=null,J=null,N=null,$=null,Y.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Vt,bindFramebuffer:Te,drawBuffers:Jt,useProgram:he,setBlending:ge,setMaterial:Fe,setFlipSided:vn,setCullFace:ue,setLineWidth:cn,setPolygonOffset:Se,setScissorTest:En,activeTexture:In,bindTexture:hn,unbindTexture:B,compressedTexImage2D:Ke,compressedTexImage3D:Ee,texImage2D:h,texImage3D:k,pixelStorei:et,getParameter:at,updateUBOMapping:Z,uniformBlockBinding:nt,texStorage2D:Gt,texStorage3D:P,texSubImage2D:Re,texSubImage3D:St,compressedTexSubImage2D:ke,compressedTexSubImage3D:Pt,scissor:_t,viewport:xt,reset:vt}}function t_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap,d=new Set,p,g=new WeakMap,_=new Set,y=new FinalizationRegistry(P=>_.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,h){return m?new OffscreenCanvas(P,h):Fr("canvas")}function S(P,h,k){let at=1,et=Gt(P);if((et.width>k||et.height>k)&&(at=k/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let _t=Math.floor(at*et.width),xt=Math.floor(at*et.height);p===void 0&&(p=x(_t,xt));let Z=h?x(_t,xt):p;return Z.width=_t,Z.height=xt,Z.getContext("2d").drawImage(P,0,0,_t,xt),Qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+_t+"x"+xt+")."),Z}else return"data"in P&&Qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function E(P){return P.generateMipmaps}function b(P){n.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(P,h,k,at,et,_t=!1){if(P!==null){if(n[P]!==void 0)return n[P];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;at&&(xt=t.get("EXT_texture_norm16"),xt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=h;if(h===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8),k===n.UNSIGNED_SHORT&&xt&&(Z=xt.R16_EXT),k===n.SHORT&&xt&&(Z=xt.R16_SNORM_EXT)),h===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),h===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8),k===n.UNSIGNED_SHORT&&xt&&(Z=xt.RG16_EXT),k===n.SHORT&&xt&&(Z=xt.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),h===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),h===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),h===n.RGB&&(k===n.UNSIGNED_SHORT&&xt&&(Z=xt.RGB16_EXT),k===n.SHORT&&xt&&(Z=xt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),h===n.RGBA){let nt=_t?Ur:ce.getTransfer(et);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=nt===xe?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&xt&&(Z=xt.RGBA16_EXT),k===n.SHORT&&xt&&(Z=xt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(P,h){let k;return P?h===null||h===ni||h===ws?k=n.DEPTH24_STENCIL8:h===ii?k=n.DEPTH32F_STENCIL8:h===fr&&(k=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===ni||h===ws?k=n.DEPTH_COMPONENT24:h===ii?k=n.DEPTH_COMPONENT32F:h===fr&&(k=n.DEPTH_COMPONENT16),k}function T(P,h){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==pn?Math.log2(Math.max(h.width,h.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?h.mipmaps.length:1}function F(P){let h=new WeakRef(P);i.get(P).__ref=h,_.add(h),y.register(P,h,h)}function I(P){let h=i.get(P).__ref;h!==void 0&&(_.delete(h),y.unregister(h))}function z(P){J(P.target)}function G(P){N(P.target)}function J(P){P.removeEventListener("dispose",z),I(P),tt(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function N(P){P.removeEventListener("dispose",G),I(P),f(P)}function $(){for(let P of _){let h=P.deref();h!==void 0&&(h.isRenderTarget===!0?N(h):J(h))}_.clear(),d.clear()}function tt(P){let h=i.get(P);if(h.__webglInit===void 0)return;let k=P.source,at=g.get(k);if(at){let et=at[h.__cacheKey];et.usedTimes--,et.usedTimes===0&&K(P),Object.keys(at).length===0&&g.delete(k)}i.remove(P)}function K(P){let h=i.get(P);n.deleteTexture(h.__webglTexture);let k=P.source,at=g.get(k);delete at[h.__cacheKey],o.memory.textures--}function f(P){let h=i.get(P);h.__depthDisposeCallback&&h.__depthDisposeCallback();let k=P.depthTexture;if(k&&k.renderTarget===P&&J(k),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(h.__webglFramebuffer[et]))for(let _t=0;_t<h.__webglFramebuffer[et].length;_t++)n.deleteFramebuffer(h.__webglFramebuffer[et][_t]);else n.deleteFramebuffer(h.__webglFramebuffer[et]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[et])}else{if(Array.isArray(h.__webglFramebuffer))for(let et=0;et<h.__webglFramebuffer.length;et++)n.deleteFramebuffer(h.__webglFramebuffer[et]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let et=0;et<h.__webglColorRenderbuffer.length;et++)h.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[et]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let at=P.textures;for(let et=0,_t=at.length;et<_t;et++){let xt=i.get(at[et]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),o.memory.textures--),i.remove(at[et])}i.remove(P)}let j=0;function rt(){j=0}function ot(){return j}function pt(P){j=P}function Ut(){let P=j;return P>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function Y(P){let h=[];return h.push(P.wrapS),h.push(P.wrapT),h.push(P.wrapR||0),h.push(P.magFilter),h.push(P.minFilter),h.push(P.anisotropy),h.push(P.internalFormat),h.push(P.format),h.push(P.type),h.push(P.generateMipmaps),h.push(P.mipmapsAutoUpdate),h.push(P.premultiplyAlpha),h.push(P.flipY),h.push(P.unpackAlignment),h.push(P.colorSpace),h.join()}function Mt(P,h){let k=i.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let at=P.image;if(at===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(k,P,h);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+h)}function Lt(P,h){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Fe(k,P,h);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+h)}function qt(P,h){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Fe(k,P,h);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+h)}function Tt(P,h){let k=i.get(P);if(P.version>0&&k.__version!==P.version){vn(k,P,h);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+h)}let Vt={[ts]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[ga]:n.MIRRORED_REPEAT},Te={[on]:n.NEAREST,[Hu]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Ga]:n.LINEAR_MIPMAP_NEAREST,[ei]:n.LINEAR_MIPMAP_LINEAR},Jt={[Xu]:n.NEVER,[Hc]:n.ALWAYS,[qu]:n.LESS,[zc]:n.LEQUAL,[Yu]:n.EQUAL,[kc]:n.GEQUAL,[Ju]:n.GREATER,[$u]:n.NOTEQUAL};function he(P,h){if(h.type===ii&&t.has("OES_texture_float_linear")===!1&&(h.magFilter===pn||h.magFilter===Ga||h.magFilter===oo||h.magFilter===ei||h.minFilter===pn||h.minFilter===Ga||h.minFilter===oo||h.minFilter===ei)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Vt[h.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Vt[h.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Vt[h.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Te[h.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Te[h.minFilter]),h.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Jt[h.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===on||h.minFilter!==oo&&h.minFilter!==ei||h.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Et(P,h){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,h.addEventListener("dispose",z),F(h));let at=h.source,et=g.get(at);et===void 0&&(et={},g.set(at,et));let _t=Y(h);if(_t!==P.__cacheKey){et[_t]===void 0&&(et[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),et[_t].usedTimes++;let xt=et[P.__cacheKey];xt!==void 0&&(et[P.__cacheKey].usedTimes--,xt.usedTimes===0&&K(h)),P.__cacheKey=_t,P.__webglTexture=et[_t].texture}return k}function ae(P,h,k){return Math.floor(Math.floor(P/k)/h)}function ge(P,h,k,at){let _t=P.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,k,at,h.data);else{_t.sort((L,it)=>L.start-it.start);let xt=0;for(let L=1;L<_t.length;L++){let it=_t[xt],Q=_t[L],ut=it.start+it.count,ht=ae(Q.start,h.width,4),mt=ae(it.start,h.width,4);Q.start<=ut+1&&ht===mt&&ae(Q.start+Q.count-1,h.width,4)===ht?it.count=Math.max(it.count,Q.start+Q.count-it.start):(++xt,_t[xt]=Q)}_t.length=xt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let L=0,it=_t.length;L<it;L++){let Q=_t[L],ut=Math.floor(Q.start/4),ht=Math.ceil(Q.count/4),mt=ut%h.width,Ft=Math.floor(ut/h.width),Kt=ht,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(n.TEXTURE_2D,0,mt,Ft,Kt,ft,k,at,h.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function Fe(P,h,k){let at=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(at=n.TEXTURE_3D);let et=Et(P,h),_t=h.source;e.bindTexture(at,P.__webglTexture,n.TEXTURE0+k);let xt=i.get(_t);if(_t.version!==xt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap!="undefined"&&h.image instanceof ImageBitmap)===!1){let ft=ce.getPrimaries(ce.workingColorSpace),kt=h.colorSpace===Bi?null:ce.getPrimaries(h.colorSpace),te=h.colorSpace===Bi||ft===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let nt=S(h.image,!1,s.maxTextureSize);nt=Pt(h,nt);let vt=r.convert(h.format,h.colorSpace),L=r.convert(h.type),it=C(h.internalFormat,vt,L,h.normalized,h.colorSpace,h.isVideoTexture);he(at,h);let Q,ut=h.mipmaps,ht=h.isVideoTexture!==!0,mt=xt.__version===void 0||et===!0,Ft=_t.dataReady,Kt=T(h,nt);if(h.isDepthTexture)it=v(h.format===Oi,h.type),mt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,it,nt.width,nt.height,0,vt,L,null));else if(h.isDataTexture)if(ut.length>0){ht&&mt&&e.texStorage2D(n.TEXTURE_2D,Kt,it,ut[0].width,ut[0].height);for(let ft=0,kt=ut.length;ft<kt;ft++)Q=ut[ft],ht?Ft&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,L,Q.data):e.texImage2D(n.TEXTURE_2D,ft,it,Q.width,Q.height,0,vt,L,Q.data);h.generateMipmaps=!1}else ht?(mt&&e.texStorage2D(n.TEXTURE_2D,Kt,it,nt.width,nt.height),Ft&&ge(h,nt,vt,L)):e.texImage2D(n.TEXTURE_2D,0,it,nt.width,nt.height,0,vt,L,nt.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){ht&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,it,ut[0].width,ut[0].height,nt.depth);for(let ft=0,kt=ut.length;ft<kt;ft++)if(Q=ut[ft],h.format!==si)if(vt!==null)if(ht){if(Ft)if(h.layerUpdates.size>0){let te=Jc(Q.width,Q.height,h.format,h.type);for(let wt of h.layerUpdates){let _e=Q.data.subarray(wt*te/Q.data.BYTES_PER_ELEMENT,(wt+1)*te/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,wt,Q.width,Q.height,1,vt,_e)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,nt.depth,vt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,it,Q.width,Q.height,nt.depth,0,Q.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,nt.depth,vt,L,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,it,Q.width,Q.height,nt.depth,0,vt,L,Q.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{ht&&mt&&e.texStorage2D(n.TEXTURE_2D,Kt,it,ut[0].width,ut[0].height);for(let ft=0,kt=ut.length;ft<kt;ft++)Q=ut[ft],h.format!==si?vt!==null?ht?Ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,it,Q.width,Q.height,0,Q.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ft&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,L,Q.data):e.texImage2D(n.TEXTURE_2D,ft,it,Q.width,Q.height,0,vt,L,Q.data)}else if(h.isDataArrayTexture)if(ht){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,it,nt.width,nt.height,nt.depth),Ft)if(h.layerUpdates.size>0){let ft=Jc(nt.width,nt.height,h.format,h.type);for(let kt of h.layerUpdates){let te=nt.data.subarray(kt*ft/nt.data.BYTES_PER_ELEMENT,(kt+1)*ft/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,nt.width,nt.height,1,vt,L,te)}h.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,L,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,vt,L,nt.data);else if(h.isData3DTexture)ht?(mt&&e.texStorage3D(n.TEXTURE_3D,Kt,it,nt.width,nt.height,nt.depth),Ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,L,nt.data)):e.texImage3D(n.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,vt,L,nt.data);else if(h.isFramebufferTexture){if(mt)if(ht)e.texStorage2D(n.TEXTURE_2D,Kt,it,nt.width,nt.height);else{let ft=nt.width,kt=nt.height;for(let te=0;te<Kt;te++)e.texImage2D(n.TEXTURE_2D,te,it,ft,kt,0,vt,L,null),ft>>=1,kt>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),nt.parentNode!==ft){ft.appendChild(nt),d.add(h),ft.onpaint=kt=>{let te=kt.changedElements;for(let wt of d)te.includes(wt.image)&&(wt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let te=n.RGBA,wt=n.RGBA,_e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,te,wt,_e,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ht&&mt){let ft=Gt(ut[0]);e.texStorage2D(n.TEXTURE_2D,Kt,it,ft.width,ft.height)}for(let ft=0,kt=ut.length;ft<kt;ft++)Q=ut[ft],ht?Ft&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,vt,L,Q):e.texImage2D(n.TEXTURE_2D,ft,it,vt,L,Q);h.generateMipmaps=!1}else if(ht){if(mt){let ft=Gt(nt);e.texStorage2D(n.TEXTURE_2D,Kt,it,ft.width,ft.height)}Ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,L,nt)}else e.texImage2D(n.TEXTURE_2D,0,it,vt,L,nt);E(h)&&h.mipmapsAutoUpdate===!0&&b(at),xt.__version=_t.version,h.onUpdate&&h.onUpdate(h)}P.__version=h.version}function vn(P,h,k){if(h.image.length!==6)return;let at=Et(P,h),et=h.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);let _t=i.get(et);if(et.version!==_t.__version||at===!0){e.activeTexture(n.TEXTURE0+k);let xt=ce.getPrimaries(ce.workingColorSpace),Z=h.colorSpace===Bi?null:ce.getPrimaries(h.colorSpace),nt=h.colorSpace===Bi||xt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let vt=h.isCompressedTexture||h.image[0].isCompressedTexture,L=h.image[0]&&h.image[0].isDataTexture,it=[];for(let wt=0;wt<6;wt++)!vt&&!L?it[wt]=S(h.image[wt],!0,s.maxCubemapSize):it[wt]=L?h.image[wt].image:h.image[wt],it[wt]=Pt(h,it[wt]);let Q=it[0],ut=r.convert(h.format,h.colorSpace),ht=r.convert(h.type),mt=C(h.internalFormat,ut,ht,h.normalized,h.colorSpace),Ft=h.isVideoTexture!==!0,Kt=_t.__version===void 0||at===!0,ft=et.dataReady,kt=T(h,Q);he(n.TEXTURE_CUBE_MAP,h);let te;if(h.isDepthTexture){if(mt=v(h.format===Oi,h.type),Kt)if(Ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,Q.width,Q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,Q.width,Q.height,0,ut,ht,null)}else if(vt){Ft&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,mt,Q.width,Q.height);for(let wt=0;wt<6;wt++){te=it[wt].mipmaps;for(let _e=0;_e<te.length;_e++){let He=te[_e];h.format!==si?ut!==null?Ft?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,0,0,He.width,He.height,ut,He.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,mt,He.width,He.height,0,He.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,0,0,He.width,He.height,ut,ht,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e,mt,He.width,He.height,0,ut,ht,He.data)}}}else{if(te=h.mipmaps,Ft&&Kt){te.length>0&&kt++;let wt=Gt(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(L){Ft?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,it[wt].width,it[wt].height,ut,ht,it[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,it[wt].width,it[wt].height,0,ut,ht,it[wt].data);for(let _e=0;_e<te.length;_e++){let de=te[_e].image[wt].image;Ft?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,0,0,de.width,de.height,ut,ht,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,mt,de.width,de.height,0,ut,ht,de.data)}}else{Ft?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ut,ht,it[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,ut,ht,it[wt]);for(let _e=0;_e<te.length;_e++){let He=te[_e];Ft?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,0,0,ut,ht,He.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,_e+1,mt,ut,ht,He.image[wt])}}}E(h)&&h.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),_t.__version=et.version,h.onUpdate&&h.onUpdate(h)}P.__version=h.version}function ue(P,h,k,at,et,_t){let xt=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),nt=C(k.internalFormat,xt,Z,k.normalized,k.colorSpace),vt=i.get(h),L=i.get(k);if(L.__renderTarget=h,!vt.__hasExternalTextures){let it=Math.max(1,h.width>>_t),Q=Math.max(1,h.height>>_t);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,_t,nt,it,Q,h.depth,0,xt,Z,null):e.texImage2D(et,_t,nt,it,Q,0,xt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),St(h)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,et,L.__webglTexture,0,Re(h)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,et,L.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(P,h,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),h.depthBuffer){let at=h.depthTexture,et=at&&at.isDepthTexture?at.type:null,_t=v(h.stencilBuffer,et),xt=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(h)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(h),_t,h.width,h.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(h),_t,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,_t,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,P)}else{let at=h.textures;for(let et=0;et<at.length;et++){let _t=at[et],xt=r.convert(_t.format,_t.colorSpace),Z=r.convert(_t.type),nt=C(_t.internalFormat,xt,Z,_t.normalized,_t.colorSpace);St(h)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(h),nt,h.width,h.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(h),nt,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,nt,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(P,h,k){let at=h.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(h.depthTexture);et.__renderTarget=h;let _t=at?h.depthTexture.image[0]:h.depthTexture.image;(!et.__webglTexture||_t.width!==h.width||_t.height!==h.height)&&(_t.width=h.width,_t.height=h.height,h.depthTexture.needsUpdate=!0),at?Tt(h.depthTexture,0):Mt(h.depthTexture,0);let xt=et.__webglTexture,Z=Re(h),nt=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,vt=h.depthTexture.format===Oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===Ni)St(h)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,nt,xt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,vt,nt,xt,0);else if(h.depthTexture.format===Oi)St(h)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,nt,xt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,vt,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(P){let h=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==P.depthTexture){let at=P.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),at){let et=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),h.__depthDisposeCallback=et}h.__boundDepthTexture=at}if(P.depthTexture&&!h.__autoAllocateDepthBuffer)if(k)for(let at=0;at<6;at++)Se(h.__webglFramebuffer[at],P,at);else P.texture.mipmaps.length>0?Se(h.__webglFramebuffer[0],P,0):Se(h.__webglFramebuffer,P,0);else if(k){h.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[at]),h.__webglDepthbuffer[at]===void 0)h.__webglDepthbuffer[at]=n.createRenderbuffer(),cn(h.__webglDepthbuffer[at],P,!1);else{let et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=h.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,_t)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),cn(h.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function In(P,h,k){let at=i.get(P);h!==void 0&&ue(at.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&En(P)}function hn(P){let h=P.texture,k=i.get(P),at=i.get(h);P.addEventListener("dispose",G),F(P);let et=P.textures,_t=P.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=h.version,o.memory.textures++),_t){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(h.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let nt=0;nt<h.mipmaps.length;nt++)k.__webglFramebuffer[Z][nt]=n.createFramebuffer()}else k.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(h.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<h.mipmaps.length;Z++)k.__webglFramebuffer[Z]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(xt)for(let Z=0,nt=et.length;Z<nt;Z++){let vt=i.get(et[Z]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&St(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<et.length;Z++){let nt=et[Z];k.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let vt=r.convert(nt.format,nt.colorSpace),L=r.convert(nt.type),it=C(nt.internalFormat,vt,L,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),Q=Re(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,it,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),cn(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),he(n.TEXTURE_CUBE_MAP,h);for(let Z=0;Z<6;Z++)if(h.mipmaps.length>0)for(let nt=0;nt<h.mipmaps.length;nt++)ue(k.__webglFramebuffer[Z][nt],P,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,nt);else ue(k.__webglFramebuffer[Z],P,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(h)?b(n.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Z=0,nt=et.length;Z<nt;Z++){let vt=et[Z],L=i.get(vt),it=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,L.__webglTexture),he(it,vt),ue(k.__webglFramebuffer,P,vt,n.COLOR_ATTACHMENT0+Z,it,0),E(vt)&&b(it)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,at.__webglTexture),he(Z,h),h.mipmaps.length>0)for(let nt=0;nt<h.mipmaps.length;nt++)ue(k.__webglFramebuffer[nt],P,h,n.COLOR_ATTACHMENT0,Z,nt);else ue(k.__webglFramebuffer,P,h,n.COLOR_ATTACHMENT0,Z,0);E(h)?b(Z):h.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&En(P)}function B(P){let h=P.textures;for(let k=0,at=h.length;k<at;k++){let et=h[k];if(E(et)&&et.mipmapsAutoUpdate===!0){let _t=R(P),xt=i.get(et).__webglTexture;e.bindTexture(_t,xt),b(_t),e.unbindTexture()}}}let Ke=[];function Ee(P){if(P.samples>0){if(St(P)===!1){let h=P.textures,k=P.width,at=P.height,et=n.COLOR_BUFFER_BIT,_t=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(P),Z=h.length>1;if(Z)for(let vt=0;vt<h.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let vt=0;vt<h.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let L=i.get(h[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,k,at,0,0,k,at,et,n.NEAREST),l===!0&&(Ke.length=0,Ke.push(n.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ke.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let vt=0;vt<h.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let L=i.get(h[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,L,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let h=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function Re(P){return Math.min(s.maxSamples,P.samples)}function St(P){let h=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function ke(P){let h=o.render.frame;u.get(P)!==h&&(u.set(P,h),P.update())}function Pt(P,h){let k=P.colorSpace,at=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Nr&&k!==Bi&&(ce.getTransfer(k)===xe?(at!==si||et!==Dn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",k)),h}function Gt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=rt,this.getTextureUnits=ot,this.setTextureUnits=pt,this.setTexture2D=Mt,this.setTexture2DArray=Lt,this.setTexture3D=qt,this.setTextureCube=Tt,this.rebindTextures=In,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=St,this.dispose=$}function e_(n,t){function e(i,s=Bi){let r,o=ce.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Wa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lc)return n.BYTE;if(i===Dc)return n.SHORT;if(i===fr)return n.UNSIGNED_SHORT;if(i===Va)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===xn)return n.HALF_FLOAT;if(i===Fc)return n.ALPHA;if(i===Oc)return n.RGB;if(i===si)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===Oi)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===qa)return n.RED_INTEGER;if(i===ls)return n.RG;if(i===Ya)return n.RG_INTEGER;if(i===Ja)return n.RGBA_INTEGER;if(i===ao||i===lo||i===co||i===ho)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Ka||i===Qa||i===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===tl||i===el||i===nl||i===il||i===uo||i===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===tl)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nl)return r.COMPRESSED_R11_EAC;if(i===il)return r.COMPRESSED_SIGNED_R11_EAC;if(i===uo)return r.COMPRESSED_RG11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ol)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vl||i===yl||i===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vl)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sl||i===bl||i===fo||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ln({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,g=null,_=null,y=typeof XRWebGLBinding!="undefined",m=new lh,x={},S=e.getContextAttributes(),E=null,b=null,R=[],C=[],v=new Xt,T=null,F=null,I=new fn;I.viewport=new Ue;let z=new fn;z.viewport=new Ue;let G=[I,z],J=new Oa,N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Mt=R[Y];return Mt===void 0&&(Mt=new tr,R[Y]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Y){let Mt=R[Y];return Mt===void 0&&(Mt=new tr,R[Y]=Mt),Mt.getGripSpace()},this.getHand=function(Y){let Mt=R[Y];return Mt===void 0&&(Mt=new tr,R[Y]=Mt),Mt.getHandSpace()};function tt(Y){let Mt=C.indexOf(Y.inputSource);if(Mt===-1)return;let Lt=R[Mt];Lt!==void 0&&(Lt.update(Y.inputSource,Y.frame,c||o),Lt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",f);for(let Y=0;Y<R.length;Y++){let Mt=C[Y];Mt!==null&&(C[Y]=null,R[Y].disconnect(Mt))}N=null,$=null,m.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(E),g=null,p=null,d=null,s=null,b=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),F!==null){let Y=F.camera;Y.fov=F.fov,Y.zoom=F.zoom,Y.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",K),s.addEventListener("inputsourceschange",f),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,qt=null,Tt=null;S.depth&&(Tt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=S.stencil?Oi:Ni,qt=S.stencil?ws:ni);let Vt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new je(p.textureWidth,p.textureHeight,{format:si,type:Dn,depthTexture:new Ui(p.textureWidth,p.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Lt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new je(g.framebufferWidth,g.framebufferHeight,{format:si,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function f(Y){for(let Mt=0;Mt<Y.removed.length;Mt++){let Lt=Y.removed[Mt],qt=C.indexOf(Lt);qt>=0&&(C[qt]=null,R[qt].disconnect(Lt))}for(let Mt=0;Mt<Y.added.length;Mt++){let Lt=Y.added[Mt],qt=C.indexOf(Lt);if(qt===-1){for(let Vt=0;Vt<R.length;Vt++)if(Vt>=C.length){C.push(Lt),qt=Vt;break}else if(C[Vt]===null){C[Vt]=Lt,qt=Vt;break}if(qt===-1)break}let Tt=R[qt];Tt&&Tt.connect(Lt)}}function j(Y,Mt){Mt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Mt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Mt=Y.near,Lt=Y.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),J.near=z.near=I.near=Mt,J.far=z.far=I.far=Lt,(N!==J.near||$!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),N=J.near,$=J.far),J.layers.mask=Y.layers.mask|6,I.layers.mask=J.layers.mask&-5,z.layers.mask=J.layers.mask&-3;let qt=Y.parent,Tt=J.cameras;j(J,qt);for(let Vt=0;Vt<Tt.length;Vt++)j(Tt[Vt],qt);J.projectionMatrix.copy(I.projectionMatrix),J.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&Y.isPerspectiveCamera&&(F={camera:Y,fov:Y.fov,zoom:Y.zoom}),rt(Y,J,qt)};function rt(Y,Mt,Lt){Lt===null?Y.matrix.copy(Mt.matrixWorld):(Y.matrix.copy(Lt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Mt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Mt.projectionMatrix),Y.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(J)},this.getCameraTexture=function(Y){return x[Y]};let ot=null;function pt(Y,Mt){if(u=Mt.getViewerPose(c||o),_=Mt,u!==null){let Lt=u.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let qt=!1;Lt.length!==J.cameras.length&&(J.cameras.length=0,qt=!0);for(let Jt=0;Jt<Lt.length;Jt++){let he=Lt[Jt],Et=null;if(g!==null)Et=g.getViewport(he);else{let ge=d.getViewSubImage(p,he);Et=ge.viewport,Jt===0&&(t.setRenderTargetTextures(b,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(b))}let ae=G[Jt];ae===void 0&&(ae=new fn,ae.layers.enable(Jt),ae.viewport=new Ue,G[Jt]=ae),ae.matrix.fromArray(he.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(he.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Et.x,Et.y,Et.width,Et.height),Jt===0&&(J.matrix.copy(ae.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),qt===!0&&J.cameras.push(ae)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Jt=d.getDepthInformation(Lt[0]);Jt&&Jt.isValid&&Jt.texture&&m.init(Jt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Jt=0;Jt<Lt.length;Jt++){let he=Lt[Jt].camera;if(he){let Et=x[he];Et||(Et=new qr,x[he]=Et);let ae=d.getCameraImage(he);Et.sourceTexture=ae}}}}for(let Lt=0;Lt<R.length;Lt++){let qt=C[Lt],Tt=R[Lt];qt!==null&&Tt!==void 0&&Tt.update(qt,Mt,c||o)}ot&&ot(Y,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),_=null}let Ut=new Ed;Ut.setAnimationLoop(pt),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}},s_=new Pe,Fd=new ne;Fd.set(-1,0,0,0,1,0,0,0,1);function r_(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Xc(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,S,E,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),p(m,x),x.isMeshPhysicalMaterial&&g(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),_(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,S,E):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===gn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===gn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let S=t.get(x),E=S.envMap,b=S.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,S,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*S,m.scale.value=E*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function p(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function g(m,x,S){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===gn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let S=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function o_(n,t,e,i){let s={},r={};function o(S,E){let b=E.program;i.uniformBlockBinding(S,b,s[S.id])}function a(S,E){let b=s[S.id];b===void 0&&(_(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",m));let R=E.program;i.updateUBOMapping(S,R);let C=t.render.frame;r[S.id]!==C&&(c(S),r[S.id]=C)}function l(S){let E=n.createBuffer(),b=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],b=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,v=b.length;C<v;C++){let T=b[C];if(Array.isArray(T))for(let F=0,I=T.length;F<I;F++)u(T[F],C,F,R);else u(T,C,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,E,b,R){if(p(S,E,b,R)===!0){let C=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let F=0;F<v.length;F++){let I=v[F],z=y(I,!0);d(I,S.__data,T),T+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,S.__data)}}function d(S,E,b){typeof S=="number"||typeof S=="boolean"?E[b]=S:S.isMatrix3?(E[b]=S.elements[0],E[b+1]=S.elements[1],E[b+2]=S.elements[2],E[b+3]=0,E[b+4]=S.elements[3],E[b+5]=S.elements[4],E[b+6]=S.elements[5],E[b+7]=0,E[b+8]=S.elements[6],E[b+9]=S.elements[7],E[b+10]=S.elements[8],E[b+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-b),b):S.toArray(E,b)}function p(S,E,b,R){let C=S.value,v=E+"_"+b;if(Array.isArray(C)){R[v]===void 0&&(R[v]=[]);let T=R[v],F=!1;for(let I=0;I<C.length;I++)g(C[I],T,I)===!0&&(F=!0);return F}return g(C,R,v)}function g(S,E,b){if(E[b]===void 0)return typeof S=="number"||typeof S=="boolean"?E[b]=S:ArrayBuffer.isView(S)?E[b]=S.slice():E[b]=S.clone(),!0;{let R=E[b];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function _(S){let E=S.uniforms,b=0,R=16;for(let v=0,T=E.length;v<T;v++){let F=Array.isArray(E[v])?E[v]:[E[v]];for(let I=0,z=F.length;I<z;I++){let G=F[I],J=Array.isArray(G.value)?G.value:[G.value],N=Array.isArray(E[v])||Array.isArray(G.value),$=b;for(let K=0,f=J.length;K<f;K++){let j=J[K],rt=y(j,N),ot=b%R,pt=ot%rt.boundary,Ut=ot+pt;b+=pt,Ut!==0&&R-Ut<rt.storage&&(b+=R-Ut),K===0&&($=b),b+=rt.storage}let tt=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new tt((b-$)/Float32Array.BYTES_PER_ELEMENT),G.__offset=$}}let C=b%R;return C>0&&(b+=R-C),S.__size=b,S.__cache={},this}function y(S,E){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let E=S.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:x}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function l_(){return yi===null&&(yi=new Sa(a_,16,16,ls,xn),yi.name="DFG_LUT",yi.minFilter=pn,yi.magFilter=pn,yi.wrapS=di,yi.wrapT=di,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Cl=class{constructor(t={}){let{canvas:e=Qu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:g=Dn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let y=g,m=new Set([Ja,Ya,qa]),x=new Set([Dn,ni,fr,ws,Wa,Xa]),S=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,C=null,v=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,G=null,J=null,N=null,$=null;this._outputColorSpace=dn;let tt=0,K=0,f=null,j=-1,rt=null,ot=new Ue,pt=new Ue,Ut=null,Y=new zt(0),Mt=0,Lt=e.width,qt=e.height,Tt=1,Vt=null,Te=null,Jt=new Ue(0,0,Lt,qt),he=new Ue(0,0,Lt,qt),Et=!1,ae=new is,ge=new ba,Fe=!1,vn=!1,ue=new Pe,cn=new H,Se=new Ue,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function hn(){return f===null?Tt:1}let B=i;function Ke(w,U){return e.getContext(w,U)}let Ee,Re,St,ke,Pt,Gt,P,h,k,at,et,_t,xt,Z,nt,vt,L,it,Q,ut,ht,mt,Ft;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",wt,!1),B===null){let U="webgl2";if(B=Ke(U,w),B===null)throw Ke(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(w){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Zt("WebGLRenderer: "+w.message),w}function Kt(){Ee=new vg(B),Ee.init(),ht=new e_(B,Ee),Re=new lg(B,Ee,t,ht),St=new Zx(B,Ee),Re.reversedDepthBuffer&&p&&St.buffers.depth.setReversed(!0),J=B.createFramebuffer(),N=B.createFramebuffer(),$=B.createFramebuffer(),ke=new Sg(B),Pt=new zx,Gt=new t_(B,Ee,St,Pt,Re,ht,ke),P=new _g(I),h=new wp(B),mt=new og(B,h),k=new yg(B,h,ke,mt),at=new wg(B,k,h,mt,ke),it=new bg(B,Re,Gt),nt=new cg(Pt),et=new Bx(I,P,Ee,Re,mt,nt),_t=new r_(I,Pt),xt=new Hx,Z=new Yx(Ee),L=new rg(I,P,St,at,_,l),vt=new jx(I,at,Re),Ft=new o_(B,ke,Re,St),Q=new ag(B,Ee,ke),ut=new Mg(B,Ee,ke),ke.programs=et.programs,I.capabilities=Re,I.extensions=Ee,I.properties=Pt,I.renderLists=xt,I.shadowMap=vt,I.state=St,I.info=ke}y!==Dn&&(F=new Eg(y,e.width,e.height,a,s,r));let ft=new ch(I,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Ee.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ee.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(w){w!==void 0&&(Tt=w,this.setSize(Lt,qt,!1))},this.getSize=function(w){return w.set(Lt,qt)},this.setSize=function(w,U,q=!0){if(ft.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=w,qt=U,e.width=Math.floor(w*Tt),e.height=Math.floor(U*Tt),q===!0&&(e.style.width=w+"px",e.style.height=U+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Lt*Tt,qt*Tt).floor()},this.setDrawingBufferSize=function(w,U,q){Lt=w,qt=U,Tt=q,e.width=Math.floor(w*q),e.height=Math.floor(U*q),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(y===Dn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ot)},this.getViewport=function(w){return w.copy(Jt)},this.setViewport=function(w,U,q,V){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,U,q,V),St.viewport(ot.copy(Jt).multiplyScalar(hn()).round())},this.getScissor=function(w){return w.copy(he)},this.setScissor=function(w,U,q,V){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,U,q,V),St.scissor(pt.copy(he).multiplyScalar(hn()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(w){St.setScissorTest(Et=w)},this.setOpaqueSort=function(w){Vt=w},this.setTransparentSort=function(w){Te=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,q=!0){let V=0;if(w){let W=!1;if(f!==null){let ct=f.texture.format;W=m.has(ct)}if(W){let ct=f.texture.type,It=x.has(ct),yt=L.getClearColor(),At=L.getClearAlpha(),Ot=yt.r,ee=yt.g,se=yt.b;It?(S[0]=Ot,S[1]=ee,S[2]=se,S[3]=At,B.clearBufferuiv(B.COLOR,0,S)):(E[0]=Ot,E[1]=ee,E[2]=se,E[3]=At,B.clearBufferiv(B.COLOR,0,E))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),L.dispose(),xt.dispose(),Z.dispose(),Gt.dispose(),Pt.dispose(),P.dispose(),at.dispose(),k.dispose(),mt.dispose(),Ft.dispose(),et.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Is),ft.removeEventListener("sessionend",$t),li.stop()};function kt(w){w.preventDefault(),Vc("WebGLRenderer: Context Lost."),z=!0}function te(){Vc("WebGLRenderer: Context Restored."),z=!1;let w=ke.autoReset,U=vt.enabled,q=vt.autoUpdate,V=vt.needsUpdate,W=vt.type;Kt(),ke.autoReset=w,vt.enabled=U,vt.autoUpdate=q,vt.needsUpdate=V,vt.type=W}function wt(w){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let U=w.target;U.removeEventListener("dispose",_e),He(U)}function He(w){de(w),Pt.remove(w)}function de(w){let U=Pt.get(w).programs;U!==void 0&&(U.forEach(function(q){et.releaseProgram(q)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,q,V,W,ct){U===null&&(U=En);let It=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=st(w,U,q,V,W);St.setMaterial(V,It);let At=q.index,Ot=1;if(V.wireframe===!0){if(At=k.getWireframeAttribute(q),At===void 0)return;Ot=2}let ee=q.drawRange,se=q.attributes.position,Dt=ee.start*Ot,le=(ee.start+ee.count)*Ot;ct!==null&&(Dt=Math.max(Dt,ct.start*Ot),le=Math.min(le,(ct.start+ct.count)*Ot)),At!==null?(Dt=Math.max(Dt,0),le=Math.min(le,At.count)):se!=null&&(Dt=Math.max(Dt,0),le=Math.min(le,se.count));let Oe=le-Dt;if(Oe<0||Oe===1/0)return;mt.setup(W,V,yt,q,At);let we,ve=Q;if(At!==null&&(we=h.get(At),ve=ut,ve.setIndex(we)),W.isMesh)V.wireframe===!0?(St.setLineWidth(V.wireframeLinewidth*hn()),ve.setMode(B.LINES)):ve.setMode(B.TRIANGLES);else if(W.isLine){let Qe=V.linewidth;Qe===void 0&&(Qe=1),St.setLineWidth(Qe*hn()),W.isLineSegments?ve.setMode(B.LINES):W.isLineLoop?ve.setMode(B.LINE_LOOP):ve.setMode(B.LINE_STRIP)}else W.isPoints?ve.setMode(B.POINTS):W.isSprite&&ve.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Qe=W._multiDrawStarts,Nt=W._multiDrawCounts,qe=W._multiDrawCount,jt=At?h.get(At).bytesPerElement:1,ci=Pt.get(V).currentProgram.getUniforms();for(let sn=0;sn<qe;sn++)ci.setValue(B,"_gl_DrawID",sn),ve.render(Qe[sn]/jt,Nt[sn])}else if(W.isInstancedMesh)ve.renderInstances(Dt,Oe,W.count);else if(q.isInstancedBufferGeometry){let Qe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,Qe);ve.renderInstances(Dt,Oe,Nt)}else ve.render(Dt,Oe)};function Io(w,U,q,V){G!==null&&w.isNodeMaterial&&G.setObject(V,w),Fe===!0&&nt.setState(w,q,!1),w.transparent===!0&&w.side===xi&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,fs(w,U,V),w.side=gi,w.needsUpdate=!0,fs(w,U,V),w.side=xi):fs(w,U,V)}this.compile=function(w,U,q=null){q===null&&(q=w),G!==null&&G.renderStart(w,U,q),C=Z.get(q),C.init(U),T.push(C),q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),w!==q&&w.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),C.setupLights(),G!==null&&G.updateLights(C.state.lightsArray),vn=this.localClippingEnabled,Fe=nt.init(this.clippingPlanes,vn),Fe===!0&&nt.setGlobalState(this.clippingPlanes,U),G!==null&&vt.render(C.state.shadowsArray,q,U);let V=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ct=W.material;if(ct)if(Array.isArray(ct))for(let It=0;It<ct.length;It++){let yt=ct[It];Io(yt,q,U,W),V.add(yt)}else Io(ct,q,U,W),V.add(ct)}),C=T.pop(),G!==null&&G.renderEnd(),V},this.compileAsync=function(w,U,q=null){let V=this.compile(w,U,q);return new Promise(W=>{function ct(){if(V.forEach(function(It){let At=Pt.get(It).currentProgram;(At===void 0||At.isReady())&&V.delete(It)}),V.size===0){W(w);return}setTimeout(ct,10)}Ee.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let wr=null;function Lo(w){wr&&wr(w)}function Is(){li.stop()}function $t(){li.start()}let li=new Ed;li.setAnimationLoop(Lo),typeof self!="undefined"&&li.setContext(self),this.setAnimationLoop=function(w){wr=w,ft.setAnimationLoop(w),w===null?li.stop():li.start()},ft.addEventListener("sessionstart",Is),ft.addEventListener("sessionend",$t),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;G!==null&&G.renderStart(w,U);let q=ft.enabled===!0&&ft.isPresenting===!0,V=F!==null&&(f===null||q)&&F.begin(I,f);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(U),U=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,U,f),C=Z.get(w,T.length),C.init(U),C.state.textureUnits=Gt.getTextureUnits(),T.push(C),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ge.setFromArrayCamera(U):ae.setFromProjectionMatrix(ue,Xn,U.reversedDepth),vn=this.localClippingEnabled,Fe=nt.init(this.clippingPlanes,vn),R=xt.get(w,v.length),R.init(),v.push(R),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let It=I.xr.getDepthSensingMesh();It!==null&&Xi(It,U,-1/0,I.sortObjects)}Xi(w,U,0,I.sortObjects),R.finish(),G!==null&&G.updateLights(C.state.lightsArray),I.sortObjects===!0&&R.sort(Vt,Te),In=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,In&&L.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&nt.beginShadows();let W=C.state.shadowsArray;if(vt.render(W,w,U),Fe===!0&&nt.endShadows(),(V&&F.hasRenderPass())===!1){let It=R.opaque,yt=R.transmissive;if(C.setupLights(),U.isArrayCamera){let At=U.cameras;if(yt.length>0)for(let Ot=0,ee=At.length;Ot<ee;Ot++){let se=At[Ot];Ls(It,yt,w,se)}In&&L.render(w);for(let Ot=0,ee=At.length;Ot<ee;Ot++){let se=At[Ot];Do(R,w,se,se.viewport)}}else yt.length>0&&Ls(It,yt,w,U),In&&L.render(w),Do(R,w,U)}f!==null&&K===0&&(Gt.updateMultisampleRenderTarget(f),Gt.updateRenderTargetMipmap(f)),V&&F.end(I),w.isScene===!0&&w.onAfterRender(I,w,U),mt.resetDefaultState(),j=-1,rt=null,T.pop(),T.length>0?(C=T[T.length-1],Gt.setTextureUnits(C.state.textureUnits),Fe===!0&&nt.setGlobalState(I.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,G!==null&&G.renderEnd()};function Xi(w,U,q,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)C.pushLight(w),w.castShadow&&C.pushShadow(w);else if(w.isSprite){let It=U.isArrayCamera?ge:ae;if(!w.frustumCulled||w.intersectsFrustum(It)){V&&Se.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);let yt=at.update(w),At=w.material;At.visible&&R.push(w,yt,At,q,Se.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let It=U.isArrayCamera?ge:ae;if(!w.frustumCulled||w.intersectsFrustum(It)){let yt=at.update(w),At=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Se.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Se.copy(yt.boundingSphere.center)),Se.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(At)){let Ot=yt.groups;for(let ee=0,se=Ot.length;ee<se;ee++){let Dt=Ot[ee],le=At[Dt.materialIndex];le&&le.visible&&R.push(w,yt,le,q,Se.z,Dt,U)}}else At.visible&&R.push(w,yt,At,q,Se.z,null,U)}}}let ct=w.children;for(let It=0,yt=ct.length;It<yt;It++)Xi(ct[It],U,q,V)}function Do(w,U,q,V){let{opaque:W,transmissive:ct,transparent:It}=w;C.setupLightsView(q),Fe===!0&&nt.setGlobalState(I.clippingPlanes,q),V&&St.viewport(ot.copy(V)),W.length>0&&qi(W,U,q),ct.length>0&&qi(ct,U,q),It.length>0&&qi(It,U,q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Ls(w,U,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[V.id]===void 0){let Dt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[V.id]=new je(1,1,{generateMipmaps:!0,type:Dt?xn:Dn,minFilter:ei,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let ct=C.state.transmissionRenderTarget[V.id],It=V.viewport||ot;ct.setSize(It.z*I.transmissionResolutionScale,It.w*I.transmissionResolutionScale);let yt=I.getRenderTarget(),At=I.getActiveCubeFace(),Ot=I.getActiveMipmapLevel();I.setRenderTarget(ct),I.getClearColor(Y),Mt=I.getClearAlpha(),Mt<1&&I.setClearColor(16777215,.5),I.clear(),In&&L.render(q);let ee=I.toneMapping;I.toneMapping=vi;let se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),C.setupLightsView(V),Fe===!0&&nt.setGlobalState(I.clippingPlanes,V),qi(w,q,V),Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let le=0,Oe=U.length;le<Oe;le++){let we=U[le],{object:ve,geometry:Qe,material:Nt,group:qe}=we;if(Nt.side===xi&&ve.layers.test(V.layers)){let jt=Nt.side;Nt.side=gn,Nt.needsUpdate=!0,No(ve,q,V,Qe,Nt,qe),Nt.side=jt,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct))}I.setRenderTarget(yt,At,Ot),I.setClearColor(Y,Mt),se!==void 0&&(V.viewport=se),I.toneMapping=ee}function qi(w,U,q){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ct=w.length;W<ct;W++){let It=w[W],{object:yt,geometry:At,group:Ot}=It,ee=It.material;ee.allowOverride===!0&&V!==null&&(ee=V),yt.layers.test(q.layers)&&No(yt,U,q,At,ee,Ot)}}function No(w,U,q,V,W,ct){G!==null&&W.isNodeMaterial&&G.setObject(w,W),w.onBeforeRender(I,U,q,V,W,ct),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(I,U,q,V,w,ct),W.transparent===!0&&W.side===xi&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,I.renderBufferDirect(q,U,V,W,w,ct),W.side=gi,W.needsUpdate=!0,I.renderBufferDirect(q,U,V,W,w,ct),W.side=xi):I.renderBufferDirect(q,U,V,W,w,ct),w.onAfterRender(I,U,q,V,W,ct)}function Uo(w){let U=0;for(let q of w)q.texture!==null&&U++;return U}function fs(w,U,q){U.isScene!==!0&&(U=En);let V=Pt.get(w),W=C.state.lights,ct=C.state.shadowsArray,It=W.state.version,yt=et.getParameters(w,W.state,ct,U,q,C.state.lightProbeGridArray),At=et.getProgramCacheKey(yt),Ot=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=P.get(w.envMap||V.environment,ee),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",_e),Ot=new Map,V.programs=Ot,V.programVariants=new Map);let se=Ot.get(At);if(se!==void 0){if(V.currentProgram===se&&V.lightsStateVersion===It)return Oo(w,yt),se}else yt.uniforms=et.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,q,yt),w.onBeforeCompile(yt,I),se=et.acquireProgram(yt,At),Ot.set(At,se),V.uniforms=yt.uniforms;let Dt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=nt.uniform),Oo(w,yt),V.needsLights=Ei(w),V.lightsStateVersion=It,V.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.sunLights.value=W.state.sun,Dt.sunLightShadows.value=W.state.sunShadow,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.sunShadowMatrix.value=W.state.sunShadowMatrix,Dt.sunShadowCascade.value=W.state.sunShadowCascade,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Uo(C.state.lightProbeGridArray),V.currentProgram=se,V.uniformsList=null,se}function Fo(w,U,q,V,W){let ct=Pt.get(w),It=ct.currentProgram.id+","+V+","+W,yt=ct.programVariants.get(It);return yt===void 0?(yt=fs(w,U,q),ct.programVariants.set(It,yt)):(ct.currentProgram=yt,ct.uniformsList=null,ct.outputColorSpace=V,ct.toneMapping=W),yt}function Tr(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=pr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Oo(w,U){let q=Pt.get(w);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function st(w,U,q,V,W){U.isScene!==!0&&(U=En),Gt.resetTextureUnits();let ct=U.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,yt=f===null?I.outputColorSpace:f.isXRRenderTarget===!0?f.texture.colorSpace:ce.workingColorSpace,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ot=P.get(V.envMap||It,At),ee=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,se=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!q.morphAttributes.position,le=!!q.morphAttributes.normal,Oe=!!q.morphAttributes.color,we=vi;V.toneMapped&&(f===null||f.isXRRenderTarget===!0)&&(we=I.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qe=ve!==void 0?ve.length:0,Nt=Pt.get(V),qe=C.state.lights;if(Fe===!0&&(vn===!0||w!==rt)){let Ce=w===rt&&V.id===j;nt.setState(V,w,Ce)}let jt=!1,ci=!1;V.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==qe.state.version||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==Ot||V.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==ee||Nt.vertexTangents!==se||Nt.morphTargets!==Dt||Nt.morphNormals!==le||Nt.morphColors!==Oe||Nt.morphTargetsCount!==Qe||Nt.numLightProbeGrids!==Uo(C.state.lightProbeGridArray)?jt=!0:(Nt.outputColorSpace!==yt||Nt.toneMapping!==we)&&(ci=!0):(jt=!0,Nt.__version=V.version);let sn=Nt.currentProgram;(jt===!0||ci===!0)&&(sn=ci===!0?Fo(V,U,W,yt,we):fs(V,U,W),G&&V.isNodeMaterial&&G.onUpdateProgram(V,sn,Nt));let Ds=!1,hi=!1,Ai=!1,fe=sn.getUniforms(),Ye=Nt.uniforms;if(St.useProgram(sn.program)&&(Ds=!0,hi=!0,Ai=!0),V.id!==j&&(j=V.id,hi=!0),Ds||rt!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(B,"projectionMatrix",w.projectionMatrix),fe.setValue(B,"viewMatrix",w.matrixWorldInverse);let Je=fe.map.cameraPosition;Je!==void 0&&Je.setValue(B,cn.setFromMatrixPosition(w.matrixWorld)),Re.logarithmicDepthBuffer&&fe.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fe.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),rt!==w&&(rt=w,hi=!0,Ai=!0)}if(Nt.needsLights&&(qe.state.sunShadowMap.length>0&&fe.setValue(B,"sunShadowMap",qe.state.sunShadowMap,Gt),qe.state.directionalShadowMap.length>0&&fe.setValue(B,"directionalShadowMap",qe.state.directionalShadowMap,Gt),qe.state.spotShadowMap.length>0&&fe.setValue(B,"spotShadowMap",qe.state.spotShadowMap,Gt),qe.state.pointShadowMap.length>0&&fe.setValue(B,"pointShadowMap",qe.state.pointShadowMap,Gt)),W.isSkinnedMesh){fe.setOptional(B,W,"bindMatrix"),fe.setOptional(B,W,"bindMatrixInverse");let Ce=W.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),fe.setValue(B,"boneTexture",Ce.boneTexture,Gt))}W.isBatchedMesh&&(fe.setOptional(B,W,"batchingTexture"),fe.setValue(B,"batchingTexture",W._matricesTexture,Gt),fe.setOptional(B,W,"batchingIdTexture"),fe.setValue(B,"batchingIdTexture",W._indirectTexture,Gt),fe.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&fe.setValue(B,"batchingColorTexture",W._colorsTexture,Gt));let Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&it.update(W,q,sn),(hi||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,fe.setValue(B,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Ye.envMapIntensity.value=U.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=l_()),hi){if(fe.setValue(B,"toneMappingExposure",I.toneMappingExposure),Nt.needsLights&&Yi(Ye,Ai),ct&&V.fog===!0&&_t.refreshFogUniforms(Ye,ct),_t.refreshMaterialUniforms(Ye,V,Tt,qt,C.state.transmissionRenderTarget[w.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ce=b,Je=0;for(let Un of C.state.lightProbeGridArray)Un.texture!==null&&(Ce.textures[Je]=Un.texture,Ce.min[Je]=Un.boundingBox.min,Ce.max[Je]=Un.boundingBox.max,Ce.resolution[Je]=Un.resolution,Je++);for(let Un in Ce)Ce[Un].length=Je;Ye.probesSH.value=Ce.textures,Ye.probesMin.value=Ce.min,Ye.probesMax.value=Ce.max,Ye.probesResolution.value=Ce.resolution}pr.upload(B,Tr(Nt),Ye,Gt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(pr.upload(B,Tr(Nt),Ye,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fe.setValue(B,"center",W.center),fe.setValue(B,"modelViewMatrix",W.modelViewMatrix),fe.setValue(B,"normalMatrix",W.normalMatrix),fe.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ce=V.uniformsGroups;for(let Je=0,Un=Ce.length;Je<Un;Je++){let Bo=Ce[Je];Ft.update(Bo,sn),Ft.bind(Bo,sn)}}return sn}function Yi(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Ei(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return f},this.setRenderTargetTextures=function(w,U,q){let V=Pt.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Pt.get(w.texture).__webglTexture=U,Pt.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let q=Pt.get(w);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,q=0){f=w,tt=U,K=q;let V=null,W=!1,ct=!1;if(w){let yt=Pt.get(w);if(yt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),ot.copy(w.viewport),pt.copy(w.scissor),Ut=w.scissorTest,St.viewport(ot),St.scissor(pt),St.setScissorTest(Ut),j=-1;return}else if(yt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(yt.__hasExternalTextures)Gt.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(yt.__boundDepthTexture!==ee){if(ee!==null&&Pt.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let At=w.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(ct=!0);let Ot=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?V=Ot[U][q]:V=Ot[U],W=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?V=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[q]:V=Ot,ot.copy(w.viewport),pt.copy(w.scissor),Ut=w.scissorTest}else ot.copy(Jt).multiplyScalar(Tt).floor(),pt.copy(he).multiplyScalar(Tt).floor(),Ut=Et;if(q!==0&&(V=J),St.bindFramebuffer(B.FRAMEBUFFER,V)&&St.drawBuffers(w,V),St.viewport(ot),St.scissor(pt),St.setScissorTest(Ut),W){let yt=Pt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,q)}else if(ct){let yt=U;for(let At=0;At<w.textures.length;At++){let Ot=Pt.get(w.textures[At]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,Ot.__webglTexture,q,yt)}}else if(w!==null&&q!==0){let yt=Pt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,q)}j=-1};function ps(w){let U=Pt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Re.textureFormatReadable(w.format),U.__typeReadable=Re.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,q,V,W,ct,It,yt=0){if(!(w&&w.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At){St.bindFramebuffer(B.FRAMEBUFFER,At);try{let Ot=w.textures[yt],ee=Ot.format,se=Ot.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let Dt=ps(Ot);if(Dt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&q>=0&&q<=w.height-W&&B.readPixels(U,q,V,W,ht.convert(ee),ht.convert(se),ct)}finally{let Ot=f!==null?Pt.get(f).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,U,q,V,W,ct,It,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At)if(U>=0&&U<=w.width-V&&q>=0&&q<=w.height-W){St.bindFramebuffer(B.FRAMEBUFFER,At);let Ot=w.textures[yt],ee=Ot.format,se=Ot.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let Dt=ps(Ot);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,le),B.bufferData(B.PIXEL_PACK_BUFFER,ct.byteLength,B.STREAM_READ),B.readPixels(U,q,V,W,ht.convert(ee),ht.convert(se),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Oe=f!==null?Pt.get(f).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,Oe);let we=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zu(B,we,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,le),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ct),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(le),B.deleteSync(we),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,q=0){let V=Math.pow(2,-q),W=Math.floor(w.image.width*V),ct=Math.floor(w.image.height*V),It=U!==null?U.x:0,yt=U!==null?U.y:0;Gt.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,It,yt,W,ct),St.unbindTexture()},this.copyTextureToTexture=function(w,U,q=null,V=null,W=0,ct=0){let It,yt,At,Ot,ee,se,Dt,le,Oe,we=w.isCompressedTexture?w.mipmaps[ct]:w.image;if(q!==null)It=q.max.x-q.min.x,yt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,ee=q.min.y,se=q.isBox3?q.min.z:0;else{let fe=Math.pow(2,-W);It=Math.floor(we.width*fe),yt=Math.floor(we.height*fe),w.isDataArrayTexture?At=we.depth:w.isData3DTexture?At=Math.floor(we.depth*fe):At=1,Ot=0,ee=0,se=0}V!==null?(Dt=V.x,le=V.y,Oe=V.z):(Dt=0,le=0,Oe=0);let ve=ht.convert(U.format),Qe=ht.convert(U.type),Nt;U.isData3DTexture?(Gt.setTexture3D(U,0),Nt=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),Nt=B.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),Nt=B.TEXTURE_2D),St.activeTexture(B.TEXTURE0),St.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),St.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),St.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let qe=St.getParameter(B.UNPACK_ROW_LENGTH),jt=St.getParameter(B.UNPACK_IMAGE_HEIGHT),ci=St.getParameter(B.UNPACK_SKIP_PIXELS),sn=St.getParameter(B.UNPACK_SKIP_ROWS),Ds=St.getParameter(B.UNPACK_SKIP_IMAGES);St.pixelStorei(B.UNPACK_ROW_LENGTH,we.width),St.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we.height),St.pixelStorei(B.UNPACK_SKIP_PIXELS,Ot),St.pixelStorei(B.UNPACK_SKIP_ROWS,ee),St.pixelStorei(B.UNPACK_SKIP_IMAGES,se);let hi=w.isDataArrayTexture||w.isData3DTexture,Ai=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let fe=Pt.get(w),Ye=Pt.get(U),Ln=Pt.get(fe.__renderTarget),Ce=Pt.get(Ye.__renderTarget);St.bindFramebuffer(B.READ_FRAMEBUFFER,Ln.__webglFramebuffer),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Je=0;Je<At;Je++)hi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,W,se+Je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,ct,Oe+Je)),B.blitFramebuffer(Ot,ee,Ot+It,ee+yt,Dt,le,Dt+It,le+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Pt.has(w)){let fe=Pt.get(w),Ye=Pt.get(U);St.bindFramebuffer(B.READ_FRAMEBUFFER,N),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,$);for(let Ln=0;Ln<At;Ln++)hi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fe.__webglTexture,W,se+Ln):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,W),Ai?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.__webglTexture,ct,Oe+Ln):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ye.__webglTexture,ct),W!==0?B.blitFramebuffer(Ot,ee,Ot+It,ee+yt,Dt,le,Dt+It,le+yt,B.COLOR_BUFFER_BIT,B.NEAREST):Ai?B.copyTexSubImage3D(Nt,ct,Dt,le,Oe+Ln,Ot,ee,It,yt):B.copyTexSubImage2D(Nt,ct,Dt,le,Ot,ee,It,yt);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ai?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Nt,ct,Dt,le,Oe,It,yt,At,ve,Qe,we.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,ct,Dt,le,Oe,It,yt,At,ve,we.data):B.texSubImage3D(Nt,ct,Dt,le,Oe,It,yt,At,ve,Qe,we):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ct,Dt,le,It,yt,ve,Qe,we.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ct,Dt,le,we.width,we.height,ve,we.data):B.texSubImage2D(B.TEXTURE_2D,ct,Dt,le,It,yt,ve,Qe,we);St.pixelStorei(B.UNPACK_ROW_LENGTH,qe),St.pixelStorei(B.UNPACK_IMAGE_HEIGHT,jt),St.pixelStorei(B.UNPACK_SKIP_PIXELS,ci),St.pixelStorei(B.UNPACK_SKIP_ROWS,sn),St.pixelStorei(B.UNPACK_SKIP_IMAGES,Ds),ct===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Nt),St.unbindTexture()},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){tt=0,K=0,f=null,St.reset(),mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},c_=new lr(-1,1,1,-1,0,1),hh=class extends an{constructor(){super(),this.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new me([0,2,0,0,2,0],2))}},h_=new hh,cs=class{constructor(t){this._mesh=new ie(h_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,c_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var xr=class extends Gn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ln?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zi.clone(t.uniforms),this.material=new ln({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new cs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yo=class extends Gn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ll=class extends Gn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Dl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Xt);this._width=i.width,this._height=i.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xr(gr),this.copyPass.material.blending=Fi,this.timer=new jr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yo!==void 0&&(o instanceof yo?i=!0:o instanceof Ll&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nl=class extends Gn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new zt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Od={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _r=class n extends Gn{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Xt(t.x,t.y):new Xt(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,o,{type:xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new je(r,o,{type:xn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new je(r,o,{type:xn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Od;this.highPassUniforms=zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zi.clone(gr.uniforms),this.blendMaterial=new ln({uniforms:this.copyUniforms,vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader,premultipliedAlpha:!0,blending:_i,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new Ie,this._fsQuad=new cs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ln({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Xt(.5,.5)},direction:{value:new Xt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ln({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};_r.BlurDirectionX=new Xt(1,0);_r.BlurDirectionY=new Xt(0,1);var Mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ul=class extends Gn{constructor(){super(),this.isOutputPass=!0,this.uniforms=zi.clone(Mo.uniforms),this.material=new sr({name:Mo.name,uniforms:this.uniforms,vertexShader:Mo.vertexShader,fragmentShader:Mo.fragmentShader}),this._fsQuad=new cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===to?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===eo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===no?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ss?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===so?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===io&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var u_="\u2026\u2026\u3042\u308C\uFF1F \u3055\u3063\u304D\u3082\u3001\u8A00\u3063\u305F\uFF1F",d_="\u306D\u3048\u3001\u306A\u3093\u3067\u79C1\u305F\u3061\u3001\u540C\u3058\u3053\u3068\u4F55\u56DE\u3082\u3057\u3066\u308B\u306E\u3002",f_="\u2026Huh? Did I say that already?",p_="Hey. Why do we keep doing the same thing, over and over?",Es=(n,t,e)=>[n,t,e||`${u_} ${t}`,`${d_}`],As=(n,t,e)=>[n,t,e||`${f_} ${t}`,`${p_}`],m_=["January","February","March","April","May","June","July","August","September","October","November","December"],Bd={ja:{lang:"ja",title:"\u4E03\u4E0D\u601D\u8B70\u3001\u3075\u305F\u308A\u304D\u308A",titleEn:"SEVEN WONDERS, JUST US TWO",subtitle:`\u591C\u306E\u5B66\u6821\u306B\u3001\u9589\u3058\u3053\u3081\u3089\u308C\u305F\u3002
\u9EC4\u8272\u3044\u30EC\u30A4\u30F3\u30B3\u30FC\u30C8\u306E\u5B50\u304C\u3001\u30E9\u30A4\u30C8\u3092\u6301\u3063\u3066\u5F85\u3063\u3066\u3044\u305F\u3002`,playtime:"\u7D0410\u301C12\u5206 \u30FB \u76F8\u68D2\u3068\u3075\u305F\u308A\u3067\u4E03\u4E0D\u601D\u8B70\u3092\u56DE\u308B\u3001\u4E00\u4EBA\u79F0\u30DB\u30E9\u30FC",controlsPC:"W/A/S/D \u6B69\u304F \u30FB Shift \u8D70\u308B \u30FB \u30DE\u30A6\u30B9 \u898B\u56DE\u3059 \u30FB E \u8ABF\u3079\u308B \u30FB Q \u30CA\u30AE\u3092\u547C\u3076 \u30FB Tab \u30AB\u30FC\u30C9 \u30FB G \u3057\u307E\u3046 \u30FB H \u30D2\u30F3\u30C8",controlsTouch:"\u5DE6\u4E0B\u30B9\u30C6\u30A3\u30C3\u30AF \u6B69\u304F\uFF08\u5927\u304D\u304F\u5012\u3059\u3068\u8D70\u308B\uFF09 \u30FB \u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059 \u30FB \u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D",start:"\u591C\u306E\u5B66\u6821\u3078",langBtn:"English",hintBtn:"\u30D2\u30F3\u30C8",settings:"\u8A2D\u5B9A",sound:"\u97F3",clickToPlay:"\u30AF\u30EA\u30C3\u30AF\u3067\u518D\u958B",noWebgl:"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F3D\u8868\u793A\uFF08WebGL\uFF09\u304C\u4F7F\u3048\u307E\u305B\u3093\u3002",noWebglFix:"PC\u306EChrome\u306A\u3089\u300C\u8A2D\u5B9A &gt; \u30B7\u30B9\u30C6\u30E0\u300D\u306E\u300C\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u304C\u4F7F\u7528\u53EF\u80FD\u306A\u5834\u5408\u306F\u4F7F\u7528\u3059\u308B\u300D\u3092\u30AA\u30F3\u306B\u3057\u3066\u3001Chrome\u3092\u518D\u8D77\u52D5\u3059\u308B\u3068\u904A\u3079\u308B\u3053\u3068\u304C\u591A\u3044\u3067\u3059\u3002\u307B\u304B\u306E\u30D6\u30E9\u30A6\u30B6\u306B\u3082\u300C\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u300D\u306E\u8A2D\u5B9A\u304C\u3042\u308A\u307E\u3059\u3002",sens:"\u8996\u70B9\u306E\u611F\u5EA6",fov:"\u8996\u91CE\u89D2",quality:"\u753B\u8CEA",qHigh:"\u9AD8",qLow:"\u8EFD\u91CF",shake:"\u63FA\u308C",on:"\u30AA\u30F3",off:"\u30AA\u30D5",close:"\u9589\u3058\u308B",relax:"\u3084\u3055\u3057\u3044\uFF08\u6642\u9593\u3068\u5224\u5B9A\u304C\u3086\u308B\u304F\u306A\u308B\uFF09",btn:{use:"\u8ABF\u3079\u308B",call:"\u547C\u3076",card:"\u30AB\u30FC\u30C9",stow:"\u3057\u307E\u3046",run:"\u8D70\u308B"},who:{nagi:"\u30CA\u30AE",pa:"\u6821\u5185\u653E\u9001",cmd:"\u30CA\u30AE",you:"\u3042\u306A\u305F",plaque:"\u53F0\u5EA7",you2:"\u3042\u306A\u305F"},ui:{solved:"\u4E03\u4E0D\u601D\u8B70",gotCard:"\u4E03\u4E0D\u601D\u8B70\u30AB\u30FC\u30C9",gotCard2:"Tab\uFF08\u30AB\u30FC\u30C9\uFF09\u3067\u3001\u3044\u3064\u3067\u3082\u898B\u3089\u308C\u308B",cardLocked:"\u2026\u2026\u307E\u3060",cardsTitle:"\u4E03\u4E0D\u601D\u8B70\u30AB\u30FC\u30C9",note:"\u30CE\u30FC\u30C8",noteNext:"\u3081\u304F\u308B",noteClose:"\u9589\u3058\u308B"},tut:{label:"\u306F\u3058\u3081\u306B",skip:"\u30B9\u30AD\u30C3\u30D7",skipKey:"\u30B9\u30AD\u30C3\u30D7 [X]",look:["\u30DE\u30A6\u30B9\u3067\u3001\u307E\u308F\u308A\u3092\u898B\u56DE\u3059","\u753B\u9762\u3092\u306A\u305E\u3063\u3066\u3001\u307E\u308F\u308A\u3092\u898B\u56DE\u3059"],walk:["W/A/S/D \u3067\u6B69\u304F\uFF08Shift\u3067\u8D70\u308B\uFF09","\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u6B69\u304F\uFF08\u5927\u304D\u304F\u5012\u3059\u3068\u8D70\u308B\uFF09"],board:["\u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089 E \u3067\u8ABF\u3079\u308B\u3002\u63B2\u793A\u677F\u3092\u898B\u3088\u3046","\u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u300C\u8ABF\u3079\u308B\u300D\u3002\u63B2\u793A\u677F\u3092\u898B\u3088\u3046"],card:["Tab \u3067\u4E03\u4E0D\u601D\u8B70\u30AB\u30FC\u30C9\u3092\u958B\u304F","\u5DE6\u4E0A\u306E\u300C\u30AB\u30FC\u30C9\u300D\u3092\u958B\u304F"],call:["Q \u3067\u30CA\u30AE\u3092\u547C\u3076\u3002\u8FF7\u3063\u305F\u3089\u3001\u30D2\u30F3\u30C8\u3092\u304F\u308C\u308B","\u300C\u547C\u3076\u300D\u3067\u30CA\u30AE\u3092\u547C\u3076\u3002\u8FF7\u3063\u305F\u3089\u3001\u30D2\u30F3\u30C8\u3092\u304F\u308C\u308B"],done:["\u30CA\u30AE\u304B\u3089\u96E2\u308C\u306A\u3044\u3067\u3002","\u30CA\u30AE\u304B\u3089\u96E2\u308C\u306A\u3044\u3067\u3002"]},use:{look:"\u8ABF\u3079\u308B",board:"\u63B2\u793A\u677F\u3092\u898B\u308B",westStairs:"\u897F\u968E\u6BB5\u3092\u4E0A\u308B",stairs:"\u968E\u6BB5",closeEyes:"\u76EE\u3092\u3064\u3076\u3063\u3066\u4E0A\u308B",westDown:"\u968E\u6BB5\u3092\u4E0B\u308A\u308B",piano:"\u30D4\u30A2\u30CE\u306E\u524D\u306B\u5EA7\u308B",hide:"\u6383\u9664\u7528\u5177\u5165\u308C\u306B\u96A0\u308C\u308B",unhide:"\u5916\u306B\u51FA\u308B",eastDown:"\u6771\u968E\u6BB5\u3092\u4E0B\u308A\u308B",mirror:"\u93E1\u306B\u89E6\u308C\u308B",switch:"\u30B9\u30A4\u30C3\u30C1\u3092\u62BC\u3059",mirrorExit:"\u93E1\u304B\u3089\u51FA\u308B",f2Down:"\u968E\u6BB5\u3092\u4E0B\u308A\u308B",eastUp:"\u968E\u6BB5",page:"\u7D19\u3092\u3068\u308B",console:"\u653E\u9001\u306E\u30B9\u30A4\u30C3\u30C1",yardDoor:"\u6821\u5EAD\u3078\u51FA\u308B",door:"\u6249",hallDoor:"\u6821\u820E\u306E\u6249",plaque:"\u53F0\u5EA7\u306E\u6587\u5B57\u3092\u8AAD\u3080",oldDoor:"\u65E7\u6821\u820E\u3078",endDoor:"\u6249\u3092\u958B\u3051\u308B",notebook:"\u30CE\u30FC\u30C8\u3092\u898B\u308B",nagi:"\u30CA\u30AE\u306B\u805E\u304F",key:"\u9375\u76E4\u3092\u3072\u304F"},cmd:{fwd:"\u524D\u3078\u3002",stop:"\u6B62\u307E\u3063\u3066\u3002",right:"\u53F3\u3078\u3002",left:"\u5DE6\u3078\u3002"},pa:Object.assign(["\u30D4\u30F3\u30DD\u30F3\u30D1\u30F3\u30DD\u30FC\u30F3\u3002\u4E00\u5E74\u4E8C\u7D44\u3001\u4E03\u756A\u306E\u3001\u25A0\u25A0\u25A0\u3055\u3093\u3002\u6559\u5BA4\u307E\u3067\u6765\u3066\u304F\u3060\u3055\u3044\u3002","\u30D4\u30F3\u30DD\u30F3\u30D1\u30F3\u30DD\u30FC\u30F3\u3002\u4E00\u5E74\u4E09\u7D44\u3001\u5341\u4E8C\u756A\u306E\u3001\u25A0\u25A0\u3055\u3093\u3002\u6559\u5BA4\u307E\u3067\u2026\u2026","\u30D4\u30F3\u30DD\u30F3\u30D1\u30F3\u30DD\u30FC\u30F3\u3002\u4E00\u5E74\u4E00\u7D44\u3001\u4E00\u756A\u306E\u3001\u25A0\u25A0\u25A0\u25A0\u3055\u3093\u3002\u2026\u2026","\u5F53\u756A\u306E\u4EBA\u306F\u3001\u653E\u9001\u5BA4\u307E\u3067\u6765\u3066\u304F\u3060\u3055\u3044\u3002"],{nagi:["\u2026\u2026\u6821\u5EAD\u306E\u9285\u50CF\u304C\u3001\u53F0\u3092\u304A\u308A\u307E\u3057\u305F\u3002","\u5F53\u756A\u306E\u4EBA\u306F\u3001\u6821\u5EAD\u306B\u51FA\u3066\u304F\u3060\u3055\u3044\u3002","\u2026\u2026\u304F\u308A\u304B\u3048\u3057\u307E\u3059\u3002\u5F53\u756A\u306E\u4EBA\u306F\u2015\u2015"]}),plaque:["\u3088\u304F\u5B66\u3073","\u3088\u304F\u50CD\u304D","\u591C\u306F \u5BB6\u306B \u5E30\u308A\u306A\u3055\u3044"],page:[["\u591C\u56DE\u308A\u5F53\u756A \u65E5\u8A8C","\u662D\u548C52\u5E74 11\u67087\u65E5","\u5F53\u756A\uFF1A\u30CA\u30AE\u30FB\uFF3F\uFF3F\uFF3F","\u4E03\u4E0D\u601D\u8B70\u3001\u305C\u3093\u3076\u56DE\u3063\u305F\u3002","\u5E30\u308C\u306A\u304B\u3063\u305F\u3002"],["\u591C\u56DE\u308A\u5F53\u756A \u65E5\u8A8C","\u5E73\u621011\u5E74 6\u670812\u65E5","\u5F53\u756A\uFF1A\u30CA\u30AE\u30FB\uFF3F\uFF3F\uFF3F","\u4E03\u4E0D\u601D\u8B70\u3001\u305C\u3093\u3076\u56DE\u3063\u305F\u3002","\u5E30\u308C\u306A\u304B\u3063\u305F\u3002"],["\u591C\u56DE\u308A\u5F53\u756A \u65E5\u8A8C","\u4EE4\u548C\u25A0\u5E74 \u25A0\u6708\u25A0\u65E5","\u5F53\u756A\uFF1A\u30CA\u30AE\u30FB\uFF3F\uFF3F\uFF3F","\u2026\u2026","\u3042\u3057\u305F\u3082\u3001\u307E\u3063\u3066\u308B"]],note:{d1:"\u662D\u548C52\u5E74 11\u67087\u65E5",d2:"\u5E73\u621011\u5E74 6\u670812\u65E5",old1:["\u3042\u3001\u6765\u305F","\u4E03\u4E0D\u601D\u8B70\u3001\u305C\u3093\u3076\u56DE\u3063\u305F\u3089\u5E30\u308C\u308B\u3093\u3060\u3063\u3066","\u79C1\u306F\u30CA\u30AE\u3002\u30E9\u30A4\u30C8\u306F\u79C1\u304C\u6301\u3064\u304B\u3089","\u5341\u4E09\u6BB5\u3002\u666E\u901A\u306F\u5341\u4E8C\u6BB5\u3060\u3088\u306D","\u4ECA\uFF01","\u898B\u3066\u308B","\u53F3\uFF01","\u5E30\u3063\u305F\u3053\u3068\u306A\u3044\u3093\u3060"],old2:["\u3042\u3001\u6765\u305F","\u4E03\u4E0D\u601D\u8B70\u3001\u305C\u3093\u3076\u56DE\u3063\u305F\u3089\u5E30\u308C\u308B\u3093\u3060\u3063\u3066","\u79C1\u306F\u30CA\u30AE\u3002\u30E9\u30A4\u30C8\u306F\u79C1\u304C\u6301\u3064\u304B\u3089","\u2026\u2026\u3042\u308C\uFF1F \u3055\u3063\u304D\u3082\u3001\u8A00\u3063\u305F\uFF1F","\u4ECA\uFF01","\u306D\u3048\u3001\u306A\u3093\u3067\u79C1\u305F\u3061\u3001\u540C\u3058\u3053\u3068\u4F55\u56DE\u3082\u3057\u3066\u308B\u306E","\u53F3\uFF01"],tomorrow:["\u5F53\u756A\uFF1A\uFF08\u3042\u306A\u305F\u306E\u540D\u524D\uFF09","\u3042\u3001\u6765\u305F","\u4E03\u4E0D\u601D\u8B70\u3001\u305C\u3093\u3076\u56DE\u3063\u305F\u3089\u5E30\u308C\u308B\u3093\u3060\u3063\u3066","\u30E9\u30A4\u30C8\u306F\u79C1\u304C\u6301\u3064\u304B\u3089\u3001\u96E2\u308C\u306A\u3044\u3067\u306D"],tonight:"\u4ECA\u591C"},dateFmt:n=>`\u4EE4\u548C${n.getFullYear()-2018}\u5E74 ${n.getMonth()+1}\u6708${n.getDate()}\u65E5`,cards:[["\u5341\u4E09\u968E\u6BB5","\u591C\u3060\u3051\u4E00\u6BB5\u3075\u3048\u308B\u897F\u968E\u6BB5\u3002\u76EE\u3092\u3064\u3076\u3063\u3066\u3001\u58F0\u3060\u3051\u3092\u983C\u308A\u306B\u4E0A\u3063\u305F\u3002"],["\u591C\u4E2D\u306E\u30D4\u30A2\u30CE","\u8096\u50CF\u753B\u306E\u76EE\u304C\u898B\u308B\u9375\u76E4\u3092\u3001\u3075\u305F\u308A\u3067\u3002"],["\u8D70\u308B\u4EBA\u4F53\u6A21\u578B","\u4E09\u968E\u306E\u5ECA\u4E0B\u3092\u5F80\u5FA9\u3059\u308B\u3002\u300C\u4ECA\u300D\u3067\u8D70\u3063\u305F\u3002"],["4\u664244\u5206\u306E\u93E1","\u93E1\u306E\u3080\u3053\u3046\u306E\u5B66\u6821\u306F\u3001\u5F7C\u5973\u306E\u30E9\u30A4\u30C8\u3067\u3057\u304B\u7167\u3089\u305B\u306A\u3044\u3002"],["\u547C\u3073\u51FA\u3057\u306E\u653E\u9001","\u547C\u3070\u308C\u305F\u5E2D\u306B\u3001\u82B1\u74F6\u3068\u65E5\u8A8C\u3002\u6700\u5F8C\u306E\u653E\u9001\u306F\u3001\u5F7C\u5973\u306E\u58F0\u3060\u3063\u305F\u3002"],["\u8AAD\u66F8\u3059\u308B\u9285\u50CF","\u898B\u3089\u308C\u3066\u3044\u306A\u3044\u3042\u3044\u3060\u3060\u3051\u3001\u6B69\u304F\u3002"],["\u306E\u3073\u308B\u5ECA\u4E0B","\u65E7\u6821\u820E\u306E\u5ECA\u4E0B\u306F\u3001\u8D70\u308B\u307B\u3069\u9577\u304F\u306A\u3063\u305F\u3002"],["\u591C\u56DE\u308A\u306E\u3075\u305F\u308A","\u30CA\u30AE\u306F\u3001\u305A\u3063\u3068\u524D\u306E\u591C\u56DE\u308A\u5F53\u756A\u3002\u4E03\u4E0D\u601D\u8B70\u3092\u56DE\u308B\u306E\u306F\u3001\u6BCE\u6669\u3075\u305F\u308A\u3002\u3042\u3057\u305F\u306F\u3001\u3042\u306A\u305F\u304C\u5F85\u3064\u756A\u3002","\uFF1F\uFF1F\uFF1F","\u305C\u3093\u3076\u56DE\u3063\u305F\u3089\u3001\u308F\u304B\u308B\u3002"]],n:{hello:["\u3042\u3001\u6765\u305F\u3002","\u2026\u2026\u6607\u964D\u53E3\u3001\u9589\u307E\u3063\u3061\u3083\u3063\u305F\u3002\u4E03\u4E0D\u601D\u8B70\u3001\u305C\u3093\u3076\u56DE\u3063\u305F\u3089\u5E30\u308C\u308B\u3093\u3060\u3063\u3066\u3002","\u79C1\u306F\u30CA\u30AE\u3002\u30E9\u30A4\u30C8\u306F\u79C1\u304C\u6301\u3064\u304B\u3089\u3001\u96E2\u308C\u306A\u3044\u3067\u306D\u3002","\u307E\u305A\u306F\u3001\u3042\u305D\u3053\u306E\u63B2\u793A\u677F\u3002"],board:["\u4E03\u4E0D\u601D\u8B70\u306E\u30AB\u30FC\u30C9\u3002\u56DE\u3063\u305F\u3089\u3001\u3072\u3068\u3064\u305A\u3064\u57CB\u307E\u308B\u3088\u3002"],boardAgain:"\u5341\u4E09\u968E\u6BB5\u3001\u591C\u4E2D\u306E\u30D4\u30A2\u30CE\u2026\u2026\u9806\u756A\u306B\u56DE\u308D\u3046\u3002",lead:["\u3058\u3083\u3042\u3001\u3072\u3068\u3064\u3081\u3002\u897F\u968E\u6BB5\u3002\u3064\u3044\u3066\u304D\u3066\u3002"],w1there:["\u3053\u306E\u968E\u6BB5\u3001\u591C\u3060\u3051\u4E00\u6BB5\u3075\u3048\u308B\u3093\u3060\u3063\u3066\u3002","\u4E0A\u3063\u3066\u307F\u3088\u3046\u3002"],w1a:["\u2026\u2026\u6570\u3048\u306A\u304C\u3089\u3001\u4E0A\u3063\u3066\u306D\u3002"],w1loop1:"\u2026\u2026\u307E\u305F\u3001\u3053\u3053\u3002",w1loop2:["\u5341\u4E09\u6BB5\u3002\u666E\u901A\u306F\u5341\u4E8C\u6BB5\u3060\u3088\u306D\u3002","\u76EE\u3092\u3064\u3076\u3063\u3066\u4E0A\u3063\u305F\u3089\u3001\u3069\u3046\u304B\u306A\u3002\u8E0A\u308A\u5834\u306E\u624B\u3059\u308A\u306E\u3068\u3053\u308D\u3067\u3002","\u79C1\u304C\u8A00\u3046\u3068\u304A\u308A\u306B\u6B69\u3044\u3066\u3002"],w1loop3:"\u76EE\u3092\u3064\u3076\u308B\u306A\u3089\u3001\u624B\u3059\u308A\u306E\u3068\u3053\u308D\u3002",eyesIntro:Es("\u76EE\u3001\u3064\u3076\u3063\u305F\uFF1F \u79C1\u306E\u58F0\u3060\u3051\u805E\u3044\u3066\u3066\u3002","\u76EE\u3001\u3064\u3076\u3063\u305F\uFF1F \u79C1\u306E\u58F0\u3060\u3051\u805E\u3044\u3066\u3066\u3002"),w1ok:["\u2026\u2026\u3082\u3046\u3001\u3044\u3044\u3088\u3002\u76EE\u3001\u3042\u3051\u3066\u3002"],w1fail:Es("","\u2026\u2026\u5341\u4E09\u6BB5\u76EE\u3001\u8E0F\u3093\u3058\u3083\u3063\u305F\u3002\u3082\u3046\u4E00\u56DE\u3002"),w2a:["\u4E09\u968E\u3002\u2026\u2026\u30D4\u30A2\u30CE\u3001\u805E\u3053\u3048\u308B\uFF1F"],w2b:["\u591C\u4E2D\u306B\u3072\u3068\u308A\u3067\u306B\u9CF4\u308B\u30D4\u30A2\u30CE\u3002\u2026\u2026\u3072\u3068\u308A\u3058\u3083\u306A\u304B\u3063\u305F\u3089\u3001\u3069\u3046\u306A\u308B\u306E\u304B\u306A\u3002","\u5EA7\u3063\u3066\u307F\u3066\u3002\u79C1\u3001\u5DE6\u624B\u3092\u3072\u304F\u304B\u3089\u3002"],w2how:["\u8096\u50CF\u753B\u306E\u76EE\u304C\u5149\u3063\u305F\u3089\u3001\u305D\u306E\u771F\u4E0B\u306E\u9375\u76E4\u3002","\u4E94\u56DE\u3064\u3065\u3051\u3066\u3001\u5408\u308F\u305B\u3066\u3002"],w2fail:Es("","\u3075\u305F\u3001\u9589\u307E\u3063\u3061\u3083\u3063\u305F\u3002\u2026\u2026\u3082\u3046\u4E00\u56DE\u3001\u3072\u3053\u3002"),w2ok:["\u2026\u2026\u3074\u3063\u305F\u308A\u3002"],w3a:["\u2026\u2026\u4ECA\u306E\u3001\u7406\u79D1\u5BA4\u306E\u307B\u3046\u3002\u30AC\u30E9\u30B9\u306E\u97F3\u3002","\u5ECA\u4E0B\u3001\u8D70\u3063\u3066\u308B\u3002"],w3b:["\u5ECA\u4E0B\u306B\u3001\u6383\u9664\u7528\u5177\u5165\u308C\u304C\u4E09\u3064\u3002\u96A0\u308C\u306A\u304C\u3089\u3001\u6771\u968E\u6BB5\u307E\u3067\u884C\u3053\u3046\u3002","\u79C1\u304C\u300C\u4ECA\u300D\u3063\u3066\u8A00\u3063\u305F\u3089\u3001\u8D70\u3063\u3066\u3002"],w3last:"\u6700\u5F8C\u3002\u6771\u968E\u6BB5\u307E\u3067\u3002",now:"\u4ECA\uFF01",wait:"\u307E\u3060\u3002",spotted:"\u898B\u3064\u304B\u3063\u305F\uFF01 \u96A0\u308C\u3066\uFF01",w3fail:Es("","\u2026\u2026\u3064\u304B\u307E\u3063\u305F\u3002\u97F3\u697D\u5BA4\u304B\u3089\u3001\u3084\u308A\u306A\u304A\u3057\u3002"),w4a:["\u4E8C\u968E\u306E\u8E0A\u308A\u5834\u3002\u5927\u304D\u3044\u93E1\u3002","4\u664244\u5206\u306B\u3001\u93E1\u306E\u3080\u3053\u3046\u3078\u884C\u3051\u308B\u3093\u3060\u3063\u3066\u3002"],w4b:["\u2026\u202644\u5206\u3002","\u93E1\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u3066\u3002"],w4c:["\u2026\u2026\u305D\u3063\u3061\u3001\u5BD2\u3044\uFF1F","\u79C1\u306F\u3053\u3063\u3061\u306B\u3044\u308B\u3002\u30E9\u30A4\u30C8\u3067\u7167\u3089\u3059\u304B\u3089\u3001\u5149\u306E\u4E2D\u306B\u3044\u3066\u3002","\u30B9\u30A4\u30C3\u30C1\u3001\u4E09\u3064\u3002\u660E\u308B\u3044\u3068\u304D\u3057\u304B\u62BC\u305B\u306A\u3044\u307F\u305F\u3044\u3002"],tooDark:"\u6697\u304F\u3066\u3001\u30B9\u30A4\u30C3\u30C1\u304C\u898B\u3048\u306A\u3044\u3002",w4sw:["\u3072\u3068\u3064\u3002","\u3075\u305F\u3064\u3002"],w4d:["\u307F\u3063\u3064\u3002\u2026\u2026\u51FA\u53E3\u3001\u5149\u3063\u3066\u308B\u3002\u5ECA\u4E0B\u306E\u3044\u3061\u3070\u3093\u5965\u3002"],w4e:["\u304A\u304B\u3048\u308A\u3002\u2026\u2026\u3061\u3083\u3093\u3068\u3001\u3042\u306A\u305F\u3060\u3088\u306D\uFF1F","\u2026\u2026\u3046\u3093\u3002\u4E0B\u3001\u884C\u3053\u3046\u3002"],w4fail:Es("","\u2026\u2026\u624B\u3001\u51B7\u305F\u304B\u3063\u305F\u3002\u6700\u521D\u304B\u3089\u3001\u7167\u3089\u3059\u306D\u3002"),w5after:["\u2026\u2026\u653E\u9001\u3002\u3053\u3093\u306A\u6642\u9593\u306B\u3002","\u4E00\u5E74\u4E09\u7D44\u3001\u3060\u3063\u3066\u3002","\u4E00\u5E74\u4E00\u7D44\u3002\u2026\u2026\u6700\u5F8C\u304B\u306A\u3002"],w5vase:["\u673A\u306E\u4E0A\u3002\u82B1\u74F6\u3068\u3001\u7D19\u3002","\u307E\u305F\u3001\u82B1\u74F6\u3002","\u2026\u2026\u3053\u308C\u3082\u3002"],w5page:["\u300E\u591C\u56DE\u308A\u5F53\u756A\u300F\u2026\u2026\u662D\u548C\u306E\u65E5\u4ED8\u3002","\u5E73\u6210\u3002\u2026\u2026\u540C\u3058\u540D\u524D\u3002","\u4EE4\u548C\u3002\u2026\u2026\u65E5\u4ED8\u304C\u3001\u306A\u3044\u3002"],w5chairs:"\u3044\u3059\u304C\u3001\u305C\u3093\u3076\u3001\u3053\u3063\u3061\u5411\u3044\u305F\u3002",w5call:["\u2026\u2026\u547C\u3070\u308C\u3066\u308B\u3002\u653E\u9001\u5BA4\u3002","\u897F\u306E\u307B\u3046\u3002\u884C\u3053\u3046\u3002"],w5after2:["\u2026\u2026\u4ECA\u306E\u3001\u79C1\u306E\u58F0\u3060\u3063\u305F\uFF1F","\u2026\u2026\u6821\u5EAD\u3001\u51FA\u3088\u3046\u3002\u6607\u964D\u53E3\u3001\u958B\u3044\u3066\u308B\u304B\u3082\u3002"],w6a:["\u2026\u2026\u53F0\u5EA7\u3001\u304B\u3089\u3063\u307D\u3002"],w6b:["\u9285\u50CF\u3001\u3042\u3063\u3061\u3002\u2026\u2026\u898B\u3066\u308B\u3042\u3044\u3060\u306F\u3001\u52D5\u304B\u306A\u3044\u3093\u3060\u3063\u3066\u3002","\u79C1\u304C\u7167\u3089\u3057\u3066\u308B\u3042\u3044\u3060\u306F\u5927\u4E08\u592B\u3002\u53F0\u5EA7\u306E\u6587\u5B57\u3001\u8AAD\u3093\u3067\u3002\u3082\u3068\u306B\u623B\u308B\u304B\u3082\u3002"],watching:"\u898B\u3066\u308B\u3002",notWatching:"\u898B\u3066\u306A\u3044\uFF01",w6read:"\u2026\u2026\u8AAD\u3093\u3067\u3002\u3086\u3063\u304F\u308A\u3067\u3044\u3044\u304B\u3089\u3002",w6fail:Es("","\u2026\u2026\u3073\u3063\u304F\u308A\u3057\u305F\u3002\u3067\u3082\u3001\u8AAD\u3093\u3060\u3068\u3053\u308D\u306F\u899A\u3048\u3066\u308B\u3002"),w6ok:["\u2026\u2026\u3082\u3069\u3063\u305F\u3002\u672C\u3001\u3072\u3089\u3044\u3066\u308B\u3002"],w6old:["\u65E7\u6821\u820E\u306E\u9375\u3001\u958B\u3044\u305F\u97F3\u3002","\u3055\u3044\u3054\u3002\u2026\u2026\u65E7\u6821\u820E\u3002"],w7a:["\u6728\u306E\u5ECA\u4E0B\u3002\u2026\u2026\u3053\u3053\u3001\u9577\u3044\u306D\u3002"],w7b:["\u2026\u2026\u5ECA\u4E0B\u304C\u3001\u306E\u3073\u3066\u308B\uFF01"],w7run:"\u3046\u3057\u308D\uFF01 \u8D70\u3063\u3066\uFF01",right:"\u53F3\uFF01",left:"\u5DE6\uFF01",w7fail:Es("","\u2026\u2026\u3064\u304B\u307E\u3063\u305F\u3002\u5165\u308A\u53E3\u304B\u3089\u3001\u3082\u3046\u4E00\u56DE\u3002"),end1:["\u2026\u2026\u958B\u304B\u306A\u3044\u6559\u5BA4\u3002","\u673A\u306E\u4E0A\u3001\u30CE\u30FC\u30C8\u3002"],end2:["\u2026\u2026\u8AAD\u3093\u3060\uFF1F","\u6BCE\u6669\u3001\u3053\u3053\u306B\u6765\u308B\u306E\u3002\u2026\u2026\u53F0\u672C\u3069\u304A\u308A\u306B\u3002","\u79C1\u3001\u5E30\u3063\u305F\u3053\u3068\u306A\u3044\u3093\u3060\u3002"],end3:["\u4ECA\u591C\u306F\u3001\u3075\u305F\u308A\u304D\u308A\u3067\u3001\u697D\u3057\u304B\u3063\u305F\u3002","\u2026\u2026\u306F\u3044\u3002\u30E9\u30A4\u30C8\u3002"],end4:["\u3042\u3057\u305F\u306F\u3001\u3042\u306A\u305F\u306E\u756A\u3002","\u300C\u3042\u3001\u6765\u305F\u300D\u3063\u3066\u3001\u8A00\u3063\u3066\u3042\u3052\u3066\u306D\u3002"],notYet:"\u307E\u305A\u306F\u63B2\u793A\u677F\u3001\u898B\u3088\u3002",stairsNo:"\u305D\u306E\u968E\u6BB5\u306F\u3001\u3082\u3046\u3044\u3044\u3002",westDown:"\u623B\u3063\u3066\u3082\u3001\u307E\u305F\u5341\u4E09\u6BB5\u3060\u3088\u3002",notThatWay:"\u305D\u3063\u3061\u3058\u3083\u306A\u3044\u3002",mirrorFirst:"\u5148\u306B\u3001\u93E1\u3002",lockedIn:"\u2026\u2026\u958B\u304B\u306A\u3044\u3002\u9375\u3001\u304B\u304B\u3063\u3066\u308B\u3002",locked:"\u9375\u3001\u304B\u304B\u3063\u3066\u308B\u3002",notBack:"\u307E\u3060\u3001\u5E30\u308C\u306A\u3044\u3002"},hint:{intro:"\u63B2\u793A\u677F\u3092\u898B\u3088\u3046\u3002\u767D\u3044\u70B9\u304C\u8F2A\u306B\u306A\u3063\u305F\u3089\u3001\u8ABF\u3079\u3089\u308C\u308B\u3002",introCard:"\u30AB\u30FC\u30C9\u306F\u3001\u3044\u3064\u3067\u3082\u898B\u3089\u308C\u308B\u3088\u3002",w1go:"\u897F\u968E\u6BB5\u3002\u79C1\u306B\u3064\u3044\u3066\u304D\u3066\u3002",w1a:"\u4E0A\u3063\u3066\u307F\u3088\u3046\u3002\u2026\u2026\u4F55\u6BB5\u3042\u308B\u304B\u3001\u6C17\u306B\u3057\u3066\u306D\u3002",w1b:"\u8E0A\u308A\u5834\u306E\u624B\u3059\u308A\u3067\u3001\u76EE\u3092\u3064\u3076\u3063\u3066\u3002\u79C1\u306E\u58F0\u3069\u304A\u308A\u306B\u52D5\u3044\u3066\u3001\u6B62\u307E\u3063\u3066\u3063\u3066\u8A00\u3063\u305F\u3089\u6B62\u307E\u3063\u3066\u3002",w2:"\u30D4\u30A2\u30CE\u306B\u5EA7\u3063\u3066\u3002\u8096\u50CF\u753B\u306E\u76EE\u304C\u5149\u3063\u305F\u3089\u3001\u305D\u306E\u771F\u4E0B\u306E\u9375\u76E4\u3002",w3:"\u6383\u9664\u7528\u5177\u5165\u308C\u306B\u96A0\u308C\u3066\u3001\u79C1\u304C\u300C\u4ECA\u300D\u3063\u3066\u8A00\u3063\u305F\u3089\u6B21\u3078\u8D70\u3063\u3066\u3002",w3end:"\u6771\u968E\u6BB5\u3002\u4E0B\u308A\u3088\u3046\u3002",w4a:"\u93E1\u306E\u524D\u306B\u7ACB\u3063\u3066\u307F\u3066\u3002",w4b:"\u93E1\u306B\u3001\u3055\u308F\u3063\u3066\u3002",w4in:"\u79C1\u306E\u30E9\u30A4\u30C8\u306E\u4E2D\u306B\u3044\u3066\u3002\u7167\u3089\u3055\u308C\u3066\u308B\u30B9\u30A4\u30C3\u30C1\u3060\u3051\u3001\u62BC\u305B\u308B\u3002",w4exit:"\u5ECA\u4E0B\u306E\u3044\u3061\u3070\u3093\u5965\u3002\u5149\u3063\u3066\u308B\u93E1\u304B\u3089\u51FA\u3066\u3002",w4out:"\u968E\u6BB5\u3092\u4E0B\u308A\u3088\u3046\u3002",w5a:"\u547C\u3070\u308C\u305F\u5E2D\u3002\u82B1\u74F6\u306E\u3042\u308B\u673A\u306E\u3001\u7D19\u3092\u3068\u3063\u3066\u3002",w5b:"\u653E\u9001\u5BA4\u3002\u897F\u306E\u307B\u3046\u3002",w5c:"\u6607\u964D\u53E3\u304B\u3089\u3001\u6821\u5EAD\u3078\u3002",w6a:"\u53F0\u5EA7\u306E\u3068\u3053\u308D\u307E\u3067\u884C\u3063\u3066\u3001\u6587\u5B57\u3092\u8AAD\u3093\u3067\u3002\u9285\u50CF\u304B\u3089\u306F\u3001\u76EE\u3092\u306F\u306A\u3055\u306A\u3044\u3067\u3002",w6b:"\u53F0\u5EA7\u306E\u6587\u5B57\u3092\u898B\u3064\u3065\u3051\u3066\u3002\u79C1\u304C\u300C\u898B\u3066\u306A\u3044\u300D\u3063\u3066\u8A00\u3063\u305F\u3089\u3001\u9285\u50CF\u306B\u6C17\u3092\u3064\u3051\u3066\u3002",w6c:"\u65E7\u6821\u820E\u306E\u6249\u3002",w7:"\u5965\u3078\u3002\u2026\u2026\u79C1\u304C\u300C\u53F3\u300D\u300C\u5DE6\u300D\u3063\u3066\u8A00\u3046\u307B\u3046\u3078\u3002",w7b:"\u7A81\u304D\u5F53\u305F\u308A\u306E\u6249\u307E\u3067\u3001\u8D70\u3063\u3066\uFF01",end:"\u30CE\u30FC\u30C8\u3002"},ending:{title:"\u591C\u56DE\u308A\u306E\u3075\u305F\u308A",lines:["\u4E03\u4E0D\u601D\u8B70\u3092\u3001\u305C\u3093\u3076\u56DE\u3063\u305F\u3002","\u2026\u2026\u3042\u3057\u305F\u306E\u591C\u3001\u6607\u964D\u53E3\u3067\u3002"],time:"\u30D7\u30EC\u30A4\u6642\u9593",retries:"\u3084\u308A\u306A\u304A\u3057",calls:"\u30CA\u30AE\u3092\u547C\u3093\u3060",said:"\u30CA\u30AE\u306E\u30BB\u30EA\u30D5",pages:"\u65E5\u8A8C",noRetry:"\u30CE\u30FC\u30DF\u30B9",again:"\u3082\u3046\u4E00\u5EA6\u3001\u6700\u521D\u306E\u591C\u304B\u3089",support:"\u6C17\u306B\u5165\u3063\u305F\u3089\u3001itch.io \u3067\u6295\u3052\u92AD\u3057\u3066\u3082\u3089\u3048\u308B\u3068\u3046\u308C\u3057\u3044\u3067\u3059\u3002",prev:"NIGHT DIORAMA \u307B\u304B\u306E\u591C\u3082\u3001\u3069\u3046\u305E\u3002"}},en:{lang:"en",title:"Seven Wonders, Just Us Two",titleEn:"\u4E03\u4E0D\u601D\u8B70\u3001\u3075\u305F\u308A\u304D\u308A",subtitle:`Locked in the school at night.
A girl in a yellow raincoat was waiting, holding a flashlight.`,playtime:"About 10\u201312 min \xB7 first-person horror \xB7 walk the school's seven wonders with a companion",controlsPC:"WASD walk \xB7 Shift run \xB7 Mouse look \xB7 E use \xB7 Q call Nagi \xB7 Tab cards \xB7 G put away \xB7 H hint",controlsTouch:'Bottom-left stick to walk (push all the way to run) \xB7 Drag the screen to look \xB7 Tap "Use" when the dot becomes a ring',start:"Into the night school",langBtn:"\u65E5\u672C\u8A9E",hintBtn:"Hint",settings:"Settings",sound:"Sound",clickToPlay:"Click to resume",noWebgl:"This browser can\u2019t show 3D (WebGL).",noWebglFix:"On a PC with Chrome, go to Settings &gt; System, turn on \u201CUse graphics acceleration when available\u201D, then restart Chrome. Other browsers have a similar \u201Chardware acceleration\u201D setting.",sens:"Look sensitivity",fov:"Field of view",quality:"Quality",qHigh:"High",qLow:"Light",shake:"Shake",on:"On",off:"Off",close:"Close",relax:"Gentle (more time, looser checks)",btn:{use:"Use",call:"Call",card:"Cards",stow:"Put away",run:"Run"},who:{nagi:"Nagi",pa:"PA",cmd:"Nagi",you:"You",plaque:"Plinth",you2:"You"},ui:{solved:"Seven Wonders",gotCard:"Seven Wonders card",gotCard2:"Open it any time with Tab (Cards)",cardLocked:"\u2026not yet",cardsTitle:"The Seven Wonders",note:"Notebook",noteNext:"Turn",noteClose:"Close"},tut:{label:"First",skip:"Skip",skipKey:"Skip [X]",look:["Move the mouse to look around","Drag the screen to look around"],walk:["Walk with WASD (Shift to run)","Walk with the bottom-left stick (push all the way to run)"],board:["When the dot becomes a ring, press E. Read the notice board","When the dot becomes a ring, tap Use. Read the notice board"],card:["Press Tab to open the Seven Wonders card",'Open "Cards" at the top left'],call:["Press Q to call Nagi. She'll give you a hint",`Tap "Call" to call Nagi. She'll give you a hint`],done:["Stay close to Nagi.","Stay close to Nagi."]},use:{look:"Look",board:"Read the notice board",westStairs:"Climb the west stairs",stairs:"Stairs",closeEyes:"Close your eyes and climb",westDown:"Go down",piano:"Sit at the piano",hide:"Hide in the cleaning cupboard",unhide:"Step out",eastDown:"Go down the east stairs",mirror:"Touch the mirror",switch:"Press the switch",mirrorExit:"Step out of the mirror",f2Down:"Go down",eastUp:"Stairs",page:"Take the paper",console:"PA switch",yardDoor:"Out to the schoolyard",door:"Door",hallDoor:"School door",plaque:"Read the plinth",oldDoor:"Into the old building",endDoor:"Open the door",notebook:"Look at the notebook",nagi:"Ask Nagi",key:"Play the key"},cmd:{fwd:"Forward.",stop:"Stop.",right:"Right.",left:"Left."},pa:Object.assign(["Ding-dong. Class 1-2, number seven, \u25A0\u25A0\u25A0. Please come to your classroom.","Ding-dong. Class 1-3, number twelve, \u25A0\u25A0. Please come to your classroom\u2026","Ding-dong. Class 1-1, number one, \u25A0\u25A0\u25A0\u25A0. \u2026","Will the students on duty come to the broadcast room."],{nagi:["\u2026The statue in the schoolyard has stepped off its plinth.","Will the students on duty go out to the schoolyard.","\u2026Repeat. Will the students on duty\u2014"]}),plaque:["Study well","Work well","And at night, go home"],page:[["Night Watch Log","November 7, 1977","On duty: Nagi & ____","All seven wonders, done.","Didn't get home."],["Night Watch Log","June 12, 1999","On duty: Nagi & ____","All seven wonders, done.","Didn't get home."],["Night Watch Log","\u25A0\u25A0\u25A0 \u25A0, 20\u25A0\u25A0","On duty: Nagi & ____","\u2026","I'll be waiting tomorrow too"]],note:{d1:"November 7, 1977",d2:"June 12, 1999",old1:["Oh, you came","If we do all seven wonders, we can go home","I'm Nagi. I'll hold the light","Thirteen steps. There should be twelve","Now!","Watching","Right!","I've never been home"],old2:["Oh, you came","If we do all seven wonders, we can go home","I'm Nagi. I'll hold the light","\u2026Huh? Did I say that already?","Now!","Why do we keep doing the same thing?","Right!"],tomorrow:["On duty: (your name)","Oh, you came","If we do all seven wonders, we can go home","I'll hold the light, so stay close"],tonight:"Tonight"},dateFmt:n=>`${m_[n.getMonth()]} ${n.getDate()}, ${n.getFullYear()}`,cards:[["The 13th Step","The west stairs grow one step at night. You climbed with your eyes shut, by her voice alone."],["The Midnight Piano","The keys the portraits look at, played by two."],["The Running Model",'It runs the 3F corridor end to end. You ran on "Now".'],["The 4:44 Mirror","The school in the mirror is lit only by her flashlight."],["The Calling","Vases and logbooks on the desks it called. The last call was in her voice."],["The Reading Statue","It only walks while nobody is looking."],["The Growing Hall","The old building's corridor got longer the more you ran."],["The Night Watch","Nagi was on night watch, long ago. Every night, two walk the seven wonders. Tomorrow, you are the one who waits.","???","Do all of them, and you'll know."]],n:{hello:["Oh, you came.","\u2026The front doors locked. They say if we do all seven wonders, we can go home.","I'm Nagi. I'll hold the light, so stay close.","First, the notice board over there."],board:["The Seven Wonders card. They fill in one by one as we go."],boardAgain:"The 13th Step, the Midnight Piano\u2026 one at a time.",lead:["Okay, the first one. The west stairs. Follow me."],w1there:["They say these stairs grow a step, only at night.","Let's climb."],w1a:["\u2026Count as you go."],w1loop1:"\u2026Here again.",w1loop2:["Thirteen steps. There should be twelve.","What if you climb with your eyes shut? By the handrail on the landing.","Walk the way I tell you."],w1loop3:"If you shut your eyes, do it by the handrail.",eyesIntro:As("Eyes shut? Just listen to my voice.","Eyes shut? Just listen to my voice."),w1ok:["\u2026Okay. You can open them."],w1fail:As("","\u2026You stepped on the thirteenth. Once more."),w2a:["Third floor. \u2026Can you hear the piano?"],w2b:["The piano that plays by itself at midnight. \u2026I wonder what happens if it isn't by itself.","Sit down. I'll play the left hand."],w2how:["When a portrait's eyes light up, the key right under it.","Five in a row. Keep up with me."],w2fail:As("","The lid slammed. \u2026Let's play again."),w2ok:["\u2026Perfect."],w3a:["\u2026That was the science room. Glass.","Something's running in the corridor."],w3b:["There are three cleaning cupboards in the corridor. Hide in them all the way to the east stairs.",'When I say "Now", run.'],w3last:"Last one. To the east stairs.",now:"Now!",wait:"Not yet.",spotted:"It saw you! Hide!",w3fail:As("","\u2026It got you. Back to the music room."),w4a:["The 2F landing. The big mirror.","They say at 4:44 you can go through it."],w4b:["\u20264:44.","Touch the mirror."],w4c:["\u2026Is it cold over there?","I'm on this side. I'll light it for you, so stay in the light.","Three switches. Looks like you can only press them when they're lit."],tooDark:"Too dark to see the switch.",w4sw:["One.","Two."],w4d:["Three. \u2026The way out is glowing. At the very end of the corridor."],w4e:["Welcome back. \u2026It is you, right?","\u2026Yeah. Let's go down."],w4fail:As("","\u2026Your hands were cold. I'll light it from the start."),w5after:["\u2026The PA. At this hour.","Class 1-3, it said.","Class 1-1. \u2026The last one?"],w5vase:["On the desk. A vase, and a paper.","Another vase.","\u2026This one too."],w5page:['"Night Watch"\u2026 a date from the seventies.',"The nineties. \u2026The same name.","Now. \u2026There's no date."],w5chairs:"The chairs. They all turned to face us.",w5call:["\u2026They're calling. The broadcast room.","West side. Come on."],w5after2:["\u2026Was that my voice?","\u2026Let's go out to the yard. The front doors might be open."],w6a:["\u2026The plinth is empty."],w6b:["The statue's over there. \u2026They say it can't move while you're looking.","While my light's on it, it's fine. Read the plinth. Maybe it'll go back."],watching:"Watching.",notWatching:"Not watching!",w6read:"\u2026Read it. Take your time.",w6fail:As("","\u2026That was scary. But you still remember what you read."),w6ok:["\u2026It went back. The book is open."],w6old:["That was the old building's lock.","The last one. \u2026The old building."],w7a:["A wooden corridor. \u2026It's long."],w7b:["\u2026The corridor's growing!"],w7run:"Behind us! Run!",right:"Right!",left:"Left!",w7fail:As("","\u2026It got you. From the entrance, again."),end1:["\u2026The classroom that never opens.","A notebook, on the desk."],end2:["\u2026Did you read it?","I come here every night. \u2026Just like the script.","I've never been home."],end3:["Tonight was fun. Just us two.","\u2026Here. The light."],end4:["Tomorrow it's your turn.",'Say "Oh, you came" to them, okay?'],notYet:"The notice board first.",stairsNo:"We're done with those stairs.",westDown:"Going back down just means thirteen steps again.",notThatWay:"Not that way.",mirrorFirst:"The mirror first.",lockedIn:"\u2026It won't open. It's locked.",locked:"It's locked.",notBack:"We can't go back yet."},hint:{intro:"Read the notice board. When the dot becomes a ring, you can use it.",introCard:"You can open the card any time.",w1go:"The west stairs. Follow me.",w1a:"Let's climb. \u2026Keep count of the steps.",w1b:"By the landing handrail, shut your eyes. Move the way my voice says, and stop when I say stop.",w2:"Sit at the piano. When a portrait's eyes light up, play the key right under it.",w3:'Hide in the cupboards. When I say "Now", run to the next one.',w3end:"The east stairs. Down.",w4a:"Stand in front of the mirror.",w4b:"Touch the mirror.",w4in:"Stay in my light. You can only press a switch that's lit.",w4exit:"At the very end of the corridor. Out through the glowing mirror.",w4out:"Down the stairs.",w5a:"The desk they called, with the vase. Take the paper.",w5b:"The broadcast room. West side.",w5c:"Through the front doors, out to the yard.",w6a:"Go to the plinth and read it. Don't take your eyes off the statue for long.",w6b:'Keep looking at the plinth. When I say "Not watching", watch out for the statue.',w6c:"The old building's door.",w7:'Further in. \u2026Go the way I say: "Right", "Left".',w7b:"Run to the door at the end!",end:"The notebook."},ending:{title:"The Night Watch",lines:["You walked all seven wonders.","\u2026Tomorrow night, by the front doors."],time:"Time",retries:"Retries",calls:"Called Nagi",said:"Nagi's lines",pages:"Log pages",noRetry:"No retries",again:"Again, from the first night",support:"If you liked it, a tip on itch.io would make my night.",prev:"More nights in NIGHT DIORAMA."}}};var Fl=class{constructor(){this.ctx=null,this.muted=!1,this.music="none",this.mi=0,this.mNext=0,this.tickNext=0,this.creakNext=0,this.beatNext=0,this.windNext=0,this.o=null}init(){if(this.ctx){this.ctx.resume();return}let t=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext);if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.9,this.master.connect(e.destination);let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,i.connect(this.master),this.bus=e.createGain(),this.bus.connect(i),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(2.8),this.verbIn=e.createGain(),this.verbIn.gain.value=.34,this.verbIn.connect(this.verb),this.verb.connect(this.bus),this.dry=e.createGain(),this.dry.connect(this.bus),this.dry.connect(this.verbIn),this.musicBus=e.createGain(),this.musicBus.gain.value=0,this.musicBus.connect(this.dry),this.noiseBuf=this.noiseBuffer(2),this.loops(),this.timer=setInterval(()=>this.tick(),40)}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}impulse(t){let e=this.ctx,i=Math.floor(e.sampleRate*t),s=e.createBuffer(2,i,e.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r);for(let a=0;a<i;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/i,2.2)}return s}noiseBuffer(t){let e=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=i.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return i}env(t,e,i,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(s,2e-4),e+i),t.gain.exponentialRampToValueAtTime(1e-4,e+i+r)}tone(t,e,i,s=.1,r=0,o=null,a=null,l=.008){if(!this.ctx)return;let c=this.ctx.currentTime+r,u=this.ctx.createOscillator(),d=this.ctx.createGain();u.type=e,u.frequency.setValueAtTime(t,c),o&&u.frequency.exponentialRampToValueAtTime(o,c+i),this.env(d,c,l,s,i),u.connect(d).connect(a||this.dry),u.start(c),u.stop(c+i+l+.05)}noise(t,e,i=.1,s=0,r="lowpass",o=1,a=.005,l=null,c=null){if(!this.ctx)return;let u=this.ctx.currentTime+s,d=this.ctx.createBufferSource();d.buffer=this.noiseBuf,d.loop=!0;let p=this.ctx.createBiquadFilter();p.type=r,p.frequency.setValueAtTime(e,u),p.Q.value=o,c&&p.frequency.exponentialRampToValueAtTime(c,u+t);let g=this.ctx.createGain();this.env(g,u,a,i,t),d.connect(p).connect(g).connect(l||this.dry),d.start(u,Math.random()),d.stop(u+t+a+.1)}m2f(t){return 440*Math.pow(2,(t-69)/12)}loops(){let t=this.ctx,e=(s,r,o)=>{let a=t.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let l=t.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=o;let c=t.createGain();return c.gain.value=0,a.connect(l).connect(c).connect(this.dry),a.start(),{fl:l,g:c}},i=(s,r)=>{let o=t.createOscillator(),a=t.createGain();return o.type=s,o.frequency.value=r,a.gain.value=0,o.connect(a).connect(this.dry),o.start(),{o,g:a}};this.room=e("lowpass",170,.5),this.wind=e("bandpass",420,.8),this.cold=e("highpass",3800,.6),this.coldTone=i("sine",82),this.coldTone2=i("sine",82*1.5+.7),this.dread=i("sine",41),this.dread2=i("sine",43.6),this.works=i("sawtooth",32),this.worksF=t.createBiquadFilter(),this.worksF.type="lowpass",this.worksF.frequency.value=160,this.works.g.disconnect(),this.works.g.connect(this.worksF).connect(this.dry)}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,i=.3;this.o=t;let s=t.mode!=="title"&&t.mode!=="end"&&t.mode!=="endcut",r=t.zone!=="yard";this.room.g.gain.setTargetAtTime(s&&r?.035:.012,e,.6);let o=t.zone==="yard"?.05:t.zone==="old"?.018:.006;this.wind.g.gain.setTargetAtTime(s?o:.008,e,.8);let a=s?Math.max(t.mirror*.5,t.cold):0;this.cold.g.gain.setTargetAtTime(a*.03,e,i),this.coldTone.g.gain.setTargetAtTime(a*.04,e,i),this.coldTone2.g.gain.setTargetAtTime(a*.02,e,i);let l=s?t.near:0;this.dread.g.gain.setTargetAtTime(l*.1+(t.chase?.03:0),e,.3),this.dread2.g.gain.setTargetAtTime(l*.08+(t.chase?.03:0),e,.3),this.works.g.gain.setTargetAtTime(s?t.old*.06:0,e,.4);let c="none";t.mode==="title"?c="title":t.mode==="end"||t.mode==="endcut"?c="end":t.chase&&(c="chase"),this.setMusic(c),this.musicBus.gain.setTargetAtTime(c==="none"?0:c==="chase"?.16:.2,e,c==="chase"?.2:.8)}tick(){if(!this.ctx||!this.o)return;let t=this.ctx.currentTime,e=this.o,i=e.mode!=="title"&&e.mode!=="end"&&e.mode!=="endcut";if(i&&(e.zone==="hall"||e.zone==="f2"||e.zone==="room")&&t>this.tickNext&&(this.tickNext=t+1,this.noise(.02,3e3,.012,0,"bandpass",8,.001),this.tone(2100,"sine",.03,.006)),i&&(e.near>.35||e.chase)&&t>this.beatNext){let s=Math.max(e.near,e.chase?.7:0);this.beatNext=t+1-s*.5,this.heart(.05+s*.12)}i&&t>this.creakNext&&(this.creakNext=t+9+Math.random()*12,this.creak(e.zone==="old"?1.6:1)),i&&e.zone==="yard"&&t>this.windNext&&(this.windNext=t+5+Math.random()*6,this.noise(3.5,300,.05,0,"bandpass",1.2,1.2,null,900)),this.tickMusic()}heart(t){this.tone(52,"sine",.14,t,0,40),this.tone(48,"sine",.12,t*.7,.2,38)}creak(t=1){this.tone(70+Math.random()*30,"sawtooth",.9*t,.022,0,55,null,.25),this.noise(.6*t,240,.022,.1,"bandpass",5,.2)}click(){this.tone(1100,"square",.03,.04),this.tone(500,"sine",.05,.04,.02)}tut(){this.tone(880,"sine",.12,.04),this.tone(1320,"sine",.2,.035,.07)}start(){this.noise(1.4,500,.05,0,"lowpass",1,.5),this.tone(392,"sine",1.2,.025,.4)}nope(){this.tone(180,"square",.1,.035),this.tone(150,"square",.14,.035,.11)}step(t=.6){this.noise(.07,700,.02+t*.025,0,"lowpass",1,.006),this.tone(90,"sine",.06,.02*t)}stepUp(){for(let t=0;t<3;t++)this.step(.8-t*.2)}nstep(t=.5){this.noise(.05,1300,.008+t*.03,0,"bandpass",2,.004)}voice(t=10){let e=Math.min(14,Math.max(2,Math.round(t/2.6)));for(let i=0;i<e;i++){let s=520+Math.sin(i*2.3)*60+(i===e-1?70:0);this.tone(s,"triangle",.06,.012,i*.085,s*.94,null,.01),this.noise(.05,1900,.005,i*.085,"bandpass",3,.01)}}call(){this.tone(988,"sine",.14,.05),this.tone(1319,"sine",.24,.045,.09)}cmdGo(){this.tone(660,"sine",.22,.04)}cmdStop(){this.tone(440,"sine",.3,.045),this.tone(330,"sine",.3,.035,.12)}solve(){[72,76,79,84].forEach((t,e)=>this.bell(this.m2f(t),e*.12,.05))}bell(t,e=0,i=.05){this.tone(t,"sine",1.8,i,e),this.tone(t*2.76,"sine",.5,i*.25,e)}paper(){this.noise(.25,3200,.05,0,"bandpass",1.4,.02),this.noise(.18,2200,.04,.16,"bandpass",1.4,.02)}page(){this.paper()}stow(){this.noise(.18,1800,.04,0,"bandpass",1.5,.02),this.tone(220,"sine",.1,.02,.1)}locked(){this.noise(.05,900,.1,0,"bandpass",3),this.noise(.05,900,.08,.14,"bandpass",3),this.tone(120,"square",.05,.03,.01)}door(){this.noise(.7,500,.08,0,"lowpass",1,.1,null,220),this.tone(160,"triangle",.4,.02,.1,120)}stairs(){for(let t=0;t<7;t++)this.noise(.08,420,.05,t*.16,"lowpass",1,.005)}blink(){this.noise(.4,200,.06,0,"lowpass",1,.02)}unlock(){this.tone(900,"square",.04,.05),this.tone(600,"square",.06,.05,.08),this.noise(.2,1400,.06,.12,"bandpass",3)}creak13(){this.tone(64,"sawtooth",1.6,.07,0,44,null,.05),this.noise(1.2,320,.08,0,"bandpass",6,.02,null,160),this.tone(1900,"sine",1.2,.02,.1,1700)}eyesClose(){this.noise(.8,300,.05,0,"lowpass",1,.2,null,120)}piano(t,e=.5){if(!this.ctx)return;let i=this.m2f(t),s=this.ctx.currentTime,r=.05*e+.01;for(let[o,a,l]of[[1,1,2.4],[2,.45,1.4],[3,.2,.9],[4.02,.08,.5]]){let c=this.ctx.createOscillator(),u=this.ctx.createGain();c.type=o===1?"triangle":"sine",c.frequency.value=i*o,c.detune.value=(Math.random()-.5)*6,this.env(u,s,.004,r*a,l),c.connect(u).connect(this.dry),c.start(s),c.stop(s+l+.1)}this.noise(.03,2400,r*.4,0,"bandpass",2,.001)}eyeGlow(){this.tone(1480,"sine",.5,.012,0,1520,null,.1)}pianoOk(t=1){this.bell(this.m2f(84+[0,2,4,7,9][Math.min(4,t-1)]),.05,.02)}pianoBad(){this.piano(37,.9),this.piano(38,.9),this.piano(44,.7)}slam(){this.noise(.5,400,.3,0,"lowpass",.8,.002,null,100),this.piano(29,1),this.piano(30,1),this.piano(35,1)}glass(){for(let t=0;t<9;t++)this.tone(2400+Math.random()*3e3,"sine",.3+Math.random()*.5,.02,t*.03+Math.random()*.05);this.noise(.6,4200,.12,0,"highpass",.8,.002)}clack(t=.5){this.noise(.03,2200+Math.random()*800,.02+t*.07,0,"bandpass",6,.001),this.tone(700+Math.random()*300,"square",.02,.01*t)}spotted(){this.tone(55,"sawtooth",1.3,.12,0,40,null,.02),this.noise(.9,1800,.09,0,"bandpass",1.5,.005,null,500),this.tone(2200,"sine",.9,.03,0,1400)}grab(){this.noise(.6,600,.32,0,"lowpass",.7,.003,null,120),this.tone(70,"sine",.8,.2,0,35);for(let t=0;t<4;t++)this.clack(1)}locker(){this.noise(.25,1200,.07,0,"bandpass",4,.005),this.tone(240,"square",.06,.02,.02,180)}now(){this.tone(1046,"sine",.08,.04)}tick44(){this.noise(.04,2600,.06,0,"bandpass",6,.001),this.tone(1600,"sine",.2,.03),this.tone(64,"sine",2,.06,.05,60,null,.4)}shimmer(){for(let t=0;t<6;t++)this.tone(this.m2f(84+[0,3,7,10,14,15][t]),"sine",1.6,.012,t*.07);this.noise(1.6,6e3,.03,0,"highpass",.6,.4)}switch(){this.tone(1200,"square",.03,.05),this.tone(520,"sine",.3,.04,.03)}chime(){[76,72,74,67,67,74,76,72].forEach((t,e)=>{let i=e<4?e*.62:.4+e*.62;this.bell(this.m2f(t),i,.04),this.tone(this.m2f(t)*.5,"sine",1.2,.015,i)}),this.noise(5.6,1500,.01,0,"bandpass",.7,.1)}pa(){this.noise(.12,900,.05,0,"bandpass",3,.01),this.noise(2.4,1800,.012,.1,"bandpass",2,.3)}chairs(){for(let t=0;t<22;t++)this.noise(.14,300+Math.random()*500,.06,t*.045+Math.random()*.03,"bandpass",3,.01);this.tone(48,"sine",1.2,.12,.2,38)}grind(t=.5){this.noise(.5,180+Math.random()*60,.03+t*.08,0,"bandpass",4,.05),this.tone(46,"sawtooth",.5,.01+t*.02,0,40,null,.08)}lightOn(){this.tone(740,"sine",.12,.02)}lightOff(){this.tone(370,"sine",.18,.025)}chalk(){for(let t=0;t<4;t++)this.noise(.06,3800,.02,t*.07,"bandpass",5,.005)}scare(){this.noise(.5,900,.3,0,"lowpass",.6,.002,null,140),this.tone(46,"sine",1,.22,0,30),this.tone(1800,"sawtooth",.4,.03,0,900)}clockwork(){for(let t=0;t<26;t++)this.noise(.03,1600+t%3*300,.05,t*.19,"bandpass",8,.001);this.tone(40,"sawtooth",5,.05,0,34,null,.5)}clunk(t=.5){this.tone(80,"square",.12,.03+t*.06,0,50),this.noise(.15,700,.03+t*.07,0,"bandpass",2)}handover(){this.tone(1200,"square",.03,.04),this.bell(this.m2f(79),.1,.03)}fadeAway(){[79,76,72,67].forEach((t,e)=>this.bell(this.m2f(t),e*.5,.03)),this.noise(3.5,5e3,.02,0,"highpass",.5,1.2)}setMusic(t){t!==this.music&&(this.music=t,this.mi=0,this.ctx&&(this.mNext=this.ctx.currentTime+.4))}box(t,e,i){let s=this.ctx,r=s.createOscillator(),o=s.createOscillator(),a=s.createGain(),l=s.createGain();r.type="sine",o.type="sine",r.frequency.value=t,o.frequency.value=t*4.02,a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(i,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+1.6),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(i*.3,e+.003),l.gain.exponentialRampToValueAtTime(1e-4,e+.25),r.connect(a).connect(this.musicBus),o.connect(l).connect(this.musicBus),r.start(e),o.start(e),r.stop(e+1.7),o.stop(e+.3)}tickMusic(){if(!this.ctx||this.music==="none")return;let t=this.ctx,e=i=>this.m2f(i);if(this.music==="title"||this.music==="end"){let i=[[69,2],[72,1],[71,1],[69,2],[64,2],[65,1],[67,1],[69,1],[71,1],[72,4],[74,2],[72,1],[71,1],[69,2],[67,1],[65,1],[64,2],[65,1],[64,1],[62,2],[64,2],[0,4]],s={0:45,5:41,10:43,15:41,19:40},r=this.music==="end"?.42:.36;for(;this.mNext<t.currentTime+.2;){let o=this.mi%i.length,[a,l]=i[o];a&&this.box(e(a),this.mNext,.06),s[o]&&this.box(e(s[o]),this.mNext,.045),this.mNext+=l*r,this.mi++}return}if(this.music==="chase")for(;this.mNext<t.currentTime+.2;){let i=this.mi%8;this.tone(e([38,38,41,38,38,44,38,43][i]),"sawtooth",.12,.05,this.mNext-t.currentTime,null,this.musicBus),i%4===0&&this.noise(.25,2600,.03,this.mNext-t.currentTime,"bandpass",5,.01,this.musicBus,1400),this.mNext+=.17,this.mi++}}};var Ol={};function g_(n){if(Ol[n])return Ol[n];let t;n==="box"?t=new kn(1,1,1):n==="ico"?t=new ss(1,0):n==="ico1"?t=new ss(1,1):n==="cyl"?t=new Rn(1,1,1,10,1):n==="cyl6"?t=new Rn(1,1,1,6,1):n==="cone"?t=new nr(1,1,10,1):n==="cone4"?t=new nr(1,1,4,1):n==="dome"?t=new ir(1,12,6,0,Math.PI*2,0,Math.PI/2):n==="sphere"?t=new ir(1,8,6):n==="tri"&&(t=new an,t.setAttribute("position",new me([-.5,0,0,.5,0,0,0,1,0],3)));let e=t.index?t.toNonIndexed():t;return Ol[n]=e.attributes.position.array,Ol[n]}var vr=new Pe,zd=new qn,uh=new zn,So=new H,kd=new H,hs=new zt,Ve=class{constructor(){this.p=[],this.c=[]}addPrim(t,e,i,s=0){let r=g_(t),o=this.p,a=this.c;hs.set(i);for(let l=0;l<r.length;l+=9){let c=hs.r,u=hs.g,d=hs.b;if(s){let p=1+(Math.random()-.5)*s;c*=p,u*=p,d*=p}for(let p=0;p<9;p+=3)So.set(r[l+p],r[l+p+1],r[l+p+2]).applyMatrix4(e),o.push(So.x,So.y,So.z),a.push(c,u,d)}return this}shape(t,e,i,s,r,o,a,l,c=0,u=0){return typeof c=="number"?uh.set(0,c,0):uh.set(c[0],c[1],c[2],c[3]||"XYZ"),zd.setFromEuler(uh),vr.compose(So.set(e,i,s),zd,kd.set(r,o,a)),this.addPrim(t,vr.clone(),l,u)}box(t,e,i,s,r,o,a,l=0,c=0){return this.shape("box",t,e,i,s,r,o,a,l,c)}orientedBox(t,e,i,s,r,o,a,l,c=0){return vr.makeBasis(e,i,s),vr.scale(kd.set(r,o,a)),vr.setPosition(t),this.addPrim("box",vr.clone(),l,c)}beam(t,e,i,s,r=new H(0,1,0),o=null){let a=new H().subVectors(e,t),l=a.length();if(l<1e-4)return this;let c=a.clone().normalize(),u=new H().crossVectors(r,c);u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();let d=new H().crossVectors(c,u).normalize();return this.orientedBox(t.clone().add(e).multiplyScalar(.5),u,d,c,i,o!=null?o:i,l,s)}tri(t,e,i,s){hs.set(s),this.p.push(t.x,t.y,t.z,e.x,e.y,e.z,i.x,i.y,i.z);for(let r=0;r<3;r++)this.c.push(hs.r,hs.g,hs.b);return this}quad(t,e,i,s,r){return this.tri(t,e,i,r),this.tri(t,i,s,r),this}geometry(){let t=new an;return t.setAttribute("position",new me(this.p,3)),t.setAttribute("color",new me(this.c,3)),t.computeVertexNormals(),t.computeBoundingSphere(),t}mesh(t){let e=new ie(this.geometry(),t);return e.castShadow=!1,e.receiveShadow=!0,e}get empty(){return this.p.length===0}},Cn=(n={})=>new ze({vertexColors:!0,flatShading:!0,roughness:.92,metalness:0,...n});function ki(n){let t=n>>>0||1;return()=>(t=Math.imul(t^t>>>15,2246822519)+2654435769|0,t^=t>>>13,(t>>>0)%1e6/1e6)}function Hi(n,t,e,i=!0){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d");e(r,n,t);let o=new ys(s);return i&&(o.wrapS=o.wrapT=ts),o.colorSpace=dn,o.magFilter=pn,o.minFilter=ei,o}function Hd(n,t={}){return new Ie({color:n,toneMapped:!1,...t})}var We=(n,t,e)=>n+(t-n)*e,Gi=n=>Math.max(0,Math.min(1,n)),yr=(n,t,e)=>{let i=Gi((e-n)/(t-n));return i*i*(3-2*i)};var nn=3.2,Yn=(n,t,e)=>new H(n,t,e),bt={wallUp:11709592,wallLo:5928038,trim:9077362,ceil:9342084,floor:4870736,floorCl:8018490,door:8017462,doorDk:4862498,frame:9212054,board:1849900,desk:10517064,metal:7106678,chair:9071168,locker:5662842,conc:6974054,stair:6185052,wood:6965804,woodDk:4074010,plaster:10260084,ground:4078128,grass:2767398,stone:8289394,green:3211136,moon:10138879},x_=n=>{let t=new zt(n),e=t.r*.3+t.g*.59+t.b*.11;return new zt(e*.62+t.r*.12,e*.7+t.g*.12,e*.86+t.b*.16).getHex()},wn={chalk:'"Klee One", "Hiragino Maru Gothic ProN", sans-serif',ui:'"BIZ UDPGothic", sans-serif',brush:'"Yuji Syuku", serif'},bn=null;function fh(){return bn||(bn={},bn.lino=Hi(128,128,(n,t,e)=>{n.fillStyle="#7c8680",n.fillRect(0,0,t,e);let i=ki(3);for(let s=0;s<900;s++)n.fillStyle=`rgba(${i()>.5?255:0},${i()>.5?255:0},255,${i()*.05})`,n.fillRect(i()*t,i()*e,2,2);n.strokeStyle="rgba(30,36,34,0.55)",n.lineWidth=2,n.strokeRect(1,1,t-2,e-2)}),bn.wood=Hi(128,128,(n,t,e)=>{for(let i=0;i<8;i++){let s=ki(i+7);n.fillStyle=`rgb(${120+s()*30},${84+s()*20},${52+s()*14})`,n.fillRect(0,i*16,t,16),n.fillStyle="rgba(40,24,12,0.5)",n.fillRect(0,i*16,t,1.5),n.fillRect(i*37%128,i*16,1.5,16);for(let r=0;r<6;r++)n.fillStyle="rgba(60,36,18,0.18)",n.fillRect(0,i*16+2+s()*12,t,1)}}),bn.dirt=Hi(256,256,(n,t,e)=>{n.fillStyle="#857c64",n.fillRect(0,0,t,e);let i=ki(9);for(let s=0;s<4e3;s++){let r=100+i()*60;n.fillStyle=`rgba(${r},${r*.93},${r*.75},0.35)`,n.fillRect(i()*t,i()*e,1+i()*2,1+i()*2)}n.strokeStyle="rgba(240,240,230,0.5)",n.lineWidth=3,n.beginPath(),n.arc(128,128,70,0,Math.PI*2),n.stroke()}),bn.pool=Hi(128,64,(n,t,e)=>{n.fillStyle="#000",n.fillRect(0,0,t,e);let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"rgba(160,190,255,0.9)"),i.addColorStop(1,"rgba(160,190,255,0.15)"),n.fillStyle=i,n.fillRect(6,4,54,56),n.fillRect(68,4,54,56),n.fillStyle="#000",n.fillRect(6,30,116,3)},!1),bn.moon=Hi(128,128,(n,t,e)=>{let i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(255,250,230,1)"),i.addColorStop(.42,"rgba(240,236,210,1)"),i.addColorStop(.47,"rgba(180,200,255,0.35)"),i.addColorStop(1,"rgba(120,150,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle="rgba(160,160,150,0.35)";for(let[s,r,o]of[[52,50,9],[74,62,6],[60,78,7],[80,46,4]])n.beginPath(),n.arc(s,r,o,0,Math.PI*2),n.fill()},!1),bn.trees=Hi(512,128,(n,t,e)=>{n.clearRect(0,0,t,e),n.fillStyle="#04060a";let i=ki(21);for(let s=-20;s<t+20;s+=6+i()*10){let r=40+i()*70;n.beginPath(),n.ellipse(s,e-r*.55,14+i()*16,r*.55,0,0,Math.PI*2),n.fill()}n.fillRect(0,e-26,t,26);for(let s=30;s<t;s+=140)n.fillRect(s,e-90,3,70),n.fillRect(s-14,e-88,31,3)},!1),bn)}function Tn(n,t,e,i,s){return Hi(n,t,r=>{var o,a;e?(r.fillStyle=e,r.fillRect(0,0,n,t)):r.clearRect(0,0,n,t),s&&s(r,n,t),r.textAlign="center",r.textBaseline="middle";for(let l of i)r.font=`${l.b?"bold ":""}${l.s}px ${l.f||wn.ui}`,r.fillStyle=l.c||"#222",l.a&&(r.textAlign=l.a),r.fillText(l.t,((o=l.x)!=null?o:.5)*n,((a=l.y)!=null?a:.5)*t),r.textAlign="center"},!1)}function ph(n,t,e){return Tn(n,t,"#1d382a",e.map(i=>({...i,f:wn.chalk,c:i.c||"rgba(236,240,226,0.9)"})),i=>{let s=ki(n+t);for(let r=0;r<40;r++)i.fillStyle=`rgba(220,230,220,${s()*.06})`,i.beginPath(),i.ellipse(s()*n,s()*t,20+s()*60,6+s()*14,s(),0,Math.PI*2),i.fill();i.strokeStyle="#5a4630",i.lineWidth=10,i.strokeRect(0,0,n,t)})}function __(n){return Hi(96,128,(t,e,i)=>{let s=["#3a2c1e","#2a2a34","#34261e","#2c3028","#3a2426"][n];t.fillStyle=s,t.fillRect(0,0,e,i),t.fillStyle=["#1a1410","#141418","#20140e","#181a14","#1a1012"][n],t.beginPath(),t.ellipse(48,128,40,44,0,Math.PI,0),t.fill(),t.fillStyle="#e8e0d0",t.beginPath(),t.moveTo(36,92),t.lineTo(48,104),t.lineTo(60,92),t.fill(),t.fillStyle="#c8a888",t.beginPath(),t.ellipse(48,58,19,25,0,0,Math.PI*2),t.fill(),t.fillStyle=["#3a2a1a","#d8d4cc","#1a120c","#8a6a4a","#e0dcd4"][n],n===1||n===4?(t.beginPath(),t.ellipse(48,46,26,20,0,Math.PI,0),t.fill(),t.fillRect(22,44,9,26),t.fillRect(65,44,9,26)):n===2?(t.beginPath(),t.ellipse(48,40,21,13,0,Math.PI,0),t.fill()):(t.beginPath(),t.ellipse(48,42,24,16,0,Math.PI,0),t.fill(),t.fillRect(25,40,6,30),t.fillRect(65,40,6,30)),t.fillStyle="#1a1010",t.fillRect(38,56,7,3),t.fillRect(52,56,7,3),t.fillRect(44,72,9,2),t.strokeStyle="#b08a3a",t.lineWidth=6,t.strokeRect(0,0,e,i)},!1)}function v_(n){return Tn(256,320,"#e8dcc0",[{t:"\u591C\u898B\u5742\u65B0\u805E",s:26,f:wn.brush,c:"#7a1a1a",y:.08},{t:"\u7279\u96C6\u30FB\u672C\u6821\u306E\u4E03\u4E0D\u601D\u8B70",s:17,f:wn.ui,b:!0,c:"#222",y:.17},...["\u4E00 \u7D42\u308F\u3089\u306A\u3044\u897F\u968E\u6BB5","\u4E8C \u3072\u3068\u308A\u3067\u306B\u9CF4\u308B\u30D4\u30A2\u30CE","\u4E09 \u8D70\u308B\u4EBA\u4F53\u6A21\u578B","\u56DB \u56DB\u6642\u56DB\u5341\u56DB\u5206\u306E\u5927\u93E1","\u4E94 \u8AB0\u3082\u3044\u306A\u3044\u653E\u9001\u5BA4","\u516D \u6B69\u304F\u5C11\u5E74\u50CF","\u4E03 \u958B\u304B\u305A\u306E\u6559\u5BA4"].map((t,e)=>({t,s:15,f:wn.chalk,c:"#2a2a2a",y:.27+e*.085,a:"left",x:.12})),{t:"\u2026\u2026\u305C\u3093\u3076\u56DE\u308B\u3068\u3001\u5E30\u308C\u308B\u3089\u3057\u3044",s:13,f:wn.chalk,c:"#6a2a2a",y:.9}],(t,e,i)=>{t.fillStyle="rgba(120,90,40,0.12)";for(let s=0;s<30;s++)t.fillRect(Math.random()*e,Math.random()*i,30,2)})}var mh=class{constructor(t,e={}){this.name=t,this.tint=e.tint||null,this.group=new re,this.group.name=t,this.g=new Ve,this.gl=new Ve,this.extra=new re,this.group.add(this.extra),this.walls=[],this.low=[],this.uses=[],this.items=[],this.lights=[],this.nodes=[],this.regions=[],this.arrive={},this.data={},this.planes=[]}col(t){return this.tint?this.tint(t):t}box(t,e,i,s,r,o,a,l=0,c=0){this.g.box(t,e,i,s,r,o,this.col(a),l,c)}shape(t,e,i,s,r,o,a,l,c=0,u=0){this.g.shape(t,e,i,s,r,o,a,this.col(l),c,u)}glow(t,e,i,s,r,o,a,l=0){this.gl.box(t,e,i,s,r,o,a,l)}solid(t,e,i,s,r=!1){let o={x0:Math.min(t,i),z0:Math.min(e,s),x1:Math.max(t,i),z1:Math.max(e,s)};return(r?this.low:this.walls).push(o),o}light(t,e,i,s,r,o){this.lights.push({p:Yn(t,e,i),col:new zt(s),i:r,d:o})}node(t,e){this.nodes.push([t,e])}use(t,e,i,s,r=.5,o={}){let a={id:t,p:Yn(e,i,s),r,...o};return this.uses.push(a),a}region(t,e,i,s,r){this.regions.push({x0:t,z0:e,x1:i,z1:s,fn:r})}heightAt(t,e){for(let i of this.regions)if(t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1)return i.fn(t,e);return 0}wallX(t,e,i,s={}){this._wall("x",t,e,i,s)}wallZ(t,e,i,s={}){this._wall("z",t,e,i,s)}_wall(t,e,i,s,r){var y,m,x,S;let o=(y=r.h)!=null?y:nn,a=(m=r.t)!=null?m:.2,l=(x=r.top)!=null?x:2.15,c=r.lo===void 0?bt.wallLo:r.lo,u=(S=r.col)!=null?S:bt.wallUp,d=(E,b,R,C,v,T=a)=>{if(b-E<.01||C-R<.01)return;let F=(E+b)/2,I=b-E;t==="x"?this.box(F,(R+C)/2,e,I,C-R,T,v):this.box(e,(R+C)/2,F,T,C-R,I,v)},p=(E,b)=>{b-E<.01||(c!==null?(d(E,b,0,.95,c,a+.02),d(E,b,.95,1,bt.trim,a+.05),d(E,b,1,o,u)):d(E,b,0,o,u),d(E,b,0,.08,bt.woodDk,a+.04),r.solid!==!1&&(t==="x"?this.solid(E,e-a/2,b,e+a/2):this.solid(e-a/2,E,e+a/2,b)))},g=(r.gaps||[]).slice().sort((E,b)=>E[0]-b[0]),_=i;for(let[E,b]of g)p(_,E),d(E,b,l,o,u),_=b;p(_,s)}windowsX(t,e,i,s,r={}){var c,u,d;let o=(c=r.h)!=null?c:nn,a=.2;this.box((e+i)/2,.45,t,i-e,.9,a+.02,(u=r.lo)!=null?u:bt.wallLo),this.box((e+i)/2,.92,t+s*.06,i-e,.05,.3,bt.trim),this.box((e+i)/2,(2.6+o)/2,t,i-e,o-2.6,a,(d=r.col)!=null?d:bt.wallUp),this.solid(e,t-a/2,i,t+a/2);let l=Math.max(1,Math.round((i-e)/1.8));for(let p=0;p<=l;p++)this.box(e+(i-e)*p/l,1.75,t,.07,1.7,.12,bt.frame);if(this.box((e+i)/2,1.75,t,i-e,.05,.1,bt.frame),this.planes.push({kind:"glass",x:(e+i)/2,y:1.75,z:t,w:i-e,h:1.7,ry:0}),!r.noPool)for(let p=0;p<l;p++){let g=e+(i-e)*(p+.5)/l;this.planes.push({kind:"pool",x:g+.5,y:.012,z:t+s*1.25,w:(i-e)/l*.95,h:1.6,ry:0,rx:-Math.PI/2})}if(!r.noLight)for(let p=e+3;p<i-1;p+=7)this.light(p,2.1,t+s*1.1,bt.moon,1.6,6.5)}windowsZ(t,e,i,s,r={}){var c,u,d;let o=(c=r.h)!=null?c:nn,a=.2;this.box(t,.45,(e+i)/2,a+.02,.9,i-e,(u=r.lo)!=null?u:bt.wallLo),this.box(t+s*.06,.92,(e+i)/2,.3,.05,i-e,bt.trim),this.box(t,(2.6+o)/2,(e+i)/2,a,o-2.6,i-e,(d=r.col)!=null?d:bt.wallUp),this.solid(t-a/2,e,t+a/2,i);let l=Math.max(1,Math.round((i-e)/1.8));for(let p=0;p<=l;p++)this.box(t,1.75,e+(i-e)*p/l,.12,1.7,.07,bt.frame);if(this.box(t,1.75,(e+i)/2,.1,.05,i-e,bt.frame),this.planes.push({kind:"glass",x:t,y:1.75,z:(e+i)/2,w:i-e,h:1.7,ry:Math.PI/2}),!r.noPool)for(let p=0;p<l;p++)this.planes.push({kind:"pool",x:t+s*1.25,y:.012,z:e+(i-e)*(p+.5)/l,w:(i-e)/l*.95,h:1.6,ry:Math.PI/2,rx:-Math.PI/2});if(!r.noLight)for(let p=e+2.5;p<i-.5;p+=6)this.light(t+s*1.1,2.1,p,bt.moon,1.6,6.5)}floorRect(t,e,i,s,r="lino",o=0){let a=i-t,l=s-e,c=new mn(a,l).rotateX(-Math.PI/2),u=r==="dirt"?14:r==="wood"?2:1.2,d=c.attributes.uv;for(let p=0;p<d.count;p++)d.setXY(p,d.getX(p)*a/u,d.getY(p)*l/u);c.translate((t+i)/2,o+.002,(e+s)/2),this.planes.push({kind:"floor",geo:c,tex:r}),this.box((t+i)/2,o-.1,(e+s)/2,a,.2,l,2763304)}ceilRect(t,e,i,s,r=nn,o=!0){if(this.box((t+i)/2,r+.06,(e+s)/2,i-t,.12,s-e,bt.ceil),o)if(i-t>s-e)for(let l=t+2.5;l<i-1;l+=4.5)this.box(l,r-.04,(e+s)/2,1.3,.07,.22,13158592);else for(let l=e+2.5;l<s-1;l+=4.5)this.box((t+i)/2,r-.04,l,.22,.07,1.3,13158592)}quad(t,e,i,s,r,o,a,l={}){var d,p,g,_;let c=l.basic?new Ie({map:t,toneMapped:!1,color:(d=l.color)!=null?d:16777215,transparent:!!l.transparent,side:(p=l.side)!=null?p:gi}):new ze({map:t,roughness:.85,emissive:(g=l.emissive)!=null?g:0,emissiveMap:l.emissive?t:null,emissiveIntensity:(_=l.ei)!=null?_:1,transparent:!!l.transparent,color:this.tint?this.tint(16777215):16777215}),u=new ie(new mn(r,o),c);return u.position.set(e,i,s),u.rotation.y=a,l.rx&&(u.rotation.x=l.rx),this.extra.add(u),u}doorX(t,e,i,s,r,o=1){let a=(t+e)/2,l=e-t;this.box(t-.04,1.08,i,.08,2.16,.26,bt.doorDk),this.box(e+.04,1.08,i,.08,2.16,.26,bt.doorDk),this.box(a,2.18,i,l+.16,.08,.26,bt.doorDk);let c=s?a+l*.92:a;if(this.box(c,1.06,i-o*.05,l*.98,2.08,.05,bt.door,0,.05),this.box(c,1.55,i-o*.08,l*.6,.6,.02,1581096),s||this.solid(t,i-.12,e,i+.12),r){let u=Tn(128,48,"#e8e4d8",[{t:r,s:r.length>4?22:30,f:wn.ui,b:!0,c:"#222"}]);this.box(a,2.48,i-o*.26,.04,.22,.52,4864554),this.quad(u,a+.025,2.48,i-o*.26,.5,.19,Math.PI/2),this.quad(u,a-.025,2.48,i-o*.26,.5,.19,-Math.PI/2)}}exitSign(t,e,i,s){let r=Tn(128,48,"#18b85a",[{t:"\u975E\u5E38\u53E3",s:22,b:!0,c:"#f0fff0",x:.62}],o=>{o.fillStyle="#f0fff0",o.fillRect(6,6,34,36),o.fillStyle="#18b85a",o.beginPath(),o.arc(24,13,4,0,7),o.fill(),o.fillRect(19,18,7,14)});this.quad(r,t,e,i,.5,.19,s,{basic:!0}),this.light(t+Math.sin(s)*.6,e-.4,i+Math.cos(s)*.6,5308304,1.1,5.5)}finish(t){let e=(i,s,r)=>{if(i.empty)return null;let o=i.mesh(s);return o.name=r,o.castShadow=!0,o.receiveShadow=!0,this.group.add(o),o};this.main=e(this.g,t.flat,"main"),this.glowMesh=e(this.gl,t.glow,"glow"),this.glowMesh&&(this.glowMesh.castShadow=!1);for(let i of this.planes){let s;i.kind==="floor"?(s=new ie(i.geo,t[i.tex+(this.tint?"Cold":"")]||t[i.tex]),s.receiveShadow=!0):i.kind==="glass"?(s=new ie(new mn(i.w,i.h),t.glass),s.position.set(i.x,i.y,i.z),s.rotation.y=i.ry):(s=new ie(new mn(i.w,i.h),t.pool),s.position.set(i.x,i.y,i.z),s.rotation.set(i.rx||0,i.ry,0,"YXZ"),s.renderOrder=1),s.name=i.kind,this.group.add(s)}}};function y_(n,t,e,i=-1,s=!0){n.box(t,.68,e,.46,.04,.64,bt.desk,0,.08),n.box(t,.56,e,.4,.18,.58,bt.metal);for(let r of[-.27,.27])n.box(t-.17,.3,e+r,.03,.6,.03,bt.metal),n.box(t+.17,.3,e+r,.03,.6,.03,bt.metal);if(s){let r=t-i*.5;n.box(r,.42,e,.38,.04,.38,bt.chair,0,.08),n.box(r-i*.2,.68,e,.03,.34,.36,bt.chair);for(let o of[-.16,.16])for(let a of[-.16,.16])n.box(r+a,.21,e+o,.025,.42,.025,bt.metal)}}function Bl(n,t,e,i,s={}){var x;let o=(x=s.z1)!=null?x:9.5;n.floorRect(t,1.5,e,o,"wood"),n.ceilRect(t,1.5,e,o);let a=[t+.6,t+1.8],l=[e-1.8,e-.6],c=s.open!==!1&&s.openF!==!1,u=s.open!==!1&&s.openB!==!1;n.wallX(1.5,t,e,{gaps:[c?a:null,u?l:null].filter(Boolean),solid:!0}),n.doorX(a[0],a[1],1.5,c,i),n.doorX(l[0],l[1],1.5,u,null),s.noWestWall||n.wallZ(t,1.5,o,{lo:bt.wallLo}),s.noEastWall||n.wallZ(e,1.5,o,{lo:bt.wallLo}),n.windowsX(o,t,e,-1);let d=4.4,p=(1.5+o)/2;n.box(t+.12,1.55,p,.06,1.2,d+.12,bt.woodDk);let g=s.board?ph(512,140,s.board):ph(512,140,[{t:s.date||"",s:30,x:.86,y:.2},{t:s.duty||"",s:30,x:.86,y:.8}]);n.quad(g,t+.16,1.55,p,d,1.1,Math.PI/2),n.box(t+.22,.93,p,.12,.04,d,bt.woodDk),n.box(t+.95,.1,p,1.4,.2,5.6,bt.woodDk),n.region(t+.25,p-2.8,t+1.65,p+2.8,()=>.2),n.box(t+1.25,.65,p,.5,.9,1.1,bt.desk),n.solid(t+.95,p-.6,t+1.55,p+.6,!0),n.shape("cyl",t+.13,2.65,p,.2,.05,.2,14211280,[0,0,Math.PI/2]);let _=[],y=[3,4.75,6.5,8.25],m=[t+2.7,t+4,t+5.3,t+6.6];y.forEach((S,E)=>m.forEach((b,R)=>{let C=E*4+R+1;s.skip&&s.skip.includes(C)||y_(n,b,S,-1,!0),n.solid(b-.25,S-.34,b+.72,S+.34,!0),_.push({n:C,x:b,z:S,p:Yn(b,.72,S),chair:Yn(b+.5,.42,S)})})),n.box(e-.12,1.6,p,.04,1,3,9071162);for(let S=0;S<5;S++)n.box(e-.14,1.45+S%2*.3,p-1.2+S*.6,.02,.28,.36,14736592);for(let S of[2.2,4,5.6,7.4,8.9])n.node(t+2,S);for(let S of[2.15,3.875,5.625,7.375,9])for(let E of[t+3.35,t+4.65,t+5.95,t+7.35])n.node(E,S);return c&&(n.node((a[0]+a[1])/2,.6),n.node((a[0]+a[1])/2,2.2)),u&&(n.node((l[0]+l[1])/2,.6),n.node((l[0]+l[1])/2,2.2)),{x0:t,x1:e,z0:1.5,z1:o,seats:_,df:a,db:l}}function Gd(n,t,e,i=[[t,e]]){n.floorRect(t,-1.5,e,1.5,"lino"),n.ceilRect(t,-1.5,e,1.5);let s=t;for(let[r,o]of i)r>s&&n.wallX(-1.5,s,r),n.windowsX(-1.5,r,o,1),s=o;s<e&&n.wallX(-1.5,s,e);for(let r=t+1.5;r<e-.5;r+=2.5)n.node(r,0)}function dh(n,t,e){n.box(t,.92,-1.15,.86,1.84,.5,bt.locker,0,.05);for(let s=0;s<6;s++)n.box(t,1.25+s*.07,-.895,.6,.02,.02,2765888);return n.box(t+.3,.95,-.885,.03,.14,.03,11580600),n.solid(t-.43,-1.5,t+.43,-.9,!0),n.use("hide",t,1,-.88,.45,{i:e,hx:t,hz:-1.15})}function gh(n,t,e,i,s,r,o,a=1,l=bt.stair){for(let c=0;c<s;c++){let u=(c+1)*r,d=i+a*(c+.5)*o;n.box((t+e)/2,u/2,d,e-t,u,o,l),n.box((t+e)/2,u+.005,d-a*(o/2-.03),e-t,.02,.05,11575392)}}function M_(n,t){Gd(n,-24,14,[[-24,14]]),n.floorRect(14,-1.5,24,1.5,"lino"),n.ceilRect(14,-1.5,24,1.5,nn,!1),n.wallZ(-24,-1.5,9.5),n.wallZ(24,-11,9.5,{lo:bt.wallLo}),n.wallX(1.5,-24,-18,{gaps:[[-21.8,-20.2]]}),n.floorRect(-24,1.5,-18,9.5,"lino"),n.ceilRect(-24,1.5,-18,9.5,nn,!1),n.wallX(9.5,-24,-18),n.wallZ(-18,1.5,9.5),gh(n,-23.6,-19.6,5.2,7,.18,.3,1),n.solid(-23.8,5,-19.4,9.4,!0),n.box(-19.45,.9,6.6,.06,1.8,3,bt.metal),n.quad(Tn(128,64,"#d8d4c8",[{t:"\u897F\u968E\u6BB5",s:30,b:!0,c:"#333"}]),-20.9,2.5,1.62,.6,.3,0),n.use("westStairs",-21.6,.9,5.4,.8),n.arrive.westStairs={x:-21,z:3.6,yaw:0};for(let i of[3,4.5])n.node(-21,i);n.node(-21,.6),n.exitSign(-24+.12,2.6,0,Math.PI/2),n.wallX(1.5,-18,-10,{gaps:[[-12.2,-10.8]]}),n.doorX(-12.2,-10.8,1.5,!0,"\u653E\u9001\u5BA4"),n.floorRect(-18,1.5,-10,9.5,"lino"),n.ceilRect(-18,1.5,-10,9.5),n.wallZ(-10,1.5,9.5),n.windowsX(9.5,-18,-10,-1,{noLight:!0}),n.box(-16.6,.45,5.5,1.2,.9,3.4,4868684),n.box(-16.6,.92,5.5,1.25,.06,3.5,2763308);for(let i=0;i<14;i++)n.box(-16.3,.97,4.2+i*.2,.25,.03,.06,i%3?10132122:13647920);n.shape("cyl",-16.6,1.1,5.4,.02,.32,.02,bt.metal),n.shape("sphere",-16.5,1.3,5.4,.06,.08,.06,2763306),n.glow(-16.2,.97,6.9,.05,.02,.05,16724e3),n.solid(-17.3,3.7,-15.9,7.3,!0);for(let i of[3,8])n.box(-17.9,2.7,i,.15,.4,.6,2761760);n.data.console=n.use("console",-16.1,1,5.5,.6),n.light(-16.2,1.3,6.9,16728112,.8,3);for(let[i,s]of[[-14,3],[-14,6],[-12,8],[-11.5,3],[-11.5,.6]])n.node(i,s);let e=[Bl(n,-10,-2,"1\u5E741\u7D44",{date:"",duty:""}),Bl(n,-2,6,"1\u5E742\u7D44"),Bl(n,6,14,"1\u5E743\u7D44")];n.data.rooms=e,n.wallX(1.5,14,20,{gaps:[[16.2,17.8]]}),n.wallX(1.5,20,24),n.floorRect(14,1.5,20,9.5,"lino"),n.ceilRect(14,1.5,20,9.5,nn,!1),n.wallX(9.5,14,20),n.wallZ(20,1.5,9.5),gh(n,14.4,18.4,5.2,7,.18,.3,1),n.solid(14.2,5,18.6,9.4,!0),n.quad(Tn(128,64,"#d8d4c8",[{t:"\u6771\u968E\u6BB5",s:30,b:!0,c:"#333"}]),17,2.5,1.62,.6,.3,0),n.use("eastUp",16.4,.9,5.4,.8),n.arrive.eastStairs={x:17,z:3.6,yaw:0},n.node(17,3.4),n.node(17,.6),n.floorRect(14,-11,24,-1.5,"lino"),n.ceilRect(14,-11,24,-1.5,nn,!1),n.wallX(-1.5,14,14.01),n.wallZ(14,-11,-1.5),n.wallX(-11,14,16,{}),n.wallX(-11,22,24,{});for(let i=16;i<=22.01;i+=1.5)n.box(i,1.25,-11,.08,2.5,.12,bt.frame);n.box(19,2.55,-11,6,.1,.14,bt.frame),n.box(19,2.9,-11,6,.6,.2,bt.wallUp),n.planes.push({kind:"glass",x:19,y:1.25,z:-11,w:6,h:2.5,ry:0}),n.solid(16,-11.1,22,-10.9),n.data.yardDoor=n.use("yardDoor",19,1.2,-10.85,.9),n.box(19,-.05,-10.5,6,.1,1,3815992);for(let i of[16.6,19,21.4]){n.box(i,.95,-6,.62,1.9,4.2,7240836,0,.04);for(let s=0;s<5;s++)for(let r of[-1,1])for(let o=0;o<6;o++)n.box(i+r*.315,.3+s*.36,-7.9+o*.76,.01,.3,.66,4871774);n.solid(i-.31,-8.1,i+.31,-3.9,!0)}n.box(14.13,1.65,-5,.05,1.3,2.2,9071162),n.quad(v_(),14.17,1.6,-5.1,.78,.98,Math.PI/2);for(let i=0;i<3;i++)n.box(14.15,1.4+i%2*.35,-4.3+i*.25,.01,.3,.22,14736592);n.data.board=n.use("board",14.2,1.6,-5.1,.5),n.data.hallClock=xh(n,23.88,2.6,0,-Math.PI/2,.3),n.exitSign(19,2.95,-10.88,0);for(let i=15;i<24;i+=2)for(let s of[-2.8,-9.6])n.node(i,s);for(let i of[-5,-7])n.node(15.3,i),n.node(17.8,i),n.node(20.2,i),n.node(22.8,i);n.node(15.5,0),n.node(19,0),n.node(22.5,0),n.arrive.start={x:19,z:-9.4,yaw:Math.PI},n.arrive.fromYard={x:19,z:-9.6,yaw:Math.PI},n.arrive.console={x:-15.4,z:5.5,yaw:Math.PI/2},n.light(19,2.6,-9,9086207,2.2,9)}function xh(n,t,e,i,s,r=.28){let o=new re;o.position.set(t,e,i),o.rotation.y=s,n.extra.add(o);let a=new ie(new mi(r,24),new ze({color:n.tint?n.tint(15262936):15262936,roughness:.6}));o.add(a);let l=new ie(new Yr(r,.025,4,24),new ze({color:2763306}));o.add(l);for(let g=0;g<12;g++){let _=new ie(new kn(.015,g%3?.03:.06,.01),new Ie({color:2236962})),y=g/12*Math.PI*2;_.position.set(Math.sin(y)*r*.85,Math.cos(y)*r*.85,.01),_.rotation.z=-y,o.add(_)}let c=(g,_)=>{let y=new re,m=new ie(new kn(_,g,.01),new Ie({color:1118481}));return m.position.y=g/2-.02,y.add(m),y.position.z=.02,o.add(y),y},u=c(r*.55,.03),d=c(r*.82,.02),p=(g,_)=>{d.rotation.z=-_/60*Math.PI*2,u.rotation.z=-(g%12+_/60)/12*Math.PI*2};return p(4,43),{g:o,set:p}}function S_(n){n.floorRect(0,-1,4,3,"lino"),gh(n,0,4,3,13,.18,.28,1);let o=13*.18,a=3+13*.28;n.box(2,o-.1,(a+9.5)/2,4,.2,9.5-a,bt.stair),n.floorRect(0,a,4,9.5,"lino",o),n.region(0,3,4,a,(u,d)=>Math.min(o,Math.floor((d-3)/.28+1)*.18)),n.region(0,a,4,9.5,()=>o),n.wallZ(0,-1,9.5,{h:nn+o}),n.wallZ(4,-1,9.5,{h:nn+o}),n.wallX(-1,0,4,{gaps:[[1.2,2.8]]}),n.box(2,o+.45,9.5,4,.9,.2,bt.wallLo),n.box(2,o+2.9,9.5,4,.8,.2,bt.wallUp),n.solid(0,9.4,4,9.6),n.box(2,o+1.75,9.5,.08,1.7,.12,bt.frame),n.box(2,o+1.75,9.5,2.8,.06,.1,bt.frame),n.planes.push({kind:"glass",x:2,y:o+1.75,z:9.5,w:3.6,h:1.7,ry:0}),n.planes.push({kind:"pool",x:2.4,y:o+.012,z:8.3,w:3,h:1.6,ry:Math.PI,rx:-Math.PI/2}),n.box(2,nn+o+.06,4.5,4,.12,11,bt.ceil),n.light(2,o+2.2,8.4,bt.moon,2.2,8),n.light(2,2.4,1,5308304,.22,4);let l=Tn(128,128,"#d8d4c8",[{t:"2F",s:64,b:!0,c:"#333",y:.55}]);n.quad(l,4-.11,o+1.7,a+.8,.5,.5,-Math.PI/2);let c=Tn(256,64,null,[{t:"\u5341\u4E09",s:40,f:wn.chalk,c:"rgba(60,50,40,0.7)"}]);n.quad(c,0+.11,1.6,4.6,.6,.16,Math.PI/2,{transparent:!0}),n.data.top=o,n.data.zt=a,n.data.run=.28,n.use("closeEyes",2,.6,2.95,.9),n.arrive.bottom={x:2,z:.4,yaw:Math.PI};for(let u of[0,1.5,2.6])n.node(2,u);for(let u of[4.2,5.6])n.node(1.2,u),n.node(2.8,u);for(let u of[7.4,8.6])n.node(2,u);n.exitSign(2,2.5,-.89,0)}function b_(n,t){Gd(n,-24,24,[[-24,-1],[1,6],[8,13],[15,24]]),n.wallZ(-24,-1.5,9.5),n.wallZ(24,-1.5,9.5),n.wallX(1.5,-24,-18,{gaps:[[-21.8,-20.2]]}),n.floorRect(-24,1.5,-18,9.5,"lino"),n.ceilRect(-24,1.5,-18,9.5,nn,!1),n.wallX(9.5,-24,-18),n.wallZ(-18,1.5,11);for(let y=0;y<7;y++)n.box(-21.6,-.1-y*.18,6.2-y*.3,4,.2,.3,bt.stair);n.solid(-23.8,4.4,-19.4,9.4,!0),n.use("westDown",-21.6,.4,4.6,.9),n.arrive.westStairs={x:-21,z:3.4,yaw:Math.PI},n.node(-21,3.2),n.node(-21,.6);let e=-18,i=-6,s=11;n.floorRect(e,1.5,i,s,"wood"),n.ceilRect(e,1.5,i,s),n.wallX(1.5,e,i,{gaps:[[-17.4,-16.2],[-8,-6.8]]}),n.doorX(-17.4,-16.2,1.5,!0,"\u97F3\u697D\u5BA4"),n.doorX(-8,-6.8,1.5,!0,null),n.wallZ(i,1.5,s),n.wallX(s,e,i,{lo:6965812}),n.wallX(9.5,-24,-18);let r=-12,o=6.95;n.box(r,.86,o,1.56,.28,2,789518,0,.03),n.box(r+.45,.86,o+1.2,.66,.28,.5,789518),n.box(r-.3,1.4,o+.3,1,.03,1.8,1315862,[0,0,-.55]),n.box(r-.72,1.12,o+.3,.02,.55,.02,9079434,[0,0,.2]);for(let[y,m]of[[-.68,-.8],[.68,-.8],[.1,.9]])n.box(r+y,.38,o+m,.12,.76,.12,789518);n.box(r,.74,5.86,1.6,.08,.28,789518),n.box(r,.95,5.94,1.5,.22,.04,789518),n.box(r,.35,5,.9,.08,.36,1709072);for(let y of[-.4,.4])n.box(r+y,.17,5,.05,.34,.3,1709072);n.solid(r-.8,5.72,r+.8,o+1.5,!0);let a=[],l=21,c=r-.75,u=1.5/l,d=[0,2,4,5,7,9,11];for(let y=0;y<l;y++){let m=c+(y+.5)*u,x=new ie(new kn(u*.92,.025,.17),new ze({color:15262938,roughness:.5,emissive:0}));x.position.set(m,.79,5.8),n.extra.add(x);let S=Math.floor(y/7),E=d[y%7]+S*12;a.push({i:y,x:m,p:Yn(m,.8,5.78),mesh:x,midi:48+E}),[0,1,3,4,5].includes(y%7)&&y<l-1&&n.box(m+u/2,.815,5.84,u*.55,.04,.1,657930)}n.data.keys=a,n.data.piano=Yn(r,.9,o);let p=[];[-16.4,-14.2,-12,-9.8,-7.6].forEach((y,m)=>{n.box(y,2.2,s-.12,.84,1.06,.05,5914658),n.quad(__(m),y,2.2,s-.15,.76,.98,Math.PI);let x=new Ie({color:16719904,toneMapped:!1,transparent:!0,opacity:0}),S=new re;for(let E of[-1,1]){let b=new ie(new mn(.05,.025),x);b.position.set(y+E*.07*-1,2.27,s-.16),b.rotation.y=Math.PI,S.add(b)}n.extra.add(S),p.push({x:y,mat:x,p:Yn(y,2.27,s-.2)})}),n.data.portraits=p;for(let y=0;y<2;y++)for(let m=0;m<6;m++){let x=-16.8+m*1.6+(m>2?.6:0),S=2.9+y*0;if(!y){n.box(x,.42,S,.4,.04,.4,bt.chair),n.box(x,.68,S-.2,.38,.34,.03,bt.chair);for(let E of[-.16,.16])for(let b of[-.16,.16])n.box(x+E,.21,S+b,.025,.42,.025,bt.metal);n.solid(x-.22,S-.24,x+.22,S+.22,!0)}}n.box(-17.75,1.6,6,.06,1.2,3.6,bt.board),n.quad(ph(400,140,[{t:"\u266A \u5408\u5531\u30B3\u30F3\u30AF\u30FC\u30EB \u307E\u3067\u3042\u30687\u65E5",s:26,y:.4}]),-17.71,1.6,6,3.4,1.1,Math.PI/2);for(let y of[2.3,4.3])for(let m of[-17,-15,-13,-11,-9,-7.2])n.node(m,y);for(let y of[6.5,8.4,10])n.node(-15,y),n.node(-9,y);n.node(-12,9.6),n.node(-12,4.6);for(let y of[-16.8,-7.4])n.node(y,.6);n.arrive.piano={x:-11.9,z:5.05,yaw:Math.PI};let g=-6,_=4;n.floorRect(g,1.5,_,9.5,"lino"),n.ceilRect(g,1.5,_,9.5),n.wallX(1.5,g,_,{gaps:[[-5.4,-4.2],[2.6,3.8]]}),n.doorX(-5.4,-4.2,1.5,!0,"\u7406\u79D1\u5BA4"),n.doorX(2.6,3.8,1.5,!0,null),n.wallZ(_,1.5,9.5),n.windowsX(9.5,g,_,-1);for(let[y,m]of[[-3,4.3],[1,4.3],[-3,7.2],[1,7.2]])n.box(y,.45,m,2.2,.9,1.1,5918792),n.box(y,.92,m,2.3,.05,1.2,1579034),n.box(y,.98,m,.4,.04,.3,9080466),n.box(y+.6,1.15,m,.03,.4,.03,10133154),n.solid(y-1.15,m-.6,y+1.15,m+.6,!0);n.box(-5.2,.05,8.8,.9,.1,.7,3811866),n.box(-5.2,2.05,8.8,.9,.06,.7,3811866);for(let[y,m]of[[-.44,-.34],[.44,-.34],[-.44,.34],[.44,.34]])n.box(-5.2+y,1.05,8.8+m,.04,2,.04,3811866);n.data.caseGlass=n.quad(new ys(document.createElement("canvas")),-5.2,1.05,8.44,.86,1.9,Math.PI),n.data.caseGlass.material=t.glass,n.solid(-5.7,8.4,-4.7,9.2,!0),n.data.modelHome=Yn(-5.2,.1,8.8),n.quad(Tn(256,128,"#e8e4d8",[{t:"\u4EBA\u4F53\u6A21\u578B\u306B\u306F",s:26,f:wn.chalk,c:"#222",y:.35},{t:"\u3055\u308F\u3089\u306A\u3044\u3053\u3068",s:26,f:wn.chalk,c:"#a02020",y:.7}]),-3.8,1.5,9.38,.7,.35,Math.PI);for(let y of[-5,-1,3])for(let m of[2.6,5.75,8.6])n.node(y,m);n.node(-4.8,.6),n.node(3.2,.6);for(let[y,m,x]of[[4,12,"3\u5E741\u7D44"],[12,18,"3\u5E742\u7D44"]])n.wallX(1.5,y,m),n.doorX(y+.6,y+1.8,1.5,!1,x),n.doorX(m-1.8,m-.6,1.5,!1,null);n.wallX(1.5,18,24,{gaps:[[20.2,21.8]]}),n.floorRect(18,1.5,24,9.5,"lino"),n.ceilRect(18,1.5,24,9.5,nn,!1),n.wallX(9.5,18,24),n.wallZ(18,1.5,9.5);for(let y=0;y<7;y++)n.box(21,-.1-y*.18,5.4+y*.3,4,.2,.3,bt.stair);n.solid(18.6,5.1,23.4,9.4,!0),n.quad(Tn(128,64,"#d8d4c8",[{t:"\u6771\u968E\u6BB5",s:30,b:!0,c:"#333"}]),21,2.5,1.38,.6,.3,Math.PI),n.data.eastDown=n.use("eastDown",21,.4,4.9,1),n.node(21,3.2),n.node(21,.6),n.node(21,4.4),n.data.cupboards=[dh(n,0,0),dh(n,7,1),dh(n,14,2)],n.exitSign(23.88,2.6,0,-Math.PI/2),n.exitSign(-23.88,2.6,0,Math.PI/2),n.data.patrol=[-21,22.4]}function Vd(n,t){let e=g=>t?48-g:g,i=(g,_)=>[Math.min(e(g),e(_)),Math.max(e(g),e(_))],s=(g,_,y,m={})=>{let[x,S]=i(_,y);n.wallX(g,x,S,{...m,gaps:(m.gaps||[]).map(([E,b])=>i(E,b))})},r=(g,_,y,m)=>n.wallZ(e(g),_,y,m),o=(g,_,y,m,x,S,E,b=0)=>n.box(e(g),_,y,m,x,S,E,t&&typeof b=="number"?-b:b),a=(g,_,y,m,x)=>{let[S,E]=i(g,y);n.floorRect(S,_,E,m,x)},l=(g,_,y,m,x,S)=>{let[E,b]=i(g,y);n.ceilRect(E,_,b,m,x,S)};a(-16,-1.5,14,1.5,"lino"),l(-16,-1.5,14,1.5);for(let[g,_]of[[-16,-9],[-7,1],[3,12]]){let[y,m]=i(g,_);n.windowsX(-1.5,y,m,1)}for(let[g,_]of[[-9,-7],[1,3],[12,14]])s(-1.5,g,_);r(-16,-1.5,1.5);for(let[g,_,y]of[[-16,-8,"2\u5E743\u7D44"],[-8,0,"2\u5E742\u7D44"],[0,8,"2\u5E741\u7D44"]]){s(1.5,g,_);let[m,x]=i(g+.6,g+1.8);n.doorX(m,x,1.5,!1,y);let[S,E]=i(_-1.8,_-.6);n.doorX(S,E,1.5,!1,null)}s(1.5,8,14);for(let g=-14.5;g<14;g+=2.5)n.node(e(g),0);a(14,-1.5,24,9.5,"lino"),l(14,-1.5,24,9.5,nn,!1),s(9.5,14,24);{let[g,_]=i(14,18);n.windowsX(-1.5,g,_,1,{noLight:!0})}s(-1.5,18,24),r(14,1.5,9.5,{lo:bt.wallLo});for(let g=0;g<6;g++)o(16.2,.09+g*.18,8.9-g*.3+.3*0,3.6,.18+g*.36,.3,bt.stair);for(let g=0;g<6;g++)o(16.2,-.1-g*.18,5.4+g*.3,3.6,.2,.3,bt.stair);{let[g,_]=i(14.2,18.2);n.solid(g,4.8,_,9.4,!0)}o(18.3,.9,7,.06,1.8,4.4,bt.metal);let c=2.3,u=7.7,d=.15,p=2.7;r(24,-1.5,c,{lo:bt.wallLo}),r(24,u,9.5,{lo:bt.wallLo}),o(24,(p+nn)/2,5,.2,nn-p,u-c,bt.wallUp),o(24,d/2,5,.2,d,u-c,bt.wallLo),o(t?24.04:23.96,(d+p)/2,c,.1,p-d+.1,.1,6965800),o(t?24.04:23.96,(d+p)/2,u,.1,p-d+.1,.1,6965800),o(t?24.04:23.96,p,5,.1,.1,u-c,6965800),o(t?24.04:23.96,d,5,.1,.1,u-c,6965800),t||n.quad(Tn(256,48,"#6a4a28",[{t:"\u7B2C\u4E09\u5341\u56DE\u5352\u696D\u751F \u5BC4\u8D08",s:20,f:wn.chalk,c:"#e8d8b0"}]),23.88,p+.2,5,1.2,.22,-Math.PI/2),n.solid(23.9,c,24.1,u),n.data.mirror={x:24,z0:c,z1:u,y0:d,y1:p},n.data.clock=xh(n,t?24.12:23.88,2.95,5,t?Math.PI/2:-Math.PI/2,.22),n.light(e(19),2.5,.6,bt.moon,1.4,8),n.light(e(19),2.8,5,13156528,t?0:.6,6);for(let g of[0,2.5,4.6,6.8])for(let _ of[15,18.8,22.6])g>4.5&&_<18.5||n.node(e(_),g);n.exitSign(e(14.2),2.6,0,t?-Math.PI/2:Math.PI/2)}function w_(n){Vd(n,!1),n.use("mirror",23.85,1.4,5,1.2),n.use("f2Down",16.4,.3,5.2,.9),n.arrive.fromAbove={x:17,z:3.4,yaw:-Math.PI/2},n.arrive.back={x:22.6,z:5,yaw:-Math.PI/2},n.data.route=[[21,3.6],[19,.2],[12.2,.2],[12.2,.2],[4,.2],[2.2,-.2],[2.2,-.2],[-5,.2],[-8.8,.6],[-8.8,.6],[-14,0]]}function T_(n){Vd(n,!0);let t=[];for(let[r,o,a]of[[48-12.2,1.38,Math.PI],[48-2.2,-1.38,0],[48- -8.8,1.38,Math.PI]]){n.box(r,1.3,o,.18,.26,.04,14210248);let l=new ie(new kn(.08,.08,.02),new Ie({color:4198416,toneMapped:!1}));l.position.set(r,1.33,o+(a===0?.03:-.03)),n.extra.add(l),t.push({p:Yn(r,1.3,o+(a===0?.04:-.04)),lamp:l,on:!1,fx:r,fz:o+(a===0?.9:-.9)}),n.use("switch",r,1.3,o+(a===0?.04:-.04),.35,{i:t.length-1})}n.data.switches=t;let e=48+15.85;n.box(e,1.5,0,.06,1.4,1,6965800);let i=new Ie({color:2240576,toneMapped:!1}),s=new ie(new mn(.85,1.25),i);s.position.set(e-.04,1.5,0),s.rotation.y=-Math.PI/2,n.extra.add(s),n.data.exitGlass=i,n.use("mirrorExit",e-.1,1.5,0,.6),n.arrive.inside={x:25.4,z:5,yaw:-Math.PI/2},n.light(62,2.2,0,6324416,.6,6)}function E_(n,t){n.planes.push({kind:"floor",geo:(()=>{let s=new mn(70,50).rotateX(-Math.PI/2),r=s.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,r.getX(o)*4,r.getY(o)*3);return s.translate(0,.002,-5),s})(),tex:"dirt"}),n.box(0,-.1,-5,70,.2,50,bt.ground),n.box(-5,6.5,18.5,50,13,7,9078392);for(let s=0;s<4;s++)for(let r=-28;r<=18;r+=2.6)s===0&&r>15&&r<22||(n.box(r,1.75+s*3.2,14.98,1.9,1.5,.04,1053726),n.box(r,1.75+s*3.2,14.96,.06,1.5,.04,bt.frame));for(let s=1;s<4;s++)n.box(-5,s*3.2+.1,14.9,50,.15,.25,6973018);n.box(0,15.5,17,5,5,5,9078392),n.shape("cone4",0,19.2,17,4.2,2.6,4.2,4864560,Math.PI/4),n.data.towerClock=xh(n,0,15.8,14.48,Math.PI,1.4),n.light(0,14.4,13.4,13160703,1,6),n.box(19,1.4,15,6,2.8,.1,1712168);for(let s=16;s<=22;s+=1.5)n.box(s,1.3,14.94,.08,2.6,.1,bt.frame);n.box(19,3.2,14.2,7,.2,2,6973018),n.glow(19,2.95,14.95,.6,.2,.04,3199088),n.use("hallDoor",19,1.2,14.9,1),n.arrive.fromHall={x:19,z:13.2,yaw:0},n.box(36,6,-6,12,12,24,5913638,0,.04);for(let s=0;s<3;s++)for(let r=-16;r<=4;r+=2.2)n.box(29.98,1.9+s*3.4,r,.04,1.4,1.6,790034),n.box(29.96,1.9+s*3.4,r,.04,1.4,.05,3811866);n.shape("cone4",36,13.4,-6,9.5,3,17.5,2763312,Math.PI/4),n.box(29.9,1.3,-5,.1,2.6,2,3810836),n.data.oldDoorMesh=n.quad(Tn(128,48,"#d8c8a0",[{t:"\u65E7\u6821\u820E",s:28,f:wn.brush,c:"#2a1a10"}]),29.84,2.85,-5,.8,.3,-Math.PI/2),n.use("oldDoor",29.8,1.2,-5,1),n.box(29.2,.1,-5,1.4,.2,2.4,6974054),n.solid(-33,14.4,30,16),n.solid(29.6,-20,42,8),n.solid(-33,-28,-32,16),n.solid(-33,-29,42,-28),n.solid(29,8,42,16);for(let s=-32;s<=29;s+=2)n.box(s,1,-28,.06,2,.06,3817028);n.box(-1.5,1.9,-28,61,.05,.05,3817028),n.box(-1.5,.9,-28,61,.05,.05,3817028);for(let s=-27;s<=14;s+=2)n.box(-32,1,s,.06,2,.06,3817028);n.box(-32,1.9,-6.5,.05,.05,43,3817028);let e=ki(5);for(let s=0;s<9;s++){let o=-24+s*4.6+e();n.box(-29.5,1.4,o,.3,2.8,.3,2760728),n.shape("ico1",-29.5,4,o,2.2,1.8,2.2,s%3?1845790:2760744,0,.15),n.solid(-29.5-.4,o-.4,-29.5+.4,o+.4,!0)}for(let s=0;s<3;s++){let r=-20+s*1.6;n.box(r,.6+s*.25,-22,1.5,.05,.05,10133156),n.box(r-.75,.6,-22,.06,1.2+s*.5,.06,8027780)}n.box(-16.6+.7,.6,-22,.06,1.7,.06,8027780),n.solid(-21,-22.2,-16,-21.8,!0),n.box(10,.05,-23,4,.1,3,11049080),n.box(10,.15,-21.4,4.2,.3,.2,6974052);for(let s of[-24.5])n.box(-6,1.2,s,.1,2.4,.1,14211280),n.box(-1,1.2,s,.1,2.4,.1,14211280),n.box(-3.5,2.4,s,5.1,.1,.1,14211280);n.box(-8,.25,7.5,6,.5,2.6,6969928);for(let s=0;s<12;s++)n.shape("ico",-10.6+s*.47,.62,7.2+s%2*.6,.18,.2,.18,[10104904,14204992,14737632][s%3]);n.box(-8,.5,5.5,1.1,1,1,bt.stone,0,.05),n.box(-8,1.04,5.5,1.2,.08,1.1,6974050),n.solid(-11,6.2,-5,8.8,!0),n.solid(-8.6,4.95,-7.4,6.05,!0);let i=Tn(256,160,"#3a3a34",[{t:"\u52E4 \u5B66",s:34,f:wn.brush,c:"#c8c0a0",y:.22},{t:"\u2592\u2592\u2592\u2592\u2592\u2592\u2592\u2592",s:16,c:"rgba(200,190,160,0.5)",y:.5},{t:"\u2592\u2592\u2592\u2592\u2592\u2592\u2592",s:16,c:"rgba(200,190,160,0.5)",y:.65},{t:"\u2592\u2592\u2592\u2592\u2592\u2592\u2592\u2592\u2592",s:16,c:"rgba(200,190,160,0.5)",y:.8}]);n.quad(i,-8,.55,4.99,.7,.44,Math.PI),n.data.plaque=n.use("plaque",-8,.55,4.95,.45),n.data.plinthTop=Yn(-8,1.08,5.5),n.data.statueStart=Yn(6,0,-15),n.arrive.plinth={x:-8,z:3.8,yaw:Math.PI},n.light(0,8,-10,bt.moon,3.5,60),n.light(-8,3,2,bt.moon,1.5,12),n.exitSign(19,3.3,15.1-.2,Math.PI);for(let s=-26;s<=26;s+=4)for(let r=-24;r<=12;r+=4)n.node(s,r)}function A_(n){n.floorRect(-62,-1.5,3,1.5,"wood"),n.box(-59/2,nn+.06,0,65,.12,3,5917240);for(let a=-60;a<2;a+=3.5)n.box(a,nn-.08,0,.18,.16,3,bt.woodDk);let e={lo:4862496,col:bt.plaster};for(let a=-62;a<3;a+=6){n.box(a+3,.45,-1.5,6,.9,.22,4862496),n.box(a+3,2.9,-1.5,6,.6,.22,bt.plaster);for(let l=0;l<=3;l++)n.box(a+l*2,1.75,-1.5,.08,1.7,.14,bt.woodDk);n.box(a+3,1.75,-1.5,6,.05,.1,bt.woodDk),n.planes.push({kind:"glass",x:a+3,y:1.75,z:-1.5,w:6,h:1.7,ry:0}),n.planes.push({kind:"pool",x:a+3.5,y:.012,z:-.3,w:5.4,h:1.6,ry:0,rx:-Math.PI/2})}n.solid(-62,-1.6,3,-1.4),n.wallX(1.5,-62,3,{...e});let i=["3\u5E741\u7D44","3\u5E742\u7D44","3\u5E743\u7D44","3\u5E744\u7D44","3\u5E745\u7D44","3\u5E746\u7D44","3\u5E747\u7D44","3\u5E748\u7D44"];for(let a=0;a<8;a++){let l=-4-a*7;n.doorX(l-.6,l+.6,1.5,!1,i[a])}n.wallZ(3,-1.5,1.5,e);for(let a=0;a>-62;a-=9)n.light(a-2,2.1,-.4,bt.moon,1.3,7);let s=[];[-9,-16,-23,-31,-38,-45,-52].forEach((a,l)=>{let c=new re,u=new Ve;u.box(0,1.55,0,.24,3.1,1.62,5913636,0,.06),u.box(0,1.55,0,.28,.1,1.66,bt.woodDk),u.box(0,2.9,0,.28,.1,1.66,bt.woodDk);for(let p=0;p<3;p++)u.shape("cyl",.15,.6+p*.9,.6,.09,.04,.09,9075264,[0,0,Math.PI/2]);c.add(u.mesh(Cn())),c.position.set(a,0,.75),n.extra.add(c);let d=n.solid(a-.12,-.06,a+.12,1.5);s.push({x:a,i:l,mesh:c,box:d,side:1,k:1})}),n.data.parts=s;let r=new re,o=new Ve;o.box(0,1.6,0,.3,3.2,3,bt.plaster),o.box(0,.45,0,.32,.9,3,4862496),r.add(o.mesh(Cn())),r.position.set(-26.5,0,0),n.extra.add(r),n.data.endWall={mesh:r,box:n.solid(-26.65,-1.5,-26.35,1.5),x:-26.5,to:-62+.3},n.box(-62+.12,1.1,0,.1,2.2,1.4,3810324),n.box(-62+.2,2.35,0,.06,.26,.9,14207136),n.quad(Tn(160,48,"#d8c8a0",[{t:"\u4E09\u5E74\u3007\u7D44",s:28,f:wn.brush,c:"#2a1a10"}]),-62+.24,2.35,0,.86,.24,Math.PI/2),n.wallZ(-62,-1.5,1.5,e),n.data.endDoor=n.use("endDoor",-62+.3,1.2,0,.8),n.arrive.start={x:1.4,z:0,yaw:Math.PI/2};for(let a=1;a>-62;a-=1.5)for(let l of[-.8,.8])n.node(a,l)}function R_(n){let t=Bl(n,0,8,null,{open:!1,board:[{t:"\u591C\u56DE\u308A\u5F53\u756A",s:44,y:.16,x:.5},{t:"\u662D\u548C\u4E94\u5341\u4E8C\u5E74 \u4E03\u6708\u4E03\u65E5\u3000\u30CA\u30AE\u30FB\uFF3F\uFF3F",s:22,y:.42,x:.36},{t:"\u5E73\u6210\u5341\u4E00\u5E74 \u5341\u6708\u5341\u4E09\u65E5\u3000\u30CA\u30AE\u30FB\uFF3F\uFF3F",s:22,y:.62,x:.36},{t:"\u4EE4\u548C\u25A0\u5E74 \u25A0\u6708\u25A0\u65E5\u3000\u30CA\u30AE\u30FB\uFF3F\uFF3F",s:22,y:.82,x:.36}]});n.wallX(-1.5,-.2,8.2,{lo:4862496}),n.floorRect(0,-1.5,8,1.5,"wood"),n.ceilRect(0,-1.5,8,1.5,nn,!1),n.wallZ(0,-1.5,1.5),n.wallZ(8,-1.5,1.5),n.box(1.25,1.115,5.5,.26,.02,.36,15261896),n.box(1.25,1.12,5.5,.27,.005,.01,6965800),n.data.note=n.use("notebook",1.25,1.12,5.5,.35),n.arrive.in={x:6.8,z:2.4,yaw:Math.PI/2+.25},n.light(4,2.4,8.2,bt.moon,2.4,10)}function C_(n){let t=new Ve,e=new Ve,i=new re;t.box(0,-.4,0,44,.8,30,2763300),t.box(0,.02,-6,40,.04,14,6971984);let s=30,r=8,o=3.4;for(let u=0;u<4;u++){let d=u*o;t.box(0,d+.1,6,s,.2,r,3815992),t.box(0,d+o/2,6+r/2,s,o,.3,10130564);for(let p=0;p<5;p++){let g=-s/2+p*6;t.box(g,d+o/2,6,.2,o,r,10130564),t.box(g+3,d+.22,6,5.6,.04,r-.4,p%2?6965808:5917242);for(let _=0;_<3;_++)for(let y=0;y<3;y++)t.box(g+1.6+_*1.4,d+.75,4.6+y*1.3,.5,.06,.4,10517064),t.box(g+1.6+_*1.4,d+.45,4.6+y*1.3,.08,.5,.08,7106678);t.box(g+.2,d+1.8,6,.04,.9,3,1849900),e.box(g+3,d+1.9,6+r/2-.2,2.2,1,.02,9085144)}t.box(s/2,d+o/2,6,.2,o,r,10130564)}t.box(0,4*o+.15,6,s+.6,.3,r+.6,4867136),t.box(0,4*o+2.4,9,4,4.5,4,10130564),t.shape("cone4",0,4*o+6,9,3.4,2.4,3.4,3812904,Math.PI/4),t.box(22,4.5,4,8,9,14,5913638,0,.05),t.shape("cone4",22,10.2,4,7,2.4,10.4,2763312,Math.PI/4);for(let u=0;u<3;u++)for(let d=-1;d<=9;d+=2.4)e.box(17.98,1.6+u*3,d,.02,1.1,1.2,u===2&&d>7?16767120:1711140);t.box(-8,.5,-4,1,1,1,8289394),t.box(-8,1.6,-4,.4,1.2,.3,8289394),t.shape("sphere",-8,2.4,-4,.22,.24,.22,8289394);for(let u=0;u<7;u++)t.box(-20+u*.1,1.2,-12+u*3.6,.3,2.4,.3,2760728),t.shape("ico1",-20+u*.1,3.4,-12+u*3.6,1.8,1.6,1.8,1845790,0,.15);let a=t.mesh(n.flat);i.add(a),i.add(e.mesh(n.glow));let l=new re,c=new Ve;return c.shape("cone",0,.55,0,.32,1.1,.32,15909402),c.shape("sphere",0,1.18,0,.2,.22,.2,15909402),c.box(0,1.15,-.13,.2,.2,.05,328965),l.add(c.mesh(n.flat)),l.position.set(-5,o+.2,3.3),i.add(l),i.userData.nagi=l,i.userData.lightAt=Yn(-5,o+1.3,3.2),i}function P_(n){let t=new re,e=new ie(new mn(26,26),new Ie({map:fh().moon,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,blending:_i}));e.position.set(-40,70,-180),t.add(e),t.userData.moon=e;let i=new ie(new Rn(160,160,40,24,1,!0),new Ie({map:fh().trees,transparent:!0,side:gn,fog:!1,depthWrite:!1}));return i.material.map.wrapS=ts,i.material.map.repeat.set(4,1),i.material.map.needsUpdate=!0,i.position.y=8,t.add(i),t}function Vi(n,t,e,i,s,r){let o=i-t,a=s-e;for(let l of n){let c=l.x0-r,u=l.x1+r,d=l.z0-r,p=l.z1+r,g=0,_=1;if(Math.abs(o)<1e-9){if(t<c||t>u)continue}else{let y=(c-t)/o,m=(u-t)/o;if(y>m&&([y,m]=[m,y]),g=Math.max(g,y),_=Math.min(_,m),g>_)continue}if(Math.abs(a)<1e-9){if(e<d||e>p)continue}else{let y=(d-e)/a,m=(p-e)/a;if(y>m&&([y,m]=[m,y]),g=Math.max(g,y),_=Math.min(_,m),g>_)continue}return!0}return!1}function I_(n,t=[]){let e=n.walls.concat(n.low).filter(r=>!t.includes(r)),i=(r,o)=>e.some(a=>r>a.x0-.3&&r<a.x1+.3&&o>a.z0-.3&&o<a.z1+.3),s=n.nodes.filter(([r,o])=>!i(r,o)).map(([r,o])=>({x:r,z:o,links:[]}));for(let r=0;r<s.length;r++)for(let o=r+1;o<s.length;o++){let a=s[r],l=s[o],c=Math.hypot(a.x-l.x,a.z-l.z);c>9||c<.05||Vi(e,a.x,a.z,l.x,l.z,.32)||Math.abs(n.heightAt(a.x,a.z)-n.heightAt(l.x,l.z))>.6||(a.links.push({j:o,d:c}),l.links.push({j:r,d:c}))}n.nav=s}function Wd(n=!1){fh();let t={flat:Cn(),glow:Hd(16777215,{vertexColors:!0}),lino:new ze({map:bn.lino,roughness:.55,metalness:0}),wood:new ze({map:bn.wood,roughness:.8}),dirt:new ze({map:bn.dirt,roughness:1}),linoCold:new ze({map:bn.lino,roughness:.55,color:9083572}),woodCold:new ze({map:bn.wood,roughness:.8,color:8425640}),glass:new Ie({color:923174,transparent:!0,opacity:.32,depthWrite:!1}),pool:new Ie({map:bn.pool,color:5925520,transparent:!0,opacity:.55,depthWrite:!1,blending:_i,toneMapped:!1})},e={},i=(s,r,o)=>{let a=new mh(s,o);return a.M=t,r(a,t),a.finish(t),I_(a,a.navSkip||[]),e[s]=a,a};return i("hall",M_),i("stairs",S_),i("f3",b_),i("f2",w_),i("mirror",T_,{tint:x_}),i("yard",E_),i("old",s=>{A_(s),s.navSkip=s.data.parts.map(r=>r.box).concat([s.data.endWall.box])}),i("room",R_),{zones:e,M:t,sky:P_(t),diorama:C_(t),lowSpec:n}}var Rs=15909402,_h=13146640;function ri(n,t,e,i,s){let r=new re;r.position.set(t,e,i);let o=new Ve;return s(o),r.add(o.mesh(Cn({roughness:.7}))),n.add(r),r}function vh(){let n=new re;n.name="nagi";let t=new re;n.add(t);let e=ri(t,-.09,.56,0,m=>{m.box(0,-.16,0,.1,.3,.1,1710626),m.box(0,-.4,0,.13,.26,.14,3033652),m.box(0,-.53,-.03,.14,.06,.2,2242602)}),i=ri(t,.09,.56,0,m=>{m.box(0,-.16,0,.1,.3,.1,1710626),m.box(0,-.4,0,.13,.26,.14,3033652),m.box(0,-.53,-.03,.14,.06,.2,2242602)}),s=new re;t.add(s);let r=new Ve;r.shape("cone",0,.98,0,.36,1.02,.3,Rs,0,.04),r.box(0,1.26,0,.36,.3,.24,Rs),r.box(0,1.38,0,.42,.08,.26,_h),r.shape("cyl",0,.56,0,.3,.04,.26,14212308);for(let m=0;m<4;m++)r.box(0,.78+m*.16,-.155,.04,.04,.02,2763306);r.box(.1,.95,-.15,.12,.1,.02,_h),s.add(r.mesh(Cn({roughness:.55})));let o=new re;o.position.set(0,1.56,0),s.add(o);let a=new Ve;a.shape("sphere",0,0,.01,.17,.19,.17,Rs),a.box(0,.12,-.13,.26,.04,.1,_h),a.box(0,-.03,-.135,.19,.22,.04,197379),a.box(-.105,-.03,-.12,.03,.24,.06,Rs),a.box(.105,-.03,-.12,.03,.24,.06,Rs),a.box(0,-.16,-.08,.06,.04,.04,15261904),o.add(a.mesh(Cn({roughness:.55})));let l=ri(s,-.24,1.36,0,m=>{m.box(0,-.24,0,.11,.5,.12,Rs),m.box(0,-.52,0,.08,.08,.09,14735048)}),c=ri(s,.24,1.36,0,m=>{m.box(0,-.24,0,.11,.5,.12,Rs),m.box(0,-.52,0,.08,.08,.09,14735048)}),u=new re;u.position.set(0,-.54,0),c.add(u);let d=new Ve;d.shape("cyl",0,0,-.06,.035,.24,.035,2763824,[Math.PI/2,0,0]),d.shape("cyl",0,0,-.19,.05,.06,.05,3816512,[Math.PI/2,0,0]),u.add(d.mesh(Cn({roughness:.5})));let p=new Ie({color:16773320,toneMapped:!1}),g=new ie(new mi(.045,10),p);g.position.set(0,0,-.222),g.rotation.y=Math.PI,u.add(g);let _=new Ze;_.position.set(0,0,-.24),u.add(_);let y=new Ze;return y.position.set(0,0,-2),u.add(y),n.userData={body:t,torso:s,head:o,armL:l,armR:c,legL:e,legR:i,lensMat:p,tip:_,aimAt:y,torch:u,lens:g},n}function yh(n,t,e,i=0,s=0,r=0,o=0){let a=n.userData,l=Math.min(1,Math.max(0,e-1)),c=Math.min(1,e),u=t*(7+l*4),d=Math.sin(u)*(.5+l*.4)*c;a.legL.rotation.x=d*(1-o)-o*1.4,a.legR.rotation.x=-d*(1-o)-o*1.4,a.body.position.y=Math.abs(Math.cos(u))*.04*c-o*.42,a.torso.rotation.x=l*.25+c*.04,a.armL.rotation.x=d*.8+r*2.7,a.armL.rotation.z=.1+r*(.35+.3*Math.sin(t*9)),a.armR.rotation.x=.75+Math.max(-.4,Math.min(.5,s*.5))+Math.sin(u)*.06*c,a.armR.rotation.z=-.08,a.torch.rotation.x=s-a.armR.rotation.x-a.torso.rotation.x,a.head.rotation.set(Math.sin(t*.8)*.03+s*.25,i,Math.sin(t*.6)*.04)}function Xd(){let i=new re;i.name="model";let s=new re;i.add(s);let r=(_,y)=>ri(s,_,.82,0,m=>{m.box(0,-.2,0,.13,.42,.14,y,0,.1),m.box(0,-.58,0,.1,.4,.11,y,0,.1),m.box(0,-.79,-.05,.11,.05,.22,y)}),o=r(-.1,14465176),a=r(.1,11022380),l=new re;s.add(l);let c=new Ve;c.box(-.1,1.15,0,.2,.62,.22,14465176,0,.05),c.box(.1,1.15,0,.2,.62,.22,11022380,0,.12),c.box(0,.86,0,.36,.12,.22,14465176),c.shape("sphere",.08,1.27,-.1,.09,.13,.05,14187146),c.shape("sphere",.03,1.2,-.12,.05,.06,.04,6950936),c.shape("sphere",.08,1.04,-.1,.1,.06,.05,8010266),c.shape("sphere",.07,.94,-.1,.08,.06,.05,13672560);for(let _=0;_<4;_++)c.box(.1,1.38-_*.07,-.115,.17,.015,.01,15260872);l.add(c.mesh(Cn({roughness:.4})));let u=new re;u.position.set(0,1.58,0),l.add(u);let d=new Ve;d.box(-.055,0,0,.11,.24,.2,14465176,0,.05),d.box(.055,0,0,.11,.24,.2,9052196,0,.1),d.box(.055,.1,0,.12,.08,.21,15261904),d.box(-.05,-.02,-.1,.04,.02,.01,2759194),d.box(0,-.09,-.1,.07,.015,.01,4856346),d.shape("sphere",.05,0,-.1,.035,.035,.035,16052456),d.shape("sphere",.05,0,-.13,.012,.012,.01,1052688),d.box(0,-.16,0,.07,.08,.07,14465176),u.add(d.mesh(Cn({roughness:.4})));let p=ri(l,-.25,1.42,0,_=>{_.box(0,-.18,0,.09,.36,.1,14465176,0,.08),_.box(0,-.5,0,.08,.32,.09,14465176),_.box(0,-.7,0,.07,.1,.05,14465176)}),g=ri(l,.25,1.42,0,_=>{_.box(0,-.18,0,.09,.36,.1,11022380,0,.12),_.box(0,-.5,0,.08,.32,.09,11022380),_.box(0,-.7,0,.07,.1,.05,9052196)});return i.userData={body:s,torso:l,head:u,armL:p,armR:g,legL:o,legR:a},i}function qd(n,t,e,i=0){let s=n.userData,r=t*11,o=Math.min(1,e);s.legL.rotation.x=Math.sin(r)*.9*o,s.legR.rotation.x=-Math.sin(r)*.9*o,s.armL.rotation.x=-Math.sin(r)*1.2*o-.2,s.armR.rotation.x=Math.sin(r)*1.2*o-.2,s.armL.rotation.z=.3*o,s.armR.rotation.z=-.3*o,s.body.position.y=Math.abs(Math.sin(r))*.08*o,s.torso.rotation.x=.28*o,s.head.rotation.set(-.2*o+Math.sin(t*30)*.08*i,Math.sin(t*23)*.5*i,Math.sin(t*17)*.3*i+.15*o)}function Yd(){let i=new re;i.name="statue";let s=new Ve;s.box(0,.04,0,.5,.08,.36,6974050),s.box(-.08,.32,.04,.11,.5,.13,8815738,0,.08),s.box(.08,.32,-.05,.11,.5,.13,8815738,0,.08),s.shape("cone4",0,.82,0,.3,.6,.22,8815738,Math.PI/4,.06),s.box(0,1,0,.3,.36,.2,8815738,0,.06),s.box(0,1.02,.16,.3,.42,.18,6974050,0,.1);for(let a=0;a<5;a++)s.box(-.12+a*.06,1.25,.16,.04,.1,.16,6974050);s.box(-.14,1.05,-.12,.07,.24,.07,8815738,[.9,0,.3]),s.box(.14,1.05,-.12,.07,.24,.07,8815738,[.9,0,-.3]),s.box(0,1.16,-.24,.24,.02,.16,8815738,[-.5,0,0]),s.box(0,1.15,-.24,.02,.04,.16,6974050,[-.5,0,0]),s.shape("sphere",0,1.35,-.04,.11,.13,.11,8815738,0,.06),s.box(0,1.42,0,.22,.06,.2,6974050),s.shape("ico",.08,.95,.12,.08,.05,.05,4872762),s.shape("ico",-.1,.2,.08,.06,.05,.06,4872762),s.shape("ico",.02,1.43,.05,.06,.03,.06,4872762);let r=s.mesh(Cn({roughness:.95}));i.add(r);let o=new re;return i.add(o),i.userData={mesh:r},i}function Mh(n={}){var g;let t=(g=n.coat)!=null?g:1975350,e=3421758,i=new re;i.name="kid";let s=new re;i.add(s);let r=ri(s,-.09,.8,0,_=>{_.box(0,-.38,0,.12,.76,.13,e),_.box(0,-.78,-.04,.12,.06,.22,15263972)}),o=ri(s,.09,.8,0,_=>{_.box(0,-.38,0,.12,.76,.13,e),_.box(0,-.78,-.04,.12,.06,.22,15263972)}),a=new re;s.add(a);let l=new Ve;l.box(0,1.1,0,.38,.6,.22,t,0,.04),l.box(0,1.37,-.02,.16,.06,.2,15263972);for(let _=0;_<4;_++)l.box(0,.88+_*.13,-.115,.03,.03,.02,13152352);a.add(l.mesh(Cn()));let c=new re;c.position.set(0,1.58,0),a.add(c);let u=new Ve;u.box(0,0,0,.21,.24,.21,14731440),u.box(0,.11,.02,.23,.08,.24,1315342),u.box(0,.02,.09,.23,.2,.06,1315342),u.box(-.05,0,-.106,.03,.015,.01,1709072),u.box(.05,0,-.106,.03,.015,.01,1709072),c.add(u.mesh(Cn()));let d=ri(a,-.25,1.36,0,_=>{_.box(0,-.26,0,.1,.52,.11,t),_.box(0,-.55,0,.08,.08,.08,14731440)}),p=ri(a,.25,1.36,0,_=>{_.box(0,-.26,0,.1,.52,.11,t),_.box(0,-.55,0,.08,.08,.08,14731440)});return i.userData={body:s,torso:a,head:c,armL:d,armR:p,legL:r,legR:o},i}function Sh(n,t,e,i=0){let s=n.userData,r=t*8,o=Math.sin(r)*.55*e;s.legL.rotation.x=o,s.legR.rotation.x=-o,s.armL.rotation.x=-o*.8,s.armR.rotation.x=o*.8,s.body.position.y=Math.abs(Math.cos(r))*.03*e,s.head.rotation.x=-i*.6}function Jd(){let n=new Ve,t=14212328;n.box(0,.35,0,.08,.7,.09,t,0,.06),n.box(0,.76,0,.12,.14,.05,t);for(let s=0;s<4;s++)n.box(-.045+s*.03,.88,0,.02,.12+s%3*.02,.03,t,[0,0,(s-1.5)*.12]);n.box(.07,.8,0,.02,.09,.03,t,[0,0,-.7]);let e=n.mesh(Cn({roughness:.6})),i=new re;return i.add(e),i}var Sr=H,De=(n,t,e)=>new Sr(n,t,e),$d=1.48,bh=.28,wh=2.5,Kd=4.4,oi=.25,Mr=["look","walk","board","card","call","done"],Si=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ae=(n,t,e,i)=>Math.hypot(n-e,t-i);function Qd({scene:n,camera:t,sfx:e,ui:i,text:s,lowSpec:r=!1,seed:o=0}){let a=()=>s(),l=(M,...A)=>{e&&typeof e[M]=="function"&&e[M](...A)},c=o?ki(o):Math.random,u=Wd(r),d=u.zones,p=Object.keys(d);for(let M of p)n.add(d[M].group);n.add(u.sky,u.diorama,t),u.diorama.visible=!1;let g=new $r(8030384,790036,.32);n.add(g);let _=[];for(let M=0;M<(r?4:5);M++){let A=new ar(16777215,0,8,1.6);n.add(A),_.push(A)}let y=new or(16771268,0,26,.46,.55,1.7);y.shadow.mapSize.set(1024,1024),y.shadow.bias=-.002,y.shadow.normalBias=.03,y.shadow.camera.near=.15,y.shadow.camera.far=26,n.add(y,y.target);let m=new or(13688063,0,22,.46,.6,1.7);n.add(m,m.target);let x=new ar(16769200,0,2.5,2);n.add(x),n.fog=new kr(263692,.05),n.background=new zt(131848);let S=M=>M.traverse(A=>{A.isMesh&&(A.castShadow=!0,A.receiveShadow=!0)}),E=vh();n.add(E),S(E);let b=Xd();n.add(b),S(b);let R=Yd();n.add(R),S(R);let C=Mh();n.add(C),C.visible=!1;let v=Mh({coat:2765896});n.add(v),v.visible=!1,S(v);let T=vh();n.add(T),T.visible=!1,S(T);let F=[];for(let M=0;M<6;M++){let A=Jd();A.visible=!1,n.add(A),F.push({m:A,a:M/6*Math.PI*2+.3,y:-1})}let I=new re;{let M=new ie(new Rn(.035,.035,.24,8).rotateX(Math.PI/2),new ze({color:2763824})),A=new ie(new mi(.045,10),new Ie({color:15266047,toneMapped:!1}));A.position.z=-.125,A.rotation.y=Math.PI,I.add(M,A)}n.add(I),I.visible=!1;let z=new Ie({color:13157560,transparent:!0,depthTest:!1,toneMapped:!1}),G=new ie(new mn(.2,.27),z);G.position.set(.2,-.17,-.42),G.rotation.set(-.35,-.25,.08),G.renderOrder=10,G.visible=!1,t.add(G);let J=new re;J.position.set(.22,-.24,-.4),t.add(J),J.visible=!1;{let M=new ie(new Rn(.03,.03,.2,8).rotateX(Math.PI/2),new ze({color:2763824,depthTest:!1})),A=new ie(new mi(.04,10),new Ie({color:16773320,toneMapped:!1}));A.position.z=-.101,A.rotation.y=Math.PI,J.add(M,A)}let N=new ie(new Rn(.012,.012,1,6,1,!0).rotateX(Math.PI/2),new Ie({color:16769696,transparent:!0,opacity:0,blending:_i,depthWrite:!1,toneMapped:!1}));n.add(N);let $=[],K=[{room:1,n:7},{room:2,n:12},{room:0,n:1}].map((M,A)=>{let D=d.hall.data.rooms[M.room].seats.find(Wt=>Wt.n===M.n),O=new re;O.position.set(D.x,.7,D.z);let X=new ze({color:12112096,transparent:!0,opacity:.55,roughness:.1}),lt=new ie(new Rn(.05,.06,.2,8),X);lt.position.y=.1,O.add(lt);let gt=new ie(new Rn(.006,.006,.26,4),new ze({color:3828282}));gt.position.y=.3,O.add(gt);let Ct=new ie(new ss(.05,0),new ze({color:15921384,emissive:3158064,flatShading:!0}));Ct.position.y=.44,O.add(Ct);let Bt=new ie(new mn(.2,.27).rotateX(-Math.PI/2),new ze({color:15262936}));Bt.position.set(.12,.03,.05),Bt.rotation.y=.3,O.add(Bt),O.userData.page=Bt,O.visible=!1,d.hall.extra.add(O);let Yt={id:"page",i:A,zone:"hall",p:De(D.x,.76,D.z),r:.42,seat:D,g:O};return $.push(Yt),Yt});$.push({id:"piano",zone:"f3",p:De(-12,.85,5.75),r:.75,reach:2.8});let f={mode:"title",zone:"hall",t:0,time:0,pos:De(0,0,0),yaw:Math.PI,pitch:0,eye:De(0,0,0),bob:0,moving:0,running:!1,stage:"intro",st:0,flags:{},retry:[0,0,0,0,0,0,0,0,0],cards:[!1,!1,!1,!1,!1,!1,!1,!1],held:null,pages:[],fadeT:0,pending:null,shake:0,flash:0,flashCol:new zt(1,1,1),eyes:0,hide:0,cold:0,mirrorK:0,relax:!1,shakeOn:!0,tut:null,queue:[],said:[],stats:{retries:0,calls:0},endT:0,quality:!r,lockLook:!1},j=new Set,rt=M=>j.has(M)?!1:(j.add(M),!0),ot=(M,A)=>f.queue.push({t:f.t+M,fn:A}),pt=new Sr,Ut=new Sr,Y=new Sr,Mt=new Sr,Lt=new zn(0,0,0,"YXZ"),qt=M=>["","w1","w2","w3","w4","w5","w6","w7","end"].indexOf(M),Tt=()=>Math.max(0,qt(f.stage.slice(0,2))),Vt=[],Te=0,Jt=M=>a().n[M],he=M=>{let A=a().n[M];return Array.isArray(A)?A[Math.min(f.retry[Tt()]||0,A.length-1)]:A};function Et(...M){for(let A of M){if(A==null)continue;if(typeof A=="function"){Vt.push({fn:A});continue}if(typeof A=="object"&&!Array.isArray(A)){Vt.push(A);continue}let D=Array.isArray(A)?A:[A];for(let O of D)Vt.push({t:O,who:"nagi"})}}let ae=M=>Et(Jt(M)),ge=(M,A="nagi",D)=>{Vt.length=0,Te=0,Et({t:M,who:A,ms:D})},Fe=()=>Vt.length>0||f.t<Te;function vn(){for(;Vt.length&&f.t>=Te;){let M=Vt.shift();if(M.fn){M.fn();continue}let A=M.ms||Math.max(1800,900+M.t.length*95);i.line(M.t,M.who||"nagi",A),(M.who||"nagi")==="nagi"?(f.said.push(M.t),l("voice",M.t.length)):M.who==="pa"&&l("pa"),Te=f.t+A/1e3+.2}}let ue=M=>M._all||(M._all=M.walls.concat(M.low)),cn=()=>d[f.zone];function Se(M,A,D){for(let O=0;O<3;O++)for(let X of M){let lt=Math.max(X.x0,Math.min(X.x1,A.x)),gt=Math.max(X.z0,Math.min(X.z1,A.z)),Ct=A.x-lt,Bt=A.z-gt,Yt=Ct*Ct+Bt*Bt;if(Yt<D*D)if(Yt<1e-8){let Wt=[A.x-X.x0,X.x1-A.x,A.z-X.z0,X.z1-A.z],Ht=Math.min(...Wt),be=Wt.indexOf(Ht);be===0?A.x=X.x0-D:be===1?A.x=X.x1+D:be===2?A.z=X.z0-D:A.z=X.z1+D}else{let Wt=Math.sqrt(Yt);A.x=lt+Ct/Wt*D,A.z=gt+Bt/Wt*D}}}function En(M,A,D,O){let X=M.x-A,lt=M.z-D,gt=Math.hypot(X,lt);gt<O&&gt>1e-5&&(M.x=A+X/gt*O,M.z=D+lt/gt*O)}function In(M){let A=cn();Se(ue(A),M,bh),f.zone==="yard"&&R.visible&&!f.flags.statueHome&&(En(M,R.position.x,R.position.z,.62),Se(ue(A),M,bh)),E.visible&&h.zone===f.zone&&h.solid&&(En(M,h.pos.x,h.pos.z,.5),Se(ue(A),M,bh))}let hn=(M,A,D,O,X)=>!Vi(M.walls,A,D,O,X,0);function B(M,A,D,O,X){let lt=M.nav,gt=ue(M),Ct=(Be,Us)=>{let un=-1,ko=1e9;for(let Fn=0;Fn<lt.length;Fn++){let Ar=Ae(lt[Fn].x,lt[Fn].z,Be,Us);Ar<ko&&!Vi(gt,Be,Us,lt[Fn].x,lt[Fn].z,.2)&&(ko=Ar,un=Fn)}if(un<0)for(let Fn=0;Fn<lt.length;Fn++){let Ar=Ae(lt[Fn].x,lt[Fn].z,Be,Us);Ar<ko&&(ko=Ar,un=Fn)}return un},Bt=Ct(A,D),Yt=Ct(O,X);if(Bt<0||Yt<0)return[{x:O,z:X}];let Wt=new Array(lt.length).fill(1/0),Ht=new Array(lt.length).fill(-1),be=new Array(lt.length).fill(!1);for(Wt[Bt]=0;;){let Be=-1,Us=1/0;for(let un=0;un<lt.length;un++)!be[un]&&Wt[un]<Us&&(Us=Wt[un],Be=un);if(Be<0||Be===Yt)break;be[Be]=!0;for(let un of lt[Be].links)Wt[Be]+un.d<Wt[un.j]&&(Wt[un.j]=Wt[Be]+un.d,Ht[un.j]=Be)}let Kn=[];if(Wt[Yt]===1/0)return[{x:O,z:X}];for(let Be=Yt;Be>=0&&(Kn.unshift({x:lt[Be].x,z:lt[Be].z}),Be!==Bt);Be=Ht[Be]);return Kn.push({x:O,z:X}),Kn}let Ke=new Sr;function Ee(M,A=1.2){return Ke.set(M.x,A,M.z),Ke.distanceTo(pt)>30||(Ke.project(t),Ke.z>1||Math.abs(Ke.x)>1.15||Math.abs(Ke.y)>1.15)?!1:hn(cn(),pt.x,pt.z,M.x,M.z)}function Re(){let M=f.zone==="f2"||f.zone==="mirror";for(let A of p)d[A].group.visible=A===f.zone||M&&(A==="f2"||A==="mirror");u.sky.visible=!0,u.diorama.visible=!1}let St={hall:[.3,.045,263692],stairs:[.22,.07,197640],f3:[.28,.05,263692],f2:[.28,.05,263692],mirror:[.36,.06,660512],yard:[.42,.02,527382],old:[.22,.06,657414],room:[.3,.05,394762]};function ke(){let M=St[f.zone];g.intensity=M[0],n.fog.density=M[1],n.fog.color.set(M[2]),n.background.set(M[2]).multiplyScalar(.5),g.color.set(f.zone==="mirror"?9089248:8030384)}function Pt(M,A){f.zone=M,Re(),ke(),A&&(f.pos.set(A.x,d[M].heightAt(A.x,A.z),A.z),f.yaw=A.yaw,f.pitch=0,f.eye.set(A.x,f.pos.y+$d,A.z)),ms=0}function Gt(M,A,D,O="door"){f.mode!=="fade"&&(f.mode="fade",f.fadeT=0,i.fade(!0),l(O),f.pending=()=>{Pt(M,A),f.mode="walk",i.fade(!1),D&&D()})}function P(M,A,D="blink"){f.mode!=="fade"&&(f.mode="fade",f.fadeT=.3,i.fade(!0),l(D),f.pending=()=>{Pt(f.zone,M),f.mode="walk",i.fade(!1),A&&A()})}let h={zone:"hall",pos:De(17.5,0,-6),yaw:0,mode:"stay",goal:null,path:null,pathT:0,pgoal:null,speed:2.2,lead:!0,arrived:!0,then:null,moveK:0,prog:De(),progT:0,aim:De(17.5,1,-9),aimTo:De(),aimOv:null,face:null,wave:0,play:0,fade:1,light:1,comeT:0,back:null,solid:!0,waiting:!1,queue:[],hidden:!1,run:!1};function k(M,A,D,O=0){h.zone=M,h.pos.set(A,d[M].heightAt(A,D),D),h.yaw=O,h.path=null,h.goal=null,h.mode="stay",h.arrived=!0,h.queue=[],h.then=null,h.prog.copy(h.pos),h.progT=0}function at(M,A={}){var O;let D=Array.isArray(M[0])?M:[M];h.queue=D.slice(1).map(X=>({x:X[0],z:X[1]})),h.goal={x:D[0][0],z:D[0][1]},h.mode="go",h.speed=A.speed||2.3,h.lead=A.lead!==!1,h.arrived=!1,h.then=A.then||null,h.face=(O=A.face)!=null?O:null,h.path=null,h.run=!!A.run,h.progT=0,h.prog.copy(h.pos)}function et(){h.mode="follow",h.goal=null,h.queue=[],h.face=null}function _t(M=null){h.mode="stay",h.goal=null,h.face=M,h.queue=[]}function xt(M,A,D,O){let X=d[h.zone],lt=ue(X),gt=M,Ct=A;if(Vi(lt,h.pos.x,h.pos.z,M,A,oi-.02)){for(h.pathT-=O,(!h.path||h.pathT<=0||!h.pgoal||Ae(h.pgoal.x,h.pgoal.z,M,A)>.8)&&(h.path=B(X,h.pos.x,h.pos.z,M,A),h.pathT=1.2,h.pgoal={x:M,z:A});h.path.length>1&&(Ae(h.path[0].x,h.path[0].z,h.pos.x,h.pos.z)<.3||!Vi(lt,h.pos.x,h.pos.z,h.path[1].x,h.path[1].z,oi-.02));)h.path.shift();h.path.length&&(gt=h.path[0].x,Ct=h.path[0].z)}else h.path=null;let Bt=gt-h.pos.x,Yt=Ct-h.pos.z,Wt=Math.hypot(Bt,Yt);if(Wt>.001){let Ht=Math.min(Wt,D*O);h.pos.x+=Bt/Wt*Ht,h.pos.z+=Yt/Wt*Ht,h.yaw+=Si(Math.atan2(-Bt,-Yt)-h.yaw)*Math.min(1,O*8),Se(lt,h.pos,oi)}return h.moveK=We(h.moveK,D>3.4?1.6:Math.min(1,D/2.2),Math.min(1,O*6)),Ae(M,A,h.pos.x,h.pos.z)}function Z(){let M=(h.path&&h.path.length?h.path[0]:null)||h.goal;M&&(h.pos.x=M.x,h.pos.z=M.z,Se(ue(d[h.zone]),h.pos,oi),h.path=null)}function nt(M,A=9){let D=cn(),O=D.walls,X=.6;for(;X<A;X+=.3){let lt=pt.x+Ut.x*X,gt=pt.y+Ut.y*X,Ct=pt.z+Ut.z*X;if(gt<D.heightAt(lt,Ct)+.02||gt>3.3||O.some(Bt=>lt>Bt.x0&&lt<Bt.x1&&Ct>Bt.z0&&Ct<Bt.z1))break}return M.set(pt.x+Ut.x*X,Math.max(.05,pt.y+Ut.y*X),pt.z+Ut.z*X)}function vt(){let M=-Math.sin(f.yaw),A=-Math.cos(f.yaw),D=Math.cos(f.yaw),O=-Math.sin(f.yaw),X=d[h.zone],lt=ue(X),gt=[[-1.7,.55],[-1.7,-.55],[-1.2,0],[-.4,1],[-.4,-1],[-.9,0]];for(let[Ct,Bt]of gt){let Yt=f.pos.x+M*Ct+D*Bt,Wt=f.pos.z+A*Ct+O*Bt;if(!lt.some(Ht=>Yt>Ht.x0-oi&&Yt<Ht.x1+oi&&Wt>Ht.z0-oi&&Wt<Ht.z1+oi)&&!Vi(lt,f.pos.x,f.pos.z,Yt,Wt,oi-.05))return{x:Yt,z:Wt}}return null}function L(M){let A=h.zone===f.zone;E.visible=A&&!h.hidden&&h.fade>.02&&f.mode!=="title";let D=Ae(h.pos.x,h.pos.z,f.pos.x,f.pos.z),O=!1;if(h.comeT>0){if(h.comeT-=M,D>1.4&&A?(xt(f.pos.x,f.pos.z,3.2,M),O=!0):h.comeT=Math.min(h.comeT,.6),h.comeT<=0&&h.back){let Ht=h.back;h.back=null,h.mode=Ht.mode,h.goal=Ht.goal,h.queue=Ht.queue,h.path=null}}else if(h.mode==="follow"){let Ht=A?vt():null;if(Ht){let be=Ae(Ht.x,Ht.z,h.pos.x,h.pos.z);be>.4&&(xt(Ht.x,Ht.z,Math.max(1.3,Math.min(4.8,1.1+be*1.3)),M),O=!0)}}else if(h.mode==="go"&&h.goal){if(h.waiting=h.lead&&A&&D>7.5,!h.waiting){let Ht=xt(h.goal.x,h.goal.z,h.speed,M);if(O=!0,Ht<.22)if(h.queue.length)h.goal=h.queue.shift(),h.path=null;else{h.mode="stay",h.arrived=!0,h.goal=null;let be=h.then;h.then=null,be&&be()}}}else h.mode==="route"?sn(M):h.mode==="ahead"&&(O=yf(M));if(O||(h.moveK=We(h.moveK,0,Math.min(1,M*6))),A&&D<.62&&h.mode!=="route"){let Ht=h.pos.x-f.pos.x,be=h.pos.z-f.pos.z,Kn=Math.max(.001,D);h.pos.x+=Ht/Kn*(.62-Kn)*Math.min(1,M*10),h.pos.z+=be/Kn*(.62-Kn)*Math.min(1,M*10),Se(ue(d[h.zone]),h.pos,oi)}if(O?(h.progT+=M,h.progT>1.6&&(h.pos.distanceTo(h.prog)<.25&&(!A||!Ee(h.pos)?Z():h.path=null),h.progT=0,h.prog.copy(h.pos))):(h.progT=0,h.prog.copy(h.pos)),h.pos.y=We(h.pos.y,d[h.zone].heightAt(h.pos.x,h.pos.z),Math.min(1,M*10)),h.aimOv)h.aimTo.copy(h.aimOv);else if(h.waiting||h.mode==="stay"&&h.face==="you")h.aimTo.set(f.pos.x,f.pos.y+.6,f.pos.z);else if(h.mode==="go"&&O){let Ht=h.yaw;h.aimTo.set(h.pos.x-Math.sin(Ht)*4,.25+h.pos.y,h.pos.z-Math.cos(Ht)*4)}else h.face&&typeof h.face=="object"?h.aimTo.copy(h.face):A&&nt(h.aimTo);h.aim.lerp(h.aimTo,Math.min(1,M*(h.aimOv?6:3.5)));let X=h.aim.x-h.pos.x,lt=h.aim.z-h.pos.z;!O&&Math.hypot(X,lt)>.3&&(h.yaw+=Si(Math.atan2(-X,-lt)-h.yaw)*Math.min(1,M*4));let gt=Math.atan2(h.aim.y-(h.pos.y+.95),Math.max(.3,Math.hypot(X,lt))),Ct=f.pos.x-h.pos.x,Bt=f.pos.z-h.pos.z,Yt=Si(Math.atan2(-Ct,-Bt)-h.yaw);if(Yt=Math.max(-.9,Math.min(.9,Yt))*(D<5&&!O?.7:.15),E.position.copy(h.pos),E.rotation.y=h.yaw,yh(E,f.t,h.moveK,Yt,gt,h.wave,0),h.play>0){let Ht=E.userData;Ht.armL.rotation.x=1.1+Math.sin(f.t*6)*.1,Ht.armL.rotation.z=.25+Math.sin(f.t*3.1)*.15}E.updateMatrixWorld(!0),E.userData.tip.getWorldPosition(Y),y.position.copy(Y),y.target.position.copy(h.aim);let Wt=A&&h.light>.01&&f.mode!=="title"&&!h.hidden;y.intensity=Wt?52*h.light*h.fade*(.96+Math.sin(f.t*13)*.02):0,x.position.copy(Y),x.intensity=Wt?.6*h.light:0,E.userData.lensMat.color.setScalar(Wt?1:.2),h.fade<1&&E.traverse(Ht=>{Ht.isMesh&&(Ht.material.transparent=!0,Ht.material.opacity=h.fade)})}function it(){if(f.mode!=="walk"||h.zone!==f.zone||h.hidden||h.mode==="route"){l("nope");return}f.stats.calls++,l("call"),Q=1.2,Ae(h.pos.x,h.pos.z,f.pos.x,f.pos.z)>2.5&&h.mode!=="follow"&&!f.flags.noCome&&(h.back||(h.back={mode:h.mode,goal:h.goal,queue:h.queue.slice()}),h.comeT=6),Fe()||Et(Wl()),f.tut&&Mr[f.tut.i]==="call"&&Er()}let Q=0,ut=M=>{f.stage=M,f.st=0},ht=M=>{f.cards[M]||(f.cards[M]=!0,l("solve"),i.toast(a().ui.solved,a().cards[M][0]))},mt=(M,A)=>{for(let D of[d.f2.data.clock,d.mirror.data.clock,d.hall.data.hallClock,d.yard.data.towerClock])D.set(M,A)},Ft=()=>{let M=Tt();f.retry[M]=(f.retry[M]||0)+1,f.stats.retries++},Kt=(M,A,D,O=.8)=>{f.flash=O,f.flashCol.setRGB(M,A,D),f.shake=1};function ft(){ut("intro"),Pt("hall",d.hall.arrive.start),k("hall",17.7,-6.2,Math.atan2(-(19-17.7),-(-9.4+6.2))),h.face="you",ot(.9,()=>ae("hello"))}function kt(){ut("w1go"),Et(a().n.lead[0]),at([[19,-2.7],[15.5,0],[6,.2],[-12,.2],[-21,.3],[-21,2.9]],{then:()=>{h.face="you",ae("w1there")}})}let te={loops:0};function wt(){ut("w1"),te.loops=0,k("stairs",1.15,-.4,Math.PI),et(),Et(a().n.w1a)}function _e(){te.loops++;let M=d.stairs;P(M.arrive.bottom,()=>{k("stairs",1.15,-.3,Math.PI),et(),te.loops===1?Et(a().n.w1loop1):te.loops===2?(Et(a().n.w1loop2),f.flags.eyesOK=!0):Et(a().n.w1loop3)},"creak13")}let He=[["fwd",2.6],["stop",1.9],["right",2.4],["stop",1.9],["fwd",2.6],["stop",1.9],["left",2.4],["stop",1.9],["fwd",2.4],["stop",1.7]],de={i:-1,t:0,intro:0,f:0,r:0,stopD:0,ok:0};function Io(){f.mode="eyes",Object.assign(de,{i:-1,t:0,intro:3.2,f:0,r:0,stopD:0,ok:0}),f.pos.set(2,0,2.3),f.yaw=Math.PI,f.pitch=-.05,l("eyesClose"),ge(he("eyesIntro"))}function wr(M,A){if(f.eyes=Math.min(1,f.eyes+M*2.5),de.intro>0){de.intro-=M,de.intro<=0&&Lo();return}let D=He[de.i];if(!D)return;de.t+=M;let O=A.mx||0,X=A.mz||0,lt=Math.hypot(O,X);lt>1&&(O/=lt,X/=lt);let gt=A.run?Kd:wh;de.f+=X*gt*M,de.r+=O*gt*M,f.moving=Math.min(1,lt),f.bob+=M*f.moving*8,lt>.2&&l("step",.3);let Ct=f.relax?.4:.6,Bt=f.relax?.6:.35;if(D[0]==="stop"){if(de.t>.3&&(de.stopD+=Math.hypot(O,X)*gt*M),de.stopD>Bt)return Is()}else{let Yt=D[0]==="fwd"?de.f:D[0]==="right"?de.r:-de.r;if((D[0]==="fwd"?Math.abs(de.r)+Math.max(0,-de.f):Math.abs(de.f)+Math.max(0,-Yt))>1.3)return Is();Yt>=Ct&&(de.ok=1)}if(de.t>=D[1]){if(D[0]!=="stop"&&!de.ok)return Is();Lo()}}function Lo(){de.i++,de.t=0,de.f=0,de.r=0,de.stopD=0,de.ok=0;let M=He[de.i];if(!M){f.flags.w1done=!0,ge(a().n.w1ok[0]),l("stepUp"),ot(1.8,()=>Gt("f3",d.f3.arrive.westStairs,()=>{f.eyes=0,ht(0),li()},"stairs"));return}i.line(a().cmd[M[0]],"cmd",M[1]*1e3),l(M[0]==="stop"?"cmdStop":"cmdGo")}function Is(){Ft(),l("creak13"),Kt(.05,0,0,.9),de.i=99,f.mode="walk",P(d.stairs.arrive.bottom,()=>{f.eyes=0,k("stairs",1.15,-.3,Math.PI),et(),Et(he("w1fail"))},"none")}let $t={n:0,miss:0,t:0,beat:0,target:-1,deadline:0,next:0,hover:-1,last:-1,flashK:[]};function li(){ut("w2"),k("f3",-20.3,2.5,Math.PI),h.face="you",Et(a().n.w2a,()=>at([[-21,.4],[-16.8,.4],[-16.8,2.4],[-14.5,4],[-13.05,5.1]],{then:()=>{h.face=De(-12.4,.8,5.8),Et(a().n.w2b)}}))}let Xi={x:-11.75,z:4.6};function Do(){f.mode="piano",f.pos.set(Xi.x,0,Xi.z),f.yaw=Math.PI,f.pitch=-.5,h.zone==="f3"&&(Ae(h.pos.x,h.pos.z,-13.05,5.1)<3||!Ee(h.pos))&&k("f3",-13.05,5.1,Math.PI),h.play=1,h.face=De(-12.5,.8,5.8),h.mode="stay",Object.assign($t,{t:0,beat:0,target:-1,next:1.6,miss:0}),rt("pianoHow")&&Et(a().n.w2how)}let Ls=d.f3.data.keys,qi=d.f3.data.portraits,No=[45,52,48,52,45,52,47,52];function Uo(){if(Ut.y>-.05)return-1;let M=(.8-pt.y)/Ut.y,A=pt.x+Ut.x*M,D=pt.z+Ut.z*M;if(Math.abs(D-5.8)>.3)return-1;let O=Math.floor((A- -12.75)/(1.5/21));return O>=0&&O<21?O:-1}function fs(M,A){if($t.t+=M,f.yaw=Math.PI+Math.max(-.9,Math.min(.9,Si(f.yaw-Math.PI))),Math.hypot(A.mx||0,A.mz||0)>.6){f.mode="walk",h.play=0,Fo();return}if($t.t>$t.beat*.6&&(l("piano",No[$t.beat%8],.32),$t.beat++),$t.hover=Uo(),$t.target<0&&$t.t>$t.next){let D;do D=13+Math.floor(c()*7);while(D===$t.last);$t.target=D,$t.last=D,$t.deadline=$t.t+(f.relax?5:2.6-$t.n*.08)+.4,l("eyeGlow")}if($t.target>=0&&$t.t>$t.deadline&&($t.target=-1,$t.next=$t.t+.7,f.relax||Tr()),Ls.forEach((D,O)=>{let X=$t.flashK[O]||0;$t.flashK[O]=Math.max(0,X-M*3);let lt=O===$t.target?.25+.2*Math.sin(f.t*9):0;D.mesh.material.emissive.setRGB(X+lt*1+(O===$t.hover?.12:0),X+(O===$t.hover?.1:0),X+(O===$t.hover?.06:0)),D.mesh.position.y=.79-X*.012}),qi.forEach((D,O)=>{D.mat.opacity=$t.target>=0&&$t.target%5===O?.75+.25*Math.sin(f.t*11):0}),A.use){let D=$t.hover;if(D<0)return;l("piano",Ls[D].midi+12,.7),$t.flashK[D]=.8,D===$t.target?($t.n++,$t.target=-1,$t.next=$t.t+.9,l("pianoOk",$t.n),$t.n>=5&&Oo()):Tr()}}function Fo(){Ls.forEach(M=>{M.mesh.material.emissive.setRGB(0,0,0),M.mesh.position.y=.79}),qi.forEach(M=>{M.mat.opacity=0})}function Tr(){$t.miss++,l("pianoBad"),f.shake=Math.max(f.shake,.3),$t.miss>=3&&(Ft(),l("slam"),Kt(0,0,0,.95),$t.miss=0,$t.n=0,$t.target=-1,$t.next=$t.t+2.5,qi.forEach(M=>{M.mat.opacity=1}),ge(he("w2fail")))}function Oo(){f.flags.w2done=!0,f.mode="walk",h.play=0,Fo(),ht(1),ge(a().n.w2ok[0]),ot(2.2,()=>{l("glass"),f.shake=.7,It()})}let st={st:"case",clock:0,pos:De(-5.2,.1,8.8),yaw:0,lostT:0,seen:De(),path:null,pathT:0,pgoal:null,run:0,clackT:0,zone:"f3",spawnT:0},Yi=-21,Ei=22.4,ps=1.2,w=()=>f.relax?3:3.6;function U(M){let A=w(),D=(Ei-Yi)/A,O=2*(D+ps),X=(M%O+O)%O;return X<D?{x:Yi+A*X,dir:1,moving:!0}:(X-=D,X<ps?{x:Ei,dir:1,moving:!1}:(X-=ps,X<D?{x:Ei-A*X,dir:-1,moving:!0}:{x:Yi,dir:-1,moving:!1}))}let q=(M,A)=>{let D=w(),O=(Ei-Yi)/D;return A>0?(M-Yi)/D:O+ps+(Ei-M)/D};function V(M,A,D,O,X,lt,gt,Ct){let Bt=X-A,Yt=lt-D,Wt=Math.hypot(Bt,Yt);if(Wt>gt)return!1;if(Wt>1.2){let Ht=-Math.sin(O),be=-Math.cos(O);if((Bt*Ht+Yt*be)/Wt<Math.cos(Ct))return!1}return hn(M,A,D,X,lt)}let W=[[0,-.42],[7,-.42],[14,-.42],[21,3]],ct={ci:-1,safe:null,chk:0,lastCall:0};function It(){ut("w3"),d.f3.data.caseGlass.visible=!1,st.st="patrol",st.zone="f3",st.clock=q(-4.8,-1),st.pos.set(-4.8,0,.2),ct.ci=-1,ct.safe=null,Et(a().n.w3a,()=>at([[-9.6,4],[-7.6,2.9]],{then:()=>{h.face="you",Et(a().n.w3b,()=>yt(0))}}))}function yt(M){ct.ci=M,ct.safe=null;let A=W[M];at([A],{lead:!1,speed:M===0?2.4:2.8,then:()=>{h.face="you"}})}function At(){return f.mode==="hide"?{x:f.hideAt.hx,z:-.45}:{x:f.pos.x,z:f.pos.z}}function Ot(M,A,D,O){if(st.st!=="patrol")return!1;let X=3.9,lt=Ae(M,A,D,O)/X+.35,gt=(f.relax?9:12)+1;for(let Ct=0;Ct<=lt+.5;Ct+=.15){let Bt=Math.min(1,Ct/lt),Yt=We(M,D,Bt),Wt=We(A,O,Bt),Ht=U(st.clock+Ct),be=Ht.dir>0?-Math.PI/2:Math.PI/2;if(Ae(Ht.x,.2,Yt,Wt)<2.6||Ct<=lt&&V(d.f3,Ht.x,.2,be,Yt,Wt,gt,1.1))return!1}return!0}function ee(M){if(f.zone!=="f3"||ct.ci<0||!h.arrived||h.zone!=="f3"||(ct.chk-=M,ct.chk>0))return;ct.chk=.25;let A=At(),D=W[ct.ci];if(Ae(A.x,A.z,D[0],D[1])<2.2||!(Ae(A.x,A.z,-7.4,2.6)<3||f.mode==="hide"))return;let X=st.st==="patrol"&&Ot(A.x,A.z,D[0],D[1]);X!==ct.safe&&f.t-ct.lastCall>1&&(ct.safe=X,ct.lastCall=f.t,Vt.length=0,Te=0,Et({t:X?a().n.now:a().n.wait,who:"nagi",ms:X?1300:1100}),X&&(l("now"),h.wave=1,ot(.8,()=>{h.wave=0})))}function se(){if(f.mode==="hide"||f.zone!==st.zone)return!1;let M=f.relax?9:12;return V(d[st.zone],st.pos.x,st.pos.z,st.yaw,f.pos.x,f.pos.z,M,.96)}function Dt(M,A,D,O){let X=d[st.zone],lt=ue(X),gt=M,Ct=A;if(Vi(lt,st.pos.x,st.pos.z,M,A,.24)){for(st.pathT-=O,(!st.path||st.pathT<=0)&&(st.path=B(X,st.pos.x,st.pos.z,M,A),st.pathT=.5);st.path.length>1&&(Ae(st.path[0].x,st.path[0].z,st.pos.x,st.pos.z)<.35||!Vi(lt,st.pos.x,st.pos.z,st.path[1].x,st.path[1].z,.24));)st.path.shift();st.path.length&&(gt=st.path[0].x,Ct=st.path[0].z)}else st.path=null;let Bt=gt-st.pos.x,Yt=Ct-st.pos.z,Wt=Math.hypot(Bt,Yt);if(Wt>.001){let Ht=Math.min(Wt,D*O);st.pos.x+=Bt/Wt*Ht,st.pos.z+=Yt/Wt*Ht,st.yaw+=Si(Math.atan2(-Bt,-Yt)-st.yaw)*Math.min(1,O*10)}Se(lt,st.pos,.24)}function le(M){let A=st.st!=="case"&&st.st!=="off";b.visible=st.st==="case"&&f.zone==="f3"||A&&f.zone===st.zone;let D=0,O=0;if(st.st==="case")st.pos.set(-5.2,.1,8.8),st.yaw=0;else if(st.st==="patrol"){st.clock+=M;let X=U(st.clock);st.pos.set(X.x,0,.2),st.yaw=X.dir>0?-Math.PI/2:Math.PI/2,D=X.moving?1:0,O=X.moving?0:1,f.zone==="f3"&&f.mode!=="fade"&&f.pos.z<1.8&&se()&&(st.st="chase",st.lostT=0,st.seen.copy(f.pos),l("spotted"),ge(a().n.spotted))}else if(st.st==="chase")se()?(st.seen.copy(f.pos),st.lostT=0):st.lostT+=M,st.lostT>2.5?st.st="return":(Dt(st.seen.x,st.seen.z,f.relax?3.4:4.2,M),D=1.2),f.mode!=="hide"&&f.mode!=="fade"&&Ae(st.pos.x,st.pos.z,f.pos.x,f.pos.z)<.8&&Oe();else if(st.st==="return"){if(Dt(st.pos.x,.2,2.4,M),D=.6,Math.abs(st.pos.z-.2)<.15){let X=st.pos.x<0?1:-1;st.clock=q(Math.max(Yi,Math.min(Ei,st.pos.x)),X),st.st="patrol"}se()&&(st.st="chase",st.lostT=0,st.seen.copy(f.pos),l("spotted"))}else st.st==="old"&&(D=Mf(M));D>0&&b.visible&&(st.clackT-=M,st.clackT<=0&&(st.clackT=.22/Math.max(.5,D),l("clack",Math.max(.05,1-Ae(st.pos.x,st.pos.z,f.pos.x,f.pos.z)/20)))),b.position.copy(st.pos),b.rotation.y=st.yaw,qd(b,f.t,D,O)}function Oe(){Ft(),l("grab"),Kt(.8,.05,.05,.85),f.mode==="hide"&&ve(!0),f.mode="walk",P({x:-7.4,z:3.1,yaw:0},()=>{st.st="patrol",st.clock=q(Ei,-1)-.6,k("f3",W[0][0],W[0][1],0),h.face="you",ct.ci=0,ct.safe=null,Et(he("w3fail"))},"none")}function we(M){if(st.st==="chase"&&Ae(st.pos.x,st.pos.z,f.pos.x,f.pos.z)<5&&hn(d.f3,st.pos.x,st.pos.z,f.pos.x,f.pos.z)){Oe();return}f.mode="hide",f.hideAt=M,f.yaw=Math.PI,f.pitch=0,l("locker"),ct.ci>=0&&M.i>=ct.ci&&ct.ci<3&&(yt(M.i+1),M.i+1===3&&Et(a().n.w3last))}function ve(M=!1){let A=f.hideAt;A&&(f.mode="walk",f.pos.set(A.hx,0,-.42),f.yaw=-Math.PI/2,f.hideAt=null,M||l("locker"))}function Qe(){ut("w4"),ht(2),st.st="off",mt(4,43),k("f2",15.9,2.2,-Math.PI/2),et(),Et(a().n.w4a)}function Nt(M){if(f.zone!=="f2"||f.flags.w4open||f.st<6)return;let A=24-f.pos.x,D=Math.abs(Si(f.yaw+Math.PI/2));A<7&&D<.7&&!Fe()&&(f.flags.w4open=!0,mt(4,44),l("tick44"),l("shimmer"),Et(a().n.w4b))}let qe=[[21,3.6,0],[19,.2,0],[12.2,.2,1],[4,.2,0],[2.2,-.2,-1],[-5,.2,0],[-8.8,.6,1],[-14,0,0]],jt={i:0,dir:1,rest:0};function ci(){ut("w4in"),f.cold=0,k("f2",21,3.6,-Math.PI/2),h.mode="route",Object.assign(jt,{i:0,dir:1,rest:1.5}),h.solid=!1,Et(a().n.w4c)}function sn(M){let A=qe[jt.i];if(jt.rest>0){jt.rest-=M,h.moveK=We(h.moveK,0,Math.min(1,M*6)),h.aimOv=h.aimOv||De(),A[2]?h.aimOv.set(A[0],1.1,A[2]*1.3):h.aimOv.set(A[0]+jt.dir*-2,.1,A[1]);return}let D=jt.i+jt.dir;(D<0||D>=qe.length)&&(jt.dir=-jt.dir,D=jt.i+jt.dir);let O=qe[D],X=xt(O[0],O[1],1.3,M),lt=O[0]-h.pos.x,gt=O[1]-h.pos.z,Ct=Math.max(.01,Math.hypot(lt,gt));h.aimOv=h.aimOv||De(),h.aimOv.set(h.pos.x+lt/Ct*2.6,.05,h.pos.z+gt/Ct*2.6),X<.15&&(jt.i=D,jt.rest=O[2]?2.6:D===0||D===qe.length-1?1.2:0)}function Ds(M,A,D){if(m.intensity<=0)return!1;if(Ae(M,D,m.target.position.x,m.target.position.z)<1.4)return!0;Y.set(M,A,D).sub(m.position);let O=Y.length();return O>13?!1:(Mt.copy(m.target.position).sub(m.position).normalize(),Y.dot(Mt)/O>Math.cos(.42))}function hi(M){let A=f.zone==="f2"||f.zone==="mirror";C.visible=f.zone==="f2",C.visible&&(C.position.set(48-f.pos.x,f.pos.y,f.pos.z),C.rotation.y=-f.yaw,Sh(C,f.t,f.moving,f.pitch));let D=A&&h.zone==="f2";if(I.visible=D,D?(I.position.set(48-y.position.x,y.position.y,y.position.z),Y.set(48-h.aim.x,h.aim.y,h.aim.z),I.lookAt(Y),I.rotateY(Math.PI),m.position.copy(I.position),m.target.position.copy(Y),m.intensity=y.intensity>0?y.intensity*.9:f.zone==="mirror"?46:0):m.intensity=0,f.mirrorK=We(f.mirrorK,f.zone==="mirror"?1:0,Math.min(1,M*2)),f.stage!=="w4in"||f.zone!=="mirror"){for(let X of F)X.m.visible=!1;return}let O=Ds(f.pos.x,.3,f.pos.z);f.flags.lit=O,f.mode==="walk"&&(f.cold=Gi(f.cold+(O?-.35:f.relax?.08:.15)*M));for(let X of F){let lt=f.cold>.25?-.95+Math.min(1,(f.cold-.25)/.6)*.95:-1.2;X.y=We(X.y,lt,Math.min(1,M*3)),X.m.visible=X.y>-1.1;let gt=X.a+Math.sin(f.t*.7+X.a)*.2,Ct=.85+Math.sin(f.t+X.a*3)*.1;X.m.position.set(f.pos.x+Math.cos(gt)*Ct,X.y,f.pos.z+Math.sin(gt)*Ct),X.m.rotation.set(Math.sin(f.t*2+X.a)*.2,-gt,Math.sin(f.t*1.7+X.a)*.25)}f.cold>=1&&f.mode==="walk"&&(Ft(),l("grab"),Kt(.6,.75,1,.9),f.cold=0,P(d.mirror.arrive.inside,()=>{k("f2",21,3.6,-Math.PI/2),h.mode="route",Object.assign(jt,{i:0,dir:1,rest:1.2}),Et(he("w4fail"))},"none"))}function Ai(M){let A=d.mirror.data.switches[M.i];if(!f.flags.lit){ge(a().n.tooDark,"you",1800),f.cold=Gi(f.cold+.08),l("nope");return}A.on=!0,A.lamp.material.color.set(4259712),l("switch");let D=d.mirror.data.switches.filter(O=>O.on).length;D<3?Et(a().n.w4sw[D-1]):(f.flags.exitLit=!0,d.mirror.data.exitGlass.color.set(11061503),l("shimmer"),Et(a().n.w4d))}function fe(){ut("w4out"),f.flags.w4done=!0,ht(3),mt(4,45),f.cold=0,h.solid=!0,h.aimOv=null,k("f2",21.3,3.4,0),h.face="you",Et(a().n.w4e,()=>at([[16.4,4.25]],{then:()=>{h.face="you"}}))}let Ye={k:0};function Ln(){ut("w5"),Ye.k=0,k("hall",16,2.6,0),et(),ot(2.2,()=>Ce(0))}function Ce(M){Ye.k=M,l("chime");let A=a().pa[M];if(Et({t:A,who:"pa",ms:5600}),M<3){let D=K[M];Et(a().n.w5after[M],()=>{D.g.visible=!0,D.g.userData.page.visible=!0;let O=D.seat;at([[O.x+.1,O.z-.88]],{then:()=>{h.face=De(O.x,.8,O.z),Et(a().n.w5vase[M])}})})}else Et(a().n.w5call,()=>at([[-11.5,.6],[-13.4,3.2]],{then:()=>{h.face=De(-16.4,1,5.5),f.flags.w5console=!0}}))}function Je(M){f.held!==null&&Vl(!0),M.taken=!0,M.g.userData.page.visible=!1,f.held=M.i,z.map=Bo(M.i),z.needsUpdate=!0,G.visible=!0,l("page"),Et(a().n.w5page[M.i]),M.i===2&&ot(1,()=>{l("chairs"),f.shake=.9,Kt(0,0,0,.5),Et(a().n.w5chairs)}),ot(M.i===2?6.5:4.5,()=>Ce(M.i+1))}let Un={};function Bo(M){let A=M+a().lang;if(Un[A])return Un[A];let D=a().page[M],O=Tn(256,346,"#e8e2d0",D.map((X,lt)=>({t:X,s:lt===0?20:17,f:wn.chalk,c:lt===D.length-1?"#8a1a1a":"#2a2620",y:.14+lt*.15})),(X,lt,gt)=>{X.strokeStyle="rgba(80,90,140,0.35)",X.lineWidth=1;for(let Ct=30;Ct<gt;Ct+=26)X.beginPath(),X.moveTo(10,Ct),X.lineTo(lt-10,Ct),X.stroke();X.fillStyle="rgba(120,90,40,0.15)",X.fillRect(0,0,lt,8)});return Un[A]=O,O}function Vl(M=!1){f.held!==null&&(f.pages.push(f.held),f.held=null,G.visible=!1,M||l("stow"))}function gf(){f.flags.w5console=!1,f.flags.w5done=!0,l("chime");let M=a().pa.nagi;h.face="you",Et({t:M[0],who:"pa",ms:4200},{t:M[1],who:"pa",ms:4600},{t:M[2],who:"pa",ms:4600},()=>{ht(4),f.flags.yardOpen=!0},a().n.w5after2,()=>at([[-11.5,.6],[15,0],[18.6,-8.4]],{then:()=>{h.face=De(19,1.2,-11)}}))}let Ge={rt:0,look:!0,read:0,lines:0,active:!1,grindT:0};function Oh(){ut("w6"),Object.assign(Ge,{rt:0,look:!0,read:0,lines:0,active:!1});let M=d.yard.data.statueStart;R.position.copy(M),R.rotation.y=Math.atan2(-(19-M.x),-(13.2-M.z)),f.flags.statueHome=!1,k("yard",17.7,12,0),et(),h.aimOv=De(M.x,1,M.z),Et(a().n.w6a,()=>{h.aimOv=null},a().n.w6b,()=>{Ge.active=!0,at([[-6.5,3.3]],{then:()=>{h.face=De(-8,.6,5)}})})}function xf(M){if(f.zone!=="yard"||f.stage!=="w6")return;let A=d.yard.data.plinthTop;if(f.flags.statueHome){R.position.set(A.x,A.y-.04,A.z),R.rotation.y=0;return}if(!Ge.active&&Ae(f.pos.x,f.pos.z,-8,4)<12&&(Ge.active=!0),!Ge.active)return;let D=f.relax?5:4,O=f.relax?2.2:3;if(h.arrived&&h.mode!=="go"){Ge.rt+=M;let Ht=Ge.rt%(D+O),be=Ht<D;be!==Ge.look&&(Ge.look=be,Et({t:be?a().n.watching:a().n.notWatching,who:"nagi",ms:1300}),l(be?"lightOn":"lightOff")),h.aimOv=h.aimOv||De(),be?h.aimOv.set(R.position.x,.9,R.position.z):h.aimOv.set(-8+Math.sin(f.t*.9)*3,.4,1)}let X=R.position.x,lt=R.position.z,gt=Ge.look&&h.arrived&&h.mode!=="go"&&Ae(h.pos.x,h.pos.z,X,lt)<28;Y.set(X-pt.x,.9-pt.y,lt-pt.z);let Ct=Y.length(),Bt=Ct<45&&Y.dot(Ut)/Ct>Math.cos(.66)&&f.mode==="walk",Yt=gt||Bt,Wt=Ae(X,lt,f.pos.x,f.pos.z);if(!Yt&&f.mode==="walk"){let Ht=f.relax?1.5:2.2,be=f.pos.x-X,Kn=f.pos.z-lt;R.position.x+=be/Wt*Ht*M,R.position.z+=Kn/Wt*Ht*M;let Be={x:R.position.x,z:R.position.z};Se(ue(d.yard),Be,.3),R.position.x=Be.x,R.position.z=Be.z,R.rotation.y=Math.atan2(-be,-Kn),Ge.grindT-=M,Ge.grindT<=0&&(Ge.grindT=.5,l("grind",Math.max(.1,1-Wt/25)))}if(Wt<1.1&&f.mode==="walk"){Ft(),l("scare"),Kt(.9,.85,.7,.9);let Ht=d.yard.data.statueStart;R.position.copy(Ht),ge(he("w6fail"))}if(f.flags.reading&&f.mode==="walk"){let Ht=Yl();if(Ht&&Ht.id==="plaque"){Ge.read+=M;let be=f.relax?2.2:3.2;Ge.read>be*(Ge.lines+1)&&(Et({t:a().plaque[Ge.lines],who:"plaque",ms:2800}),Ge.lines++,l("chalk")),Ge.lines>=3&&_f()}}}function _f(){f.flags.statueHome=!0,f.flags.reading=!1,ht(5),l("grind",1),Kt(.9,.9,1,.5),h.aimOv=null,Ge.active=!1,Et(a().n.w6ok,()=>{l("unlock"),f.flags.oldOpen=!0},a().n.w6old,()=>at([[27.6,-4.4]],{then:()=>{h.face=De(29.8,1.4,-5)}}))}let ye={on:!1,t:0,slide:0,extended:!1,mdlT:-1,calls:{},callT:0};function Bh(){ut("w7"),Object.assign(ye,{on:!1,t:0,slide:0,mdlT:-1,calls:{},callT:0,armed:!1,extended:!1});{let M=d.old.data.endWall;M.mesh.position.x=M.x,M.box.x0=M.x-.15,M.box.x1=M.x+.15,d.old._all=null}k("old",1.5,.85,Math.PI/2),et(),h.solid=!1,d.old.data.parts.forEach(M=>{M.side=M.i%2?-1:1,M.k=1,zh(M,M.side*.75)}),Et(a().n.w7a)}function zh(M,A){M.mesh.position.z=A,M.box.z0=Math.max(-1.5,A-.8),M.box.z1=Math.min(1.5,A+.8),d.old._all=null}function vf(M){if(f.zone!=="old"||f.stage!=="w7")return;let A=d.old.data,D=A.endWall;if(!ye.on&&f.pos.x<-4&&(ye.on=!0,l("clockwork"),f.shake=.6,Et(a().n.w7b),ye.mdlT=3.2),ye.on&&!ye.extended){ye.slide=Math.min(1,ye.slide+M/5);let O=We(D.x,D.to,yr(0,1,ye.slide));D.mesh.position.x=O,D.box.x0=O-.15,D.box.x1=O+.15,d.old._all=null,ye.slide>=1&&(ye.extended=!0)}if(ye.on){ye.t+=M;for(let O of A.parts){let X=(ye.t+O.i*.9)/2.6,lt=Math.floor(X)%2?-1:1,gt=X-Math.floor(X),Ct=-lt,Bt=yr(0,.18,gt);Bt<1&&O.lastSide!==lt&&gt<.02&&l("clunk",Math.max(.05,1-Math.abs(O.x-f.pos.x)/14)),O.lastSide=lt,O.side=lt,zh(O,We(Ct*.75,lt*.75,Bt))}}if(ye.armed&&f.pos.x<-3&&f.mode==="walk"&&(ye.armed=!1,ye.mdlT=1.6),ye.mdlT>0&&(ye.mdlT-=M,ye.mdlT<=0&&(st.st="old",st.zone="old",st.pos.set(2.4,0,0),st.yaw=Math.PI/2,l("spotted"),ge(a().n.w7run),h.mode="ahead")),h.mode==="ahead"){let O=A.parts.filter(X=>X.x<f.pos.x-.4).sort((X,lt)=>lt.x-X.x)[0];if(O&&f.pos.x-O.x<7){let X=O.i+":"+O.side;!ye.calls[X]&&f.t-ye.callT>.8&&(ye.calls[X]=1,ye.callT=f.t,Vt.length=0,Te=0,Et({t:O.side>0?a().n.right:a().n.left,who:"nagi",ms:900}))}}}let kh=M=>-M.side*.75;function yf(M){let A=d.old.data,D=Math.max(A.endWall.to+1.2,Math.min(h.pos.x,f.pos.x-4.5)),O=A.parts.filter(Yt=>Yt.x<h.pos.x-.1&&Yt.x>h.pos.x-3).sort((Yt,Wt)=>Wt.x-Yt.x)[0],X=O?kh(O):0,lt=f.pos.x-h.pos.x<3?5.2:3.6,gt=D-h.pos.x,Ct=X-h.pos.z,Bt=Math.hypot(gt,Ct);if(Bt>.1){let Yt=Math.min(Bt,lt*M);h.pos.x+=gt/Bt*Yt,h.pos.z+=Ct/Bt*Yt,h.yaw+=Si(Math.atan2(-gt,-Ct)-h.yaw)*Math.min(1,M*8),h.moveK=We(h.moveK,1.6,Math.min(1,M*5))}else{h.moveK=We(h.moveK,0,Math.min(1,M*5));let Yt=f.pos.x-h.pos.x;h.yaw+=Si(Math.atan2(-Yt,-(f.pos.z-h.pos.z))-h.yaw)*Math.min(1,M*5)}return Se(ue(d.old),h.pos,oi),h.aimOv=h.aimOv||De(),h.aimOv.set(h.pos.x-3,.3,X),Bt>.1}function Mf(M){let D=d.old.data.parts.filter(Bt=>Bt.x<st.pos.x-.1&&Bt.x>st.pos.x-2.6).sort((Bt,Yt)=>Yt.x-Bt.x)[0],O=D&&f.pos.x<D.x?kh(D):f.pos.z,X=f.relax?3.2:3.9,lt=f.pos.x-st.pos.x,gt=O-st.pos.z,Ct=Math.hypot(lt,gt);if(Ct>.05){let Bt=Math.min(Ct,X*M);st.pos.x+=lt/Ct*Bt,st.pos.z+=gt/Ct*Bt,st.yaw+=Si(Math.atan2(-lt,-gt)-st.yaw)*Math.min(1,M*10)}return Se(ue(d.old),st.pos,.24),f.mode==="walk"&&Ae(st.pos.x,st.pos.z,f.pos.x,f.pos.z)<.8&&Sf(),1.2}function Sf(){Ft(),l("grab"),Kt(.8,.05,.05,.85),st.st="off",P(d.old.arrive.start,()=>{k("old",.6,.85,Math.PI/2),et(),h.aimOv=null,ye.mdlT=-1,ye.armed=!0,ye.calls={},Et(he("w7fail"))},"none")}function Hh(){ut("end"),ht(6),st.st="off",h.aimOv=null,k("room",2.7,3.7,0),h.face="you",h.solid=!0,Et(a().n.end1)}function bf(){f.mode="note",l("page"),i.notebook(Gh())}function Gh(){let M=a(),A=new Date,D=new Date(A.getTime()+864e5),O=Array.from(new Set(f.said)).slice(0,14);return[{date:M.note.d1,lines:M.note.old1},{date:M.note.d2,lines:M.note.old2},{date:M.dateFmt(A),lines:O},{date:M.dateFmt(D),lines:M.note.tomorrow,yours:!0}]}function wf(){f.mode==="note"&&(f.mode="cut",f.flags.noteRead=!0,Et(a().n.end2,()=>at([[f.pos.x-.9,f.pos.z+.3]],{lead:!1,speed:1.2,then:()=>{h.face="you"}}),a().n.end3,()=>{l("handover"),f.flags.myLight=!0,J.visible=!0,h.light=0},a().n.end4,()=>{f.flags.fading=!0,l("fadeAway")},{t:"",who:"none",ms:3200},()=>{ht(7)},{t:"",who:"none",ms:2600},()=>Vh()))}function Vh(){f.mode="fade",f.fadeT=0,i.fade(!0),f.pending=()=>{Pt("hall"),f.mode="endcut",f.endT=0,i.fade(!1),h.hidden=!0,E.visible=!1,J.visible=!1,G.visible=!1,T.visible=!0,T.position.set(16.4,0,-9.25),T.rotation.y=-Math.PI/2+.12,v.visible=!0,v.position.set(21.2,0,-10.5),v.rotation.y=Math.atan2(4.8,-1.25),ot(5.2,()=>{Et({t:a().n.hello[0],who:"you2",ms:2600})}),ot(9.5,()=>{f.mode="end",i.ending(Ef())})}}function Tf(M){f.endT+=M;let A=yr(0,5,f.endT);v.position.x=We(21.2,19.2,A),v.position.z=We(-10.5,-9.75,A),Sh(v,f.t,f.endT<5?.8:0,0),v.rotation.y=Math.atan2(2.8,-.5)+(f.endT>5.5?Math.sin(f.endT)*.05:0),yh(T,f.t,0,.2,-.25,f.endT>5.2&&f.endT<7?1:0,0),T.updateMatrixWorld(!0),T.userData.tip.getWorldPosition(Y),y.position.copy(Y),y.target.position.set(v.position.x,.6,v.position.z),y.intensity=12;let D=We(14.3,14.75,yr(0,12,f.endT)),O=We(-7.75,-8.1,yr(0,12,f.endT));t.position.set(D,1.6,O),t.lookAt(19.2,1.05,-9.85),t.fov!==50&&(t.fov=We(t.fov,50,Math.min(1,M*3)),t.updateProjectionMatrix()),pt.copy(t.position),t.getWorldDirection(Ut)}function Ef(){return{time:f.time,retries:f.stats.retries,calls:f.stats.calls,pages:f.pages.length+(f.held!==null?1:0),lines:f.said.length}}function Wh(){let M=f.stage,A=f.flags;return M==="intro"?A.card?"introCard":"intro":M==="w1go"?"w1go":M==="w1"?A.eyesOK?"w1b":"w1a":M==="w2"?"w2":M==="w3"?ct.ci>=3&&h.arrived?"w3end":"w3":M==="w4"?A.w4open?"w4b":"w4a":M==="w4in"?d.mirror.data.switches.every(D=>D.on)?"w4exit":"w4in":M==="w4out"?"w4out":M==="w5"?A.yardOpen?"w5c":A.w5console?"w5b":"w5a":M==="w6"?A.oldOpen?"w6c":A.reading?"w6b":"w6a":M==="w7"?ye.extended?"w7b":"w7":"end"}let Wl=()=>a().hint[Wh()];function Er(){let M=f.tut;M&&(M.i++,M.a=0,M.t=0,l("tut"))}function Af(M,A){let D=f.tut;if(!D)return;D.t+=M;let O=Mr[D.i];O==="look"?(D.a+=Math.abs(A.dYaw||0)+Math.abs(A.dPitch||0),D.a>1.2&&D.t>1&&Er()):O==="walk"?(D.a+=Math.min(1,Math.hypot(A.mx||0,A.mz||0))*M*wh,D.a>3&&Er()):O==="board"?f.flags.card&&Er():O==="done"&&D.t>3.5&&(f.tut=null,f.stage==="intro"&&kt())}function Rf(){f.tut&&(f.tut=null,f.flags.card||(f.flags.card=!0),f.stage==="intro"&&f.mode==="walk"&&kt())}let Xl={id:"nagi",p:De(),r:.42};function ql(){let M=cn(),A=[];for(let D of M.uses)A.push(D);for(let D of $)D.zone===f.zone&&A.push(D);return E.visible&&h.zone===f.zone&&h.fade>.9&&(E.userData.head.getWorldPosition(Xl.p),Xl.p.y-=.25,A.push(Xl)),A}function Xh(M){let A=f.stage,D=f.flags;switch(M.id){case"closeEyes":return A==="w1"&&D.eyesOK;case"piano":return A==="w2"&&!D.w2done&&h.arrived&&h.zone==="f3";case"hide":return A==="w3"&&f.mode==="walk";case"page":return M.g.visible&&!M.taken;case"console":return!!D.w5console;case"switch":return A==="w4in"&&!d.mirror.data.switches[M.i].on;case"mirrorExit":return!!D.exitLit&&A==="w4in";case"mirror":return A==="w4"&&!!D.w4open;case"notebook":return A==="end"&&!D.noteRead;case"nagi":return f.mode==="walk"&&A!=="end";case"eastUp":return!1;case"board":return!0;default:return!0}}function Yl(){let M=pt,A=Ut,D=null,O=9;for(let X of ql()){if(!Xh(X))continue;let lt=X.reach||(X.id==="nagi"?2.6:2.3),gt=Y.copy(X.p).sub(M),Ct=gt.dot(A);if(Ct<=.05||Ct>Math.min(O,lt))continue;if(gt.addScaledVector(A,-Ct).length()<X.r+.05){if(!hn(cn(),M.x,M.z,X.p.x-A.x*.35,X.p.z-A.z*.35))continue;D=X,O=Ct}}return D}function qh(M){let A=a().use;return M.id==="hide"?f.mode==="hide"?A.unhide:A.hide:M.id==="yardDoor"?f.flags.yardOpen?A.yardDoor:A.door:M.id==="oldDoor"?f.flags.oldOpen?A.oldDoor:A.door:M.id==="westStairs"&&f.stage!=="w1go"?A.stairs:A[M.id]||A.look}function Jl(M){let A=f.stage,D=f.flags,O=a().n;switch(M.id){case"nagi":{l("call"),Et(Wl()),h.face=h.mode==="stay"&&!h.face?"you":h.face;return}case"board":l("paper"),D.card?Et(O.boardAgain):(D.card=!0,i.toast(a().ui.gotCard,a().ui.gotCard2),Et(O.board));return;case"westStairs":if(A==="w1go"){Gt("stairs",d.stairs.arrive.bottom,wt,"stairs");return}ge(A==="intro"?O.notYet:O.stairsNo);return;case"eastUp":return;case"closeEyes":Io();return;case"westDown":ge(O.westDown);return;case"piano":Do();return;case"hide":f.mode==="hide"?ve():we(M);return;case"eastDown":if(A==="w3"&&f.pos.x>17){Gt("f2",d.f2.arrive.fromAbove,Qe,"stairs");return}ge(O.notThatWay);return;case"mirror":Gt("mirror",d.mirror.arrive.inside,ci,"shimmer");return;case"switch":Ai(M);return;case"mirrorExit":Gt("f2",d.f2.arrive.back,fe,"shimmer");return;case"f2Down":if(A==="w4out"){Gt("hall",d.hall.arrive.eastStairs,Ln,"stairs");return}ge(A==="w4in"?O.notThatWay:O.mirrorFirst);return;case"page":Je(M);return;case"console":gf();return;case"yardDoor":if(D.yardOpen&&A==="w5"){Gt("yard",d.yard.arrive.fromHall,Oh,"door");return}l("locked"),ge(A==="intro"||A==="w1go"?O.lockedIn:O.locked);return;case"hallDoor":l("locked"),ge(O.notBack);return;case"plaque":if(A==="w6"&&!D.statueHome){D.reading||(D.reading=!0,l("chalk"),Et(O.w6read));return}Et({t:a().plaque.join(" "),who:"plaque",ms:4200});return;case"oldDoor":if(D.oldOpen&&A==="w6"){Gt("old",d.old.arrive.start,Bh,"door");return}l("locked"),ge(O.locked);return;case"endDoor":A==="w7"&&(st.st="off",Gt("room",d.room.arrive.in,Hh,"door"));return;case"notebook":bf();return;default:return}}let ms=0,Cf=2.2,Pf=[{p:u.diorama.userData.lightAt,col:new zt(16767120),i:6,d:9},{p:De(-14,10,-12),col:new zt(9086207),i:40,d:60},{p:De(22,9,-2),col:new zt(16767120),i:6,d:10}];function Yh(){let M;f.mode==="title"?M=Pf.slice():(M=d[f.zone].lights.slice(),f.zone==="f2"?M=M.concat(d.mirror.lights):f.zone==="mirror"&&(M=M.concat(d.f2.lights)),M=M.filter(A=>A.i>0),M.sort((A,D)=>A.p.distanceTo(pt)-D.p.distanceTo(pt))),_.forEach((A,D)=>{let O=M[D];if(!O){A.intensity=0;return}A.position.copy(O.p),A.color.copy(O.col),A.intensity=O.i*(f.mode==="title"?1:Cf),A.distance=O.d})}let Ns={a:0,set:!1};function If(M){if(!Ns.set){Ns.set=!0;for(let Ct of p)d[Ct].group.visible=!1;u.diorama.visible=!0,g.intensity=.55,g.color.set(8030384),n.fog.density=.006,n.fog.color.set(329486),n.background.set(131848),E.visible=!1,b.visible=!1,R.visible=!1}Ns.a+=M*.08,t.fov!==32&&(t.fov=32,t.updateProjectionMatrix());let A=t.aspect>1.2,D=Math.tan(t.fov*Math.PI/360),O=Math.max(17/D,24/(D*t.aspect)),X=Math.sin(Ns.a*2)*.14,lt=7+Math.sin(Ns.a*1.3)*1.2;t.position.set(Math.sin(X)*O+(A?6:2),lt+7,-Math.cos(X)*O),t.lookAt(A?6:2,lt,4),pt.copy(t.position),t.getWorldDirection(Ut);let gt=u.diorama.userData;gt.nagi.position.x=-5+Math.sin(f.t*.25)*4,gt.lightAt.set(gt.nagi.position.x-.1,3.4+1.3,3.2),y.position.copy(gt.lightAt),y.target.position.set(gt.nagi.position.x+4*Math.sign(Math.cos(f.t*.25)),3.5,3.4),y.intensity=30,m.intensity=0,x.intensity=0,ms-=M,ms<=0&&(ms=.5,Yh())}function Lf(){f.mode="walk",f.time=0,Ns.set=!1,u.diorama.visible=!1,ft(),f.tut={i:0,a:0,t:0},mt(4,40),l("start")}let Jh=0,$h=0,zo=0;function Df(M,A){let D=A.mx||0,O=A.mz||0,X=Math.hypot(D,O);X>1&&(D/=X,O/=X),f.running=!!A.run&&X>.3;let lt=f.running?Kd:wh,gt=-Math.sin(f.yaw),Ct=-Math.cos(f.yaw),Bt=Math.cos(f.yaw),Yt=-Math.sin(f.yaw),Wt={x:f.pos.x+(gt*O+Bt*D)*lt*M,z:f.pos.z+(Ct*O+Yt*D)*lt*M};In(Wt),f.pos.x=Wt.x,f.pos.z=Wt.z,f.moving=Math.min(1,Math.hypot(D,O)),f.bob+=f.moving*M*(f.running?13:9);let Ht=Math.floor(f.bob/Math.PI);Ht!==Jh&&(Jh=Ht,l("step",f.running?1:.6)),f.pos.y=We(f.pos.y,cn().heightAt(f.pos.x,f.pos.z),Math.min(1,M*14)),f.zone==="stairs"&&f.stage==="w1"&&f.pos.z>d.stairs.data.zt+.9&&_e()}function Nf(M,A={}){M=Math.min(M,.05),f.t+=M;for(let gt=f.queue.length-1;gt>=0;gt--)if(f.t>=f.queue[gt].t){let Ct=f.queue[gt];f.queue.splice(gt,1),Ct.fn()}if(vn(),f.mode==="title"){If(M);return}if(f.mode!=="end"&&f.mode!=="endcut"&&(f.time+=M),f.st+=M,["walk","hide","piano","cut","note"].includes(f.mode)&&!f.lockLook&&(f.yaw-=A.dYaw||0,f.pitch=Math.max(-1.35,Math.min(1.35,f.pitch-(A.dPitch||0))),f.mode==="hide"&&(f.yaw=Math.PI+Math.max(-.55,Math.min(.55,Si(f.yaw-Math.PI))),f.pitch=Math.max(-.4,Math.min(.3,f.pitch))),f.mode==="piano"&&(f.pitch=Math.max(-1.1,Math.min(.2,f.pitch)))),Af(M,A),f.mode==="fade"&&(f.fadeT+=M,f.fadeT>.85&&f.pending)){let gt=f.pending;f.pending=null,gt()}if(f.running=!1,f.mode==="walk"?Df(M,A):f.mode==="eyes"?wr(M,A):f.mode==="piano"?fs(M,A):f.mode==="hide"?(zo+=M,zo>.5&&(A.use||Math.hypot(A.mx||0,A.mz||0)>.6)&&(ve(),zo=0)):f.moving=We(f.moving,0,Math.min(1,M*8)),f.mode!=="hide"&&(zo=0),f.mode!=="eyes"&&(f.eyes=Math.max(0,f.eyes-M*1.5)),f.hide=We(f.hide,f.mode==="hide"?1:0,Math.min(1,M*6)),ee(M),le(M),Nt(M),hi(M),xf(M),vf(M),R.visible=f.zone==="yard",R.visible&&f.stage!=="w6"&&!f.flags.statueHome){let gt=d.yard.data.plinthTop;R.position.set(gt.x,gt.y-.04,gt.z),R.rotation.y=0}if(f.flags.fading&&(h.fade=Math.max(0,h.fade-M/3)),f.mode!=="endcut"&&f.mode!=="end"&&(L(M),h.moveK>.2&&E.visible)){let gt=Math.floor(f.t*(h.moveK>1.2?6.5:4.5));gt!==$h&&($h=gt,l("nstep",Math.max(.05,1-Ae(h.pos.x,h.pos.z,f.pos.x,f.pos.z)/14)))}if(f.mode==="endcut"||f.mode==="end")Tf(M);else{let gt;if(f.mode==="hide"&&f.hideAt?gt=Y.set(f.hideAt.hx,1.45,-1.12):f.mode==="piano"?gt=Y.set(Xi.x,1.4,Xi.z):gt=Y.set(f.pos.x,f.pos.y+$d+Math.sin(f.bob)*.035*f.moving,f.pos.z),f.eye.lerp(gt,Math.min(1,M*(f.mode==="walk"?16:6))),Lt.set(f.pitch,f.yaw,0,"YXZ"),t.quaternion.setFromEuler(Lt),pt.copy(f.eye),f.shake>0&&f.shakeOn){let Ct=f.shake*.05;pt.x+=(c()-.5)*Ct,pt.y+=(c()-.5)*Ct,pt.z+=(c()-.5)*Ct}t.position.copy(pt),Ut.set(0,0,-1).applyQuaternion(t.quaternion)}f.shake=Math.max(0,f.shake-M*1.4),f.flags.myLight&&f.mode!=="endcut"&&f.mode!=="end"&&(y.position.copy(pt).addScaledVector(Ut,.3).y-=.2,y.target.position.copy(pt).addScaledVector(Ut,5),y.intensity=44),Q>0&&E.visible?(Q-=M,E.userData.head.getWorldPosition(Mt),Y.copy(pt).addScaledVector(Ut,.4),Y.y-=.15,N.position.copy(Y).add(Mt).multiplyScalar(.5),N.lookAt(Mt),N.scale.set(1,1,Y.distanceTo(Mt)),N.material.opacity=Math.max(0,Q/1.2)*.45,N.visible=!0):N.visible=!1,ms-=M,ms<=0&&(ms=.4,Yh());let D=null;if(f.mode==="walk"){let gt=Yl();gt&&(D=qh(gt),A.use&&Jl(gt)),A.call&&it(),A.stow&&Vl()}else f.mode==="hide"?D=a().use.unhide:f.mode==="piano"&&(D=$t.hover>=0?a().use.key:null);i.prompt(D,f.mode==="piano"?"key":"use",!!D),f.flash=Math.max(0,f.flash-M*.9);let O=b.visible?Ae(st.pos.x,st.pos.z,f.pos.x,f.pos.z):99,X=R.visible&&!f.flags.statueHome?Ae(R.position.x,R.position.z,f.pos.x,f.pos.z):99,lt=b.visible&&(st.st==="chase"||st.st==="old");i.hud({mode:f.mode,stage:f.stage,held:f.held!==null,card:!!f.flags.card,canCall:f.mode==="walk"&&h.zone===f.zone&&!h.hidden&&h.mode!=="route"&&E.visible,tut:f.tut?{k:Mr[f.tut.i],i:Math.min(f.tut.i+1,Mr.length-1),n:Mr.length-1}:null,cold:f.cold,chase:lt}),l("update",{zone:f.zone,mode:f.mode,stage:f.stage,moving:f.moving,running:f.running,chase:lt,near:Math.max(Gi(1-O/14),Gi(1-X/10)),cold:f.cold,mirror:f.mirrorK,old:f.zone==="old"&&ye.on&&!ye.extended?1:0,eyes:f.eyes})}function Uf(){let M=b.visible?Ae(st.pos.x,st.pos.z,f.pos.x,f.pos.z):99,A=R.visible&&!f.flags.statueHome?Ae(R.position.x,R.position.z,f.pos.x,f.pos.z):99,D=b.visible&&(st.st==="chase"||st.st==="old");return{flash:f.flash,flashCol:f.flashCol,eyes:f.eyes,hide:f.hide,cold:f.cold,mirror:f.mirrorK,fear:Math.max(D?.5+.5*Gi(1-M/10):Gi(1-M/8)*.5,Gi(1-A/6)*.7),title:f.mode==="title"?1:0,end:f.mode==="endcut"||f.mode==="end"?1:0}}let Ff=()=>(f.running?4:0)+(b.visible&&(st.st==="chase"||st.st==="old")?3:0);function Of(){return a().cards.map((M,A)=>({name:A===7&&!f.cards[7]?M[2]:M[0],desc:f.cards[A]?M[1]:A===7?M[3]:a().ui.cardLocked,done:f.cards[A]}))}function Bf(){f.tut&&Mr[f.tut.i]==="card"&&Er()}return{S:f,step:Nf,start:Lf,hint:Wl,look:Uf,fov:Ff,cards:Of,cardOpened:Bf,closeNote:wf,debug:{Z:d,NG:h,MD:st,PZ:$t,W3:ct,W6:Ge,OLD:ye,RT:jt,NA:E,MO:b,STA:R,camPos:pt,camDir:Ut,spot:y,spot2:m,teleport(M,A,D,O){Pt(M,{x:A,z:D,yaw:O!=null?O:f.yaw})},aim(M,A,D){let O=M-f.eye.x,X=A-f.eye.y,lt=D-f.eye.z;f.yaw=Math.atan2(-O,-lt),f.pitch=Math.atan2(X,Math.hypot(O,lt))},findPath:(M,A,D,O,X)=>B(d[M],A,D,O,X),wallsOf:M=>ue(d[M]),seesYou:()=>se(),safeRun:Ot,patrolAt:U,startFinalCut:()=>Vh(),aimAt:Yl,targets:ql,usable:Xh,useThing:Jl,labelOf:qh,hintKey:Wh,use(M,A){let D=ql().find(O=>O.id===M&&(A===void 0||O.i===A));return D&&Jl(D),!!D},busy:()=>Fe(),lines:()=>Vt.length,setStage(M){f.mode="walk",f.tut=null,f.flags.card=!0,{intro:()=>ft(),w1go:()=>{Pt("hall",d.hall.arrive.start),k("hall",17.5,-6),kt()},w1:()=>{Pt("stairs",d.stairs.arrive.bottom),wt()},w2:()=>{Pt("f3",d.f3.arrive.westStairs),ht(0),li()},w3:()=>{Pt("f3",{x:-11.2,z:4.2,yaw:Math.PI}),f.flags.w2done=!0,k("f3",-13,5.1),It()},w4:()=>{Pt("f2",d.f2.arrive.fromAbove),Qe()},w4in:()=>{Pt("mirror",d.mirror.arrive.inside),f.flags.w4open=!0,ci()},w5:()=>{Pt("hall",d.hall.arrive.eastStairs),mt(4,45),Ln()},w6:()=>{Pt("yard",d.yard.arrive.fromHall),Oh()},w7:()=>{Pt("old",d.old.arrive.start),Bh()},end:()=>{Pt("room",d.room.arrive.in),Hh()}}[M]()}},skipTut:Rf,notePages:Gh,setRelax:M=>{f.relax=M},setShake:M=>{f.shakeOn=M},setQuality:M=>{f.quality=M,y.castShadow=M},stow:()=>Vl(),call:()=>it()}}var To={label:"NIGHT DIORAMA",no:"08"},L_="Wonderloom",Ph="sevenwonderstwo",dt=n=>document.querySelector(n),kl=new URLSearchParams(location.search),ai=(navigator.language||"en").toLowerCase().startsWith("ja")?"ja":"en";(kl.get("lang")==="ja"||kl.get("lang")==="en")&&(ai=kl.get("lang"));var wi=()=>Bd[ai],_n="ontouchstart"in window||!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches);document.body.classList.toggle("touch",_n);var Me={sens:1,fov:72,shake:!0,quality:_n?"low":"high",relax:!1};try{Object.assign(Me,JSON.parse(localStorage.getItem(Ph+".settings")||"{}"))}catch{}var Ao=()=>{try{localStorage.setItem(Ph+".settings",JSON.stringify(Me))}catch{}},Nn=dt("#scene"),Jn;try{if(Jn=new Cl({canvas:Nn,antialias:!_n,powerPreference:"high-performance"}),!Jn.getContext())throw new Error("no webgl")}catch(n){throw dt("#title .card").innerHTML=`<h1>${wi().title}</h1><p>${wi().noWebgl}</p><p class="webgl-fix">${wi().noWebglFix}</p>`,dt("#title").classList.add("show"),n}Jn.toneMapping=Ss;Jn.toneMappingExposure=1.08;Jn.outputColorSpace=dn;Jn.shadowMap.enabled=!0;Jn.shadowMap.type=za;var of=new Hr,bi=new fn(Me.fov,1,.05,300),$n=new Fl,Cs=new Dl(Jn);Cs.addPass(new Nl(of,bi));var Ih=new _r(new Xt(256,256),.7,.5,.66);Cs.addPass(Ih);var Lh=new xr({uniforms:{tDiffuse:{value:null},uTime:{value:0},uEyes:{value:0},uHide:{value:0},uCold:{value:0},uMirror:{value:0},uFear:{value:0},uTitle:{value:0},uEnd:{value:0},uFlash:{value:0},uFlashCol:{value:new zt(1,1,1)},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uEyes, uHide, uCold, uMirror, uFear, uTitle, uEnd, uFlash, uAspect; uniform vec3 uFlashCol; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv; vec2 d = uv - 0.5; d.x *= uAspect; float r = length(d);
      // the mirror school: the picture breathes a little sideways
      uv.x += sin(uv.y * 18.0 + uTime * 1.7) * 0.0016 * uMirror;
      vec3 c = texture2D(tDiffuse, uv).rgb;
      float ca = 0.0010 + uFear * 0.0035 + uMirror * 0.002;
      c.r = mix(c.r, texture2D(tDiffuse, uv + (uv - 0.5) * ca).r, 0.7);
      c.b = mix(c.b, texture2D(tDiffuse, uv - (uv - 0.5) * ca).b, 0.7);
      float g = dot(c, vec3(0.3, 0.59, 0.11));
      // mirror: a green-blue glass cast; cold: the colour drains and frost creeps in from the edges
      c = mix(c, vec3(g * 0.78, g * 1.0, g * 1.05) + c * 0.15, uMirror * 0.55);
      c = mix(c, vec3(g * 0.8, g * 0.92, g * 1.18), uCold * 0.7);
      float frost = smoothstep(0.42, 0.95, r + (h(floor(vUv * vec2(90.0, 60.0))) - 0.5) * 0.12) * uCold;
      c = mix(c, vec3(0.72, 0.84, 1.0), frost * 0.55);
      // fear: the dark closes in from the edge
      float vig = smoothstep(0.98 - uFear * 0.38, 0.2, r);
      c *= mix(1.0, vig, 0.5 + uFear * 0.35);
      // the end: a warm, faded print
      c = mix(c, vec3(g * 1.08, g * 0.98, g * 0.84) * 1.04, uEnd * 0.55);
      c = mix(c, c * vec3(1.03, 1.0, 1.08), uTitle * 0.3);
      // the cleaning cupboard: three slits of light
      float sl = step(0.5, fract(vUv.y * 4.0 + 0.25)) * smoothstep(0.62, 0.3, abs(vUv.y - 0.5)) * smoothstep(0.5, 0.2, abs(vUv.x - 0.5));
      float slit = smoothstep(0.38, 0.62, fract(vUv.y * 9.0)) * smoothstep(0.95, 0.68, fract(vUv.y * 9.0));
      c *= mix(1.0, slit * smoothstep(0.34, 0.16, abs(vUv.y - 0.5)) * smoothstep(0.5, 0.28, abs(vUv.x - 0.5)) * 1.15 + sl * 0.0, uHide);
      // eyes shut on the stairs: through your eyelids, a faint warm glow
      vec3 lid = vec3(0.05, 0.012, 0.01) * (0.7 + 0.3 * sin(uTime * 1.3)) * (1.0 - r);
      c = mix(c, lid, uEyes * 0.97);
      // grain
      c += (h(vUv * vec2(1213.9, 787.2) + fract(uTime * 7.0)) - 0.5) * (0.028 + uFear * 0.02 + uEnd * 0.02);
      c = mix(c, uFlashCol, uFlash);
      gl_FragColor = vec4(c, 1.0);
    }`});Cs.addPass(Lh);Cs.addPass(new Ul);var bo=dt("#line"),Hl=dt("#msg"),jd=null,Zd=null,tf=null,Th=0,ef=new zt(1,1,1);function af(n,t=8e3){dt("#msgText").textContent=n,Hl.classList.add("show"),clearTimeout(Zd),Zd=setTimeout(()=>Hl.classList.remove("show"),t)}var Ti=null,Eo=0,D_={isTouch:_n,line(n,t,e){if(clearTimeout(jd),!n||t==="none"){bo.classList.remove("show");return}bo.className=t,dt("#lineWho").textContent=wi().who[t]||"",dt("#lineText").textContent=n,bo.offsetWidth,bo.classList.add("show"),jd=setTimeout(()=>bo.classList.remove("show"),e||3e3)},toast(n,t){let e=dt("#toast");e.querySelector("small").textContent=n,e.querySelector("b").textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),clearTimeout(tf),tf=setTimeout(()=>e.classList.remove("show"),3400)},fade(n){dt("#fade").classList.toggle("show",n)},prompt(n,t,e){dt("#cross").classList.toggle("aim",!!e),document.body.classList.toggle("canuse",!!n&&t==="use");let i=dt("#prompt");if(!n){i.classList.remove("show");return}let s=(t==="use"&&!_n?"[E] ":"")+n;i.textContent!==s&&(i.textContent=s),i.classList.add("show")},hud:n=>U_(n),notebook(n){Ti=n,Eo=0,document.pointerLockElement&&document.exitPointerLock(),document.body.classList.add("noting"),Dh(),dt("#note").classList.add("show")},ending:n=>setTimeout(()=>cf(n),300)};function Dh(){let n=Ti[Eo],t=wi();dt("#note .pg").classList.toggle("yours",!!n.yours),dt("#noteDate").textContent=n.date,dt("#noteLines").innerHTML="";for(let i of n.lines){let s=document.createElement("li");s.textContent=i,dt("#noteLines").appendChild(s)}dt("#noteNext").textContent=Eo<Ti.length-1?t.ui.noteNext:t.ui.noteClose}dt("#noteNext").addEventListener("click",()=>{if(Ti){if(Eo<Ti.length-1){Eo++,$n.page&&$n.page(),Dh();return}dt("#note").classList.remove("show"),document.body.classList.remove("noting"),Ti=null,Ne.closeNote(),_n||Wi()}});async function N_(){if(!document.fonts||!document.fonts.load)return;let n=['400 32px "Klee One"','600 32px "Klee One"','400 32px "BIZ UDPGothic"','700 32px "BIZ UDPGothic"','400 32px "Yuji Syuku"'];try{await Promise.race([Promise.all(n.map(t=>document.fonts.load(t,"\u4E03\u4E0D\u601D\u8B70\u3042A"))),new Promise(t=>setTimeout(t,3500))])}catch{}}var Ne=null,wo={};function U_(n){let t=wi(),e=document.body.classList;e.toggle("hascard",!!n.card),e.toggle("held",!!n.held),e.toggle("cancall",!!n.canCall),e.toggle("eyes",n.mode==="eyes"),e.toggle("chase",!!n.chase),e.toggle("tut",!!n.tut);let i=Ne.cards().map(r=>r.done?1:0).join("")+ai;i!==wo.cs&&(wo.cs=i,dt("#cardBtn i").innerHTML=Ne.cards().map(r=>`<b class="${r.done?"on":""}"></b>`).join(""),dt("#cardBtn span").innerHTML=t.btn.card+(_n?"":"<kbd>Tab</kbd>"));let s=n.tut?`${n.tut.k}|${n.tut.i}|${ai}`:"";if(s!==wo.tk&&(wo.tk=s,n.tut)){let r=t.tut,o=n.tut.k==="done";dt("#tutLabel").textContent=o?r.label:`${r.label}  ${n.tut.i}/${n.tut.n}`,dt("#tutText").textContent=r[n.tut.k][_n?1:0],dt("#tutSkip").textContent=_n?r.skip:r.skipKey,dt("#tutSkip").style.visibility=o?"hidden":"visible",dt("#tutDots").innerHTML=Array.from({length:n.tut.n},(l,c)=>`<i class="${c<n.tut.i?"on":""}"></i>`).join("");let a=dt("#tut");a.classList.remove("flash"),a.offsetWidth,a.classList.add("flash")}}function lf(){if(!Vn||Ro||Ti)return;let n=wi();dt("#cardsTitle").textContent=n.ui.cardsTitle,dt("#cardList").innerHTML=Ne.cards().map(e=>`<li class="${e.done?"done":""}"><b></b><span></span></li>`).join("");let t=dt("#cardList").querySelectorAll("li");Ne.cards().forEach((e,i)=>{t[i].querySelector("b").textContent=e.name,t[i].querySelector("span").textContent=e.desc}),dt("#cardsClose").textContent=n.close,dt("#cards").classList.add("show"),$n.paper&&$n.paper(),Ne.cardOpened()}function Gl(){dt("#cards").classList.remove("show")}var Ch=()=>dt("#cards").classList.contains("show");function F_(n){let t=Math.floor(n/60),e=Math.floor(n%60);return`${t}:${String(e).padStart(2,"0")}`}var nf=null;function cf(n){nf=n;try{localStorage.setItem(Ph+".cleared","1")}catch{}document.pointerLockElement&&document.exitPointerLock();let t=wi(),e=t.ending,i=[n.retries===0&&!Me.relax&&e.noRetry].filter(Boolean),s=dt("#ending");s.innerHTML=`
    <div class="card">
      <div class="series">${To.label} ${To.no}</div>
      <h2></h2>
      <div class="lines"></div>
      <div class="stats">
        <span>${e.time}<b>${F_(n.time)}</b></span><span>${e.retries}<b>${n.retries}</b></span>
        <span>${e.calls}<b>${n.calls}</b></span><span>${e.said}<b>${n.lines}</b></span><span>${e.pages}<b>${n.pages}/3</b></span>
      </div>
      ${i.length?`<div class="badges">${i.map(o=>`<span>${o}</span>`).join("")}</div>`:""}
      <p class="support"></p>
      <p class="dim small prev"></p>
      <p class="credit"></p>
      <div class="row"><button id="againBtn" class="primary"></button><button id="endLang"></button></div>
    </div>`,s.querySelector("h2").textContent=e.title;let r=s.querySelector(".lines");for(let o of e.lines){let a=document.createElement("p");a.textContent=o,r.appendChild(a)}s.querySelector(".support").textContent=e.support,s.querySelector(".prev").textContent=e.prev,s.querySelector(".credit").textContent=`${t.title} \xB7 ${L_} \xB7 Made with three.js`,dt("#againBtn").textContent=e.again,dt("#endLang").textContent=t.langBtn,s.classList.add("show"),Ro=!0,document.body.classList.remove("playing"),dt("#againBtn").addEventListener("click",()=>location.reload()),dt("#endLang").addEventListener("click",()=>{ai=ai==="ja"?"en":"ja",ds(),cf(nf)})}function ds(){let n=wi();document.documentElement.lang=ai,document.title=n.title+" \xB7 "+To.label,document.querySelectorAll(".series").forEach(t=>{t.textContent=`${To.label} ${To.no}`}),dt("#tTitle").textContent=n.title,dt("#tEn").textContent=n.titleEn,document.body.classList.toggle("en",ai==="en"),dt("#tSub").textContent=n.subtitle,dt("#tPlay").textContent=n.playtime,dt("#tCtrl").textContent=_n?n.controlsTouch:n.controlsPC,dt("#startBtn").textContent=n.start,dt("#langBtn").textContent=n.langBtn,dt("#langBtn2").textContent=n.langBtn,dt("#hintBtn").textContent=n.hintBtn,dt("#setBtn").textContent=n.settings,dt("#soundBtn").textContent=n.sound+($n.muted?" \xD7":""),dt("#pauseText").textContent=n.clickToPlay,dt("#useBtn").textContent=n.btn.use,dt("#callBtn").innerHTML=(_n?"":"<kbd>Q</kbd>")+n.btn.call,dt("#stowBtn").innerHTML=(_n?"":"<kbd>G</kbd>")+n.btn.stow,dt("#relaxLabel").textContent=n.relax,dt("#relaxBtn").textContent=Me.relax?n.on:n.off,dt("#sensLabel").textContent=n.sens,dt("#fovLabel").textContent=n.fov,dt("#shakeLabel").textContent=n.shake,dt("#qLabel").textContent=n.quality,dt("#shakeBtn").textContent=Me.shake?n.on:n.off,dt("#qBtn").textContent=Me.quality==="high"?n.qHigh:n.qLow,dt("#setTitle").textContent=n.settings,dt("#closeSet").textContent=n.close,Ti&&Dh(),wo={}}function Nh(){let n=Me.quality==="high";Jn.setPixelRatio(Math.min(window.devicePixelRatio||1,n?2:1)),Jn.shadowMap.enabled=n,Ih.strength=n?.7:.55,Ne&&Ne.setQuality(n),pf()}var Ps=new Set,Xe={dYaw:0,dPitch:0,use:!1,call:!1,stow:!1},Pn={id:null,mx:0,mz:0,mag:0},Vn=!1,Ro=!1,br=!1,Uh=()=>Ch()||!!Ti||dt("#settings").classList.contains("show");window.addEventListener("keydown",n=>{if(!Vn)return;let t=n.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t)&&n.preventDefault(),n.repeat){Ps.add(t);return}if(t==="Tab"){Ch()?(Gl(),Wi()):lf();return}if(Ch()){(t==="Escape"||t==="KeyE"||t==="Enter"||t==="Space")&&(Gl(),Wi());return}if(Ti){(t==="KeyE"||t==="Enter"||t==="Space")&&dt("#noteNext").click();return}Ps.add(t),(t==="KeyE"||t==="Enter"||t==="Space")&&(Xe.use=!0),t==="KeyQ"&&(Xe.call=!0),t==="KeyG"&&(Xe.stow=!0),t==="KeyX"&&Ne.skipTut(),t==="KeyH"&&af(Ne.hint())});window.addEventListener("keyup",n=>{Ps.delete(n.code)});window.addEventListener("blur",()=>{Ps.clear()});var sf=()=>.0022*Me.sens,Co=!("requestPointerLock"in Nn);document.addEventListener("mousemove",n=>{!Vn||Uh()||document.pointerLockElement!==Nn&&!(Co&&n.buttons)||(Xe.dYaw+=n.movementX*sf(),Xe.dPitch+=n.movementY*sf())});document.addEventListener("pointerlockerror",()=>{Co=!0,br=!1,dt("#pause").classList.remove("show")});Nn.addEventListener("mousedown",n=>{if(!(!Vn||_n)){if(document.pointerLockElement!==Nn&&!Co){Wi();return}n.button===0&&(Xe.use=!0)}});Nn.addEventListener("contextmenu",n=>n.preventDefault());function Wi(){if(!(_n||Co||!Vn||Ro))try{let n=Nn.requestPointerLock({unadjustedMovement:!1});n&&n.catch&&n.catch(()=>Nn.requestPointerLock())}catch{Nn.requestPointerLock()}}document.addEventListener("pointerlockchange",()=>{_n||(br=Vn&&!Ro&&!Co&&document.pointerLockElement!==Nn&&!Uh(),dt("#pause").classList.toggle("show",br),br&&Ps.clear())});dt("#pause").addEventListener("click",()=>{Wi()});var zl=56,Eh=.12,Fh=new Map,us=dt("#stick"),hf=dt("#knob");function O_(){let n=us.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+n.height/2}}function uf(n){let t=O_(),e=n.clientX-t.x,i=n.clientY-t.y,s=Math.hypot(e,i);s>zl&&(e*=zl/s,i*=zl/s);let r=Math.min(1,s/zl),o=r<Eh?0:Math.pow((r-Eh)/(1-Eh),1.2),a=Math.atan2(i,e);Pn.mx=Math.cos(a)*o,Pn.mz=-Math.sin(a)*o,Pn.mag=o,hf.style.transform=`translate(${e}px, ${i}px)`,us.classList.toggle("run",o>.93)}function B_(){Pn.id=null,Pn.mx=0,Pn.mz=0,Pn.mag=0,hf.style.transform="",us.classList.remove("on","run")}us.addEventListener("touchstart",n=>{if(n.preventDefault(),n.stopPropagation(),!Vn||Pn.id!==null)return;let t=n.changedTouches[0];Pn.id=t.identifier,us.classList.add("on"),uf(t)},{passive:!1});us.addEventListener("touchmove",n=>{n.preventDefault(),n.stopPropagation();for(let t of n.changedTouches)t.identifier===Pn.id&&uf(t)},{passive:!1});var df=n=>{for(let t of n.changedTouches)t.identifier===Pn.id&&B_()};us.addEventListener("touchend",df);us.addEventListener("touchcancel",df);Nn.addEventListener("touchstart",n=>{if(Vn){for(let t of n.changedTouches)Fh.set(t.identifier,{x:t.clientX,y:t.clientY});n.preventDefault()}},{passive:!1});Nn.addEventListener("touchmove",n=>{if(Vn){for(let t of n.changedTouches){let e=Fh.get(t.identifier);e&&(Xe.dYaw+=(t.clientX-e.x)*.0058*Me.sens,Xe.dPitch+=(t.clientY-e.y)*.0058*Me.sens,e.x=t.clientX,e.y=t.clientY)}n.preventDefault()}},{passive:!1});var ff=n=>{for(let t of n.changedTouches)Fh.delete(t.identifier)};Nn.addEventListener("touchend",ff);Nn.addEventListener("touchcancel",ff);var Po=(n,t)=>{let e=dt(n);e.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),t(),e.classList.add("down")},{passive:!1}),e.addEventListener("touchend",i=>{i.preventDefault(),e.classList.remove("down")}),e.addEventListener("touchcancel",()=>{e.classList.remove("down")}),e.addEventListener("mousedown",i=>{i.stopPropagation(),i.preventDefault(),t()})};Po("#useBtn",()=>{Xe.use=!0});Po("#callBtn",()=>{Xe.call=!0});Po("#stowBtn",()=>{Xe.stow=!0});Po("#tutSkip",()=>{$n.click(),Ne.skipTut()});Po("#cardBtn",()=>{$n.click(),lf()});dt("#cardsClose").addEventListener("click",()=>{Gl(),Wi()});dt("#cards").addEventListener("click",n=>{n.target.id==="cards"&&(Gl(),Wi())});dt("#startBtn").addEventListener("click",()=>{$n.init(),dt("#title").classList.remove("show"),document.body.classList.add("playing"),Vn=!0,Ne.start(),bi.fov=Me.fov,bi.updateProjectionMatrix(),Wi()});dt("#langBtn").addEventListener("click",()=>{let n=new URL(location.href);n.searchParams.set("lang",ai==="ja"?"en":"ja"),location.replace(n.toString())});dt("#langBtn2").addEventListener("click",n=>{n.stopPropagation(),ai=ai==="ja"?"en":"ja",ds()});dt("#hintBtn").addEventListener("click",n=>{n.stopPropagation(),$n.click(),af(Ne.hint())});dt("#soundBtn").addEventListener("click",n=>{n.stopPropagation(),$n.setMuted(!$n.muted),ds()});dt("#setBtn").addEventListener("click",n=>{n.stopPropagation(),document.pointerLockElement&&document.exitPointerLock(),dt("#settings").classList.add("show"),dt("#pause").classList.remove("show")});dt("#tSet").addEventListener("click",()=>{dt("#settings").classList.add("show")});dt("#closeSet").addEventListener("click",()=>{dt("#settings").classList.remove("show"),Vn&&!Ro&&(_n?br=!1:Wi())});dt("#sens").value=Me.sens;dt("#fov").value=Me.fov;dt("#sens").addEventListener("input",n=>{Me.sens=+n.target.value,Ao()});dt("#fov").addEventListener("input",n=>{Me.fov=+n.target.value,Ao()});dt("#relaxBtn").addEventListener("click",()=>{Me.relax=!Me.relax,Ne.setRelax(Me.relax),Ao(),ds()});dt("#shakeBtn").addEventListener("click",()=>{Me.shake=!Me.shake,Ne.setShake(Me.shake),Ao(),ds()});dt("#qBtn").addEventListener("click",()=>{Me.quality=Me.quality==="high"?"low":"high",Ao(),Nh(),ds()});Hl.addEventListener("click",()=>Hl.classList.remove("show"));document.addEventListener("visibilitychange",()=>{document.hidden&&Ps.clear()});function pf(){let n=window.innerWidth,t=window.innerHeight;Jn.setSize(n,t,!1),Cs.setSize(n,t),Cs.setPixelRatio(Jn.getPixelRatio()),Ih.resolution.set(n/2,t/2),bi.aspect=n/t,bi.updateProjectionMatrix(),Lh.uniforms.uAspect.value=n/t}window.addEventListener("resize",pf);var rf=performance.now(),Ah=0,Rh=60;function mf(n){let t=Math.min(.05,(n-rf)/1e3);if(rf=n,Rh=Rh*.95+1/Math.max(t,.001)*.05,Vn&&Me.quality==="high"&&Rh<38?(Ah+=t,Ah>4&&(Me.quality="low",Nh(),ds())):Ah=0,Vn&&!br&&!Uh()){let o=u=>Ps.has(u),a=(o("KeyW")||o("ArrowUp")?1:0)-(o("KeyS")||o("ArrowDown")?1:0),l=(o("KeyD")||o("ArrowRight")?1:0)-(o("KeyA")||o("ArrowLeft")?1:0),c=o("ShiftLeft")||o("ShiftRight");Pn.id!==null&&(a=Pn.mz,l=Pn.mx,c=Pn.mag>.93),Ne.step(t,{mx:l,mz:a,run:c,dYaw:Xe.dYaw,dPitch:Xe.dPitch,use:Xe.use,call:Xe.call,stow:Xe.stow})}else Ne.step(t,{});Xe.dYaw=0,Xe.dPitch=0,Xe.use=!1,Xe.call=!1,Xe.stow=!1;let e=Ne.S.mode;if(e!=="title"&&e!=="end"&&e!=="endcut"){let o=Me.fov+(Me.shake?Ne.fov():Ne.fov()*.4);Math.abs(bi.fov-o)>.05&&(bi.fov+=(o-bi.fov)*Math.min(1,t*4),bi.updateProjectionMatrix())}let i=Ne.look(),s=Lh.uniforms;s.uTime.value=n/1e3%100,i.flash>Th&&ef.copy(i.flashCol),Th=i.flash,s.uFlash.value=Math.min(.85,Th),s.uFlashCol.value.copy(ef);let r=(o,a,l)=>o+(a-o)*Math.min(1,t*l);s.uEyes.value=i.eyes,s.uHide.value=i.hide,s.uCold.value=r(s.uCold.value,i.cold,3),s.uMirror.value=i.mirror,s.uFear.value=r(s.uFear.value,i.fear,2.5),s.uTitle.value=r(s.uTitle.value,i.title,2),s.uEnd.value=r(s.uEnd.value,i.end,.6),Cs.render(),requestAnimationFrame(mf)}N_().then(()=>{Ne=Qd({scene:of,camera:bi,sfx:$n,ui:D_,text:wi,lowSpec:_n}),Ne.setShake(Me.shake),Ne.setRelax(Me.relax),kl.has("debug")&&(window.__game=Ne),ds(),Nh(),dt("#title").classList.add("show"),requestAnimationFrame(mf)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
