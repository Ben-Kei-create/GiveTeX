(()=>{var lu=0,wc=1,cu=2;var Kr=1,hu=2,ir=3,Jn=0,gn=1,xn=2,Si=0,sr=1,wi=2,Tc=3,Ec=4,uu=5;var fs=100,du=101,fu=102,pu=103,mu=104,gu=200,xu=201,_u=202,yu=203,Ac=204,Cc=205,vu=206,bu=207,Mu=208,Su=209,wu=210,Tu=211,Eu=212,Au=213,Cu=214,so=0,ro=1,ao=2,Gs=3,oo=4,lo=5,co=6,ho=7,Rc=0,Ru=1,Iu=2,oi=0,jr=1,Qr=2,ea=3,ps=4,ta=5,na=6,ia=7;var Ic=300,ms=301,rr=302,Bo=303,ko=304,Vs=1e3,si=1001,uo=1002,qt=1003,Pu=1004;var sa=1005;var Qt=1006,Fo=1007;var Kn=1008;var Tn=1009,Pc=1010,Lc=1011,ar=1012,zo=1013,jn=1014,Qn=1015,en=1016,Ho=1017,Go=1018,gs=1020,Nc=35902,Dc=35899,Uc=1021,Oc=1022,ei=1023,bi=1026,Ti=1027,Bc=1028,Vo=1029,qi=1030,Wo=1031;var Xo=1033,ra=33776,aa=33777,oa=33778,la=33779,qo=35840,Yo=35841,$o=35842,Zo=35843,Jo=36196,Ko=37492,jo=37496,Qo=37488,el=37489,ca=37490,tl=37491,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,xl=36494,_l=36495,yl=36283,vl=36284,ha=36285,bl=36286;var Ar=2300,fo=2301,no=2302,mc=2303,gc=2400,xc=2401,_c=2402;var Lu=3200;var Ml=0,Nu=1,Ei="",Kt="srgb",Cr="srgb-linear",Rr="linear",it="srgb";var io=7680;var Du=519,Uu=512,Ou=513,Bu=514,kc=515,ku=516,Fu=517,Fc=518,zc=519,zu=35044;var Hc="300 es",kn=2e3,Ws=2001;function yf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hu(){let n=Ir("canvas");return n.style.display="block",n}var Nh={},Xs=null;function Gc(...n){let e="THREE."+n.shift();Xs?Xs("log",e,...n):console.log(e,...n)}function Gu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Be(...n){n=Gu(n);let e="THREE."+n.shift();if(Xs)Xs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=Gu(n);let e="THREE."+n.shift();if(Xs)Xs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Er(...n){let e=n.join(" ");e in Nh||(Nh[e]=!0,Be(...n))}function Vu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Wu={[so]:so,[ao]:co,[oo]:oo,[Gs]:lo,[ro]:ro,[co]:ao,[ho]:ho,[lo]:Gs},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,Pr=180/Math.PI;function ua(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function bf(n,e){return(n%e+e)%e}function Yl(n,e,t){return(1-t)*n+t*e}function Xu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mf(n,e){if(e.constructor===Float32Array)return n;let t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Sf(n,e){if(e.constructor===Float32Array)return n;let t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var $c=class $c{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var De=$c,Fn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],p=r[a+0],h=r[a+1],f=r[a+2],x=r[a+3];if(d!==x||l!==p||c!==h||u!==f){let m=l*p+c*h+u*f+d*x;m<0&&(p=-p,h=-h,f=-f,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+p*o,c=c*g+h*o,u=u*g+f*o,d=d*g+x*o}else{l=l*g+p*o,c=c*g+h*o,u=u*g+f*o,d=d*g+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],p=r[a+1],h=r[a+2],f=r[a+3];return e[t]=o*f+u*d+l*h-c*p,e[t+1]=l*f+u*p+c*d-o*h,e[t+2]=c*f+u*h+o*p-l*d,e[t+3]=u*f-o*d-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),p=l(i/2),h=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=p*u*d+c*h*f,this._y=c*h*d-p*u*f,this._z=c*u*f+p*h*d,this._w=c*u*d-p*h*f;break;case"YXZ":this._x=p*u*d+c*h*f,this._y=c*h*d-p*u*f,this._z=c*u*f-p*h*d,this._w=c*u*d+p*h*f;break;case"ZXY":this._x=p*u*d-c*h*f,this._y=c*h*d+p*u*f,this._z=c*u*f+p*h*d,this._w=c*u*d-p*h*f;break;case"ZYX":this._x=p*u*d-c*h*f,this._y=c*h*d+p*u*f,this._z=c*u*f-p*h*d,this._w=c*u*d+p*h*f;break;case"YZX":this._x=p*u*d+c*h*f,this._y=c*h*d+p*u*f,this._z=c*u*f-p*h*d,this._w=c*u*d-p*h*f;break;case"XZY":this._x=p*u*d-c*h*f,this._y=c*h*d-p*u*f,this._z=c*u*f+p*h*d,this._w=c*u*d+p*h*f;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=i+o+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zc=class Zc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zc.prototype.isVector3=!0;var B=Zc,$l=new B,Dh=new Fn,Jc=class Jc{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],h=i[5],f=i[8],x=s[0],m=s[3],g=s[6],y=s[1],w=s[4],b=s[7],E=s[2],T=s[5],_=s[8];return r[0]=a*x+o*y+l*E,r[3]=a*m+o*w+l*T,r[6]=a*g+o*b+l*_,r[1]=c*x+u*y+d*E,r[4]=c*m+u*w+d*T,r[7]=c*g+u*b+d*_,r[2]=p*x+h*y+f*E,r[5]=p*m+h*w+f*T,r[8]=p*g+h*b+f*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,p=o*l-u*r,h=c*r-a*l,f=t*d+i*p+s*h;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=p*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jc.prototype.isMatrix3=!0;var He=Jc,Zl=new He,Uh=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){let n={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cr]:{primaries:e,whitePoint:i,transfer:Rr,toXYZ:Uh,fromXYZ:Oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Uh,fromXYZ:Oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}var Ze=wf();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cs,po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cs===void 0&&(Cs=Ir("canvas")),Cs.width=e.width,Cs.height=e.height;let s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Cs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tf=0,qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ua(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?po.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Ef=0,Kl=new B,pn=class n extends ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,s=si,r=Qt,a=Kn,o=ei,l=Tn,c=n.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ua(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Ic;pn.DEFAULT_ANISOTROPY=1;var Kc=class Kc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],h=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(h+1)/2,E=(g+1)/2,T=(u+p)/4,_=(d+x)/4,S=(f+m)/4;return w>b&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=_/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(d-x)/y,this.z=(p-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kc.prototype.isVector4=!0;var yt=Kc,mo=class extends ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends mo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Lr=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oo=class Oo{constructor(e,t,i,s,r,a,o,l,c,u,d,p,h,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,p,h,f,x,m)}set(e,t,i,s,r,a,o,l,c,u,d,p,h,f,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=p,g[3]=h,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=a*u,h=a*d,f=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+f*c,t[5]=p-x*c,t[9]=-o*l,t[2]=x-p*c,t[6]=f+h*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*u,h=l*d,f=c*u,x=c*d;t[0]=p+x*o,t[4]=f*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-f,t[6]=x+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*u,h=l*d,f=c*u,x=c*d;t[0]=p-x*o,t[4]=-a*d,t[8]=f+h*o,t[1]=h+f*o,t[5]=a*u,t[9]=x-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*u,h=a*d,f=o*u,x=o*d;t[0]=l*u,t[4]=f*c-h,t[8]=p*c+x,t[1]=l*d,t[5]=x*c+p,t[9]=h*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,h=a*c,f=o*l,x=o*c;t[0]=l*u,t[4]=x-p*d,t[8]=f*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+f,t[10]=p-x*d}else if(e.order==="XZY"){let p=a*l,h=a*c,f=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+x,t[5]=a*u,t[9]=h*d-f,t[2]=f*d-h,t[6]=o*u,t[10]=x*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Af,e,Cf)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ni.crossVectors(i,Rn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ni.crossVectors(i,Rn)),Ni.normalize(),La.crossVectors(Rn,Ni),s[0]=Ni.x,s[4]=La.x,s[8]=Rn.x,s[1]=Ni.y,s[5]=La.y,s[9]=Rn.y,s[2]=Ni.z,s[6]=La.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],h=i[13],f=i[2],x=i[6],m=i[10],g=i[14],y=i[3],w=i[7],b=i[11],E=i[15],T=s[0],_=s[4],S=s[8],U=s[12],C=s[1],N=s[5],O=s[9],H=s[13],I=s[2],W=s[6],$=s[10],X=s[14],ae=s[3],q=s[7],re=s[11],le=s[15];return r[0]=a*T+o*C+l*I+c*ae,r[4]=a*_+o*N+l*W+c*q,r[8]=a*S+o*O+l*$+c*re,r[12]=a*U+o*H+l*X+c*le,r[1]=u*T+d*C+p*I+h*ae,r[5]=u*_+d*N+p*W+h*q,r[9]=u*S+d*O+p*$+h*re,r[13]=u*U+d*H+p*X+h*le,r[2]=f*T+x*C+m*I+g*ae,r[6]=f*_+x*N+m*W+g*q,r[10]=f*S+x*O+m*$+g*re,r[14]=f*U+x*H+m*X+g*le,r[3]=y*T+w*C+b*I+E*ae,r[7]=y*_+w*N+b*W+E*q,r[11]=y*S+w*O+b*$+E*re,r[15]=y*U+w*H+b*X+E*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],h=e[14],f=e[3],x=e[7],m=e[11],g=e[15],y=l*h-c*p,w=o*h-c*d,b=o*p-l*d,E=a*h-c*u,T=a*p-l*u,_=a*d-o*u;return t*(x*y-m*w+g*b)-i*(f*y-m*E+g*T)+s*(f*w-x*E+g*_)-r*(f*b-x*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],h=e[11],f=e[12],x=e[13],m=e[14],g=e[15],y=t*o-i*a,w=t*l-s*a,b=t*c-r*a,E=i*l-s*o,T=i*c-r*o,_=s*c-r*l,S=u*x-d*f,U=u*m-p*f,C=u*g-h*f,N=d*m-p*x,O=d*g-h*x,H=p*g-h*m,I=y*H-w*O+b*N+E*C-T*U+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/I;return e[0]=(o*H-l*O+c*N)*W,e[1]=(s*O-i*H-r*N)*W,e[2]=(x*_-m*T+g*E)*W,e[3]=(p*T-d*_-h*E)*W,e[4]=(l*C-a*H-c*U)*W,e[5]=(t*H-s*C+r*U)*W,e[6]=(m*b-f*_-g*w)*W,e[7]=(u*_-p*b+h*w)*W,e[8]=(a*O-o*C+c*S)*W,e[9]=(i*C-t*O-r*S)*W,e[10]=(f*T-x*b+g*y)*W,e[11]=(d*b-u*T-h*y)*W,e[12]=(o*U-a*N-l*S)*W,e[13]=(t*N-i*U+s*S)*W,e[14]=(x*w-f*E-m*y)*W,e[15]=(u*E-d*w+p*y)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,p=r*c,h=r*u,f=r*d,x=a*u,m=a*d,g=o*d,y=l*c,w=l*u,b=l*d,E=i.x,T=i.y,_=i.z;return s[0]=(1-(x+g))*E,s[1]=(h+b)*E,s[2]=(f-w)*E,s[3]=0,s[4]=(h-b)*T,s[5]=(1-(p+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(f+w)*_,s[9]=(m-y)*_,s[10]=(1-(p+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),l=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,u=1/o,d=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=kn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),p=(t+e)/(t-e),h=(i+s)/(i-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===kn)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ws)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=kn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),p=-(t+e)/(t-e),h=-(i+s)/(i-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===kn)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ws)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Oo.prototype.isMatrix4=!0;var lt=Oo,Rs=new B,Xn=new lt,Af=new B(0,0,0),Cf=new B(1,1,1),Ni=new B,La=new B,Rn=new B,Bh=new lt,kh=new Fn,Zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rf=0,Fh=new B,Is=new Fn,mi=new lt,Na=new B,br=new B,If=new B,Pf=new Fn,zh=new B(1,0,0),Hh=new B(0,1,0),Gh=new B(0,0,1),Vh={type:"added"},Lf={type:"removed"},Ps={type:"childadded",child:null},jl={type:"childremoved",child:null},Yt=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Zn,i=new Fn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new He}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(Hh,e)}rotateZ(e){return this.rotateOnAxis(Gh,e)}translateOnAxis(e,t){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(Hh,e)}translateZ(e){return this.translateOnAxis(Gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Na.copy(e):Na.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(br,Na,this.up):mi.lookAt(Na,br,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(mi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lf),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,If),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),p=a(e.skeletons),h=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new B(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ot=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),h=.02,f=.005;c.inputState.pinching&&p>h+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=bf(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function i(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=qu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Ze.workingToColorSpace(on.copy(this),e),Math.round(Qe(on.r*255,0,255))*65536+Math.round(Qe(on.g*255,0,255))*256+Math.round(Qe(on.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(on.copy(this),t);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Kt){Ze.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,s=on.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Da);let i=Yl(Di.h,Da.h,t),s=Yl(Di.s,Da.s,t),r=Yl(Di.l,Da.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Pe;Pe.NAMES=qu;var Dr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ur=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new B,gi=new B,ec=new B,xi=new B,Ls=new B,Ns=new B,Wh=new B,tc=new B,nc=new B,ic=new B,sc=new yt,rc=new yt,ac=new yt,ki=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),gi.subVectors(i,t),ec.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(gi),l=qn.dot(ec),c=gi.dot(gi),u=gi.dot(ec),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,h=(c*l-o*u)*p,f=(a*u-o*l)*p;return r.set(1-h-f,f,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,i),ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),gi.subVectors(e,t),qn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),qn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,i),Ns.subVectors(r,i),tc.subVectors(e,i);let l=Ls.dot(tc),c=Ns.dot(tc);if(l<=0&&c<=0)return t.copy(i);nc.subVectors(e,s);let u=Ls.dot(nc),d=Ns.dot(nc);if(u>=0&&d<=u)return t.copy(s);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ls,a);ic.subVectors(e,r);let h=Ls.dot(ic),f=Ns.dot(ic);if(f>=0&&h<=f)return t.copy(r);let x=h*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Ns,o);let m=u*f-h*d;if(m<=0&&d-u>=0&&h-f>=0)return Wh.subVectors(r,s),o=(d-u)/(d-u+(h-f)),t.copy(s).addScaledVector(Wh,o);let g=1/(m+x+p);return a=x*g,o=p*g,t.copy(i).addScaledVector(Ls,a).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Oa.subVectors(this.max,Mr),Ds.subVectors(e.a,Mr),Us.subVectors(e.b,Mr),Os.subVectors(e.c,Mr),Ui.subVectors(Us,Ds),Oi.subVectors(Os,Us),rs.subVectors(Ds,Os);let t=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-rs.z,rs.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,rs.z,0,-rs.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-rs.y,rs.x,0];return!oc(t,Ds,Us,Os,Oa)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Ds,Us,Os,Oa))?!1:(Ba.crossVectors(Ui,Oi),t=[Ba.x,Ba.y,Ba.z],oc(t,Ds,Us,Os,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new B,new B,new B,new B,new B,new B,new B,new B],Yn=new B,Ua=new Fi,Ds=new B,Us=new B,Os=new B,Ui=new B,Oi=new B,rs=new B,Mr=new B,Oa=new B,Ba=new B,as=new B;function oc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){as.fromArray(n,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=e.dot(as),c=t.dot(as),u=i.dot(as);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Lt=new B,ka=new De,Df=0,wn=class extends ri{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zu,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sf(e,this.array)}};var Or=class extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Br=class extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var je=class extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Uf=new Fi,Sr=new B,lc=new B,zi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Uf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(lc)),this.expandByPoint(Sr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Of=0,Bn=new lt,cc=new Yt,Bs=new B,In=new Fi,wr=new Fi,Xt=new B,vt=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yf(e)?Br:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(In.min,wr.min),In.expandByPoint(Xt),Xt.addVectors(In.max,wr.max),In.expandByPoint(Xt)):(In.expandByPoint(wr.min),In.expandByPoint(wr.max))}In.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xt.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(e,c),Xt.add(Bs)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new B,l[U]=new B;let u=new B,d=new B,p=new B,h=new De,f=new De,x=new De,m=new B,g=new B;function y(U,C,N){c[U]=c[C]=c[N]=1,u.fromBufferAttribute(i,U),d.fromBufferAttribute(i,C),p.fromBufferAttribute(i,N),h.fromBufferAttribute(r,U),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),d.sub(u),p.sub(u),f.sub(h),x.sub(h);let O=1/(f.x*x.y-x.x*f.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(p,-f.y).multiplyScalar(O),g.copy(p).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(O),o[U].add(m),o[C].add(m),o[N].add(m),l[U].add(g),l[C].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,C=w.length;U<C;++U){let N=w[U],O=N.start,H=N.count;for(let I=O,W=O+H;I<W;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new B,E=new B,T=new B,_=new B;function S(U){T.fromBufferAttribute(s,U),_.copy(T);let C=o[U];b.copy(C),b.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(_,C);let O=E.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,O)}for(let U=0,C=i.count;U<C;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,d=new B;if(e)for(let p=0,h=e.count;p<h;p+=3){let f=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=t.count;p<h;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,p=new c.constructor(l.length*u),h=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let g=0;g<u;g++)p[f++]=c[h++]}return new wn(p,u,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let p=c[u],h=e(p,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,h=d.length;p<h;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hc=new B,Bf=new B,kf=new He,$n=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hc.subVectors(i,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kf.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ff=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=ua(),this.name="",this.type="Material",this.blending=sr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $n().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new B,uc=new B,Fa=new B,za=new B,$s=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){uc.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),za.copy(this.origin).sub(uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=za.dot(this.direction),l=-za.dot(Fa),c=za.lengthSq(),u=Math.abs(1-a*a),d,p,h,f;if(u>0)if(d=a*l-o,p=a*o-l,f=r*u,d>=0)if(p>=-f)if(p<=f){let x=1/u;d*=x,p*=x,h=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uc).addScaledVector(Fa,p),h}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,p=e.y-a.y,h=e.z-a.z,f=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,y=i.y-a.y,w=i.z-a.z,b=Math.abs(l),E=Math.abs(c),T=Math.abs(u),_,S,U,C,N,O,H,I,W,$,X,ae;if(b>=E&&b>=T?(U=l,O=d,W=f,ae=g,l>=0?(_=c,S=u,C=p,N=h,H=x,I=m,$=y,X=w):(_=u,S=c,C=h,N=p,H=m,I=x,$=w,X=y)):E>=T?(U=c,O=p,W=x,ae=y,c>=0?(_=u,S=l,C=h,N=d,H=m,I=f,$=w,X=g):(_=l,S=u,C=d,N=h,H=f,I=m,$=g,X=w)):(U=u,O=h,W=m,ae=w,u>=0?(_=l,S=c,C=d,N=p,H=f,I=x,$=g,X=y):(_=c,S=l,C=p,N=d,H=x,I=f,$=y,X=g)),U===0)return null;let q=_/U,re=S/U,le=1/U,Ce=C-q*O,ze=N-re*O,te=H-q*W,ge=I-re*W,we=$-q*ae,Ne=X-re*ae,be=we*ge-Ne*te,Ve=Ce*Ne-ze*we,xt=te*ze-ge*Ce;if(s){if(be<0||Ve<0||xt<0)return null}else if((be<0||Ve<0||xt<0)&&(be>0||Ve>0||xt>0))return null;let Ie=be+Ve+xt;if(Ie===0)return null;let tt=le*(be*O+Ve*W+xt*ae);return(Ie>0?tt<0:tt>0)?null:this.at(tt/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xh=new lt,os=new $s,Ha=new zi,qh=new B,Ga=new B,Va=new B,Wa=new B,dc=new B,Xa=new B,Yh=new B,qa=new B,et=class extends Yt{constructor(e=new vt,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(dc.fromBufferAttribute(d,e),a?Xa.addScaledVector(dc,u):Xa.addScaledVector(dc.sub(t),u))}t.add(Xa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(Ha.containsPoint(os.origin)===!1&&(os.intersectSphere(Ha,qh)===null||os.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),os.copy(e.ray).applyMatrix4(Xh),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=p.length;f<x;f++){let m=p[f],g=a[m.materialIndex],y=Math.max(m.start,h.start),w=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let b=y,E=w;b<E;b+=3){let T=o.getX(b),_=o.getX(b+1),S=o.getX(b+2);s=Ya(this,g,e,i,c,u,d,T,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=f,g=x;m<g;m+=3){let y=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=Ya(this,a,e,i,c,u,d,y,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=p.length;f<x;f++){let m=p[f],g=a[m.materialIndex],y=Math.max(m.start,h.start),w=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let b=y,E=w;b<E;b+=3){let T=b,_=b+1,S=b+2;s=Ya(this,g,e,i,c,u,d,T,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=f,g=x;m<g;m+=3){let y=m,w=m+1,b=m+2;s=Ya(this,a,e,i,c,u,d,y,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zf(n,e,t,i,s,r,a,o){let l;if(e.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Jn,o),l===null)return null;qa.copy(o),qa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:n}}function Ya(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ga),n.getVertexPosition(l,Va),n.getVertexPosition(c,Wa);let u=zf(n,e,t,i,Ga,Va,Wa,Yh);if(u){let d=new B;ki.getBarycoord(Yh,Ga,Va,Wa,d),s&&(u.uv=ki.getInterpolatedAttribute(s,o,l,c,d,new De)),r&&(u.uv1=ki.getInterpolatedAttribute(r,o,l,c,d,new De)),a&&(u.normal=ki.getInterpolatedAttribute(a,o,l,c,d,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new B,materialIndex:0};ki.getNormal(Ga,Va,Wa,p.normal),u.face=p,u.barycoord=d}return u}var xo=class extends pn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=qt,u=qt,d,p){super(null,a,o,l,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=new zi,Hf=new De(.5,.5),$a=new B,Hi=class{constructor(e=new $n,t=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=kn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],h=r[7],f=r[8],x=r[9],m=r[10],g=r[11],y=r[12],w=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,h-u,g-f,E-y).normalize(),s[1].setComponents(c+a,h+u,g+f,E+y).normalize(),s[2].setComponents(c+o,h+d,g+x,E+w).normalize(),s[3].setComponents(c-o,h-d,g-x,E-w).normalize(),i)s[4].setComponents(l,p,m,b).normalize(),s[5].setComponents(c-l,h-p,g-m,E-b).normalize();else if(s[4].setComponents(c-l,h-p,g-m,E-b).normalize(),t===kn)s[5].setComponents(c+l,h+p,g+m,E+b).normalize();else if(t===Ws)s[5].setComponents(l,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=Hf.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$h=new lt,_o=class n{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hi),i[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Zs=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yo=new B,vo=new B,Zh=new lt,Tr=new $s,Za=new zi,fc=new B,Jh=new B,bo=class extends Yt{constructor(e=new vt,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yo.fromBufferAttribute(t,s-1),vo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yo.distanceTo(vo);e.setAttribute("lineDistance",new je(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Zh.copy(s).invert(),Tr.copy(e.ray).applyMatrix4(Zh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=h,m=f-1;x<m;x+=c){let g=u.getX(x),y=u.getX(x+1),w=Ja(this,e,Tr,l,g,y,x);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(f-1),m=u.getX(h),g=Ja(this,e,Tr,l,x,m,f-1);g&&t.push(g)}}else{let h=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let x=h,m=f-1;x<m;x+=c){let g=Ja(this,e,Tr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ja(this,e,Tr,l,f-1,h,f-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ja(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(yo.fromBufferAttribute(o,s),vo.fromBufferAttribute(o,r),t.distanceSqToSegment(yo,vo,fc,Jh)>i)return;fc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(fc);if(!(c<e.near||c>e.far))return{distance:c,point:Jh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Kh=new B,jh=new B,kr=class extends bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Kh.fromBufferAttribute(t,s),jh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Kh.distanceTo(jh);e.setAttribute("lineDistance",new je(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cs=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qh=new lt,yc=new $s,Ka=new zi,ja=new B,Js=class extends Yt{constructor(e=new vt,t=new cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Qh.copy(s).invert(),yc.copy(e.ray).applyMatrix4(Qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let f=p,x=h;f<x;f++){let m=c.getX(f);ja.fromBufferAttribute(d,m),eu(ja,m,l,s,e,t,this)}}else{let p=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let f=p,x=h;f<x;f++)ja.fromBufferAttribute(d,f),eu(ja,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eu(n,e,t,i,s,r,a){let o=yc.distanceSqToPoint(n);if(o<t){let l=new B;yc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fr=class extends pn{constructor(e=[],t=ms,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hs=class extends pn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends pn{constructor(e,t,i=jn,s,r,a,o=qt,l=qt,c,u=bi,d=1){if(u!==bi&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zr=class extends Mi{constructor(e,t=jn,i=ms,s,r,a=qt,o=qt,l,c=bi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hr=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ct=class n extends vt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],p=0,h=0;f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,s,a,2),f("x","z","y",1,-1,e,i,-t,s,a,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function f(x,m,g,y,w,b,E,T,_,S,U){let C=b/_,N=E/S,O=b/2,H=E/2,I=T/2,W=_+1,$=S+1,X=0,ae=0,q=new B;for(let re=0;re<$;re++){let le=re*N-H;for(let Ce=0;Ce<W;Ce++){let ze=Ce*C-O;q[x]=ze*y,q[m]=le*w,q[g]=I,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=T>0?1:-1,u.push(q.x,q.y,q.z),d.push(Ce/_),d.push(1-re/S),X+=1}}for(let re=0;re<S;re++)for(let le=0;le<_;le++){let Ce=p+le+W*re,ze=p+le+W*(re+1),te=p+(le+1)+W*(re+1),ge=p+(le+1)+W*re;l.push(Ce,ze,ge),l.push(ze,te,ge),ae+=6}o.addGroup(h,ae,U),h+=ae,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gr=class n extends vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,u=new De;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let h=i+d/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},us=class n extends vt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],h=[],f=0,x=[],m=i/2,g=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(h,2));function y(){let b=new B,E=new B,T=0,_=(t-e)/i;for(let S=0;S<=r;S++){let U=[],C=S/r,N=C*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,I=H*l+o,W=Math.sin(I),$=Math.cos(I);E.x=N*W,E.y=-C*i+m,E.z=N*$,d.push(E.x,E.y,E.z),b.set(W,_,$).normalize(),p.push(b.x,b.y,b.z),h.push(H,1-C),U.push(f++)}x.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let C=x[U][S],N=x[U+1][S],O=x[U+1][S+1],H=x[U][S+1];(e>0||U!==0)&&(u.push(C,N,H),T+=3),(t>0||U!==r-1)&&(u.push(N,O,H),T+=3)}c.addGroup(g,T,0),g+=T}function w(b){let E=f,T=new De,_=new B,S=0,U=b===!0?e:t,C=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*C,0),p.push(0,C,0),h.push(.5,.5),f++;let N=f;for(let O=0;O<=s;O++){let I=O/s*l+o,W=Math.cos(I),$=Math.sin(I);_.x=U*$,_.y=m*C,_.z=U*W,d.push(_.x,_.y,_.z),p.push(0,C,0),T.x=W*.5+.5,T.y=$*.5*C+.5,h.push(T.x,T.y),f++}for(let O=0;O<s;O++){let H=E+O,I=N+O;b===!0?u.push(I,I+1,H):u.push(I+1,I,H),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gi=class n extends us{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mo=class n extends vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new B,b=new B,E=new B;for(let T=0;T<t.length;T+=3)h(t[T+0],w),h(t[T+1],b),h(t[T+2],E),l(w,b,E,y)}function l(y,w,b,E){let T=E+1,_=[];for(let S=0;S<=T;S++){_[S]=[];let U=y.clone().lerp(b,S/T),C=w.clone().lerp(b,S/T),N=T-S;for(let O=0;O<=N;O++)O===0&&S===T?_[S][O]=U:_[S][O]=U.clone().lerp(C,O/N)}for(let S=0;S<T;S++)for(let U=0;U<2*(T-S)-1;U++){let C=Math.floor(U/2);U%2===0?(p(_[S][C+1]),p(_[S+1][C]),p(_[S][C])):(p(_[S][C+1]),p(_[S+1][C+1]),p(_[S+1][C]))}}function c(y){let w=new B;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(y),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function u(){let y=new B;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let b=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(b,1-E)}f(),d()}function d(){for(let y=0;y<a.length;y+=6){let w=a[y+0],b=a[y+2],E=a[y+4],T=Math.max(w,b,E),_=Math.min(w,b,E);T>.9&&_<.1&&(w<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function h(y,w){let b=y*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function f(){let y=new B,w=new B,b=new B,E=new B,T=new De,_=new De,S=new De;for(let U=0,C=0;U<r.length;U+=9,C+=6){y.set(r[U+0],r[U+1],r[U+2]),w.set(r[U+3],r[U+4],r[U+5]),b.set(r[U+6],r[U+7],r[U+8]),T.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),E.copy(y).add(w).add(b).divideScalar(3);let N=m(E);x(T,C+0,y,N),x(_,C+2,w,N),x(S,C+4,b,N)}}function x(y,w,b,E){E<0&&y.x===1&&(a[w]=y.x-1),b.x===0&&b.z===0&&(a[w]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ks=class n extends Mo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ds=class n extends vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,p=t/l,h=[],f=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*p-a;for(let w=0;w<c;w++){let b=w*d-r;f.push(b,-y,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,b=y+c*(g+1),E=y+1+c*(g+1),T=y+1+c*g;h.push(w,b,T),h.push(b,E,T)}this.setIndex(h),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var js=class n extends vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new B,p=new B,h=[],f=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],w=g/i,b=a+w*o,E=e*Math.cos(b),T=Math.sqrt(e*e-E*E),_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let U=S/t,C=s+U*r;d.x=-T*Math.cos(C),d.y=E,d.z=T*Math.sin(C),f.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),m.push(U+_,1-w),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=u[g][y+1],b=u[g][y],E=u[g+1][y],T=u[g+1][y+1];(g!==0||a>0)&&h.push(w,b,T),(g!==i-1||l<Math.PI)&&h.push(b,E,T)}this.setIndex(h),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vr=class n extends vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],p=new B,h=new B,f=new B;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let y=g/s*r;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),p.x=e*Math.cos(y),p.y=e*Math.sin(y),f.subVectors(h,p).normalize(),u.push(f.x,f.y,f.z),d.push(g/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(g,y,b),l.push(y,w,b)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(tu(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=xs(n[t]);for(let s in i)e[s]=i[s]}return e}function tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Ai={clone:xs,merge:cn},Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new De().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qs=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var So=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ks(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends Vi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xc:r=e,o=2*t-i;break;case _c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xc:a=e,l=2*i-t;break;case _c:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,f=(i-t)/(s-t),x=f*f,m=x*f,g=-p*m+2*p*x-p*f,y=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*f+1,w=(-1-h)*m+(1.5+h)*x+.5*f,b=h*m-h*x;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+y*a[c+E]+w*a[l+E]+b*a[d+E];return r}},Eo=class extends Vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*u;return r}},Ao=class extends Vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Co=class extends Vi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let f=(i-t)/(s-t),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let p=o*2,h=e-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],g=h*p+f*2,y=d[g],w=d[g+1],b=e*p+f*2,E=u[b],T=u[b+1],_=qf(i,t,y,E,s);r[f]=Yu(_,x,w,T,m)}return r}};function Yu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Xf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function qf(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Yu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Xf(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Qa(e.settings)&&(i.settings={inTangents:ks(e.settings.inTangents,Array),outTangents:ks(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break;case mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Qa(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Qa(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&vf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===no,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,p=d-i,h=d+i;for(let f=0;f!==i;++f){let x=t[d+f];if(x!==t[p+f]||x!==t[h+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,p=a*i;for(let h=0;h!==i;++h)t[p+h]=t[d+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function iu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=fo;var Wi=class extends Pn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ar;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Ro.prototype.ValueTypeName="color";var Io=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Io.prototype.ValueTypeName="number";var Po=class extends Vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wr=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Pn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ar;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Lo.prototype.ValueTypeName="vector";var No=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let h=c[d],f=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new No,Do=class{constructor(e){this.manager=e!==void 0?e:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xr=class extends er{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pc=new lt,su=new B,ru=new B,qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(pc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eo=new B,to=new Fn,ii=new B,Yr=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eo,to,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(eo,to,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new B,au=new De,ou=new De,jt=class extends Yr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,au,ou),t.subVectors(ou,au)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ql*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vc=class extends qr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},$r=class extends er{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bc=class extends qr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},Zr=class extends er{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tr=class extends Yr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fs=-90,zs=1,nr=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Fs,zs,e,t);s.layers=this.layers,this.add(s);let r=new jt(Fs,zs,e,t);r.layers=this.layers,this.add(r);let a=new jt(Fs,zs,e,t);a.layers=this.layers,this.add(a);let o=new jt(Fs,zs,e,t);o.layers=this.layers,this.add(o);let l=new jt(Fs,zs,e,t);l.layers=this.layers,this.add(l);let c=new jt(Fs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,p,h),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Uo=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Jr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Yf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Yf(){this._document.hidden===!1&&this.reset()}var Xc="\\[\\]\\.:\\/",$f=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",Zf="[^"+Xc.replace("\\.","")+"]",Jf=/((?:WC+[\/:])*)/.source.replace("WC",qc),Kf=/(WCOD+)?/.source.replace("WCOD",Zf),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),ep=new RegExp("^"+Jf+Kf+jf+Qf+"$"),tp=["material","materials","bones","map"],Mc=class{constructor(e,t,i){let s=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($f,"")}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Mc;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var jc=class jc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};jc.prototype.isMatrix2=!0;var Sc=jc;function Yc(n,e,t,i){let s=np(i);switch(t){case Uc:return n*e;case Bc:return n*e/s.components*s.byteLength;case Vo:return n*e/s.components*s.byteLength;case qi:return n*e*2/s.components*s.byteLength;case Wo:return n*e*2/s.components*s.byteLength;case Oc:return n*e*3/s.components*s.byteLength;case ei:return n*e*4/s.components*s.byteLength;case Xo:return n*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Zo:return Math.max(n,16)*Math.max(e,8)/4;case qo:case $o:return Math.max(n,8)*Math.max(e,8)/2;case Jo:case Ko:case Qo:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jo:case ca:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gl:case xl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ha:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(n){switch(n){case Tn:case Pc:return{byteLength:1,components:1};case ar:case Lc:case en:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case jn:case zo:case Qn:return{byteLength:4,components:1};case Nc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sp(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,f)=>h.start-f.start);let p=0;for(let h=1;h<d.length;h++){let f=d[p],x=d[h];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++p,d[p]=x)}d.length=p+1;for(let h=0,f=d.length;h<f;h++){let x=d[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform float backgroundBlurriness;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Lm=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:yp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Tp,color_pars_vertex:Ep,color_vertex:Ap,common:Cp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Np,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:kp,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Jp,envmap_vertex:zp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Vp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:$p,lights_pars_begin:Zp,lights_toon_fragment:Kp,lights_toon_pars_fragment:jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:e0,lights_physical_fragment:t0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:r0,lightprobes_pars_fragment:a0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:d0,map_particle_fragment:f0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:x0,morphcolor_vertex:_0,morphnormal_vertex:y0,morphtarget_pars_vertex:v0,morphtarget_vertex:b0,normal_fragment_begin:M0,normal_fragment_maps:S0,normal_pars_fragment:w0,normal_pars_vertex:T0,normal_vertex:E0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:P0,opaque_fragment:L0,packing:N0,premultiplied_alpha_fragment:D0,project_vertex:U0,dithering_fragment:O0,dithering_pars_fragment:B0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:H0,shadowmap_vertex:G0,shadowmask_pars_fragment:V0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:$0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:K0,transmission_fragment:j0,transmission_pars_fragment:Q0,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:am,backgroundCube_frag:om,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:um,distance_vert:dm,distance_frag:fm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:xm,meshbasic_vert:_m,meshbasic_frag:ym,meshlambert_vert:vm,meshlambert_frag:bm,meshmatcap_vert:Mm,meshmatcap_frag:Sm,meshnormal_vert:wm,meshnormal_frag:Tm,meshphong_vert:Em,meshphong_frag:Am,meshphysical_vert:Cm,meshphysical_frag:Rm,meshtoon_vert:Im,meshtoon_frag:Pm,points_vert:Lm,points_frag:Nm,shadow_vert:Dm,shadow_frag:Um,sprite_vert:Om,sprite_frag:Bm},Me={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ci={basic:{uniforms:cn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:cn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:cn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:cn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:cn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:cn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:cn([Me.points,Me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:cn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:cn([Me.common,Me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:cn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:cn([Me.sprite,Me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:cn([Me.common,Me.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:cn([Me.lights,Me.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ci.physical={uniforms:cn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Sl={r:0,b:0,g:0},km=new lt,xd=new He;xd.set(-1,0,0,0,1,0,0,0,1);function Fm(n,e,t,i,s,r){let a=new Pe(0),o=s===!0?0:1,l,c,u=null,d=0,p=null;function h(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let b=y.backgroundBlurriness>0;w=e.get(w,b)}return w}function f(y){let w=!1,b=h(y);b===null?m(a,o):b&&b.isColor&&(m(b,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,w){let b=h(w);b&&b.isCubeTexture?(c===void 0&&(c=new et(new Ct(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:xs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==it,(u!==b||d!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new et(new ds(2,2),new $t({name:"BackgroundMaterial",uniforms:xs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==it,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(Sl,Wc(n)),t.buffers.color.setClear(Sl.r,Sl.g,Sl.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:f,addToRenderList:x,dispose:g}}function zm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(N,O,H,I,W){let $=!1,X=d(N,I,H,O);r!==X&&(r=X,c(r.object)),$=h(N,I,H,W),$&&f(N,I,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(N,O,H,I),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function d(N,O,H,I){let W=I.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let X=N.isInstancedMesh===!0?N.id:0,ae=$[X];ae===void 0&&(ae={},$[X]=ae);let q=ae[H.id];q===void 0&&(q={},ae[H.id]=q);let re=q[W];return re===void 0&&(re=p(l()),q[W]=re),re}function p(N){let O=[],H=[],I=[];for(let W=0;W<t;W++)O[W]=0,H[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:I,object:N,attributes:{},index:null}}function h(N,O,H,I){let W=r.attributes,$=O.attributes,X=0,ae=H.getAttributes();for(let q in ae)if(ae[q].location>=0){let le=W[q],Ce=$[q];if(Ce===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Ce=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Ce=N.instanceColor)),le===void 0||le.attribute!==Ce||Ce&&le.data!==Ce.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function f(N,O,H,I){let W={},$=O.attributes,X=0,ae=H.getAttributes();for(let q in ae)if(ae[q].location>=0){let le=$[q];le===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(le=N.instanceColor));let Ce={};Ce.attribute=le,le&&le.data&&(Ce.data=le.data),W[q]=Ce,X++}r.attributes=W,r.attributesNum=X,r.index=I}function x(){let N=r.newAttributes;for(let O=0,H=N.length;O<H;O++)N[O]=0}function m(N){g(N,0)}function g(N,O){let H=r.newAttributes,I=r.enabledAttributes,W=r.attributeDivisors;H[N]=1,I[N]===0&&(n.enableVertexAttribArray(N),I[N]=1),W[N]!==O&&(n.vertexAttribDivisor(N,O),W[N]=O)}function y(){let N=r.newAttributes,O=r.enabledAttributes;for(let H=0,I=O.length;H<I;H++)O[H]!==N[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function w(N,O,H,I,W,$,X){X===!0?n.vertexAttribIPointer(N,O,H,W,$):n.vertexAttribPointer(N,O,H,I,W,$)}function b(N,O,H,I){x();let W=I.attributes,$=H.getAttributes(),X=O.defaultAttributeValues;for(let ae in $){let q=$[ae];if(q.location>=0){let re=W[ae];if(re===void 0&&(ae==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),ae==="instanceColor"&&N.instanceColor&&(re=N.instanceColor)),re!==void 0){let le=re.normalized,Ce=re.itemSize,ze=e.get(re);if(ze===void 0)continue;let te=ze.buffer,ge=ze.type,we=ze.bytesPerElement,Ne=ge===n.INT||ge===n.UNSIGNED_INT||re.gpuType===zo;if(re.isInterleavedBufferAttribute){let be=re.data,Ve=be.isInterleavedBuffer===!0?be.stride:be.itemSize,xt=re.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ie=0;Ie<q.locationSize;Ie++)g(q.location+Ie,be.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ie=0;Ie<q.locationSize;Ie++)m(q.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ie=0;Ie<q.locationSize;Ie++)w(q.location+Ie,Ce/q.locationSize,ge,le,Ve*we,(xt+Ce/q.locationSize*Ie)*we,Ne)}else{if(re.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)g(q.location+be,re.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let be=0;be<q.locationSize;be++)m(q.location+be);n.bindBuffer(n.ARRAY_BUFFER,te);for(let be=0;be<q.locationSize;be++)w(q.location+be,Ce/q.locationSize,ge,le,Ce*we,Ce/q.locationSize*be*we,Ne)}}else if(X!==void 0){let le=X[ae];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(q.location,le);break;case 3:n.vertexAttrib3fv(q.location,le);break;case 4:n.vertexAttrib4fv(q.location,le);break;default:n.vertexAttrib1fv(q.location,le)}}}}y()}function E(){U();for(let N in i){let O=i[N];for(let H in O){let I=O[H];for(let W in I){let $=I[W];for(let X in $)u($[X].object),delete $[X];delete I[W]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let H in O){let I=O[H];for(let W in I){let $=I[W];for(let X in $)u($[X].object),delete $[X];delete I[W]}}delete i[N.id]}function _(N){for(let O in i){let H=i[O];for(let I in H){let W=H[I];if(W[N.id]===void 0)continue;let $=W[N.id];for(let X in $)u($[X].object),delete $[X];delete W[N.id]}}}function S(N){for(let O in i){let H=i[O],I=N.isInstancedMesh===!0?N.id:0,W=H[I];if(W!==void 0){for(let $ in W){let X=W[$];for(let ae in X)u(X[ae].object),delete X[ae];delete W[$]}delete H[I],Object.keys(H).length===0&&delete i[O]}}}function U(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Hm(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let h=0;h<u;h++)p+=c[h];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ei&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Tn&&_!==Qn&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Be("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:E,samples:T}}function Vm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $n,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let h=d.length!==0||p||i!==0||s;return s=p,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,h){let f=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||f===null||f.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,w=y*4,b=g.clippingState||null;l.value=b,b=u(f,p,w,h);for(let E=0;E!==w;++E)b[E]=t[E];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,h,f){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=h+x*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=h;w!==x;++w,b+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var pa=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Si});r.uniforms.tEquirect.value=t;let a=new et(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Qt),new nr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Zu=256,Wm=3,Xm=20,_d=256,yd=16,qm=3,Ym=new B,$m=new Pe,Tl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nr(1,10,null),this._boxMesh=new et(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ym}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,h=l.autoClearDepth,f=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor($m));let m=new nr(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=h,l.autoClearStencil=f,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zu,Xu(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===rr?this._setSize(e.image.length===0?Zu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ju(e,!1,!1),i=Math.log2(e)-Wm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ju(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ku()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zm(),this._integrationMaterial=Jm());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-qm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_d*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Km());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Ju(n,e,t){return new pa(n,{minFilter:Kn,generateMipmaps:e,type:en,colorSpace:Cr,depthBuffer:t})}function ma(n,e,t){return new $t({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:gn,blending:Si,depthTest:!1,depthWrite:!1})}function Zm(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function Jm(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function Km(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xm}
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
	`)}function Ku(){return ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ju(){return ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,h=!1){return p==null?null:h?a(p):r(p)}function r(p){if(p&&p.isTexture){let h=p.mapping;if(h===Bo||h===ko)if(e.has(p)){let f=e.get(p).texture;return o(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let x=new pa(f.height);return x.fromEquirectangularTexture(n,p),e.set(p,x),p.addEventListener("dispose",c),o(x.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let h=p.mapping,f=h===Bo||h===ko,x=h===ms||h===rr;if(f||x){let m=t.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return i===null&&(i=new Tl(n)),m=f?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return f&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Tl(n)),m=f?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function o(p,h){return h===Bo?p.mapping=ms:h===ko&&(p.mapping=rr),p}function l(p){let h=0,f=6;for(let x=0;x<f;x++)p[x]!==void 0&&h++;return h===f}function c(p){let h=p.target;h.removeEventListener("dispose",c);let f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function u(p){let h=p.target;h.removeEventListener("dispose",u);let f=t.get(h);f!==void 0&&(t.delete(h),f.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Qm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Er("WebGLRenderer: "+i+" extension not supported."),s}}}function eg(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(e.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(f){let x=f.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?Br:Or,b=new w(Math.ceil(y/3)*6,1),E=b.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,U=0;S<y;S+=3){let C=_[S+0],N=_[S+1],O=_[S+2];E[U++]=C,E[U++]=N,E[U++]=N,E[U++]=O,E[U++]=O,E[U++]=C}}else{g=m.version;for(let _=0,S=0;_<y;_+=3){let U=_+0,C=_+1,N=_+2;E[S++]=U,E[S++]=C,E[S++]=C,E[S++]=N,E[S++]=N,E[S++]=U}}b.version=g;let T=r.get(f);T&&e.remove(T),r.set(f,b)}function p(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&d(f)}else d(f);return r.get(f)}function h(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:p,dispose:h}}function tg(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,h){h!==0&&(n.drawElementsInstanced(i,p,r,d*a,h),t.update(p,i,h))}function u(d,p,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,h);let x=0;for(let m=0;m<h;m++)x+=p[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ng(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ig(n,e,t){let i=new WeakMap,s=new yt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==d){let U=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",U)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;h===!0&&(w=1),f===!0&&(w=2),x===!0&&(w=3);let b=o.attributes.position.count*w,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*E*4*d),_=new Lr(T,b,E,d);_.type=Qn,_.needsUpdate=!0;let S=w*4;for(let C=0;C<d;C++){let N=m[C],O=g[C],H=y[C],I=b*E*4*C;for(let W=0;W<N.count;W++){let $=W*S;h===!0&&(s.fromBufferAttribute(N,W),T[I+$+0]=s.x,T[I+$+1]=s.y,T[I+$+2]=s.z,T[I+$+3]=0),f===!0&&(s.fromBufferAttribute(O,W),T[I+$+4]=s.x,T[I+$+5]=s.y,T[I+$+6]=s.z,T[I+$+7]=0),x===!0&&(s.fromBufferAttribute(H,W),T[I+$+8]=s.x,T[I+$+9]=s.y,T[I+$+10]=s.z,T[I+$+11]=H.itemSize===4?s.w:1)}}p={count:d,texture:_,size:new De(b,E)},i.set(o,p),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let f=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function sg(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,p=e.get(c,d);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return p}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var rg={[jr]:"LINEAR_TONE_MAPPING",[Qr]:"REINHARD_TONE_MAPPING",[ea]:"CINEON_TONE_MAPPING",[ps]:"ACES_FILMIC_TONE_MAPPING",[na]:"AGX_TONE_MAPPING",[ia]:"NEUTRAL_TONE_MAPPING",[ta]:"CUSTOM_TONE_MAPPING"};function ag(n,e,t,i,s,r){let a=new Bt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new vt;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));let d=new Qs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new et(u,d),h=new tr(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,y=null,w=[],b=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<w.length;_++){let S=w[_];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){w=E,b=w.length>0&&w[0].isRenderPass===!0;let T=a.width,_=a.height;w.length>0&&o===null&&(o=new Bt(T,_,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(T,_,{type:en,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(U=>U.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Mi(T,_),r===!0&&(c.format=Ti,c.type=gs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let U=0;U<w.length;U++){let C=w[U];C.setSize&&C.setSize(T,_),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===oi&&w.length===0)return!1;if(y=T,T!==null){let _=T.width,S=T.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=oi,!0},this.hasRenderPass=function(){return b},this.end=function(E,T){E.toneMapping=g,m=!0;let _=a,S=o;for(let U=0;U<w.length;U++){let C=w[U];C.enabled!==!1&&(C.render(E,S,_,T),C.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(f!==E.outputColorSpace||x!==E.toneMapping){f=E.outputColorSpace,x=E.toneMapping,d.defines={},Ze.getTransfer(f)===it&&(d.defines.SRGB_TRANSFER="");let U=rg[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(y),E.render(p,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vd=new pn,bd=new Mi(1,1),Md=new zr(1),Sd=new Lr,wd=new go,Td=new Fr,Qu=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function lr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Al(n,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function og(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function ug(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(kt(t,i))return;id.set(i),n.uniformMatrix2fv(this.addr,!1,id),Ft(t,i)}}function dg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(kt(t,i))return;nd.set(i),n.uniformMatrix3fv(this.addr,!1,nd),Ft(t,i)}}function fg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(kt(t,i))return;td.set(i),n.uniformMatrix4fv(this.addr,!1,td),Ft(t,i)}}function pg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function _g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function Cl(n){return n.version===0&&(n.compareFunction=zc,n.needsUpdate=!0),n}function Mg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Cl(bd):r=vd,t.setTexture2D(e||r,s)}function Sg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wd,s)}function wg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Cl(Md):r=Td,t.setTextureCube(e||r,s)}function Tg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Sd,s)}function Eg(n){switch(n){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return yg;case 36295:return vg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Ag(n,e){n.uniform1fv(this.addr,e)}function Cg(n,e){let t=lr(e,this.size,2);n.uniform2fv(this.addr,t)}function Rg(n,e){let t=lr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ig(n,e){let t=lr(e,this.size,4);n.uniform4fv(this.addr,t)}function Pg(n,e){let t=lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lg(n,e){let t=lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ng(n,e){let t=lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dg(n,e){n.uniform1iv(this.addr,e)}function Ug(n,e){n.uniform2iv(this.addr,e)}function Og(n,e){n.uniform3iv(this.addr,e)}function Bg(n,e){n.uniform4iv(this.addr,e)}function kg(n,e){n.uniform1uiv(this.addr,e)}function Fg(n,e){n.uniform2uiv(this.addr,e)}function zg(n,e){n.uniform3uiv(this.addr,e)}function Hg(n,e){n.uniform4uiv(this.addr,e)}function Gg(n,e,t){let i=this.cache,s=e.length,r=Al(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Cl(bd):a=vd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Vg(n,e,t){let i=this.cache,s=e.length,r=Al(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wd,r[a])}function Wg(n,e,t){let i=this.cache,s=e.length,r=Al(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Cl(Md):a=Td;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Xg(n,e,t){let i=this.cache,s=e.length,r=Al(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sd,r[a])}function qg(n){switch(n){case 5126:return Ag;case 35664:return Cg;case 35665:return Rg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Ng;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return Fg;case 36295:return zg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}},nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function sd(n,e){n.seq.push(e),n.map[e.id]=e}function Yg(n,e,t){let i=n.name,s=i.length;for(Qc.lastIndex=0;;){let r=Qc.exec(i),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sd(t,c===void 0?new th(o,n,e):new nh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new ih(o),sd(t,d)),t=d}}}var or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function rd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $g=37297,Zg=0;function Jg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ad=new He;function Kg(n){Ze._getMatrix(ad,Ze.workingColorSpace,n);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Rr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function od(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jg(n.getShaderSource(e),o)}else return r}function jg(n,e){let t=Kg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qg={[jr]:"Linear",[Qr]:"Reinhard",[ea]:"Cineon",[ps]:"ACESFilmic",[na]:"AgX",[ia]:"Neutral",[ta]:"Custom"};function ex(n,e){let t=Qg[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new B;function tx(){Ze.getLuminanceCoefficients(wl);let n=wl.x.toFixed(4),e=wl.y.toFixed(4),t=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function ix(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fa(n){return n!==""}function ld(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(n){return n.replace(rx,ax)}function ax(n,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(n){return n.replace(ox,lx)}function lx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var cx={[Kr]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function hx(n){return cx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ux={[rr]:"ENVMAP_MODE_REFRACTION"};function dx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ux[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fx={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function px(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fx[n.combine]||"ENVMAP_BLENDING_NONE"}function mx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dx(t),d=px(t),p=nx(t),h=ix(r),f=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(fa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(x=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?$e.tonemapping_pars_fragment:"",t.toneMapping!==oi?ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=sh(a),a=ld(a,t),a=cd(a,t),o=sh(o),o=ld(o,t),o=cd(o,t),a=hd(a),o=hd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,w=g+m+o,b=rd(s,s.VERTEX_SHADER,y),E=rd(s,s.FRAGMENT_SHADER,w);s.attachShader(f,b),s.attachShader(f,E),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function T(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",O=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(E)||"",I=N.trim(),W=O.trim(),$=H.trim(),X=!0,ae=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,b,E);else{let q=od(s,b,"vertex"),re=od(s,E,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+q+`
`+re)}else I!==""?Be("WebGLProgram: Program Info Log:",I):(W===""||$==="")&&(ae=!1);ae&&(C.diagnostics={runnable:X,programLog:I,vertexShader:{log:W,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(b),s.deleteShader(E),_=new or(s,f),S=sx(s,f)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(f,$g)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=E,this}var gx=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ah(e),t.set(e,i)),i}},ah=class{constructor(e){this.id=gx++,this.code=e,this.usedTimes=0}};function xx(n){return n===qi||n===ca||n===ha}function _x(n,e,t,i,s,r){let a=new Nr,o=new rh,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,S,U,C,N,O){let H=C.fog,I=N.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||W,$),ae=p[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let re=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,le=re!==void 0?re.length:0,Ce=0;I.morphAttributes.position!==void 0&&(Ce=1),I.morphAttributes.normal!==void 0&&(Ce=2),I.morphAttributes.color!==void 0&&(Ce=3);let ze,te,ge,we;if(ae){let ce=ci[ae];ze=ce.vertexShader,te=ce.fragmentShader}else{ze=_.vertexShader,te=_.fragmentShader;let ce=o.getVertexShaderStage(_),Oe=o.getFragmentShaderStage(_);o.update(_,ce,Oe),ge=ce.id,we=Oe.id}let Ne=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ve=N.isInstancedMesh===!0,xt=N.isBatchedMesh===!0,Ie=!!_.map,tt=!!_.matcap,at=!!X,We=at&&X.isPMREMTexture===!0,Ut=!!_.aoMap,_t=!!_.lightMap,Gt=!!_.bumpMap&&_.wireframe===!1,ct=!!_.normalMap,nn=!!_.displacementMap,Mt=!!_.emissiveMap,vn=!!_.metalnessMap,bn=!!_.roughnessMap,Mn=_.anisotropy>0,k=_.clearcoat>0,An=_.diffuseRoughness>0,ht=_.dispersion>0,ot=_.retroreflectivity>0,ye=_.iridescence>0,wt=_.sheen>0,Le=_.transmission>0,ke=Mn&&!!_.anisotropyMap,A=k&&!!_.clearcoatMap,v=k&&!!_.clearcoatNormalMap,z=k&&!!_.clearcoatRoughnessMap,oe=An&&!!_.diffuseRoughnessMap,se=ye&&!!_.iridescenceMap,ue=ye&&!!_.iridescenceThicknessMap,fe=wt&&!!_.sheenColorMap,j=wt&&!!_.sheenRoughnessMap,ne=!!_.specularMap,de=!!_.specularColorMap,P=!!_.specularIntensityMap,ie=Le&&!!_.transmissionMap,K=Le&&!!_.thicknessMap,pe=!!_.gradientMap,R=!!_.alphaMap,D=_.alphaTest>0,Z=!!_.alphaHash,ee=!!_.extensions,J=oi;_.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(J=n.toneMapping);let he=We?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ve={shaderID:ae,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:te,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:xt,batchingColor:xt&&N._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&N.instanceColor!==null,instancingMorph:Ve&&N.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:tt,envMap:at,envMapMode:at&&X.mapping,envMapPMREM:We,envMapMaxLod:We?he.length-1:null,envMapSize:We?he[0].width:null,aoMap:Ut,lightMap:_t,bumpMap:Gt,normalMap:ct,displacementMap:nn,emissiveMap:Mt,normalMapObjectSpace:ct&&_.normalMapType===Nu,normalMapTangentSpace:ct&&_.normalMapType===Ml,packedNormalMap:ct&&_.normalMapType===Ml&&xx(_.normalMap.format),metalnessMap:vn,roughnessMap:bn,anisotropy:Mn,anisotropyMap:ke,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:An,diffuseRoughnessMap:oe,dispersion:ht,retroreflection:ot,iridescence:ye,iridescenceMap:se,iridescenceThicknessMap:ue,sheen:wt,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:ne,specularColorMap:de,specularIntensityMap:P,transmission:Le,transmissionMap:ie,thicknessMap:K,gradientMap:pe,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:R,alphaTest:D,alphaHash:Z,combine:_.combine,mapUv:Ie&&h(_.map.channel),aoMapUv:Ut&&h(_.aoMap.channel),lightMapUv:_t&&h(_.lightMap.channel),bumpMapUv:Gt&&h(_.bumpMap.channel),normalMapUv:ct&&h(_.normalMap.channel),displacementMapUv:nn&&h(_.displacementMap.channel),emissiveMapUv:Mt&&h(_.emissiveMap.channel),metalnessMapUv:vn&&h(_.metalnessMap.channel),roughnessMapUv:bn&&h(_.roughnessMap.channel),anisotropyMapUv:ke&&h(_.anisotropyMap.channel),clearcoatMapUv:A&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(_.sheenRoughnessMap.channel),specularMapUv:ne&&h(_.specularMap.channel),specularColorMapUv:de&&h(_.specularColorMap.channel),specularIntensityMapUv:P&&h(_.specularIntensityMap.channel),transmissionMapUv:ie&&h(_.transmissionMap.channel),thicknessMapUv:K&&h(_.thicknessMap.channel),alphaMapUv:R&&h(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ct||Mn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Ie||R),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(ce=>ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:J,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Ze.getTransfer(_.map.colorSpace)===it,decodeVideoTextureEmissive:Mt&&_.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(_.emissiveMap.colorSpace)===it,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ee&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&_.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)S.push(U),S.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=p[_.type],U;if(S){let C=ci[S];U=Ai.clone(C.uniforms)}else U=_.uniforms;return U}function w(_,S){let U=u.get(S);return U!==void 0?++U.usedTimes:(U=new mx(n,S,_,s),c.push(U),u.set(S,U)),U}function b(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:T}}function yx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function dd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p){let h=0;return p.isInstancedMesh&&(h+=2),p.isSkinnedMesh&&(h+=1),h}function o(p,h,f,x,m,g){let y=n[e];return y===void 0?(y={id:p.id,object:p,geometry:h,material:f,materialVariant:a(p),groupOrder:x,renderOrder:p.renderOrder,z:m,group:g},n[e]=y):(y.id=p.id,y.object=p,y.geometry=h,y.material=f,y.materialVariant=a(p),y.groupOrder=x,y.renderOrder=p.renderOrder,y.z=m,y.group=g),e++,y}function l(p,h,f,x,m,g,y){y.reversedDepth===!0&&(m=-m);let w=o(p,h,f,x,m,g);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):t.push(w)}function c(p,h,f,x,m,g){let y=o(p,h,f,x,m,g);f.transmission>0?i.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function u(p,h){t.length>1&&t.sort(p||vx),i.length>1&&i.sort(h||dd),s.length>1&&s.sort(h||dd)}function d(){for(let p=e,h=n.length;p<h;p++){let f=n[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function bx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new fd,n.set(i,[a])):s>=r.length?(a=new fd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Pe};break;case"SpotLight":t={position:new B,direction:new B,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Sx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wx=0;function Tx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ex(n){let e=new Mx,t=Sx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new lt,a=new lt;function o(c){let u=0,d=0,p=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let h=0,f=0,x=0,m=0,g=0,y=0,w=0,b=0,E=0,T=0,_=0,S=0,U=0,C=0;c.sort(Tx);for(let O=0,H=c.length;O<H;O++){let I=c[O],W=I.color,$=I.intensity,X=I.distance,ae=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===qi?ae=I.shadow.map.texture:ae=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=W.r*$,d+=W.g*$,p+=W.b*$;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],$);C++}else if(I.isSunLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,le=t.get(I);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[f]=le,i.sunShadowMap[f]=ae;let Ce=re.getViewportCount();for(let ze=0;ze<Ce;ze++)i.sunShadowMatrix[x+ze]=re.getMatrix(ze),i.sunShadowCascade[x+ze]=re._cascadeData[ze];x+=Ce,f++}i.sun[h]=q,h++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,le=t.get(I);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=ae,i.directionalShadowMatrix[m]=I.shadow.matrix,E++}i.directional[m]=q,m++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(W).multiplyScalar($),q.distance=X,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[y]=q;let re=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,re.updateMatrices(I),I.castShadow&&U++),i.spotLightMatrix[y]=re.matrix,I.castShadow){let le=t.get(I);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,i.spotShadow[y]=le,i.spotShadowMap[y]=ae,_++}y++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(W).multiplyScalar($),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=q,w++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let re=I.shadow,le=t.get(I);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,i.pointShadow[g]=le,i.pointShadowMap[g]=ae,i.pointShadowMatrix[g]=I.shadow.matrix,T++}i.point[g]=q,g++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar($),q.groundColor.copy(I.groundColor).multiplyScalar($),i.hemi[b]=q,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let N=i.hash;(N.sunLength!==h||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==w||N.hemiLength!==b||N.numSunShadows!==f||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==_||N.numSpotMaps!==S||N.numLightProbes!==C)&&(i.sun.length=h,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-U,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=C,N.sunLength=h,N.directionalLength=m,N.pointLength=g,N.spotLength=y,N.rectAreaLength=w,N.hemiLength=b,N.numSunShadows=f,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=_,N.numSpotMaps=S,N.numLightProbes=C,i.version=wx++)}function l(c,u){let d=0,p=0,h=0,f=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let b=c[y];if(b.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(b.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=i.point[h];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function pd(n){let e=new Ex(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ax(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pd(n),e.set(s,[o])):r>=a.length?(o=new pd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`,Ix=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Px=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],md=new lt,da=new B,eh=new B;function Lx(n,e,t){let i=new Hi,s=new De,r=new De,a=new yt,o=new So,l=new wo,c={},u=t.maxTextureSize,d={[Jn]:gn,[gn]:Jn,[xn]:xn},p=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Cx,fragmentShader:Rx}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let f=new vt;f.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let g=this.type;this.render=function(T,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===hu&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let U=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Si),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=g!==this.type;H&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(W=>W.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,W=T.length;I<W;I++){let $=T[I],X=$.shadow;if(X===void 0){Be("WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ae=X.getFrameExtents();s.multiply(ae),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,X.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||H===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ir){if($.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Bt(s.x,s.y,{format:qi,type:en,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),X.map.texture.name=$.name+".shadowMap",X.map.depthTexture=new Mi(s.x,s.y,Qn),X.map.depthTexture.name=$.name+".shadowMapDepth",X.map.depthTexture.format=bi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=qt,X.map.depthTexture.magFilter=qt}else $.isPointLight?(X.map=new pa(s.x),X.map.depthTexture=new zr(s.x,jn)):(X.map=new Bt(s.x,s.y),X.map.depthTexture=new Mi(s.x,s.y,jn)),X.map.depthTexture.name=$.name+".shadowMap",X.map.depthTexture.format=bi,this.type===Kr?(X.map.depthTexture.compareFunction=q?Fc:kc,X.map.depthTexture.minFilter=Qt,X.map.depthTexture.magFilter=Qt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=qt,X.map.depthTexture.magFilter=qt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let re=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();$.isPointLight!==!0&&X.updateMatrices($,S);let le=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Ce=0;Ce<re;Ce++){let ze=X.getCamera(Ce);if($.isPointLight){let te=X.camera,ge=X.matrix,we=$.distance||te.far;we!==te.far&&(te.far=we,te.updateProjectionMatrix()),da.setFromMatrixPosition($.matrixWorld),te.position.copy(da),eh.copy(te.position),eh.add(Ix[Ce]),te.up.copy(Px[Ce]),te.lookAt(eh),te.updateMatrixWorld(),ge.makeTranslation(-da.x,-da.y,-da.z),md.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X._frustum.setFromProjectionMatrix(md,te.coordinateSystem,te.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(X.map),n.clear());let te=X.getViewport(Ce);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),O.viewport(a)}i=X.getFrustum(Ce),b(_,S,ze,$,le,this.type)}X.isPointLightShadow!==!0&&this.type===ir&&y(X,S),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(U,C,N)};function y(T,_){let S=e.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new Bt(s.x,s.y,{format:qi,type:en}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,S,p,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,S,h,x,null)}function w(T,_,S,U){let C=null,N=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=C.uuid,H=_.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let W=I[H];W===void 0&&(W=C.clone(),I[H]=W,_.addEventListener("dispose",E)),C=W}if(C.visible=_.visible,C.wireframe=_.wireframe,U===ir?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=S}return C}function b(T,_,S,U,C,N){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===ir)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let I=e.update(T),W=T.material;if(Array.isArray(W)){let $=I.groups;for(let X=0,ae=$.length;X<ae;X++){let q=$[X],re=W[q.materialIndex];if(re&&re.visible){let le=w(T,re,U,N);T.onBeforeShadow(n,T,_,S,I,le,q),n.renderBufferDirect(S,null,I,le,T,q),T.onAfterShadow(n,T,_,S,I,le,q)}}}else if(W.visible){let $=w(T,W,U,N);T.onBeforeShadow(n,T,_,S,I,$,null),n.renderBufferDirect(S,null,I,$,T,null),T.onAfterShadow(n,T,_,S,I,$,null)}}let H=T.children;for(let I=0,W=H.length;I<W;I++)b(H[I],_,S,U,C,N)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let U=c[S],C=T.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function Nx(n,e){function t(){let P=!1,ie=new yt,K=null,pe=new yt(0,0,0,0);return{setMask:function(R){K!==R&&!P&&(n.colorMask(R,R,R,R),K=R)},setLocked:function(R){P=R},setClear:function(R,D,Z,ee,J){J===!0&&(R*=ee,D*=ee,Z*=ee),ie.set(R,D,Z,ee),pe.equals(ie)===!1&&(n.clearColor(R,D,Z,ee),pe.copy(ie))},reset:function(){P=!1,K=null,pe.set(-1,0,0,0)}}}function i(){let P=!1,ie=!1,K=null,pe=null,R=null;return{setReversed:function(D){if(ie!==D){let Z=e.get("EXT_clip_control");D?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),ie=D;let ee=R;R=null,this.setClear(ee)}},getReversed:function(){return ie},setTest:function(D){D?be(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(D){K!==D&&!P&&(n.depthMask(D),K=D)},setFunc:function(D){if(ie&&(D=Wu[D]),pe!==D){switch(D){case so:n.depthFunc(n.NEVER);break;case ro:n.depthFunc(n.ALWAYS);break;case ao:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case oo:n.depthFunc(n.EQUAL);break;case lo:n.depthFunc(n.GEQUAL);break;case co:n.depthFunc(n.GREATER);break;case ho:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=D}},setLocked:function(D){P=D},setClear:function(D){R!==D&&(R=D,ie&&(D=1-D),n.clearDepth(D))},reset:function(){P=!1,K=null,pe=null,R=null,ie=!1}}}function s(){let P=!1,ie=null,K=null,pe=null,R=null,D=null,Z=null,ee=null,J=null;return{setTest:function(he){P||(he?be(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(he){ie!==he&&!P&&(n.stencilMask(he),ie=he)},setFunc:function(he,ve,ce){(K!==he||pe!==ve||R!==ce)&&(n.stencilFunc(he,ve,ce),K=he,pe=ve,R=ce)},setOp:function(he,ve,ce){(D!==he||Z!==ve||ee!==ce)&&(n.stencilOp(he,ve,ce),D=he,Z=ve,ee=ce)},setLocked:function(he){P=he},setClear:function(he){J!==he&&(n.clearStencil(he),J=he)},reset:function(){P=!1,ie=null,K=null,pe=null,R=null,D=null,Z=null,ee=null,J=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},p={},h=new WeakMap,f=[],x=null,m=!1,g=null,y=null,w=null,b=null,E=null,T=null,_=null,S=new Pe(0,0,0),U=0,C=!1,N=null,O=null,H=null,I=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ae>=1):q.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ae>=2);let re=null,le={},Ce=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),te=new yt().fromArray(Ce),ge=new yt().fromArray(ze);function we(P,ie,K,pe){let R=new Uint8Array(4),D=n.createTexture();n.bindTexture(P,D),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<K;Z++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,R):n.texImage2D(ie+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,R);return D}let Ne={};Ne[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(n.DEPTH_TEST),a.setFunc(Gs),Gt(!1),ct(wc),be(n.CULL_FACE),Ut(Si);function be(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Ve(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function xt(P,ie){return p[P]!==ie?(n.bindFramebuffer(P,ie),p[P]=ie,P===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ie),P===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ie(P,ie){let K=f,pe=!1;if(P){K=h.get(ie),K===void 0&&(K=[],h.set(ie,K));let R=P.textures;if(K.length!==R.length||K[0]!==n.COLOR_ATTACHMENT0){for(let D=0,Z=R.length;D<Z;D++)K[D]=n.COLOR_ATTACHMENT0+D;K.length=R.length,pe=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,pe=!0);pe&&n.drawBuffers(K)}function tt(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let at={[fs]:n.FUNC_ADD,[du]:n.FUNC_SUBTRACT,[fu]:n.FUNC_REVERSE_SUBTRACT};at[pu]=n.MIN,at[mu]=n.MAX;let We={[gu]:n.ZERO,[xu]:n.ONE,[_u]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[wu]:n.SRC_ALPHA_SATURATE,[Mu]:n.DST_COLOR,[vu]:n.DST_ALPHA,[yu]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[Su]:n.ONE_MINUS_DST_COLOR,[bu]:n.ONE_MINUS_DST_ALPHA,[Tu]:n.CONSTANT_COLOR,[Eu]:n.ONE_MINUS_CONSTANT_COLOR,[Au]:n.CONSTANT_ALPHA,[Cu]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(P,ie,K,pe,R,D,Z,ee,J,he){if(P===Si){m===!0&&(Ve(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),P!==uu){if(P!==g||he!==C){if((y!==fs||E!==fs)&&(n.blendEquation(n.FUNC_ADD),y=fs,E=fs),he)switch(P){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",P);break}else switch(P){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",P);break}w=null,b=null,T=null,_=null,S.set(0,0,0),U=0,g=P,C=he}return}R=R||ie,D=D||K,Z=Z||pe,(ie!==y||R!==E)&&(n.blendEquationSeparate(at[ie],at[R]),y=ie,E=R),(K!==w||pe!==b||D!==T||Z!==_)&&(n.blendFuncSeparate(We[K],We[pe],We[D],We[Z]),w=K,b=pe,T=D,_=Z),(ee.equals(S)===!1||J!==U)&&(n.blendColor(ee.r,ee.g,ee.b,J),S.copy(ee),U=J),g=P,C=!1}function _t(P,ie){P.side===xn?Ve(n.CULL_FACE):be(n.CULL_FACE);let K=P.side===gn;ie&&(K=!K),Gt(K),P.blending===sr&&P.transparent===!1?Ut(Si):Ut(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let pe=P.stencilWrite;o.setTest(pe),pe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Mt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(P){N!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),N=P)}function ct(P){P!==lu?(be(n.CULL_FACE),P!==O&&(P===wc?n.cullFace(n.BACK):P===cu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),O=P}function nn(P){P!==H&&(X&&n.lineWidth(P),H=P)}function Mt(P,ie,K){P?(be(n.POLYGON_OFFSET_FILL),(I!==ie||W!==K)&&(I=ie,W=K,a.getReversed()&&(ie=-ie,K=-K),n.polygonOffset(ie,K))):Ve(n.POLYGON_OFFSET_FILL)}function vn(P){P?be(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function bn(P){P===void 0&&(P=n.TEXTURE0+$-1),re!==P&&(n.activeTexture(P),re=P)}function Mn(P,ie,K){K===void 0&&(re===null?K=n.TEXTURE0+$-1:K=re);let pe=le[K];pe===void 0&&(pe={type:void 0,texture:void 0},le[K]=pe),(pe.type!==P||pe.texture!==ie)&&(re!==K&&(n.activeTexture(K),re=K),n.bindTexture(P,ie||Ne[P]),pe.type=P,pe.texture=ie)}function k(){let P=le[re];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function An(){try{n.compressedTexImage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function ot(){try{n.texSubImage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function ye(){try{n.texSubImage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function wt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function ke(){try{n.texStorage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function A(){try{n.texStorage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function v(){try{n.texImage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function z(){try{n.texImage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function oe(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function se(P,ie){d[P]!==ie&&(n.pixelStorei(P,ie),d[P]=ie)}function ue(P){te.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),te.copy(P))}function fe(P){ge.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ge.copy(P))}function j(P,ie){let K=c.get(ie);K===void 0&&(K=new WeakMap,c.set(ie,K));let pe=K.get(P);pe===void 0&&(pe=n.getUniformBlockIndex(ie,P.name),n.uniformBlockBinding(ie,pe,pe),K.set(P,pe))}function ne(P,ie,K){let R=c.get(ie).get(P);l[R]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,R,K),l[R]=K)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,le={},p={},l={},h=new WeakMap,f=[],x=null,m=!1,g=null,y=null,w=null,b=null,E=null,T=null,_=null,S=new Pe(0,0,0),U=0,C=!1,N=null,O=null,H=null,I=null,W=null,te.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Ve,bindFramebuffer:xt,drawBuffers:Ie,useProgram:tt,setBlending:Ut,setMaterial:_t,setFlipSided:Gt,setCullFace:ct,setLineWidth:nn,setPolygonOffset:Mt,setScissorTest:vn,activeTexture:bn,bindTexture:Mn,unbindTexture:k,compressedTexImage2D:An,compressedTexImage3D:ht,texImage2D:v,texImage3D:z,pixelStorei:se,getParameter:oe,updateUBOMapping:j,uniformBlockBinding:ne,texStorage2D:ke,texStorage3D:A,texSubImage2D:ot,texSubImage3D:ye,compressedTexSubImage2D:wt,compressedTexSubImage3D:Le,scissor:ue,viewport:fe,reset:de}}function Dx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap,d=new Set,p,h=new WeakMap,f=new Set,x=new FinalizationRegistry(A=>f.delete(A)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):Ir("canvas")}function y(A,v,z){let oe=1,se=ke(A);if((se.width>z||se.height>z)&&(oe=z/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let ue=Math.floor(oe*se.width),fe=Math.floor(oe*se.height);p===void 0&&(p=g(ue,fe));let j=v?g(ue,fe):p;return j.width=ue,j.height=fe,j.getContext("2d").drawImage(A,0,0,ue,fe),Be("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ue+"x"+fe+")."),j}else return"data"in A&&Be("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function w(A){return A.generateMipmaps}function b(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,v,z,oe,se,ue=!1){if(A!==null){if(n[A]!==void 0)return n[A];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;oe&&(fe=e.get("EXT_texture_norm16"),fe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),z===n.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),v===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),z===n.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),z===n.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){let ne=ue?Rr:Ze.getTransfer(se);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=ne===it?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),z===n.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(A,v){let z;return A?v===null||v===jn||v===gs?z=n.DEPTH24_STENCIL8:v===Qn?z=n.DEPTH32F_STENCIL8:v===ar&&(z=n.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===jn||v===gs?z=n.DEPTH_COMPONENT24:v===Qn?z=n.DEPTH_COMPONENT32F:v===ar&&(z=n.DEPTH_COMPONENT16),z}function S(A,v){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==qt&&A.minFilter!==Qt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function U(A){let v=new WeakRef(A);i.get(A).__ref=v,f.add(v),x.register(A,v,v)}function C(A){let v=i.get(A).__ref;v!==void 0&&(f.delete(v),x.unregister(v))}function N(A){H(A.target)}function O(A){I(A.target)}function H(A){A.removeEventListener("dispose",N),C(A),$(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function I(A){A.removeEventListener("dispose",O),C(A),ae(A)}function W(){for(let A of f){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):H(v))}f.clear(),d.clear()}function $(A){let v=i.get(A);if(v.__webglInit===void 0)return;let z=A.source,oe=h.get(z);if(oe){let se=oe[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&X(A),Object.keys(oe).length===0&&h.delete(z)}i.remove(A)}function X(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let z=A.source,oe=h.get(z);delete oe[v.__cacheKey],a.memory.textures--}function ae(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&H(z),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let ue=0;ue<v.__webglFramebuffer[se].length;ue++)n.deleteFramebuffer(v.__webglFramebuffer[se][ue]);else n.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)n.deleteFramebuffer(v.__webglFramebuffer[se]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let oe=A.textures;for(let se=0,ue=oe.length;se<ue;se++){let fe=i.get(oe[se]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(oe[se])}i.remove(A)}let q=0;function re(){q=0}function le(){return q}function Ce(A){q=A}function ze(){let A=q;return A>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function te(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ge(A,v){let z=i.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let oe=A.image;if(oe===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(z,A,v);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function we(A,v){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){_t(z,A,v);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function Ne(A,v){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){_t(z,A,v);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function be(A,v){let z=i.get(A);if(A.version>0&&z.__version!==A.version){Gt(z,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}let Ve={[Vs]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[uo]:n.MIRRORED_REPEAT},xt={[qt]:n.NEAREST,[Pu]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[Fo]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},Ie={[Uu]:n.NEVER,[zc]:n.ALWAYS,[Ou]:n.LESS,[kc]:n.LEQUAL,[Bu]:n.EQUAL,[Fc]:n.GEQUAL,[ku]:n.GREATER,[Fu]:n.NOTEQUAL};function tt(A,v){if(v.type===Qn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Qt||v.magFilter===Fo||v.magFilter===sa||v.magFilter===Kn||v.minFilter===Qt||v.minFilter===Fo||v.minFilter===sa||v.minFilter===Kn)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ve[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ve[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ve[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,xt[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,xt[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ie[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===qt||v.minFilter!==sa&&v.minFilter!==Kn||v.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function at(A,v){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",N),U(v));let oe=v.source,se=h.get(oe);se===void 0&&(se={},h.set(oe,se));let ue=te(v);if(ue!==A.__cacheKey){se[ue]===void 0&&(se[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),se[ue].usedTimes++;let fe=se[A.__cacheKey];fe!==void 0&&(se[A.__cacheKey].usedTimes--,fe.usedTimes===0&&X(v)),A.__cacheKey=ue,A.__webglTexture=se[ue].texture}return z}function We(A,v,z){return Math.floor(Math.floor(A/z)/v)}function Ut(A,v,z,oe){let ue=A.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,oe,v.data);else{ue.sort((P,ie)=>P.start-ie.start);let fe=0;for(let P=1;P<ue.length;P++){let ie=ue[fe],K=ue[P],pe=ie.start+ie.count,R=We(K.start,v.width,4),D=We(ie.start,v.width,4);K.start<=pe+1&&R===D&&We(K.start+K.count-1,v.width,4)===R?ie.count=Math.max(ie.count,K.start+K.count-ie.start):(++fe,ue[fe]=K)}ue.length=fe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let P=0,ie=ue.length;P<ie;P++){let K=ue[P],pe=Math.floor(K.start/4),R=Math.ceil(K.count/4),D=pe%v.width,Z=Math.floor(pe/v.width),ee=R,J=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,D),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,D,Z,ee,J,z,oe,v.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function _t(A,v,z){let oe=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(oe=n.TEXTURE_3D);let se=at(A,v),ue=v.source;t.bindTexture(oe,A.__webglTexture,n.TEXTURE0+z);let fe=i.get(ue);if(ue.version!==fe.__version||se===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let J=Ze.getPrimaries(Ze.workingColorSpace),he=v.colorSpace===Ei?null:Ze.getPrimaries(v.colorSpace),ve=v.colorSpace===Ei||J===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ne=y(v.image,!1,s.maxTextureSize);ne=Le(v,ne);let de=r.convert(v.format,v.colorSpace),P=r.convert(v.type),ie=T(v.internalFormat,de,P,v.normalized,v.colorSpace,v.isVideoTexture);tt(oe,v);let K,pe=v.mipmaps,R=v.isVideoTexture!==!0,D=fe.__version===void 0||se===!0,Z=ue.dataReady,ee=S(v,ne);if(v.isDepthTexture)ie=_(v.format===Ti,v.type),D&&(R?t.texStorage2D(n.TEXTURE_2D,1,ie,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,de,P,null));else if(v.isDataTexture)if(pe.length>0){R&&D&&t.texStorage2D(n.TEXTURE_2D,ee,ie,pe[0].width,pe[0].height);for(let J=0,he=pe.length;J<he;J++)K=pe[J],R?Z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,K.width,K.height,de,P,K.data):t.texImage2D(n.TEXTURE_2D,J,ie,K.width,K.height,0,de,P,K.data);v.generateMipmaps=!1}else R?(D&&t.texStorage2D(n.TEXTURE_2D,ee,ie,ne.width,ne.height),Z&&Ut(v,ne,de,P)):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,de,P,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){R&&D&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ee,ie,pe[0].width,pe[0].height,ne.depth);for(let J=0,he=pe.length;J<he;J++)if(K=pe[J],v.format!==ei)if(de!==null)if(R){if(Z)if(v.layerUpdates.size>0){let ve=Yc(K.width,K.height,v.format,v.type);for(let ce of v.layerUpdates){let Oe=K.data.subarray(ce*ve/K.data.BYTES_PER_ELEMENT,(ce+1)*ve/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,ce,K.width,K.height,1,de,Oe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,K.width,K.height,ne.depth,de,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ie,K.width,K.height,ne.depth,0,K.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,K.width,K.height,ne.depth,de,P,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,ie,K.width,K.height,ne.depth,0,de,P,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{R&&D&&t.texStorage2D(n.TEXTURE_2D,ee,ie,pe[0].width,pe[0].height);for(let J=0,he=pe.length;J<he;J++)K=pe[J],v.format!==ei?de!==null?R?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,K.width,K.height,de,K.data):t.compressedTexImage2D(n.TEXTURE_2D,J,ie,K.width,K.height,0,K.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?Z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,K.width,K.height,de,P,K.data):t.texImage2D(n.TEXTURE_2D,J,ie,K.width,K.height,0,de,P,K.data)}else if(v.isDataArrayTexture)if(R){if(D&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ee,ie,ne.width,ne.height,ne.depth),Z)if(v.layerUpdates.size>0){let J=Yc(ne.width,ne.height,v.format,v.type);for(let he of v.layerUpdates){let ve=ne.data.subarray(he*J/ne.data.BYTES_PER_ELEMENT,(he+1)*J/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,ne.width,ne.height,1,de,P,ve)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,P,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,de,P,ne.data);else if(v.isData3DTexture)R?(D&&t.texStorage3D(n.TEXTURE_3D,ee,ie,ne.width,ne.height,ne.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,P,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,de,P,ne.data);else if(v.isFramebufferTexture){if(D)if(R)t.texStorage2D(n.TEXTURE_2D,ee,ie,ne.width,ne.height);else{let J=ne.width,he=ne.height;for(let ve=0;ve<ee;ve++)t.texImage2D(n.TEXTURE_2D,ve,ie,J,he,0,de,P,null),J>>=1,he>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let J=n.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),ne.parentNode!==J){J.appendChild(ne),d.add(v),J.onpaint=he=>{let ve=he.changedElements;for(let ce of d)ve.includes(ce.image)&&(ce.needsUpdate=!0)},J.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let ve=n.RGBA,ce=n.RGBA,Oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ve,ce,Oe,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(R&&D){let J=ke(pe[0]);t.texStorage2D(n.TEXTURE_2D,ee,ie,J.width,J.height)}for(let J=0,he=pe.length;J<he;J++)K=pe[J],R?Z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,de,P,K):t.texImage2D(n.TEXTURE_2D,J,ie,de,P,K);v.generateMipmaps=!1}else if(R){if(D){let J=ke(ne);t.texStorage2D(n.TEXTURE_2D,ee,ie,J.width,J.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,P,ne)}else t.texImage2D(n.TEXTURE_2D,0,ie,de,P,ne);w(v)&&v.mipmapsAutoUpdate===!0&&b(oe),fe.__version=ue.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Gt(A,v,z){if(v.image.length!==6)return;let oe=at(A,v),se=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let ue=i.get(se);if(se.version!==ue.__version||oe===!0){t.activeTexture(n.TEXTURE0+z);let fe=Ze.getPrimaries(Ze.workingColorSpace),j=v.colorSpace===Ei?null:Ze.getPrimaries(v.colorSpace),ne=v.colorSpace===Ei||fe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let de=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,ie=[];for(let ce=0;ce<6;ce++)!de&&!P?ie[ce]=y(v.image[ce],!0,s.maxCubemapSize):ie[ce]=P?v.image[ce].image:v.image[ce],ie[ce]=Le(v,ie[ce]);let K=ie[0],pe=r.convert(v.format,v.colorSpace),R=r.convert(v.type),D=T(v.internalFormat,pe,R,v.normalized,v.colorSpace),Z=v.isVideoTexture!==!0,ee=ue.__version===void 0||oe===!0,J=se.dataReady,he=S(v,K);tt(n.TEXTURE_CUBE_MAP,v);let ve;if(v.isDepthTexture){if(D=_(v.format===Ti,v.type),ee)if(Z)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,D,K.width,K.height);else for(let ce=0;ce<6;ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,D,K.width,K.height,0,pe,R,null)}else if(de){Z&&ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,D,K.width,K.height);for(let ce=0;ce<6;ce++){ve=ie[ce].mipmaps;for(let Oe=0;Oe<ve.length;Oe++){let Xe=ve[Oe];v.format!==ei?pe!==null?Z?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,0,0,Xe.width,Xe.height,pe,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,D,Xe.width,Xe.height,0,Xe.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,0,0,Xe.width,Xe.height,pe,R,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,D,Xe.width,Xe.height,0,pe,R,Xe.data)}}}else{if(ve=v.mipmaps,Z&&ee){ve.length>0&&he++;let ce=ke(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,D,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(P){Z?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ie[ce].width,ie[ce].height,pe,R,ie[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,D,ie[ce].width,ie[ce].height,0,pe,R,ie[ce].data);for(let Oe=0;Oe<ve.length;Oe++){let ft=ve[Oe].image[ce].image;Z?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,0,0,ft.width,ft.height,pe,R,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,D,ft.width,ft.height,0,pe,R,ft.data)}}else{Z?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,pe,R,ie[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,D,pe,R,ie[ce]);for(let Oe=0;Oe<ve.length;Oe++){let Xe=ve[Oe];Z?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,0,0,pe,R,Xe.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,D,pe,R,Xe.image[ce])}}}w(v)&&v.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ue.__version=se.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ct(A,v,z,oe,se,ue){let fe=r.convert(z.format,z.colorSpace),j=r.convert(z.type),ne=T(z.internalFormat,fe,j,z.normalized,z.colorSpace),de=i.get(v),P=i.get(z);if(P.__renderTarget=v,!de.__hasExternalTextures){let ie=Math.max(1,v.width>>ue),K=Math.max(1,v.height>>ue);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ue,ne,ie,K,v.depth,0,fe,j,null):t.texImage2D(se,ue,ne,ie,K,0,fe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ye(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,P.__webglTexture,0,ot(v)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,P.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nn(A,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let oe=v.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,ue=_(v.stencilBuffer,se),fe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(v),ue,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(v),ue,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ue,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,A)}else{let oe=v.textures;for(let se=0;se<oe.length;se++){let ue=oe[se],fe=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),ne=T(ue.internalFormat,fe,j,ue.normalized,ue.colorSpace);ye(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(v),ne,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(v),ne,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ne,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(A,v,z){let oe=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(v.depthTexture);se.__renderTarget=v;let ue=oe?v.depthTexture.image[0]:v.depthTexture.image;(!se.__webglTexture||ue.width!==v.width||ue.height!==v.height)&&(ue.width=v.width,ue.height=v.height,v.depthTexture.needsUpdate=!0),oe?be(v.depthTexture,0):ge(v.depthTexture,0);let fe=se.__webglTexture,j=ot(v),ne=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,de=v.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===bi)ye(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ne,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,de,ne,fe,0);else if(v.depthTexture.format===Ti)ye(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ne,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,de,ne,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(A){let v=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let oe=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),oe){let se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=oe}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let oe=0;oe<6;oe++)Mt(v.__webglFramebuffer[oe],A,oe);else A.texture.mipmaps.length>0?Mt(v.__webglFramebuffer[0],A,0):Mt(v.__webglFramebuffer,A,0);else if(z){v.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[oe]),v.__webglDepthbuffer[oe]===void 0)v.__webglDepthbuffer[oe]=n.createRenderbuffer(),nn(v.__webglDepthbuffer[oe],A,!1);else{let se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),nn(v.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(A,v,z){let oe=i.get(A);v!==void 0&&ct(oe.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&vn(A)}function Mn(A){let v=A.texture,z=i.get(A),oe=i.get(v);A.addEventListener("dispose",O),U(A);let se=A.textures,ue=A.isWebGLCubeRenderTarget===!0,fe=se.length>1;if(fe||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=v.version,a.memory.textures++),ue){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let ne=0;ne<v.mipmaps.length;ne++)z.__webglFramebuffer[j][ne]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(fe)for(let j=0,ne=se.length;j<ne;j++){let de=i.get(se[j]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ye(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<se.length;j++){let ne=se[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let de=r.convert(ne.format,ne.colorSpace),P=r.convert(ne.type),ie=T(ne.internalFormat,de,P,ne.normalized,ne.colorSpace,A.isXRRenderTarget===!0),K=ot(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,ie,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),nn(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),tt(n.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)ct(z.__webglFramebuffer[j][ne],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ne);else ct(z.__webglFramebuffer[j],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(v)?b(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,ne=se.length;j<ne;j++){let de=se[j],P=i.get(de),ie=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,P.__webglTexture),tt(ie,de),ct(z.__webglFramebuffer,A,de,n.COLOR_ATTACHMENT0+j,ie,0),w(de)&&b(ie)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,oe.__webglTexture),tt(j,v),v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)ct(z.__webglFramebuffer[ne],A,v,n.COLOR_ATTACHMENT0,j,ne);else ct(z.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,j,0);w(v)?b(j):v.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&vn(A)}function k(A){let v=A.textures;for(let z=0,oe=v.length;z<oe;z++){let se=v[z];if(w(se)&&se.mipmapsAutoUpdate===!0){let ue=E(A),fe=i.get(se).__webglTexture;t.bindTexture(ue,fe),b(ue),t.unbindTexture()}}}let An=[];function ht(A){if(A.samples>0){if(ye(A)===!1){let v=A.textures,z=A.width,oe=A.height,se=n.COLOR_BUFFER_BIT,ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(A),j=v.length>1;if(j)for(let de=0;de<v.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let de=0;de<v.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);let P=i.get(v[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,z,oe,0,0,z,oe,se,n.NEAREST),l===!0&&(An.length=0,An.push(n.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&An.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,An))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let de=0;de<v.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);let P=i.get(v[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ot(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function wt(A){let v=a.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Le(A,v){let z=A.colorSpace,oe=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Cr&&z!==Ei&&(Ze.getTransfer(z)===it?(oe!==ei||se!==Tn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",z)),v}function ke(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=Ce,this.setTexture2D=ge,this.setTexture2DArray=we,this.setTexture3D=Ne,this.setTextureCube=be,this.rebindTextures=bn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=ye,this.dispose=W}function Ux(n,e){function t(i,s=Ei){let r,a=Ze.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===Ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Go)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pc)return n.BYTE;if(i===Lc)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===zo)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===en)return n.HALF_FLOAT;if(i===Uc)return n.ALPHA;if(i===Oc)return n.RGB;if(i===ei)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===Vo)return n.RED_INTEGER;if(i===qi)return n.RG;if(i===Wo)return n.RG_INTEGER;if(i===Xo)return n.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===la)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Yo||i===$o||i===Zo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jo||i===Ko||i===jo||i===Qo||i===el||i===ca||i===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jo||i===Ko)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qo)return r.COMPRESSED_R11_EAC;if(i===el)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return r.COMPRESSED_RG11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===xl||i===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===vl||i===ha||i===bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:Ox,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new ds(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends ri{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,p=null,h=null,f=null,x=typeof XRWebGLBinding!="undefined",m=new oh,g={},y=t.getContextAttributes(),w=null,b=null,E=[],T=[],_=new De,S=null,U=null,C=new jt;C.viewport=new yt;let N=new jt;N.viewport=new yt;let O=[C,N],H=new Uo,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ge=E[te];return ge===void 0&&(ge=new Ys,E[te]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(te){let ge=E[te];return ge===void 0&&(ge=new Ys,E[te]=ge),ge.getGripSpace()},this.getHand=function(te){let ge=E[te];return ge===void 0&&(ge=new Ys,E[te]=ge),ge.getHandSpace()};function $(te){let ge=T.indexOf(te.inputSource);if(ge===-1)return;let we=E[ge];we!==void 0&&(we.update(te.inputSource,te.frame,c||a),we.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let te=0;te<E.length;te++){let ge=T[te];ge!==null&&(T[te]=null,E[te].disconnect(ge))}I=null,W=null,m.reset();for(let te in g)delete g[te];if(e.setRenderTarget(w),h=null,p=null,d=null,s=null,b=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),U!==null){let te=U.camera;te.fov=U.fov,te.zoom=U.zoom,te.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?Ti:bi,Ne=y.stencil?gs:jn);let Ve={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Ve),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new Bt(p.textureWidth,p.textureHeight,{format:ei,type:Tn,depthTexture:new Mi(p.textureWidth,p.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Bt(h.framebufferWidth,h.framebufferHeight,{format:ei,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(te){for(let ge=0;ge<te.removed.length;ge++){let we=te.removed[ge],Ne=T.indexOf(we);Ne>=0&&(T[Ne]=null,E[Ne].disconnect(we))}for(let ge=0;ge<te.added.length;ge++){let we=te.added[ge],Ne=T.indexOf(we);if(Ne===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=T.length){T.push(we),Ne=Ve;break}else if(T[Ve]===null){T[Ve]=we,Ne=Ve;break}if(Ne===-1)break}let be=E[Ne];be&&be.connect(we)}}function q(te,ge){ge===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ge.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ge=te.near,we=te.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(we=m.depthFar)),H.near=N.near=C.near=ge,H.far=N.far=C.far=we,(I!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,W=H.far),H.layers.mask=te.layers.mask|6,C.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Ne=te.parent,be=H.cameras;q(H,Ne);for(let Ve=0;Ve<be.length;Ve++)q(be[Ve],Ne);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&te.isPerspectiveCamera&&(U={camera:te,fov:te.fov,zoom:te.zoom}),re(te,H,Ne)};function re(te,ge,we){we===null?te.matrix.copy(ge.matrixWorld):(te.matrix.copy(we.matrixWorld),te.matrix.invert(),te.matrix.multiply(ge.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ge.projectionMatrix),te.projectionMatrixInverse.copy(ge.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Pr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(te){l=te,p!==null&&(p.fixedFoveation=te),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(te){return g[te]};let le=null;function Ce(te,ge){if(u=ge.getViewerPose(c||a),f=ge,u!==null){let we=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Ne=!1;we.length!==H.cameras.length&&(H.cameras.length=0,Ne=!0);for(let Ie=0;Ie<we.length;Ie++){let tt=we[Ie],at=null;if(h!==null)at=h.getViewport(tt);else{let Ut=d.getViewSubImage(p,tt);at=Ut.viewport,Ie===0&&(e.setRenderTargetTextures(b,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(b))}let We=O[Ie];We===void 0&&(We=new jt,We.layers.enable(Ie),We.viewport=new yt,O[Ie]=We),We.matrix.fromArray(tt.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(tt.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(at.x,at.y,at.width,at.height),Ie===0&&(H.matrix.copy(We.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ne===!0&&H.cameras.push(We)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ie=d.getDepthInformation(we[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Ie=0;Ie<we.length;Ie++){let tt=we[Ie].camera;if(tt){let at=g[tt];at||(at=new Hr,g[tt]=at);let We=d.getCameraImage(tt);at.sourceTexture=We}}}}for(let we=0;we<E.length;we++){let Ne=T[we],be=E[we];Ne!==null&&be!==void 0&&be.update(Ne,ge,c||a)}le&&le(te,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),f=null}let ze=new gd;ze.setAnimationLoop(Ce),this.setAnimationLoop=function(te){le=te},this.dispose=function(){}}},kx=new lt,Ed=new He;Ed.set(-1,0,0,0,1,0,0,0,1);function Fx(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Wc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&h(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,b=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ed),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zx(n,e,t,i){let s={},r={};function a(y,w){let b=w.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,w){let b=s[y.id];b===void 0&&(f(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let E=w.program;i.updateUBOMapping(y,E);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=n.createBuffer(),b=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],b=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,_=b.length;T<_;T++){let S=b[T];if(Array.isArray(S))for(let U=0,C=S.length;U<C;U++)u(S[U],T,U,E);else u(S,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,w,b,E){if(p(y,w,b,E)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let U=0;U<_.length;U++){let C=_[U],N=x(C,!0);d(C,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function d(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function p(y,w,b,E){let T=y.value,_=w+"_"+b;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let S=E[_],U=!1;for(let C=0;C<T.length;C++)h(T[C],S,C)===!0&&(U=!0);return U}return h(T,E,_)}function h(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let E=w[b];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function f(y){let w=y.uniforms,b=0,E=16;for(let _=0,S=w.length;_<S;_++){let U=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,N=U.length;C<N;C++){let O=U[C],H=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(w[_])||Array.isArray(O.value),W=b;for(let X=0,ae=H.length;X<ae;X++){let q=H[X],re=x(q,I),le=b%E,Ce=le%re.boundary,ze=le+Ce;b+=Ce,ze!==0&&E-ze<re.storage&&(b+=E-ze),X===0&&(W=b),b+=re.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((b-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let T=b%E;return T>0&&(b+=E-T),y.__size=b,y.__cache={},this}function x(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Gx(){return li===null&&(li=new xo(Hx,16,16,qi,en),li.name="DFG_LUT",li.minFilter=Qt,li.magFilter=Qt,li.wrapS=si,li.wrapT=si,li.generateMipmaps=!1,li.needsUpdate=!0),li}var El=class{constructor(e={}){let{canvas:t=Hu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:h=Tn}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=h,m=new Set([Xo,Wo,Vo]),g=new Set([Tn,jn,ar,gs,Ho,Go]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,T=null,_=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,O=null,H=null,I=null,W=null;this._outputColorSpace=Kt;let $=0,X=0,ae=null,q=-1,re=null,le=new yt,Ce=new yt,ze=null,te=new Pe(0),ge=0,we=t.width,Ne=t.height,be=1,Ve=null,xt=null,Ie=new yt(0,0,we,Ne),tt=new yt(0,0,we,Ne),at=!1,We=new Hi,Ut=new _o,_t=!1,Gt=!1,ct=new lt,nn=new B,Mt=new yt,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function Mn(){return ae===null?be:1}let k=i;function An(M,L){return t.getContext(M,L)}let ht,ot,ye,wt,Le,ke,A,v,z,oe,se,ue,fe,j,ne,de,P,ie,K,pe,R,D,Z;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ce,!1),k===null){let L="webgl2";if(k=An(L,M),k===null)throw An(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(M){throw t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Fe("WebGLRenderer: "+M.message),M}function ee(){ht=new Qm(k),ht.init(),R=new Ux(k,ht),ot=new Gm(k,ht,e,R),ye=new Nx(k,ht),ot.reversedDepthBuffer&&p&&ye.buffers.depth.setReversed(!0),H=k.createFramebuffer(),I=k.createFramebuffer(),W=k.createFramebuffer(),wt=new ng(k),Le=new yx,ke=new Dx(k,ht,ye,Le,ot,R,wt),A=new jm(C),v=new sp(k),D=new zm(k,v),z=new eg(k,v,wt,D),oe=new sg(k,z,v,D,wt),ie=new ig(k,ot,ke),ne=new Vm(Le),se=new _x(C,A,ht,ot,D,ne),ue=new Fx(C,Le),fe=new bx,j=new Ax(ht),P=new Fm(C,A,ye,oe,f,l),de=new Lx(C,oe,ot),Z=new zx(k,wt,ot,ye),K=new Hm(k,ht,wt),pe=new tg(k,ht,wt),wt.programs=se.programs,C.capabilities=ot,C.extensions=ht,C.properties=Le,C.renderLists=fe,C.shadowMap=de,C.state=ye,C.info=wt}x!==Tn&&(U=new ag(x,t.width,t.height,o,s,r));let J=new lh(C,k);this.xr=J,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=ht.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ht.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(M){M!==void 0&&(be=M,this.setSize(we,Ne,!1))},this.getSize=function(M){return M.set(we,Ne)},this.setSize=function(M,L,V=!0){if(J.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}we=M,Ne=L,t.width=Math.floor(M*be),t.height=Math.floor(L*be),V===!0&&(t.style.width=M+"px",t.style.height=L+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(we*be,Ne*be).floor()},this.setDrawingBufferSize=function(M,L,V){we=M,Ne=L,be=V,t.width=Math.floor(M*V),t.height=Math.floor(L*V),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===Tn){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(le)},this.getViewport=function(M){return M.copy(Ie)},this.setViewport=function(M,L,V,F){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,L,V,F),ye.viewport(le.copy(Ie).multiplyScalar(Mn()).round())},this.getScissor=function(M){return M.copy(tt)},this.setScissor=function(M,L,V,F){M.isVector4?tt.set(M.x,M.y,M.z,M.w):tt.set(M,L,V,F),ye.scissor(Ce.copy(tt).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(M){ye.setScissorTest(at=M)},this.setOpaqueSort=function(M){Ve=M},this.setTransparentSort=function(M){xt=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,V=!0){let F=0;if(M){let G=!1;if(ae!==null){let xe=ae.texture.format;G=m.has(xe)}if(G){let xe=ae.texture.type,Te=g.has(xe),me=P.getClearColor(),Se=P.getClearAlpha(),Re=me.r,qe=me.g,Je=me.b;Te?(y[0]=Re,y[1]=qe,y[2]=Je,y[3]=Se,k.clearBufferuiv(k.COLOR,0,y)):(w[0]=Re,w[1]=qe,w[2]=Je,w[3]=Se,k.clearBufferiv(k.COLOR,0,w))}else F|=k.COLOR_BUFFER_BIT}L&&(F|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&k.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),P.dispose(),fe.dispose(),j.dispose(),ke.dispose(),Le.dispose(),A.dispose(),oe.dispose(),z.dispose(),D.dispose(),Z.dispose(),se.dispose(),J.dispose(),J.removeEventListener("sessionstart",ni),J.removeEventListener("sessionend",Cn),It.stop()};function he(M){M.preventDefault(),Gc("WebGLRenderer: Context Lost."),N=!0}function ve(){Gc("WebGLRenderer: Context Restored."),N=!1;let M=wt.autoReset,L=de.enabled,V=de.autoUpdate,F=de.needsUpdate,G=de.type;ee(),wt.autoReset=M,de.enabled=L,de.autoUpdate=V,de.needsUpdate=F,de.type=G}function ce(M){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Oe(M){let L=M.target;L.removeEventListener("dispose",Oe),Xe(L)}function Xe(M){ft(M),Le.remove(M)}function ft(M){let L=Le.get(M).programs;L!==void 0&&(L.forEach(function(V){se.releaseProgram(V)}),M.isShaderMaterial&&se.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,V,F,G,xe){L===null&&(L=vn);let Te=G.isMesh&&G.matrixWorld.determinantAffine()<0,me=ut(M,L,V,F,G);ye.setMaterial(F,Te);let Se=V.index,Re=1;if(F.wireframe===!0){if(Se=z.getWireframeAttribute(V),Se===void 0)return;Re=2}let qe=V.drawRange,Je=V.attributes.position,Ee=qe.start*Re,Ke=(qe.start+qe.count)*Re;xe!==null&&(Ee=Math.max(Ee,xe.start*Re),Ke=Math.min(Ke,(xe.start+xe.count)*Re)),Se!==null?(Ee=Math.max(Ee,0),Ke=Math.min(Ke,Se.count)):Je!=null&&(Ee=Math.max(Ee,0),Ke=Math.min(Ke,Je.count));let Pt=Ke-Ee;if(Pt<0||Pt===1/0)return;D.setup(G,F,me,V,Se);let pt,dt=K;if(Se!==null&&(pt=v.get(Se),dt=pe,dt.setIndex(pt)),G.isMesh)F.wireframe===!0?(ye.setLineWidth(F.wireframeLinewidth*Mn()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(G.isLine){let sn=F.linewidth;sn===void 0&&(sn=1),ye.setLineWidth(sn*Mn()),G.isLineSegments?dt.setMode(k.LINES):G.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else G.isPoints?dt.setMode(k.POINTS):G.isSprite&&dt.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let sn=G._multiDrawStarts,Ae=G._multiDrawCounts,fn=G._multiDrawCount,st=Se?v.get(Se).bytesPerElement:1,is=Le.get(F).currentProgram.getUniforms();for(let rn=0;rn<fn;rn++)is.setValue(k,"_gl_DrawID",rn),dt.render(sn[rn]/st,Ae[rn])}else if(G.isInstancedMesh)dt.renderInstances(Ee,Pt,G.count);else if(V.isInstancedBufferGeometry){let sn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,sn);dt.renderInstances(Ee,Pt,Ae)}else dt.render(Ee,Pt)};function Zt(M,L,V,F){O!==null&&M.isNodeMaterial&&O.setObject(F,M),_t===!0&&ne.setState(M,V,!1),M.transparent===!0&&M.side===xn&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,On(M,L,F),M.side=Jn,M.needsUpdate=!0,On(M,L,F),M.side=xn):On(M,L,F)}this.compile=function(M,L,V=null){V===null&&(V=M),O!==null&&O.renderStart(M,L,V),T=j.get(V),T.init(L),S.push(T),V.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),M!==V&&M.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Gt=this.localClippingEnabled,_t=ne.init(this.clippingPlanes,Gt),_t===!0&&ne.setGlobalState(this.clippingPlanes,L),O!==null&&de.render(T.state.shadowsArray,V,L);let F=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xe=G.material;if(xe)if(Array.isArray(xe))for(let Te=0;Te<xe.length;Te++){let me=xe[Te];Zt(me,V,L,G),F.add(me)}else Zt(xe,V,L,G),F.add(xe)}),T=S.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(M,L,V=null){let F=this.compile(M,L,V);return new Promise(G=>{function xe(){if(F.forEach(function(Te){let Se=Le.get(Te).currentProgram;(Se===void 0||Se.isReady())&&F.delete(Te)}),F.size===0){G(M);return}setTimeout(xe,10)}ht.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Sn=null;function Pi(M){Sn&&Sn(M)}function ni(){It.stop()}function Cn(){It.start()}let It=new gd;It.setAnimationLoop(Pi),typeof self!="undefined"&&It.setContext(self),this.setAnimationLoop=function(M){Sn=M,J.setAnimationLoop(M),M===null?It.stop():It.start()},J.addEventListener("sessionstart",ni),J.addEventListener("sessionend",Cn),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(M,L);let V=J.enabled===!0&&J.isPresenting===!0,F=U!==null&&(ae===null||V)&&U.begin(C,ae);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(L),L=J.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,L,ae),T=j.get(M,S.length),T.init(L),T.state.textureUnits=ke.getTextureUnits(),S.push(T),ct.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ut.setFromArrayCamera(L):We.setFromProjectionMatrix(ct,kn,L.reversedDepth),Gt=this.localClippingEnabled,_t=ne.init(this.clippingPlanes,Gt),E=fe.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&Un(Te,L,-1/0,C.sortObjects)}Un(M,L,0,C.sortObjects),E.finish(),O!==null&&O.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Ve,xt),bn=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,bn&&P.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),_t===!0&&ne.beginShadows();let G=T.state.shadowsArray;if(de.render(G,M,L),_t===!0&&ne.endShadows(),(F&&U.hasRenderPass())===!1){let Te=E.opaque,me=E.transmissive;if(T.setupLights(),L.isArrayCamera){let Se=L.cameras;if(me.length>0)for(let Re=0,qe=Se.length;Re<qe;Re++){let Je=Se[Re];Vt(Te,me,M,Je)}bn&&P.render(M);for(let Re=0,qe=Se.length;Re<qe;Re++){let Je=Se[Re];hi(E,M,Je,Je.viewport)}}else me.length>0&&Vt(Te,me,M,L),bn&&P.render(M),hi(E,M,L)}ae!==null&&X===0&&(ke.updateMultisampleRenderTarget(ae),ke.updateRenderTargetMipmap(ae)),F&&U.end(C),M.isScene===!0&&M.onAfterRender(C,M,L),D.resetDefaultState(),q=-1,re=null,S.pop(),S.length>0?(T=S[S.length-1],ke.setTextureUnits(T.state.textureUnits),_t===!0&&ne.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function Un(M,L,V,F){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Te=L.isArrayCamera?Ut:We;if(!M.frustumCulled||M.intersectsFrustum(Te)){F&&Mt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ct);let me=oe.update(M),Se=M.material;Se.visible&&E.push(M,me,Se,V,Mt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Te=L.isArrayCamera?Ut:We;if(!M.frustumCulled||M.intersectsFrustum(Te)){let me=oe.update(M),Se=M.material;if(F&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Mt.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Mt.copy(me.boundingSphere.center)),Mt.applyMatrix4(M.matrixWorld).applyMatrix4(ct)),Array.isArray(Se)){let Re=me.groups;for(let qe=0,Je=Re.length;qe<Je;qe++){let Ee=Re[qe],Ke=Se[Ee.materialIndex];Ke&&Ke.visible&&E.push(M,me,Ke,V,Mt.z,Ee,L)}}else Se.visible&&E.push(M,me,Se,V,Mt.z,null,L)}}}let xe=M.children;for(let Te=0,me=xe.length;Te<me;Te++)Un(xe[Te],L,V,F)}function hi(M,L,V,F){let{opaque:G,transmissive:xe,transparent:Te}=M;T.setupLightsView(V),_t===!0&&ne.setGlobalState(C.clippingPlanes,V),F&&ye.viewport(le.copy(F)),G.length>0&&ui(G,L,V),xe.length>0&&ui(xe,L,V),Te.length>0&&ui(Te,L,V),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Vt(M,L,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let Ee=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new Bt(1,1,{generateMipmaps:!0,type:Ee?en:Tn,minFilter:Kn,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let xe=T.state.transmissionRenderTarget[F.id],Te=F.viewport||le;xe.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let me=C.getRenderTarget(),Se=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(te),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),bn&&P.render(V);let qe=C.toneMapping;C.toneMapping=oi;let Je=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),T.setupLightsView(F),_t===!0&&ne.setGlobalState(C.clippingPlanes,F),ui(M,V,F),ke.updateMultisampleRenderTarget(xe),ke.updateRenderTargetMipmap(xe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ke=0,Pt=L.length;Ke<Pt;Ke++){let pt=L[Ke],{object:dt,geometry:sn,material:Ae,group:fn}=pt;if(Ae.side===xn&&dt.layers.test(F.layers)){let st=Ae.side;Ae.side=gn,Ae.needsUpdate=!0,Es(dt,V,F,sn,Ae,fn),Ae.side=st,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(ke.updateMultisampleRenderTarget(xe),ke.updateRenderTargetMipmap(xe))}C.setRenderTarget(me,Se,Re),C.setClearColor(te,ge),Je!==void 0&&(F.viewport=Je),C.toneMapping=qe}function ui(M,L,V){let F=L.isScene===!0?L.overrideMaterial:null;for(let G=0,xe=M.length;G<xe;G++){let Te=M[G],{object:me,geometry:Se,group:Re}=Te,qe=Te.material;qe.allowOverride===!0&&F!==null&&(qe=F),me.layers.test(V.layers)&&Es(me,L,V,Se,qe,Re)}}function Es(M,L,V,F,G,xe){O!==null&&G.isNodeMaterial&&O.setObject(M,G),M.onBeforeRender(C,L,V,F,G,xe),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(C,L,V,F,M,xe),G.transparent===!0&&G.side===xn&&G.forceSinglePass===!1?(G.side=gn,G.needsUpdate=!0,C.renderBufferDirect(V,L,F,G,M,xe),G.side=Jn,G.needsUpdate=!0,C.renderBufferDirect(V,L,F,G,M,xe),G.side=xn):C.renderBufferDirect(V,L,F,G,M,xe),M.onAfterRender(C,L,V,F,G,xe)}function di(M){let L=0;for(let V of M)V.texture!==null&&L++;return L}function On(M,L,V){L.isScene!==!0&&(L=vn);let F=Le.get(M),G=T.state.lights,xe=T.state.shadowsArray,Te=G.state.version,me=se.getParameters(M,G.state,xe,L,V,T.state.lightProbeGridArray),Se=se.getProgramCacheKey(me),Re=F.programs;F.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;F.envMap=A.get(M.envMap||F.environment,qe),F.envMapRotation=F.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",Oe),Re=new Map,F.programs=Re,F.programVariants=new Map);let Je=Re.get(Se);if(Je!==void 0){if(F.currentProgram===Je&&F.lightsStateVersion===Te)return fi(M,me),Je}else me.uniforms=se.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,V,me),M.onBeforeCompile(me,C),Je=se.acquireProgram(me,Se),Re.set(Se,Je),F.uniforms=me.uniforms;let Ee=F.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ee.clippingPlanes=ne.uniform),fi(M,me),F.needsLights=Vn(M),F.lightsStateVersion=Te,F.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.lightProbe.value=G.state.probe,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),F.numLightProbeGrids=di(T.state.lightProbeGridArray),F.currentProgram=Je,F.uniformsList=null,Je}function Xl(M,L,V,F,G){let xe=Le.get(M),Te=xe.currentProgram.id+","+F+","+G,me=xe.programVariants.get(Te);return me===void 0?(me=On(M,L,V),xe.programVariants.set(Te,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=F,xe.toneMapping=G),me}function As(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=or.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function fi(M,L){let V=Le.get(M);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function ut(M,L,V,F,G){L.isScene!==!0&&(L=vn),ke.resetTextureUnits();let xe=L.fog,Te=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,me=ae===null?C.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ze.workingColorSpace,Se=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Re=A.get(F.envMap||Te,Se),qe=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Je=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!V.morphAttributes.position,Ke=!!V.morphAttributes.normal,Pt=!!V.morphAttributes.color,pt=oi;F.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(pt=C.toneMapping);let dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,sn=dt!==void 0?dt.length:0,Ae=Le.get(F),fn=T.state.lights;if(_t===!0&&(Gt===!0||M!==re)){let St=M===re&&F.id===q;ne.setState(F,M,St)}let st=!1,is=!1;F.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==fn.state.version||G.isBatchedMesh&&Ae.batching===!1||!G.isBatchedMesh&&Ae.batching===!0||G.isBatchedMesh&&Ae.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ae.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ae.instancing===!1||!G.isInstancedMesh&&Ae.instancing===!0||G.isSkinnedMesh&&Ae.skinning===!1||!G.isSkinnedMesh&&Ae.skinning===!0||G.isInstancedMesh&&Ae.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ae.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ae.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ae.instancingMorph===!1&&G.morphTexture!==null||Ae.envMap!==Re||F.fog===!0&&Ae.fog!==xe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ne.numPlanes||Ae.numIntersection!==ne.numIntersection)||Ae.vertexAlphas!==qe||Ae.vertexTangents!==Je||Ae.morphTargets!==Ee||Ae.morphNormals!==Ke||Ae.morphColors!==Pt||Ae.morphTargetsCount!==sn||Ae.numLightProbeGrids!==di(T.state.lightProbeGridArray)?st=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==pt)&&(is=!0):(st=!0,Ae.__version=F.version);let rn=Ae.currentProgram;(st===!0||is===!0)&&(rn=is===!0?Xl(F,L,G,me,pt):On(F,L,G),O&&F.isNodeMaterial&&O.onUpdateProgram(F,rn,Ae));let Pa=!1,Li=!1,ss=!1,nt=rn.getUniforms(),Jt=Ae.uniforms;if(ye.useProgram(rn.program)&&(Pa=!0,Li=!0,ss=!0),F.id!==q&&(q=F.id,Li=!0),Pa||re!==M){ye.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),nt.setValue(k,"projectionMatrix",M.projectionMatrix),nt.setValue(k,"viewMatrix",M.matrixWorldInverse);let Wt=nt.map.cameraPosition;Wt!==void 0&&Wt.setValue(k,nn.setFromMatrixPosition(M.matrixWorld)),ot.logarithmicDepthBuffer&&nt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&nt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),re!==M&&(re=M,Li=!0,ss=!0)}if(Ae.needsLights&&(fn.state.sunShadowMap.length>0&&nt.setValue(k,"sunShadowMap",fn.state.sunShadowMap,ke),fn.state.directionalShadowMap.length>0&&nt.setValue(k,"directionalShadowMap",fn.state.directionalShadowMap,ke),fn.state.spotShadowMap.length>0&&nt.setValue(k,"spotShadowMap",fn.state.spotShadowMap,ke),fn.state.pointShadowMap.length>0&&nt.setValue(k,"pointShadowMap",fn.state.pointShadowMap,ke)),G.isSkinnedMesh){nt.setOptional(k,G,"bindMatrix"),nt.setOptional(k,G,"bindMatrixInverse");let St=G.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),nt.setValue(k,"boneTexture",St.boneTexture,ke))}G.isBatchedMesh&&(nt.setOptional(k,G,"batchingTexture"),nt.setValue(k,"batchingTexture",G._matricesTexture,ke),nt.setOptional(k,G,"batchingIdTexture"),nt.setValue(k,"batchingIdTexture",G._indirectTexture,ke),nt.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&nt.setValue(k,"batchingColorTexture",G._colorsTexture,ke));let Wn=V.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ie.update(G,V,rn),(Li||Ae.receiveShadow!==G.receiveShadow)&&(Ae.receiveShadow=G.receiveShadow,nt.setValue(k,"receiveShadow",G.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(Jt.envMapIntensity.value=L.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Gx()),Li){if(nt.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&At(Jt,ss),xe&&F.fog===!0&&ue.refreshFogUniforms(Jt,xe),ue.refreshMaterialUniforms(Jt,F,be,Ne,T.state.transmissionRenderTarget[M.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let St=b,Wt=0;for(let pi of T.state.lightProbeGridArray)pi.texture!==null&&(St.textures[Wt]=pi.texture,St.min[Wt]=pi.boundingBox.min,St.max[Wt]=pi.boundingBox.max,St.resolution[Wt]=pi.resolution,Wt++);for(let pi in St)St[pi].length=Wt;Jt.probesSH.value=St.textures,Jt.probesMin.value=St.min,Jt.probesMax.value=St.max,Jt.probesResolution.value=St.resolution}or.upload(k,As(Ae),Jt,ke)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(or.upload(k,As(Ae),Jt,ke),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&nt.setValue(k,"center",G.center),nt.setValue(k,"modelViewMatrix",G.modelViewMatrix),nt.setValue(k,"normalMatrix",G.normalMatrix),nt.setValue(k,"modelMatrix",G.matrixWorld),F.uniformsGroups!==void 0){let St=F.uniformsGroups;for(let Wt=0,pi=St.length;Wt<pi;Wt++){let Lh=St[Wt];Z.update(Lh,rn),Z.bind(Lh,rn)}}return rn}function At(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Vn(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(M,L,V){let F=Le.get(M);F.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Le.get(M.texture).__webglTexture=L,Le.get(M.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let V=Le.get(M);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,V=0){ae=M,$=L,X=V;let F=null,G=!1,xe=!1;if(M){let me=Le.get(M);if(me.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(k.FRAMEBUFFER,me.__webglFramebuffer),le.copy(M.viewport),Ce.copy(M.scissor),ze=M.scissorTest,ye.viewport(le),ye.scissor(Ce),ye.setScissorTest(ze),q=-1;return}else if(me.__webglFramebuffer===void 0)ke.setupRenderTarget(M);else if(me.__hasExternalTextures)ke.rebindTextures(M,Le.get(M.texture).__webglTexture,Le.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qe=M.depthTexture;if(me.__boundDepthTexture!==qe){if(qe!==null&&Le.has(qe)&&(M.width!==qe.image.width||M.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(M)}}let Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(xe=!0);let Re=Le.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Re[L])?F=Re[L][V]:F=Re[L],G=!0):M.samples>0&&ke.useMultisampledRTT(M)===!1?F=Le.get(M).__webglMultisampledFramebuffer:Array.isArray(Re)?F=Re[V]:F=Re,le.copy(M.viewport),Ce.copy(M.scissor),ze=M.scissorTest}else le.copy(Ie).multiplyScalar(be).floor(),Ce.copy(tt).multiplyScalar(be).floor(),ze=at;if(V!==0&&(F=H),ye.bindFramebuffer(k.FRAMEBUFFER,F)&&ye.drawBuffers(M,F),ye.viewport(le),ye.scissor(Ce),ye.setScissorTest(ze),G){let me=Le.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+L,me.__webglTexture,V)}else if(xe){let me=L;for(let Se=0;Se<M.textures.length;Se++){let Re=Le.get(M.textures[Se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Se,Re.__webglTexture,V,me)}}else if(M!==null&&V!==0){let me=Le.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,me.__webglTexture,V)}q=-1};function dn(M){let L=Le.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=ot.textureFormatReadable(M.format),L.__typeReadable=ot.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,V,F,G,xe,Te,me=0){if(!(M&&M.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se){ye.bindFramebuffer(k.FRAMEBUFFER,Se);try{let Re=M.textures[me],qe=Re.format,Je=Re.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let Ee=dn(Re);if(Ee.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-F&&V>=0&&V<=M.height-G&&k.readPixels(L,V,F,G,R.convert(qe),R.convert(Je),xe)}finally{let Re=ae!==null?Le.get(ae).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,L,V,F,G,xe,Te,me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se)if(L>=0&&L<=M.width-F&&V>=0&&V<=M.height-G){ye.bindFramebuffer(k.FRAMEBUFFER,Se);let Re=M.textures[me],qe=Re.format,Je=Re.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let Ee=dn(Re);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.bufferData(k.PIXEL_PACK_BUFFER,xe.byteLength,k.STREAM_READ),k.readPixels(L,V,F,G,R.convert(qe),R.convert(Je),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Pt=ae!==null?Le.get(ae).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Pt);let pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Vu(k,pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,xe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ke),k.deleteSync(pt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,V=0){let F=Math.pow(2,-V),G=Math.floor(M.image.width*F),xe=Math.floor(M.image.height*F),Te=L!==null?L.x:0,me=L!==null?L.y:0;ke.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,Te,me,G,xe),ye.unbindTexture()},this.copyTextureToTexture=function(M,L,V=null,F=null,G=0,xe=0){let Te,me,Se,Re,qe,Je,Ee,Ke,Pt,pt=M.isCompressedTexture?M.mipmaps[xe]:M.image;if(V!==null)Te=V.max.x-V.min.x,me=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,qe=V.min.y,Je=V.isBox3?V.min.z:0;else{let nt=Math.pow(2,-G);Te=Math.floor(pt.width*nt),me=Math.floor(pt.height*nt),M.isDataArrayTexture?Se=pt.depth:M.isData3DTexture?Se=Math.floor(pt.depth*nt):Se=1,Re=0,qe=0,Je=0}F!==null?(Ee=F.x,Ke=F.y,Pt=F.z):(Ee=0,Ke=0,Pt=0);let dt=R.convert(L.format),sn=R.convert(L.type),Ae;L.isData3DTexture?(ke.setTexture3D(L,0),Ae=k.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ke.setTexture2DArray(L,0),Ae=k.TEXTURE_2D_ARRAY):(ke.setTexture2D(L,0),Ae=k.TEXTURE_2D),ye.activeTexture(k.TEXTURE0),ye.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,L.flipY),ye.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ye.pixelStorei(k.UNPACK_ALIGNMENT,L.unpackAlignment);let fn=ye.getParameter(k.UNPACK_ROW_LENGTH),st=ye.getParameter(k.UNPACK_IMAGE_HEIGHT),is=ye.getParameter(k.UNPACK_SKIP_PIXELS),rn=ye.getParameter(k.UNPACK_SKIP_ROWS),Pa=ye.getParameter(k.UNPACK_SKIP_IMAGES);ye.pixelStorei(k.UNPACK_ROW_LENGTH,pt.width),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt.height),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,Re),ye.pixelStorei(k.UNPACK_SKIP_ROWS,qe),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Je);let Li=M.isDataArrayTexture||M.isData3DTexture,ss=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let nt=Le.get(M),Jt=Le.get(L),Wn=Le.get(nt.__renderTarget),St=Le.get(Jt.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Wt=0;Wt<Se;Wt++)Li&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(M).__webglTexture,G,Je+Wt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(L).__webglTexture,xe,Pt+Wt)),k.blitFramebuffer(Re,qe,Re+Te,qe+me,Ee,Ke,Ee+Te,Ke+me,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Le.has(M)){let nt=Le.get(M),Jt=Le.get(L);ye.bindFramebuffer(k.READ_FRAMEBUFFER,I),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let Wn=0;Wn<Se;Wn++)Li?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.__webglTexture,G,Je+Wn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,nt.__webglTexture,G),ss?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,xe,Pt+Wn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,xe),G!==0?k.blitFramebuffer(Re,qe,Re+Te,qe+me,Ee,Ke,Ee+Te,Ke+me,k.COLOR_BUFFER_BIT,k.NEAREST):ss?k.copyTexSubImage3D(Ae,xe,Ee,Ke,Pt+Wn,Re,qe,Te,me):k.copyTexSubImage2D(Ae,xe,Ee,Ke,Re,qe,Te,me);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ss?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Ae,xe,Ee,Ke,Pt,Te,me,Se,dt,sn,pt.data):L.isCompressedArrayTexture?k.compressedTexSubImage3D(Ae,xe,Ee,Ke,Pt,Te,me,Se,dt,pt.data):k.texSubImage3D(Ae,xe,Ee,Ke,Pt,Te,me,Se,dt,sn,pt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,xe,Ee,Ke,Te,me,dt,sn,pt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,xe,Ee,Ke,pt.width,pt.height,dt,pt.data):k.texSubImage2D(k.TEXTURE_2D,xe,Ee,Ke,Te,me,dt,sn,pt);ye.pixelStorei(k.UNPACK_ROW_LENGTH,fn),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,st),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,is),ye.pixelStorei(k.UNPACK_SKIP_ROWS,rn),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Pa),xe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&k.generateMipmap(Ae),ye.unbindTexture()},this.initRenderTarget=function(M){Le.get(M).__webglFramebuffer===void 0&&ke.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ke.setTextureCube(M,0):M.isData3DTexture?ke.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ke.setTexture2DArray(M,0):ke.setTexture2D(M,0),ye.unbindTexture()},this.resetState=function(){$=0,X=0,ae=null,ye.reset(),D.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vx=new tr(-1,1,1,-1,0,1),ch=class extends vt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},Wx=new ch,Yi=class{constructor(e){this._mesh=new et(Wx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ur=class extends Ln{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ai.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Yi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ga=class extends Ln{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rl=class extends Ln{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Il=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new De);this._width=i.width,this._height=i.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ur(hr),this.copyPass.material.blending=Si,this.timer=new Jr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ga!==void 0&&(a instanceof ga?i=!0:a instanceof Rl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pl=class extends Ln{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Ad={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var dr=class n extends Ln{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,a,{type:en,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Bt(r,a,{type:en,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Bt(r,a,{type:en,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Ad;this.highPassUniforms=Ai.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ai.clone(hr.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:hr.vertexShader,fragmentShader:hr.fragmentShader,premultipliedAlpha:!0,blending:wi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new mn,this._fsQuad=new Yi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new $t({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};dr.BlurDirectionX=new De(1,0);dr.BlurDirectionY=new De(0,1);var xa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ll=class extends Ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ai.clone(xa.uniforms),this.material=new Qs({name:xa.name,uniforms:this.uniforms,vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader}),this._fsQuad=new Yi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===it&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===na?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ta&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Cd={ja:{title:"BAR \u30AA\u30FB\u30AB\u30EB\u30C8",titleEn:"BAR O'CULT",subtitle:"\u7D42\u96FB\u3092\u306E\u304C\u3057\u305F\u591C\u3002\u8DEF\u5730\u88CF\u306E\u7D2B\u306E\u770B\u677F\u3002\u30AB\u30A6\u30F3\u30BF\u30FC\u306E\u5965\u306E\u9244\u306E\u6249\u306F\u3001\u5730\u4E0B\u3078\u3001\u5730\u4E0B\u3078\u3068\u7D9A\u3044\u3066\u3044\u308B\u3002",playtime:"\u7B2C1\u7AE0\u3000\u5730\u4E0A\u301C\u5730\u4E0B\u516B\u968E\u3000\u7D0445\u301C60\u5206\u3000\u30B2\u30FC\u30E0\u30AA\u30FC\u30D0\u30FC\u306A\u3057",controlsPC:"WASD \u79FB\u52D5 \xB7 \u30DE\u30A6\u30B9 \u898B\u56DE\u3059 \xB7 E / \u30AF\u30EA\u30C3\u30AF \u8A71\u3059\u30FB\u8ABF\u3079\u308B \xB7 Tab \u30D0\u30C3\u30B0 \xB7 Shift \u8D70\u308B",controlsTouch:"\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u79FB\u52D5 \xB7 \u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059 \xB7 \u53F3\u4E0B\u306E\u30DC\u30BF\u30F3\u3067\u8A71\u3059\u30FB\u8ABF\u3079\u308B",noWebgl:"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F3D\u8868\u793A\u304C\u4F7F\u3048\u307E\u305B\u3093\u3002\u5225\u306E\u30D6\u30E9\u30A6\u30B6\u304B\u7AEF\u672B\u3067\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",newGame:"\u306F\u3058\u3081\u304B\u3089",cont:"\u3064\u3065\u304D\u304B\u3089",word:"\u30D2\u30DF\u30C4\u306E\u3053\u3068\u3070",contFrom:n=>`\u3064\u3065\u304D\u304B\u3089\uFF08${n}\uFF09`,overwrite:"\u306F\u3058\u3081\u304B\u3089\u306B\u3059\u308B\u3068\u3001\u3064\u3065\u304D\u306E\u30C7\u30FC\u30BF\u306F\u6D88\u3048\u307E\u3059\u3002\u3088\u308D\u3057\u3044\u3067\u3059\u304B\uFF1F",yes:"\u306F\u3058\u3081\u308B",no:"\u3084\u3081\u308B",langBtn:"English",settings:"\u8A2D\u5B9A",sound:"\u97F3",close:"\u3068\u3058\u308B",on:"\u30AA\u30F3",off:"\u30AA\u30D5",sens:"\u8996\u70B9\u306E\u901F\u3055",fov:"\u8996\u91CE",quality:"\u753B\u8CEA",qHigh:"\u9AD8",qLow:"\u8EFD\u3044",textSpeed:"\u6587\u5B57\u306E\u901F\u3055",tsFast:"\u306F\u3084\u3044",tsNormal:"\u3075\u3064\u3046",tsInstant:"\u3059\u3050",clickToPlay:"\u30AF\u30EA\u30C3\u30AF\u3067\u518D\u958B",bag:"\u30D0\u30C3\u30B0",bagTitle:"\u30D0\u30C3\u30B0",items:"\u3060\u3044\u3058\u306A\u3082\u306E",lost:"\u843D\u3068\u3057\u7269",words:"\u30D2\u30DF\u30C4\u306E\u3053\u3068\u3070",empty:"\u307E\u3060\u4F55\u3082\u306A\u3044",lostNote:"\u5404\u968E\u306B\u3072\u3068\u3064\u305A\u3064\u3002\u62FE\u3046\u3068\u3053\u3053\u306B\u6B8B\u308A\u307E\u3059\u3002",next:"\u25BC",tapNext:"\u30BF\u30C3\u30D7\u3067\u6B21\u3078",wordTitle:"\u30D2\u30DF\u30C4\u306E\u3053\u3068\u3070",wordHelp:"\u5730\u4E0B\u3067\u6559\u308F\u3063\u305F8\u6587\u5B57\u306E\u3072\u3089\u304C\u306A\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002",wordGo:"\u306F\u3058\u3081\u308B",wordBad:"\u3053\u3068\u3070\u304C\u3061\u304C\u3046\u3088\u3046\u3067\u3059\u3002\u3082\u3046\u4E00\u5EA6\u305F\u3057\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002",wordLater:"\u305D\u306E\u3053\u3068\u3070\u306F\u3001\u307E\u3060\u5148\u306E\u968E\u306E\u3082\u306E\u3067\u3059\u3002\u7B2C2\u7AE0\u306E\u516C\u958B\u3092\u304A\u5F85\u3061\u304F\u3060\u3055\u3044\u3002",tut:{label:"\u306F\u3058\u3081\u3066\u306E\u591C",move:["WASD \u3067\u6B69\u304F\uFF08Shift\u3067\u8D70\u308B\uFF09","\u5DE6\u4E0B\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u6B69\u304F\uFF08\u3044\u3063\u3071\u3044\u306B\u5012\u3059\u3068\u8D70\u308B\uFF09"],look:["\u30DE\u30A6\u30B9\u3092\u52D5\u304B\u3057\u3066\u898B\u56DE\u3059","\u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059"],use:["\u8F2A\u304C\u5149\u3063\u305F\u3089 E \u304B\u30AF\u30EA\u30C3\u30AF\u3067\u300C\u8A71\u3059\u30FB\u8ABF\u3079\u308B\u300D","\u8F2A\u304C\u5149\u3063\u305F\u3089\u53F3\u4E0B\u306E\u30DC\u30BF\u30F3\u3067\u300C\u8A71\u3059\u30FB\u8ABF\u3079\u308B\u300D"],bag:["Tab \u3067\u30D0\u30C3\u30B0\u3092\u3072\u3089\u304F","\u53F3\u4E0A\u306E\u300C\u30D0\u30C3\u30B0\u300D\u3092\u30BF\u30C3\u30D7"],done:["\u3053\u308C\u3067\u6E96\u5099\u306F\u3067\u304D\u305F\u3002\u7D2B\u306E\u770B\u677F\u306E\u307B\u3046\u3078\u3002","\u3053\u308C\u3067\u6E96\u5099\u306F\u3067\u304D\u305F\u3002\u7D2B\u306E\u770B\u677F\u306E\u307B\u3046\u3078\u3002"],skip:"\u3068\u3070\u3059",skipKey:"X \u3067\u3068\u3070\u3059"},end:{head:"\u7B2C1\u7AE0\u3000\u304A\u308F\u308A",lines:["\u5730\u4E0B\u516B\u968E\u306E\u6249\u306E\u5411\u3053\u3046\u3067\u3001\u62CD\u624B\u306E\u3088\u3046\u306A\u97F3\u304C\u3057\u3066\u3044\u308B\u3002","\u6CE8\u6587\u7968\u306E\u5B57\u306F\u3001\u307E\u3060\u5897\u3048\u7D9A\u3051\u3066\u3044\u308B\u3002","\u300C\u3044\u3064\u3082\u306E\u300D\u307E\u3067\u3001\u3042\u3068\u5341\u516D\u968E\u3002"],time:"\u6642\u9593",lost:"\u843D\u3068\u3057\u7269",calls:"\u5185\u7DDA",wordLabel:"\u5730\u4E0B\u4E5D\u968E\u304B\u3089\u59CB\u3081\u308B\u305F\u3081\u306E\u30D2\u30DF\u30C4\u306E\u3053\u3068\u3070",next:"\u7B2C2\u7AE0\u3000\u8FD1\u65E5\u516C\u958B",support:"\u904A\u3093\u3067\u304F\u308C\u3066\u3042\u308A\u304C\u3068\u3046\u3002\u7D9A\u304D\u306F\u5730\u4E0B\u4E5D\u968E\u304B\u3089\u3002\u611F\u60F3\u3092\u3082\u3089\u3048\u308B\u3068\u52B1\u307F\u306B\u306A\u308A\u307E\u3059\u3002",again:"\u30BF\u30A4\u30C8\u30EB\u3078"}},en:{title:"BAR O'CULT",titleEn:"BAR \u30AA\u30FB\u30AB\u30EB\u30C8",subtitle:"You missed the last train. A purple sign down an alley. Behind the counter, an iron door leads down, and down, and down.",playtime:"Chapter 1: street level to B8 \xB7 about 45\u201360 min \xB7 no game over",controlsPC:"WASD move \xB7 Mouse look \xB7 E / Click talk & look \xB7 Tab bag \xB7 Shift run",controlsTouch:"Stick bottom-left to walk \xB7 Drag the screen to look \xB7 Button bottom-right to talk & look",noWebgl:"This browser cannot show 3D. Please try another browser or device.",newGame:"New game",cont:"Continue",word:"Secret words",contFrom:n=>`Continue (${n})`,overwrite:"Starting a new game erases your saved progress. Start anyway?",yes:"Start",no:"Cancel",langBtn:"\u65E5\u672C\u8A9E",settings:"Settings",sound:"Sound",close:"Close",on:"On",off:"Off",sens:"Look speed",fov:"Field of view",quality:"Quality",qHigh:"High",qLow:"Light",textSpeed:"Text speed",tsFast:"Fast",tsNormal:"Normal",tsInstant:"Instant",clickToPlay:"Click to resume",bag:"Bag",bagTitle:"Bag",items:"Important things",lost:"Lost things",words:"Secret words",empty:"Nothing yet",lostNote:"One on every floor. Whatever you pick up stays here.",next:"\u25BC",tapNext:"Tap to continue",wordTitle:"Secret words",wordHelp:"Type the eight hiragana you were given underground.",wordGo:"Start",wordBad:"Those words do not seem right. Please check them again.",wordLater:"Those words belong to a floor further down. Chapter 2 is on its way.",tut:{label:"First night",move:["Walk with WASD (Shift to run)","Walk with the stick at the bottom left (push it all the way to run)"],look:["Move the mouse to look around","Drag the screen to look around"],use:["When the ring lights up, press E or click to talk or look","When the ring lights up, tap the button at the bottom right"],bag:["Press Tab to open your bag",'Tap "Bag" at the top right'],done:["All set. Head for the purple sign.","All set. Head for the purple sign."],skip:"Skip",skipKey:"X to skip"},end:{head:"End of Chapter 1",lines:["Beyond the door on B8, something sounds like applause.","The writing on the order slip keeps growing.",'"The usual" is sixteen floors further down.'],time:"Time",lost:"Lost things",calls:"Intercom",wordLabel:"Secret words to start from B9",next:"Chapter 2 coming soon",support:"Thank you for playing. The story goes on from B9. A comment would mean a lot.",again:"Back to title"}}};var Nl=class{constructor(){this.ctx=null,this.muted=!1,this.o=null,this.music="none",this.step16=0,this.next=0,this.bellNext=0}init(){if(this.ctx){this.ctx.resume();return}let e=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext);if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.9,this.master.connect(t.destination);let i=t.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=4,i.connect(this.master),this.bus=t.createGain(),this.bus.connect(i),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(2.2),this.verbIn=t.createGain(),this.verbIn.gain.value=.28,this.verbIn.connect(this.verb),this.verb.connect(this.bus),this.dry=t.createGain(),this.dry.connect(this.bus),this.dry.connect(this.verbIn),this.ui=t.createGain(),this.ui.gain.value=.9,this.ui.connect(i),this.wall=t.createBiquadFilter(),this.wall.type="lowpass",this.wall.frequency.value=900,this.wall.Q.value=.4,this.musicBus=t.createGain(),this.musicBus.gain.value=0,this.musicBus.connect(this.wall),this.wall.connect(this.dry),this.noiseBuf=this.noiseBuffer(2),this.loops(),this.timer=setInterval(()=>this.tick(),40)}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.05)}impulse(e){let t=this.ctx,i=Math.floor(t.sampleRate*e),s=t.createBuffer(2,i,t.sampleRate);for(let r=0;r<2;r++){let a=s.getChannelData(r);for(let o=0;o<i;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/i,2.4)}return s}noiseBuffer(e){let t=Math.floor(this.ctx.sampleRate*e),i=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=i.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;return i}env(e,t,i,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(s,2e-4),t+i),e.gain.exponentialRampToValueAtTime(1e-4,t+i+r)}tone(e,t,i,s=.1,r=0,a=null,o=null,l=.008,c=null){if(!this.ctx)return;let u=c!=null?c:this.ctx.currentTime+r,d=this.ctx.createOscillator(),p=this.ctx.createGain();d.type=t,d.frequency.setValueAtTime(e,u),a&&d.frequency.exponentialRampToValueAtTime(a,u+i),this.env(p,u,l,s,i),d.connect(p).connect(o||this.dry),d.start(u),d.stop(u+i+l+.05)}noise(e,t,i=.1,s=0,r="lowpass",a=1,o=.005,l=null,c=null,u=null){if(!this.ctx)return;let d=u!=null?u:this.ctx.currentTime+s,p=this.ctx.createBufferSource();p.buffer=this.noiseBuf,p.loop=!0;let h=this.ctx.createBiquadFilter();h.type=r,h.frequency.setValueAtTime(t,d),h.Q.value=a,c&&h.frequency.exponentialRampToValueAtTime(c,d+e);let f=this.ctx.createGain();this.env(f,d,o,i,e),p.connect(h).connect(f).connect(l||this.dry),p.start(d,Math.random()),p.stop(d+e+o+.1)}m2f(e){return 440*Math.pow(2,(e-69)/12)}loops(){let e=this.ctx,t=(s,r,a)=>{let o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;let l=e.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=e.createGain();return c.gain.value=0,o.connect(l).connect(c).connect(this.dry),o.start(),{fl:l,g:c}},i=(s,r)=>{let a=e.createOscillator(),o=e.createGain();return a.type=s,a.frequency.value=r,o.gain.value=0,a.connect(o).connect(this.dry),a.start(),{o:a,g:o}};this.rain=t("highpass",2600,.4),this.rainLow=t("lowpass",500,.5),this.room=t("lowpass",180,.5),this.crackle=t("bandpass",3200,2),this.humO=i("sine",100),this.hum2=i("sine",150),this.shimmer=i("sine",1318),this.shimmer2=i("sine",1324)}update(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.o=e;let i=e.mode!=="title"&&e.mode!=="end",s=e.floor==="street"||e.mode==="title";this.rain.g.gain.setTargetAtTime(s?.03:0,t,.6),this.rainLow.g.gain.setTargetAtTime(s?.05:0,t,.6),this.room.g.gain.setTargetAtTime(s?.01:.03,t,.6),this.crackle.g.gain.setTargetAtTime(e.floor==="bar"?.006:0,t,.6);let r=e.floor==="b4"?.012:e.st===2&&e.floor!=="stairs"?.008:0;this.humO.g.gain.setTargetAtTime(r,t,.5),this.hum2.g.gain.setTargetAtTime(r*.5,t,.5);let a=i&&e.hatNear<7?1-e.hatNear/7:0;this.shimmer.g.gain.setTargetAtTime(a*.012,t,.4),this.shimmer2.g.gain.setTargetAtTime(a*.01,t,.4);let o="none";e.mode==="title"?o="title":e.mode==="end"?o="bar":e.floor==="stairs"?o="none":e.sound==="bar"?o="bar":e.sound==="st1"?o="st1":e.sound==="st2"?o="st2":e.sound==="street"&&(o="none"),o!==this.music&&(this.music=o,this.step16=0,this.next=t+.1);let l=e.mode==="talk"||e.mode==="mini",c=o==="none"?0:(o==="bar"||o==="title"?.22:.3)*(e.mode==="mini"?.35:l?.7:1);this.musicBus.gain.setTargetAtTime(c,t,.8);let u=o==="bar"||o==="title"?5200:o==="st2"?520:1100;this.wall.frequency.setTargetAtTime(u,t,.6)}tick(){if(!this.ctx||!this.o)return;let e=this.ctx.currentTime,t=this.o;(t.floor==="street"||t.mode==="title")&&e>this.bellNext&&(this.bellNext=e+.62,this.bell(t.mode==="title"?.012:.02)),this.sequence()}sequence(){let e=this.ctx.currentTime;if(this.music==="none")return;let i=60/(this.music==="bar"?84:this.music==="st1"?76:this.music==="st2"?96:60)/4;for(this.next<e-.2&&(this.next=e+.05);this.next<e+.2;)this.play16(this.music,this.step16,this.next,i),this.step16++,this.next+=i}play16(e,t,i,s){let r=Math.floor(t/16)%4,a=t%16,o=this.musicBus,l=(c,u,d,p,h=.01)=>this.tone(this.m2f(c),u,d,p,0,null,o,h,i);if(e==="bar"){let c=[38,43,36,45],u=[[53,57,60,64],[53,59,62,64],[52,55,59,62],[55,58,61,64]],d=[[0,3,5,7],[0,4,5,6],[0,2,4,5],[0,1,3,4]];a%4===0&&l(c[r]+d[r][a/4],"triangle",s*3.6,.16),(a===6||a===14||a===3&&r%2)&&u[r].forEach((h,f)=>l(h,"sine",s*5,.035,.02+f*.004));let p=a%4===2?s*.33:0;a%2===0&&this.noise(.06,6e3,a%4===0?.012:.007,0,"bandpass",.8,.004,o,null,i+p),a===10&&r===3&&l(76,"sine",s*6,.03)}else if(e==="st1"){let c=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]][r];if(a%2===0){let u=c[[0,1,2,3,2,1,2,3][a/2]]+12;l(u,"triangle",s*3,.06)}a===0&&l(c[0]-12,"sine",s*14,.1,.04)}else if(e==="st2"){(a===0||a===8||a===10&&r%2)&&this.tone(110,"sine",.2,.35,0,45,o,.002,i),(a===4||a===12)&&this.noise(.14,1800,.12,0,"bandpass",.7,.002,o,null,i),a%2===0&&this.noise(.03,8e3,.015,0,"highpass",.5,.002,o,null,i);let c=[33,33,36,33,38,36,33,31];a%2===0&&l(c[(a/2+r*2)%8],"sawtooth",s*1.6,.06)}else if(e==="title"){let c=[[57,60,64,67],[53,57,60,64],[55,59,62,65],[52,56,59,64]][r];a===0&&c.forEach(u=>l(u,"sine",s*15,.025,.6)),a===0&&l(c[0]-24,"sine",s*15,.06,.5),a===8&&r%2===0&&l(c[3]+12,"sine",s*5,.018,.02)}}bell(e){this.tone(1180,"square",.18,e*.5,0,null,null,.002),this.tone(1480,"sine",.3,e,0,null,null,.002)}play(e){if(!this.ctx)return;let t=this.ui;switch(e){case"step":{let i=this.o&&this.o.floor==="street"?900:this.o&&this.o.st===2?500:700;this.noise(.07,i,.05,0,"lowpass",1,.003),this.tone(70,"sine",.06,.03);break}case"pickup":this.tone(880,"sine",.12,.08,0,null,t),this.tone(1320,"sine",.2,.06,.07,null,t);break;case"ding":this.tone(1760,"sine",.8,.06,0,null,t,.002),this.tone(2637,"sine",.5,.02,0,null,t,.002);break;case"unlock":this.noise(.05,2200,.1,0,"bandpass",3),this.noise(.08,1200,.12,.12,"bandpass",3),this.tone(180,"square",.06,.03,.12);break;case"door":this.noise(.9,300,.12,0,"lowpass",1,.05,null,120),this.tone(90,"sawtooth",.6,.02,.1,70);break;case"solve":[72,76,79,84].forEach((i,s)=>this.tone(this.m2f(i),"triangle",.5,.06,s*.09,null,t));break;case"phone":this.tone(440,"sine",.12,.05,0,null,t),this.tone(480,"sine",.12,.05,0,null,t),this.noise(.4,3e3,.01,.1,"bandpass",2,.01,t);break;case"hangup":this.noise(.06,800,.08,0,"lowpass",1,.002,t),this.tone(300,"square",.03,.02,.04,null,t);break;case"slip":this.noise(.25,4e3,.05,0,"bandpass",1.5,.02,t,1500);break;case"copier":this.noise(1.6,900,.05,0,"bandpass",2,.1,null,1800),this.tone(120,"sawtooth",1.4,.015,0,160);break;case"tick":this.noise(.02,3e3,.05,0,"bandpass",6,.001,t);break;case"click":this.tone(1200,"sine",.04,.04,0,null,t,.002);break;case"good":this.tone(988,"sine",.12,.06,0,null,t),this.tone(1319,"sine",.18,.05,.06,null,t);break;case"bad":this.tone(220,"square",.2,.04,0,180,t);break;case"flip":this.noise(.08,2500,.05,0,"bandpass",1.5,.003,t);break;case"kick":this.tone(130,"sine",.22,.3,0,45,t,.002),this.noise(.03,1500,.05,0,"lowpass",1,.001,t);break;case"snare":this.noise(.15,1900,.18,0,"bandpass",.7,.002,t),this.tone(200,"triangle",.08,.06,0,150,t,.002);break;case"hat":this.noise(.04,8e3,.04,0,"highpass",.6,.002,t);break;case"stir":this.noise(.5,400,.08,0,"lowpass",1,.05,t),this.tone(this.m2f(60),"sine",.3,.02,.1,null,t);break;default:break}}hum(e,t=.42){return this.ctx?(e.forEach((i,s)=>{this.tone(this.m2f(i),"triangle",t*.9,.09,s*t,null,this.ui,.04),this.tone(this.m2f(i)*2,"sine",t*.8,.02,s*t,null,this.ui,.05)}),e.length*t):0}blip(e){if(!this.ctx||!e)return;let t=e*(.92+Math.random()*.16);this.tone(t,"triangle",.05,.022,0,t*.9,this.ui,.004)}};var Dl={};function Xx(n){if(Dl[n])return Dl[n];let e;n==="box"?e=new Ct(1,1,1):n==="ico"?e=new Ks(1,0):n==="ico1"?e=new Ks(1,1):n==="cyl"?e=new us(1,1,1,10,1):n==="cyl6"?e=new us(1,1,1,6,1):n==="cone"?e=new Gi(1,1,10,1):n==="cone4"?e=new Gi(1,1,4,1):n==="dome"?e=new js(1,12,6,0,Math.PI*2,0,Math.PI/2):n==="sphere"?e=new js(1,8,6):n==="tri"&&(e=new vt,e.setAttribute("position",new je([-.5,0,0,.5,0,0,0,1,0],3)));let t=e.index?e.toNonIndexed():e;return Dl[n]=t.attributes.position.array,Dl[n]}var fr=new lt,Rd=new Fn,hh=new Zn,_a=new B,Id=new B,$i=new Pe,zn=class{constructor(){this.p=[],this.c=[]}addPrim(e,t,i,s=0){let r=Xx(e),a=this.p,o=this.c;$i.set(i);for(let l=0;l<r.length;l+=9){let c=$i.r,u=$i.g,d=$i.b;if(s){let p=1+(Math.random()-.5)*s;c*=p,u*=p,d*=p}for(let p=0;p<9;p+=3)_a.set(r[l+p],r[l+p+1],r[l+p+2]).applyMatrix4(t),a.push(_a.x,_a.y,_a.z),o.push(c,u,d)}return this}shape(e,t,i,s,r,a,o,l,c=0,u=0){return typeof c=="number"?hh.set(0,c,0):hh.set(c[0],c[1],c[2],c[3]||"XYZ"),Rd.setFromEuler(hh),fr.compose(_a.set(t,i,s),Rd,Id.set(r,a,o)),this.addPrim(e,fr.clone(),l,u)}box(e,t,i,s,r,a,o,l=0,c=0){return this.shape("box",e,t,i,s,r,a,o,l,c)}orientedBox(e,t,i,s,r,a,o,l,c=0){return fr.makeBasis(t,i,s),fr.scale(Id.set(r,a,o)),fr.setPosition(e),this.addPrim("box",fr.clone(),l,c)}beam(e,t,i,s,r=new B(0,1,0),a=null){let o=new B().subVectors(t,e),l=o.length();if(l<1e-4)return this;let c=o.clone().normalize(),u=new B().crossVectors(r,c);u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();let d=new B().crossVectors(c,u).normalize();return this.orientedBox(e.clone().add(t).multiplyScalar(.5),u,d,c,i,a!=null?a:i,l,s)}tri(e,t,i,s){$i.set(s),this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,i.x,i.y,i.z);for(let r=0;r<3;r++)this.c.push($i.r,$i.g,$i.b);return this}quad(e,t,i,s,r){return this.tri(e,t,i,r),this.tri(e,i,s,r),this}geometry(){let e=new vt;return e.setAttribute("position",new je(this.p,3)),e.setAttribute("color",new je(this.c,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}mesh(e){let t=new et(this.geometry(),e);return t.castShadow=!1,t.receiveShadow=!0,t}get empty(){return this.p.length===0}},_s=(n={})=>new ln({vertexColors:!0,flatShading:!0,roughness:.92,metalness:0,...n});function Ul(n,e){let t=n*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function qx(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Ul(t,i),c=Ul(t+1,i),u=Ul(t,i+1),d=Ul(t+1,i+1);return l+(c-l)*a+(u-l)*o+(l-c-u+d)*a*o}function Pd(n,e,t=4){let i=0,s=.5,r=1,a=0;for(let o=0;o<t;o++)i+=qx(n*r,e*r)*s,a+=s,s*=.5,r*=2.03;return i/a}function En(n){let e=n>>>0||1;return()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769|0,e^=e>>>13,(e>>>0)%1e6/1e6)}function tn(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let a=new hs(s);return i&&(a.wrapS=a.wrapT=Vs),a.colorSpace=Kt,a.magFilter=Qt,a.minFilter=Kn,a}function Ol(n,e={}){return new mn({color:n,toneMapped:!1,...e})}var Tt={title:'"Dela Gothic One", "Zen Kaku Gothic New", sans-serif',body:'"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',hand:'"Klee One", "Zen Kaku Gothic New", sans-serif'},pr=new Map,ti=n=>"#"+new Pe(n).getHexString();function Hn(n,e,t,i,s=.18,r=6){let a=n.getImageData(0,0,e,t),o=a.data;for(let l=0;l<t;l++)for(let c=0;c<e;c++){let u=(Pd(c/e*r+i,l/t*r-i,4)-.5)*s*255,d=(l*e+c)*4;o[d]+=u,o[d+1]+=u,o[d+2]+=u}n.putImageData(a,0,0)}function Ge(n,e={}){let t=n+JSON.stringify(e);if(pr.has(t))return pr.get(t);let i=En(e.seed||7),s,r=256;return n==="plaster"&&(s=tn(r,r,(a,o,l)=>{a.fillStyle=ti(e.col||14209216),a.fillRect(0,0,o,l),Hn(a,o,l,3.1,e.dirt||.14,5);let c=a.createLinearGradient(0,l*.7,0,l);c.addColorStop(0,"rgba(40,30,20,0)"),c.addColorStop(1,"rgba(40,30,20,0.28)"),a.fillStyle=c,a.fillRect(0,0,o,l)})),n==="brick"&&(s=tn(r,r,(a,o,l)=>{a.fillStyle="#3a2a24",a.fillRect(0,0,o,l);let c=16,u=48;for(let d=0;d<l/c;d++)for(let p=-1;p<o/u+1;p++){let h=p*u+d%2*u/2,f=.75+i()*.35,x=new Pe(e.col||9062970).multiplyScalar(f);a.fillStyle="#"+x.getHexString(),a.fillRect(h+1,d*c+1,u-2,c-2)}Hn(a,o,l,1.7,.2,4)})),n==="concrete"&&(s=tn(r,r,(a,o,l)=>{a.fillStyle=ti(e.col||8026744),a.fillRect(0,0,o,l),Hn(a,o,l,5.3,.22,7),a.strokeStyle="rgba(0,0,0,0.25)",a.lineWidth=2,a.strokeRect(1,1,o-2,l-2),a.fillStyle="rgba(0,0,0,0.35)";for(let[c,u]of[[24,24],[o-24,24],[24,l-24],[o-24,l-24]])a.beginPath(),a.arc(c,u,3,0,7),a.fill();for(let c=0;c<5;c++)a.fillStyle=`rgba(30,25,20,${.05+i()*.08})`,a.fillRect(i()*o,0,6+i()*18,l*(.4+i()*.6))})),n==="wood"&&(s=tn(r,r,(a,o,l)=>{let c=e.planks||6,u=new Pe(e.col||6965808);for(let d=0;d<c;d++){let p=u.clone().multiplyScalar(.8+i()*.35);a.fillStyle="#"+p.getHexString(),a.fillRect(0,d*l/c,o,l/c),a.fillStyle="rgba(0,0,0,0.35)",a.fillRect(0,d*l/c,o,2),a.fillRect(i()*o,d*l/c,2,l/c)}Hn(a,o,l,2.2,.16,12)})),n==="tile"&&(s=tn(r,r,(a,o,l)=>{let c=e.n||4;for(let u=0;u<c;u++)for(let d=0;d<c;d++)a.fillStyle=(d+u)%2?ti(e.a||1710622):ti(e.b||14210248),a.fillRect(d*o/c,u*l/c,o/c,l/c);a.strokeStyle="rgba(0,0,0,0.3)";for(let u=0;u<=c;u++)a.beginPath(),a.moveTo(u*o/c,0),a.lineTo(u*o/c,l),a.moveTo(0,u*l/c),a.lineTo(o,u*l/c),a.stroke();Hn(a,o,l,4.4,.12,5)})),n==="asphalt"&&(s=tn(r,r,(a,o,l)=>{a.fillStyle="#26262a",a.fillRect(0,0,o,l),Hn(a,o,l,8.8,.25,14);for(let c=0;c<900;c++)a.fillStyle=`rgba(${i()>.5?255:0},${i()>.5?255:0},255,${i()*.06})`,a.fillRect(i()*o,i()*l,1.5,1.5)})),n==="shutter"&&(s=tn(r,r,(a,o,l)=>{a.fillStyle=ti(e.col||9080468),a.fillRect(0,0,o,l);for(let c=0;c<l;c+=8)a.fillStyle="rgba(0,0,0,0.22)",a.fillRect(0,c,o,2),a.fillStyle="rgba(255,255,255,0.12)",a.fillRect(0,c+3,o,1);Hn(a,o,l,6.6,.25,4);for(let c=0;c<6;c++)a.fillStyle=`rgba(90,50,20,${.1+i()*.2})`,a.fillRect(i()*o,l*.6+i()*l*.4,3+i()*10,l)})),n==="carpet"&&(s=tn(r,r,(a,o,l)=>{a.fillStyle=ti(e.col||4856362),a.fillRect(0,0,o,l),Hn(a,o,l,9.1,.3,30),a.strokeStyle="rgba(255,220,160,0.18)",a.lineWidth=3;for(let c=0;c<4;c++)a.beginPath(),a.arc(o/2,l/2,20+c*28,0,7),a.stroke()})),n==="stripes"&&(s=tn(r,r,(a,o,l)=>{let c=ti(e.a||3810368),u=ti(e.b||2759216);for(let d=0;d<o;d+=32)a.fillStyle=c,a.fillRect(d,0,16,l),a.fillStyle=u,a.fillRect(d+16,0,16,l);Hn(a,o,l,1.1,.12,4)})),n==="flyerwall"&&(s=tn(512,512,(a,o,l)=>{a.fillStyle=ti(e.col||5921368),a.fillRect(0,0,o,l),Hn(a,o,l,2.9,.2,6);let c=["#f0e8d0","#f4a0c0","#a0d0f0","#f0d060","#b0e0a0","#f08060","#ffffff","#202020","#c0a0f0"];for(let u=0;u<(e.n||70);u++){let d=40+i()*60,p=d*1.4,h=i()*o-20,f=i()*l-20,x=c[Math.floor(i()*c.length)];a.save(),a.translate(h+d/2,f+p/2),a.rotate((i()-.5)*.2),a.globalAlpha=.55+i()*.4,a.fillStyle=x,a.fillRect(-d/2,-p/2,d,p),a.fillStyle=x==="#202020"?"#e0e0e0":"rgba(20,20,20,0.75)";for(let m=0;m<4;m++)a.fillRect(-d/2+5,-p/2+8+m*p/5,d*(.4+i()*.5),3+i()*4);i()>.5&&(a.beginPath(),a.arc(0,0,d*.22,0,7),a.fill()),a.restore()}a.globalAlpha=1,a.fillStyle="rgba(20,15,10,0.25)",a.fillRect(0,0,o,l)})),n==="pegboard"&&(s=tn(r,r,(a,o,l)=>{a.fillStyle=ti(e.col||12098160),a.fillRect(0,0,o,l),Hn(a,o,l,3.3,.12,5),a.fillStyle="rgba(30,20,10,0.6)";for(let c=8;c<l;c+=16)for(let u=8;u<o;u+=16)a.beginPath(),a.arc(u,c,2,0,7),a.fill()})),n==="ceiling"&&(s=tn(r,r,(a,o,l)=>{a.fillStyle=ti(e.col||2762274),a.fillRect(0,0,o,l),Hn(a,o,l,7.7,.2,5),a.strokeStyle="rgba(0,0,0,0.35)",a.lineWidth=2,a.strokeRect(0,0,o,l)})),s.anisotropy=4,pr.set(t,s),s}function hn(n,e={}){let t="txt"+JSON.stringify([n,e]);if(pr.has(t))return pr.get(t);let i=e.w||512,s=e.h||128,r=tn(i,s,a=>{e.bg&&(a.fillStyle=e.bg,a.fillRect(0,0,i,s)),e.border&&(a.strokeStyle=e.border,a.lineWidth=e.bw||6,a.strokeRect(4,4,i-8,s-8)),a.textAlign="center",a.textBaseline="middle";let o=n.length;n.forEach((l,c)=>{let u=(e.size||s*.6/o)*(l.s||1);a.font=`${e.weight||400} ${u}px ${e.font||Tt.title}`,a.fillStyle=l.c||e.col||"#fff",e.glow&&(a.shadowColor=e.glow,a.shadowBlur=18);let d=s/2+(c-(o-1)/2)*(e.lh||s/o);if(e.vertical){let p=[...l.t||l],h=s/(p.length+.5);a.font=`${e.weight||400} ${Math.min(i*.7,h*.85)}px ${e.font||Tt.title}`,p.forEach((f,x)=>a.fillText(f,i/2,h*(x+.75)))}else a.fillText(l.t||l,i/2,d)})},!1);return pr.set(t,r),r}var kl=(()=>{let n=[],e={col:"#f4a0c0",moonY:.34,faded:!0,seed:11,name:["\u5348\u524D\u4E09\u6642\u306E","\u706F\u53F0"],side:"R"};return n.push({...e,right:!0}),n.push({...e,seed:23}),n.push({...e,moonY:.52}),n.push({...e,faded:!1}),n.push({...e,name:["\u5348\u524D\u4E09\u6642\u306E","\u706F\u53F0\u5B88"]}),[["\u30AC\u30E9\u30AF\u30BF\u96FB\u6CE2","#f0d060"],["\u3055\u304B\u3055\u307E\u56E3\u5730","#a0d0f0"],["\u304B\u305F\u3064\u3080\u308A\u697D\u56E3","#b0e0a0"],["\u6708\u66DC\u75C7\u5019\u7FA4","#f08060"],["\u30CF\u30A6\u30EA\u30F3\u30B0\u30FB\u30DD\u30B9\u30C8","#ffffff"],["\u30CD\u30AA\u30F3\u306E\u4EA1\u970A\uFF08\u4EEE\uFF09","#c0a0f0"],["\u7D42\u96FB\u30ED\u30DE\u30F3\u30B9","#f0e8d0"],["\u591C\u9CF4\u304D\u305D\u3070\u7814\u7A76\u4F1A","#f0d060"],["\u4E8C\u4E01\u76EE\u306E\u8C61","#a0d0f0"],["\u30DA\u30FC\u30D1\u30FC\u30E0\u30FC\u30F3\u30FB\u30AC\u30FC\u30EB\u30BA","#f4a0c0"],["THE \u5730\u4E0B\u5BA4","#202020"]].forEach(([i,s],r)=>n.push({col:s,moonY:.3+r%4*.08,faded:r%3===0,seed:40+r,name:[i,""],side:"F",moon:r%2===0})),n})(),Ld={col:"#f4a0c0",moonY:.34,faded:!0,seed:11,name:["\u5348\u524D\u4E09\u6642\u306E","\u706F\u53F0"],side:"L"};function Yx(n,e){let t=En(n),i=[];for(let s=0;s<=e;s+=e/14)i.push([.5+(t()-.5)*.12,s]);return i}function uh(n,e,t,i){n.clearRect(0,0,e,t),n.save();let s=Yx(i.seed,t);if(i.side!=="F"){if(n.beginPath(),i.side==="L"){n.moveTo(0,0);for(let[o,l]of s)n.lineTo(o*e,l);n.lineTo(0,t)}else{n.moveTo(e,0);for(let[o,l]of s)n.lineTo(o*e,l);n.lineTo(e,t)}n.closePath(),n.clip()}let r=new Pe(i.col);i.faded&&r.lerp(new Pe("#f4ecd8"),.45),n.fillStyle="#"+r.getHexString(),n.fillRect(0,0,e,t);let a=i.col==="#202020"?"#e8e0d0":"#2a1a2a";if(i.side!=="F"||i.moon){let o=i.side==="F"?e*.62:e*.5,l=t*i.moonY,c=e*.2;n.fillStyle=i.faded?"#fff6d8":"#fffbe0",n.beginPath(),n.arc(o,l,c,0,7),n.fill(),n.fillStyle="#"+r.getHexString(),n.beginPath(),n.arc(o+c*.45,l-c*.25,c*.85,0,7),n.fill()}if(i.side!=="F"&&(n.fillStyle=a,n.fillRect(e*.66,t*.5,e*.08,t*.2),n.beginPath(),n.moveTo(e*.64,t*.5),n.lineTo(e*.7,t*.44),n.lineTo(e*.76,t*.5),n.fill()),n.fillStyle=a,n.textAlign="center",n.textBaseline="middle",n.font=`400 ${e*.085}px ${Tt.title}`,i.side==="F"){let o=i.name[0];n.font=`400 ${Math.min(e*.11,e*.9/Math.max(4,[...o].length))}px ${Tt.title}`,n.fillText(o,e/2,t*.78)}else n.fillText(i.name[0],e*.27,t*.8),n.fillText(i.name[1],e*.75,t*.8);n.font=`400 ${e*.05}px ${Tt.body}`,n.fillText("LIVE  OPEN 23:00 / START 24:00",e/2,t*.9),n.font=`400 ${e*.045}px ${Tt.body}`,n.fillText("B7 \u30E9\u30A4\u30D6\u30CF\u30A6\u30B9\u3000\u5F53\u65E5\u306E\u307F",e/2,t*.95),n.restore(),i.side!=="F"&&(n.strokeStyle="rgba(255,255,255,0.85)",n.lineWidth=2,n.beginPath(),s.forEach(([o,l],c)=>c?n.lineTo(o*e,l):n.moveTo(o*e,l)),n.stroke())}function dh(n,e=200,t=280){let i=document.createElement("canvas");return i.width=e,i.height=t,uh(i.getContext("2d"),e,t,n),i}var Bl=class{constructor(e,t){this.id=e,this.lowSpec=t,this.group=new Ot,this.group.name=e,this.g=new zn,this.e=new zn,this.walls=[],this.targets=[],this.people={},this.anim=[],this.lights=[],this.fog={col:657936,near:4,far:30},this.spawn={x:0,z:0,yaw:0},this.triggers=[]}box(e,t,i,s,r,a,o,l=0,c=.03){return this.g.box(e,t,i,s,r,a,o,l,c),this}shape(e,t,i,s,r,a,o,l,c=0,u=.03){return this.g.shape(e,t,i,s,r,a,o,l,c,u),this}glow(e,t,i,s,r,a,o,l=0,c="box"){return this.e.shape(c,e,t,i,s,r,a,o,l),this}solid(e,t,i,s,r=3){return this.walls.push({x0:Math.min(e,t),x1:Math.max(e,t),z0:Math.min(i,s),z1:Math.max(i,s),h:r}),this}block(e,t,i,s,r,a,o,l=0){return this.box(e,t,i,s,r,a,o),this.solid(e-s/2-l,e+s/2+l,i-a/2-l,i+a/2+l,t+r/2),this}light(e,t,i,s,r=1,a=8,o=1.6){let l=new Zr(s,r,a,o);return l.position.set(e,t,i),this.group.add(l),this.lights.push(l),l}plane(e,t,i,s,r,a,o=0,l={}){var d;let c=l.basic?new mn({map:e,transparent:!!l.alpha,alphaTest:l.alpha?.5:0,toneMapped:!l.glow,side:l.double?xn:Jn,color:l.tint||16777215}):new ln({map:e,roughness:(d=l.rough)!=null?d:.9,metalness:l.metal||0,transparent:!!l.alpha,alphaTest:l.alpha?.5:0,side:l.double?xn:Jn,color:l.tint||16777215}),u=new et(new ds(t,i),c);return u.position.set(s,r,a),u.rotation.y=o,l.rotX&&(u.rotation.x=l.rotX),u.receiveShadow=!0,this.group.add(u),u}room(e,t,i,s,r,a){var E;let o=t-e,l=s-i,c=(e+t)/2,u=(i+s)/2,d=(T,_,S)=>{let U=T.clone();return U.needsUpdate=!0,U.repeat.set(_,S),U},p=a.wallScale||3,h=a.floorScale||2,f=this.plane(d(a.floor,o/h,l/h),o,l,c,0,u,0,{rotX:-Math.PI/2,rough:(E=a.floorRough)!=null?E:.85,metal:a.floorMetal||0});f.receiveShadow=!0,a.ceil&&this.plane(d(a.ceil,o/3,l/3),o,l,c,r,u,0,{rotX:Math.PI/2});let x=a.walls||{},m=x.n||a.wall,g=x.s||a.wall,y=x.e||a.wall,w=x.w||a.wall;if(this.plane(d(m,o/p,r/p),o,r,c,r/2,i,0),this.plane(d(g,o/p,r/p),o,r,c,r/2,s,Math.PI),this.plane(d(w,l/p,r/p),l,r,e,r/2,u,Math.PI/2),this.plane(d(y,l/p,r/p),l,r,t,r/2,u,-Math.PI/2),a.skirt!==!1){let T=a.skirt||1709072;this.box(c,.06,i+.02,o,.12,.04,T,0,0),this.box(c,.06,s-.02,o,.12,.04,T,0,0),this.box(e+.02,.06,u,.04,.12,l,T,0,0),this.box(t-.02,.06,u,.04,.12,l,T,0,0)}let b=1;this.solid(e-b,t+b,i-b,i),this.solid(e-b,t+b,s,s+b),this.solid(e-b,e,i,s),this.solid(t,t+b,i,s)}target(e){return this.targets.push({r:.35,y:1.2,kind:"look",...e}),e}door(e,t,i,s,r={}){let a=Math.atan2(i,s),o=r.col||3816e3,l=r.w||1,c=this.g,u=Math.cos(a),d=-Math.sin(a),p=(h,f,x,m,g,y,w)=>c.box(e+u*h+i*x,f,t+d*h+s*x,m,g,y,w,a);if(p(0,1.05,.03,l,2.1,.06,o),p(0,2.16,.05,l+.16,.12,.1,r.frame||1710622),p(-l/2-.05,1.08,.05,.1,2.16,.1,r.frame||1710622),p(l/2+.05,1.08,.05,.1,2.16,.1,r.frame||1710622),p(l*.36,1,.08,.05,.16,.05,13152368),r.label){let h=this.plane(hn([r.label],{w:256,h:64,bg:r.labelBg||"#1a1a1e",col:r.labelCol||"#e8e0d0",font:Tt.body,size:30}),.5,.125,e+i*.07,1.82,t+s*.07,a);h.material.toneMapped=!0}return r.lamp&&this.glow(e+i*.1,2.35,t+s*.1,.22,.06,.06,r.lamp,a),{x:e+i*.25,z:t+s*.25}}phone(e,t,i,s){let r=Math.atan2(i,s);this.box(e+i*.04,1.45,t+s*.04,.2,.3,.08,14209208,r),this.box(e+i*.1,1.5,t+s*.1,.06,.22,.05,2763306,r),this.glow(e+i*.085,1.34,t+s*.085,.03,.03,.02,4259712,r),this.target({id:"phone",x:e+i*.1,y:1.45,z:t+s*.1,r:.3,kind:"phone",script:"phone"})}lost(e,t,i,s=13680800){this.lostAt={x:e,y:t,z:i};let r=new et(new Ct(.16,.05,.11),new ln({color:s,roughness:.7,emissive:s,emissiveIntensity:.25}));r.position.set(e,t,i),r.rotation.y=.6,this.group.add(r),this.target({id:"lost",x:e,y:t+.05,z:i,r:.25,kind:"pick",mesh:r})}finish(){if(this.g.empty||this.group.add(this.g.mesh(_s())),!this.e.empty){let e=new et(this.e.geometry(),new mn({vertexColors:!0,toneMapped:!1}));this.group.add(e)}return this}};var fh=()=>_s({roughness:.75});function Nd(n,e,t,i,s){let r=new Ot;r.position.set(e,t,i);let a=new zn;return s(a),r.add(a.mesh(fh())),n.add(r),r}var $x={master:{skin:15125944,hair:1709592,style:"slick",top:15789284,vest:2760238,tie:9063112,bottom:1710624,shoes:1052690,scale:1},mitsu:{skin:15782068,hair:3810328,style:"beanie",hat:14196784,top:12073530,check:5904922,bottom:3824266,shoes:15262940,scale:.94,rings:!0},gou:{skin:13146744,hair:1052688,style:"bandana",hat:13126186,top:15790314,apron:6965802,bottom:3815994,shoes:2763306,scale:1.08,wide:1.25,beard:!0},shiori:{skin:15916232,hair:2759700,style:"long",top:5933674,inner:15788248,bottom:6969928,shoes:4861984,scale:.95,glasses:!0},pen:{skin:15783100,hair:1578010,style:"bob",top:16052456,overall:4876976,bottom:4876976,shoes:13122106,scale:.9,ink:!0},tamaki:{skin:14202008,hair:2760728,style:"short",top:1710622,bottom:2763316,shoes:1710618,scale:1.02,phones:!0},hana:{skin:16046276,hair:13127818,style:"twin",top:15765696,inner:1710618,bottom:1710626,shoes:16053492,scale:.9},jin:{skin:13148288,hair:1052688,style:"beanie",hat:1710618,top:2500140,bottom:1973796,shoes:1052688,scale:1.04,beard:!0},sae:{skin:16179408,hair:920592,style:"long",top:1052692,inner:1052692,bottom:1052692,shoes:1052688,scale:.95,dress:!0,choker:!0}};function Dd(n){let e=$x[n],t=new Ot;t.name=n;let i=new Ot;i.scale.setScalar(e.scale||1),t.add(i);let s=e.wide||1,r=N=>Nd(i,N,.82,0,O=>{e.dress?O.box(0,-.48,0,.09,.62,.09,e.skin):(O.box(0,-.24,0,.14*s,.48,.15,e.bottom),O.box(0,-.6,0,.12*s,.32,.13,e.bottom)),O.box(0,-.79,-.04,.14,.08,.24,e.shoes)}),a=r(-.1*s),o=r(.1*s),l=new Ot;l.position.y=.82,i.add(l);let c=new zn;if(e.dress?(c.shape("cone",0,.02,0,.3,.5,.26,e.top,0,.02),c.box(0,.36,0,.32,.4,.2,e.top)):(c.box(0,.06,0,.36*s,.18,.22*s,e.bottom),c.box(0,.38,0,.38*s,.48,.23*s,e.top,0,.04)),e.check)for(let N=0;N<4;N++)c.box(0,.2+N*.12,-.118,.385,.025,.005,e.check),c.box(-.13+N*.087,.38,-.118,.022,.47,.005,e.check);e.vest&&(c.box(-.11,.4,-.02,.16,.44,.24,e.vest),c.box(.11,.4,-.02,.16,.44,.24,e.vest),c.box(0,.58,-.123,.1,.035,.02,e.tie),c.shape("tri",0,.56,-.122,.08,.06,1,e.tie,[Math.PI,0,0])),e.apron&&(c.box(0,.25,-.12,.32*s,.56,.02,e.apron),c.box(0,.5,-.125,.04,.2,.01,14207144)),e.overall&&(c.box(0,.28,-.12,.3,.3,.02,e.overall),c.box(-.1,.5,-.118,.04,.2,.01,e.overall),c.box(.1,.5,-.118,.04,.2,.01,e.overall)),e.inner&&!e.dress&&c.box(0,.42,-.118,.12,.36,.01,e.inner),e.ink&&(c.box(.08,.3,-.133,.05,.04,.005,1052696),c.box(-.06,.18,-.133,.03,.05,.005,1052696)),e.choker&&c.box(0,.66,0,.11,.03,.11,2763312),c.box(0,.66,0,.09,.08,.09,e.skin),l.add(c.mesh(fh()));let u=(N,O)=>Nd(l,N*s,.58,0,H=>{H.box(0,-.2,0,.11,.42,.12,e.dress?e.skin:e.top),H.box(0,-.45,0,.09,.12,.1,e.skin),e.rings&&O>0&&H.box(0,-.47,-.04,.095,.02,.03,14209200)}),d=u(-.245,-1),p=u(.245,1),h=new Ot;h.position.set(0,.84,0),l.add(h);let f=new zn;f.shape("ico1",0,.12,0,.15,.17,.155,e.skin),f.box(0,.08,-.15,.035,.05,.03,e.skin);let x=e.hair;e.style==="slick"&&(f.shape("ico1",0,.2,.02,.16,.12,.165,x),f.box(0,.2,-.1,.27,.06,.06,x)),e.style==="short"&&(f.shape("ico1",0,.21,.02,.165,.12,.17,x),f.box(0,.19,-.12,.25,.05,.04,x,0,.1)),e.style==="long"&&(f.shape("ico1",0,.2,.02,.17,.13,.17,x),f.box(0,-.02,.06,.32,.46,.14,x,0,.06),f.box(-.15,.02,-.04,.05,.36,.1,x),f.box(.15,.02,-.04,.05,.36,.1,x),f.box(0,.24,-.13,.28,.08,.04,x)),e.style==="bob"&&(f.shape("ico1",0,.18,.02,.18,.15,.18,x),f.box(-.155,.08,0,.05,.2,.26,x),f.box(.155,.08,0,.05,.2,.26,x),f.box(0,.22,-.14,.3,.07,.04,x)),e.style==="twin"&&(f.shape("ico1",0,.2,.02,.165,.13,.17,x),f.box(0,.23,-.13,.27,.07,.04,x),f.shape("ico",-.2,.12,.03,.07,.16,.07,x),f.shape("ico",.2,.12,.03,.07,.16,.07,x)),e.style==="beanie"&&(f.shape("dome",0,.2,.01,.175,.16,.175,e.hat,0,.05),f.box(0,.22,0,.36,.06,.36,e.hat),f.box(0,.12,.13,.26,.1,.06,x)),e.style==="bandana"&&(f.shape("dome",0,.2,.01,.165,.12,.17,e.hat),f.box(0,.21,0,.34,.05,.35,e.hat),f.box(0,.18,.19,.06,.08,.06,e.hat)),e.beard&&f.box(0,0,-.11,.22,.07,.1,x,0,.08),e.phones&&(f.box(0,.31,0,.32,.03,.05,2105380),f.box(-.165,.13,0,.05,.11,.11,2105380),f.box(.165,.13,0,.05,.11,.11,2105380)),h.add(f.mesh(fh()));let m=new ln({color:1708564,roughness:.4}),g=new Ot;g.position.set(0,.12,-.152),h.add(g);let y=new Ct(.034,.05,.02),w=new et(y,m),b=new et(y,m);w.position.set(-.06,.02,0),b.position.set(.06,.02,0);let E=Ol(16777215);for(let N of[w,b]){let O=new et(new Ct(.01,.012,.005),E);O.position.set(.008,.012,-.011),N.add(O),g.add(N)}let T=new Ct(.05,.012,.02),_=new ln({color:e.dress||e.style==="twin"?2759194:x,roughness:.8}),S=new et(T,_),U=new et(T,_);S.position.set(-.06,.068,0),U.position.set(.06,.068,0),g.add(S,U);let C=new et(new Ct(.06,.016,.02),new ln({color:6957610,roughness:.6}));if(C.position.set(0,-.06,.005),g.add(C),e.glasses){let N=new ln({color:3811866,roughness:.5});for(let H of[-.06,.06]){let I=new et(new Vr(.036,.007,4,8),N);I.position.set(H,.02,-.012),g.add(I)}let O=new et(new Ct(.04,.008,.01),N);O.position.set(0,.03,-.012),g.add(O)}return t.userData={key:n,body:i,torso:l,head:h,armL:d,armR:p,legL:a,legR:o,eyeL:w,eyeR:b,browL:S,browR:U,mouth:C,blinkT:1+Math.random()*3,mood:0,face:""},t.traverse(N=>{N.isMesh&&(N.castShadow=!0)}),t}function Ud(n,e,t,i={}){var b,E;let s=n.userData,r=Math.sin(e*1.6+s.key.length);s.torso.rotation.x=.02+r*.012+(i.sit?-.05:0),s.torso.position.y=.82+r*.004;let a=i.walk||0,o=e*7;s.legL.rotation.x=Math.sin(o)*.5*a-(i.sit?1.45:0),s.legR.rotation.x=-Math.sin(o)*.5*a-(i.sit?1.45:0),s.body.position.y=i.sit?-.38:Math.abs(Math.cos(o))*.03*a;let l=i.talk?Math.sin(e*2.3)*.5+.5:0,c=((b=i.armsL)!=null?b:.05)+Math.sin(o)*.4*a+l*.25,u=((E=i.armsR)!=null?E:.05)-Math.sin(o)*.4*a+l*.45*Math.sin(e*1.3+1);s.armL.rotation.x+=(c-s.armL.rotation.x)*Math.min(1,t*5),s.armR.rotation.x+=(u-s.armR.rotation.x)*Math.min(1,t*5),s.armL.rotation.z=.08,s.armR.rotation.z=-.08;let d=Math.max(-1.1,Math.min(1.1,i.lookYaw||0)),p=Math.max(-.4,Math.min(.4,i.lookPitch||0));s.head.rotation.y+=(d-s.head.rotation.y)*Math.min(1,t*4),s.head.rotation.x+=(p+Math.sin(e*.7)*.02-s.head.rotation.x)*Math.min(1,t*4),s.head.rotation.z=Math.sin(e*.5)*.03+(i.talk?Math.sin(e*1.7)*.04:0),s.blinkT-=t;let h=1;s.blinkT<.12&&(h=.15),s.blinkT<0&&(s.blinkT=2+Math.random()*4);let f=i.face||"";f==="smile"&&(h*=.55),f==="surprise"&&(h*=1.3),s.eyeL.scale.y=s.eyeR.scale.y=h;let x=f==="sad"?.3:f==="surprise"?0:f==="smile"?-.12:0,m=f==="surprise"?.085:f==="smile"?.074:.068;s.browL.rotation.z+=(-x-s.browL.rotation.z)*Math.min(1,t*6),s.browR.rotation.z+=(x-s.browR.rotation.z)*Math.min(1,t*6),s.browL.position.y+=(m-s.browL.position.y)*Math.min(1,t*6),s.browR.position.y=s.browL.position.y;let g=i.talk?Math.max(0,Math.sin(e*17)*.5+Math.sin(e*9.3)*.5):0,y=f==="smile"?1.4:f==="sad"||f==="surprise"?.7:1,w=1+g*3+(f==="surprise"?2.2:0);s.mouth.scale.x+=(y-s.mouth.scale.x)*Math.min(1,t*10),s.mouth.scale.y+=(w-s.mouth.scale.y)*Math.min(1,t*14)}function Od(){let n=new Ot;n.name="hat";let e=new zn;e.box(-.09,.4,0,.12,.8,.13,1447450),e.box(.09,.4,0,.12,.8,.13,1447450),e.shape("cone",0,1,0,.34,1.2,.3,2761776,0,.03),e.box(0,1.42,0,.42,.34,.26,2761776),e.box(-.25,1.1,0,.11,.6,.13,2761776),e.box(.25,1.1,0,.11,.6,.13,2761776),e.shape("ico1",0,1.72,0,.14,.16,.15,1709080),e.shape("cyl",0,1.84,0,.34,.025,.34,1578012),e.shape("cyl",0,1.92,0,.16,.16,.16,1578012),e.shape("cyl",0,1.87,0,.165,.04,.165,6961818);let t=_s({roughness:.85,transparent:!0,opacity:1});return n.add(e.mesh(t)),n.userData={mat:t},n}function Bd(){let n=new Ot;n.name="cat";let e=new zn,t=1184278;e.shape("ico1",0,.16,.02,.11,.15,.14,t),e.shape("ico1",0,.33,-.06,.085,.08,.08,t),e.shape("cone4",-.05,.42,-.06,.03,.06,.03,t),e.shape("cone4",.05,.42,-.06,.03,.06,.03,t),e.box(-.04,.05,-.08,.04,.1,.04,t),e.box(.04,.05,-.08,.04,.1,.04,t),n.add(e.mesh(_s({roughness:.6})));let i=Ol(16764992);for(let a of[-.032,.032]){let o=new et(new Ct(.022,.016,.01),i);o.position.set(a,.34,-.135),n.add(o)}let s=new Ot;s.position.set(0,.06,.14),n.add(s);let r=new zn;return r.box(0,.1,.04,.03,.22,.03,t,[.5,0,0]),s.add(r.mesh(_s())),n.userData={tail:s},n}function ph(n,e){n.userData.tail.rotation.z=Math.sin(e*1.4)*.5,n.userData.tail.rotation.x=Math.sin(e*.9)*.2}var Ue=Math.PI;function Ci(n,e,t,i,s,r={}){let a=Dd(e);a.position.set(t,r.y||0,i),a.rotation.y=s,n.group.add(a);let o=a.userData.body.scale.y,l=(r.sit?1.3:1.72)*o+(r.y||0);return n.people[e]={obj:a,x:t,z:i,yaw:s,sit:!!r.sit,headY:l,arms:r.arms},n.target({id:e,x:t,y:l-.15,z:i,r:.55,kind:"talk",script:r.script||`${n.id}.${e}`,who:e,reach:r.reach}),r.noSolid||n.solid(t-.28,t+.28,i-.28,i+.28),a}function ys(n,e,t,i,s,r){let a=Od();a.position.set(e,0,t),a.rotation.y=i,n.group.add(a),n.hat={obj:a,x:e,z:t,ex:s,ez:r,state:"wait",a:1}}function ya(n,e,t,i,s=.25,r=16767120){for(let a=0;a<=i;a++){let o=a/i,l=e[0]+(t[0]-e[0])*o,c=e[2]+(t[2]-e[2])*o,u=e[1]+(t[1]-e[1])*o-Math.sin(o*Ue)*s;if(n.glow(l,u,c,.06,.08,.06,r,0,"sphere"),a<i){let d=(a+1)/i;n.g.beam(new B(l,u+.04,c),new B(e[0]+(t[0]-e[0])*d,e[1]+(t[1]-e[1])*d-Math.sin(d*Ue)*s+.04,e[2]+(t[2]-e[2])*d),.012,1710618)}}}function gr(n,e,t,i,s=16760944,r=2761760,a=!0,o=2.2,l=7){n.box(e,(t+3.2)/2+.2,i,.012,3.2-t-.2,.012,1052688,0,0),n.shape("cone",e,t+.12,i,.22,.2,.22,r,0,0),n.glow(e,t-0,i,.07,.07,.07,s,0,"sphere"),a&&n.light(e,t-.15,i,s,o,l)}function mh(n,e,t,i,s,r="x"){let a=Math.abs(t-e),o=(e+t)/2,l=(u,d,p,h,f,x,m)=>r==="x"?n.box(u,d,p,h,f,x,m):n.box(p,d,u,x,f,h,m);l(o,1.62,i,a,.03,.03,9079440),l(e+.05,.81,i,.04,1.62,.04,6974064),l(t-.05,.81,i,.04,1.62,.04,6974064),l(e+.05,.03,i,.08,.06,.5,3816e3),l(t-.05,.03,i,.08,.06,.5,3816e3);let c=[12073530,3826360,15253552,3832394,14735560,1710626,9067162,14187066,5933736,11025002,6969914,15769776];for(let u=e+.2;u<t-.15;u+=.14+s()*.06){let d=c[Math.floor(s()*c.length)],p=.6+s()*.5,h=.42+s()*.12;l(u,1.58-p/2,i,.06,p,h,d),s()>.7&&l(u,1.58-p*.3,i,.07,.04,h+.02,16777215)}r==="x"?n.solid(e,t,i-.3,i+.3):n.solid(i-.3,i+.3,e,t)}function mr(n,e,t,i,s,r,a,o="books",l=.35){let c=Math.cos(r),u=-Math.sin(r),d=Math.sin(r),p=Math.cos(r),h=(w,b,E,T,_,S,U,C=.04)=>n.g.box(e+c*w+d*E,b,t+u*w+p*E,T,_,S,U,r,C);h(0,s/2,0,i,s,.04,3811868),h(-i/2,s/2,l/2,.04,s,l,4863008),h(i/2,s/2,l/2,.04,s,l,4863008);let f=Math.floor(s/.42);for(let w=0;w<=f;w++){let b=.04+w*(s-.08)/f;if(h(0,b,l/2,i,.03,l,5914664),w===f)break;let E=-i/2+.05;for(;E<i/2-.1;)if(o==="books"){let T=.03+a()*.04,_=.22+a()*.14;h(E+T/2,b+_/2+.015,l*.5,T,_,l*.75,[9054762,2771562,3824186,13152384,5913178,2763306,11041338][Math.floor(a()*7)],.15),E+=T+.005,a()>.92&&(E+=.12)}else if(o==="records")h(E+.01,b+.17,l*.5,.012,.31,.31,[1710618,13122106,15259824,3828408,15777840][Math.floor(a()*5)],.1),E+=.02;else{let T=.08+a()*.12,_=[14207144,11024954,4881064,15253552,6986346,15790320,9071272][Math.floor(a()*7)];n.g.shape(a()>.5?"cyl":"box",e+c*(E+T/2)+d*l*.5,b+T/2+.015,t+u*(E+T/2)+p*l*.5,T,T*(.8+a()),T,_,r,.1),E+=T+.05+a()*.08}}let x=e+d*l/2,m=t+p*l/2,g=Math.abs(c)*i/2+Math.abs(d)*l/2,y=Math.abs(u)*i/2+Math.abs(p)*l/2;n.solid(x-g,x+g,m-y,m+y)}var Zi=(n,e,t,i,s,r)=>{n.door(e,t,i,s,{col:2763312,label:r||"\u2191",lamp:6356880}),n.target({id:"up",x:e+i*.3,y:1.2,z:t+s*.3,r:.6,kind:"look",script:"up"})},Ji=(n,e,t,i,s,r={})=>{n.door(e,t,i,s,{col:r.col||4860458,label:r.label||"\u2193",lamp:16732240,...r}),n.target({id:"door",x:e+i*.3,y:1.2,z:t+s*.3,r:.6,kind:"door",script:r.script||"door"})};function Zx(n){n.fog={col:723990,near:5,far:36},n.bg=329228,n.amb=[5925536,2366504,1.5],n.spawn={x:0,z:10.5,yaw:0};let e=En(3),i=Ge("asphalt").clone();i.needsUpdate=!0,i.repeat.set(3,20);let s=n.plane(i,7,44,0,0,-5,0,{rotX:-Ue/2,rough:.35,metal:.25});n.box(-3.1,.06,-5,.3,.12,44,4868688,0,0),n.box(3.1,.06,-5,.3,.12,44,4868688,0,0);for(let[f,x,m]of[[.8,4,1.4],[-1,-3,1],[1.4,-9,1.8],[-.6,-12,1.2]])n.plane(Ge("asphalt",{seed:2}),m,m*.6,f,.005,x,0,{rotX:-Ue/2,rough:.05,metal:.7,tint:3158074});let r=(f,x,m,g,y,w)=>{let b=m-x,E=(x+m)/2,T=w;n.box(f-T*.5,g/2,E,1,g,b,y);for(let _=3.4;_<g-.8;_+=2.4)for(let S=x+.8;S<m-.6;S+=1.6)e()>.78?n.glow(f+T*.01,_,S,.02,1,.8,[16767136,10537215,16756848][Math.floor(e()*3)]):n.box(f+T*.01,_,S,.03,1,.8,1316382,0,0),n.box(f+T*.06,_-.56,S,.12,.06,.9,2763312,0,0);e()>.4&&n.box(f+T*.3,2.9,E+.6,.6,.45,.7,13158592)};r(-3.2,2,14,9,3814454,1),r(-3.2,-14,-6,10,3025456,1),r(3.2,6,14,8,3421754,-1),r(3.2,-2,6,11,2763826,-1),r(3.2,-14,-2,8.5,3551796,-1),n.solid(-10,-2.9,-20,16),n.solid(2.9,10,-20,16);let a=(f,x,m,g,y,w)=>{n.plane(Ge("shutter",{col:8027782,seed:Math.floor(x*10)}),m,2.6,f+g*.02,1.3,x,g>0?Ue/2:-Ue/2),w&&n.plane(hn([w],{w:512,h:96,bg:"#1e1c22",col:"#d8c8a0",font:Tt.title,size:52}),m*.9,m*.17,f+g*.05,2.85,x,g>0?Ue/2:-Ue/2),y&&n.target({id:y,x:f+g*.1,y:1.4,z:x,r:.9,script:y})};a(-2.9,8,3.2,1,null,"\u55AB\u8336\u3000\u706F"),a(2.9,9,3.4,-1,null,null),a(2.9,2.5,3.2,-1,"street.shop","\u53E4\u7740\u3000\u307B\u3064\u308C"),a(2.9,-6,3.2,-1,null,"\u4E2D\u83EF\u3000\u591C\u9CF4\u4EAD"),a(-2.9,-10,3,1,null,null),n.box(-2.95,1.6,-2.3,.1,3.2,3.8,2759216),n.door(-2.88,-2.3,1,0,{col:4860444,frame:1708050,w:1}),n.glow(-2.84,1.6,-1.55,.02,.5,.3,16756816),n.target({id:"bardoor",x:-2.6,y:1.2,z:-2.3,r:.7,kind:"enter",script:"street.door"}),n.box(-2.45,3.6,-.6,.12,2.6,.62,1709088);let o=hn(["BAR\u30AA\u30FB\u30AB\u30EB\u30C8"],{w:128,h:512,vertical:!0,col:"#f0d8ff",glow:"#b060ff",font:Tt.title}),l=n.plane(o,.5,2.2,-2.45,3.6,-.29,0,{basic:!0,glow:!0,alpha:!0,tint:14725375}),c=l.clone();c.position.z=-.91,c.rotation.y=Ue,n.group.add(c),n.sign=[l,c],n.neon=n.light(-2.1,3.2,-.6,11559167,4.4,10),n.light(-2.2,2.2,-2.3,16752720,1.2,4),n.block(-2.4,.2,1.4,.5,.4,.4,3828384);let u=Bd();u.position.set(-2.4,.4,1.4),u.rotation.y=-Ue/2-.4,n.group.add(u),n.cat=u,n.target({id:"cat",x:-2.4,y:.6,z:1.4,r:.4,script:"street.cat"});let d=new et(new Ct(.1,.02,.06),new ln({color:9063112,emissive:6957736,emissiveIntensity:.6}));d.position.set(-1.5,.02,-.9),d.rotation.y=.5,n.group.add(d),n.target({id:"matches",x:-1.5,y:.05,z:-.9,r:.3,kind:"pick",script:"street.matches",mesh:d,show:f=>!f.items.has("matches")}),n.block(2.45,.95,-.8,.8,1.9,.7,14212324),n.glow(2.04,1.25,-.8,.02,.8,.62,14479615);for(let f=0;f<5;f++)n.glow(2.03,.78,-1.04+f*.12,.02,.03,.05,16719904);n.light(1.7,1.3,-.8,13164799,1,4),n.target({id:"vend",x:2.05,y:1.2,z:-.8,r:.5,script:"street.vend"});let p=(f,x,m)=>{n.block(f,4,x,.26,8,.26,9077880),n.box(f,6.6,x,1.4,.1,.1,5919816),m&&(n.box(f-Math.sign(f)*.5,5,x,1,.08,.08,3815994),n.glow(f-Math.sign(f)*.95,4.9,x,.3,.06,.16,16756832),n.light(f-Math.sign(f)*.95,4.6,x,16752704,3.4,14,1.3))};p(2.6,5.5,!0),p(-2.6,-7.5,!0),p(2.6,-12,!1);for(let[f,x]of[[[2.6,6.6,5.5],[-2.6,6.8,-7.5]],[[-2.6,6.6,-7.5],[2.6,6.5,-12]],[[2.6,6.2,5.5],[2.6,6.3,-12]]])for(let m=0;m<3;m++)n.g.beam(new B(f[0],f[1]-m*.2,f[2]),new B(x[0],x[1]-m*.2-.3,x[2]),.02,1052688);n.plane(hn([{t:"\u3053\u306E\u307E\u3061\u306E"},{t:"\u591C\u306F\u9577\u3044"}],{w:256,h:256,bg:"#e8e0c8",col:"#2a1a1a",font:Tt.hand,size:56}),.32,.32,2.44,1.6,5.5,-Ue/2),n.target({id:"poster",x:2.4,y:1.6,z:5.5,r:.35,script:"street.poster"}),n.box(0,4,14.2,7,8,.4,2763312),n.plane(Ge("shutter",{col:6975094,seed:4}),4.4,3,0,1.5,13.98,Ue),n.plane(hn([{t:"\u591C\u9CF4\u753A\u99C5",s:1.2},{t:"\u672C\u65E5\u306E\u904B\u884C\u306F\u7D42\u4E86\u3057\u307E\u3057\u305F",s:.55}],{w:512,h:160,bg:"#18202e",col:"#e8f0ff",font:Tt.body,size:64}),2.6,.8,0,3.5,13.96,Ue),n.glow(0,3,13.9,2.6,.04,.04,13623551),n.light(0,2.8,13,10535167,1.2,6),n.target({id:"station",x:0,y:2,z:13.9,r:1.2,script:"street.station"}),n.solid(-4,4,13.6,16);let h=-15;n.box(0,.02,h-2.2,7,.04,3.2,2762274,0,0);for(let f of[-.72,.72])n.box(f,.08,h-2.2,.08,.1,12,9079440,0,0);for(let f=0;f<12;f++)n.box(0,.04,h-7+f*.9,2.2,.06,.2,3811872,0,0);for(let f of[-1,1]){let x=f*2.6;n.block(x,1.6,h,.14,3.2,.14,15263976),n.box(x,2.6,h,.9,.12,.04,15790320,[0,0,.7]),n.box(x,2.6,h,.9,.12,.04,15790320,[0,0,-.7]),n.box(x,1.95,h+.12,.56,.22,.04,1710618),n.box(x-f*.3,.6,h,.3,1.2,.3,2763306);for(let m=0;m<6;m++)n.box(x-f*(.5+m*.36),1,h+.2,.36,.08,.06,m%2?1710618:15781920,0,0)}n.cross=[];for(let f of[-1,1])for(let x of[-1,1]){let m=new et(new Gr(.09,12),new mn({color:16719888,toneMapped:!1}));m.position.set(f*2.6+x*.17,1.95,h+.15),n.group.add(m),n.cross.push(m)}n.crossLight=n.light(0,2.2,h+.8,16719888,2.5,9),n.target({id:"crossing",x:0,y:1.1,z:h+.3,r:1.6,script:"street.crossing",reach:3.4}),n.solid(-4,4,h-4,h+.6),n.box(0,5,h-9,14,10,.4,329226),n.rain=!0,n.update=f=>{let x=Math.floor(f*1.6)%2;n.cross.forEach((g,y)=>{g.material.color.setHex(y%2===x?16719888:2098180)}),n.crossLight.intensity=1.5+x*1.2;let m=Math.sin(f*13)>.97?.4:1;n.neon.intensity=3.2*m,n.sign.forEach(g=>g.material.color.setScalar(m))},n.sound="street"}function Jx(n){n.fog={col:1182228,near:6,far:22},n.bg=656908,n.amb=[6965882,1707536,.5],n.spawn={x:.2,z:2.6,yaw:0};let e=En(5);n.room(-4.5,4.5,-3.5,3.5,3.1,{floor:Ge("wood",{col:4861470,planks:8}),wall:Ge("stripes",{a:3416122,b:2758704}),ceil:Ge("ceiling",{col:1708564}),walls:{n:Ge("brick",{col:5913136})}}),n.box(.2,.5,-1.4,6.2,1,.6,2759188),n.box(.2,1.04,-1.34,6.4,.08,.76,6963240),n.box(.2,.1,-1.06,6.2,.06,.08,12095568),n.solid(-2.9,3.3,-1.72,-1.02,1.1),n.solid(-4.5,-2.9,-3.5,-1.02,1.1),n.box(-2.9,.55,-2.26,.12,1.1,2.4,2759188),n.box(.2,1,-3.3,6,2,.3,1971216);for(let t=0;t<3;t++){n.box(.2,1.2+t*.45,-3.25,5.8,.03,.34,4861984);for(let i=-2.6;i<3;i+=.16+e()*.12){let s=.22+e()*.12,r=[6982202,9058842,3811866,13152368,2771562,10119880][Math.floor(e()*6)];n.shape("cyl",i,1.22+t*.45+s/2,-3.22,.04,s,.04,r),n.shape("cyl",i,1.22+t*.45+s+.04,-3.22,.015,.08,.015,1710618),e()>.8&&n.glow(i,1.22+t*.45+s*.4,-3.18,.05,.06,.01,r)}}n.glow(.2,2.5,-3.18,5.6,.03,.02,16752720),n.target({id:"bottles",x:-1,y:1.7,z:-3.2,r:.9,script:"bar.bottles",reach:3.2}),n.box(3.4,1.3,-3.42,.7,.8,.12,6974064),n.box(3.4,1.3,-3.35,.56,.62,.04,1710622),n.shape("dome",3.75,1.82,-3.3,.06,.05,.06,14205040),n.target({id:"lift",x:3.4,y:1.3,z:-3.3,r:.5,script:"bar.lift",reach:3.4});for(let t=0;t<6;t++){let i=-2.3+t*.95,s=t===5?-.42:-.62,r=t===5?.4:0;n.shape("cyl",i,.38,s,.04,.76,.04,1710618,r),n.shape("cyl",i,.78,s,.2,.07,.2,6953514,r),n.shape("cyl",i,.25,s,.16,.02,.16,2763306,r),n.solid(i-.16,i+.16,s-.16,s+.16,.8)}n.target({id:"stools",x:2.45,y:.8,z:-.42,r:.35,script:"bar.stools"}),n.shape("cyl",-3.2,.7,2.2,.4,.05,.4,5911584),n.shape("cyl",-3.2,.35,2.2,.05,.7,.05,1710618),n.solid(-3.6,-2.8,1.8,2.6,.75),n.glow(-3.2,.82,2.2,.05,.12,.05,16756816,0,"cyl"),n.light(-3.2,1.1,2.2,16748608,.8,3),mr(n,4.45,.6,2.6,2,-Ue/2,e,"records",.4),n.box(4.1,1.06,-1,.7,.1,.5,2763306),n.shape("cyl",4.1,1.13,-1,.18,.02,.18,1052688),n.target({id:"records",x:4.2,y:1.3,z:.6,r:.8,script:"bar.records"}),n.box(-4.45,1.75,.9,.04,.5,.64,9071162),n.glow(-4.42,1.75,.9,.01,.38,.52,14207136),n.target({id:"photo",x:-4.4,y:1.75,z:.9,r:.4,script:"bar.photo"}),n.door(-4.47,-.2,1,0,{col:3817028,frame:1710622,w:1.1,lamp:16728128});for(let t=0;t<5;t++)for(let i of[.3,1,1.8])n.shape("sphere",-4.42,i,-.65+t*.22,.02,.02,.02,6975092);n.target({id:"irondoor",x:-4.2,y:1.2,z:-.2,r:.7,kind:"enter",script:"bar.irondoor"}),n.door(.2,3.47,0,-1,{col:4860444,frame:1708050}),n.target({id:"exit",x:.2,y:1.2,z:3.2,r:.6,script:"bar.exit"}),n.plane(hn(["O'CULT"],{w:512,h:160,col:"#f0d8ff",glow:"#b060ff",font:Tt.title,size:110}),1.6,.5,4.46,2.4,2,-Ue/2,{basic:!0,glow:!0,alpha:!0,tint:14196991}),n.light(3.8,2.4,2,10506495,1.6,5),gr(n,-1.4,2.1,-1.35),gr(n,.2,2.1,-1.35,16760944,2761760,!0,2.4),gr(n,1.8,2.1,-1.35),n.light(.2,2.6,1.5,16756848,.7,7),Ci(n,"master",.6,-2.35,Ue,{reach:3.2,arms:[.5,.6]}),n.triggers.push({x:.4,z:-.3,r:1.7,once:"bar.auto",script:"bar.master",unless:"bar.ok"}),n.sound="bar"}function Kx(n){n.fog={col:1709072,near:5,far:20},n.bg=920072,n.amb=[9075306,2760212,.75],n.spawn={x:-5.6,z:4.9,yaw:-Ue/2+.25};let e=En(11);n.room(-7,7,-6,6,3.2,{floor:Ge("wood",{col:8016948,planks:6}),wall:Ge("plaster",{col:14208180}),ceil:Ge("ceiling",{col:3813416})}),Zi(n,-5.6,5.98,0,-1),mh(n,-4.4,7,2.6,e),mh(n,-7,3.4,-.4,e),mh(n,-3.4,7,-3.3,e),n.block(5.4,.5,4.6,1.6,1,.6,5913124),n.box(5.4,1.02,4.6,1.7,.04,.7,9071176),n.box(5,1.12,4.55,.3,.16,.24,2763306),n.target({id:"register",x:5,y:1.15,z:4.5,r:.3,script:"b1.register"}),Ci(n,"mitsu",5.5,5.35,Ue,{}),n.plane(hn([{t:"VINTAGE"},{t:"\u53E4\u7740\u3000\u307B\u3064\u308C",s:.6}],{w:512,h:256,bg:"#2a1a12",col:"#ffd890",font:Tt.title,size:100,border:"#ffd890"}),1.8,.9,5.4,2.5,5.97,Ue),n.box(-6.85,1.1,-4.6,.1,2,.9,9071162);let t=n.plane(Ge("plaster",{col:9083552,dirt:.05}),.8,1.85,-6.79,1.1,-4.6,Ue/2,{rough:.05,metal:.9});n.target({id:"mirror",x:-6.75,y:1.4,z:-4.6,r:.6,script:"b1.mirror"}),n.solid(-7,-6.7,-5.1,-4.1),[[3.55,1,-.4],[-6.55,.35,-4.05],[-1.6,.75,-3]].forEach(([s,r,a],o)=>{let l=new et(new Ct(.07,.1,.01),new ln({color:16315624,emissive:16773312,emissiveIntensity:.35}));l.position.set(s,r,a),l.rotation.y=o===1?Ue/2:0,n.group.add(l),n.target({id:"tag"+o,x:s,y:r,z:a,r:.28,kind:"pick",script:"b1.tag",arg:o,mesh:l,show:c=>c.flags["b1.asked"]&&!c.flags["tag"+o]})}),n.target({id:"rack1",x:0,y:1.2,z:2.6,r:.9,script:"b1.rack"}),n.target({id:"rack2",x:-2,y:1.2,z:-.4,r:.9,script:"b1.rack"}),n.plane(Ge("carpet",{col:6961706}),3,2,0,.01,4.3,0,{rotX:-Ue/2}),n.block(-1.8,.25,4.9,1.6,.5,.7,3824234),n.box(-1.8,.6,5.2,1.6,.5,.15,3824234);for(let s=0;s<3;s++)n.block(6.4,.2+s*.4,-1.7+s%2*.05,.6,.4,.5,8018490);n.box(6.3,.15,-4.9,.6,.3,.6,9071162),n.solid(6,6.6,-5.2,-4.6),n.lost(6.25,.32,-4.9,11024954),n.plane(hn([{t:"SALE"},{t:"\u5168\u90E8\u306D\u304E\u308C\u307E\u3059",s:.5}],{w:256,h:256,bg:"#f0e0b0",col:"#c03020",font:Tt.title,size:90}),.6,.6,6.97,2,1,-Ue/2),n.phone(-6.98,3.6,1,0),Ji(n,5.4,-5.98,0,1,{col:9080468,label:"\u2193 B2"}),ya(n,[-6.5,3,4.2],[6.5,3,4.2],14),ya(n,[-6.5,3,1],[6.5,3,1],14),ya(n,[-6.5,3,-2],[6.5,3,-2],14),ya(n,[-6.5,3,-4.8],[6.5,3,-4.8],14),n.light(-3.5,2.6,4,16763024,2,8),n.light(3.5,2.6,4,16763024,2,8),n.light(0,2.6,1,16763024,1.6,8),n.light(-4,2.6,-2,16763024,1.6,8),n.light(3,2.6,-4.8,16763024,1.8,8),ys(n,-5.7,-4.6,-Ue/2,-6.5,-5.6),n.sound="st1"}function jx(n){n.fog={col:1971212,near:4,far:18},n.bg=919558,n.amb=[9071178,2759182,.6],n.spawn={x:-7,z:.4,yaw:-Ue/2};let e=En(22);n.room(-8,8,-3.5,3.5,3.4,{floor:Ge("tile",{a:5917242,b:9075300,n:6}),wall:Ge("brick",{col:8014388}),ceil:Ge("ceiling",{col:2760216})}),Zi(n,-7.98,1.6,1,0);let t=(i,s,r,a)=>{let o=s*2.7;n.box(i,2.5,o,2.6,.1,1.5,3811872),n.box(i,2.3,o-s*.72,2.6,.32,.04,r),n.block(i,.5,o-s*.25,2.4,1,.5,5913126),n.box(i,1.03,o-s*.25,2.5,.05,.6,9071176);for(let l of[-1.25,1.25])n.box(i+l,1.25,o,.08,2.5,.08,2759186);a||n.plane(Ge("shutter",{col:6969930,seed:Math.floor(i*3+9)}),2.4,1.4,i,1.75,o-s*.5,s>0?Ue:0);for(let l of[-.9,.9])n.glow(i+l,2.05,o-s*.76,.22,.32,.22,16732208,0,"sphere");n.light(i,1.9,o-s*1,16744512,a?2.2:.9,6)};t(-4.3,1,9054746,!1),t(-4.3,-1,2771562,!1),t(-.6,1,3824186,!1),t(2.6,-1,13122074,!0),t(5.6,1,6961770,!1),t(5.8,-1,6969898,!1),n.target({id:"stallA",x:-4.3,y:1.6,z:2.1,r:1,script:"b2.stall"}),n.target({id:"stallB",x:5.6,y:1.6,z:2.1,r:1,script:"b2.stall"}),n.target({id:"lant",x:3.5,y:2.05,z:-1.94,r:.3,script:"b2.lantern"}),n.plane(hn(["\u30AB\u30EC\u30FC"],{w:512,h:128,bg:"#c83a1a",col:"#fff4d8",font:Tt.title,size:90}),2.4,.3,2.6,2.3,-1.96,0),n.shape("cyl",1.9,1.2,-2.45,.3,.34,.3,5921376),n.shape("cyl",1.9,1.38,-2.45,.27,.02,.27,9067028),n.glow(1.9,.98,-2.45,.2,.06,.2,16736288,0,"cyl"),n.target({id:"pot",x:1.9,y:1.35,z:-2.45,r:.35,script:"b2.pot"}),["#e8b020","#9a5a30","#7a6a3a","#c83020","#5a7a3a","#a8a060"].forEach((i,s)=>{n.shape("cyl",2.5+s*.16,1.13,-2.2,.05,.14,.05,15263984),n.shape("cyl",2.5+s*.16,1.1,-2.2,.045,.08,.045,new Pe(i).getHex())}),Ci(n,"gou",2.9,-3.05,Ue,{}),n.steam={x:1.9,y:1.45,z:-2.45};for(let i=0;i<3;i++)n.shape("cyl",2+i*.7,.35,-1.6,.17,.7,.17,6965802),n.solid(1.83+i*.7,2.17+i*.7,-1.77,-1.43,.7);n.lost(3.75,.02,-1.25,15789280),ya(n,[-7.6,3,0],[7.6,3,0],10,.3,16740416),n.light(-1,2.6,0,16752736,1.4,9),n.light(-6,2.6,0,16752736,1,7),n.phone(-7.98,-1.8,1,0),Ji(n,7.98,0,-1,0,{col:5913130,label:"\u2193 B3"}),ys(n,6.6,.8,-Ue/2,7.6,.2),n.sound="st1"}function Qx(n){n.fog={col:1446926,near:4,far:18},n.bg=789e3,n.amb=[8026730,2234896,.7],n.spawn={x:0,z:5,yaw:0};let e=En(33);n.room(-6,6,-6,6,4.2,{floor:Ge("wood",{col:5913124,planks:10}),wall:Ge("plaster",{col:12102800}),ceil:Ge("ceiling",{col:2762272})}),Zi(n,0,5.98,0,-1),mr(n,-5.98,-2,7,3.6,Ue/2,e,"books"),mr(n,5.98,-1.5,6,3.6,-Ue/2,e,"things"),mr(n,-3.2,-5.98,5,3.6,0,e,"books"),mr(n,3.3,-5.98,4.5,3.6,0,e,"things");let t=(r,a,o)=>{let l=0;for(;l<o;){let c=.05+e()*.07,u=.35+e()*.25;n.box(r+(e()-.5)*.06,l+c/2,a+(e()-.5)*.06,u,c,u*.75,[9054762,2771562,3824186,13152384,5913178,6974058,11041338][Math.floor(e()*7)],(e()-.5)*.4,.1),l+=c}return n.solid(r-.32,r+.32,a-.28,a+.28,l),l},i=[];for(let[r,a]of[[-2.6,3],[-2.2,3.4],[2.4,2.6],[2.9,3.1],[-3.6,.5],[3.8,.4],[-1,0],[1.4,-1.2],[-3.4,-2.6],[2.6,-3],[-1.5,2],[.5,1.4]])i.push(t(r,a,.8+e()*1.6));n.target({id:"books",x:-2.4,y:1.2,z:3.2,r:.7,script:"b3.books"}),n.target({id:"books2",x:-5.8,y:1.6,z:-2,r:1.2,script:"b3.books"}),n.block(0,.4,-3.4,2,.8,.8,4861468),n.box(0,.82,-3.4,2.1,.04,.9,6965808),n.shape("cyl",.7,.86,-3.5,.12,.03,.12,2763306),n.box(.7,1.08,-3.5,.03,.44,.03,2763306),n.shape("cone",.7,1.33,-3.5,.22,.2,.22,3836522),n.glow(.7,1.22,-3.5,.1,.04,.1,16769184,0,"cyl"),n.light(.7,1.15,-3.4,16767136,2,6),Ci(n,"shiori",-.2,-4.2,Ue,{});let s=(r,a,o,l,c,u)=>{u();let d=new et(new Ct(.04,.04,.005),new mn({color:12611839,toneMapped:!1}));d.position.set(a,o+.04,l),d.lookAt(0,o,3),n.group.add(d),n.target({id:r,x:a,y:o,z:l,r:.25,kind:"pick",script:"b3.find",arg:c,mesh:d,show:p=>p.flags["b3.asked"]&&!p.flags["bar"+c],hideMesh:!0})};s("coaster",5.72,2.29,-2.6,0,()=>n.shape("cyl",5.72,2.28,-2.6,.07,.01,.07,6961802)),s("opener",-2.2,i[1]+.02,3.4,1,()=>n.box(-2.2,i[1]+.01,3.4,.16,.02,.05,10132128)),n.block(-4.6,.38,-4.5,.6,.76,.6,5913124),n.box(-4.6,.78,-4.5,.66,.04,.66,8018490),n.shape("cyl",-4.45,.85,-4.6,.05,.1,.05,15263984),s("stirrer",-4.7,.91,-4.4,2,()=>n.box(-4.7,.91,-4.4,.22,.015,.02,13158608,.4)),n.target({id:"decoy1",x:5.6,y:1.3,z:.2,r:.35,script:"b3.decoy"}),n.target({id:"decoy2",x:1.2,y:.95,z:-3.3,r:.3,script:"b3.decoy"}),n.box(1.2,.9,-3.3,.1,.12,.1,15263968),n.glow(1.2,.92,-3.24,.03,.03,.005,4243552),n.block(4.4,.6,4.6,.6,1.2,.5,13122106),n.shape("sphere",4.4,1.5,4.6,.3,.3,.3,15266047);for(let r=0;r<8;r++)n.shape("sphere",4.3+r%3*.1,1.38+Math.floor(r/3)*.1,4.55,.05,.05,.05,[16728128,4235519,16764992,6344800][r%4]);n.target({id:"gacha",x:4.4,y:1.2,z:4.4,r:.5,script:"b3.gacha"}),n.lost(4.9,.05,4.1,6332671),gr(n,-2.5,2.8,1,16763008,6961802,!0,1.8,8),gr(n,2.5,2.8,1,16763008,3828362,!0,1.8,8),gr(n,0,3,4,16763008,9067050,!0,1.6,8),n.light(-4,2.8,-4,16756848,1.2,7),n.light(4,2.8,-3,16756848,1.4,7),n.phone(5.98,3.4,-1,0),Ji(n,5.98,-4.6,-1,0,{col:4864554,label:"\u2193 B4"}),ys(n,3.6,-4.4,-Ue/2,5.6,-4.6),n.sound="st1"}function e_(n){n.fog={col:1053720,near:4,far:16},n.bg=526860,n.amb=[9083560,1710618,.75],n.spawn={x:-3.4,z:2.6,yaw:-Ue/4};let e=En(44);n.room(-4.5,4.5,-3.5,3.5,2.8,{floor:Ge("tile",{a:3815998,b:6974062,n:8}),wall:Ge("plaster",{col:13157560,dirt:.2}),ceil:Ge("ceiling",{col:3815994}),walls:{n:Ge("pegboard")}}),Zi(n,-3.4,3.48,0,-1),n.block(-3.8,.5,-1,.9,1,.7,14211280),n.box(-3.8,1.05,-1,.95,.1,.75,12632248),n.glow(-3.8,1.11,-1,.6,.01,.45,13697e3),n.copyLight=n.light(-3.6,1.4,-1,9502672,1.6,4),n.target({id:"copier",x:-3.8,y:1.1,z:-1,r:.5,script:"b4.copier"}),n.block(.6,.4,.2,3,.8,1.1,6967352),n.box(.6,.82,.2,3.1,.04,1.2,9072720);for(let t=0;t<14;t++)n.box(-.6+e()*2.4,.85+e()*.03,-.2+e()*.8,.21,.01+e()*.04,.297,16052456,e()*3);n.box(1.4,.88,.4,.2,.06,.05,2763306);for(let t=0;t<22;t++){let i=-4+t%11*.78,s=1.2+Math.floor(t/11)*.7,r=hn([{t:["\u591C\u9CF4\u753A","\u4E09\u6642\u306E","\u306D\u3053","\u88CF\u9053","ZINE","\u5730\u4E0B","\u3053\u3074\u30FC","\u307B\u3064\u308C","\u706F\u53F0","\u6708\u520A","\u3046\u305D"][t%11],s:.9},{t:"vol."+(1+t),s:.5}],{w:128,h:180,bg:["#f0e8d0","#f4c0d0","#c0e0f0","#f0e080","#e0e0e0"][t%5],col:"#2a1a1a",font:Tt.title,size:38});n.plane(r,.42,.58,i+(e()-.5)*.1,s,-3.46,(e()-.5)*.1)}n.target({id:"zines",x:0,y:1.6,z:-3.4,r:1,script:"b4.zines"}),n.glow(.4,2.74,.2,2.2,.05,.08,15269880),n.tube=n.light(.4,2.5,.2,14217471,2.6,9),n.light(-2.5,2.2,2,16769216,.8,6),Ci(n,"pen",1.2,-.75,0,{sit:!1}),n.box(2.6,.45,-1.2,.4,.04,.4,3815994),n.box(2.6,.22,-1.2,.04,.45,.04,2763306),n.lost(-1.2,.02,2.6,13122106),n.phone(4.48,1.8,-1,0),Ji(n,3.6,-3.48,0,1,{col:3816e3,label:"\u2193 B5"}),ys(n,3.6,-2.6,0,3.6,-3.3),n.update=t=>{n.tube.intensity=Math.sin(t*31)>.985?.6:2.6,n.copyLight.intensity=1.2+Math.sin(t*2)*.4},n.sound="st1"}function t_(n){n.fog={col:789522,near:4,far:18},n.bg=394760,n.amb=[5925514,1314842,.55],n.spawn={x:-4.8,z:3.4,yaw:-Ue/4};let e=En(55);n.room(-6,6,-4.5,4.5,3,{floor:Ge("concrete",{col:5921372}),wall:Ge("concrete",{col:6974056,seed:3}),ceil:Ge("ceiling",{col:1710622}),walls:{n:Ge("flyerwall",{col:4868682,n:40})}}),Zi(n,-4.8,4.48,0,-1);for(let[t,i]of[[-2.5,1],[.5,1],[3.4,1],[-2.5,-1.4],[.5,-1.4]]){n.block(t,.38,i,2.2,.76,.8,3816e3);for(let s=0;s<3;s++){n.box(t-.72+s*.72,.92,i,.62,.3,.38,6965802);for(let r=0;r<9;r++)n.box(t-.98+s*.72+r*.06,1.02,i,.012,.31,.31,[1710618,13122106,15259824,3828408,15777840,9058984][Math.floor(e()*6)],[-.25,0,0],.1)}}n.target({id:"bins",x:.5,y:1,z:1,r:.8,script:"b5.bins"}),n.target({id:"bins2",x:-2.5,y:1,z:-1.4,r:.8,script:"b5.bins"}),mr(n,5.98,0,7,2.6,-Ue/2,e,"records",.4),n.block(-5.2,1,-2,1.4,2,.1,2763312),n.box(-5.2,1.1,-2.2,.5,.06,.3,3816e3),n.box(-5.2,1.3,-2.2,.2,.2,.1,1710618),n.target({id:"booth",x:-5.2,y:1.2,z:-2.1,r:.45,script:"b5.booth"}),n.block(2.8,.5,-3.2,2.4,1,.6,2500140),n.box(2.8,1.03,-3.2,2.5,.05,.7,4868692),n.box(2,1.12,-3.25,.5,.12,.4,1710618),n.shape("cyl",2,1.2,-3.25,.16,.01,.16,657930),Ci(n,"tamaki",3.1,-3.85,0,{}),n.plane(hn([{t:"\u4E2D\u53E4\u30EC\u30B3\u30FC\u30C9"},{t:"USED RECORDS",s:.5}],{w:512,h:200,col:"#ff8fa8",glow:"#ff3060",font:Tt.title,size:70}),2,.78,2.8,2.4,-4.47,0,{basic:!0,glow:!0,alpha:!0}),n.plane(hn([{t:"\u65B0\u8B5C\u5165\u8377"},{t:"NEW ARRIVALS",s:.5}],{w:256,h:256,bg:"#d8c890",col:"#3a1a1a",font:Tt.title,size:64}),.7,.7,-5.98,1.8,1.4,Ue/2,{tint:13154464}),n.target({id:"poster",x:-5.95,y:1.8,z:1.4,r:.4,script:"b5.poster"}),n.light(2.8,2.4,-3.6,16736384,1.8,6),n.light(-2,2.7,0,6340816,1.6,9),n.light(2,2.7,1.5,16769216,1,7),n.glow(-2,2.95,0,2.6,.04,.06,12644607),n.glow(2,2.95,1.5,2.6,.04,.06,16773344),n.lost(-5.5,.03,.9,1710618),n.phone(-5.98,3.2,1,0),Ji(n,5,-4.48,0,1,{col:2763312,label:"\u2193 B6"}),ys(n,4.8,-2.4,Ue,5,-4.2),n.sound="st2"}function n_(n){n.fog={col:920080,near:4,far:20},n.bg=394248,n.amb=[8022666,1708052,.6],n.spawn={x:0,z:8.3,yaw:0},n.room(-2.5,2.5,-9,9,4,{floor:Ge("concrete",{col:4868684,seed:9}),wall:Ge("flyerwall",{col:5921368,n:90,seed:4}),ceil:Ge("ceiling",{col:1446938}),wallScale:3.4}),Zi(n,0,8.98,0,-1);for(let i=0;i<6;i++)n.box(0,.08+i*0,-7.4+i*0-i*.28,4.6,.04,.28,i%2?3815998:4605514,0,0);n.box(-2.3,.9,-1,.05,.05,12,9079440,0,0),n.box(2.3,.9,-1,.05,.05,12,9079440,0,0);let e=[];for(let i=0;i<16;i++){let s=i%2?1:-1,r=Math.floor(i/2);e.push({x:s*2.47,z:6.5-r*1.85,y:1.25+i*7%5*.2,side:s})}let t=[6,9,2,12,15,1,4,11,8,13,3,10,7,5,14,0];n.flyerMeshes=[],kl.forEach((i,s)=>{let r=s===0?{x:-2.47,z:-7.6,y:1.5,side:-1}:e[t[s]],a=tn(200,280,(l,c,u)=>uh(l,c,u,i),!1),o=n.plane(a,.5,.7,r.x-r.side*.01,r.y,r.z,r.side<0?Ue/2:-Ue/2,{alpha:!0,rough:.8});o.rotation.z=(s*37%9-4)*.02,n.flyerMeshes.push(o),n.target({id:"flyer"+s,x:r.x-r.side*.05,y:r.y,z:r.z,r:.3,script:"b6.flyer",arg:s,mesh:o})}),n.glowFlyer=n.light(-2,1.5,-7.6,16752848,0,2.5),Ci(n,"hana",1.4,-1.2,Ue/2+.6,{sit:!0,y:0}),n.block(1.6,.22,-1.2,1.4,.44,.6,3815998),n.people.hana.obj.position.y=.44,n.people.hana.headY+=.44,n.lost(-1.9,.02,3.2,15261896),n.light(0,3.6,5,16769216,1.6,8),n.light(0,3.6,-1,16761056,1.4,8),n.light(0,3.4,-7,16765088,1.6,7);for(let i of[5,-1,-7])n.box(0,3.95,i,.3,.05,.3,2763306),n.glow(0,3.9,i,.12,.06,.12,16773328,0,"sphere");n.phone(2.48,7.6,-1,0),Ji(n,0,-8.98,0,1,{col:2759210,label:"\u2193 B7"}),ys(n,.4,-6.8,0,.4,-8.6),n.update=(i,s,r)=>{n.glowFlyer.intensity=r.flags["b6.glow"]&&!r.flags["b6.done"]?2+Math.sin(i*4):0},n.sound="st2"}function i_(n){n.fog={col:657428,near:3,far:18,dense:!0},n.bg=262920,n.amb=[4868746,1051156,.5],n.spawn={x:-4.6,z:4,yaw:-Ue/4};let e=En(77);n.room(-6,6,-5,5,4,{floor:Ge("concrete",{col:2763310,seed:12}),wall:Ge("flyerwall",{col:1973794,n:30,seed:8}),ceil:Ge("ceiling",{col:921104}),walls:{n:Ge("stripes",{a:1315864,b:1052692})}}),Zi(n,-4.6,4.98,0,-1),n.box(0,.3,-3.6,9,.6,2.8,1710620),n.box(0,.61,-2.22,9,.02,.06,14211288),n.solid(-4.5,4.5,-5,-2.2),n.box(-3.2,1.2,-4.3,1.2,1.2,.6,1710618),n.box(-3.2,1.2,-3.99,1.1,1,.02,3815994),n.box(3.2,1.2,-4.3,1.2,1.2,.6,1710618),n.box(3.2,1.2,-3.99,1.1,1,.02,3815994),n.target({id:"amp",x:-3.2,y:1.2,z:-4,r:.7,script:"b7.amp",reach:3.4}),n.shape("cyl",0,.9,-4.2,.32,.36,.32,12070970,[Ue/2,0,0]),n.shape("cyl",-.6,1,-3.8,.2,.18,.2,12070970),n.shape("cyl",.6,1,-3.8,.22,.2,.22,12070970),n.shape("cyl",-.8,1.4,-4.3,.26,.01,.26,14200896),n.shape("cyl",.9,1.5,-4.4,.3,.01,.3,14200896),n.box(0,.85,-3.4,.36,.5,.36,2763306);for(let t of[-1.6,1.6,0])n.box(t,1.4,t===0?-2.7:-3,.03,1.6,.03,1710618),n.shape("sphere",t,2.2,t===0?-2.7:-3,.05,.07,.05,3815994);n.plane(hn(["SETLIST","1. ","2. \u706F\u53F0","3. \u5348\u524D\u4E09\u6642","4. \u30CF\u30A6\u30EA\u30F3\u30B0","EN. \u30A2\u30F3\u30B3\u30FC\u30EB"],{w:256,h:320,bg:"#f4f0e8",col:"#1a1a1a",font:Tt.hand,size:36,lh:48}),.32,.4,0,.62,-2.45,0,{rotX:-Ue/2}),n.target({id:"stage",x:0,y:.7,z:-2.45,r:.4,script:"b7.stage"});for(let[t,i]of[[-2.5,16724112],[0,4219135],[2.5,16724112]]){n.box(t,3.85,-3.4,.24,.3,.24,1710618);let s=new et(new Gi(1,3.4,16,1,!0),new mn({color:i,transparent:!0,opacity:.06,depthWrite:!1,toneMapped:!1,side:xn,blending:wi}));s.position.set(t,2,-3.4),n.group.add(s);let r=new $r(i,18,9,.45,.5,1.4);r.position.set(t,3.8,-3.4),r.target.position.set(t,0,-3.4),n.group.add(r,r.target),n.lights.push(r)}n.light(0,3.2,1.5,8421631,.8,10),n.block(-5.4,.55,.4,.8,1.1,3,2763310),n.box(-5.35,1.12,.4,.9,.04,3.1,4868688),n.shape("cyl",-5.3,1.2,0,.05,.12,.05,15263984),n.target({id:"bar",x:-5.3,y:1.2,z:.4,r:.6,script:"b7.bar"}),n.glow(-5.98,2.2,.4,.02,.4,1.6,4251903),n.light(-5.2,2.2,.4,4251903,1,5),n.block(3.8,.55,3,2,1.1,1,1973794),n.box(3.8,1.13,3,1.8,.06,.9,2763312);for(let t=0;t<16;t++)n.glow(3+t%8*.2,1.17,2.8+Math.floor(t/8)*.25,.03,.01,.05,t%3?4259680:16752672);Ci(n,"jin",3.8,3.85,Ue,{}),n.light(3.8,2.2,3.3,16767136,.9,4),n.lost(-3.8,.02,-1.6,15781952),n.phone(-5.98,3.2,1,0),Ji(n,5.98,-1.4,-1,0,{col:3811882,label:"\u697D\u5C4B \u2193"}),ys(n,1,.8,0,3,-1.6),n.update=t=>{n.lights.forEach((i,s)=>{i.isSpotLight&&(i.target.position.x=i.position.x+Math.sin(t*.7+s)*1.2)})},n.sound="st2"}function s_(n){n.fog={col:1314314,near:4,far:14},n.bg=656902,n.amb=[9071194,1708044,.6],n.spawn={x:2.4,z:2,yaw:Ue/4};let e=En(88);n.room(-3.5,3.5,-3,3,2.7,{floor:Ge("carpet",{col:3811876}),wall:Ge("plaster",{col:9076848,dirt:.22}),ceil:Ge("ceiling",{col:2761760})}),Zi(n,3.48,2,-1,0),n.box(-1,.4,-2.7,3.2,.8,.5,5917242),n.solid(-2.6,.6,-3,-2.45,.8),n.box(-1,.82,-2.7,3.3,.04,.55,8022612),n.plane(Ge("plaster",{col:10134696,dirt:.04}),2.8,1.2,-1,1.55,-2.96,0,{rough:.05,metal:.9});for(let t=0;t<14;t++){let i=e()>.45,s=-2.4+t%7*.47,r=t<7?2.2:.92;i?n.glow(s,r,-2.92,.08,.08,.06,16773320,0,"sphere"):n.shape("sphere",s,r,-2.92,.08,.08,.06,6974048)}n.light(-1,1.7,-2.2,16769200,2,6),n.target({id:"mirror",x:-1,y:1.6,z:-2.9,r:.9,script:"b8.mirror"}),n.plane(tn(128,128,(t,i,s)=>{t.fillStyle="#f4f0e4",t.beginPath(),t.arc(64,64,60,0,7),t.fill(),t.strokeStyle="#2a2a2a",t.lineWidth=5,t.stroke(),t.lineCap="round",t.lineWidth=6,t.beginPath(),t.moveTo(64,64),t.lineTo(64+Math.sin(-.03)*34,64-Math.cos(-.03)*34),t.stroke(),t.lineWidth=3,t.beginPath(),t.moveTo(64,64),t.lineTo(64+Math.sin(-.21)*50,64-Math.cos(-.21)*50),t.stroke();for(let r=0;r<12;r++)t.fillRect(64+Math.sin(r/6*Math.PI)*52-2,64-Math.cos(r/6*Math.PI)*52-2,4,4)},!1),.42,.42,3.47,2,-1.2,-Ue/2),n.target({id:"clock",x:3.45,y:2,z:-1.2,r:.3,script:"b8.clock"}),n.block(-3,.25,.6,.8,.5,2.2,6957610),n.box(-3.32,.65,.6,.2,.6,2.2,6957610),n.box(-2.9,.62,1.1,.35,.12,1.1,1710618,.1),n.target({id:"couch",x:-2.9,y:.7,z:.8,r:.6,script:"b8.couch"}),n.block(-2.6,.22,-1.6,.6,.44,.42,2783920),n.box(-2.6,.46,-1.6,.62,.06,.44,15790320);for(let t=0;t<4;t++)n.plane(hn(["SETLIST","\u706F\u53F0","\u5348\u524D\u4E09\u6642","\u30CF\u30A6\u30EA\u30F3\u30B0"],{w:128,h:180,bg:"#f4f0e4",col:"#1a1a1a",font:Tt.hand,size:20,lh:34}),.25,.35,-3.47,1.4+t%2*.4,-.4-t*.4,Ue/2);n.box(.4,.45,-1.9,.45,.06,.45,2763306);for(let[t,i]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])n.box(.4+t,.22,-1.9+i,.04,.45,.04,1710618);Ci(n,"sae",.4,-1.9,Ue+.5,{sit:!0}),n.people.sae.obj.position.y=.06,n.lost(1.8,.02,-2.5,15790320),n.phone(3.48,.2,-1,0),Ji(n,1.8,2.98,0,-1,{col:2759194,label:"\u2193",script:"b8.end"}),n.sound="st2"}function r_(n,e,t,i){n.fog={col:525832,near:2,far:10},n.bg=262916,n.amb=[5918816,1051146,.5];let s=h=>h===0?{w:Ge("brick",{col:4861992}),f:Ge("wood",{col:3810328})}:h===1?{w:Ge("plaster",{col:13155492}),f:Ge("wood",{col:6965808})}:{w:Ge("flyerwall",{col:4868682,n:50,seed:2}),f:Ge("concrete",{col:4868684})},r=s(e),a=s(t),o=14,l=.2,c=.32,u=o*c,d=o*l;for(let[h,f,x]of[[r,2.5,-u/2],[a,-u/2,-u-2]]){let m=(f+x)/2,g=Math.abs(x-f);for(let y of[-1,1]){let w=h.w.clone();w.needsUpdate=!0,w.repeat.set(g/2.5,7/2.5),n.plane(w,g,7,y*.8,d/2+1,m,y<0?Ue/2:-Ue/2)}}for(let h=0;h<o;h++){let f=d-(h+1)*l,x=-h*c-c/2;n.box(0,f+l/2-.1,x,1.6,.2+0,c,h<o/2?5917242:4868684,0,.05),n.box(0,f+l-.005,x-c/2+.02,1.6,.012,.04,11049594,0,0)}n.box(0,d-.1,1.2,1.6,.2,2.6,4864554),n.box(0,-.1,-u-1,1.6,.2,2,3815996);for(let h of[-1,1])n.g.beam(new B(h*.72,d+.9,0),new B(h*.72,.9,-u),.04,9079440);n.door(0,-u-1.98,0,1,{col:t===2?2763312:6969928,label:i}),n.glow(0,d+2.4,.5,.1,.1,.1,16769200,0,"sphere"),n.light(0,d+2.2,.4,16765088,1.8,7),n.glow(0,2.6,-u-1.2,.1,.1,.1,t===2?12636415:16769200,0,"sphere"),n.light(0,2.4,-u-1.2,t===2?10533119:16765088,1.6,6);let p=En(e*10+t);for(let h=0;h<4;h++)n.plane(hn([{t:["\u8FF7\u5B50","\u671D\u307E\u3067","\u6C42\u3080","\u30E9\u30A4\u30D6"][h]},{t:"\u591C\u9CF4\u753A",s:.5}],{w:128,h:180,bg:["#f0e8d0","#f4c0d0","#c0e0f0","#f0e080"][h],col:"#2a1a1a",font:Tt.title,size:40}),.3,.42,h%2?.79:-.79,d-h*.7+.8,-h*1.1-.4,h%2?-Ue/2:Ue/2);n.path={y0:d,len:u,rise:l,run:c,steps:o},n.sound="stairs"}var a_={street:Zx,bar:Jx,b1:Kx,b2:jx,b3:Qx,b4:e_,b5:t_,b6:n_,b7:i_,b8:s_};function kd(n,e,t){let i=new Bl(n,e);return n==="stairs"?r_(i,t.from,t.to,t.label):a_[n](i),i.finish()}var Y=(n,e,t,i)=>({t:"say",who:n,ja:e,en:t,face:i}),_e=(n,e)=>({t:"say",who:"",ja:n,en:e}),Dt=(...n)=>({t:"choose",opts:n}),zd=(n,e)=>({t:"mini",kind:n,data:e}),va=n=>({t:"wait",s:n}),gh={"":{ja:"",en:"",voice:0},master:{ja:"\u30DE\u30B9\u30BF\u30FC",en:"The Master",voice:250,col:"#c9a0ff"},phone:{ja:"\u30DE\u30B9\u30BF\u30FC\uFF08\u5185\u7DDA\uFF09",en:"The Master (intercom)",voice:250,col:"#c9a0ff"},mitsu:{ja:"\u30DF\u30C4",en:"Mitsu",voice:430,col:"#ffb27a"},gou:{ja:"\u30B4\u30A6",en:"Gou",voice:170,col:"#ffd36a"},shiori:{ja:"\u30B7\u30AA\u30EA",en:"Shiori",voice:350,col:"#9fe0c0"},pen:{ja:"\u30DA\u30F3",en:"Pen",voice:500,col:"#9ad0ff"},tamaki:{ja:"\u30BF\u30DE\u30AD",en:"Tamaki",voice:220,col:"#ff8fa8"},hana:{ja:"\u30CF\u30CA",en:"Hana",voice:520,col:"#ffa0e0"},jin:{ja:"\u30B8\u30F3",en:"Jin",voice:190,col:"#b0c0ff"},sae:{ja:"\u30B5\u30A8",en:"Sae",voice:450,col:"#ffe0a0"}},vs={matches:{ja:"\u30DE\u30C3\u30C1\u7BB1",en:"Matchbook",icon:"matches",note:()=>["\u7D2B\u306E\u5B57\u3067\u300CBAR \u30AA\u30FB\u30AB\u30EB\u30C8\u3000\u671D\u307E\u3067\u300D\u3002\u8DEF\u5730\u306B\u843D\u3061\u3066\u3044\u305F\u3002",`Purple letters: "BAR O'CULT \u2014 till dawn". Found in the alley.`]},slip:{ja:"\u6CE8\u6587\u7968",en:"Order slip",icon:"slip",note:n=>{let e=["\u6BCE\u6669\u3001\u5730\u4E0B\u4E8C\u5341\u56DB\u968E\u304B\u3089\u4E0A\u304C\u3063\u3066\u304F\u308B\u7D19\u3002\u300C\u3044\u3064\u3082\u306E\u300D\u3068\u3060\u3051\u66F8\u3044\u3066\u3042\u308B\u3002"],t=['It comes up from B24 every night. It only says "the usual".'];return n.items.has("glass")&&(e.push("\u2026\u2026\u5B57\u304C\u5897\u3048\u3066\u3044\u308B\u3002\u300C\u30B0\u30E9\u30B9\u306F\u3001\u3042\u308B\uFF1F\u300D"),t.push('\u2026There is more writing now: "Do you have the glass?"')),n.items.has("ice")&&(e.push("\u300C\u6C37\u3082\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u6025\u304C\u306A\u304F\u3066\u3044\u3044\u300D"),t.push('"The ice too, thank you. No need to hurry."')),[e.join(`
`),t.join(`
`)]}},key:{ja:"\u9244\u6249\u306E\u9375",en:"Iron door key",icon:"key",note:()=>["\u30D0\u30FC\u306E\u5965\u3001\u5730\u4E0B\u3078\u7D9A\u304F\u9244\u306E\u6249\u306E\u9375\u3002\u5C11\u3057\u6E29\u304B\u3044\u3002","The key to the iron door behind the bar. It is a little warm."]},tags:{ja:"\u5024\u672D\u306E\u30BF\u30B0",en:"Price tags",icon:"tag",note:n=>[`\u53E4\u7740\u5C4B\u306E\u30BF\u30B0\u3002${n.flags.tagN||0}\u679A\u3002`,`Price tags from the clothes shop: ${n.flags.tagN||0}.`]},barset:{ja:"\u30D0\u30FC\u306E\u5C0F\u7269",en:"Bar odds and ends",icon:"coaster",note:n=>[`\u7D2B\u306E\u30B7\u30FC\u30EB\u304C\u3064\u3044\u305F\u3001\u30D0\u30FC\u306E\u5C0F\u7269\u3002${n.flags.barN||0}\u3064\u3002\u5E3D\u5B50\u306E\u5BA2\u304C\u7F6E\u3044\u3066\u3044\u3063\u305F\u3089\u3057\u3044\u3002`,`Little things from the bar with purple stickers: ${n.flags.barN||0}. The hatted guest left them.`]},glass:{ja:"\u30B0\u30E9\u30B9",en:"Glass",icon:"glass",note:()=>["ZINE\u5C4B\u3067\u30DA\u30F3\u7ACB\u3066\u306B\u306A\u3063\u3066\u3044\u305F\u30B0\u30E9\u30B9\u3002\u5E95\u306B\u5C0F\u3055\u304F\u300C\u30AA\u300D\u306E\u5B57\u3002",'A glass Pen used as a pencil cup. A tiny "O" on the bottom.']},flyer:{ja:"\u7834\u308C\u305F\u30C1\u30E9\u30B7",en:"Torn flyer",icon:"flyer",note:()=>["\u30D4\u30F3\u30AF\u306E\u30C1\u30E9\u30B7\u306E\u5DE6\u534A\u5206\u3002\u300C\u5348\u524D\u4E09\u6642\u306E\u300D\u3067\u7834\u308C\u3066\u3044\u308B\u3002",'The left half of a pink flyer, torn after "3 a.m.".']},ice:{ja:"\u6EB6\u3051\u306A\u3044\u6C37",en:"Ice that won't melt",icon:"ice",note:()=>["\u697D\u5C4B\u306E\u30AF\u30FC\u30E9\u30FC\u30DC\u30C3\u30AF\u30B9\u306E\u6C37\u3002\u624B\u306E\u3072\u3089\u3067\u3082\u3001\u6EB6\u3051\u306A\u3044\u3002","Ice from the green room cooler. It does not melt, even in your hand."]}},Fl={b1:{ja:"\u7247\u65B9\u3060\u3051\u306E\u624B\u888B",en:"A single glove",line:["\u7247\u65B9\u3060\u3051\u306E\u624B\u888B\u3002\u8AB0\u304B\u306E\u843D\u3068\u3057\u7269\u3060\u3002","One glove. Someone lost it."]},b2:{ja:"\u53E4\u3044\u30EC\u30B7\u30FC\u30C8",en:"An old receipt",line:["\u53E4\u3044\u30EC\u30B7\u30FC\u30C8\u3002\u300C\u30AB\u30EC\u30FC\u3000\u4E8C\u676F\u300D\u3002\u65E5\u4ED8\u304C\u306B\u3058\u3093\u3067\u8AAD\u3081\u306A\u3044\u3002",'An old receipt: "Curry \xD72". The date has run.']},b3:{ja:"\u7A7A\u306E\u30AB\u30D7\u30BB\u30EB",en:"An empty capsule",line:["\u7A7A\u3063\u307D\u306E\u30AB\u30D7\u30BB\u30EB\u3002\u4E2D\u8EAB\u306F\u3069\u3053\u3078\u884C\u3063\u305F\u3093\u3060\u308D\u3046\u3002","An empty toy capsule. Where did the toy go?"]},b4:{ja:"\u3057\u304A\u308A",en:"A bookmark",line:["\u3057\u304A\u308A\u3002\u300C\u3053\u3053\u307E\u3067\u8AAD\u3093\u3060\u300D\u3068\u66F8\u3044\u3066\u3042\u308B\u3002",'A bookmark. It says "read up to here".']},b5:{ja:"\u30AB\u30BB\u30C3\u30C8\u30C6\u30FC\u30D7",en:"A cassette",line:["\u30AB\u30BB\u30C3\u30C8\u30C6\u30FC\u30D7\u3002\u30E9\u30D9\u30EB\u306B\u300C\u30C7\u30E2\u3000\u305C\u3063\u305F\u3044\u58F2\u308C\u308B\u300D\u3002",'A cassette. The label says "DEMO \u2014 this one will sell".']},b6:{ja:"\u30E9\u30A4\u30D6\u306E\u534A\u5238",en:"A ticket stub",line:["\u30E9\u30A4\u30D6\u306E\u534A\u5238\u3002\u65E5\u4ED8\u306E\u3068\u3053\u308D\u3060\u3051\u3001\u3061\u304E\u308C\u3066\u3044\u308B\u3002","A ticket stub. Only the date is torn off."]},b7:{ja:"\u30AE\u30BF\u30FC\u306E\u30D4\u30C3\u30AF",en:"A guitar pick",line:["\u30AE\u30BF\u30FC\u306E\u30D4\u30C3\u30AF\u3002\u300CO\u300D\u306E\u5B57\u304C\u5F6B\u3063\u3066\u3042\u308B\u3002",'A guitar pick with an "O" carved into it.']},b8:{ja:"\u30EA\u30B9\u30C8\u30D0\u30F3\u30C9",en:"A wristband",line:["\u5E03\u306E\u30EA\u30B9\u30C8\u30D0\u30F3\u30C9\u3002\u300CSTAFF\u300D\u306E\u6587\u5B57\u3002",'A cloth wristband: "STAFF".']}},_n={street:{n:["\u5730\u4E0A","STREET"],sub:["\u591C\u9CF4\u753A","Yonaki Town"]},bar:{n:["1F","1F"],sub:["BAR \u30AA\u30FB\u30AB\u30EB\u30C8","BAR O'CULT"]},b1:{n:["B1","B1"],sub:["\u53E4\u7740\u306E\u68EE","Forest of old clothes"],st:1},b2:{n:["B2","B2"],sub:["\u30B9\u30D1\u30A4\u30B9\u306E\u6A2A\u4E01","Spice alley"],st:1},b3:{n:["B3","B3"],sub:["\u672C\u3068\u96D1\u8CA8\u306E\u5C71","Mountain of books"],st:1},b4:{n:["B4","B4"],sub:["\u4E09\u6642\u306EZINE\u5C4B","The 3 a.m. zine shop"],st:1},b5:{n:["B5","B5"],sub:["\u4E2D\u53E4\u30EC\u30B3\u30FC\u30C9","Used records"],st:2},b6:{n:["B6","B6"],sub:["\u30C1\u30E9\u30B7\u306E\u968E\u6BB5","Stairs of flyers"],st:2},b7:{n:["B7","B7"],sub:["\u30E9\u30A4\u30D6\u30CF\u30A6\u30B9","The live house"],st:2},b8:{n:["B8","B8"],sub:["\u697D\u5C4B","Green room"],st:2}},Hd={1:["\u7B2C1\u5C64\u3000\u53E4\u7740\u306E\u68EE","Stratum 1 \u2014 Forest of old clothes"],2:["\u7B2C2\u5C64\u3000\u5730\u4E0B\u306E\u30B9\u30C6\u30FC\u30B8","Stratum 2 \u2014 The underground stage"]},xh={match:{title:["\u30BF\u30B0\u3092\u670D\u306B\u5408\u308F\u305B\u308B","Match the tags to the clothes"],help:["\u30BF\u30B0\u3092\u9078\u3093\u3067\u304B\u3089\u3001\u670D\u3092\u9078\u3076\u30023\u679A\u305D\u308D\u3048\u305F\u3089\u300C\u6C7A\u5B9A\u300D\u3002","Pick a tag, then the garment it belongs to. When all three are set, press OK."],tags:[{id:"A",ja:`\u8D64\u30FB'98
\u307B\u3064\u308C\uFF1A\u5DE6\u8896`,en:`Red \xB7 '98
Frayed: left sleeve`},{id:"B",ja:`\u9752
\u30DC\u30BF\u30F3\u304C\u3072\u3068\u3064\u8DB3\u308A\u306A\u3044`,en:`Blue
One button missing`},{id:"C",ja:`\u9EC4
\u80CC\u4E2D\u306B\u661F\u306E\u30EF\u30C3\u30DA\u30F3`,en:`Yellow
Star patch on the back`}],items:[{id:1,type:"jacket",col:"#c8363a",fray:"L"},{id:2,type:"shirt",col:"#3a62b8",buttons:5},{id:3,type:"sweat",col:"#e8c030",star:"front"},{id:4,type:"jacket",col:"#c8363a",fray:"R"},{id:5,type:"sweat",col:"#e8c030",star:"back"},{id:6,type:"shirt",col:"#3a62b8",buttons:4}],answer:{A:4,B:6,C:5}},mix:{title:["\u3042\u306E\u591C\u306E\u30AB\u30EC\u30FC","The curry from that night"],help:["\u30B9\u30D1\u30A4\u30B9\u30923\u3064\u9078\u3093\u3067\u3001\u934B\u306B\u5165\u308C\u308B\u3002","Choose three spices for the pot."],jars:[{id:"tur",ja:"\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF",en:"Turmeric",col:"#e8b020",tags:["yellow"]},{id:"cin",ja:"\u30B7\u30CA\u30E2\u30F3",en:"Cinnamon",col:"#9a5a30",tags:["sweet"]},{id:"cum",ja:"\u30AF\u30DF\u30F3",en:"Cumin",col:"#7a6a3a",tags:[]},{id:"chi",ja:"\u30C1\u30EA",en:"Chili",col:"#c83020",tags:["hot"]},{id:"san",ja:"\u5C71\u6912",en:"Sansho pepper",col:"#5a7a3a",tags:["numb"]},{id:"cor",ja:"\u30B3\u30EA\u30A2\u30F3\u30C0\u30FC",en:"Coriander",col:"#a8a060",tags:[]}],clues:[{tag:"yellow",ja:"\u9EC4\u8272\u3044",en:"Yellow"},{tag:"sweet",ja:"\u7518\u3044\u9999\u308A",en:"A sweet smell"},{tag:"numb",ja:"\u6700\u5F8C\u306B\u3001\u5C11\u3057\u3060\u3051\u3057\u3073\u308C\u308B",en:"A little tingle at the end"}],bad:{tag:"hot",ja:"\u8F9B\u3059\u304E\u308B\uFF01",en:"Way too hot!"}},order:{title:["ZINE\u306E\u30DA\u30FC\u30B8\u3092\u4E26\u3079\u308B","Put the zine pages in order"],help:["\u6700\u521D\u306E\u30DA\u30FC\u30B8\u304B\u3089\u9806\u306B\u3001\u30BF\u30C3\u30D7\u3057\u3066\u4E26\u3079\u308B\u3002\u3082\u3046\u4E00\u5EA6\u30BF\u30C3\u30D7\u3067\u5916\u3059\u3002","Tap the pages from first to last. Tap a placed page to take it back."],cards:[{id:1,clock:"18:00",art:"sign",ja:"\u5915\u65B9\u3002\u770B\u677F\u306B\u3001\u306F\u3058\u3081\u3066\u706F\u308A\u304C\u3064\u3044\u305F\u3002",en:"Evening. The sign is lit for the first time."},{id:2,clock:"19:00",art:"counter",ja:"\u958B\u5E97\u3002\u30AB\u30A6\u30F3\u30BF\u30FC\u306B\u306F\u3001\u307E\u3060\u8AB0\u3082\u3044\u306A\u3044\u3002",en:"Open. Nobody at the counter yet."},{id:3,clock:"21:30",art:"rain",ja:"\u3057\u3070\u3089\u304F\u3057\u3066\u3001\u96E8\u304C\u3075\u308A\u3060\u3057\u305F\u3002",en:"A while later, it starts to rain."},{id:4,clock:"22:00",art:"door",ja:"\u6249\u304C\u958B\u3044\u305F\u3002\u5E3D\u5B50\u306E\u5BA2\u304C\u3001\u305A\u3076\u306C\u308C\u3067\u7ACB\u3063\u3066\u3044\u305F\u3002",en:"The door opens. A guest in a hat stands there, soaked."},{id:5,clock:"22:05",art:"seat",ja:"\u5BA2\u306F\u5EA7\u3063\u3066\u3001\u3053\u3046\u8A00\u3063\u305F\u3002\u300C\u3044\u3064\u3082\u306E\u300D\u3002",en:'The guest sits and says: "The usual."'},{id:6,clock:"22:10",art:"glass",ja:"\u30DE\u30B9\u30BF\u30FC\u306F\u5C11\u3057\u8003\u3048\u3066\u3001\u4E00\u676F\u3064\u304F\u3063\u305F\u3002",en:"The Master thinks a moment, and makes a drink."}],answer:[1,2,3,4,5,6]},listen:{title:["\u9F3B\u6B4C\u306E\u30EC\u30B3\u30FC\u30C9\u3092\u63A2\u3059","Find the record from the hum"],help:["\u97F3\u3092\u8074\u3044\u3066\u3001\u540C\u3058\u5F62\u306E\u7DDA\u304C\u63CF\u304B\u308C\u305F\u30B8\u30E3\u30B1\u30C3\u30C8\u3092\u9078\u3076\u3002\u9AD8\u3044\u97F3\u307B\u3069\u4E0A\u3002","Listen, then pick the sleeve whose line has the same shape. Higher notes are higher up."],rounds:[{mel:[60,64,67,72],opts:[[60,64,67,72],[72,67,64,60],[60,67,64,72],[64,60,72,67]],ans:0},{mel:[67,64,62,67,71],opts:[[67,69,71,72,74],[67,64,62,67,71],[67,64,67,62,60],[62,64,67,64,62]],ans:1},{mel:[64,72,69,67,60],opts:[[64,67,69,72,60],[64,60,67,69,72],[72,64,69,60,67],[64,72,69,67,60]],ans:3}]},rhythm:{title:["\u30C9\u30E9\u30E0\u3092\u53E9\u304F","Play the drum"],help:["\u5149\u306E\u8F2A\u304C\u7DDA\u306B\u91CD\u306A\u3063\u305F\u3089\u62BC\u3059\u3002PC\uFF1A\u30B9\u30DA\u30FC\u30B9 / \u30B9\u30DE\u30DB\uFF1A\u753B\u9762\u3092\u30BF\u30C3\u30D7","Hit when a ring reaches the line. PC: Space / Phone: tap the screen"],bpm:96,phrases:[[0,1,2,4,5,6],[0,1,2,2.5,4,5,6,6.5],[0,.5,1,2,4,4.5,5,6]],need:.7},memory:{title:["\u795E\u7D4C\u8870\u5F31","Pairs"],help:["\u540C\u3058\u66F2\u540D\u306E\u30AB\u30FC\u30C9\u30922\u679A\u305D\u308D\u3048\u308B\u3002\u30DF\u30B9\u306F10\u56DE\u307E\u3067\u3002","Find matching song titles. You can miss up to 10 times."],cards:[{id:"a",ja:"\u706F\u53F0",en:"Lighthouse",col:"#ffd36a"},{id:"b",ja:"\u5348\u524D\u4E09\u6642",en:"3 A.M.",col:"#9ad0ff"},{id:"c",ja:"\u30CF\u30A6\u30EA\u30F3\u30B0",en:"Howl",col:"#ff8fa8"},{id:"d",ja:"\u30A2\u30F3\u30B3\u30FC\u30EB",en:"Encore",col:"#9fe0c0"},{id:"e",ja:"\u7D42\u96FB",en:"Last Train",col:"#c9a0ff"},{id:"f",ja:"\u591C\u9CF4\u304D",en:"Night Cry",col:"#ffb27a"}],misses:10}};function*xr(n,e,t,i,s){for(;;){let r=yield zd(t,xh[t]);if(r===null)return yield Y(i,...s.cancel),!1;if(r)return!0;let a=n.fail(e);if(a>=3)return yield Y(i,...s[3]),n.sfx("solve"),!0;if(yield Y(i,...s[a]),(yield Dt(["\u3082\u3046\u4E00\u56DE\u3084\u308B","Try again"],["\u3042\u3068\u3067","Later"]))===1)return yield Y(i,...s.cancel),!1}}function*Ki(n,e,t){n.open(),n.sfx("unlock"),yield _e(e||"\u5965\u306E\u6249\u306E\u9375\u304C\u3001\u958B\u304F\u97F3\u304C\u3057\u305F\u3002",t||"Somewhere at the back, a door unlocks.")}var Nt=(n,e)=>e[n.rand(e.length)],zl={"street.arrive":function*(){yield _e("\u7D42\u96FB\u306F\u3001\u3068\u3063\u304F\u306B\u884C\u3063\u3066\u3057\u307E\u3063\u305F\u3002","The last train left a long time ago."),yield _e("\u99C5\u306E\u30B7\u30E3\u30C3\u30BF\u30FC\u306F\u4E0B\u308A\u3066\u3044\u308B\u3002\u8DEF\u5730\u306E\u5965\u3067\u3001\u8E0F\u5207\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002","The station shutter is down. Down the alley, a railway crossing is ringing.")},"street.cat":function*(n){if(!n.flag("cat1")){n.set("cat1"),yield _e("\u9ED2\u3044\u732B\u3002\u3053\u3061\u3089\u3092\u3058\u3063\u3068\u898B\u3066\u3001\u5927\u304D\u306A\u3042\u304F\u3073\u3092\u3057\u305F\u3002","A black cat. It looks at you, then yawns enormously.");return}yield _e(...Nt(n,[["\u732B\u306F\u3001\u7D2B\u306E\u770B\u677F\u306E\u307B\u3046\u3092\u898B\u3066\u3044\u308B\u3002","The cat is looking at the purple sign."],["\u306A\u3067\u3088\u3046\u3068\u3057\u305F\u3089\u3001\u3059\u308B\u308A\u3068\u9003\u3052\u3066\u3001\u307E\u305F\u540C\u3058\u5834\u6240\u306B\u5EA7\u3063\u305F\u3002","You reach to pet it. It slips away, then sits back down in the same spot."]]))},"street.crossing":function*(n){if(!n.flag("cross1")){n.set("cross1"),yield _e("\u8E0F\u5207\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002\u906E\u65AD\u6A5F\u306F\u4E0B\u308A\u305F\u307E\u307E\u3002","The crossing is ringing. The barrier is down."),yield va(.8),yield _e("\u2026\u2026\u96FB\u8ECA\u306F\u3001\u6765\u306A\u3044\u3002","\u2026No train comes.");return}yield _e("\u30AB\u30F3\u3001\u30AB\u30F3\u3001\u30AB\u30F3\u3002\u305A\u3063\u3068\u9CF4\u3063\u3066\u3044\u308B\u3002\u8AB0\u3082\u6C17\u306B\u3057\u3066\u3044\u306A\u3044\u307F\u305F\u3044\u3060\u3002","Ding, ding, ding. It never stops. Nobody here seems to mind.")},"street.vend":function*(){yield _e("\u81EA\u52D5\u8CA9\u58F2\u6A5F\u3002\u3069\u306E\u30DC\u30BF\u30F3\u306B\u3082\u3001\u8D64\u3044\u300C\u58F2\u5207\u300D\u306E\u30E9\u30F3\u30D7\u3002","A vending machine. Every button shows a red SOLD OUT light.")},"street.station":function*(){yield _e("\u300C\u672C\u65E5\u306E\u904B\u884C\u306F\u3001\u3059\u3079\u3066\u7D42\u4E86\u3057\u307E\u3057\u305F\u300D",'"All service has ended for today."')},"street.shop":function*(){yield _e("\u53E4\u7740\u5C4B\u306E\u30B7\u30E3\u30C3\u30BF\u30FC\u3002\u300C\u3057\u3070\u3089\u304F\u4F11\u307F\u307E\u3059\u300D\u306E\u8CBC\u308A\u7D19\u304C\u3001\u8272\u3042\u305B\u3066\u3044\u308B\u3002",'A clothes shop shutter. Its "closed for a while" notice has faded.')},"street.poster":function*(){yield _e("\u96FB\u67F1\u306E\u8CBC\u308A\u7D19\u3002\u300C\u3053\u306E\u307E\u3061\u306E\u591C\u306F\u9577\u3044\u300D\u2026\u2026\u8AB0\u304C\u8CBC\u3063\u305F\u3093\u3060\u308D\u3046\u3002",'A notice on the pole: "Nights are long in this town." Who put it up?')},"street.matches":function*(n){n.give("matches"),n.sfx("pickup"),yield _e("\u30DE\u30C3\u30C1\u7BB1\u3092\u62FE\u3063\u305F\u3002\u7D2B\u306E\u5B57\u3067\u300CBAR \u30AA\u30FB\u30AB\u30EB\u30C8\u3000\u671D\u307E\u3067\u300D\u3002",`You pick up a matchbook. Purple letters: "BAR O'CULT \u2014 till dawn".`)},"street.door":function*(n){yield _e("\u91CD\u3044\u6728\u306E\u6249\u3002\u4E2D\u304B\u3089\u3001\u4F4E\u3044\u97F3\u697D\u304C\u3082\u308C\u3066\u3044\u308B\u3002","A heavy wooden door. Low music leaks out."),n.go("bar")},"bar.arrive":function*(n){n.flag("bar.ok")||(yield _e("\u30AB\u30A6\u30F3\u30BF\u30FC\u306B\u3001\u30DE\u30B9\u30BF\u30FC\u304C\u3072\u3068\u308A\u3002","One person behind the counter: the Master."))},"bar.master":function*(n){if(n.flag("bar.ok")){yield Y("master",...Nt(n,[["\u9244\u306E\u6249\u306F\u3001\u5DE6\u306E\u58C1\u3002\u9375\u306F\u3082\u3046\u6E21\u3057\u305F\u3088\u3002","The iron door is on the left wall. You have the key."],["\u623B\u3063\u305F\u3089\u3001\u4E00\u676F\u304A\u3054\u308B\u3088\u3002\u2026\u2026\u300C\u3044\u3064\u3082\u306E\u300D\u3058\u3083\u306A\u3044\u3051\u3069\u306D\u3002",'When you come back, the drink is on me. \u2026Not "the usual", though.'],["\u56F0\u3063\u305F\u3089\u3001\u5185\u7DDA\u3067\u547C\u3093\u3067\u3002\u3069\u306E\u968E\u306B\u3082\u3042\u308B\u304B\u3089\u3002","If you get stuck, call me on the intercom. Every floor has one."]]),"smile");return}yield Y("master","\u3044\u3089\u3063\u3057\u3083\u3044\u3002\u2026\u2026\u7D42\u96FB\u3001\u884C\u3063\u3061\u3083\u3063\u305F\u306D\u3002","Welcome. \u2026Missed the last train, did you?","smile"),yield Y("master","\u671D\u307E\u3067\u958B\u3044\u3066\u308B\u3088\u3002\u5EA7\u3063\u3066\u3002","We're open till dawn. Have a seat.");let e=yield Dt(["\u6C34\u3092\u304F\u3060\u3055\u3044","Water, please"],["\u304A\u307E\u304B\u305B\u3067","Whatever you'd recommend"],["\u3053\u3053\u306F\u4F55\u306E\u5E97\uFF1F","What is this place?"]);e===0&&(n.set("bar.water"),yield Y("master","\u306F\u3044\u3001\u304A\u6C34\u3002\u3053\u3053\u306E\u6C34\u306F\u5730\u4E0B\u304B\u3089\u6C72\u3093\u3067\u308B\u3093\u3060\u3002\u51B7\u305F\u3044\u3088\u3002","Here. The water comes up from below. It's cold.","smile")),e===1&&(yield Y("master","\u304A\u307E\u304B\u305B\u3001\u304B\u3002\u2026\u2026\u3054\u3081\u3093\u306D\u3002\u4ECA\u591C\u306F\u3001\u305D\u308C\u304C\u4E00\u756A\u3080\u305A\u304B\u3057\u3044\u3002","My recommendation\u2026 Sorry. Tonight that's the hardest thing to make.","sad")),e===2&&(yield Y("master","\u305F\u3060\u306E\u30D0\u30FC\u3060\u3088\u3002\u305F\u3060\u3001\u5730\u4E0B\u304C\u5C11\u3057\u3060\u3051\u6DF1\u3044\u3002","Just a bar. The basement is a little deep, that's all.")),n.sfx("ding"),yield _e("\u30C1\u30F3\u3001\u3068\u5C0F\u3055\u306A\u97F3\u3002\u30AB\u30A6\u30F3\u30BF\u30FC\u306E\u5965\u306E\u3001\u5C0F\u3055\u306A\u6249\u304B\u3089\u3002","A small ding, from a little hatch behind the counter."),yield Y("master","\u2026\u2026\u307B\u3089\u3001\u6765\u305F\u3002","\u2026There it is."),yield _e("\u30DE\u30B9\u30BF\u30FC\u306F\u5C0F\u3055\u306A\u6607\u964D\u6A5F\u304B\u3089\u3001\u4E00\u679A\u306E\u7D19\u3092\u53D6\u308A\u51FA\u3057\u305F\u3002","The Master takes a slip of paper out of the dumbwaiter."),yield Y("master","\u6CE8\u6587\u7968\u3002\u6BCE\u6669\u3053\u306E\u6642\u9593\u306B\u3001\u5730\u4E0B\u304B\u3089\u4E0A\u304C\u3063\u3066\u304F\u308B\u3002","An order slip. It comes up from below every night, around now."),yield Y("master","\u66F8\u3044\u3066\u3042\u308B\u306E\u306F\u3001\u3044\u3064\u3082\u540C\u3058\u3002\u300C\u3044\u3064\u3082\u306E\u300D\u3002",'It always says the same thing: "the usual".'),(yield Dt(["\u8AB0\u304C\u66F8\u3044\u3066\u308B\u306E\uFF1F","Who writes it?"],["\u300C\u3044\u3064\u3082\u306E\u300D\u3063\u3066\uFF1F",'What is "the usual"?']))===0?yield Y("master","\u308F\u304B\u3089\u306A\u3044\u3002\u5730\u4E0B\u306E\u3001\u305A\u3063\u3068\u4E0B\u3002\u4E8C\u5341\u56DB\u968E\u304B\u3089\u4E0A\u304C\u3063\u3066\u304F\u308B\u3002","I don't know. It comes from far below. From B24."):yield Y("master","\u305D\u308C\u304C\u3001\u308F\u304B\u3089\u306A\u3044\u3093\u3060\u3002\u3053\u306E\u5E97\u3092\u7D99\u3044\u3060\u3068\u304D\u3001\u30EC\u30B7\u30D4\u306F\u6B8B\u3063\u3066\u3044\u306A\u304B\u3063\u305F\u3002","That's the thing. When I took over this place, no recipe was left.","sad"),yield Y("master","\u5730\u4E0B\u306F\u3001\u4E8C\u5341\u56DB\u968E\u307E\u3067\u3042\u308B\u3002\u4E0B\u306B\u884C\u304F\u307B\u3069\u3001\u53E4\u3044\u591C\u304C\u6B8B\u3063\u3066\u308B\u3002","There are twenty-four floors down there. The deeper you go, the older the nights."),yield Y("master","\u4F4F\u3093\u3067\u308B\u4EBA\u305F\u3061\u3082\u3044\u308B\u3088\u3002\u304A\u3070\u3051\u3058\u3083\u306A\u3044\u3002\u597D\u304D\u306A\u591C\u306B\u3001\u3061\u3087\u3063\u3068\u9577\u5C45\u3057\u3059\u304E\u305F\u4EBA\u305F\u3061\u3002","People live there. Not ghosts. Just people who stayed a little too long in their favourite night."),yield Y("master","\u79C1\u306F\u3053\u306E\u30AB\u30A6\u30F3\u30BF\u30FC\u304B\u3089\u51FA\u3089\u308C\u306A\u3044\u6C7A\u307E\u308A\u3067\u306D\u3002\u2026\u2026\u304A\u9858\u3044\u3057\u3066\u3082\u3001\u3044\u3044\u304B\u306A\u3002","I'm not allowed to leave this counter. \u2026May I ask you something?"),yield Y("master","\u4E0B\u306B\u964D\u308A\u3066\u3001\u300C\u3044\u3064\u3082\u306E\u300D\u304C\u4F55\u306A\u306E\u304B\u3001\u78BA\u304B\u3081\u3066\u304D\u3066\u307B\u3057\u3044\u3002",'Go down and find out what "the usual" is.'),(yield Dt(["\u884C\u3063\u3066\u307F\u308B","I'll go"],["\u6016\u304F\u306A\u3044\uFF1F","Is it scary?"]))===1?yield Y("master","\u5C11\u3057\u306D\u3002\u3067\u3082\u3001\u53D6\u3063\u3066\u98DF\u308F\u308C\u305F\u308A\u306F\u3057\u306A\u3044\u3002\u8FF7\u3063\u305F\u3089\u3001\u3086\u3063\u304F\u308A\u623B\u308C\u3070\u3044\u3044\u3002","A little. But nothing down there will hurt you. If you get lost, just take it slow.","smile"):yield Y("master","\u3042\u308A\u304C\u3068\u3046\u3002","Thank you.","smile"),yield Y("master","\u3053\u308C\u3001\u6301\u3063\u3066\u3044\u3063\u3066\u3002","Take these."),n.give("slip"),n.give("key"),n.sfx("pickup"),yield _e("\u6CE8\u6587\u7968\u3068\u3001\u9244\u6249\u306E\u9375\u3092\u53D7\u3051\u53D6\u3063\u305F\u3002","You receive the order slip and the iron door key."),yield Y("master","\u5404\u968E\u306E\u6249\u306F\u3001\u305D\u306E\u968E\u306E\u4EBA\u306B\u3057\u304B\u958B\u3051\u3089\u308C\u306A\u3044\u3002\u983C\u307F\u3054\u3068\u3092\u3001\u805E\u3044\u3066\u3042\u3052\u3066\u3002","Each floor's door can only be opened by someone who lives there. Help them out."),yield Y("master","\u305D\u308C\u3068\u3001\u3069\u306E\u968E\u306B\u3082\u5185\u7DDA\u96FB\u8A71\u304C\u3042\u308B\u3002\u56F0\u3063\u305F\u3089\u9CF4\u3089\u3057\u3066\u3002\u79C1\u304C\u51FA\u308B\u3002","And every floor has an intercom phone. Ring it if you get stuck. I will answer."),n.flag("bar.water")&&(yield Y("master","\u2026\u2026\u304A\u6C34\u3001\u98F2\u307F\u7D42\u308F\u3063\u3066\u304B\u3089\u3067\u3044\u3044\u3088\u3002","\u2026Finish your water first, if you like.","smile")),yield Y("master","\u3044\u3063\u3066\u3089\u3063\u3057\u3083\u3044\u3002\u671D\u307E\u3067\u306B\u306F\u3001\u623B\u3063\u3066\u304D\u3066\u306D\u3002","Off you go. Be back before morning.","smile"),n.set("bar.ok")},"bar.records":function*(){yield _e("\u30EC\u30B3\u30FC\u30C9\u68DA\u3002\u77E5\u3089\u306A\u3044\u30D0\u30F3\u30C9\u306E\u540D\u524D\u3070\u304B\u308A\u3060\u3002\u3069\u308C\u3082\u3001\u3088\u304F\u8074\u304D\u3053\u307E\u308C\u3066\u3044\u308B\u3002","A shelf of records. Bands you've never heard of. Every one has been played to death.")},"bar.bottles":function*(){yield _e("\u74F6\u304C\u4E26\u3093\u3067\u3044\u308B\u3002\u30E9\u30D9\u30EB\u306E\u5B57\u304C\u3001\u3069\u308C\u3082\u5C11\u3057\u305A\u3064\u306B\u3058\u3093\u3067\u3044\u308B\u3002","Rows of bottles. The writing on every label has run a little.")},"bar.lift":function*(){yield _e("\u5C0F\u3055\u306A\u6607\u964D\u6A5F\u3002\u30ED\u30FC\u30D7\u304C\u3001\u4E0B\u3078\u4E0B\u3078\u3068\u7D9A\u3044\u3066\u3044\u308B\u3002","A little dumbwaiter. Its rope runs down, and down.")},"bar.stools":function*(n){yield _e("\u4E38\u6905\u5B50\u304C\u516D\u3064\u3002\u3044\u3061\u3070\u3093\u5965\u306E\u4E00\u3064\u3060\u3051\u3001\u3044\u3064\u3082\u5C11\u3057\u5F15\u3044\u3066\u3042\u308B\u3002","Six stools. Only the last one is always pulled out a little."),n.flag("bar.ok")&&(yield Y("master","\u305D\u3053\u306F\u3001\u5E3D\u5B50\u306E\u304A\u5BA2\u3055\u3093\u306E\u5E2D\u3002\u4ECA\u591C\u306F\u3082\u3046\u3001\u4E0B\u306B\u884C\u3063\u305F\u3088\u3002","That one belongs to the guest with the hat. They already went down tonight."))},"bar.photo":function*(){yield _e("\u53E4\u3044\u5199\u771F\u3002\u958B\u5E97\u306E\u65E5\u3089\u3057\u3044\u3002\u9854\u306E\u3068\u3053\u308D\u3060\u3051\u3001\u5149\u3063\u3066\u3088\u304F\u898B\u3048\u306A\u3044\u3002","An old photo, from opening day. The faces are lost in the glare.")},"bar.irondoor":function*(n){if(!n.flag("bar.ok")){yield _e("\u9244\u306E\u6249\u3002\u9375\u304C\u304B\u304B\u3063\u3066\u3044\u308B\u3002","An iron door. Locked.");return}n.sfx("unlock"),yield _e("\u9375\u3092\u56DE\u3059\u3068\u3001\u51B7\u305F\u3044\u98A8\u304C\u4E0A\u304C\u3063\u3066\u304D\u305F\u3002","You turn the key. Cold air rises from below."),n.down()},"bar.exit":function*(n){n.flag("bar.ok")?yield Y("master","\u307E\u3060\u671D\u3058\u3083\u306A\u3044\u3088\u3002","It isn't morning yet.","smile"):yield _e("\u5916\u306F\u3001\u307E\u3060\u771F\u3063\u6697\u3060\u3002","It is still pitch dark outside.")},door:function*(n){if(n.solved()){n.down();return}yield _e(...Nt(n,[["\u4E0B\u3078\u306E\u6249\u3002\u9375\u304C\u304B\u304B\u3063\u3066\u3044\u308B\u3002\u3053\u306E\u968E\u306E\u8AB0\u304B\u304C\u958B\u3051\u3066\u304F\u308C\u308B\u306F\u305A\u3002","The way down. Locked. Someone on this floor can open it."],["\u6249\u306F\u958B\u304B\u306A\u3044\u3002\u5411\u3053\u3046\u304B\u3089\u3001\u304B\u3059\u304B\u306B\u97F3\u697D\u304C\u805E\u3053\u3048\u308B\u3002","The door will not open. Faint music comes from the other side."]]))},up:function*(){yield _e("\u4E0A\u3078\u623B\u308B\u968E\u6BB5\u3002\u2026\u2026\u623B\u308B\u7406\u7531\u306F\u3001\u307E\u3060\u306A\u3044\u3002","The stairs back up. \u2026No reason to go back yet.")},phone:function*(n){n.sfx("phone"),yield _e("\u5185\u7DDA\u306E\u53D7\u8A71\u5668\u3092\u3068\u3063\u305F\u3002","You pick up the intercom."),yield va(.6),n.flag("phone1")?yield Y("phone",...Nt(n,[["\u306F\u3044\u3001\u30AA\u30FB\u30AB\u30EB\u30C8\u3002","O'Cult, hello."],["\u306F\u3044\u3002\u2026\u2026\u3069\u3046\u3057\u305F\u306E\uFF1F","Yes? \u2026What is it?"],["\u805E\u3053\u3048\u3066\u308B\u3088\u3002","I can hear you."]])):(n.set("phone1"),yield Y("phone","\u306F\u3044\u3001\u30AA\u30FB\u30AB\u30EB\u30C8\u3002\u2026\u2026\u3042\u3042\u3001\u3042\u306A\u305F\u304B\u3002\u3061\u3083\u3093\u3068\u7E4B\u304C\u308B\u3093\u3060\u306D\u3001\u3088\u304B\u3063\u305F\u3002","O'Cult, hello. \u2026Oh, it's you. Good, the line works down there."));let e=Fd[n.floor()]?Fd[n.floor()](n):null;if(e)for(let t of e)yield Y("phone",t[0],t[1]);n.solved()&&!n.lostHere()&&(yield Y("phone","\u305D\u308C\u3068\u3001\u305D\u306E\u968E\u306B\u306F\u843D\u3068\u3057\u7269\u304C\u3072\u3068\u3064\u3042\u308B\u306F\u305A\u3002\u3059\u307F\u3063\u3053\u3092\u898B\u3066\u307F\u3066\u3002","Also, there should be one lost thing on that floor. Try the corners.")),yield Y("phone",...Nt(n,[["\u7121\u7406\u3057\u306A\u3044\u3067\u306D\u3002","Take it easy."],["\u3058\u3083\u3042\u3001\u307E\u305F\u3002","Talk soon."],["\u30AB\u30A6\u30F3\u30BF\u30FC\u3067\u5F85\u3063\u3066\u308B\u3088\u3002","I'll be at the counter."]])),n.sfx("hangup")},hat:function*(){yield _e("\u5E3D\u5B50\u306E\u5BA2\u304C\u3044\u305F\u6C17\u304C\u3057\u305F\u3002\u2026\u2026\u3082\u3046\u3044\u306A\u3044\u3002","You thought you saw the guest with the hat. \u2026Gone.")},"b1.arrive":function*(n){yield _e("\u5730\u4E0B\u4E00\u968E\u3002\u53E4\u7740\u306E\u5302\u3044\u304C\u3059\u308B\u3002","B1. It smells of old clothes."),n.flag("b1.seen")||(n.set("b1.seen"),yield _e("\u30E9\u30C3\u30AF\u306E\u5411\u3053\u3046\u3067\u3001\u8AB0\u304B\u304C\u9F3B\u6B4C\u3092\u3046\u305F\u3063\u3066\u3044\u308B\u3002","Someone is humming behind the racks."))},"b1.mitsu":function*(n){if(!n.flag("b1.asked")){yield Y("mitsu","\u3042\u3001\u304A\u5BA2\u3055\u3093\uFF1F \u3044\u3089\u3063\u3057\u3083\u3044\u3002\u2026\u2026\u4E0A\u304B\u3089\u6765\u305F\u4EBA\u3001\u3072\u3055\u3057\u3076\u308A\u3002","Oh, a customer? Welcome. \u2026It's been ages since anyone came down from above.","smile"),yield Y("mitsu","\u3053\u3053\u306F\u53E4\u7740\u5C4B\u3002\u3063\u3066\u3044\u3046\u304B\u3001\u8FF7\u8DEF\uFF1F \u6C17\u3065\u3044\u305F\u3089\u30E9\u30C3\u30AF\u304C\u5897\u3048\u3061\u3083\u3063\u3066\u3055\u3002","It's a vintage shop. Or a maze? The racks keep multiplying."),(yield Dt(["\u4E0B\u306B\u884C\u304D\u305F\u3044","I need to go down"],["\u3044\u3044\u5E97\u3060\u306D","Nice shop"]))===1&&(yield Y("mitsu","\u3067\u3057\u3087\u3002\u305C\u3093\u3076\u3001\u8AB0\u304B\u304C\u7740\u3066\u305F\u670D\u3002\u8AB0\u304B\u306E\u591C\u306E\u7D9A\u304D\u3002","Right? Every piece was someone's. Someone's night, still going.","smile"),yield Y("mitsu","\u2026\u2026\u3067\u3001\u306A\u3093\u304B\u7528\uFF1F \u4E0B\uFF1F","\u2026So what do you need? Down?")),yield Y("mitsu","\u3058\u3083\u3042\u3001\u3061\u3087\u3063\u3068\u624B\u4F1D\u3063\u3066\u3088\u3002\u6249\u306F\u3001\u308F\u305F\u3057\u304C\u958B\u3051\u308B\u304B\u3089\u3002","Then help me with something. I'll open the door for you."),yield Y("mitsu","\u5024\u672D\u306E\u30BF\u30B0\u304C\u4E09\u679A\u3001\u3069\u3063\u304B\u884C\u3063\u3061\u3083\u3063\u305F\u306E\u3002\u30E9\u30C3\u30AF\u306E\u3069\u3053\u304B\u306B\u5F15\u3063\u304B\u304B\u3063\u3066\u308B\u3068\u601D\u3046\u3002","Three price tags went missing. They're probably caught on a rack somewhere."),yield Y("mitsu","\u898B\u3064\u3051\u305F\u3089\u6301\u3063\u3066\u304D\u3066\u3002\u3069\u306E\u670D\u306E\u30BF\u30B0\u304B\u3001\u4E00\u7DD2\u306B\u5408\u308F\u305B\u3088\u3046\u3002","Bring them back and we'll match them to the clothes."),n.set("b1.asked");return}if(n.flag("b1.done")){yield Y("mitsu",...Nt(n,[["\u4E0B\u306E\u968E\u306F\u30AB\u30EC\u30FC\u306E\u5302\u3044\u304C\u3059\u308B\u3088\u3002\u304A\u8179\u3059\u3044\u3066\u306A\u3044\uFF1F","The next floor smells of curry. Hungry?"],["\u5024\u672D\u306E\u5024\u6BB5\uFF1F \u53E4\u3044\u307E\u3093\u307E\u3002\u76F4\u3059\u306E\u3001\u3081\u3093\u3069\u304F\u3055\u304F\u3066\u3002","The prices? Still the old ones. Can't be bothered to change them."],["\u5E3D\u5B50\u306E\u4EBA\u306D\u3001\u3044\u3063\u3064\u3082\u93E1\u306E\u524D\u3067\u7ACB\u3061\u6B62\u307E\u308B\u306E\u3002\u81EA\u5206\u306E\u9854\u3001\u78BA\u304B\u3081\u3066\u308B\u307F\u305F\u3044\u306B\u3002","The hat person always stops at the mirror. Like they are checking their own face."]]),"smile");return}let e=n.flag("tagN")||0;if(e<3){yield Y("mitsu",`\u30BF\u30B0\u3001\u3042\u3068${3-e}\u679A\u3002\u30E9\u30C3\u30AF\u306E\u7AEF\u3063\u3053\u3068\u304B\u3001\u93E1\u306E\u307E\u308F\u308A\u3068\u304B\u3002`,`${3-e} more tag${3-e>1?"s":""}. Try the ends of the racks, or around the mirror.`);return}if(yield Y("mitsu","\u3042\u3001\u5168\u90E8\u898B\u3064\u3051\u305F\uFF1F \u3084\u308B\u3058\u3083\u3093\u3002","Oh, you found them all? Nice.","smile"),yield Y("mitsu","\u3058\u3083\u3042\u3001\u3069\u306E\u670D\u306E\u30BF\u30B0\u304B\u5408\u308F\u305B\u3066\u307F\u3066\u3002","Now, which tag goes with which garment?"),!(yield*xr(n,"b1","match","mitsu",{1:["\u3046\u30FC\u3093\u3001\u3061\u304C\u3046\u304B\u306A\u3002\u30BF\u30B0\u306B\u66F8\u3044\u3066\u3042\u308B\u3001\u307B\u3064\u308C\u306E\u5834\u6240\u3092\u3088\u304F\u898B\u3066\u3002","Hmm, not quite. Look closely at where the fraying is."],2:["\u30D2\u30F3\u30C8\u3002\u670D\u3092\u6B63\u9762\u304B\u3089\u898B\u308B\u3068\u3001\u7740\u3066\u308B\u4EBA\u306E\u5DE6\u8896\u306F\u3001\u3053\u3063\u3061\u304B\u3089\u898B\u3066\u53F3\u3060\u3088\u3002","Hint: from the front, the wearer's left sleeve is on your right."],3:["\u3044\u3044\u3088\u3001\u308F\u305F\u3057\u304C\u3084\u308B\u3002\u2026\u2026\u307B\u3089\u3001\u3053\u3046\u3002\u661F\u306E\u30EF\u30C3\u30DA\u30F3\u306F\u80CC\u4E2D\u3002\u30DC\u30BF\u30F3\u306F\u56DB\u3064\u3002","Let me. \u2026There. The star is on the back. Four buttons."],cancel:["\u3044\u3064\u3067\u3082\u3044\u3044\u3088\u3002\u670D\u306F\u9003\u3052\u306A\u3044\u304B\u3089\u3002","Whenever you're ready. The clothes aren't going anywhere."]})))return;n.take("tags"),n.sfx("solve"),yield Y("mitsu","\u6B63\u89E3\uFF01 \u307B\u3064\u308C\u3082\u3001\u30DC\u30BF\u30F3\u306E\u6570\u3082\u3001\u3061\u3083\u3093\u3068\u898B\u3066\u308B\u306D\u3002","That's it! You really looked \u2014 the fraying, the buttons.","smile"),yield*Ki(n,"\u30DF\u30C4\u304C\u3001\u5965\u306E\u30B7\u30E3\u30C3\u30BF\u30FC\u3092\u958B\u3051\u3066\u304F\u308C\u305F\u3002","Mitsu rolls up the shutter at the back."),yield Y("mitsu","\u306D\u3048\u3001\u306F\u3058\u3081\u3066\u8CB7\u3063\u305F\u53E4\u7740\u3063\u3066\u3001\u899A\u3048\u3066\u308B\uFF1F","Hey, do you remember the first second-hand thing you ever bought?"),(yield Dt(["\u899A\u3048\u3066\u308B","I do"],["\u306A\u3044\u304B\u3082","I don't think I have one"]))===0?yield Y("mitsu","\u3044\u3044\u306D\u3002\u307E\u3060\u6301\u3063\u3066\u308B\uFF1F \u2026\u2026\u6301\u3063\u3066\u306A\u304F\u3066\u3082\u3001\u3069\u3053\u304B\u3067\u8AB0\u304B\u304C\u7740\u3066\u308B\u3088\u3002","Nice. Still have it? \u2026Even if not, someone somewhere is wearing it.","smile"):yield Y("mitsu","\u3058\u3083\u3042\u3001\u3044\u3064\u304B\u3002\u2026\u2026\u3053\u3053\u306E\u670D\u306F\u3060\u3081\u3060\u3088\u3001\u5024\u672D\u3064\u3051\u305F\u3070\u3063\u304B\u3060\u3057\u3002","Then someday. \u2026Not from here, though. I just put the tags back on.","smile"),yield Y("mitsu","\u308F\u305F\u3057\u306F\u306D\u3001\u5168\u8CA1\u7523\u3067\u9769\u30B8\u30E3\u30F3\u8CB7\u3063\u305F\u591C\u3002\u5E30\u308A\u306E\u96FB\u8ECA\u8CC3\u304C\u306A\u304F\u3066\u3001\u671D\u307E\u3067\u6B69\u3044\u305F\u3002","Mine was the night I spent everything on a leather jacket. No money for the train, so I walked till morning."),yield Y("mitsu","\u3042\u306E\u591C\u304C\u3001\u3044\u3061\u3070\u3093\u597D\u304D\u3002\u3060\u304B\u3089\u3001\u305A\u3063\u3068\u3053\u3053\u306B\u3044\u308B\u306E\u3002","That's my favourite night. So I stay here.","smile"),yield Y("mitsu","\u2026\u2026\u3042\u3001\u305D\u3046\u3060\u3002\u5E3D\u5B50\u306E\u4EBA\u3001\u898B\u305F\uFF1F \u3055\u3063\u304D\u307E\u3067\u3001\u93E1\u306E\u524D\u306B\u7ACB\u3063\u3066\u305F\u3093\u3060\u3051\u3069\u3002","\u2026Oh, did you see the person in the hat? They were standing by the mirror just now."),n.set("b1.done")},"b1.tag":function*(n,e){let t=[["\u5024\u672D\u306E\u30BF\u30B0\u3002\u300C\u8D64\u30FB'98\u30FB\u307B\u3064\u308C\uFF1A\u5DE6\u8896\u300D",`A price tag: "Red \xB7 '98 \xB7 Frayed: left sleeve"`],["\u5024\u672D\u306E\u30BF\u30B0\u3002\u300C\u9752\u30FB\u30DC\u30BF\u30F3\u304C\u3072\u3068\u3064\u8DB3\u308A\u306A\u3044\u300D",'A price tag: "Blue \xB7 One button missing"'],["\u5024\u672D\u306E\u30BF\u30B0\u3002\u300C\u9EC4\u30FB\u80CC\u4E2D\u306B\u661F\u306E\u30EF\u30C3\u30DA\u30F3\u300D",'A price tag: "Yellow \xB7 Star patch on the back"']];n.set("tag"+e),n.set("tagN",(n.flag("tagN")||0)+1),n.give("tags"),n.sfx("pickup"),yield _e(...t[e]),n.flag("tagN")===3&&(yield _e("\u30BF\u30B0\u304C3\u679A\u305D\u308D\u3063\u305F\u3002\u30DF\u30C4\u306E\u3068\u3053\u308D\u3078\u623B\u308D\u3046\u3002","That is all three tags. Back to Mitsu."))},"b1.mirror":function*(){yield _e("\u5927\u304D\u306A\u59FF\u898B\u3002\u81EA\u5206\u304C\u6620\u3063\u3066\u3044\u308B\u3002\u2026\u2026\u3046\u3057\u308D\u306E\u30E9\u30C3\u30AF\u304C\u3001\u3072\u3068\u3064\u591A\u3044\u6C17\u304C\u3059\u308B\u3002","A tall mirror. There you are. \u2026There seems to be one more rack behind you than there should be.")},"b1.rack":function*(n){yield _e(...Nt(n,[["\u53E4\u7740\u304C\u304E\u3063\u3057\u308A\u3002\u30DD\u30B1\u30C3\u30C8\u306B\u3001\u77E5\u3089\u306A\u3044\u753A\u306E\u30EC\u30B7\u30FC\u30C8\u304C\u5165\u3063\u3066\u3044\u305F\u3002","Packed with clothes. A pocket holds a receipt from a town you do not know."],["\u30CD\u30EB\u30B7\u30E3\u30C4\u3001\u30B9\u30AB\u30B8\u30E3\u30F3\u3001\u30B8\u30E3\u30FC\u30B8\u3002\u3069\u308C\u3082\u3001\u5C11\u3057\u3060\u3051\u4F53\u6E29\u304C\u6B8B\u3063\u3066\u3044\u308B\u6C17\u304C\u3059\u308B\u3002","Flannel, souvenir jackets, track tops. They all feel faintly warm."],["\u30CF\u30F3\u30AC\u30FC\u304C\u3001\u304B\u3061\u3083\u3001\u3068\u9CF4\u3063\u305F\u3002\u8AB0\u3082\u89E6\u3063\u3066\u3044\u306A\u3044\u3002","A hanger clinks. Nobody touched it."]]))},"b1.register":function*(){yield _e("\u30EC\u30B8\u53F0\u3002\u5024\u672D\u7528\u306E\u30DA\u30F3\u3068\u3001\u624B\u66F8\u304D\u306E\u300C\u8A66\u7740\u5BA4\u306F\u8FF7\u5B50\u6CE8\u610F\u300D\u3002",`The till. A tag pen and a handwritten note: "Fitting room \u2014 don't get lost."`)},"b2.arrive":function*(){yield _e("\u5730\u4E0B\u4E8C\u968E\u3002\u6E6F\u6C17\u3068\u3001\u30B9\u30D1\u30A4\u30B9\u306E\u5302\u3044\u3002","B2. Steam, and the smell of spices.")},"b2.gou":function*(n){if(n.flag("b2.done")){yield Y("gou",...Nt(n,[["\u6B21\u306E\u968E\u306F\u672C\u306E\u5C71\u3060\u3002\u8DB3\u3082\u3068\u6C17\u3092\u3064\u3051\u306A\u3002","Next floor is a mountain of books. Watch your feet."],["\u934B\u306F\u306A\u3001\u6BCE\u6669\u3059\u3053\u3057\u305A\u3064\u5473\u304C\u5909\u308F\u308B\u3002\u540C\u3058\u591C\u306F\u3001\u306D\u3048\u3093\u3060\u3002","The pot tastes a bit different every night. No two nights are the same."],["\u307E\u305F\u6765\u3044\u3088\u3002\u6B21\u306F\u5927\u76DB\u308A\u3060\u3002","Come back. Large portion next time."]]),"smile");return}if(n.flag("b2.asked")?yield Y("gou","\u3088\u3057\u3001\u3082\u3046\u4E00\u56DE\u3044\u304F\u304B\u3002\u9EC4\u8272\u3001\u7518\u3044\u9999\u308A\u3001\u6700\u5F8C\u306B\u3057\u3073\u308C\u308B\u3002","Right, again. Yellow, sweet smell, tingle at the end."):(yield Y("gou","\u304A\u3046\u3001\u3044\u3089\u3063\u3057\u3083\u3044\uFF01 \u4E00\u676F\u3069\u3046\u3060\u2026\u2026\u3068\u8A00\u3044\u305F\u3044\u3068\u3053\u3060\u304C\u3001\u4ECA\u591C\u306F\u934B\u304C\u6C7A\u307E\u3089\u306D\u3048\u3002","Hey, welcome! I'd offer you a bowl\u2026 but the pot isn't right tonight."),yield Y("gou","\u3042\u306E\u591C\u306E\u30AB\u30EC\u30FC\u304C\u4F5C\u308C\u306D\u3048\u3093\u3060\u3002\u5C4B\u53F0\u306B\u3001\u306F\u3058\u3081\u3066\u884C\u5217\u304C\u3067\u304D\u305F\u591C\u306E\u3002","I can't make the curry from that night. The first night my stall had a line.","sad"),(yield Dt(["\u624B\u4F1D\u3046\u3088","I'll help"],["\u3069\u3093\u306A\u5473\uFF1F","What did it taste like?"]))===1?yield Y("gou","\u9EC4\u8272\u304F\u3066\u3001\u7518\u3044\u9999\u308A\u304C\u3057\u3066\u3001\u6700\u5F8C\u306B\u3061\u3087\u3063\u3068\u3060\u3051\u820C\u304C\u3057\u3073\u308C\u308B\u3002\u2026\u2026\u899A\u3048\u3066\u3093\u306E\u306F\u3001\u305D\u308C\u3060\u3051\u3060\u3002","Yellow. A sweet smell. A little tingle on the tongue at the end. \u2026That is all I remember."):yield Y("gou","\u52A9\u304B\u308B\uFF01 \u9EC4\u8272\u304F\u3066\u3001\u7518\u3044\u9999\u308A\u3067\u3001\u6700\u5F8C\u306B\u3061\u3087\u3063\u3068\u3060\u3051\u3057\u3073\u308C\u308B\u3084\u3064\u3060\u3002","Great! It was yellow, smelled sweet, and tingled a little at the end.","smile"),yield Y("gou","\u30B9\u30D1\u30A4\u30B9\u3092\u4E09\u3064\u9078\u3093\u3067\u304F\u308C\u3002\u4FFA\u306E\u9F3B\u306F\u3001\u3082\u3046\u5F53\u3066\u306B\u306A\u3089\u306D\u3048\u3002","Pick three spices. My nose cannot be trusted anymore."),n.set("b2.asked")),!(yield*xr(n,"b2","mix","gou",{1:["\u3046\u30FC\u3093\u3001\u3061\u304C\u3046\u306A\u3002\u4F55\u304C\u8DB3\u308A\u306D\u3048\u304B\u3001\u934B\u304C\u6559\u3048\u3066\u304F\u308C\u3066\u308B\u3002","Hmm, no. The pot's telling you what's missing."],2:["\u30D2\u30F3\u30C8\u3060\u3002\u7518\u3044\u9999\u308A\u3063\u3066\u306E\u306F\u30B7\u30CA\u30E2\u30F3\u3002\u3057\u3073\u308C\u308B\u306E\u306F\u5C71\u6912\u3060\u3002","Hint: the sweet smell is cinnamon. The tingle is sansho."],3:["\u3044\u3044\u3084\u3001\u4FFA\u304C\u5165\u308C\u308B\u3002\u2026\u2026\u4ECA\u306E\u3067\u3001\u9F3B\u304C\u601D\u3044\u51FA\u3057\u305F\u3002","Let me do it. \u2026That just jogged my nose."],cancel:["\u304A\u3046\u3002\u934B\u306F\u5F85\u3063\u3066\u308B\u305C\u3002","Sure. The pot will wait."]})))return;n.sfx("solve"),yield _e("\u30B4\u30A6\u306F\u4E00\u53E3\u3059\u3059\u3063\u3066\u3001\u76EE\u3092\u9589\u3058\u305F\u3002","Gou takes a sip and closes his eyes."),yield Y("gou","\u2026\u2026\u3053\u308C\u3060\u3002\u3053\u308C\u3060\u3088\uFF01","\u2026This. This is it!","smile"),yield Y("gou","\u884C\u5217\u306E\u5148\u982D\u306E\u3084\u3064\u304C\u3088\u3001\u98DF\u3044\u7D42\u308F\u3063\u3066\u300C\u307E\u305F\u6765\u308B\u300D\u3063\u3066\u8A00\u3063\u305F\u3093\u3060\u3002\u305D\u308C\u304C\u5B09\u3057\u304F\u3066\u306A\u3042\u3002",`The guy at the front of the line finished and said, "I'll be back." I was so happy.`),(yield Dt(["\u305D\u306E\u4EBA\u3001\u307E\u305F\u6765\u305F\uFF1F","Did he come back?"],["\u3088\u304B\u3063\u305F\u306D","That is lovely"]))===0?yield Y("gou","\u6765\u305F\u3055\u3002\u6BCE\u6669\u6765\u308B\u3002\u2026\u2026\u305F\u3076\u3093\u306A\u3002\u3082\u3046\u3001\u9854\u306F\u601D\u3044\u51FA\u305B\u306D\u3048\u3051\u3069\u3002","He did. Every night. \u2026I think. I can't remember his face anymore.","sad"):yield Y("gou","\u3042\u3042\u3002\u304A\u524D\u3082\u3001\u307E\u305F\u6765\u3044\u3088\u3002","Yeah. You come back too.","smile"),yield*Ki(n),yield Y("gou","\u305D\u3046\u3044\u3084\u3001\u5E3D\u5B50\u306E\u5BA2\u304C\u3055\u3063\u304D\u901A\u3063\u3066\u3063\u305F\u3002\u9ED9\u3063\u3066\u4E00\u676F\u98DF\u3063\u3066\u3001\u9ED9\u3063\u3066\u4E0B\u308A\u3066\u3063\u305F\u3002","Come to think of it, the guest in the hat came through. Ate a bowl without a word, and went on down."),n.set("b2.done")},"b2.lantern":function*(){yield _e("\u63D0\u706F\u3002\u300C\u30AB\u30EC\u30FC\u300D\u306E\u5B57\u304C\u3001\u3068\u3053\u308D\u3069\u3053\u308D\u6B20\u3051\u3066\u3044\u308B\u3002","A paper lantern. Bits of the word CURRY have worn away.")},"b2.stall":function*(n){yield _e(...Nt(n,[["\u9589\u307E\u3063\u305F\u5C4B\u53F0\u3002\u306E\u308C\u3093\u3060\u3051\u304C\u3001\u3086\u308C\u3066\u3044\u308B\u3002","A closed stall. Only the curtain sways."],["\u5C4B\u53F0\u306E\u5965\u306B\u3001\u6E6F\u6C17\u3060\u3051\u304C\u7ACB\u3063\u3066\u3044\u308B\u3002\u934B\u306F\u306A\u3044\u3002","Steam rises at the back of the stall. There is no pot."]]))},"b2.pot":function*(){yield _e("\u5927\u304D\u306A\u934B\u3002\u5E95\u306E\u307B\u3046\u3067\u3001\u3053\u3068\u3053\u3068\u3068\u4F55\u304B\u304C\u716E\u3048\u3066\u3044\u308B\u3002","A big pot. Something simmers at the bottom.")},"b3.arrive":function*(){yield _e("\u5730\u4E0B\u4E09\u968E\u3002\u672C\u3068\u96D1\u8CA8\u304C\u3001\u5929\u4E95\u307E\u3067\u7A4D\u307F\u3042\u304C\u3063\u3066\u3044\u308B\u3002","B3. Books and odds and ends, stacked to the ceiling.")},"b3.shiori":function*(n){if(n.flag("b3.done")){yield Y("shiori",...Nt(n,[["\u4E0B\u306E\u968E\u306EZINE\u5C4B\u3055\u3093\u3001\u3061\u3087\u3063\u3068\u3046\u308B\u3055\u3044\u3051\u3069\u3001\u3044\u3044\u5B50\u3088\u3002","The zine maker downstairs is a bit loud, but a good kid."],["\u672C\u306F\u306D\u3001\u3044\u3064\u304B\u8AB0\u304B\u306E\u591C\u306B\u306A\u308B\u306E\u3002","Books become somebody's night, sooner or later."],["\u96E8\u306E\u97F3\u304C\u3057\u305F\u3089\u3001\u6559\u3048\u3066\u306D\u3002","Tell me if you hear rain."]]),"smile");return}if(!n.flag("b3.asked")){yield Y("shiori","\u2026\u2026\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u305B\u3002\u9759\u304B\u306B\u306D\u3002\u672C\u304C\u3001\u5012\u308C\u308B\u304B\u3089\u3002","\u2026Welcome. Quietly, please. The books fall over."),yield Y("shiori","\u56F0\u3063\u3066\u308B\u306E\u3002\u3046\u3061\u306E\u5546\u54C1\u3058\u3083\u306A\u3044\u3082\u306E\u304C\u3001\u4E09\u3064\u307E\u304E\u308C\u3053\u3093\u3067\u308B\u3002","I have a problem. Three things in here aren't mine."),yield Y("shiori","\u7D2B\u306E\u30B7\u30FC\u30EB\u304C\u8CBC\u3063\u3066\u3042\u308B\u306F\u305A\u3002\u898B\u3064\u3051\u305F\u3089\u3001\u6301\u3063\u3066\u304D\u3066\u304F\u308C\u308B\uFF1F","They should have purple stickers. Could you bring them to me?"),(yield Dt(["\u7D2B\u306E\u30B7\u30FC\u30EB\uFF1F","Purple stickers?"],["\u308F\u304B\u3063\u305F","Got it"]))===0&&(yield Y("shiori","\u4E0A\u306E\u30D0\u30FC\u306E\u8272\u3002\u2026\u2026\u3042\u306A\u305F\u306E\u30DD\u30B1\u30C3\u30C8\u306E\u30DE\u30C3\u30C1\u7BB1\u3068\u3001\u540C\u3058\u8272\u3002","The bar upstairs. \u2026The same colour as the matchbook in your pocket.")),n.set("b3.asked");return}let e=n.flag("barN")||0;if(e<3){yield Y("shiori",`\u3042\u3068${3-e}\u3064\u3002\u68DA\u306E\u4E0A\u306E\u307B\u3046\u3082\u3001\u898B\u3066\u307F\u3066\u3002`,`${3-e} more. Look up on the shelves too.`);return}n.take("barset"),n.sfx("solve"),yield Y("shiori","\u3084\u3063\u3071\u308A\u3002\u4E0A\u306E\u30D0\u30FC\u306E\u3082\u306E\u306D\u3002","I knew it. These are from the bar upstairs."),yield Y("shiori","\u5E3D\u5B50\u306E\u4EBA\u304C\u7F6E\u3044\u3066\u3044\u3063\u305F\u306E\u3002\u304A\u4EE3\u306E\u304B\u308F\u308A\u3067\u3059\u3063\u3066\u3002\u672C\u3092\u4E00\u518A\u3001\u6301\u3063\u3066\u3044\u3063\u305F\u308F\u3002","The person in the hat left them. Instead of paying. They took one book."),(yield Dt(["\u4F55\u306E\u672C\uFF1F","Which book?"],["\u5E3D\u5B50\u306E\u4EBA\u3063\u3066\uFF1F","Who is the person in the hat?"]))===0?yield Y("shiori","\u300E\u591C\u9CF4\u753A\u306E\u5730\u56F3\u300F\u3002\u3044\u307E\u306F\u3001\u3082\u3046\u306A\u3044\u9053\u3070\u304B\u308A\u306E\u3002",'"A Map of Yonaki Town". Full of streets that are gone now.'):yield Y("shiori","\u3055\u3042\u3002\u9854\u3092\u3061\u3083\u3093\u3068\u898B\u305F\u3053\u3068\u306F\u306A\u3044\u306E\u3002\u3044\u3064\u3082\u3001\u5C11\u3057\u3060\u3051\u5148\u306B\u3044\u308B\u4EBA\u3002","I don't know. I've never seen their face properly. They are always just a little ahead."),yield*Ki(n),yield Y("shiori","\u308F\u305F\u3057\u306E\u597D\u304D\u306A\u591C\uFF1F \u2026\u2026\u96E8\u306E\u591C\u3002\u96E8\u5BBF\u308A\u306E\u4EBA\u3067\u3001\u5E97\u304C\u3044\u3063\u3071\u3044\u306B\u306A\u3063\u305F\u591C\u3002","My favourite night? \u2026A rainy one. The shop filled up with people sheltering from the rain.","smile"),yield Y("shiori","\u8AB0\u3082\u672C\u3092\u8CB7\u308F\u306A\u304B\u3063\u305F\u3051\u3069\u3001\u307F\u3093\u306A\u3001\u4F55\u304B\u8AAD\u3093\u3067\u305F\u3002","Nobody bought anything, but everyone was reading something."),yield _e("\u30B7\u30AA\u30EA\u306F\u3001\u30D0\u30FC\u306E\u5C0F\u7269\u3092\u3066\u3044\u306D\u3044\u306B\u5305\u3093\u3067\u3001\u8FD4\u3057\u3066\u304F\u308C\u305F\u3002","Shiori wraps the bar things carefully and hands them back."),n.give("barset"),n.set("b3.done")},"b3.find":function*(n,e){let t=[["\u7D2B\u306E\u30B7\u30FC\u30EB\u306E\u30B3\u30FC\u30B9\u30BF\u30FC\u3002\u300C\u30AA\u30FB\u30AB\u30EB\u30C8\u300D\u306E\u5B57\u3002",`A coaster with a purple sticker: "O'Cult".`],["\u7D2B\u306E\u30B7\u30FC\u30EB\u306E\u6813\u629C\u304D\u3002\u6301\u3061\u624B\u304C\u3059\u308A\u3078\u3063\u3066\u3044\u308B\u3002","A bottle opener with a purple sticker. The handle is worn smooth."],["\u7D2B\u306E\u30B7\u30FC\u30EB\u306E\u30DE\u30C9\u30E9\u30FC\u3002\u5148\u306B\u3001\u5C0F\u3055\u306A\u6708\u306E\u98FE\u308A\u3002","A swizzle stick with a purple sticker. A little moon on the end."]];n.set("bar"+e),n.set("barN",(n.flag("barN")||0)+1),n.give("barset"),n.sfx("pickup"),yield _e(...t[e]),n.flag("barN")===3&&(yield _e("\u4E09\u3064\u305D\u308D\u3063\u305F\u3002\u30B7\u30AA\u30EA\u306E\u3068\u3053\u308D\u3078\u3002","All three. Back to Shiori."))},"b3.decoy":function*(n){yield _e(...Nt(n,[["\u7DD1\u306E\u30B7\u30FC\u30EB\u306E\u30DE\u30B0\u30AB\u30C3\u30D7\u3002\u3053\u308C\u306F\u3001\u3053\u306E\u5E97\u306E\u5546\u54C1\u3060\u3002","A mug with a green sticker. This one belongs to the shop."],["\u30D6\u30EA\u30AD\u306E\u30ED\u30DC\u30C3\u30C8\u3002\u306D\u3058\u3092\u5DFB\u3044\u3066\u3082\u52D5\u304B\u306A\u3044\u3002","A tin robot. Wind it up: nothing."],["\u30AC\u30E9\u30B9\u306E\u7070\u76BF\u3002\u4E2D\u306B\u3001\u30D3\u30FC\u7389\u304C\u3072\u3068\u3064\u3002","A glass ashtray with a single marble in it."]]))},"b3.books":function*(n){yield _e(...Nt(n,[["\u53E4\u672C\u306E\u5C71\u3002\u80CC\u8868\u7D19\u306E\u984C\u540D\u306F\u3001\u3069\u308C\u3082\u5C11\u3057\u305A\u3064\u9055\u3046\u753A\u306E\u540D\u524D\u3060\u3002","A pile of old books. Every spine has the name of a slightly different town."],["\u4E00\u518A\u306C\u304F\u3068\u5168\u90E8\u304F\u305A\u308C\u305D\u3046\u3060\u3002\u3084\u3081\u3066\u304A\u3053\u3046\u3002","Pull one out and the whole thing goes. Better not."]]))},"b3.gacha":function*(){yield _e("\u30AB\u30D7\u30BB\u30EB\u306E\u8CA9\u58F2\u6A5F\u3002\u300C\u306A\u306B\u304C\u3067\u308B\u304B\u306A\u300D\u3002\u30CF\u30F3\u30C9\u30EB\u306F\u56DE\u3089\u306A\u3044\u3002",`A capsule toy machine: "What will you get?" The handle won't turn.`)},"b4.arrive":function*(){yield _e("\u5730\u4E0B\u56DB\u968E\u3002\u30B3\u30D4\u30FC\u6A5F\u304C\u3001\u3072\u3068\u308A\u3067\u306B\u5149\u3063\u3066\u3044\u308B\u3002","B4. A copy machine is glowing all by itself.")},"b4.pen":function*(n){if(n.flag("b4.done")){yield Y("pen",...Nt(n,[["\u4E0B\u304B\u3089\u306F\u3001\u3061\u3087\u3063\u3068\u7A7A\u6C17\u304C\u3061\u304C\u3046\u3088\u3002\u3046\u308B\u3055\u3044\u97F3\u304C\u3059\u308B\u3002","Below here the air changes. It gets loud."],["\u6B21\u306E\u53F7\u3001\u3042\u306A\u305F\u306E\u3053\u3068\u63CF\u3044\u3066\u3082\u3044\u3044\uFF1F \u3060\u3081\uFF1F \u3060\u3088\u306D\uFF01","Can I draw you for the next issue? No? Thought so!"],["\u5408\u3044\u8A00\u8449\u3001\u306A\u304F\u3055\u306A\u3044\u3067\u306D\u3002\u308F\u305F\u3057\u3082\u610F\u5473\u306F\u77E5\u3089\u306A\u3044\u3051\u3069\uFF01","Don't lose the password. I don't know what it's for either!"]]),"smile");return}if(n.flag("b4.asked")?yield Y("pen","\u30DA\u30FC\u30B8\u3001\u4E26\u3079\u3066\u304F\u308C\u308B\uFF1F \u6642\u8A08\u3092\u898B\u308C\u3070\u308F\u304B\u308B\u306F\u305A\uFF01","Pages? The clocks should help!"):(yield Y("pen","\u308F\u3063\u3001\u4EBA\uFF01 \u3061\u3087\u3001\u3061\u3087\u3046\u3069\u3044\u3044\uFF01 \u624B\u3001\u7A7A\u3044\u3066\u308B\uFF1F","Whoa, a person! Perfect timing! Are your hands free?","surprise"),yield Y("pen","ZINE\u4F5C\u3063\u3066\u305F\u3089\u30DA\u30FC\u30B8\u304C\u3070\u3089\u3070\u3089\u306B\u306A\u3063\u3061\u3083\u3063\u3066\uFF01 \u30CE\u30F3\u30D6\u30EB\u5165\u308C\u5FD8\u308C\u305F\u306E\uFF01","I was making a zine and the pages got all mixed up! I forgot the folios!"),(yield Dt(["\u30CE\u30F3\u30D6\u30EB\uFF1F","Folios?"],["\u624B\u4F1D\u3046\u3088","I'll help"]))===0&&(yield Y("pen","\u30DA\u30FC\u30B8\u756A\u53F7\uFF01 \u30D7\u30ED\u3063\u307D\u304F\u8A00\u3063\u3066\u307F\u305F\u3060\u3051\uFF01","Page numbers! I just wanted to sound professional!","smile")),yield Y("pen","\u4E0A\u306E\u30D0\u30FC\u306E\u3001\u6700\u521D\u306E\u591C\u306E\u8A71\u3002\u805E\u3044\u305F\u8A71\u3092\u3001\u7D75\u306B\u3057\u305F\u306E\u3002\u9806\u756A\u306B\u4E26\u3079\u3066\u304F\u308C\u306A\u3044\uFF1F","It's about the first night of the bar upstairs. I drew it from what I heard. Can you put it in order?"),n.set("b4.asked")),!(yield*xr(n,"b4","order","pen",{1:["\u3046\u30FC\u3093\u3001\u6642\u8A08\u898B\u3066\u3001\u6642\u8A08\uFF01","The clocks! Look at the clocks!"],2:["\u5915\u65B9\u306E\u516D\u6642\u304C\u3044\u3061\u3070\u3093\u6700\u521D\u3002\u305D\u3053\u304B\u3089\u3001\u6642\u8A08\u304C\u9032\u3080\u9806\u756A\u3060\u3088\uFF01","Six in the evening comes first. Then just follow the clocks!"],3:["\u3044\u3044\u3084\u3001\u308F\u305F\u3057\u304C\u4E26\u3079\u308B\uFF01 \u4F5C\u8005\u3060\u3057\uFF01","Never mind, I'll do it! I'm the author!"],cancel:["\u3042\u3068\u3067\u3044\u3044\u3088\uFF01 \u30DA\u30FC\u30B8\u306F\u9003\u3052\u306A\u3044\uFF01 \u305F\u3076\u3093\uFF01","Later's fine! Pages don't run away! Probably!"]})))return;n.sfx("solve"),yield Y("pen","\u305D\u308C\uFF01 \u305D\u308C\u3060\u3088\uFF01","Yes! That's it!","smile"),yield Y("pen","\u2026\u2026\u306D\u3048\u3001\u5909\u3060\u3068\u601D\u308F\u306A\u3044\uFF1F \u958B\u5E97\u521D\u65E5\u306E\u3001\u6700\u521D\u306E\u5BA2\u304C\u3001\u300C\u3044\u3064\u3082\u306E\u300D\u3063\u3066\u8A00\u3063\u305F\u306E\u3002",`\u2026Isn't it strange, though? On opening night, the very first guest asked for "the usual".`),(yield Dt(["\u305F\u3057\u304B\u306B\u5909\u3060","That is strange"],["\u5E38\u9023\u306E\u3075\u308A\uFF1F","Pretending to be a regular?"]))===0?yield Y("pen","\u3067\u3057\u3087\uFF01 \u308F\u305F\u3057\u3001\u3053\u306E\u8A71\u304C\u305A\u3063\u3068\u6C17\u306B\u306A\u3063\u3066\u3066\u3002","Right?! I can't stop thinking about it."):yield Y("pen","\u304B\u3082\u306D\u3002\u3067\u3082\u30DE\u30B9\u30BF\u30FC\u3001\u3061\u3083\u3093\u3068\u300C\u3044\u3064\u3082\u306E\u300D\u3092\u4F5C\u3063\u305F\u3093\u3060\u3063\u3066\u3002\u521D\u65E5\u306A\u306E\u306B\u3002",'Maybe. But the Master made "the usual" anyway. On the first night.'),yield Y("pen","\u3042\u3001\u304A\u793C\uFF01 \u3053\u308C\u3001\u30DA\u30F3\u7ACB\u3066\u306B\u3057\u3066\u305F\u30B0\u30E9\u30B9\u3002\u4E0A\u306E\u30D0\u30FC\u306E\u3067\u3057\u3087\uFF1F","Oh, thank you present! This glass was my pencil cup. It's from the bar, right?"),n.give("glass"),n.sfx("pickup"),yield _e("\u30B0\u30E9\u30B9\u3092\u624B\u306B\u5165\u308C\u305F\u3002","You got the glass."),yield va(.4),n.sfx("slip"),yield _e("\u30DD\u30B1\u30C3\u30C8\u306E\u6CE8\u6587\u7968\u304C\u3001\u304B\u3055\u308A\u3068\u9CF4\u3063\u305F\u3002\u2026\u2026\u5B57\u304C\u5897\u3048\u3066\u3044\u308B\u3002\u300C\u30B0\u30E9\u30B9\u306F\u3001\u3042\u308B\uFF1F\u300D",'The order slip rustles in your pocket. \u2026There is new writing: "Do you have the glass?"'),yield Y("pen","\u308F\u305F\u3057\u306E\u597D\u304D\u306A\u591C\u306F\u3001\u4E09\u6642\u306E\u30B3\u30D4\u30FC\u6A5F\u306E\u524D\u3002\u5237\u308A\u305F\u3066\u306E\u7D19\u304C\u3001\u3042\u3063\u305F\u304B\u304F\u3066\u3002","My favourite night is 3 a.m. at the copy machine. The fresh pages are warm.","smile"),yield*Ki(n),yield Y("pen","\u305D\u308C\u3068\u3001\u3053\u308C\u3002\u2026\u2026\u305F\u3076\u3093\u3001\u3042\u306A\u305F\u306B\u6E21\u3059\u3088\u3046\u306B\u8A00\u308F\u308C\u305F\u3002","And this. \u2026I think I was told to give it to you."),yield*n.word(0),yield Y("pen","\u306A\u3093\u306E\u5408\u3044\u8A00\u8449\u304B\u306F\u77E5\u3089\u306A\u3044\u3002\u30DE\u30B9\u30BF\u30FC\u306B\u805E\u3044\u3066\u307F\u3066\uFF01","I don't know what it's for. Ask the Master!"),n.set("b4.done")},"b4.copier":function*(n){if(!n.flag("copy1")){n.set("copy1"),n.sfx("copier"),yield _e("\u30B3\u30D4\u30FC\u6A5F\u3002\u52DD\u624B\u306B\u4E00\u679A\u3001\u5237\u308A\u3060\u3057\u305F\u3002\u2026\u2026\u771F\u3063\u9ED2\u306A\u7D19\u3002","The copy machine prints a page by itself. \u2026It is completely black.");return}yield _e("\u30B3\u30D4\u30FC\u6A5F\u306F\u3001\u3042\u305F\u305F\u304B\u3044\u3002","The copy machine is warm.")},"b4.zines":function*(n){yield _e(...Nt(n,[["\u624B\u4F5C\u308A\u306E\u518A\u5B50\u3002\u300E\u591C\u9CF4\u753A \u88CF\u9053\u56F3\u9451\u300F\u300E\u4E09\u6642\u306E\u732E\u7ACB\u300F\u300E\u306D\u3053\u306E\u3044\u308B\u8DEF\u5730\u300F\u3002",'Handmade zines: "Back Streets of Yonaki", "Menus at 3 A.M.", "Alleys with Cats".'],["\u4E00\u518A\u3072\u3089\u304F\u3068\u3001\u3053\u306E\u307E\u3061\u306E\u5730\u56F3\u3002\u3067\u3082\u3001\u9053\u304C\u4E00\u672C\u591A\u3044\u3002","You open one: a map of this town. It has one street too many."]]))},"b5.arrive":function*(){yield _e("\u5730\u4E0B\u4E94\u968E\u3002\u58C1\u304C\u3001\u30B3\u30F3\u30AF\u30EA\u30FC\u30C8\u306B\u306A\u3063\u305F\u3002\u3069\u3053\u304B\u3067\u30D9\u30FC\u30B9\u306E\u97F3\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002","B5. The walls are bare concrete now. Somewhere, a bass is playing.")},"b5.tamaki":function*(n){if(n.flag("b5.done")){yield Y("tamaki",...Nt(n,[["\u8A66\u8074\u306F\u81EA\u7531\u3060\u3002\u8CB7\u308F\u306A\u304F\u3066\u3044\u3044\u3002","Listening is free. You don't have to buy."],["\u3053\u3053\u306E\u30EC\u30B3\u30FC\u30C9\u3001\u91DD\u3092\u843D\u3068\u3059\u3068\u3001\u305F\u307E\u306B\u77E5\u3089\u306A\u3044\u591C\u306E\u97F3\u304C\u3059\u308B\u3002","Sometimes, when you drop the needle here, you hear a night you don't know."]]));return}if(n.flag("b5.asked"))yield Y("tamaki","\u3082\u3046\u4E00\u56DE\u3001\u3044\u304F\u304B\u3002","Again?");else{if(!n.flag("b5.knock")){n.set("b5.knock"),yield _e("\u30D8\u30C3\u30C9\u30DB\u30F3\u306E\u4EBA\u306F\u3001\u3053\u3061\u3089\u306B\u6C17\u3065\u3044\u3066\u3044\u306A\u3044\u3002","The person in headphones has not noticed you.");return}yield _e("\u30D8\u30C3\u30C9\u30DB\u30F3\u3092\u3001\u7247\u8033\u3060\u3051\u305A\u3089\u3057\u305F\u3002","They slide one side of the headphones off."),yield Y("tamaki","\u2026\u2026\u3093\u3002\u5BA2\u304B\u3002","\u2026Hm. A customer."),yield Y("tamaki","\u63A2\u3057\u3066\u308B\u66F2\u304C\u3042\u308B\u3002\u9F3B\u6B4C\u306A\u3089\u899A\u3048\u3066\u308B\u3002","I'm looking for a song. I can still hum it."),yield Y("tamaki","\u3053\u306E\u5E97\u306E\u30B8\u30E3\u30B1\u306F\u3001\u305C\u3093\u3076\u4E2D\u306E\u66F2\u306E\u5F62\u3092\u3057\u3066\u308B\u3002\u7DDA\u3092\u898B\u308C\u3070\u3001\u308F\u304B\u308B\u3002","Every sleeve in this shop is drawn in the shape of its song. Read the line and you'll know."),(yield Dt(["\u624B\u4F1D\u3046","I'll help"],["\u66F2\u306E\u5F62\uFF1F","The shape of a song?"]))===1&&(yield Y("tamaki","\u9AD8\u3044\u97F3\u306F\u4E0A\u3001\u4F4E\u3044\u97F3\u306F\u4E0B\u3002\u5DE6\u304B\u3089\u53F3\u3078\u3002\u305D\u308C\u3060\u3051\u3060\u3002","High notes up, low notes down. Left to right. That is all.")),yield Y("tamaki","\u4E09\u66F2\u3002\u4FFA\u304C\u6B4C\u3046\u304B\u3089\u3001\u30B8\u30E3\u30B1\u3092\u9078\u3079\u3002","Three songs. I hum, you pick the sleeve."),n.set("b5.asked")}if(!(yield*xr(n,"b5","listen","tamaki",{1:["\u3061\u304C\u3046\u3002\u4E0A\u304C\u3063\u3066\u3001\u4E0B\u304C\u308B\u3002\u3088\u304F\u8074\u3051\u3002","No. Up, then down. Listen."],2:["\u7DDA\u306E\u3001\u3044\u3061\u3070\u3093\u9AD8\u3044\u3068\u3053\u308D\u3092\u63A2\u305B\u3002\u305D\u3053\u304C\u66F2\u306E\u771F\u3093\u4E2D\u3060\u3002","Find the highest point of the line. That is the heart of the song."],3:["\u2026\u2026\u3044\u3044\u3002\u4FFA\u304C\u63A2\u3059\u3002","\u2026Fine. I will find them."],cancel:["\u3042\u3042\u3002\u3044\u3064\u3067\u3082\u3044\u3044\u3002","Yeah. Any time."]})))return;n.sfx("solve"),yield Y("tamaki","\u2026\u2026\u305D\u308C\u3060\u3002","\u2026That is the one.","smile"),yield Y("tamaki","\u5E97\u306E\u30B9\u30D4\u30FC\u30AB\u30FC\u3067\u3001\u3053\u308C\u304C\u304B\u304B\u3063\u305F\u591C\u304C\u3042\u3063\u305F\u3002\u5E97\u3058\u3085\u3046\u304C\u9ED9\u3063\u305F\u3002\u8AB0\u3082\u3057\u3083\u3079\u3089\u305A\u306B\u3001\u6700\u5F8C\u307E\u3067\u8074\u3044\u305F\u3002","One night this came on the shop speakers. The whole shop went quiet. Nobody said a word till it ended."),yield Y("tamaki","\u3042\u306E\u591C\u304C\u3001\u3044\u3061\u3070\u3093\u597D\u304D\u3060\u3002","That is my favourite night."),(yield Dt(["\u3044\u3044\u591C\u3060\u306D","Sounds like a good night"],["\u306A\u3093\u3066\u66F2\uFF1F","What song is it?"]))===1?yield Y("tamaki","\u77E5\u3089\u306A\u3044\u3002\u8AB0\u3082\u77E5\u3089\u306A\u3044\u3002\u3060\u304B\u3089\u3001\u3044\u3044\u3002","Nobody knows. That's what makes it good.","smile"):yield Y("tamaki","\u3042\u3042\u3002","Yeah.","smile"),yield Y("tamaki","\u793C\u3060\u3002\u3053\u308C\u3001\u30EC\u30B8\u306E\u4E0B\u306B\u843D\u3061\u3066\u305F\u3002","For your trouble. This was under the till."),n.give("flyer"),n.sfx("pickup"),yield _e("\u7834\u308C\u305F\u30C1\u30E9\u30B7\u306E\u534A\u5206\u3092\u53D7\u3051\u53D6\u3063\u305F\u3002\u30D4\u30F3\u30AF\u8272\u3002\u300C\u5348\u524D\u4E09\u6642\u306E\u300D\u3067\u7834\u308C\u3066\u3044\u308B\u3002",'You receive half of a torn flyer. Pink. It is torn after "3 a.m.".'),yield Y("tamaki","\u4E0B\u306F\u3001\u30C1\u30E9\u30B7\u3060\u3089\u3051\u306E\u968E\u6BB5\u3060\u3002\u7247\u5272\u308C\u304C\u3001\u8CBC\u3063\u3066\u3042\u308B\u304B\u3082\u306A\u3002","Downstairs is a stairway full of flyers. The other half might be up on the wall."),yield*Ki(n),n.set("b5.done")},"b5.bins":function*(n){yield _e(...Nt(n,[["\u30EC\u30B3\u30FC\u30C9\u306E\u7BB1\u3002\u624B\u66F8\u304D\u306E\u4ED5\u5207\u308A\u306B\u300C\u3042\u300D\u300C\u304B\u300D\u300C\u3055\u300D\u2026\u2026\u300C\u308F\u304B\u3089\u306A\u3044\u300D\u3002",`Record crates. Handwritten dividers: A, B, C\u2026 "Don't know".`],["\u30B8\u30E3\u30B1\u30C3\u30C8\u306B\u63CF\u304B\u308C\u305F\u7DDA\u3002\u5C71\u3001\u8C37\u3001\u5C71\u3002\u3069\u3093\u306A\u66F2\u306A\u3093\u3060\u308D\u3046\u3002","A line drawn across a sleeve. Peak, valley, peak. What does it sound like?"]]))},"b5.booth":function*(){yield _e("\u8A66\u8074\u6A5F\u3002\u30D8\u30C3\u30C9\u30DB\u30F3\u304B\u3089\u3001\u96E8\u306E\u97F3\u304C\u3059\u308B\u3002","A listening station. Rain is playing in the headphones.")},"b5.poster":function*(){yield _e("\u8272\u3042\u305B\u305F\u30DD\u30B9\u30BF\u30FC\u3002\u300C\u65B0\u8B5C\u5165\u8377\u300D\u3002\u4F55\u5E74\u524D\u306E\u65B0\u8B5C\u3060\u308D\u3046\u3002",'A faded poster: "New releases in!" New in what year?')},"b6.arrive":function*(){yield _e("\u5730\u4E0B\u516D\u968E\u3002\u58C1\u3068\u3044\u3046\u58C1\u306B\u3001\u30C1\u30E9\u30B7\u3002","B6. Flyers on every inch of wall.")},"b6.hana":function*(n){if(n.flag("b6.done")){yield Y("hana",...Nt(n,[["\u30C1\u30E9\u30B7\u3001\u6301\u3063\u3066\u3063\u3066\uFF01 \u2026\u2026\u3042\u3001\u3082\u3046\u6301\u3063\u3066\u308B\u304B\uFF01","Take a flyer! \u2026Oh, you have one!"],["\u4ECA\u591C\u306E\u30E9\u30A4\u30D6\u3001\u307B\u3093\u3068\u306B\u3001\u3044\u3044\u3093\u3060\u304B\u3089\uFF01","Tonight's show is really, really good!"]]),"smile");return}if(!n.flag("b6.asked")){yield Y("hana","\u3053\u3093\u3070\u3093\u306F\u30FC\uFF01 \u30E9\u30A4\u30D6\u3001\u6765\u307E\u305B\u3093\u304B\uFF1F \u4ECA\u591C\u3067\u3059\uFF01","Hiii! Coming to the show? It's tonight!","smile"),yield Y("hana","\u3042\u3001\u305D\u308C\u2026\u2026\u7834\u308C\u305F\u30C1\u30E9\u30B7\uFF1F \u308F\u3001\u3046\u3061\u306E\u3060\uFF01","Oh, is that\u2026 a torn flyer? That's ours!","surprise"),yield Y("hana","\u6B8B\u308A\u306E\u534A\u5206\u3001\u58C1\u306E\u3069\u3053\u304B\u306B\u8CBC\u3063\u3066\u3042\u308B\u306F\u305A\u3002\u3074\u3063\u305F\u308A\u5408\u3063\u305F\u3089\u3001\u4ECA\u591C\u306E\u5165\u5834\u3001\u30BF\u30C0\u306B\u3057\u3061\u3083\u3046\uFF01","The other half should be stuck on a wall somewhere. If it fits perfectly, you get in free tonight!"),(yield Dt(["\u63A2\u3057\u3066\u307F\u308B","I'll look"],["\u4ECA\u591C\u3063\u3066\u3001\u3044\u3064\u306E\uFF1F","Tonight\u2026 which night?"]))===1&&(yield Y("hana","\u3048\u3063\u3002\u4ECA\u591C\u306F\u3001\u4ECA\u591C\u3060\u3088\uFF1F","Huh? Tonight is tonight.","surprise")),yield Y("hana","\u7834\u308C\u76EE\u3068\u3001\u7D75\u3068\u3001\u8272\u3042\u305B\u5177\u5408\u3002\u305C\u3093\u3076\u5408\u3046\u3084\u3064\u3060\u3088\uFF01","The tear, the picture and how faded it is. All three have to match!"),n.set("b6.asked");return}yield Y("hana","\u30C1\u30E9\u30B7\u3092\u8ABF\u3079\u305F\u3089\u3001\u624B\u3082\u3061\u306E\u534A\u5206\u3068\u5408\u308F\u305B\u3066\u307F\u3066\uFF01","Check a flyer and hold your half up to it!")},"b6.flyer":function*(n,e){if(n.flag("b6.done")){yield _e("\u30C1\u30E9\u30B7\u3002\u77E5\u3089\u306A\u3044\u30D0\u30F3\u30C9\u306E\u540D\u524D\u3002","A flyer for a band you do not know.");return}if(!n.flag("b6.asked")){yield _e(...Nt(n,[["\u30C1\u30E9\u30B7\u3002\u77E5\u3089\u306A\u3044\u30D0\u30F3\u30C9\u306E\u540D\u524D\u3070\u304B\u308A\u3002","Flyers. Bands you have never heard of."],["\u300C\u51FA\u6F14\uFF1A\u30AC\u30E9\u30AF\u30BF\u96FB\u6CE2\uFF0F\u3055\u304B\u3055\u307E\u56E3\u5730\u300D",'"Live: Junk Radio / Upside-Down Flats"']]));return}let t=yield zd("flyer",{cand:e});if(t===null)return;if(t==="right"){n.sfx("solve"),yield _e("\u7834\u308C\u76EE\u304C\u3001\u3074\u305F\u308A\u3068\u5408\u3063\u305F\u3002\u300C\u5348\u524D\u4E09\u6642\u306E\u706F\u53F0\u300D\u3002",'The tear lines up perfectly: "THE 3 A.M. LIGHTHOUSE".'),yield Y("hana","\u3074\u3063\u305F\u308A\uFF01 \u306F\u3044\u3001\u5165\u5834\u7121\u6599\uFF01","Perfect fit! Free entry!","smile"),yield Y("hana","\u30D0\u30F3\u30C9\u306E\u540D\u524D\u306F\u300C\u5348\u524D\u4E09\u6642\u306E\u706F\u53F0\u300D\u3002\u4E0B\u3067\u3084\u3063\u3066\u308B\u3088\uFF01",'The band is "The 3 A.M. Lighthouse". They play downstairs!'),yield Y("hana","\u2026\u2026\u305A\u3063\u3068\u3001\u4ECA\u591C\u306A\u3093\u3060\u3051\u3069\u306D\u3002","\u2026It has been tonight for a long time, though."),(yield Dt(["\u305A\u3063\u3068\uFF1F","A long time?"],["\u884C\u3063\u3066\u304F\u308B\u3088","I'll go"]))===0?yield Y("hana","\u3046\u3093\u3002\u4ECA\u591C\u304C\u3044\u3061\u3070\u3093\u3044\u3044\u304B\u3089\u3002\u304A\u5BA2\u3055\u3093\u3001\u3044\u3064\u3082\u5C11\u306A\u3044\u3051\u3069\u3002","Yeah. Tonight is the best night. There are never many people, but.","smile"):yield Y("hana","\u3044\u3063\u3066\u3089\u3063\u3057\u3083\u3044\uFF01","Have fun!","smile"),yield*Ki(n),n.set("b6.done");return}let i=n.fail("b6");i===1?yield _e("\u2026\u2026\u7834\u308C\u76EE\u304C\u5408\u308F\u306A\u3044\u3002","\u2026The tear does not line up."):i===2?yield Y("hana","\u3046\u30FC\u3093\u3001\u3061\u304C\u3046\uFF01 \u4E09\u65E5\u6708\u306E\u9AD8\u3055\u3068\u3001\u8272\u3042\u305B\u5177\u5408\u3082\u898B\u3066\u306D\uFF01","Nope! Check the height of the moon, and how faded it is!"):(n.set("b6.glow"),yield Y("hana","\u3053\u3063\u3061\u3053\u3063\u3061\uFF01 \u968E\u6BB5\u306E\u3044\u3061\u3070\u3093\u4E0B\u3001\u5DE6\u306E\u58C1\uFF01 \u2026\u2026\u5149\u3089\u305B\u3068\u304F\u306D\uFF01","Over here! Bottom of the stairs, left wall! \u2026I'll make it glow for you!","smile"))},"b7.arrive":function*(){yield _e("\u5730\u4E0B\u4E03\u968E\u3002\u30E9\u30A4\u30D6\u30CF\u30A6\u30B9\u3002\u30B9\u30C6\u30FC\u30B8\u306E\u4E0A\u306B\u3001\u8AB0\u3082\u3044\u306A\u3044\u3002","B7. A live house. Nobody on the stage.")},"b7.jin":function*(n){if(n.flag("b7.done")){yield Y("jin",...Nt(n,[["\u8033\u6813\u3001\u3044\u308B\u304B\u3002","Need earplugs?"],["\u2026\u2026\u697D\u5C4B\u306F\u3001\u5965\u3060\u3002","\u2026The green room is at the back."]]));return}if(n.flag("b7.asked")?yield Y("jin","\u2026\u2026\u3082\u3046\u4E00\u56DE\u3002","\u2026Again."):(yield Y("jin","\u2026\u2026\u97F3\u3001\u51FA\u3059\u304B\u3002","\u2026Want to make some noise?"),yield Y("jin","\u30C9\u30E9\u30E0\u304C\u6765\u306A\u3044\u3002\u30EA\u30BA\u30E0\u304C\u306A\u3044\u3068\u3001\u4ECA\u591C\u304C\u59CB\u307E\u3089\u306A\u3044\u3002","The drummer's not here. No rhythm, no show."),yield Y("jin","\u304A\u524D\u3001\u53E9\u3051\u308B\u304B\u3002","Can you play?"),(yield Dt(["\u53E9\u3051\u308B","I can"],["\u7121\u7406\u3060\u3088","No way"]))===1?yield Y("jin","\u30DC\u30BF\u30F3\u4E00\u3064\u3067\u3044\u3044\u3002\u8F2A\u304C\u7DDA\u306B\u6765\u305F\u3089\u3001\u62BC\u305B\u3002","One button. Hit it when the ring reaches the line."):yield Y("jin","\u2026\u2026\u305D\u3046\u304B\u3002","\u2026Good.","smile"),n.set("b7.asked")),!(yield*xr(n,"b7","rhythm","jin",{1:["\u8D70\u308B\u306A\u3002\u8F2A\u304C\u6765\u308B\u524D\u306B\u3001\u62BC\u3059\u306A\u3002","Don't rush. Don't hit before the ring arrives."],2:["\u5C0F\u7BC0\u306E\u56DB\u3064\u3081\u306F\u3001\u4F11\u307F\u3060\u3002\u6570\u3048\u308D\u3002\u3044\u3061\u3001\u306B\u3001\u3055\u3093\u3001\u2026\u2026","The fourth beat is a rest. Count. One, two, three\u2026"],3:["\u2026\u2026\u3044\u3044\u3002\u4FFA\u304C\u53E9\u304F\u3002","\u2026Fine. I will play it."],cancel:["\u3042\u3042\u3002","Yeah."]})))return;n.sfx("solve"),yield Y("jin","\u2026\u2026\u3044\u3044\u3002","\u2026Good.","smile"),yield Y("jin","\u6614\u3001\u30CF\u30A6\u30EA\u30F3\u30B0\u304C\u6B62\u307E\u3089\u306A\u304B\u3063\u305F\u591C\u304C\u3042\u3063\u305F\u3002\u30AD\u30FC\u30F3\u3001\u3063\u3066\u306A\u3002","Once there was a night the feedback would not stop. Eeeee."),yield Y("jin","\u5BA2\u306F\u8033\u3092\u3075\u3055\u3044\u3067\u3001\u3067\u3082\u3001\u8AB0\u3082\u5E30\u3089\u306A\u304B\u3063\u305F\u3002\u3042\u308C\u304C\u3001\u3044\u3061\u3070\u3093\u3044\u3044\u97F3\u3060\u3063\u305F\u3002","People covered their ears, but nobody left. Best sound I ever heard."),(yield Dt(["\u3044\u3044\u591C\u3060\u306D","Sounds like a good night"],["\u5E3D\u5B50\u306E\u4EBA\u3001\u6765\u305F\uFF1F","Did the person in the hat come by?"]))===1?yield Y("jin","\u6765\u305F\u3002\u4E00\u756A\u3046\u3057\u308D\u3067\u3001\u8155\u7D44\u3093\u3067\u8074\u3044\u3066\u305F\u3002\u3044\u3064\u3082\u305D\u3046\u3060\u3002","They did. Stood at the very back with their arms folded. Always does."):yield Y("jin","\u2026\u2026\u3042\u3042\u3002","\u2026Yeah.","smile"),yield Y("jin","\u697D\u5C4B\u306B\u3001\u30DC\u30FC\u30AB\u30EB\u304C\u3044\u308B\u3002\u305A\u3063\u3068\u51FA\u756A\u3092\u5F85\u3063\u3066\u308B\u3002\u6C37\u3092\u6301\u3063\u3066\u308B\u306E\u306F\u3001\u3042\u3044\u3064\u3060\u3002","The singer is in the green room. Been waiting to go on for ages. She has the ice."),yield*Ki(n,"\u697D\u5C4B\u3078\u306E\u6249\u306E\u9375\u304C\u3001\u958B\u304F\u97F3\u304C\u3057\u305F\u3002","The green room door unlocks."),n.set("b7.done")},"b7.amp":function*(){yield _e("\u30A2\u30F3\u30D7\u3002\u96FB\u6E90\u306F\u5165\u3063\u3066\u3044\u306A\u3044\u306E\u306B\u3001\u307B\u3093\u306E\u308A\u6E29\u304B\u3044\u3002","An amp. It is switched off, yet faintly warm.")},"b7.stage":function*(){yield _e("\u5E8A\u306B\u8CBC\u3089\u308C\u305F\u30BB\u30C3\u30C8\u30EA\u30B9\u30C8\u3002\u4E00\u66F2\u76EE\u306E\u3068\u3053\u308D\u3060\u3051\u3001\u7A7A\u767D\u3002","A setlist taped to the stage floor. The first song is blank.")},"b7.bar":function*(){yield _e("\u30C9\u30EA\u30F3\u30AF\u30AB\u30A6\u30F3\u30BF\u30FC\u3002\u30B3\u30C3\u30D7\u304C\u3072\u3068\u3064\u3001\u4F0F\u305B\u3066\u3042\u308B\u3002","The drinks counter. One cup, upside down.")},"b8.arrive":function*(){yield _e("\u5730\u4E0B\u516B\u968E\u3002\u697D\u5C4B\u3002\u93E1\u306E\u307E\u308F\u308A\u306E\u96FB\u7403\u304C\u3001\u534A\u5206\u3060\u3051\u3064\u3044\u3066\u3044\u308B\u3002","B8. The green room. Half the bulbs around the mirror are lit.")},"b8.sae":function*(n){if(n.flag("b8.done")){yield Y("sae",...Nt(n,[["\u4E0B\u306F\u5287\u5834\u306A\u3093\u3060\u3063\u3066\u3002\u304D\u308C\u3044\u306A\u4EBA\u304C\u3044\u3063\u3071\u3044\u3044\u308B\u3088\u3001\u305F\u3076\u3093\u3002","They say there's a theatre down there. Full of beautiful people, probably."],["\u6642\u8A08\u3001\u3061\u3087\u3063\u3068\u52D5\u3044\u305F\uFF1F \u2026\u2026\u6C17\u306E\u305B\u3044\u304B\u3002","Did the clock just move? \u2026Must be me."]]),"smile");return}if(n.flag("b8.asked")?yield Y("sae","\u3082\u3046\u4E00\u56DE\u3001\u3084\u308B\uFF1F","One more round?"):(yield Y("sae","\u2026\u2026\u3042\u3001\u30B9\u30BF\u30C3\u30D5\u3055\u3093\uFF1F \u51FA\u756A\u3001\u307E\u3060\u304B\u306A\u3002","\u2026Oh, are you staff? Is it time for us yet?"),yield Y("sae","\u6642\u8A08\u3001\u6B62\u307E\u3063\u3066\u308B\u3067\u3057\u3087\u3002\u4E8C\u5341\u4E09\u6642\u4E94\u5341\u516B\u5206\u3002\u305A\u3063\u3068\u3001\u3042\u3068\u4E8C\u5206\u3002","The clock has stopped, see? 11:58. Always two minutes to go."),(yield Dt(["\u3082\u3046\u3059\u3050\u3060\u3088","Any minute now"],["\u6642\u8A08\u3001\u76F4\u305D\u3046\u304B","Want me to fix the clock?"]))===0?yield Y("sae","\u3046\u3093\u3002\u2026\u2026\u305A\u3063\u3068\u3001\u3082\u3046\u3059\u3050\u306A\u3093\u3060\u3002","Yeah. \u2026It has been any minute now for a long time.","sad"):yield Y("sae","\u3060\u3081\u3002\u76F4\u3057\u305F\u3089\u3001\u51FA\u756A\u304C\u6765\u3061\u3083\u3046\u3002","No. If you fix it, it'll be time.","surprise"),yield Y("sae","\u306D\u3048\u3001\u7DCA\u5F35\u307B\u3050\u3059\u306E\u3001\u3064\u304D\u3042\u3063\u3066\u3002\u30C8\u30E9\u30F3\u30D7\u306E\u795E\u7D4C\u8870\u5F31\u3002","Hey, help me calm my nerves. A game of Pairs."),n.set("b8.asked")),!(yield*xr(n,"b8","memory","sae",{1:["\u3042\u306F\u306F\u3002\u96C6\u4E2D\u3001\u96C6\u4E2D\u3002","Ha. Focus, focus."],2:["\u3086\u3063\u304F\u308A\u3067\u3044\u3044\u3088\u3002\u3081\u304F\u3063\u305F\u30AB\u30FC\u30C9\u3001\u58F0\u306B\u51FA\u3057\u3066\u899A\u3048\u308B\u3068\u3044\u3044\u3088\u3002","Take your time. Say the cards out loud as you flip them."],3:["\u3044\u3044\u3088\u3001\u308F\u305F\u3057\u3084\u308B\u3002\u2026\u2026\u307B\u3089\u3002\u5168\u90E8\u899A\u3048\u3066\u308B\u306E\u3002\u6BCE\u6669\u3084\u3063\u3066\u308B\u304B\u3089\u3002","Let me. \u2026See? I know them all. I play every night."],cancel:["\u3046\u3093\u3002\u51FA\u756A\u307E\u3067\u3001\u307E\u3060\u3042\u308B\u3057\u3002","Sure. Still time before the show."]})))return;n.sfx("solve"),yield Y("sae","\u3084\u3063\u305F\u3002\u2026\u2026\u624B\u3001\u3075\u308B\u3048\u3066\u306A\u304B\u3063\u305F\u3067\u3057\u3087\u3002","We did it. \u2026My hands weren't shaking, were they?","smile"),yield Y("sae","\u304A\u793C\u3002\u30AF\u30FC\u30E9\u30FC\u30DC\u30C3\u30AF\u30B9\u306E\u6C37\u3002\u6EB6\u3051\u306A\u3044\u306E\u3002\u305A\u3063\u3068\u3001\u4ECA\u591C\u3060\u304B\u3089\u3002","For you. Ice from the cooler box. It never melts. It's always tonight here."),n.give("ice"),n.sfx("pickup"),yield _e("\u6EB6\u3051\u306A\u3044\u6C37\u3092\u624B\u306B\u5165\u308C\u305F\u3002","You got the ice that won't melt."),yield va(.4),n.sfx("slip"),yield _e("\u6CE8\u6587\u7968\u306E\u5B57\u304C\u3001\u307E\u305F\u5897\u3048\u3066\u3044\u308B\u3002\u300C\u6C37\u3082\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u6025\u304C\u306A\u304F\u3066\u3044\u3044\u300D",'More writing on the order slip: "The ice too, thank you. No need to hurry."'),yield Y("sae","\u5E3D\u5B50\u306E\u4EBA\u3082\u306D\u3001\u3053\u3053\u3067\u6C37\u3092\u3082\u3089\u3063\u3066\u3063\u305F\u3002\u300C\u3044\u3064\u3082\u306E\u300D\u306B\u306F\u3001\u3053\u308C\u304C\u3044\u308B\u3093\u3060\u3063\u3066\u3002",'The person in the hat took some ice too. Said "the usual" needs it.'),yield Y("sae","\u308F\u305F\u3057\u306E\u597D\u304D\u306A\u591C\u306F\u3001\u306F\u3058\u3081\u3066\u306E\u30E9\u30A4\u30D6\u306E\u3001\u524D\u306E\u591C\u3002\u6016\u304F\u3066\u3001\u697D\u3057\u307F\u3067\u3001\u7720\u308C\u306A\u304B\u3063\u305F\u3002","My favourite night is the one before my first show. Scared and excited. I could not sleep.","smile"),(yield Dt(["\u51FA\u756A\u3001\u6765\u308B\u3068\u3044\u3044\u306D","I hope your turn comes"],["\u305A\u3063\u3068\u3053\u3053\u306B\u3044\u308B\u306E\uFF1F","Will you stay here forever?"]))===1?(yield Y("sae","\u3046\u3093\u3002\u2026\u2026\u3067\u3082\u3001\u3042\u306A\u305F\u304C\u6765\u305F\u304B\u3089\u3001\u3061\u3087\u3063\u3068\u3060\u3051\u6642\u8A08\u304C\u52D5\u3044\u305F\u6C17\u304C\u3059\u308B\u3002","Yeah. \u2026But since you came, I think the clock moved a little.","smile"),n.sfx("tick")):yield Y("sae","\u3042\u308A\u304C\u3068\u3002\u2026\u2026\u6765\u306A\u304F\u3066\u3082\u3001\u3044\u3044\u3093\u3060\u3051\u3069\u306D\u3002","Thanks. \u2026I don't mind if it never comes, though.","smile"),yield Y("sae","\u305D\u308C\u3068\u3001\u3053\u308C\u3002\u697D\u5C4B\u306E\u58C1\u306B\u66F8\u3044\u3066\u3042\u3063\u305F\u5408\u3044\u8A00\u8449\u3002\u3042\u306A\u305F\u5B9B\u3066\u3060\u3068\u601D\u3046\u3002","And this. It was written on the dressing room wall. I think it's for you."),yield*n.word(1),yield*Ki(n,"\u968E\u6BB5\u3078\u306E\u6249\u304C\u3001\u5C11\u3057\u3060\u3051\u958B\u3044\u305F\u3002","The door to the stairs opens a crack."),n.set("b8.done")},"b8.mirror":function*(){yield _e("\u697D\u5C4B\u306E\u93E1\u3002\u96FB\u7403\u306E\u6570\u3092\u6570\u3048\u308B\u305F\u3073\u306B\u3001\u6570\u304C\u3061\u304C\u3046\u3002","The dressing room mirror. Every time you count the bulbs you get a different number.")},"b8.clock":function*(){yield _e("\u58C1\u306E\u6642\u8A08\u3002\u4E8C\u5341\u4E09\u6642\u4E94\u5341\u516B\u5206\u3067\u6B62\u307E\u3063\u3066\u3044\u308B\u3002","The wall clock. Stopped at 11:58.")},"b8.couch":function*(){yield _e("\u30BD\u30D5\u30A1\u3002\u30AE\u30BF\u30FC\u30B1\u30FC\u30B9\u304C\u3072\u3068\u3064\u3002\u540D\u672D\u306B\u300CO\u300D\u3068\u3060\u3051\u3002",'A sofa with a guitar case on it. The name tag just says "O".')},"b8.end":function*(n){if(!n.solved()){yield*zl.door(n);return}yield _e("\u968E\u6BB5\u306E\u4E0B\u304B\u3089\u3001\u62CD\u624B\u306E\u3088\u3046\u306A\u97F3\u304C\u805E\u3053\u3048\u308B\u3002","From the bottom of the stairs comes a sound like applause."),yield va(.6),n.chapterEnd()}},Fd={b1:n=>n.flag("b1.asked")?(n.flag("tagN")||0)<3?[["\u30BF\u30B0\u306F\u3001\u30E9\u30C3\u30AF\u306E\u7AEF\u3063\u3053\u3084\u93E1\u306E\u307E\u308F\u308A\u3002\u76EE\u7DDA\u3092\u4E0B\u3052\u3066\u307F\u3066\u3002","The tags will be at the ends of racks, or near the mirror. Look low."]]:n.flag("b1.done")?[["\u6249\u306F\u958B\u3044\u305F\u3088\u3002\u5965\u306E\u30B7\u30E3\u30C3\u30BF\u30FC\u306E\u3001\u53F3\u3002","The door is open. At the back, right of the shutter."]]:[["\u30BF\u30B0\u304C\u305D\u308D\u3063\u305F\u306A\u3089\u3001\u30DF\u30C4\u3061\u3083\u3093\u306E\u3068\u3053\u308D\u3078\u3002\u670D\u306F\u3001\u6B63\u9762\u304B\u3089\u898B\u3066\u8003\u3048\u3066\u306D\u3002","Got the tags? Go back to Mitsu. Think of the clothes as seen from the front."]]:[["\u30E9\u30C3\u30AF\u306E\u5965\u306B\u3001\u53E4\u7740\u5C4B\u306E\u5B50\u304C\u3044\u308B\u3002\u30DF\u30C4\u3061\u3083\u3093\u3002\u8A71\u3057\u304B\u3051\u3066\u307F\u3066\u3002","There's a girl who runs the clothes shop behind the racks. Mitsu. Go say hello."]],b2:n=>n.flag("b2.done")?[["\u30B4\u30A6\u3055\u3093\u306E\u30AB\u30EC\u30FC\u3001\u3044\u3044\u306A\u3042\u3002\u2026\u2026\u6249\u306F\u3001\u5C4B\u53F0\u306E\u5965\u3060\u3088\u3002","I'd love some of Gou's curry. \u2026The door is past the stalls."]]:[["\u30B4\u30A6\u3055\u3093\u306F\u5473\u3092\u3088\u304F\u899A\u3048\u3066\u308B\u3002\u8A00\u8449\u3069\u304A\u308A\u306B\u3001\u30B9\u30D1\u30A4\u30B9\u3092\u9078\u3093\u3067\u307F\u3066\u3002","Gou remembers the taste well. Take his words literally."]],b3:n=>n.flag("b3.asked")?n.flag("b3.done")?[["\u5E3D\u5B50\u306E\u304A\u5BA2\u3055\u3093\u3001\u3084\u3063\u3071\u308A\u4E0B\u306B\u884C\u3063\u305F\u3093\u3060\u306D\u3002","So the guest in the hat did go down."]]:[["\u7D2B\u306E\u30B7\u30FC\u30EB\u306F\u3001\u3046\u3061\u306E\u5E97\u306E\u5370\u3002\u7D2B\u306B\u5149\u308B\u3082\u306E\u3092\u63A2\u3057\u3066\u3002\u68DA\u306E\u4E0A\u3082\u3002","Purple stickers are our shop mark. Look for a purple glint. Up high too."]]:[["\u30B7\u30AA\u30EA\u3055\u3093\u306F\u3001\u672C\u306E\u5C71\u306E\u5965\u3002\u58F0\u306F\u5C0F\u3055\u3081\u306B\u306D\u3002","Shiori is deep in the book piles. Keep your voice down."]],b4:n=>n.flag("b4.done")?[["\u30D2\u30DF\u30C4\u306E\u3053\u3068\u3070\u3001\u3082\u3089\u3063\u305F\uFF1F \u30BF\u30A4\u30C8\u30EB\u753B\u9762\u3067\u5165\u308C\u308B\u3068\u3001\u6B21\u304B\u3089\u5730\u4E0B\u4E94\u968E\u304B\u3089\u59CB\u3081\u3089\u308C\u308B\u3002","Did you get the secret words? Enter them on the title screen and you can start from B5."]]:[["\u30DA\u30F3\u3061\u3083\u3093\u306F\u5143\u6C17\u3067\u3057\u3087\u3046\u3002\u30DA\u30FC\u30B8\u306F\u3001\u6642\u8A08\u3092\u898B\u308C\u3070\u4E26\u3076\u306F\u305A\u3002","Pen is a handful, isn't she. The clocks will sort the pages."]],b5:n=>n.flag("b5.asked")?n.flag("b5.done")?[["\u30BF\u30DE\u30AD\u304F\u3093\u304C\u8AB0\u304B\u306B\u7269\u3092\u3042\u3052\u308B\u306A\u3093\u3066\u3001\u3081\u305A\u3089\u3057\u3044\u3002","Tamaki giving something away. That's rare."]]:[["\u30B8\u30E3\u30B1\u306E\u7DDA\u306F\u3001\u5DE6\u304B\u3089\u53F3\u3078\u3002\u9AD8\u3044\u97F3\u307B\u3069\u4E0A\u3002\u97F3\u304C\u805E\u3053\u3048\u306A\u3044\u306A\u3089\u3001\u753B\u9762\u306E\u6CE2\u3092\u898B\u3066\u3002","Read the sleeve lines left to right, higher notes higher. If you have no sound, watch the wave on screen."]]:[["\u30BF\u30DE\u30AD\u304F\u3093\u306F\u3001\u30D8\u30C3\u30C9\u30DB\u30F3\u3092\u3057\u3066\u308B\u3002\u4E8C\u56DE\u304F\u3089\u3044\u3001\u58F0\u3092\u304B\u3051\u3066\u307F\u3066\u3002","Tamaki wears headphones. You may need to try twice."]],b6:n=>n.flag("b6.asked")?n.flag("b6.done")?[["\u5348\u524D\u4E09\u6642\u306E\u706F\u53F0\u2026\u2026\u61D0\u304B\u3057\u3044\u540D\u524D\u3002","The 3 A.M. Lighthouse\u2026 there is a name I have not heard in a while."]]:[["\u7834\u308C\u76EE\u306E\u30AE\u30B6\u30AE\u30B6\u3001\u4E09\u65E5\u6708\u306E\u9AD8\u3055\u3001\u8272\u3042\u305B\u3002\u305C\u3093\u3076\u5408\u3046\u306E\u306F\u4E00\u679A\u3060\u3051\u3002","The jagged tear, the height of the moon, how faded it is. Only one flyer matches all three."]]:[["\u968E\u6BB5\u306B\u3044\u308B\u30CF\u30CA\u3061\u3083\u3093\u306B\u3001\u30C1\u30E9\u30B7\u3092\u898B\u305B\u3066\u3002","Show Hana your flyer. She is on the stairs."]],b7:n=>n.flag("b7.done")?[["\u697D\u5C4B\u306F\u3001\u30B9\u30C6\u30FC\u30B8\u306E\u6A2A\u306E\u6249\u3060\u3088\u3002","The green room is through the door beside the stage."]]:[["\u30B8\u30F3\u3055\u3093\u306FPA\u5353\u3002\u30EA\u30BA\u30E0\u306F\u3001\u56DB\u62CD\u76EE\u304C\u4F11\u307F\u3002\u6570\u3048\u306A\u304C\u3089\u53E9\u304F\u3068\u3044\u3044\u3002","Jin is at the sound desk. The fourth beat rests. Count as you play."]],b8:n=>n.flag("b8.done")?[["\u6C37\u307E\u3067\u3001\u305D\u308D\u3063\u305F\u3093\u3060\u306D\u3002\u2026\u2026\u3042\u308A\u304C\u3068\u3046\u3002\u7D9A\u304D\u306F\u3001\u307E\u305F\u4ECA\u5EA6\u3002","You have the ice now too. \u2026Thank you. The rest can wait for another night."]]:[["\u30B5\u30A8\u3061\u3083\u3093\u306F\u3001\u51FA\u756A\u3092\u5F85\u3063\u3066\u308B\u3002\u2026\u2026\u3064\u304D\u3042\u3063\u3066\u3042\u3052\u3066\u3002","Sae is waiting for her turn. \u2026Keep her company."]]},_r=[{word:"\u307B\u3064\u308C\u3081",floor:"b5",items:["matches","slip","key","glass"],flags:["bar.ok","phone1"],upto:4},{word:"\u306F\u3046\u308A\u3093",floor:"b9",items:["matches","slip","key","glass","ice"],flags:["bar.ok","phone1"],upto:8}],Gd="\u3042\u3044\u3046\u3048\u304A\u304B\u304D\u304F\u3051\u3053\u3055\u3057\u3059\u305B\u305D\u305F\u3061\u3064\u3066\u3068\u306A\u306B\u306C\u306D\u306E\u306F\u3072\u3075\u3078\u307B\u307E\u307F";function Vd(n,e){let t=2166136261^n*97+13;return t=Math.imul(t^e,16777619),t=Math.imul(t^t>>>13,1540483477),(t^t>>>15)&4095}function _h(n,e){let t=n|e<<3|Vd(n,e)<<8,i="";for(let s=0;s<4;s++)i+=Gd[t>>s*5&31];return _r[n].word+i}function Wd(n){let e=(n||"").replace(/\s|　/g,"");if(e.length!==8)return null;let t=_r.findIndex(o=>o.word===e.slice(0,4));if(t<0)return null;let i=0;for(let o=0;o<4;o++){let l=Gd.indexOf(e[4+o]);if(l<0)return null;i|=l<<o*5}let s=i&7,r=i>>3&31,a=i>>8&4095;return s!==t||r>_r[t].upto||a!==Vd(t,r)?null:{cp:t,lost:r}}var yh={\u3044\u3064\u3082\u306E\u3044\u3064\u3082\u306E:["\u30DE\u30B9\u30BF\u30FC\u304C\u3001\u5C11\u3057\u7B11\u3063\u305F\u6C17\u304C\u3057\u305F\u3002","You feel the Master smiled a little."],\u304A\u304B\u308B\u3068\u304A\u304B\u308B\u3068:["\u7D2B\u306E\u30CD\u30AA\u30F3\u304C\u3001\u4E00\u5EA6\u3060\u3051\u307E\u305F\u305F\u3044\u305F\u3002","The purple neon blinks, just once."]};var yr=["street","bar","b1","b2","b3","b4","b5","b6","b7","b8"],ba=["b1","b2","b3","b4","b5","b6","b7","b8"],vr=n=>_n[n]&&_n[n].st||0,Ma=1.6,Xd=.3,o_=2.2,l_=3.6,qd={talk:["\u8A71\u3059","Talk"],look:["\u8ABF\u3079\u308B","Look"],pick:["\u62FE\u3046","Pick up"],door:["\u6249","Door"],enter:["\u5165\u308B","Enter"],phone:["\u5185\u7DDA","Intercom"]},bs=["move","look","use","bag"];function c_(n,e,t,i,s,r){let a=i-e,o=s-t;for(let l of n){let c=l.x0-r,u=l.x1+r,d=l.z0-r,p=l.z1+r,h=0,f=1;if(Math.abs(a)<1e-9){if(e<c||e>u)continue}else{let x=(c-e)/a,m=(u-e)/a;if(x>m&&([x,m]=[m,x]),h=Math.max(h,x),f=Math.min(f,m),h>f)continue}if(Math.abs(o)<1e-9){if(t<d||t>p)continue}else{let x=(d-t)/o,m=(p-t)/o;if(x>m&&([x,m]=[m,x]),h=Math.max(h,x),f=Math.min(f,m),h>f)continue}return!0}return!1}function h_(n,e,t){for(let i=0;i<3;i++)for(let s of n){let r=Math.max(s.x0,Math.min(s.x1,e.x)),a=Math.max(s.z0,Math.min(s.z1,e.z)),o=e.x-r,l=e.z-a,c=o*o+l*l;if(c<t*t)if(c<1e-8){let u=[e.x-s.x0,s.x1-e.x,e.z-s.z0,s.z1-e.z],d=Math.min(...u),p=u.indexOf(d);p===0?e.x=s.x0-t:p===1?e.x=s.x1+t:p===2?e.z=s.z0-t:e.z=s.z1+t}else{let u=Math.sqrt(c);e.x=r+o/u*t,e.z=a+l/u*t}}}function Yd({scene:n,camera:e,sfx:t,ui:i,lang:s,lowSpec:r=!1,seed:a=1,storage:o}){let l="baroccult",c=o||(typeof localStorage!="undefined"?localStorage:null),u=R=>R?R[s()==="ja"?0:1]:"",d=a>>>0||1,p=()=>(d=Math.imul(d^d>>>15,2246822519)+2654435769|0,d^=d>>>13,(d>>>0)%1e5/1e5),h={mode:"title",floor:"street",pos:{x:0,z:0},yaw:0,pitch:0,bob:0,time:0,items:new Set,flags:{},fails:{},lost:new Set,picked:new Set,solved:new Set,calls:0,tut:null,glitch:0,fade:0,stairsT:0,counter:""},f=null,x=null,m=null,g=null,y=0,w=!1,b=null,E={move:0,look:0},T=0,_=new Xr(8425648,2103320,.5);n.add(_),n.fog=new Dr(0,4,30),n.background=new Pe(0);let S=r?260:600,U=new vt,C=new Float32Array(S*6);U.setAttribute("position",new wn(C,3));let N=new kr(U,new Zs({color:10135752,transparent:!0,opacity:.35,depthWrite:!1}));N.frustumCulled=!1,N.visible=!1,n.add(N);let O=Array.from({length:S},()=>({x:(Math.random()-.5)*16,y:Math.random()*9,z:(Math.random()-.5)*16,v:7+Math.random()*3})),H=(()=>{if(typeof document=="undefined")return null;let R=document.createElement("canvas");R.width=R.height=32;let D=R.getContext("2d"),Z=D.createRadialGradient(16,16,0,16,16,16);return Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=Z,D.fillRect(0,0,32,32),new hs(R)})(),I=r?60:140,W=new vt,$=new Float32Array(I*3);W.setAttribute("position",new wn($,3));let X=new Js(W,new cs({color:16771264,size:.035,map:H,transparent:!0,opacity:.5,depthWrite:!1,blending:wi}));X.frustumCulled=!1,n.add(X);let ae=26,q=new vt,re=new Float32Array(ae*3);q.setAttribute("position",new wn(re,3));let le=new Js(q,new cs({color:16777215,size:.45,map:H,transparent:!0,opacity:.14,depthWrite:!1}));le.frustumCulled=!1,le.visible=!1,n.add(le);let Ce=Array.from({length:ae},(R,D)=>({t:D/ae*3,dx:0,dz:0}));function ze(R){R.traverse(D=>{D.geometry&&!D.geometry.userData.keep&&D.geometry.dispose(),D.material&&(Array.isArray(D.material)?D.material:[D.material]).forEach(ee=>{ee.map&&ee.map.userData&&ee.map.userData.own&&ee.map.dispose(),ee.dispose()})})}function te(R,D){if(f&&(n.remove(f.group),ze(f.group)),f=kd(R,r,D),r&&f.lights.length>7){let Z=f.lights.filter(ee=>!ee.isSpotLight).sort((ee,J)=>J.intensity-ee.intensity).slice(0,7);f.lights.forEach(ee=>{!ee.isSpotLight&&!Z.includes(ee)?ee.visible=!1:ee.isSpotLight||(ee.intensity*=1.15)})}n.add(f.group),n.fog.color.setHex(f.fog.col),n.fog.near=f.fog.near,n.fog.far=f.fog.far,n.background.setHex(f.bg||f.fog.col),f.amb&&(_.color.setHex(f.amb[0]),_.groundColor.setHex(f.amb[1]),_.intensity=f.amb[2]),N.visible=!!f.rain,le.visible=!!f.steam;for(let Z=0;Z<I;Z++)$[Z*3]=f.spawn.x+(Math.random()-.5)*14,$[Z*3+1]=Math.random()*3,$[Z*3+2]=f.spawn.z+(Math.random()-.5)*14;X.material.color.setHex(R==="street"?8425648:vr(R)===2?13682943:16771264),f.hat&&h.flags["hat."+R]&&(f.hat.obj.visible=!1),f.cat&&(f.cat.userData.t0=0)}function ge(R,D=!0){h.floor=R,te(R),h.pos.x=f.spawn.x,h.pos.z=f.spawn.z,h.yaw=f.spawn.yaw,h.pitch=-.05,h.mode="walk",h.counter=u(_n[R].n),A(),i.toast&&i.toast(u(_n[R].n),u(_n[R].sub));let Z=vr(R);Z&&!h.flags["st"+Z]&&(h.flags["st"+Z]=!0,i.stratum&&i.stratum(u(Hd[Z]))),(ba.includes(R)||R==="bar")&&Ne(),D&&zl[R+".arrive"]&&tt(R+".arrive")}function we(){return{v:1,floor:h.floor,items:[...h.items],flags:h.flags,fails:h.fails,lost:[...h.lost],picked:[...h.picked],solved:[...h.solved],time:h.time,calls:h.calls}}function Ne(){if(c)try{c.setItem(l+".save",JSON.stringify(we()))}catch{}}function be(){if(!c)return null;try{let R=JSON.parse(c.getItem(l+".save")||"null");return R&&R.v===1&&yr.includes(R.floor)?R:null}catch{return null}}function Ve(R){h.items=new Set(R.items),h.flags={...R.flags},h.fails={...R.fails},h.lost=new Set(R.lost),h.picked=new Set(R.picked),h.solved=new Set(R.solved),h.time=R.time||0,h.calls=R.calls||0}function xt(){h.items=new Set,h.flags={},h.fails={},h.lost=new Set,h.picked=new Set,h.solved=new Set,h.time=0,h.calls=0,h.tut=null,m=null,g=null,y=0,w=!1,b=null}let Ie={flag:R=>h.flags[R],set:(R,D=!0)=>{h.flags[R]=D},give:R=>{h.items.has(R)||(h.items.add(R),i.toast&&i.toast(s()==="ja"?"\u30D0\u30C3\u30B0\u306B\u5165\u308C\u305F":"Into the bag",u([vs[R].ja,vs[R].en]))),A()},take:R=>{h.items.delete(R),A()},sfx:R=>{t&&t.play&&t.play(R)},go:R=>{g={go:R}},down:()=>{g={down:!0}},open:()=>{h.solved.add(h.floor)},solved:()=>h.solved.has(h.floor),fail:R=>h.fails[R]=(h.fails[R]||0)+1,rand:R=>Math.floor(p()*R),floor:()=>h.floor,lostHere:()=>h.lost.has(h.floor),chapterEnd:()=>{g={end:!0}},*word(R){let D=_h(R,h.lost.size);h.flags["word"+R]=D,Ie.sfx("slip"),yield{t:"mini",kind:"word",data:{word:D,cp:R,floor:_r[R].floor}}}};function tt(R,D){let Z=zl[R];Z&&(m=Z(Ie,D),h.mode="talk",i.prompt&&i.prompt(null),We(void 0))}function at(R){m=R,h.mode="talk",i.prompt&&i.prompt(null),We(void 0)}function We(R){w=!1;let D;try{D=m.next(R)}catch(ee){console.error(ee),D={done:!0}}if(D.done){Ut();return}let Z=D.value;if(Z.t==="say"){let ee=gh[Z.who]||gh[""];b=Z.who&&f.people[Z.who]?Z.who:Z.who==="phone"?"phone":null,h.face=Z.face||"",i.say({who:Z.who,name:u([ee.ja,ee.en]),col:ee.col,voice:ee.voice,text:u([Z.ja,Z.en])}),w=!0,Z.who&&Z.who!=="phone"&&(h.lines=(h.lines||0)+1);return}if(Z.t==="choose"){i.choose(Z.opts.map(ee=>u(ee)),ee=>{h.mode==="talk"&&We(ee)});return}if(Z.t==="mini"){h.mode="mini",i.say(null),i.mini(Z.kind,Z.data,ee=>{h.mode="talk",We(ee)});return}if(Z.t==="wait"){i.say(null),y=Z.s;return}We(void 0)}function Ut(){m=null,b=null,h.face="",i.say(null),h.mode="walk";let R=g;if(g=null,!R){A();return}if(R.go){ct(()=>ge(R.go));return}if(R.down){vn();return}R.end&&k()}let _t=null,Gt=0;function ct(R){h.mode="fade",i.fade(!0),_t=R,Gt=.65}let nn="",Mt="";function vn(){let R=yr.indexOf(h.floor),D=yr[R+1];D&&(nn=h.floor,Mt=D,ct(()=>{te("stairs",{from:vr(nn),to:vr(Mt),label:u(_n[D].n)}),h.mode="stairs",h.stairsT=0,h.yaw=0,h.pitch=-.32,h.counter=u(_n[nn].n),A(),Ie.sfx("door")}))}let bn=4.4;function Mn(R,D){h.stairsT+=R;let Z=Math.min(1,h.stairsT/bn),ee=f.path,he=-.6+(Z<.12?Z/.12*.06:Z>.9?.94+(Z-.9)/.1*.06:.06+(Z-.12)/.78*.88)*(ee.len+.8),ve=Math.max(0,Math.min(ee.y0,ee.y0-he/ee.run*ee.rise)),ce=Math.floor(he/ee.run);ce!==h.lastStep&&he>0&&he<ee.len&&(h.lastStep=ce,Ie.sfx("step")),e.position.set(Math.sin(h.stairsT*3.4)*.03,ve+Ma+Math.abs(Math.sin(h.stairsT*6.8))*.04,-he),h.pitch+=(-.3+Z*.2-h.pitch)*Math.min(1,R*2),e.rotation.set(h.pitch,h.yaw+Math.sin(h.stairsT*.7)*.04,0,"YXZ");let Oe=nn==="b6",Xe=u(_n[nn].n);Z>.45&&(Xe=u(_n[Mt].n)),Oe&&Z>.4&&Z<.7?(Xe=Math.floor(h.stairsT*14)%3?"B?":"B"+(6+Math.floor(p()*9)),h.glitch=.7):h.glitch=Math.max(0,h.glitch-R*2),Xe!==h.counter&&(h.counter=Xe,A(),Oe&&Z<.7||Ie.sfx("tick")),(Z>=1||D.use)&&(h.glitch=0,h.mode="fade",ct(()=>ge(Mt)))}function k(){h.mode="end";try{c&&c.setItem(l+".ch1","1")}catch{}let R=h.flags.word1||_h(1,h.lost.size);Ne(),i.chapterEnd({time:h.time,lost:h.lost.size,calls:h.calls,word:R})}let An=R=>new B(R.x,R.y,R.z);function ht(R){return R.id==="lost"?!h.lost.has(h.floor):R.kind==="pick"&&h.picked.has(h.floor+"."+R.id)?!1:R.show?!!R.show(h):!0}let ot=new B;function ye(){e.getWorldDirection(ot);let R=null,D=1/0,Z=e.position.x,ee=e.position.y,J=e.position.z;for(let he of f.targets){if(!ht(he))continue;let ve=he.x-Z,ce=he.y-ee,Oe=he.z-J,Xe=Math.hypot(ve,ce,Oe),ft=Math.hypot(ve,Oe),Zt=he.reach||(he.kind==="talk"?2.7:2.4);if(ft>Zt)continue;let Sn=(ve*ot.x+ce*ot.y+Oe*ot.z)/Math.max(Xe,1e-4),Pi=Math.acos(Math.max(-1,Math.min(1,Sn))),ni=Math.atan((he.r||.35)/Math.max(Xe,.3))+.1;if(Pi>ni)continue;if(ft>.6){let It=Math.max(0,(ft-.45)/ft);if(c_(f.walls.filter(Un=>(Un.h||3)>1.25),Z,J,Z+ve*It,J+Oe*It,-.02))continue}let Cn=Pi/ni+Xe*.05;Cn<D&&(D=Cn,R=he)}return R}function wt(R){if(h.tut&&bs[h.tut.i]==="use"&&Le(),R.id==="lost"){h.lost.add(h.floor),Ie.sfx("pickup"),A();let D=Fl[h.floor],Z=h.lost.size;at((function*(){yield _e(...D.line),yield _e(`\u843D\u3068\u3057\u7269\u3092\u62FE\u3063\u305F\u3002\uFF08${Z}/${ba.length}\uFF09`,`Lost things found: ${Z}/${ba.length}`)})());return}R.kind==="pick"&&h.picked.add(h.floor+"."+R.id),R.kind==="phone"&&h.calls++,tt(R.script,R.arg)}function Le(){h.tut.i++,h.tut.i>=bs.length?(h.tut.k="done",T=3.2,h.flags.tutDone=!0):h.tut.k=bs[h.tut.i],Ie.sfx("ding"),A()}function ke(){h.tut&&(h.tut=null,h.flags.tutDone=!0,A())}function A(){i.hud&&i.hud({floor:h.counter,sub:_n[h.floor]&&h.mode!=="stairs"?u(_n[h.floor].sub):"",tut:h.tut?{k:h.tut.k,i:Math.min(h.tut.i,bs.length),n:bs.length}:null,items:h.items.size,lost:h.lost.size,mode:h.mode})}function v(R){let D=f.hat;if(!D||!D.obj.visible)return;let Z=Math.hypot(h.pos.x-D.obj.position.x,h.pos.z-D.obj.position.z);if(D.state==="wait"&&Z<6.5&&h.mode==="walk"&&(D.state="go",D.t=0),D.state==="go"){D.t+=R;let ee=D.ex-D.obj.position.x,J=D.ez-D.obj.position.z,he=Math.hypot(ee,J);if(he>.05){let ve=Math.min(he,1.1*R);D.obj.position.x+=ee/he*ve,D.obj.position.z+=J/he*ve,D.obj.rotation.y=Math.atan2(-ee,-J)}(he<.3||D.t>1.4)&&(D.a=Math.max(0,D.a-R*.9),D.obj.userData.mat.opacity=D.a,D.a<=0&&(D.obj.visible=!1,h.flags["hat."+h.floor]=!0,h.flags.hatSeen=(h.flags.hatSeen||0)+1)),D.obj.position.y=Math.abs(Math.sin(D.t*5))*.02}}let z={glitch:0,fade:0,st:0,talk:0},oe=0,se=0;function ue(R,D={}){oe+=R;let Z=h.mode;if((h.mode==="walk"||h.mode==="talk"||h.mode==="mini")&&(h.time+=R),h.mode==="fade"&&_t&&(Gt-=R,Gt<=0)){let ee=_t;_t=null,ee(),i.fade(!1)}if(h.mode==="stairs"&&Mn(R,D),h.mode==="walk"){h.yaw-=D.dYaw||0,h.pitch-=D.dPitch||0,h.pitch=Math.max(-1.25,Math.min(1.2,h.pitch));let ee=D.mx||0,J=D.mz||0,he=Math.min(1,Math.hypot(ee,J));if(he>.01){let ve=(D.run?l_:o_)*he,ce=-Math.sin(h.yaw),Oe=-Math.cos(h.yaw),Xe=Math.cos(h.yaw),ft=-Math.sin(h.yaw),Zt=Math.hypot(ee,J),Sn=(ce*J+Xe*ee)/Zt*ve,Pi=(Oe*J+ft*ee)/Zt*ve,ni=h.pos.x,Cn=h.pos.z;h.pos.x+=Sn*R,h.pos.z+=Pi*R,h_(f.walls,h.pos,Xd);let It=Math.hypot(h.pos.x-ni,h.pos.z-Cn);h.bob+=It*2.6,se+=It,se>(D.run?.85:.7)&&(se=0,Ie.sfx("step")),h.tut&&h.tut.k==="move"&&(E.move+=It,E.move>2&&Le())}h.tut&&h.tut.k==="look"&&(E.look+=Math.abs(D.dYaw||0)+Math.abs(D.dPitch||0),E.look>.9&&Le()),h.tut&&h.tut.k==="done"&&(T-=R,T<=0&&(h.tut=null,A()));for(let ve of f.triggers)if(!(ve.once&&h.flags[ve.once]||ve.unless&&h.flags[ve.unless])&&Math.hypot(h.pos.x-ve.x,h.pos.z-ve.z)<ve.r){ve.once&&(h.flags[ve.once]=!0),tt(ve.script);break}}if(h.mode==="walk"||h.mode==="talk"||h.mode==="mini"){if(e.position.set(h.pos.x,Ma+Math.sin(h.bob)*.035,h.pos.z),h.mode!=="walk"&&b&&b!=="phone"){let ee=f.people[b],J=ee.x-h.pos.x,he=ee.z-h.pos.z,ve=ee.headY-.08-Ma,ce=Math.atan2(-J,-he),Oe=Math.atan2(ve,Math.hypot(J,he)),Xe=ce-h.yaw;Xe=Math.atan2(Math.sin(Xe),Math.cos(Xe)),h.yaw+=Xe*Math.min(1,R*3),h.pitch+=(Oe-h.pitch)*Math.min(1,R*3)}e.rotation.set(h.pitch,h.yaw,Math.sin(h.bob*.5)*.004,"YXZ"),e.updateMatrixWorld()}if(h.mode==="talk"&&(y>0?(y-=R,y<=0&&(y=0,We(void 0))):D.use&&w&&(i.typing&&i.typing()?i.finishTyping():We(void 0))),h.mode==="walk"&&(x=ye(),i.prompt&&i.prompt(x?u(qd[x.kind]||qd.look):null,x?x.kind:null),D.use&&x&&Z==="walk"&&wt(x)),f){for(let ee in f.people){let J=f.people[ee],he=J.obj,ve=h.pos.x-J.x,ce=h.pos.z-J.z,Oe=Math.hypot(ve,ce)<4.2&&h.mode!=="stairs",Xe=Math.atan2(-ve,-ce),ft=Oe?Xe-he.rotation.y:0;ft=Math.atan2(Math.sin(ft),Math.cos(ft)),Ud(he,oe,R,{talk:b===ee&&i.typing&&i.typing(),face:b===ee?h.face:"",lookYaw:ft,lookPitch:Oe?.08:0,sit:J.sit,armsL:J.arms?J.arms[0]:void 0,armsR:J.arms?J.arms[1]:void 0})}f.cat&&ph(f.cat,oe),f.update&&f.update(oe,R,h),v(R);for(let ee of f.targets)ee.mesh&&ee.kind==="pick"&&(ee.mesh.visible=ee.id==="lost"?!h.lost.has(h.floor):!h.picked.has(h.floor+"."+ee.id))}fe(R),z.glitch=h.glitch,z.st=vr(h.floor),z.talk=h.mode==="talk"||h.mode==="mini"?1:0,t&&t.update&&t.update({mode:h.mode,floor:h.mode==="stairs"?"stairs":h.floor,sound:f?f.sound:"",st:vr(h.floor),hatNear:f&&f.hat&&f.hat.obj.visible?Math.hypot(h.pos.x-f.hat.obj.position.x,h.pos.z-f.hat.obj.position.z):99})}function fe(R){if(N.visible){let D=e.position.x,Z=e.position.z;for(let ee=0;ee<S;ee++){let J=O[ee];J.y-=J.v*R,J.y<0&&(J.y=8+Math.random(),J.x=(Math.random()-.5)*16,J.z=(Math.random()-.5)*16);let he=D+J.x,ve=Z+J.z,ce=ee*6;C[ce]=he,C[ce+1]=J.y,C[ce+2]=ve,C[ce+3]=he+.02,C[ce+4]=J.y+.35,C[ce+5]=ve}U.attributes.position.needsUpdate=!0}for(let D=0;D<I;D++)$[D*3+1]+=Math.sin(oe*.3+D)*.0015,$[D*3]+=Math.cos(oe*.2+D*1.7)*.001;if(W.attributes.position.needsUpdate=!0,le.visible&&f.steam){for(let D=0;D<ae;D++){let Z=Ce[D];Z.t+=R,Z.t>3&&(Z.t=0,Z.dx=(Math.random()-.5)*.2,Z.dz=(Math.random()-.5)*.2),re[D*3]=f.steam.x+Z.dx+Math.sin(Z.t*2+D)*.06*Z.t,re[D*3+1]=f.steam.y+Z.t*.45,re[D*3+2]=f.steam.z+Z.dz}q.attributes.position.needsUpdate=!0}}function j(R){oe+=R,(!f||h.floor!=="street")&&(h.floor="street",te("street"));let D=oe*.05;e.position.set(Math.sin(D)*.6,1.7,7.5-Math.sin(D*.7)*1.5),e.rotation.set(.06,.3+Math.sin(D)*.06,0,"YXZ"),f.update&&f.update(oe,R,h),f.cat&&ph(f.cat,oe),fe(R),t&&t.update&&t.update({mode:"title",floor:"street",sound:"street",st:0,hatNear:99})}function ne(){xt();try{c&&c.removeItem(l+".save")}catch{}h.tut={i:0,k:bs[0]},E.move=0,E.look=0,ge("street")}function de(){let R=be();return R?(xt(),Ve(R),ge(R.floor,!1),!0):!1}function P(R){let D=_r[R.cp];if(!yr.includes(D.floor))return{later:!0};xt(),D.items.forEach(ee=>h.items.add(ee)),D.flags.forEach(ee=>{h.flags[ee]=!0}),h.flags.tutDone=!0;for(let ee=0;ee<R.lost;ee++)h.lost.add(ba[ee]);let Z=yr.indexOf(D.floor);return yr.slice(0,Z).forEach(ee=>h.solved.add(ee)),ge(D.floor),{ok:!0}}function ie(){h.tut&&bs[h.tut.i]==="bag"&&Le();let R={items:h.items,flags:h.flags};return{items:[...h.items].map(D=>({key:D,icon:vs[D].icon,name:u([vs[D].ja,vs[D].en]),note:u(vs[D].note(R))})),lost:ba.map(D=>({floor:D,got:h.lost.has(D),name:h.lost.has(D)?u([Fl[D].ja,Fl[D].en]):"\uFF1F\uFF1F\uFF1F"})),words:[0,1].filter(D=>h.flags["word"+D]).map(D=>h.flags["word"+D])}}function K(R,D,Z,ee){let J=f.walls,he=.25,ve=Xd+.04,ce=1/0,Oe=-1/0,Xe=1/0,ft=-1/0;for(let ut of J)ut.x1-ut.x0<30&&(ce=Math.min(ce,ut.x0),Oe=Math.max(Oe,ut.x1)),ut.z1-ut.z0<40&&(Xe=Math.min(Xe,ut.z0),ft=Math.max(ft,ut.z1));ce=Math.max(ce,Math.min(R,Z)-12),Oe=Math.min(Oe,Math.max(R,Z)+12),Xe=Math.max(Xe,Math.min(D,ee)-22),ft=Math.min(ft,Math.max(D,ee)+22);let Zt=Math.ceil((Oe-ce)/he),Sn=Math.ceil((ft-Xe)/he),Pi=(ut,At)=>{let Vn=ce+(ut+.5)*he,dn=Xe+(At+.5)*he;for(let M of J)if(Vn>M.x0-ve&&Vn<M.x1+ve&&dn>M.z0-ve&&dn<M.z1+ve)return!1;return!0},ni=(ut,At)=>[Math.max(0,Math.min(Zt-1,Math.floor((ut-ce)/he))),Math.max(0,Math.min(Sn-1,Math.floor((At-Xe)/he)))],[Cn,It]=ni(R,D),[Un,hi]=ni(Z,ee),Vt=(ut,At)=>At*Zt+ut,ui=new Float64Array(Zt*Sn).fill(1/0),Es=new Int32Array(Zt*Sn).fill(-1),di=new Uint8Array(Zt*Sn);for(let ut=0;ut<Sn;ut++)for(let At=0;At<Zt;At++)di[Vt(At,ut)]=Pi(At,ut)?1:0;di[Vt(Cn,It)]=1,di[Vt(Un,hi)]=1;let On=[[0,Cn,It]];ui[Vt(Cn,It)]=0;let Xl=(ut,At)=>Math.hypot(ut-Un,At-hi);for(;On.length;){let ut=0;for(let dn=1;dn<On.length;dn++)On[dn][0]<On[ut][0]&&(ut=dn);let[,At,Vn]=On.splice(ut,1)[0];if(At===Un&&Vn===hi)break;for(let[dn,M]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let L=At+dn,V=Vn+M;if(L<0||V<0||L>=Zt||V>=Sn||!di[Vt(L,V)]||dn&&M&&(!di[Vt(At+dn,Vn)]||!di[Vt(At,Vn+M)]))continue;let F=ui[Vt(At,Vn)]+Math.hypot(dn,M);F<ui[Vt(L,V)]&&(ui[Vt(L,V)]=F,Es[Vt(L,V)]=Vt(At,Vn),On.push([F+Xl(L,V),L,V]))}}if(Es[Vt(Un,hi)]<0&&!(Cn===Un&&It===hi))return null;let As=[],fi=Vt(Un,hi);for(;fi>=0&&fi!==Vt(Cn,It);)As.unshift({x:ce+(fi%Zt+.5)*he,z:Xe+(Math.floor(fi/Zt)+.5)*he}),fi=Es[fi];return As.push({x:Z,z:ee}),As}return{S:h,step:ue,titleView:j,newGame:ne,continueGame:de,fromWord:P,hasSave:()=>!!be(),bag:ie,skipTut:ke,debug:{S:h,D:Ie,floor:()=>f,targets:()=>f.targets.filter(ht),aimed:()=>x,findPath:K,aim(R,D,Z){let ee=R-h.pos.x,J=Z-h.pos.z;h.yaw=Math.atan2(-ee,-J),h.pitch=Math.atan2(D-Ma,Math.hypot(ee,J)),e.position.set(h.pos.x,Ma,h.pos.z),e.rotation.set(h.pitch,h.yaw,0,"YXZ"),e.updateMatrixWorld()},busy:()=>h.mode!=="walk",waitingUse:()=>w,enter:(R,D=!1)=>ge(R,D),activate:R=>wt(R),endTalk:()=>{m=null,h.mode="walk",i.say&&i.say(null)}},look:()=>z,hud:A,pass:()=>{h.mode==="talk"&&w&&(i.typing&&i.typing()?i.finishTyping():We(void 0))}}}var u_=(n,e=document)=>e.querySelector(n),Ye=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i},$d=n=>{let e=n.slice();for(let t=e.length-1;t>0;t--){let i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e},Rt={ok:["\u6C7A\u5B9A","OK"],later:["\u3042\u3068\u3067","Later"],again:["\u3082\u3046\u4E00\u5EA6\u304D\u304F","Play again"],fit:["\u5408\u308F\u305B\u3066\u307F\u308B","Hold them together"],back:["\u3082\u3069\u308B","Back"],pot:["\u934B\u306B\u5165\u308C\u308B","Into the pot"],got:["\u899A\u3048\u305F","Got it"],hit:["\u305F\u305F\u304F","HIT"],start:["\u306F\u3058\u3081\u308B","Start"],misses:["\u30DF\u30B9","Misses"],round:["\u66F2","Song"],yours:["\u624B\u3082\u3061\u306E\u534A\u5206","Your half"],wall:["\u58C1\u306E\u30C1\u30E9\u30B7","On the wall"],wordTitle:["\u30D2\u30DF\u30C4\u306E\u3053\u3068\u3070","Secret words"],wordHelp:["\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u306E\u300C\u30D2\u30DF\u30C4\u306E\u3053\u3068\u3070\u300D\u306B\u5165\u308C\u308B\u3068\u3001\u3053\u3053\u304B\u3089\u7D9A\u304D\u3092\u904A\u3079\u307E\u3059\u3002",'Enter these on the title screen under "Secret words" to carry on from here.'],wordNext:["\u6B21\u306E\u884C\u304D\u5148\uFF1A","Starts at: "],front:["\u524D","front"],backSide:["\u3046\u3057\u308D","back"],listen:["\u304D\u3044\u3066\u3044\u308B\u2026","Listening\u2026"],tapPage:["\u30DA\u30FC\u30B8\u3092\u30BF\u30C3\u30D7","Tap a page"],great:["\u3044\u3044\u30EA\u30BA\u30E0\uFF01","Nice rhythm!"],miss:["\u305A\u308C\u305F\u2026","Off beat\u2026"]};function Zd(n,e,t,i){let s=g=>g[t.lang()==="ja"?0:1],r=u_("#mini");r.innerHTML="",r.className="show k-"+n;let a=Ye("div","mcard");r.appendChild(a);let o=e&&e.title?e:xh[n];o&&o.title&&(a.appendChild(Ye("h3",null,s(o.title))),a.appendChild(Ye("p","mhelp",s(o.help))));let l=Ye("div","mbody");a.appendChild(l);let c=Ye("div","mfoot");a.appendChild(c);let u=!1,d=[],p=(g,y=0)=>{u||(u=!0,setTimeout(()=>{d.forEach(w=>w()),r.className="",r.innerHTML="",i(g)},y))},h=(g,y,w)=>{let b=Ye("button",y,g);return b.addEventListener("click",E=>{E.stopPropagation(),t.sfx&&t.sfx.play("click"),w()}),c.appendChild(b),b},f=()=>h(s(Rt.later),"ghost",()=>p(null)),x=(g,y)=>{let w=Ye("div","mflash "+(g?"ok":"ng"),y||(g?"\u25EF":"\xD7"));a.appendChild(w),t.sfx&&t.sfx.play(g?"good":"bad")},m=f_[n];if(!m){p(!0);return}m({D:o,body:l,foot:c,card:a,btn:h,later:f,finish:p,flash:x,T:s,ctx:t,data:e,onCleanup:g=>d.push(g)})}function d_(n,e){let t=n.col,i="#2a1a14",s="";if(n.type==="jacket"){s+=`<path d="M30 20 L50 14 L60 22 L70 14 L90 20 L110 46 L98 54 L90 44 L90 108 L30 108 L30 44 L22 54 L10 46 Z" fill="${t}" stroke="${i}" stroke-width="2"/>`,s+=`<path d="M50 14 L60 40 L70 14" fill="none" stroke="${i}" stroke-width="2"/><line x1="60" y1="40" x2="60" y2="108" stroke="${i}" stroke-width="2"/>`;let a=n.fray==="R"?104:16;s+=`<g stroke="#f4ecd8" stroke-width="2.4">${[0,1,2].map(o=>`<line x1="${a-4+o*4}" y1="${50+o}" x2="${a-6+o*4}" y2="${58+o*2}"/>`).join("")}</g>`}else if(n.type==="shirt"){s+=`<path d="M34 18 L52 12 L60 18 L68 12 L86 18 L106 40 L96 50 L86 40 L86 108 L34 108 L34 40 L24 50 L14 40 Z" fill="${t}" stroke="${i}" stroke-width="2"/>`,s+=`<path d="M52 12 L60 26 L68 12" fill="#f4ecd8" stroke="${i}" stroke-width="2"/><line x1="60" y1="26" x2="60" y2="108" stroke="${i}" stroke-width="1.5"/>`;for(let a=0;a<n.buttons;a++)s+=`<circle cx="64" cy="${36+a*14}" r="3.4" fill="#f4ecd8" stroke="${i}"/>`}else{let a=n.star==="back";s+=`<path d="M32 20 L50 14 Q60 ${a?16:24} 70 14 L88 20 L108 52 L96 58 L88 46 L88 106 L32 106 L32 46 L24 58 L12 52 Z" fill="${t}" stroke="${i}" stroke-width="2"/>`,s+='<rect x="32" y="98" width="56" height="8" fill="rgba(0,0,0,0.15)"/>';let o=(l,c,u)=>{let d="";for(let p=0;p<10;p++){let h=-Math.PI/2+p*Math.PI/5,f=p%2?u*.45:u;d+=`${p?"L":"M"}${(l+Math.cos(h)*f).toFixed(1)} ${(c+Math.sin(h)*f).toFixed(1)}`}return`<path d="${d}Z" fill="#f4ecd8" stroke="${i}" stroke-width="1.5"/>`};s+=a?o(60,58,18):o(74,42,8)}let r=n.star==="back"?e(Rt.backSide):e(Rt.front);return`<svg viewBox="0 0 120 124" aria-hidden="true">${s}<text x="60" y="121" text-anchor="middle" font-size="11" fill="#d8c8b0">${r}</text></svg>`}var f_={match({D:n,body:e,btn:t,later:i,finish:s,flash:r,T:a,ctx:o}){let l={},c=null,u=Ye("div","tags"),d=Ye("div","garments");e.append(u,d);let p=n.tags.map(m=>{let g=Ye("button","tag");return g.innerHTML=`<b>${m.id}</b><span></span>`,g.querySelector("span").textContent=a([m.ja,m.en]),g.addEventListener("click",()=>{c=m.id,o.sfx&&o.sfx.play("click"),x()}),u.appendChild(g),g}),h=n.items.map(m=>{let g=Ye("button","garment");return g.innerHTML=d_(m,a)+"<i></i>",g.addEventListener("click",()=>{if(!c){p.forEach(w=>w.classList.add("nudge")),setTimeout(()=>p.forEach(w=>w.classList.remove("nudge")),400);return}for(let w in l)l[w]===m.id&&delete l[w];l[c]=m.id,o.sfx&&o.sfx.play("flip");let y=n.tags.find(w=>!l[w.id]);c=y?y.id:null,x()}),d.appendChild(g),g}),f=t(a(Rt.ok),"primary",()=>{let m=n.tags.every(g=>l[g.id]===n.answer[g.id]);r(m),s(m,900)});i(),c="A";function x(){p.forEach((m,g)=>{let y=n.tags[g].id;m.classList.toggle("cur",c===y),m.classList.toggle("set",!!l[y])}),h.forEach((m,g)=>{let y=n.items[g].id,w=Object.keys(l).find(b=>l[b]===y);m.querySelector("i").textContent=w||"",m.classList.toggle("set",!!w)}),f.disabled=Object.keys(l).length<3}x()},mix({D:n,body:e,btn:t,later:i,finish:s,T:r,ctx:a,card:o}){let l=new Set,c=Ye("ul","clues");n.clues.forEach(f=>{let x=Ye("li",null,r([f.ja,f.en]));x.dataset.tag=f.tag,c.appendChild(x)});let u=Ye("div","jars");e.append(c,u);let d=n.jars.map(f=>{let x=Ye("button","jar");return x.innerHTML=`<i style="background:${f.col}"></i><span></span>`,x.querySelector("span").textContent=r([f.ja,f.en]),x.addEventListener("click",()=>{l.has(f.id)?l.delete(f.id):l.size<3&&l.add(f.id),a.sfx&&a.sfx.play("click"),h()}),u.appendChild(x),x}),p=t(r(Rt.pot),"primary",()=>{a.sfx&&a.sfx.play("stir");let f=new Set;n.jars.filter(y=>l.has(y.id)).forEach(y=>y.tags.forEach(w=>f.add(w)));let x=f.has(n.bad.tag),m=!0;c.querySelectorAll("li").forEach(y=>{let w=f.has(y.dataset.tag);y.classList.add(w?"yes":"no"),w||(m=!1)});let g=m&&!x;if(x){let y=Ye("p","mbad",r([n.bad.ja,n.bad.en]));o.appendChild(y)}setTimeout(()=>{let y=Ye("div","mflash "+(g?"ok":"ng"),g?"\u25EF":"\xD7");o.appendChild(y),a.sfx&&a.sfx.play(g?"good":"bad")},600),s(g,1700),p.disabled=!0});i();function h(){d.forEach((f,x)=>f.classList.toggle("on",l.has(n.jars[x].id))),p.disabled=l.size!==3}h()},order({D:n,body:e,btn:t,later:i,finish:s,flash:r,T:a,ctx:o}){let l=[],c=Ye("div","slots"),u=Ye("div","pages");e.append(c,u);let d=$d(n.cards),p=m=>({sign:'<rect x="18" y="8" width="14" height="34" rx="2" fill="#b070ff"/><text x="25" y="22" font-size="7" text-anchor="middle" fill="#fff">BAR</text>',counter:'<rect x="4" y="28" width="42" height="6" fill="#8a5a3a"/><rect x="8" y="34" width="4" height="12" fill="#5a3a24"/><rect x="38" y="34" width="4" height="12" fill="#5a3a24"/>',rain:'<g stroke="#9ab8e0" stroke-width="2">'+[6,16,26,36,44].map((g,y)=>`<line x1="${g}" y1="${6+y*3}" x2="${g-4}" y2="${18+y*3}"/>`).join("")+"</g>",door:'<rect x="14" y="6" width="22" height="40" fill="#6a3a24"/><circle cx="32" cy="27" r="1.8" fill="#e0c070"/><path d="M20 30 h10 l2 -8 h-14z" fill="#1a1a1a"/>',seat:'<rect x="16" y="22" width="18" height="5" fill="#8a2a3a"/><rect x="23" y="27" width="4" height="18" fill="#222"/><path d="M14 18 h22 l-4 -8 h-14z" fill="#1a1a1a"/>',glass:'<path d="M16 10 h18 l-3 22 h-12z" fill="rgba(200,220,255,0.5)" stroke="#e0e8ff"/><rect x="23" y="32" width="4" height="10" fill="#e0e8ff"/><rect x="17" y="42" width="16" height="3" fill="#e0e8ff"/>'})[m]||"",h=d.map(m=>{let g=Ye("button","page");return g.innerHTML=`<svg viewBox="0 0 50 50">${p(m.art)}</svg><b>${m.clock}</b><span></span><em></em>`,g.querySelector("span").textContent=a([m.ja,m.en]),g.addEventListener("click",()=>{let y=l.indexOf(m.id);y>=0?l.splice(y,1):l.push(m.id),o.sfx&&o.sfx.play("flip"),x()}),u.appendChild(g),g});for(let m=0;m<6;m++)c.appendChild(Ye("i",null,String(m+1)));let f=t(a(Rt.ok),"primary",()=>{let m=l.every((g,y)=>g===n.answer[y]);r(m),s(m,900)});i();function x(){h.forEach((m,g)=>{let y=l.indexOf(d[g].id);m.classList.toggle("set",y>=0),m.querySelector("em").textContent=y>=0?String(y+1):""}),c.querySelectorAll("i").forEach((m,g)=>m.classList.toggle("on",g<l.length)),f.disabled=l.length!==6}x()},listen({D:n,body:e,btn:t,later:i,finish:s,flash:r,T:a,ctx:o,onCleanup:l}){let c=0,u=!1,d=Ye("div","lhead"),p=Ye("div","wave"),h=Ye("div","sleeves");e.append(d,p,h);let f=(b,E=120,T=70)=>{let U=b.length,C=b.map((N,O)=>`${(10+O*(E-20)/(U-1)).toFixed(1)},${(T-8-(N-58)/18*(T-16)).toFixed(1)}`).join(" ");return`<svg viewBox="0 0 ${E} ${T}"><polyline points="${C}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${b.map((N,O)=>{let[H,I]=C.split(" ")[O].split(",");return`<circle cx="${H}" cy="${I}" r="4" fill="currentColor"/>`}).join("")}</svg>`},x=[];l(()=>x.forEach(clearTimeout));let m=!1,g=()=>{m=!0,x.forEach(clearTimeout),x.length=0,u=!1};function y(){let b=n.rounds[c];if(m||!b)return;x.forEach(clearTimeout),x.length=0,p.innerHTML="",u=!0;let E=58,T=76,_=.48;o.sfx&&o.sfx.hum&&o.sfx.hum(b.mel,_),b.mel.forEach((S,U)=>x.push(setTimeout(()=>{let C=Ye("i");C.style.left=8+U*84/(b.mel.length-1)+"%",C.style.bottom=8+(S-E)/(T-E)*80+"%",p.appendChild(C),U===b.mel.length-1&&x.push(setTimeout(()=>{u=!1},300))},U*_*1e3)))}function w(){let b=n.rounds[c];d.textContent=`${a(Rt.round)} ${c+1} / ${n.rounds.length}`,h.innerHTML="",b.opts.forEach((E,T)=>{let _=Ye("button","sleeve c"+T);_.innerHTML=f(E),_.addEventListener("click",()=>{if(!m)if(T===b.ans){if(o.sfx&&o.sfx.play("good"),c++,c>=n.rounds.length){g(),r(!0),s(!0,800);return}w(),x.forEach(clearTimeout),x.length=0,x.push(setTimeout(y,500))}else g(),r(!1),s(!1,900)}),h.appendChild(_)})}t(a(Rt.again),"",()=>{u||y()}),i(),w(),x.push(setTimeout(y,600))},rhythm({D:n,body:e,btn:t,later:i,finish:s,T:r,ctx:a,onCleanup:o,foot:l}){let c=Ye("canvas","drum");c.width=640,c.height=220,e.appendChild(c);let u=Ye("p","dinfo","");e.appendChild(u);let d=c.getContext("2d"),p=60/n.bpm,h=4,f=[];n.phrases.forEach((O,H)=>O.forEach(I=>f.push({t:(h+H*8+I)*p,hit:!1,miss:!1})));let x=(h+n.phrases.length*8)*p+.6,m=null,g=0,y=0,w=-1,b={t:-9,ok:!1},E=Ye("button","primary hitbtn",r(Rt.hit)),T=t(r(Rt.start),"primary",C);i();let _=()=>performance.now()/1e3-m;function S(O){if(O&&(O.preventDefault(),O.stopPropagation()),m===null)return;let H=_(),I=null,W=.16;for(let $ of f)!$.hit&&!$.miss&&Math.abs($.t-H)<W&&(W=Math.abs($.t-H),I=$);I?(I.hit=!0,y++,a.sfx&&a.sfx.play("snare"),b={t:H,ok:!0}):(a.sfx&&a.sfx.play("kick"),b={t:H,ok:!1})}let U=O=>{(O.code==="Space"||O.code==="Enter"||O.code==="KeyE")&&(m===null?C():S(O),O.preventDefault())};window.addEventListener("keydown",U),E.addEventListener("touchstart",S,{passive:!1}),E.addEventListener("mousedown",S),c.addEventListener("touchstart",S,{passive:!1}),c.addEventListener("mousedown",S),o(()=>{window.removeEventListener("keydown",U),cancelAnimationFrame(g)});function C(){m===null&&(T.remove(),l.prepend(E),m=performance.now()/1e3+.3,y=0,g=requestAnimationFrame(N))}function N(){let O=_(),H=c.width,I=c.height,W=110,$=190;d.clearRect(0,0,H,I),d.fillStyle="rgba(20,14,30,0.9)",d.fillRect(0,0,H,I),d.strokeStyle="rgba(255,255,255,0.12)",d.lineWidth=2,d.beginPath(),d.moveTo(0,I/2),d.lineTo(H,I/2),d.stroke(),d.strokeStyle="#ffd36a",d.lineWidth=5,d.beginPath(),d.moveTo(W,30),d.lineTo(W,I-30),d.stroke();let X=Math.floor(O/p);X!==w&&O>=0&&(w=X,a.sfx&&a.sfx.play("hat"));for(let ae=Math.max(0,X-1);ae<X+6;ae++){let q=W+(ae*p-O)*$;d.fillStyle=ae%4===3?"rgba(255,120,160,0.35)":"rgba(255,255,255,0.18)",d.fillRect(q-1,I/2-40,2,80)}O<h*p&&(d.fillStyle="#fff",d.font='700 46px "Dela Gothic One", sans-serif',d.textAlign="center",d.fillText(String(h-Math.floor(O/p)),H/2+60,70));for(let ae of f){!ae.hit&&!ae.miss&&O-ae.t>.16&&(ae.miss=!0);let q=W+(ae.t-O)*$;q<-40||q>H+40||ae.hit||(d.strokeStyle=ae.miss?"rgba(255,90,90,0.5)":"#ff8fd0",d.lineWidth=6,d.beginPath(),d.arc(q,I/2,24,0,7),d.stroke())}if(O-b.t<.3&&(d.fillStyle=b.ok?"rgba(255,211,106,0.5)":"rgba(255,90,90,0.4)",d.beginPath(),d.arc(W,I/2,40*(1-(O-b.t)/.3)+10,0,7),d.fill()),u.textContent=`${y} / ${f.length}`,O>x){let ae=y/f.length,q=ae>=n.need;u.textContent=`${y} / ${f.length}  ${r(q?Rt.great:Rt.miss)}`;let re=Ye("div","mflash "+(q?"ok":"ng"),q?"\u25EF":"\xD7");e.parentNode.appendChild(re),a.sfx&&a.sfx.play(q?"good":"bad"),s(q,1100);return}g=requestAnimationFrame(N)}d.fillStyle="rgba(20,14,30,0.9)",d.fillRect(0,0,c.width,c.height),d.strokeStyle="#ffd36a",d.lineWidth=5,d.beginPath(),d.moveTo(110,30),d.lineTo(110,c.height-30),d.stroke()},memory({D:n,body:e,later:t,finish:i,flash:s,T:r,ctx:a}){let o=$d(n.cards.flatMap(m=>[m,m])),l=Ye("div","pairs"),c=Ye("p","dinfo");e.append(c,l);let u=[],d=0,p=0,h=!1,f=o.map((m,g)=>{let y=Ye("button","pcard");return y.innerHTML="<b></b><span></span>",y.querySelector("span").textContent=r([m.ja,m.en]),y.querySelector("b").style.background=m.col,y.addEventListener("click",()=>{if(!(h||y.classList.contains("up"))&&(y.classList.add("up"),a.sfx&&a.sfx.play("flip"),u.push(g),u.length===2)){let[w,b]=u;u=[],o[w].id===o[b].id?(p++,f[w].classList.add("done"),f[b].classList.add("done"),a.sfx&&a.sfx.play("good"),p===n.cards.length&&(s(!0),i(!0,800))):(d++,h=!0,setTimeout(()=>{f[w].classList.remove("up"),f[b].classList.remove("up"),h=!1},750),d>=n.misses&&(h=!0,setTimeout(()=>{s(!1),i(!1,900)},700))),x()}}),l.appendChild(y),y});t();function x(){c.textContent=`${r(Rt.misses)} ${d} / ${n.misses}`}x()},flyer({data:n,body:e,btn:t,finish:i,T:s,ctx:r,card:a}){let o=kl[n.cand];a.insertBefore(Ye("h3",null,s(["\u30C1\u30E9\u30B7\u3092\u5408\u308F\u305B\u308B","Match the flyer"])),e);let l=Ye("div","fly"),c=Ye("div","half"),u=Ye("div","half");c.appendChild(dh(Ld,240,336)),u.appendChild(dh(o,240,336)),c.appendChild(Ye("small",null,s(Rt.yours))),u.appendChild(Ye("small",null,s(Rt.wall))),l.append(c,u),e.appendChild(l),t(s(Rt.fit),"primary",()=>{l.classList.add("join"),r.sfx&&r.sfx.play("slip"),setTimeout(()=>i(o.right?"right":!1),900)}),t(s(Rt.back),"ghost",()=>i(null))},word({data:n,body:e,btn:t,finish:i,T:s,card:r}){r.insertBefore(Ye("h3",null,s(Rt.wordTitle)),e);let a=Ye("div","word");[...n.word].forEach((l,c)=>{let u=Ye("span",null,l);u.style.animationDelay=c*.08+"s",a.appendChild(u)}),e.appendChild(a),e.appendChild(Ye("p","mhelp",s(Rt.wordHelp)));let o={b5:["\u5730\u4E0B\u4E94\u968E","B5"],b9:["\u5730\u4E0B\u4E5D\u968E\uFF08\u7B2C2\u7AE0\uFF09","B9 (Chapter 2)"]}[n.floor];o&&e.appendChild(Ye("p","dim",s(Rt.wordNext)+s(o))),t(s(Rt.got),"primary",()=>i(!0))}};var Sa={label:"NIGHT DIORAMA",no:"09"},p_="Wonderloom",Ca="baroccult",Q=n=>document.querySelector(n),Gl=new URLSearchParams(location.search),un=(navigator.language||"en").toLowerCase().startsWith("ja")?"ja":"en";(Gl.get("lang")==="ja"||Gl.get("lang")==="en")&&(un=Gl.get("lang"));var ji=()=>Cd[un],Ht="ontouchstart"in window||!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches);document.body.classList.toggle("touch",Ht);var bt={sens:1,fov:70,quality:Ht?"low":"high",text:"normal"};try{Object.assign(bt,JSON.parse(localStorage.getItem(Ca+".settings")||"{}"))}catch{}var Ra=()=>{try{localStorage.setItem(Ca+".settings",JSON.stringify(bt))}catch{}},Dn=Q("#scene"),Ii;try{if(Ii=new El({canvas:Dn,antialias:!Ht,powerPreference:"high-performance"}),!Ii.getContext())throw new Error("no webgl")}catch(n){throw Q("#title .card").innerHTML=`<h1>${ji().title}</h1><p>${ji().noWebgl}</p>`,Q("#title").classList.add("show"),n}Ii.toneMapping=ps;Ii.toneMappingExposure=1.12;Ii.outputColorSpace=Kt;var sf=new Ur,Qi=new jt(bt.fov,1,.05,200),Et=new Nl,Ss=new Il(Ii);Ss.addPass(new Pl(sf,Qi));var wh=new dr(new De(256,256),.75,.55,.62);Ss.addPass(wh);var Th=new ur({uniforms:{tDiffuse:{value:null},uTime:{value:0},uGlitch:{value:0},uTalk:{value:0},uSt:{value:0},uTitle:{value:0},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uGlitch, uTalk, uSt, uTitle, uAspect; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv;
      // the counter loses its place: rows of the picture slide sideways
      float row = floor(uv.y * 38.0);
      float tear = step(0.72, h(vec2(row, floor(uTime * 18.0)))) * (h(vec2(row * 1.7, floor(uTime * 23.0))) - 0.5);
      uv.x += tear * 0.08 * uGlitch;
      vec2 d = uv - 0.5; d.x *= uAspect; float r = length(d);
      float ca = 0.0011 + uGlitch * 0.012 + uSt * 0.0006;
      vec3 c;
      c.r = texture2D(tDiffuse, uv + (uv - 0.5) * ca).r;
      c.g = texture2D(tDiffuse, uv).g;
      c.b = texture2D(tDiffuse, uv - (uv - 0.5) * ca).b;
      float g = dot(c, vec3(0.3, 0.59, 0.11));
      // stratum 1: warm, old paper; stratum 2: stage light, magenta in the shadows
      c = mix(c, c * vec3(1.04, 0.99, 0.9), step(0.5, uSt) * (1.0 - step(1.5, uSt)) * 0.6);
      c = mix(c, c + vec3(0.03, 0.0, 0.05) * (1.0 - g), step(1.5, uSt));
      // vignette, a little stronger while someone is talking
      float vig = smoothstep(0.95 - uTalk * 0.12, 0.22, r);
      c *= mix(1.0, vig, 0.55 + uTalk * 0.2);
      c = mix(c, c * vec3(1.05, 0.96, 1.1), uTitle * 0.35);
      // grain
      c += (h(vUv * vec2(1213.9, 787.2) + fract(uTime * 7.0)) - 0.5) * (0.032 + uGlitch * 0.05);
      gl_FragColor = vec4(c, 1.0);
    }`});Ss.addPass(Th);Ss.addPass(new Ll);var Ms=Q("#dlg"),Jd=Q("#dlgName"),Eh=Q("#dlgText"),wa=Q("#dlgChoices"),rt={full:"",n:0,acc:0,voice:0,on:!1},m_=()=>({fast:70,normal:38,instant:9999})[bt.text]||38,Gn=null;function g_(n){if(wa.innerHTML="",Gn=null,Ms.classList.remove("choose"),!n){Ms.classList.remove("show"),rt.on=!1;return}Ms.classList.add("show"),Ms.classList.toggle("narr",!n.who),Jd.textContent=n.name||"",Jd.style.background=n.col||"",rt.full=n.text,rt.n=0,rt.acc=0,rt.voice=n.voice||0,rt.on=!0,Eh.textContent="",bt.text==="instant"&&Ah()}function Ah(){rt.n=rt.full.length,Eh.textContent=rt.full,rt.on=!1}function x_(n){if(!rt.on)return;rt.acc+=n*m_();let e=!1;for(;rt.acc>=1&&rt.n<rt.full.length;){rt.acc-=1,rt.n++,e=!0;let t=rt.full[rt.n-1];rt.voice&&rt.n%2===0&&!/[\s、。…！？「」]/.test(t)&&Et.blip(rt.voice),/[。！？…]/.test(t)&&(rt.acc-=4)}e&&(Eh.textContent=rt.full.slice(0,rt.n)),rt.n>=rt.full.length&&(rt.on=!1)}function __(n,e){Ms.classList.add("show","choose"),rt.on&&Ah(),wa.innerHTML="",Gn=t=>{Gn&&(Gn=null,wa.innerHTML="",Ms.classList.remove("choose"),Et.play("click"),e(t),Ht||Ts())},n.forEach((t,i)=>{let s=document.createElement("button");s.innerHTML=(Ht?"":`<kbd>${i+1}</kbd>`)+"<span></span>",s.querySelector("span").textContent=t,s.addEventListener("click",r=>{r.stopPropagation(),Gn&&Gn(i)}),wa.appendChild(s)}),document.pointerLockElement&&document.exitPointerLock()}Ms.addEventListener("click",()=>{!Gn&&gt&&gt.pass()});var Kd=null,jd=null,Ta=!1,rf={isTouch:Ht,say:g_,typing:()=>rt.on,finishTyping:Ah,choose:__,mini(n,e,t){Ta=!0,document.pointerLockElement&&document.exitPointerLock(),Zd(n,e,{lang:()=>un,sfx:Et,isTouch:Ht},i=>{Ta=!1,t(i),Ht||Ts()})},toast(n,e){let t=Q("#toast");t.querySelector("small").textContent=n,t.querySelector("b").textContent=e,t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),clearTimeout(Kd),Kd=setTimeout(()=>t.classList.remove("show"),3200)},stratum(n){let e=Q("#stratum");e.textContent=n,e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),clearTimeout(jd),jd=setTimeout(()=>e.classList.remove("show"),4200)},fade(n){Q("#fade").classList.toggle("show",n)},prompt(n,e){document.body.classList.toggle("canuse",!!n),Q("#cross").classList.toggle("aim",!!n);let t=Q("#prompt");if(!n){t.classList.remove("show");return}let i=(Ht?"":"[E] ")+n;t.textContent!==i&&(t.textContent=i),t.dataset.kind=e||"",t.classList.add("show"),Q("#useBtn").textContent!==n&&(Q("#useBtn").textContent=n)},hud:n=>v_(n),chapterEnd:n=>setTimeout(()=>of(n),400)};async function y_(){if(!document.fonts||!document.fonts.load)return;let n=['400 32px "Dela Gothic One"','400 32px "Zen Kaku Gothic New"','700 32px "Zen Kaku Gothic New"','400 32px "Klee One"','600 32px "Klee One"'];try{await Promise.race([Promise.all(n.map(e=>document.fonts.load(e,"BAR \u30AA\u30FB\u30AB\u30EB\u30C8\u5730\u4E0B\u706F\u53F0A"))),new Promise(e=>setTimeout(e,3500))])}catch{}}var gt=null,Sh={};function v_(n){let e=ji();Q("#floorN").textContent=n.floor||"",Q("#floorSub").textContent=n.sub||"",Q("#bagBtn b").textContent=n.items?String(n.items):"",document.body.classList.toggle("tut",!!n.tut);let t=n.tut?`${n.tut.k}|${n.tut.i}|${un}`:"";if(t!==Sh.tk&&(Sh.tk=t,n.tut)){let i=e.tut,s=n.tut.k==="done";Q("#tutLabel").textContent=s?i.label:`${i.label}  ${n.tut.i+1}/${n.tut.n}`,Q("#tutText").textContent=i[n.tut.k][Ht?1:0],Q("#tutSkip").textContent=Ht?i.skip:i.skipKey,Q("#tutSkip").style.visibility=s?"hidden":"visible",Q("#tutDots").innerHTML=Array.from({length:n.tut.n},(a,o)=>`<i class="${o<n.tut.i?"on":""}"></i>`).join("");let r=Q("#tut");r.classList.remove("flash"),r.offsetWidth,r.classList.add("flash")}document.body.classList.toggle("bagtut",!!(n.tut&&n.tut.k==="bag"))}var b_={matches:'<rect x="6" y="10" width="28" height="20" rx="2" fill="#6a2a8a"/><rect x="6" y="10" width="28" height="6" fill="#3a1450"/><circle cx="12" cy="9" r="2.4" fill="#e04030"/><rect x="11.2" y="9" width="1.6" height="7" fill="#e8d8b0"/>',slip:'<path d="M10 6 h20 v28 l-3 -2 l-3 2 l-3 -2 l-3 2 l-3 -2 l-3 2 z" fill="#f4ecd8"/><g stroke="#6a5a4a" stroke-width="1.4"><line x1="14" y1="13" x2="26" y2="13"/><line x1="14" y1="18" x2="24" y2="18"/><line x1="14" y1="23" x2="22" y2="23"/></g>',key:'<circle cx="13" cy="20" r="6" fill="none" stroke="#c8a050" stroke-width="3"/><path d="M19 20 h14 v4 M28 20 v4" stroke="#c8a050" stroke-width="3" fill="none"/>',tag:'<path d="M8 12 h16 l8 8 l-8 8 h-16 z" fill="#f4ecd8" stroke="#8a6a4a"/><circle cx="12" cy="20" r="2" fill="#8a6a4a"/>',coaster:'<circle cx="20" cy="20" r="12" fill="#8a5a3a"/><circle cx="20" cy="20" r="8" fill="none" stroke="#c9a0ff" stroke-width="2"/>',glass:'<path d="M12 8 h16 l-3 18 h-10 z" fill="rgba(200,220,255,0.55)" stroke="#e8f0ff"/><rect x="19" y="26" width="2" height="6" fill="#e8f0ff"/><rect x="14" y="32" width="12" height="2" fill="#e8f0ff"/>',flyer:'<path d="M10 6 h16 l-2 6 l3 5 l-3 6 l3 6 l-2 5 h-15 z" fill="#f4a0c0"/><circle cx="17" cy="14" r="3" fill="#fff6d8"/>',ice:'<path d="M20 6 l11 6 v14 l-11 6 l-11 -6 v-14 z" fill="rgba(190,230,255,0.75)" stroke="#e8f8ff"/><path d="M20 6 v26 M9 12 l22 14 M31 12 l-22 14" stroke="rgba(255,255,255,0.4)"/>'};function af(){if(!gt||!zt||ns||Ta||Gn)return;let n=gt.bag(),e=ji(),t=Q("#bag");Q("#bagTitle").textContent=e.bagTitle,Q("#bagItemsH").textContent=e.items,Q("#bagLostH").textContent=e.lost,Q("#bagWordsH").textContent=e.words;let i=Q("#bagItems");i.innerHTML="",n.items.length||(i.innerHTML=`<li class="none">${e.empty}</li>`),n.items.forEach(s=>{let r=document.createElement("li");r.innerHTML=`<svg viewBox="0 0 40 40">${b_[s.icon]||""}</svg><div><b></b><p></p></div>`,r.querySelector("b").textContent=s.name,r.querySelector("p").textContent=s.note,i.appendChild(r)}),Q("#bagLost").innerHTML=n.lost.map((s,r)=>`<li class="${s.got?"got":""}"><small>B${r+1}</small><span></span></li>`).join(""),Q("#bagLost").querySelectorAll("span").forEach((s,r)=>{s.textContent=n.lost[r].name}),Q("#bagLostNote").textContent=e.lostNote,Q("#bagWordsSec").style.display=n.words.length?"":"none",Q("#bagWords").innerHTML=n.words.map(()=>"<li></li>").join(""),Q("#bagWords").querySelectorAll("li").forEach((s,r)=>{s.textContent=n.words[r]}),Q("#bagClose").textContent=e.close,t.classList.add("show"),document.pointerLockElement&&document.exitPointerLock(),Et.play("flip")}function Ea(){Q("#bag").classList.remove("show"),Ht||Ts()}var Aa=()=>Q("#bag").classList.contains("show");Q("#bagClose").addEventListener("click",Ea);Q("#bag").addEventListener("click",n=>{n.target.id==="bag"&&Ea()});function M_(n){let e=Math.floor(n/60),t=Math.floor(n%60);return`${e}:${String(t).padStart(2,"0")}`}var Qd=null;function of(n){Qd=n,ns=!0,document.pointerLockElement&&document.exitPointerLock(),document.body.classList.remove("playing");let e=ji(),t=e.end,i=Q("#ending");i.innerHTML=`
    <div class="card">
      <div class="series">${Sa.label} ${Sa.no}</div>
      <h2></h2>
      <div class="lines"></div>
      <div class="stats"><span>${t.time}<b>${M_(n.time)}</b></span><span>${t.lost}<b>${n.lost}/8</b></span><span>${t.calls}<b>${n.calls}</b></span></div>
      <div class="wordbox"><small></small><b></b></div>
      <p class="next"></p>
      <p class="support dim"></p>
      <p class="credit dim small"></p>
      <div class="row"><button id="againBtn" class="primary"></button><button id="endLang"></button></div>
    </div>`,i.querySelector("h2").textContent=t.head;let s=i.querySelector(".lines");for(let r of t.lines){let a=document.createElement("p");a.textContent=r,s.appendChild(a)}i.querySelector(".wordbox small").textContent=t.wordLabel,i.querySelector(".wordbox b").textContent=n.word,i.querySelector(".next").textContent=t.next,i.querySelector(".support").textContent=t.support,i.querySelector(".credit").textContent=`${e.title} \xB7 ${p_} \xB7 Made with three.js`,Q("#againBtn").textContent=t.again,Q("#endLang").textContent=e.langBtn,i.classList.add("show"),Q("#againBtn").addEventListener("click",()=>location.reload()),Q("#endLang").addEventListener("click",()=>{un=un==="ja"?"en":"ja",ts(),of(Qd)})}function S_(){let n=ji();Q("#wordTitle").textContent=n.wordTitle,Q("#wordHelp").textContent=n.wordHelp,Q("#wordGo").textContent=n.wordGo,Q("#wordBack").textContent=n.close,Q("#wordMsg").textContent="",Q("#wordIn").value="",Q("#word").classList.add("show"),setTimeout(()=>Q("#wordIn").focus(),50)}function lf(){let n=ji(),t=Q("#wordIn").value.replace(/\s|　/g,"").replace(/[ァ-ヶ]/g,r=>String.fromCharCode(r.charCodeAt(0)-96));if(yh[t]){Q("#wordMsg").textContent=yh[t][un==="ja"?0:1],Et.init(),Et.play("ding");return}let i=Wd(t);if(!i){Q("#wordMsg").textContent=n.wordBad,Et.init(),Et.play("bad");return}if(Et.init(),gt.fromWord(i).later){Q("#wordMsg").textContent=n.wordLater,Et.play("tick");return}Q("#word").classList.remove("show"),Wl()}Q("#wordGo").addEventListener("click",lf);Q("#wordIn").addEventListener("keydown",n=>{n.key==="Enter"&&!n.isComposing&&lf()});Q("#wordBack").addEventListener("click",()=>Q("#word").classList.remove("show"));function w_(){try{let n=JSON.parse(localStorage.getItem(Ca+".save")||"null");return n&&_n[n.floor]?_n[n.floor].n[un==="ja"?0:1]:null}catch{return null}}function ts(){let n=ji();document.documentElement.lang=un,document.title=`${n.title} \u2014 ${Sa.label}`,document.body.classList.toggle("en",un==="en"),document.querySelectorAll(".series").forEach(t=>{t.textContent=`${Sa.label} ${Sa.no}`}),Q("#tTitle").textContent=n.title,Q("#tEn").textContent=n.titleEn,Q("#tSub").textContent=n.subtitle,Q("#tPlay").textContent=n.playtime,Q("#tCtrl").textContent=Ht?n.controlsTouch:n.controlsPC,Q("#newBtn").textContent=n.newGame;let e=gt&&gt.hasSave()?w_():null;Q("#contBtn").textContent=e?n.contFrom(e):n.cont,Q("#contBtn").style.display=e?"":"none",Q("#newBtn").classList.toggle("primary",!e),Q("#wordBtn").textContent=n.word,Q("#langBtn").textContent=n.langBtn,Q("#langBtn2").textContent=un==="ja"?"EN":"JA",Q("#bagBtn span").textContent=n.bag+(Ht?"":" "),Q("#bagBtn kbd").style.display=Ht?"none":"",Q("#setBtn").textContent="\u2699",Q("#setBtn").title=n.settings,Q("#soundBtn").textContent=Et.muted?"\u{1F507}":"\u266A",Q("#pauseText").textContent=n.clickToPlay,Q("#sensLabel").textContent=n.sens,Q("#fovLabel").textContent=n.fov,Q("#qLabel").textContent=n.quality,Q("#tsLabel").textContent=n.textSpeed,Q("#qBtn").textContent=bt.quality==="high"?n.qHigh:n.qLow,Q("#tsBtn").textContent={fast:n.tsFast,normal:n.tsNormal,instant:n.tsInstant}[bt.text],Q("#sndLabel").textContent=n.sound,Q("#sndBtn").textContent=Et.muted?n.off:n.on,Q("#setTitle").textContent=n.settings,Q("#closeSet").textContent=n.close,Q("#confirmText").textContent=n.overwrite,Q("#confirmYes").textContent=n.yes,Q("#confirmNo").textContent=n.no,Q("#dlgHint").textContent=Ht?n.tapNext:"",Sh={},gt&&zt&&gt.hud()}function Ch(){let n=bt.quality==="high";Ii.setPixelRatio(Math.min(window.devicePixelRatio||1,n?2:1)),wh.strength=n?.75:.6,xf()}var ws=new Set,Nn={dYaw:0,dPitch:0,use:!1},yn={id:null,mx:0,mz:0,mag:0},zt=!1,ns=!1,Ri=!1,Rh=()=>Q("#settings").classList.contains("show"),Vl=()=>Aa()||Rh()||Ta||!!Gn;window.addEventListener("keydown",n=>{if(!zt||ns)return;let e=n.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e)&&n.preventDefault(),!Ta){if(Gn){let t=parseInt(n.key,10);t>=1&&t<=wa.children.length&&Gn(t-1);return}if(n.repeat){ws.add(e);return}if(e==="Tab"||e==="KeyI"){Aa()?Ea():gt.S.mode==="walk"&&af();return}if(Aa()){(e==="Escape"||e==="KeyE"||e==="Enter"||e==="Space")&&Ea();return}Rh()||(ws.add(e),(e==="KeyE"||e==="Enter"||e==="Space")&&(Nn.use=!0),e==="KeyX"&&gt.skipTut())}});window.addEventListener("keyup",n=>{ws.delete(n.code)});window.addEventListener("blur",()=>{ws.clear()});var ef=()=>.0022*bt.sens,Ia=!("requestPointerLock"in Dn);document.addEventListener("mousemove",n=>{!zt||Vl()||document.pointerLockElement!==Dn&&!(Ia&&n.buttons)||(Nn.dYaw+=n.movementX*ef(),Nn.dPitch+=n.movementY*ef())});var cf=!1;document.addEventListener("pointerlockerror",()=>{if(!cf){Ia=!0,Ri=!1,Q("#pause").classList.remove("show");return}Ri=zt&&!ns&&!Vl(),Q("#pause").classList.toggle("show",Ri)});Dn.addEventListener("mousedown",n=>{if(!(!zt||Ht||ns)){if(document.pointerLockElement!==Dn&&!Ia){Ts();return}n.button===0&&(Nn.use=!0)}});Dn.addEventListener("contextmenu",n=>n.preventDefault());function Ts(){if(!(Ht||Ia||!zt||ns||Vl()))try{let n=Dn.requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}}document.addEventListener("pointerlockchange",()=>{Ht||(document.pointerLockElement===Dn&&(cf=!0),Ri=zt&&!ns&&!Ia&&document.pointerLockElement!==Dn&&!Vl(),Q("#pause").classList.toggle("show",Ri),Ri&&ws.clear())});Q("#pause").addEventListener("click",()=>{Ri=!1,Q("#pause").classList.remove("show"),Ts()});var Hl=56,vh=.12,Ih=new Map,es=Q("#stick"),hf=Q("#knob");function T_(){let n=es.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+n.height/2}}function uf(n){let e=T_(),t=n.clientX-e.x,i=n.clientY-e.y,s=Math.hypot(t,i);s>Hl&&(t*=Hl/s,i*=Hl/s);let r=Math.min(1,s/Hl),a=r<vh?0:Math.pow((r-vh)/(1-vh),1.2),o=Math.atan2(i,t);yn.mx=Math.cos(o)*a,yn.mz=-Math.sin(o)*a,yn.mag=a,hf.style.transform=`translate(${t}px, ${i}px)`,es.classList.toggle("run",a>.93)}function df(){yn.id=null,yn.mx=0,yn.mz=0,yn.mag=0,hf.style.transform="",es.classList.remove("on","run")}es.addEventListener("touchstart",n=>{if(n.preventDefault(),n.stopPropagation(),!zt||yn.id!==null)return;let e=n.changedTouches[0];yn.id=e.identifier,es.classList.add("on"),uf(e)},{passive:!1});es.addEventListener("touchmove",n=>{n.preventDefault(),n.stopPropagation();for(let e of n.changedTouches)e.identifier===yn.id&&uf(e)},{passive:!1});var ff=n=>{for(let e of n.changedTouches)e.identifier===yn.id&&df()};es.addEventListener("touchend",ff);es.addEventListener("touchcancel",ff);Dn.addEventListener("touchstart",n=>{if(zt){if(gt.S.mode==="talk"&&!Gn){gt.pass(),n.preventDefault();return}for(let e of n.changedTouches)Ih.set(e.identifier,{x:e.clientX,y:e.clientY});n.preventDefault()}},{passive:!1});Dn.addEventListener("touchmove",n=>{if(zt){for(let e of n.changedTouches){let t=Ih.get(e.identifier);t&&(Nn.dYaw+=(e.clientX-t.x)*.0058*bt.sens,Nn.dPitch+=(e.clientY-t.y)*.0058*bt.sens,t.x=e.clientX,t.y=e.clientY)}n.preventDefault()}},{passive:!1});var pf=n=>{for(let e of n.changedTouches)Ih.delete(e.identifier)};Dn.addEventListener("touchend",pf);Dn.addEventListener("touchcancel",pf);var Ph=(n,e)=>{let t=Q(n);t.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),e(),t.classList.add("down")},{passive:!1}),t.addEventListener("touchend",i=>{i.preventDefault(),t.classList.remove("down")}),t.addEventListener("touchcancel",()=>{t.classList.remove("down")}),t.addEventListener("mousedown",i=>{i.stopPropagation(),i.preventDefault(),e()})};Ph("#useBtn",()=>{Nn.use=!0});Ph("#tutSkip",()=>{Et.play("click"),gt.skipTut()});Ph("#bagBtn",()=>{Aa()?Ea():gt.S.mode==="walk"&&af()});function Wl(){Et.init(),Q("#title").classList.remove("show"),document.body.classList.add("playing"),zt=!0,Qi.fov=bt.fov,Qi.updateProjectionMatrix(),Ts()}Q("#newBtn").addEventListener("click",()=>{if(gt.hasSave()){Q("#confirm").classList.add("show");return}gt.newGame(),Wl()});Q("#confirmYes").addEventListener("click",()=>{Q("#confirm").classList.remove("show"),gt.newGame(),Wl()});Q("#confirmNo").addEventListener("click",()=>{Q("#confirm").classList.remove("show")});Q("#contBtn").addEventListener("click",()=>{gt.continueGame()&&Wl()});Q("#wordBtn").addEventListener("click",()=>{S_()});Q("#langBtn").addEventListener("click",()=>{un=un==="ja"?"en":"ja",ts()});Q("#langBtn2").addEventListener("click",n=>{n.stopPropagation(),un=un==="ja"?"en":"ja",ts()});function mf(){Et.init(),Et.setMuted(!Et.muted);try{localStorage.setItem(Ca+".muted",Et.muted?"1":"")}catch{}ts()}Q("#soundBtn").addEventListener("click",n=>{n.stopPropagation(),mf()});Q("#sndBtn").addEventListener("click",mf);var gf=()=>{document.pointerLockElement&&document.exitPointerLock(),Q("#settings").classList.add("show"),Q("#pause").classList.remove("show")};Q("#setBtn").addEventListener("click",n=>{n.stopPropagation(),gf()});Q("#tSet").addEventListener("click",gf);Q("#closeSet").addEventListener("click",()=>{Q("#settings").classList.remove("show"),Qi.fov=bt.fov,Qi.updateProjectionMatrix(),zt&&!ns&&(Ri=!1,Ts())});Q("#sens").value=bt.sens;Q("#fov").value=bt.fov;Q("#sens").addEventListener("input",n=>{bt.sens=+n.target.value,Ra()});Q("#fov").addEventListener("input",n=>{bt.fov=+n.target.value,Ra()});Q("#qBtn").addEventListener("click",()=>{bt.quality=bt.quality==="high"?"low":"high",Ra(),Ch(),ts()});Q("#tsBtn").addEventListener("click",()=>{bt.text={normal:"fast",fast:"instant",instant:"normal"}[bt.text]||"normal",Ra(),ts()});try{localStorage.getItem(Ca+".muted")&&Et.setMuted(!0)}catch{}document.addEventListener("visibilitychange",()=>{document.hidden&&ws.clear()});function xf(){let n=window.innerWidth,e=window.innerHeight;Ii.setSize(n,e,!1),Ss.setSize(n,e),Ss.setPixelRatio(Ii.getPixelRatio()),wh.resolution.set(n/2,e/2),Qi.aspect=n/e,Qi.updateProjectionMatrix(),Th.uniforms.uAspect.value=n/e,document.body.classList.toggle("portrait",e>n)}window.addEventListener("resize",xf);var tf=performance.now(),bh=0,Mh=60,nf="";function _f(n){let e=Math.min(.05,(n-tf)/1e3);if(tf=n,Mh=Mh*.95+1/Math.max(e,.001)*.05,zt&&bt.quality==="high"&&Mh<38?(bh+=e,bh>4&&(bt.quality="low",Ra(),Ch(),ts())):bh=0,!zt)gt.titleView(e);else if(!Ri&&!Aa()&&!Rh()){let a=u=>ws.has(u),o=(a("KeyW")||a("ArrowUp")?1:0)-(a("KeyS")||a("ArrowDown")?1:0),l=(a("KeyD")||a("ArrowRight")?1:0)-(a("KeyA")||a("ArrowLeft")?1:0),c=a("ShiftLeft")||a("ShiftRight");yn.id!==null&&(o=yn.mz,l=yn.mx,c=yn.mag>.93),gt.step(e,{mx:l,mz:o,run:c,dYaw:Nn.dYaw,dPitch:Nn.dPitch,use:Nn.use})}Nn.dYaw=0,Nn.dPitch=0,Nn.use=!1,x_(e),Et.tick&&Et.tick();let t=zt?gt.S.mode:"title";if(t!==nf){nf=t;let a=document.body.classList;a.toggle("m-walk",t==="walk"),a.toggle("m-talk",t==="talk"||t==="mini"),a.toggle("m-stairs",t==="stairs"),a.toggle("m-fade",t==="fade"),t!=="walk"&&(df(),rf.prompt(null))}let i=gt.look(),s=Th.uniforms,r=(a,o,l)=>a+(o-a)*Math.min(1,e*l);s.uTime.value=n/1e3%100,s.uGlitch.value=i.glitch||0,s.uTalk.value=r(s.uTalk.value,zt?i.talk:0,3),s.uSt.value=zt?i.st:0,s.uTitle.value=r(s.uTitle.value,zt?0:1,2),Ss.render(),requestAnimationFrame(_f)}y_().then(()=>{gt=Yd({scene:sf,camera:Qi,sfx:Et,ui:rf,lang:()=>un,lowSpec:bt.quality==="low",seed:(Date.now()&65535)+1}),Gl.has("debug")&&(window.__game=gt),ts(),Ch(),Q("#title").classList.add("show"),requestAnimationFrame(_f)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
