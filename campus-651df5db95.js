/*JCF-CORE*/(()=>{var u3=Object.defineProperty,f3=Object.defineProperties;var h3=Object.getOwnPropertyDescriptors;var K0=Object.getOwnPropertySymbols;var d3=Object.prototype.hasOwnProperty,p3=Object.prototype.propertyIsEnumerable;var j0=(n,e,t)=>e in n?u3(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Oi=(n,e)=>{for(var t in e||(e={}))d3.call(e,t)&&j0(n,t,e[t]);if(K0)for(var t of K0(e))p3.call(e,t)&&j0(n,t,e[t]);return n},Bo=(n,e)=>f3(n,h3(e));var m3=/^https?:$/.test(location.protocol),mr=m3?location.protocol+"//"+location.host+location.pathname.slice(0,location.pathname.lastIndexOf("/")+1):"";function Q0(){let n=document.getElementById("available"),e=document.getElementById("offlineFile");if(!mr){n.textContent="已打开离线版。把这个 HTML 文件发给同学，在电脑浏览器中打开即可。",e.hidden=!0;return}if(e.href=mr+"offline.html",!window.isSecureContext||!("serviceWorker"in navigator))return;let t=navigator.serviceWorker;t.register(mr+"sw.js",{scope:mr,updateViaCache:"none"}).then(async i=>{await t.ready;function r(){if(!i.active||!t.controller||t.controller.scriptURL!==mr+"sw.js")return;let s=new MessageChannel;s.port1.onmessage=o=>{var a;o.data==="saved:"+((a=window.campusBoot)==null?void 0:a.stamp)&&(n.textContent="已缓存游戏，可在同一浏览器离线回访。高清贴图和音效会在联网后补齐。"),s.port1.close()},t.controller.postMessage("which-build",[s.port2])}t.addEventListener("controllerchange",r),r()}).catch(()=>{})}var Ep=0,Kh=1,Ap=2;var Al=1,Cp=2,nr=3,Sr=0,In=1,vt=2,Lr=0,qs=1,fa=2,jh=3,Qh=4,Rp=5,cs=100,Ip=101,Pp=102,Dp=103,Lp=104,Up=200,Fp=201,Np=202,Bp=203,Jc=204,Kc=205,Op=206,zp=207,kp=208,Vp=209,Gp=210,Hp=211,Wp=212,Xp=213,qp=214,bu=0,Mu=1,Su=2,Ys=3,wu=4,Tu=5,Eu=6,Au=7,Cl=0,Yp=1,Zp=2,Ur=0,$p=1,Jp=2,Kp=3,jp=4,Qp=5,e1=6,t1=7;var ed=300,to=301,no=302,Cu=303,Ru=304,Rl=306,wr=1e3,as=1001,jc=1002,li=1003,n1=1004;var Il=1005;var Gn=1006,Iu=1007;var ir=1008;var Wi=1009,td=1010,nd=1011,ha=1012,Pu=1013,ds=1014,Xi=1015,rr=1016,Du=1017,Lu=1018,da=1020,id=35902,rd=35899,sd=1021,od=1022,ci=1023,na=1026,pa=1027,ma=1028,Uu=1029,ad=1030,Fu=1031;var Nu=1033,Pl=33776,Dl=33777,Ll=33778,Ul=33779,Bu=35840,Ou=35841,zu=35842,ku=35843,Vu=36196,Gu=37492,Hu=37496,Wu=37808,Xu=37809,qu=37810,Yu=37811,Zu=37812,$u=37813,Ju=37814,Ku=37815,ju=37816,Qu=37817,ef=37818,tf=37819,nf=37820,rf=37821,sf=36492,of=36494,af=36495,lf=36283,cf=36284,uf=36285,ff=36286;var cl=2300,Qc=2301,$c=2302,Hh=2400,Wh=2401,Xh=2402;var i1=3200,r1=3201;var hf=0,s1=1,Fr="",Jt="srgb",Zs="srgb-linear",ul="linear",Lt="srgb";var Xs=7680;var qh=519,o1=512,a1=513,l1=514,ld=515,c1=516,u1=517,f1=518,h1=519,eu=35044,vi=35048;var cd="300 es",Gi=2e3,fl=2001;var Tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,tu=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function g3(n,e){return(n%e+e)%e}function vh(n,e,t){return(1-t)*n+t*e}function er(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var We=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],x=s[o+2],m=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=m;return}if(h!==m||l!==f||c!==d||u!==x){let g=1-a,p=l*f+c*d+u*x+h*m,S=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let T=Math.sqrt(w),D=Math.atan2(T,p*S);g=Math.sin(g*D)/T,a=Math.sin(a*D)/T}let _=a*S;if(l=l*g+f*_,c=c*g+d*_,u=u*g+x*_,h=h*g+m*_,g===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+u*h+l*d-c*f,e[t+1]=l*x+u*f+c*h-a*d,e[t+2]=c*x+u*d+a*f-l*h,e[t+3]=u*x-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new O,ep=new Sn,it=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],x=i[8],m=r[0],g=r[3],p=r[6],S=r[1],w=r[4],_=r[7],T=r[2],D=r[5],N=r[8];return s[0]=o*m+a*S+l*T,s[3]=o*g+a*w+l*D,s[6]=o*p+a*_+l*N,s[1]=c*m+u*S+h*T,s[4]=c*g+u*w+h*D,s[7]=c*p+u*_+h*N,s[2]=f*m+d*S+x*T,s[5]=f*g+d*w+x*D,s[8]=f*p+d*_+x*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,x=t*h+i*f+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return e[0]=h*m,e[1]=(r*c-u*i)*m,e[2]=(a*i-r*o)*m,e[3]=f*m,e[4]=(u*t-r*l)*m,e[5]=(r*s-a*t)*m,e[6]=d*m,e[7]=(i*l-c*t)*m,e[8]=(o*t-i*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yh.makeScale(e,t)),this}rotate(e){return this.premultiply(yh.makeRotation(-e)),this}translate(e,t){return this.premultiply(yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yh=new it;function ud(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function d1(){let n=hl("canvas");return n.style.display="block",n}var tp={};function ia(n){n in tp||(tp[n]=!0,console.warn(n))}function p1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var np=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x3(){let n={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(r.r=ta(r.r),r.g=ta(r.g),r.b=ta(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fr?ul:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ia("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ia("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zs]:{primaries:e,whitePoint:i,transfer:ul,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var bt=x3();function Mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ta(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oo,nu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Oo===void 0&&(Oo=hl("canvas")),Oo.width=e.width,Oo.height=e.height;let r=Oo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Oo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=hl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mr(t[i]/255)*255):t[i]=Mr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v3=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v3++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bh(r[o].image)):s.push(bh(r[o]))}else s=bh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function bh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?nu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _3=0,Mh=new O,dn=class n extends Tr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=as,r=as,s=Gn,o=ir,a=ci,l=Wi,c=n.DEFAULT_ANISOTROPY,u=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_3++}),this.uuid=ls(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ed;dn.DEFAULT_ANISOTROPY=1;var Et=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],m=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,_=(d+1)/2,T=(p+1)/2,D=(u+f)/4,N=(h+m)/4,F=(x+g)/4;return w>_&&w>T?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=D/i,s=N/i):_>T?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=D/r,s=F/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=N/s,r=F/s),this.set(i,r,s,t),this}let S=Math.sqrt((g-x)*(g-x)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(h-m)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},iu=class extends Tr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new dn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ra(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends iu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},dl=class extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=li,this.minFilter=li,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ru=class extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=li,this.minFilter=li,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),Ec.subVectors(this.max,Qa),zo.subVectors(e.a,Qa),ko.subVectors(e.b,Qa),Vo.subVectors(e.c,Qa),ts.subVectors(ko,zo),ns.subVectors(Vo,ko),Vs.subVectors(zo,Vo);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Vs.z,Vs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Vs.z,0,-Vs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Vs.y,Vs.x,0];return!Sh(t,zo,ko,Vo,Ec)||(t=[1,0,0,0,1,0,0,0,1],!Sh(t,zo,ko,Vo,Ec))?!1:(Ac.crossVectors(ts,ns),t=[Ac.x,Ac.y,Ac.z],Sh(t,zo,ko,Vo,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gr=[new O,new O,new O,new O,new O,new O,new O,new O],zi=new O,Tc=new Ri,zo=new O,ko=new O,Vo=new O,ts=new O,ns=new O,Vs=new O,Qa=new O,Ec=new O,Ac=new O,Gs=new O;function Sh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gs.fromArray(n,s);let a=r.x*Math.abs(Gs.x)+r.y*Math.abs(Gs.y)+r.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),u=i.dot(Gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var y3=new Ri,el=new O,wh=new O,Er=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):y3.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;el.subVectors(e,this.center);let t=el.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(el,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(el.copy(e.center).add(wh)),this.expandByPoint(el.copy(e.center).sub(wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xr=new O,Th=new O,Cc=new O,is=new O,Eh=new O,Rc=new O,Ah=new O,$s=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xr.copy(this.origin).addScaledVector(this.direction,t),xr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Th.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),is.copy(this.origin).sub(Th);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Cc),a=is.dot(this.direction),l=-is.dot(Cc),c=is.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*l-a,f=o*a-l,x=s*u,h>=0)if(f>=-x)if(f<=x){let m=1/u;h*=m,f*=m,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Th).addScaledVector(Cc,f),d}intersectSphere(e,t){xr.subVectors(e.center,this.origin);let i=xr.dot(this.direction),r=xr.dot(xr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xr)!==null}intersectTriangle(e,t,i,r,s){Eh.subVectors(t,e),Rc.subVectors(i,e),Ah.crossVectors(Eh,Rc);let o=this.direction.dot(Ah),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let l=a*this.direction.dot(Rc.crossVectors(is,Rc));if(l<0)return null;let c=a*this.direction.dot(Eh.cross(is));if(c<0||l+c>o)return null;let u=-a*is.dot(Ah);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(e,t,i,r,s,o,a,l,c,u,h,f,d,x,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,d,x,m,g)}set(e,t,i,r,s,o,a,l,c,u,h,f,d,x,m,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Go.setFromMatrixColumn(e,0).length(),s=1/Go.setFromMatrixColumn(e,1).length(),o=1/Go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,x=a*u,m=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+x*c,t[5]=f-m*c,t[9]=-a*l,t[2]=m-f*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,x=c*u,m=c*h;t[0]=f+m*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=m+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,x=c*u,m=c*h;t[0]=f-m*a,t[4]=-o*h,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=m-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,x=a*u,m=a*h;t[0]=l*u,t[4]=x*c-d,t[8]=f*c+m,t[1]=l*h,t[5]=m*c+f,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,x=a*l,m=a*c;t[0]=l*u,t[4]=m-f*h,t[8]=x*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+x,t[10]=f-m*h}else if(e.order==="XZY"){let f=o*l,d=o*c,x=a*l,m=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+m,t[5]=o*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=a*u,t[10]=m*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b3,e,M3)}lookAt(e,t,i){let r=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),rs.crossVectors(i,pi),rs.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),rs.crossVectors(i,pi)),rs.normalize(),Ic.crossVectors(pi,rs),r[0]=rs.x,r[4]=Ic.x,r[8]=pi.x,r[1]=rs.y,r[5]=Ic.y,r[9]=pi.y,r[2]=rs.z,r[6]=Ic.z,r[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],x=i[2],m=i[6],g=i[10],p=i[14],S=i[3],w=i[7],_=i[11],T=i[15],D=r[0],N=r[4],F=r[8],C=r[12],A=r[1],B=r[5],V=r[9],$=r[13],ee=r[2],H=r[6],W=r[10],oe=r[14],Y=r[3],Q=r[7],fe=r[11],xe=r[15];return s[0]=o*D+a*A+l*ee+c*Y,s[4]=o*N+a*B+l*H+c*Q,s[8]=o*F+a*V+l*W+c*fe,s[12]=o*C+a*$+l*oe+c*xe,s[1]=u*D+h*A+f*ee+d*Y,s[5]=u*N+h*B+f*H+d*Q,s[9]=u*F+h*V+f*W+d*fe,s[13]=u*C+h*$+f*oe+d*xe,s[2]=x*D+m*A+g*ee+p*Y,s[6]=x*N+m*B+g*H+p*Q,s[10]=x*F+m*V+g*W+p*fe,s[14]=x*C+m*$+g*oe+p*xe,s[3]=S*D+w*A+_*ee+T*Y,s[7]=S*N+w*B+_*H+T*Q,s[11]=S*F+w*V+_*W+T*fe,s[15]=S*C+w*$+_*oe+T*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],x=e[3],m=e[7],g=e[11],p=e[15];return x*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*d-i*l*d)+m*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+g*(+t*c*h-t*a*d-s*o*h+i*o*d+s*a*u-i*c*u)+p*(-r*a*u-t*l*h+t*a*f+r*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],x=e[12],m=e[13],g=e[14],p=e[15],S=h*g*c-m*f*c+m*l*d-a*g*d-h*l*p+a*f*p,w=x*f*c-u*g*c-x*l*d+o*g*d+u*l*p-o*f*p,_=u*m*c-x*h*c+x*a*d-o*m*d-u*a*p+o*h*p,T=x*h*l-u*m*l-x*a*f+o*m*f+u*a*g-o*h*g,D=t*S+i*w+r*_+s*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=S*N,e[1]=(m*f*s-h*g*s-m*r*d+i*g*d+h*r*p-i*f*p)*N,e[2]=(a*g*s-m*l*s+m*r*c-i*g*c-a*r*p+i*l*p)*N,e[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*d-i*l*d)*N,e[4]=w*N,e[5]=(u*g*s-x*f*s+x*r*d-t*g*d-u*r*p+t*f*p)*N,e[6]=(x*l*s-o*g*s-x*r*c+t*g*c+o*r*p-t*l*p)*N,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*N,e[8]=_*N,e[9]=(x*h*s-u*m*s-x*i*d+t*m*d+u*i*p-t*h*p)*N,e[10]=(o*m*s-x*a*s+x*i*c-t*m*c-o*i*p+t*a*p)*N,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*d-t*a*d)*N,e[12]=T*N,e[13]=(u*m*r-x*h*r+x*i*f-t*m*f-u*i*g+t*h*g)*N,e[14]=(x*a*r-o*m*r-x*i*l+t*m*l+o*i*g-t*a*g)*N,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*f+t*a*f)*N,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,x=s*h,m=o*u,g=o*h,p=a*h,S=l*c,w=l*u,_=l*h,T=i.x,D=i.y,N=i.z;return r[0]=(1-(m+p))*T,r[1]=(d+_)*T,r[2]=(x-w)*T,r[3]=0,r[4]=(d-_)*D,r[5]=(1-(f+p))*D,r[6]=(g+S)*D,r[7]=0,r[8]=(x+w)*N,r[9]=(g-S)*N,r[10]=(1-(f+m))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Go.set(r[0],r[1],r[2]).length(),o=Go.set(r[4],r[5],r[6]).length(),a=Go.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ki.copy(this);let c=1/s,u=1/o,h=1/a;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,t.setFromRotationMatrix(ki),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Gi,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),x,m;if(l)x=s/(o-s),m=o*s/(o-s);else if(a===Gi)x=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===fl)x=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Gi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),x,m;if(l)x=1/(o-s),m=o/(o-s);else if(a===Gi)x=-2/(o-s),m=-(o+s)/(o-s);else if(a===fl)x=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Go=new O,ki=new je,b3=new O(0,0,0),M3=new O(1,1,1),rs=new O,Ic=new O,pi=new O,rp=new je,sp=new Sn,Hn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S3=0,op=new O,Ho=new Sn,vr=new je,Pc=new O,tl=new O,w3=new O,T3=new Sn,ap=new O(1,0,0),lp=new O(0,1,0),cp=new O(0,0,1),up={type:"added"},E3={type:"removed"},Wo={type:"childadded",child:null},Ch={type:"childremoved",child:null},qt=class n extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S3++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Hn,i=new Sn,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new it}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ho.setFromAxisAngle(e,t),this.quaternion.multiply(Ho),this}rotateOnWorldAxis(e,t){return Ho.setFromAxisAngle(e,t),this.quaternion.premultiply(Ho),this}rotateX(e){return this.rotateOnAxis(ap,e)}rotateY(e){return this.rotateOnAxis(lp,e)}rotateZ(e){return this.rotateOnAxis(cp,e)}translateOnAxis(e,t){return op.copy(e).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ap,e)}translateY(e){return this.translateOnAxis(lp,e)}translateZ(e){return this.translateOnAxis(cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pc.copy(e):Pc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(tl,Pc,this.up):vr.lookAt(Pc,tl,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),Ho.setFromRotationMatrix(vr),this.quaternion.premultiply(Ho.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E3),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,e,w3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,T3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>Bo(Oi({},a),{boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>Oi({},a)),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};qt.DEFAULT_UP=new O(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new O,_r=new O,Rh=new O,yr=new O,Xo=new O,qo=new O,fp=new O,Ih=new O,Ph=new O,Dh=new O,Lh=new Et,Uh=new Et,Fh=new Et,br=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vi.subVectors(e,t),r.cross(Vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Vi.subVectors(r,t),_r.subVectors(i,t),Rh.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(_r),l=Vi.dot(Rh),c=_r.dot(_r),u=_r.dot(Rh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,x=(o*u-a*l)*f;return s.set(1-d-x,x,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yr.x),l.addScaledVector(o,yr.y),l.addScaledVector(a,yr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Lh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Lh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Lh,s.x),o.addScaledVector(Uh,s.y),o.addScaledVector(Fh,s.z),o}static isFrontFacing(e,t,i,r){return Vi.subVectors(i,t),_r.subVectors(e,t),Vi.cross(_r).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),Vi.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Xo.subVectors(r,i),qo.subVectors(s,i),Ih.subVectors(e,i);let l=Xo.dot(Ih),c=qo.dot(Ih);if(l<=0&&c<=0)return t.copy(i);Ph.subVectors(e,r);let u=Xo.dot(Ph),h=qo.dot(Ph);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Xo,o);Dh.subVectors(e,s);let d=Xo.dot(Dh),x=qo.dot(Dh);if(x>=0&&d<=x)return t.copy(s);let m=d*c-l*x;if(m<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(qo,a);let g=u*x-d*h;if(g<=0&&h-u>=0&&d-x>=0)return fp.subVectors(s,r),a=(h-u)/(h-u+(d-x)),t.copy(r).addScaledVector(fp,a);let p=1/(g+m+f);return o=m*p,a=f*p,t.copy(i).addScaledVector(Xo,o).addScaledVector(qo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},m1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Dc={h:0,s:0,l:0};function Nh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=bt.workingColorSpace){if(e=g3(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Nh(o,s,e+1/3),this.g=Nh(o,s,e),this.b=Nh(o,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=m1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return bt.workingToColorSpace(Vn.copy(this),e),Math.round(dt(Vn.r*255,0,255))*65536+Math.round(dt(Vn.g*255,0,255))*256+Math.round(dt(Vn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Vn.copy(this),t);let i=Vn.r,r=Vn.g,s=Vn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Jt){bt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,i=Vn.g,r=Vn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Dc);let i=vh(ss.h,Dc.h,t),r=vh(ss.s,Dc.s,t),s=vh(ss.l,Dc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Me;Me.NAMES=m1;var A3=0,Hi=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A3++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=qs,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==Sr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==Kc&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},It=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ln=new O,Lc=new We,C3=0,hn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C3++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=eu,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lc.fromBufferAttribute(this,t),Lc.applyMatrix3(e),this.setXY(t,Lc.x,Lc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eu&&(e.usage=this.usage),e}};var ml=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var gl=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},R3=0,Ai=new je,Bh=new qt,Yo=new O,mi=new Ri,nl=new Ri,Mn=new O,xt=class n extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R3++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ud(e)?gl:ml)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yo).negate(),this.translate(Yo.x,Yo.y,Yo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];nl.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(mi.min,nl.min),mi.expandByPoint(Mn),Mn.addVectors(mi.max,nl.max),mi.expandByPoint(Mn)):(mi.expandByPoint(nl.min),mi.expandByPoint(nl.max))}mi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(Yo.fromBufferAttribute(e,c),Mn.add(Yo)),r=Math.max(r,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new O,l[F]=new O;let c=new O,u=new O,h=new O,f=new We,d=new We,x=new We,m=new O,g=new O;function p(F,C,A){c.fromBufferAttribute(i,F),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,A),f.fromBufferAttribute(s,F),d.fromBufferAttribute(s,C),x.fromBufferAttribute(s,A),u.sub(c),h.sub(c),d.sub(f),x.sub(f);let B=1/(d.x*x.y-x.x*d.y);isFinite(B)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(B),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(B),a[F].add(m),a[C].add(m),a[A].add(m),l[F].add(g),l[C].add(g),l[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,C=S.length;F<C;++F){let A=S[F],B=A.start,V=A.count;for(let $=B,ee=B+V;$<ee;$+=3)p(e.getX($+0),e.getX($+1),e.getX($+2))}let w=new O,_=new O,T=new O,D=new O;function N(F){T.fromBufferAttribute(r,F),D.copy(T);let C=a[F];w.copy(C),w.sub(T.multiplyScalar(T.dot(C))).normalize(),_.crossVectors(D,C);let B=_.dot(l[F])<0?-1:1;o.setXYZW(F,w.x,w.y,w.z,B)}for(let F=0,C=S.length;F<C;++F){let A=S[F],B=A.start,V=A.count;for(let $=B,ee=B+V;$<ee;$+=3)N(e.getX($+0)),N(e.getX($+1)),N(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*u;for(let p=0;p<u;p++)f[x++]=c[d++]}return new hn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hp=new je,Hs=new $s,Uc=new Er,dp=new O,Fc=new O,Nc=new O,Bc=new O,Oh=new O,Oc=new O,pp=new O,zc=new O,rt=class extends qt{constructor(e=new xt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Oc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Oh.fromBufferAttribute(h,e),o?Oc.addScaledVector(Oh,u):Oc.addScaledVector(Oh.sub(t),u))}t.add(Oc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(s),Hs.copy(e.ray).recast(e.near),!(Uc.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Uc,dp)===null||Hs.origin.distanceToSquared(dp)>(e.far-e.near)**2))&&(hp.copy(s).invert(),Hs.copy(e.ray).applyMatrix4(hp),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,m=f.length;x<m;x++){let g=f[x],p=o[g.materialIndex],S=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,T=w;_<T;_+=3){let D=a.getX(_),N=a.getX(_+1),F=a.getX(_+2);r=kc(this,p,e,i,c,u,h,D,N,F),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=x,p=m;g<p;g+=3){let S=a.getX(g),w=a.getX(g+1),_=a.getX(g+2);r=kc(this,o,e,i,c,u,h,S,w,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,m=f.length;x<m;x++){let g=f[x],p=o[g.materialIndex],S=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,T=w;_<T;_+=3){let D=_,N=_+1,F=_+2;r=kc(this,p,e,i,c,u,h,D,N,F),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=x,p=m;g<p;g+=3){let S=g,w=g+1,_=g+2;r=kc(this,o,e,i,c,u,h,S,w,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function I3(n,e,t,i,r,s,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Sr,a),l===null)return null;zc.copy(a),zc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zc);return c<t.near||c>t.far?null:{distance:c,point:zc.clone(),object:n}}function kc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Fc),n.getVertexPosition(l,Nc),n.getVertexPosition(c,Bc);let u=I3(n,e,t,i,Fc,Nc,Bc,pp);if(u){let h=new O;br.getBarycoord(pp,Fc,Nc,Bc,h),r&&(u.uv=br.getInterpolatedAttribute(r,a,l,c,h,new We)),s&&(u.uv1=br.getInterpolatedAttribute(s,a,l,c,h,new We)),o&&(u.normal=br.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};br.getNormal(Fc,Nc,Bc,f.normal),u.face=f,u.barycoord=h}return u}var Wn=class n extends xt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function x(m,g,p,S,w,_,T,D,N,F,C){let A=_/N,B=T/F,V=_/2,$=T/2,ee=D/2,H=N+1,W=F+1,oe=0,Y=0,Q=new O;for(let fe=0;fe<W;fe++){let xe=fe*B-$;for(let ye=0;ye<H;ye++){let Oe=ye*A-V;Q[m]=Oe*S,Q[g]=xe*w,Q[p]=ee,c.push(Q.x,Q.y,Q.z),Q[m]=0,Q[g]=0,Q[p]=D>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(ye/N),h.push(1-fe/F),oe+=1}}for(let fe=0;fe<F;fe++)for(let xe=0;xe<N;xe++){let ye=f+xe+H*fe,Oe=f+xe+H*(fe+1),ke=f+(xe+1)+H*(fe+1),et=f+(xe+1)+H*fe;l.push(ye,Oe,et),l.push(Oe,ke,et),Y+=6}a.addGroup(d,Y,C),d+=Y,f+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function io(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=io(n[t]);for(let r in i)e[r]=i[r]}return e}function P3(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var df={clone:io,merge:qn},D3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D3,this.fragmentShader=L3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=P3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xl=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new O,mp=new We,gp=new We,on=class extends xl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tu*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,mp,gp),t.subVectors(gp,mp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zo=-90,$o=1,su=class extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(Zo,$o,e,t);r.layers=this.layers,this.add(r);let s=new on(Zo,$o,e,t);s.layers=this.layers,this.add(s);let o=new on(Zo,$o,e,t);o.layers=this.layers,this.add(o);let a=new on(Zo,$o,e,t);a.layers=this.layers,this.add(a);let l=new on(Zo,$o,e,t);l.layers=this.layers,this.add(l);let c=new on(Zo,$o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},vl=class extends dn{constructor(e=[],t=to,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ou=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wn(5,5,5),s=new Ot({name:"CubemapFromEquirect",uniforms:io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Lr});s.uniforms.tEquirect.value=t;let o=new rt(r,s),a=t.minFilter;return t.minFilter===ir&&(t.minFilter=Gn),new su(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},nn=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},U3={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,i),p=this._getHandJoint(c,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U3)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Js=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_l=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kn=new O,oa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=er(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=er(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=er(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=er(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},aa=class extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jo,il=new O,Ko=new O,jo=new O,Qo=new We,rl=new We,g1=new je,Vc=new O,sl=new O,Gc=new O,xp=new We,zh=new We,vp=new We,yl=class extends qt{constructor(e=new aa){if(super(),this.isSprite=!0,this.type="Sprite",Jo===void 0){Jo=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _l(t,5);Jo.setIndex([0,1,2,0,2,3]),Jo.setAttribute("position",new oa(i,3,0,!1)),Jo.setAttribute("uv",new oa(i,2,3,!1))}this.geometry=Jo,this.material=e,this.center=new We(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ko.setFromMatrixScale(this.matrixWorld),g1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ko.multiplyScalar(-jo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Hc(Vc.set(-.5,-.5,0),jo,o,Ko,r,s),Hc(sl.set(.5,-.5,0),jo,o,Ko,r,s),Hc(Gc.set(.5,.5,0),jo,o,Ko,r,s),xp.set(0,0),zh.set(1,0),vp.set(1,1);let a=e.ray.intersectTriangle(Vc,sl,Gc,!1,il);if(a===null&&(Hc(sl.set(-.5,.5,0),jo,o,Ko,r,s),zh.set(0,1),a=e.ray.intersectTriangle(Vc,Gc,sl,!1,il),a===null))return;let l=e.ray.origin.distanceTo(il);l<e.near||l>e.far||t.push({distance:l,point:il.clone(),uv:br.getInterpolation(il,Vc,sl,Gc,xp,zh,vp,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Hc(n,e,t,i,r,s){Qo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(rl.x=s*Qo.x-r*Qo.y,rl.y=r*Qo.x+s*Qo.y):rl.copy(Qo),n.copy(e),n.x+=rl.x,n.y+=rl.y,n.applyMatrix4(g1)}var la=class extends dn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=li,u=li,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class extends hn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new je,_p=new je,Wc=[],yp=new Ri,F3=new je,ol=new rt,al=new Er,Xn=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,F3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),yp.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ea),al.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(al)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(i),e.ray.intersectsSphere(al)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ea),_p.multiplyMatrices(i,ea),ol.matrixWorld=_p,ol.raycast(e,Wc);for(let o=0,a=Wc.length;o<a;o++){let l=Wc[o];l.instanceId=s,l.object=this,t.push(l)}Wc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(r*this.count),r,this.count,ma,Xi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kh=new O,N3=new O,B3=new it,Ci=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=kh.subVectors(i,t).cross(N3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(kh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||B3.getNormalMatrix(e),r=this.coplanarPoint(kh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new Er,O3=new We(.5,.5),Xc=new O,us=class{constructor(e=new Ci,t=new Ci,i=new Ci,r=new Ci,s=new Ci,o=new Ci){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],x=s[8],m=s[9],g=s[10],p=s[11],S=s[12],w=s[13],_=s[14],T=s[15];if(r[0].setComponents(c-o,d-u,p-x,T-S).normalize(),r[1].setComponents(c+o,d+u,p+x,T+S).normalize(),r[2].setComponents(c+a,d+h,p+m,T+w).normalize(),r[3].setComponents(c-a,d-h,p-m,T-w).normalize(),i)r[4].setComponents(l,f,g,_).normalize(),r[5].setComponents(c-l,d-f,p-g,T-_).normalize();else if(r[4].setComponents(c-l,d-f,p-g,T-_).normalize(),t===Gi)r[5].setComponents(c+l,d+f,p+g,T+_).normalize();else if(t===fl)r[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=O3.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Xc.x=r.normal.x>0?e.max.x:e.min.x,Xc.y=r.normal.y>0?e.max.y:e.min.y,Xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var au=class extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bp=new je,Yh=new $s,qc=new Er,Yc=new O,bl=class extends qt{constructor(e=new xt,t=new au){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(r),qc.radius+=s,e.ray.intersectsSphere(qc)===!1)return;bp.copy(r).invert(),Yh.copy(e.ray).applyMatrix4(bp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=f,m=d;x<m;x++){let g=c.getX(x);Yc.fromBufferAttribute(h,g),Mp(Yc,g,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,m=d;x<m;x++)Yc.fromBufferAttribute(h,x),Mp(Yc,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Mp(n,e,t,i,r,s,o){let a=Yh.distanceSqToPoint(n);if(a<t){let l=new O;Yh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gi=class extends dn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ks=class extends dn{constructor(e,t,i=ds,r,s,o,a=li,l=li,c,u=na,h=1){if(u!==na&&u!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ml=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vt=class n extends xt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],x=0,m=[],g=i/2,p=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function S(){let _=new O,T=new O,D=0,N=(t-e)/i;for(let F=0;F<=s;F++){let C=[],A=F/s,B=A*(t-e)+e;for(let V=0;V<=r;V++){let $=V/r,ee=$*l+a,H=Math.sin(ee),W=Math.cos(ee);T.x=B*H,T.y=-A*i+g,T.z=B*W,h.push(T.x,T.y,T.z),_.set(H,N,W).normalize(),f.push(_.x,_.y,_.z),d.push($,1-A),C.push(x++)}m.push(C)}for(let F=0;F<r;F++)for(let C=0;C<s;C++){let A=m[C][F],B=m[C+1][F],V=m[C+1][F+1],$=m[C][F+1];(e>0||C!==0)&&(u.push(A,B,$),D+=3),(t>0||C!==s-1)&&(u.push(B,V,$),D+=3)}c.addGroup(p,D,0),p+=D}function w(_){let T=x,D=new We,N=new O,F=0,C=_===!0?e:t,A=_===!0?1:-1;for(let V=1;V<=r;V++)h.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),x++;let B=x;for(let V=0;V<=r;V++){let ee=V/r*l+a,H=Math.cos(ee),W=Math.sin(ee);N.x=C*W,N.y=g*A,N.z=C*H,h.push(N.x,N.y,N.z),f.push(0,A,0),D.x=H*.5+.5,D.y=W*.5*A+.5,d.push(D.x,D.y),x++}for(let V=0;V<r;V++){let $=T+V,ee=B+V;_===!0?u.push(ee,ee+1,$):u.push(ee+1,ee,$),F+=3}c.addGroup(p,F,_===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},js=class n extends Vt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sl=class n extends xt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let w=new O,_=new O,T=new O;for(let D=0;D<t.length;D+=3)d(t[D+0],w),d(t[D+1],_),d(t[D+2],T),l(w,_,T,S)}function l(S,w,_,T){let D=T+1,N=[];for(let F=0;F<=D;F++){N[F]=[];let C=S.clone().lerp(_,F/D),A=w.clone().lerp(_,F/D),B=D-F;for(let V=0;V<=B;V++)V===0&&F===D?N[F][V]=C:N[F][V]=C.clone().lerp(A,V/B)}for(let F=0;F<D;F++)for(let C=0;C<2*(D-F)-1;C++){let A=Math.floor(C/2);C%2===0?(f(N[F][A+1]),f(N[F+1][A]),f(N[F][A])):(f(N[F][A+1]),f(N[F+1][A+1]),f(N[F+1][A]))}}function c(S){let w=new O;for(let _=0;_<s.length;_+=3)w.x=s[_+0],w.y=s[_+1],w.z=s[_+2],w.normalize().multiplyScalar(S),s[_+0]=w.x,s[_+1]=w.y,s[_+2]=w.z}function u(){let S=new O;for(let w=0;w<s.length;w+=3){S.x=s[w+0],S.y=s[w+1],S.z=s[w+2];let _=g(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(_,1-T)}x(),h()}function h(){for(let S=0;S<o.length;S+=6){let w=o[S+0],_=o[S+2],T=o[S+4],D=Math.max(w,_,T),N=Math.min(w,_,T);D>.9&&N<.1&&(w<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function d(S,w){let _=S*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function x(){let S=new O,w=new O,_=new O,T=new O,D=new We,N=new We,F=new We;for(let C=0,A=0;C<s.length;C+=9,A+=6){S.set(s[C+0],s[C+1],s[C+2]),w.set(s[C+3],s[C+4],s[C+5]),_.set(s[C+6],s[C+7],s[C+8]),D.set(o[A+0],o[A+1]),N.set(o[A+2],o[A+3]),F.set(o[A+4],o[A+5]),T.copy(S).add(w).add(_).divideScalar(3);let B=g(T);m(D,A+0,S,B),m(N,A+2,w,B),m(F,A+4,_,B)}}function m(S,w,_,T){T<0&&S.x===1&&(o[w]=S.x-1),_.x===0&&_.z===0&&(o[w]=T/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ca=class n extends Sl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Cr=class n extends Sl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var wn=class n extends xt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],x=[],m=[],g=[];for(let p=0;p<u;p++){let S=p*f-o;for(let w=0;w<c;w++){let _=w*h-s;x.push(_,-S,0),m.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let w=S+c*p,_=S+c*(p+1),T=S+1+c*(p+1),D=S+1+c*p;d.push(w,_,D),d.push(_,T,D)}this.setIndex(d),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},wl=class n extends xt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new O,x=new We;for(let m=0;m<=r;m++){for(let g=0;g<=i;g++){let p=s+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let m=0;m<r;m++){let g=m*(i+1);for(let p=0;p<i;p++){let S=p+g,w=S,_=S+i+1,T=S+i+2,D=S+1;a.push(w,_,D),a.push(_,T,D)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Rr=class n extends xt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,f=new O,d=[],x=[],m=[],g=[];for(let p=0;p<=i;p++){let S=[],w=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let D=T/t;h.x=-e*Math.cos(r+D*s)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(r+D*s)*Math.sin(o+w*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),g.push(D+_,1-w),S.push(c++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let w=u[p][S+1],_=u[p][S],T=u[p+1][S],D=u[p+1][S+1];(p!==0||o>0)&&d.push(w,_,D),(p!==i-1||l<Math.PI)&&d.push(_,T,D)}this.setIndex(d),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ir=class n extends xt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new O,h=new O,f=new O;for(let d=0;d<=i;d++)for(let x=0;x<=r;x++){let m=x/r*s,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(m),h.y=(e+t*Math.cos(g))*Math.sin(m),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=r;x++){let m=(r+1)*d+x-1,g=(r+1)*(d-1)+x-1,p=(r+1)*(d-1)+x,S=(r+1)*d+x;o.push(m,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pn=class extends Hi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Me(16777215),this.specular=new Me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pt=class extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lu=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cu=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function z3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uu=class extends Qs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wh:s=e,a=2*t-i;break;case Xh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:o=e,l=2*i-t;break;case Xh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-t)/(r-t),m=x*x,g=m*x,p=-f*g+2*f*m-f*x,S=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*x+1,w=(-1-d)*g+(1.5+d)*m+.5*x,_=d*g-d*m;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+S*o[c+T]+w*o[l+T]+_*o[h+T];return s}},fu=class extends Qs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},hu=class extends Qs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zc(t,this.TimeBufferType),this.values=Zc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zc(e.times,Array),values:Zc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cl:t=this.InterpolantFactoryMethodDiscrete;break;case Qc:t=this.InterpolantFactoryMethodLinear;break;case $c:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cl;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return $c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&z3(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===$c,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let x=0;x!==i;++x){let m=t[h+x];if(m!==t[f+x]||m!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Qc;var fs=class extends xi{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=cl;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends xi{constructor(e,t,i,r){super(e,t,i,r)}};du.prototype.ValueTypeName="color";var pu=class extends xi{constructor(e,t,i,r){super(e,t,i,r)}};pu.prototype.ValueTypeName="number";var mu=class extends Qs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Sn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Tl=class extends xi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}};Tl.prototype.ValueTypeName="quaternion";Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends xi{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=cl;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends xi{constructor(e,t,i,r){super(e,t,i,r)}};gu.prototype.ValueTypeName="vector";var xu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},x1=new xu,vu=class{constructor(e){this.manager=e!==void 0?e:x1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vu.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pr=class extends ua{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vh=new je,Sp=new O,wp=new O,_u=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sp),wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wp),t.updateMatrixWorld(),Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Tp=new je,ll=new O,Gh=new O,Zh=class extends _u{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ll.setFromMatrixPosition(e.matrixWorld),i.position.copy(ll),Gh.copy(i.position),Gh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Gh),i.updateMatrixWorld(),r.makeTranslation(-ll.x,-ll.y,-ll.z),Tp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tp,i.coordinateSystem,i.reversedDepth)}},Dr=class extends ua{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},eo=class extends xl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$h=class extends _u{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var El=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yu=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hd="\\[\\]\\.:\\/",k3=new RegExp("["+hd+"]","g"),dd="[^"+hd+"]",V3="[^"+hd.replace("\\.","")+"]",G3=/((?:WC+[\/:])*)/.source.replace("WC",dd),H3=/(WCOD+)?/.source.replace("WCOD",V3),W3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),X3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),q3=new RegExp("^"+G3+H3+W3+X3+"$"),Y3=["material","materials","bones","map"],Jh=class{constructor(e,t,i){let r=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k3,"")}static parseTrackName(e){let t=q3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Y3.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Jh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kb=new Float32Array(1);function pd(n,e,t,i){let r=Z3(i);switch(t){case sd:return n*e;case ma:return n*e/r.components*r.byteLength;case Uu:return n*e/r.components*r.byteLength;case ad:return n*e*2/r.components*r.byteLength;case Fu:return n*e*2/r.components*r.byteLength;case od:return n*e*3/r.components*r.byteLength;case ci:return n*e*4/r.components*r.byteLength;case Nu:return n*e*4/r.components*r.byteLength;case Pl:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ou:case ku:return Math.max(n,16)*Math.max(e,8)/4;case Bu:case zu:return Math.max(n,8)*Math.max(e,8)/2;case Vu:case Gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ju:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ef:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sf:case of:case af:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lf:case cf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uf:case ff:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z3(n){switch(n){case Wi:case td:return{byteLength:1,components:1};case ha:case nd:case rr:return{byteLength:2,components:1};case Du:case Lu:return{byteLength:2,components:4};case ds:case Pu:case Xi:return{byteLength:4,components:1};case id:case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function V1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Q3(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],m=h[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let m=h[d];n.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Qx=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mv=`#ifdef USE_NORMALMAP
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
#endif`,Sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ov=`float getShadowMask() {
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e_=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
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
}`,o_=`#if DEPTH_PACKING == 3200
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
}`,a_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,__=`#define NORMAL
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
}`,y_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,E_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,I_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:rx,alphatest_pars_fragment:sx,aomap_fragment:ox,aomap_pars_fragment:ax,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:ux,beginnormal_vertex:fx,bsdfs:hx,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:vx,color_fragment:_x,color_pars_fragment:yx,color_pars_vertex:bx,color_vertex:Mx,common:Sx,cube_uv_reflection_fragment:wx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ex,displacementmap_vertex:Ax,emissivemap_fragment:Cx,emissivemap_pars_fragment:Rx,colorspace_fragment:Ix,colorspace_pars_fragment:Px,envmap_fragment:Dx,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Ux,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:qx,envmap_vertex:Nx,fog_vertex:Bx,fog_pars_vertex:Ox,fog_fragment:zx,fog_pars_fragment:kx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:Yx,lights_toon_pars_fragment:Zx,lights_phong_fragment:$x,lights_phong_pars_fragment:Jx,lights_physical_fragment:Kx,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:ev,lights_fragment_end:tv,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:sv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:fv,morphinstance_vertex:hv,morphcolor_vertex:dv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:xv,normal_fragment_maps:vv,normal_pars_fragment:_v,normal_pars_vertex:yv,normal_vertex:bv,normalmap_pars_fragment:Mv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:wv,clearcoat_pars_fragment:Tv,iridescence_pars_fragment:Ev,opaque_fragment:Av,packing:Cv,premultiplied_alpha_fragment:Rv,project_vertex:Iv,dithering_fragment:Pv,dithering_pars_fragment:Dv,roughnessmap_fragment:Lv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Fv,shadowmap_pars_vertex:Nv,shadowmap_vertex:Bv,shadowmask_pars_fragment:Ov,skinbase_vertex:zv,skinning_pars_vertex:kv,skinning_vertex:Vv,skinnormal_vertex:Gv,specularmap_fragment:Hv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:qv,transmission_fragment:Yv,transmission_pars_fragment:Zv,uv_pars_fragment:$v,uv_pars_vertex:Jv,uv_vertex:Kv,worldpos_vertex:jv,background_vert:Qv,background_frag:e_,backgroundCube_vert:t_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:r_,depth_vert:s_,depth_frag:o_,distanceRGBA_vert:a_,distanceRGBA_frag:l_,equirect_vert:c_,equirect_frag:u_,linedashed_vert:f_,linedashed_frag:h_,meshbasic_vert:d_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:x_,meshmatcap_frag:v_,meshnormal_vert:__,meshnormal_frag:y_,meshphong_vert:b_,meshphong_frag:M_,meshphysical_vert:S_,meshphysical_frag:w_,meshtoon_vert:T_,meshtoon_frag:E_,points_vert:A_,points_frag:C_,shadow_vert:R_,shadow_frag:I_,sprite_vert:P_,sprite_frag:D_},ve={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},sr={basic:{uniforms:qn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:qn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Me(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:qn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:qn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:qn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Me(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:qn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:qn([ve.points,ve.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:qn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:qn([ve.common,ve.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:qn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:qn([ve.sprite,ve.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:qn([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:qn([ve.lights,ve.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};sr.physical={uniforms:qn([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var pf={r:0,b:0,g:0},ro=new Hn,L_=new je;function U_(n,e,t,i,r,s,o){let a=new Me(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function x(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function m(w){let _=!1,T=x(w);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,_){let T=x(_);T&&(T.isCubeTexture||T.mapping===Rl)?(u===void 0&&(u=new rt(new Wn(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:io(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,N,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ro.copy(_.backgroundRotation),ro.x*=-1,ro.y*=-1,ro.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(ro)),u.material.toneMapped=bt.getTransfer(T.colorSpace)!==Lt,(h!==T||f!==T.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new rt(new wn(2,2),new Ot({name:"BackgroundMaterial",uniforms:io(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=bt.getTransfer(T.colorSpace)!==Lt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,_){w.getRGB(pf,fd(n)),i.buffers.color.setClear(pf.r,pf.g,pf.b,_,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:m,addToRenderList:g,dispose:S}}function F_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(A,B,V,$,ee){let H=!1,W=h($,V,B);s!==W&&(s=W,c(s.object)),H=d(A,$,V,ee),H&&x(A,$,V,ee),ee!==null&&e.update(ee,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(A,B,V,$),ee!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,B,V){let $=V.wireframe===!0,ee=i[A.id];ee===void 0&&(ee={},i[A.id]=ee);let H=ee[B.id];H===void 0&&(H={},ee[B.id]=H);let W=H[$];return W===void 0&&(W=f(l()),H[$]=W),W}function f(A){let B=[],V=[],$=[];for(let ee=0;ee<t;ee++)B[ee]=0,V[ee]=0,$[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:$,object:A,attributes:{},index:null}}function d(A,B,V,$){let ee=s.attributes,H=B.attributes,W=0,oe=V.getAttributes();for(let Y in oe)if(oe[Y].location>=0){let fe=ee[Y],xe=H[Y];if(xe===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(xe=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(xe=A.instanceColor)),fe===void 0||fe.attribute!==xe||xe&&fe.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==$}function x(A,B,V,$){let ee={},H=B.attributes,W=0,oe=V.getAttributes();for(let Y in oe)if(oe[Y].location>=0){let fe=H[Y];fe===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(fe=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(fe=A.instanceColor));let xe={};xe.attribute=fe,fe&&fe.data&&(xe.data=fe.data),ee[Y]=xe,W++}s.attributes=ee,s.attributesNum=W,s.index=$}function m(){let A=s.newAttributes;for(let B=0,V=A.length;B<V;B++)A[B]=0}function g(A){p(A,0)}function p(A,B){let V=s.newAttributes,$=s.enabledAttributes,ee=s.attributeDivisors;V[A]=1,$[A]===0&&(n.enableVertexAttribArray(A),$[A]=1),ee[A]!==B&&(n.vertexAttribDivisor(A,B),ee[A]=B)}function S(){let A=s.newAttributes,B=s.enabledAttributes;for(let V=0,$=B.length;V<$;V++)B[V]!==A[V]&&(n.disableVertexAttribArray(V),B[V]=0)}function w(A,B,V,$,ee,H,W){W===!0?n.vertexAttribIPointer(A,B,V,ee,H):n.vertexAttribPointer(A,B,V,$,ee,H)}function _(A,B,V,$){m();let ee=$.attributes,H=V.getAttributes(),W=B.defaultAttributeValues;for(let oe in H){let Y=H[oe];if(Y.location>=0){let Q=ee[oe];if(Q===void 0&&(oe==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),oe==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Q!==void 0){let fe=Q.normalized,xe=Q.itemSize,ye=e.get(Q);if(ye===void 0)continue;let Oe=ye.buffer,ke=ye.type,et=ye.bytesPerElement,ue=ke===n.INT||ke===n.UNSIGNED_INT||Q.gpuType===Pu;if(Q.isInterleavedBufferAttribute){let pe=Q.data,Ae=pe.stride,qe=Q.offset;if(pe.isInstancedInterleavedBuffer){for(let Be=0;Be<Y.locationSize;Be++)p(Y.location+Be,pe.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Be=0;Be<Y.locationSize;Be++)g(Y.location+Be);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let Be=0;Be<Y.locationSize;Be++)w(Y.location+Be,xe/Y.locationSize,ke,fe,Ae*et,(qe+xe/Y.locationSize*Be)*et,ue)}else{if(Q.isInstancedBufferAttribute){for(let pe=0;pe<Y.locationSize;pe++)p(Y.location+pe,Q.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pe=0;pe<Y.locationSize;pe++)g(Y.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let pe=0;pe<Y.locationSize;pe++)w(Y.location+pe,xe/Y.locationSize,ke,fe,xe*et,xe/Y.locationSize*pe*et,ue)}}else if(W!==void 0){let fe=W[oe];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(Y.location,fe);break;case 3:n.vertexAttrib3fv(Y.location,fe);break;case 4:n.vertexAttrib4fv(Y.location,fe);break;default:n.vertexAttrib1fv(Y.location,fe)}}}}S()}function T(){F();for(let A in i){let B=i[A];for(let V in B){let $=B[V];for(let ee in $)u($[ee].object),delete $[ee];delete B[V]}delete i[A]}}function D(A){if(i[A.id]===void 0)return;let B=i[A.id];for(let V in B){let $=B[V];for(let ee in $)u($[ee].object),delete $[ee];delete B[V]}delete i[A.id]}function N(A){for(let B in i){let V=i[B];if(V[A.id]===void 0)continue;let $=V[A.id];for(let ee in $)u($[ee].object),delete $[ee];delete V[A.id]}}function F(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:m,enableAttribute:g,disableUnusedAttributes:S}}function N_(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let x=0;for(let m=0;m<h;m++)x+=u[m]*f[m];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function B_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(N){return!(N!==ci&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let F=N===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Wi&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Xi&&!F)}function l(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:T,maxSamples:D}}function O_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ci,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{let S=s?0:i,w=S*4,_=p.clippingState||null;l.value=_,_=u(x,f,w,d);for(let T=0;T!==w;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,x){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=l.value,x!==!0||g===null){let p=d+m*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,_=d;w!==m;++w,_+=4)o.copy(h[w]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function z_(n){let e=new WeakMap;function t(o,a){return a===Cu?o.mapping=to:a===Ru&&(o.mapping=no),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cu||a===Ru)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ou(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var xa=4,v1=[.125,.215,.35,.446,.526,.582],ao=20,md=new eo,_1=new Me,gd=null,xd=0,vd=0,_d=!1,oo=(1+Math.sqrt(5))/2,ga=1/oo,y1=[new O(-oo,ga,0),new O(oo,ga,0),new O(-ga,0,oo),new O(ga,0,oo),new O(0,oo,-ga),new O(0,oo,ga),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],k_=new O,xf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=k_}=s;gd=this._renderer.getRenderTarget(),xd=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gd,xd,vd),this._renderer.xr.enabled=_d,e.scissorTest=!1,mf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===to||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gd=this._renderer.getRenderTarget(),xd=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:rr,format:ci,colorSpace:Zs,depthBuffer:!1},r=b1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=b1(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(s)),this._blurMaterial=G_(s,e,t)}return r}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,md)}_sceneToCubeUV(e,t,i,r,s){let l=new on(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(_1),h.toneMapping=Ur,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let m=new It({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),g=new rt(new Wn,m),p=!1,S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,p=!0):(m.color.copy(_1),p=!0);for(let w=0;w<6;w++){let _=w%3;_===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):_===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let T=this._cubeSize;mf(r,_*T,w>2?T:0,T,T),h.setRenderTarget(r),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===to||e.mapping===no;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=S1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=M1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;mf(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,md)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=y1[(r-s-1)%y1.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new rt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ao-1),m=s/x,g=isFinite(s)?1+Math.floor(u*m):ao;g>ao&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ao}`);let p=[],S=0;for(let N=0;N<ao;++N){let F=N/m,C=Math.exp(-F*F/2);p.push(C),N===0?S+=C:N<g&&(S+=2*C)}for(let N=0;N<p.length;N++)p[N]=p[N]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=x,f.mipInt.value=w-i;let _=this._sizeLods[r],T=3*_*(r>w-xa?r-w+xa:0),D=4*(this._cubeSize-_);mf(t,T,D,3*_,2*_),l.setRenderTarget(t),l.render(h,md)}};function V_(n){let e=[],t=[],i=[],r=n,s=n-xa+1+v1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-xa?l=v1[o-n+xa-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,m=3,g=2,p=1,S=new Float32Array(m*x*d),w=new Float32Array(g*x*d),_=new Float32Array(p*x*d);for(let D=0;D<d;D++){let N=D%3*2/3-1,F=D>2?0:-1,C=[N,F,0,N+2/3,F,0,N+2/3,F+1,0,N,F,0,N+2/3,F+1,0,N,F+1,0];S.set(C,m*x*D),w.set(f,g*x*D);let A=[D,D,D,D,D,D];_.set(A,p*x*D)}let T=new xt;T.setAttribute("position",new hn(S,m)),T.setAttribute("uv",new hn(w,g)),T.setAttribute("faceIndex",new hn(_,p)),e.push(T),r>xa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function b1(n,e,t){let i=new jn(n,e,t);return i.texture.mapping=Rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mf(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function G_(n,e,t){let i=new Float32Array(ao),r=new O(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:ao,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function M1(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function S1(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Rd(){return`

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
	`}function H_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cu||l===Ru,u=l===to||l===no;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new xf(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new xf(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function W_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ia("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function X_(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,x=h.attributes.position,m=0;if(d!==null){let S=d.array;m=d.version;for(let w=0,_=S.length;w<_;w+=3){let T=S[w+0],D=S[w+1],N=S[w+2];f.push(T,D,D,N,N,T)}}else if(x!==void 0){let S=x.array;m=x.version;for(let w=0,_=S.length/3-1;w<_;w+=3){let T=w+0,D=w+1,N=w+2;f.push(T,D,D,N,N,T)}}else return;let g=new(ud(f)?gl:ml)(f,1);g.version=m;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function q_(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function c(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,s,f*o,x),t.update(d,i,x))}function u(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,x);let g=0;for(let p=0;p<x;p++)g+=d[p];t.update(g,i,1)}function h(f,d,x,m){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,m,0,x);let p=0;for(let S=0;S<x;S++)p+=d[S]*m[S];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Y_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Z_(n,e,t){let i=new WeakMap,r=new Et;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let C=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;d===!0&&(w=1),x===!0&&(w=2),m===!0&&(w=3);let _=a.attributes.position.count*w,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let D=new Float32Array(_*T*4*h),N=new dl(D,_,T,h);N.type=Xi,N.needsUpdate=!0;let F=w*4;for(let A=0;A<h;A++){let B=g[A],V=p[A],$=S[A],ee=_*T*4*A;for(let H=0;H<B.count;H++){let W=H*F;d===!0&&(r.fromBufferAttribute(B,H),D[ee+W+0]=r.x,D[ee+W+1]=r.y,D[ee+W+2]=r.z,D[ee+W+3]=0),x===!0&&(r.fromBufferAttribute(V,H),D[ee+W+4]=r.x,D[ee+W+5]=r.y,D[ee+W+6]=r.z,D[ee+W+7]=0),m===!0&&(r.fromBufferAttribute($,H),D[ee+W+8]=r.x,D[ee+W+9]=r.y,D[ee+W+10]=r.z,D[ee+W+11]=$.itemSize===4?r.w:1)}}f={count:h,texture:N,size:new We(_,T)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function $_(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var G1=new dn,w1=new Ks(1,1),H1=new dl,W1=new ru,X1=new vl,T1=[],E1=[],A1=new Float32Array(16),C1=new Float32Array(9),R1=new Float32Array(4);function _a(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=T1[r];if(s===void 0&&(s=new Float32Array(r),T1[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _f(n,e){let t=E1[e];t===void 0&&(t=new Int32Array(e),E1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function J_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function Q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;R1.set(i),n.uniformMatrix2fv(this.addr,!1,R1),gn(t,i)}}function ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;C1.set(i),n.uniformMatrix3fv(this.addr,!1,C1),gn(t,i)}}function ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;A1.set(i),n.uniformMatrix4fv(this.addr,!1,A1),gn(t,i)}}function iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function fy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(w1.compareFunction=ld,s=w1):s=G1,t.setTexture2D(e||s,r)}function hy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||W1,r)}function dy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||X1,r)}function py(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||H1,r)}function my(n){switch(n){case 5126:return J_;case 35664:return K_;case 35665:return j_;case 35666:return Q_;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return ry;case 35668:case 35672:return sy;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(n,e){n.uniform1fv(this.addr,e)}function xy(n,e){let t=_a(e,this.size,2);n.uniform2fv(this.addr,t)}function vy(n,e){let t=_a(e,this.size,3);n.uniform3fv(this.addr,t)}function _y(n,e){let t=_a(e,this.size,4);n.uniform4fv(this.addr,t)}function yy(n,e){let t=_a(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function by(n,e){let t=_a(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function My(n,e){let t=_a(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Sy(n,e){n.uniform1iv(this.addr,e)}function wy(n,e){n.uniform2iv(this.addr,e)}function Ty(n,e){n.uniform3iv(this.addr,e)}function Ey(n,e){n.uniform4iv(this.addr,e)}function Ay(n,e){n.uniform1uiv(this.addr,e)}function Cy(n,e){n.uniform2uiv(this.addr,e)}function Ry(n,e){n.uniform3uiv(this.addr,e)}function Iy(n,e){n.uniform4uiv(this.addr,e)}function Py(n,e,t){let i=this.cache,r=e.length,s=_f(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||G1,s[o])}function Dy(n,e,t){let i=this.cache,r=e.length,s=_f(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||W1,s[o])}function Ly(n,e,t){let i=this.cache,r=e.length,s=_f(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||X1,s[o])}function Uy(n,e,t){let i=this.cache,r=e.length,s=_f(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||H1,s[o])}function Fy(n){switch(n){case 5126:return gy;case 35664:return xy;case 35665:return vy;case 35666:return _y;case 35674:return yy;case 35675:return by;case 35676:return My;case 5124:case 35670:return Sy;case 35667:case 35671:return wy;case 35668:case 35672:return Ty;case 35669:case 35673:return Ey;case 5125:return Ay;case 36294:return Cy;case 36295:return Ry;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Uy}}var bd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=my(t.type)}},Md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fy(t.type)}},Sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},yd=/(\w+)(\])?(\[|\.)?/g;function I1(n,e){n.seq.push(e),n.map[e.id]=e}function Ny(n,e,t){let i=n.name,r=i.length;for(yd.lastIndex=0;;){let s=yd.exec(i),o=yd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){I1(t,c===void 0?new bd(a,n,e):new Md(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Sd(a),I1(t,h)),t=h}}}var va=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ny(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function P1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var By=37297,Oy=0;function zy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var D1=new it;function ky(n){bt._getMatrix(D1,bt.workingColorSpace,n);let e=`mat3( ${D1.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case ul:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function L1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zy(n.getShaderSource(e),a)}else return s}function Vy(n,e){let t=ky(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gy(n,e){let t;switch(e){case $p:t="Linear";break;case Jp:t="Reinhard";break;case Kp:t="Cineon";break;case jp:t="ACESFilmic";break;case e1:t="AgX";break;case t1:t="Neutral";break;case Qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gf=new O;function Hy(){bt.getLuminanceCoefficients(gf);let n=gf.x.toFixed(4),e=gf.y.toFixed(4),t=gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function Xy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fl(n){return n!==""}function U1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function F1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(n){return n.replace(Yy,$y)}var Zy=new Map;function $y(n,e){let t=st[e];if(t===void 0){let i=Zy.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wd(t)}var Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N1(n){return n.replace(Jy,Ky)}function Ky(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function B1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function jy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===nr&&(e="SHADOWMAP_TYPE_VSM"),e}function Qy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case to:case no:e="ENVMAP_TYPE_CUBE";break;case Rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e4(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===no&&(e="ENVMAP_MODE_REFRACTION"),e}function t4(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Cl:e="ENVMAP_BLENDING_MULTIPLY";break;case Yp:e="ENVMAP_BLENDING_MIX";break;case Zp:e="ENVMAP_BLENDING_ADD";break}return e}function n4(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function i4(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jy(t),c=Qy(t),u=e4(t),h=t4(t),f=n4(t),d=Wy(t),x=Xy(s),m=r.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fl).join(`
`),p.length>0&&(p+=`
`)):(g=[B1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),p=[B1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ur?"#define TONE_MAPPING":"",t.toneMapping!==Ur?st.tonemapping_pars_fragment:"",t.toneMapping!==Ur?Gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Vy("linearToOutputTexel",t.outputColorSpace),Hy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fl).join(`
`)),o=wd(o),o=U1(o,t),o=F1(o,t),a=wd(a),a=U1(a,t),a=F1(a,t),o=N1(o),a=N1(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=S+g+o,_=S+p+a,T=P1(r,r.VERTEX_SHADER,w),D=P1(r,r.FRAGMENT_SHADER,_);r.attachShader(m,T),r.attachShader(m,D),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function N(B){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(m)||"",$=r.getShaderInfoLog(T)||"",ee=r.getShaderInfoLog(D)||"",H=V.trim(),W=$.trim(),oe=ee.trim(),Y=!0,Q=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,T,D);else{let fe=L1(r,T,"vertex"),xe=L1(r,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+H+`
`+fe+`
`+xe)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||oe==="")&&(Q=!1);Q&&(B.diagnostics={runnable:Y,programLog:H,vertexShader:{log:W,prefix:g},fragmentShader:{log:oe,prefix:p}})}r.deleteShader(T),r.deleteShader(D),F=new va(r,m),C=qy(r,m)}let F;this.getUniforms=function(){return F===void 0&&N(this),F};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(m,By)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Oy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=D,this}var r4=0,Td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ed(e),t.set(e,i)),i}},Ed=class{constructor(e){this.id=r4++,this.code=e,this.usedTimes=0}};function s4(n,e,t,i,r,s,o){let a=new pl,l=new Td,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(C){return c.add(C),C===0?"uv":`uv${C}`}function g(C,A,B,V,$){let ee=V.fog,H=$.geometry,W=C.isMeshStandardMaterial?V.environment:null,oe=(C.isMeshStandardMaterial?t:e).get(C.envMap||W),Y=oe&&oe.mapping===Rl?oe.image.height:null,Q=x[C.type];C.precision!==null&&(d=r.getMaxPrecision(C.precision),d!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",d,"instead."));let fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xe=fe!==void 0?fe.length:0,ye=0;H.morphAttributes.position!==void 0&&(ye=1),H.morphAttributes.normal!==void 0&&(ye=2),H.morphAttributes.color!==void 0&&(ye=3);let Oe,ke,et,ue;if(Q){let Fe=sr[Q];Oe=Fe.vertexShader,ke=Fe.fragmentShader}else Oe=C.vertexShader,ke=C.fragmentShader,l.update(C),et=l.getVertexShaderID(C),ue=l.getFragmentShaderID(C);let pe=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),qe=$.isInstancedMesh===!0,Be=$.isBatchedMesh===!0,ut=!!C.map,yn=!!C.matcap,z=!!oe,zt=!!C.aoMap,Ke=!!C.lightMap,Ye=!!C.bumpMap,Ie=!!C.normalMap,kt=!!C.displacementMap,Pe=!!C.emissiveMap,nt=!!C.metalnessMap,rn=!!C.roughnessMap,Xt=C.anisotropy>0,U=C.clearcoat>0,E=C.dispersion>0,J=C.iridescence>0,le=C.sheen>0,me=C.transmission>0,ae=Xt&&!!C.anisotropyMap,Ue=U&&!!C.clearcoatMap,M=U&&!!C.clearcoatNormalMap,R=U&&!!C.clearcoatRoughnessMap,b=J&&!!C.iridescenceMap,v=J&&!!C.iridescenceThicknessMap,y=le&&!!C.sheenColorMap,P=le&&!!C.sheenRoughnessMap,k=!!C.specularMap,G=!!C.specularColorMap,re=!!C.specularIntensityMap,L=me&&!!C.transmissionMap,j=me&&!!C.thicknessMap,K=!!C.gradientMap,he=!!C.alphaMap,Z=C.alphaTest>0,se=!!C.alphaHash,ne=!!C.extensions,ce=Ur;C.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Se={shaderID:Q,shaderType:C.type,shaderName:C.name,vertexShader:Oe,fragmentShader:ke,defines:C.defines,customVertexShaderID:et,customFragmentShaderID:ue,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:d,batching:Be,batchingColor:Be&&$._colorsTexture!==null,instancing:qe,instancingColor:qe&&$.instanceColor!==null,instancingMorph:qe&&$.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Zs,alphaToCoverage:!!C.alphaToCoverage,map:ut,matcap:yn,envMap:z,envMapMode:z&&oe.mapping,envMapCubeUVHeight:Y,aoMap:zt,lightMap:Ke,bumpMap:Ye,normalMap:Ie,displacementMap:f&&kt,emissiveMap:Pe,normalMapObjectSpace:Ie&&C.normalMapType===s1,normalMapTangentSpace:Ie&&C.normalMapType===hf,metalnessMap:nt,roughnessMap:rn,anisotropy:Xt,anisotropyMap:ae,clearcoat:U,clearcoatMap:Ue,clearcoatNormalMap:M,clearcoatRoughnessMap:R,dispersion:E,iridescence:J,iridescenceMap:b,iridescenceThicknessMap:v,sheen:le,sheenColorMap:y,sheenRoughnessMap:P,specularMap:k,specularColorMap:G,specularIntensityMap:re,transmission:me,transmissionMap:L,thicknessMap:j,gradientMap:K,opaque:C.transparent===!1&&C.blending===qs&&C.alphaToCoverage===!1,alphaMap:he,alphaTest:Z,alphaHash:se,combine:C.combine,mapUv:ut&&m(C.map.channel),aoMapUv:zt&&m(C.aoMap.channel),lightMapUv:Ke&&m(C.lightMap.channel),bumpMapUv:Ye&&m(C.bumpMap.channel),normalMapUv:Ie&&m(C.normalMap.channel),displacementMapUv:kt&&m(C.displacementMap.channel),emissiveMapUv:Pe&&m(C.emissiveMap.channel),metalnessMapUv:nt&&m(C.metalnessMap.channel),roughnessMapUv:rn&&m(C.roughnessMap.channel),anisotropyMapUv:ae&&m(C.anisotropyMap.channel),clearcoatMapUv:Ue&&m(C.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&m(C.clearcoatRoughnessMap.channel),iridescenceMapUv:b&&m(C.iridescenceMap.channel),iridescenceThicknessMapUv:v&&m(C.iridescenceThicknessMap.channel),sheenColorMapUv:y&&m(C.sheenColorMap.channel),sheenRoughnessMapUv:P&&m(C.sheenRoughnessMap.channel),specularMapUv:k&&m(C.specularMap.channel),specularColorMapUv:G&&m(C.specularColorMap.channel),specularIntensityMapUv:re&&m(C.specularIntensityMap.channel),transmissionMapUv:L&&m(C.transmissionMap.channel),thicknessMapUv:j&&m(C.thicknessMap.channel),alphaMapUv:he&&m(C.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ie||Xt),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!H.attributes.uv&&(ut||he),fog:!!ee,useFog:C.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:$.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ye,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:ut&&C.map.isVideoTexture===!0&&bt.getTransfer(C.map.colorSpace)===Lt,decodeVideoTextureEmissive:Pe&&C.emissiveMap.isVideoTexture===!0&&bt.getTransfer(C.emissiveMap.colorSpace)===Lt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===vt,flipSided:C.side===In,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ne&&C.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&C.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(C){let A=[];if(C.shaderID?A.push(C.shaderID):(A.push(C.customVertexShaderID),A.push(C.customFragmentShaderID)),C.defines!==void 0)for(let B in C.defines)A.push(B),A.push(C.defines[B]);return C.isRawShaderMaterial===!1&&(S(A,C),w(A,C),A.push(n.outputColorSpace)),A.push(C.customProgramCacheKey),A.join()}function S(C,A){C.push(A.precision),C.push(A.outputColorSpace),C.push(A.envMapMode),C.push(A.envMapCubeUVHeight),C.push(A.mapUv),C.push(A.alphaMapUv),C.push(A.lightMapUv),C.push(A.aoMapUv),C.push(A.bumpMapUv),C.push(A.normalMapUv),C.push(A.displacementMapUv),C.push(A.emissiveMapUv),C.push(A.metalnessMapUv),C.push(A.roughnessMapUv),C.push(A.anisotropyMapUv),C.push(A.clearcoatMapUv),C.push(A.clearcoatNormalMapUv),C.push(A.clearcoatRoughnessMapUv),C.push(A.iridescenceMapUv),C.push(A.iridescenceThicknessMapUv),C.push(A.sheenColorMapUv),C.push(A.sheenRoughnessMapUv),C.push(A.specularMapUv),C.push(A.specularColorMapUv),C.push(A.specularIntensityMapUv),C.push(A.transmissionMapUv),C.push(A.thicknessMapUv),C.push(A.combine),C.push(A.fogExp2),C.push(A.sizeAttenuation),C.push(A.morphTargetsCount),C.push(A.morphAttributeCount),C.push(A.numDirLights),C.push(A.numPointLights),C.push(A.numSpotLights),C.push(A.numSpotLightMaps),C.push(A.numHemiLights),C.push(A.numRectAreaLights),C.push(A.numDirLightShadows),C.push(A.numPointLightShadows),C.push(A.numSpotLightShadows),C.push(A.numSpotLightShadowsWithMaps),C.push(A.numLightProbes),C.push(A.shadowMapType),C.push(A.toneMapping),C.push(A.numClippingPlanes),C.push(A.numClipIntersection),C.push(A.depthPacking)}function w(C,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),C.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),C.push(a.mask)}function _(C){let A=x[C.type],B;if(A){let V=sr[A];B=df.clone(V.uniforms)}else B=C.uniforms;return B}function T(C,A){let B;for(let V=0,$=u.length;V<$;V++){let ee=u[V];if(ee.cacheKey===A){B=ee,++B.usedTimes;break}}return B===void 0&&(B=new i4(n,A,C,s),u.push(B)),B}function D(C){if(--C.usedTimes===0){let A=u.indexOf(C);u[A]=u[u.length-1],u.pop(),C.destroy()}}function N(C){l.remove(C)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:D,releaseShaderCache:N,programs:u,dispose:F}}function o4(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function a4(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function O1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function z1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,d,x,m,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=m,p.group=g),e++,p}function a(h,f,d,x,m,g){let p=o(h,f,d,x,m,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,f,d,x,m,g){let p=o(h,f,d,x,m,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||a4),i.length>1&&i.sort(f||O1),r.length>1&&r.sort(f||O1)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function l4(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new z1,n.set(i,[o])):r>=s.length?(o=new z1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function c4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Me};break;case"SpotLight":t={position:new O,direction:new O,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function u4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var f4=0;function h4(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d4(n){let e=new c4,t=u4(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,s=new je,o=new je;function a(c){let u=0,h=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,x=0,m=0,g=0,p=0,S=0,w=0,_=0,T=0,D=0,N=0;c.sort(h4);for(let C=0,A=c.length;C<A;C++){let B=c[C],V=B.color,$=B.intensity,ee=B.distance,H=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=V.r*$,h+=V.g*$,f+=V.b*$;else if(B.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(B.sh.coefficients[W],$);N++}else if(B.isDirectionalLight){let W=e.get(B);if(W.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let oe=B.shadow,Y=t.get(B);Y.shadowIntensity=oe.intensity,Y.shadowBias=oe.bias,Y.shadowNormalBias=oe.normalBias,Y.shadowRadius=oe.radius,Y.shadowMapSize=oe.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=B.shadow.matrix,S++}i.directional[d]=W,d++}else if(B.isSpotLight){let W=e.get(B);W.position.setFromMatrixPosition(B.matrixWorld),W.color.copy(V).multiplyScalar($),W.distance=ee,W.coneCos=Math.cos(B.angle),W.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),W.decay=B.decay,i.spot[m]=W;let oe=B.shadow;if(B.map&&(i.spotLightMap[T]=B.map,T++,oe.updateMatrices(B),B.castShadow&&D++),i.spotLightMatrix[m]=oe.matrix,B.castShadow){let Y=t.get(B);Y.shadowIntensity=oe.intensity,Y.shadowBias=oe.bias,Y.shadowNormalBias=oe.normalBias,Y.shadowRadius=oe.radius,Y.shadowMapSize=oe.mapSize,i.spotShadow[m]=Y,i.spotShadowMap[m]=H,_++}m++}else if(B.isRectAreaLight){let W=e.get(B);W.color.copy(V).multiplyScalar($),W.halfWidth.set(B.width*.5,0,0),W.halfHeight.set(0,B.height*.5,0),i.rectArea[g]=W,g++}else if(B.isPointLight){let W=e.get(B);if(W.color.copy(B.color).multiplyScalar(B.intensity),W.distance=B.distance,W.decay=B.decay,B.castShadow){let oe=B.shadow,Y=t.get(B);Y.shadowIntensity=oe.intensity,Y.shadowBias=oe.bias,Y.shadowNormalBias=oe.normalBias,Y.shadowRadius=oe.radius,Y.shadowMapSize=oe.mapSize,Y.shadowCameraNear=oe.camera.near,Y.shadowCameraFar=oe.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=H,i.pointShadowMatrix[x]=B.shadow.matrix,w++}i.point[x]=W,x++}else if(B.isHemisphereLight){let W=e.get(B);W.skyColor.copy(B.color).multiplyScalar($),W.groundColor.copy(B.groundColor).multiplyScalar($),i.hemi[p]=W,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let F=i.hash;(F.directionalLength!==d||F.pointLength!==x||F.spotLength!==m||F.rectAreaLength!==g||F.hemiLength!==p||F.numDirectionalShadows!==S||F.numPointShadows!==w||F.numSpotShadows!==_||F.numSpotMaps!==T||F.numLightProbes!==N)&&(i.directional.length=d,i.spot.length=m,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=_+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=N,F.directionalLength=d,F.pointLength=x,F.spotLength=m,F.rectAreaLength=g,F.hemiLength=p,F.numDirectionalShadows=S,F.numPointShadows=w,F.numSpotShadows=_,F.numSpotMaps=T,F.numLightProbes=N,i.version=f4++)}function l(c,u){let h=0,f=0,d=0,x=0,m=0,g=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let w=c[p];if(w.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),h++}else if(w.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function k1(n){let e=new d4(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function p4(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new k1(n),e.set(r,[a])):s>=o.length?(a=new k1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var m4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g4=`uniform sampler2D shadow_pass;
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
}`;function x4(n,e,t){let i=new us,r=new We,s=new We,o=new Et,a=new lu({depthPacking:r1}),l=new cu,c={},u=t.maxTextureSize,h={[Sr]:In,[In]:Sr,[vt]:vt},f=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:m4,fragmentShader:g4}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new xt;x.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new rt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let p=this.type;this.render=function(D,N,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let C=n.getRenderTarget(),A=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Lr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let $=p!==nr&&this.type===nr,ee=p===nr&&this.type!==nr;for(let H=0,W=D.length;H<W;H++){let oe=D[H],Y=oe.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let Q=Y.getFrameExtents();if(r.multiply(Q),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,Y.mapSize.y=s.y)),Y.map===null||$===!0||ee===!0){let xe=this.type!==nr?{minFilter:li,magFilter:li}:{};Y.map!==null&&Y.map.dispose(),Y.map=new jn(r.x,r.y,xe),Y.map.texture.name=oe.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let fe=Y.getViewportCount();for(let xe=0;xe<fe;xe++){let ye=Y.getViewport(xe);o.set(s.x*ye.x,s.y*ye.y,s.x*ye.z,s.y*ye.w),V.viewport(o),Y.updateMatrices(oe,xe),i=Y.getFrustum(),_(N,F,Y.camera,oe,this.type)}Y.isPointLightShadow!==!0&&this.type===nr&&S(Y,F),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,A,B)};function S(D,N){let F=e.update(m);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new jn(r.x,r.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(N,null,F,f,m,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(N,null,F,d,m,null)}function w(D,N,F,C){let A=null,B=F.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(B!==void 0)A=B;else if(A=F.isPointLight===!0?l:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let V=A.uuid,$=N.uuid,ee=c[V];ee===void 0&&(ee={},c[V]=ee);let H=ee[$];H===void 0&&(H=A.clone(),ee[$]=H,N.addEventListener("dispose",T)),A=H}if(A.visible=N.visible,A.wireframe=N.wireframe,C===nr?A.side=N.shadowSide!==null?N.shadowSide:N.side:A.side=N.shadowSide!==null?N.shadowSide:h[N.side],A.alphaMap=N.alphaMap,A.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,A.map=N.map,A.clipShadows=N.clipShadows,A.clippingPlanes=N.clippingPlanes,A.clipIntersection=N.clipIntersection,A.displacementMap=N.displacementMap,A.displacementScale=N.displacementScale,A.displacementBias=N.displacementBias,A.wireframeLinewidth=N.wireframeLinewidth,A.linewidth=N.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let V=n.properties.get(A);V.light=F}return A}function _(D,N,F,C,A){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&A===nr)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,D.matrixWorld);let $=e.update(D),ee=D.material;if(Array.isArray(ee)){let H=$.groups;for(let W=0,oe=H.length;W<oe;W++){let Y=H[W],Q=ee[Y.materialIndex];if(Q&&Q.visible){let fe=w(D,Q,C,A);D.onBeforeShadow(n,D,N,F,$,fe,Y),n.renderBufferDirect(F,null,$,fe,D,Y),D.onAfterShadow(n,D,N,F,$,fe,Y)}}}else if(ee.visible){let H=w(D,ee,C,A);D.onBeforeShadow(n,D,N,F,$,H,null),n.renderBufferDirect(F,null,$,H,D,null),D.onAfterShadow(n,D,N,F,$,H,null)}}let V=D.children;for(let $=0,ee=V.length;$<ee;$++)_(V[$],N,F,C,A)}function T(D){D.target.removeEventListener("dispose",T);for(let F in c){let C=c[F],A=D.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}var v4={[bu]:Mu,[Su]:Eu,[wu]:Au,[Ys]:Tu,[Mu]:bu,[Eu]:Su,[Au]:wu,[Tu]:Ys};function _4(n,e){function t(){let L=!1,j=new Et,K=null,he=new Et(0,0,0,0);return{setMask:function(Z){K!==Z&&!L&&(n.colorMask(Z,Z,Z,Z),K=Z)},setLocked:function(Z){L=Z},setClear:function(Z,se,ne,ce,Se){Se===!0&&(Z*=ce,se*=ce,ne*=ce),j.set(Z,se,ne,ce),he.equals(j)===!1&&(n.clearColor(Z,se,ne,ce),he.copy(j))},reset:function(){L=!1,K=null,he.set(-1,0,0,0)}}}function i(){let L=!1,j=!1,K=null,he=null,Z=null;return{setReversed:function(se){if(j!==se){let ne=e.get("EXT_clip_control");se?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),j=se;let ce=Z;Z=null,this.setClear(ce)}},getReversed:function(){return j},setTest:function(se){se?pe(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(se){K!==se&&!L&&(n.depthMask(se),K=se)},setFunc:function(se){if(j&&(se=v4[se]),he!==se){switch(se){case bu:n.depthFunc(n.NEVER);break;case Mu:n.depthFunc(n.ALWAYS);break;case Su:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case wu:n.depthFunc(n.EQUAL);break;case Tu:n.depthFunc(n.GEQUAL);break;case Eu:n.depthFunc(n.GREATER);break;case Au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=se}},setLocked:function(se){L=se},setClear:function(se){Z!==se&&(j&&(se=1-se),n.clearDepth(se),Z=se)},reset:function(){L=!1,K=null,he=null,Z=null,j=!1}}}function r(){let L=!1,j=null,K=null,he=null,Z=null,se=null,ne=null,ce=null,Se=null;return{setTest:function(Fe){L||(Fe?pe(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Fe){j!==Fe&&!L&&(n.stencilMask(Fe),j=Fe)},setFunc:function(Fe,Ct,wt){(K!==Fe||he!==Ct||Z!==wt)&&(n.stencilFunc(Fe,Ct,wt),K=Fe,he=Ct,Z=wt)},setOp:function(Fe,Ct,wt){(se!==Fe||ne!==Ct||ce!==wt)&&(n.stencilOp(Fe,Ct,wt),se=Fe,ne=Ct,ce=wt)},setLocked:function(Fe){L=Fe},setClear:function(Fe){Se!==Fe&&(n.clearStencil(Fe),Se=Fe)},reset:function(){L=!1,j=null,K=null,he=null,Z=null,se=null,ne=null,ce=null,Se=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,m=!1,g=null,p=null,S=null,w=null,_=null,T=null,D=null,N=new Me(0,0,0),F=0,C=!1,A=null,B=null,V=null,$=null,ee=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,oe=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=oe>=1):Y.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=oe>=2);let Q=null,fe={},xe=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),Oe=new Et().fromArray(xe),ke=new Et().fromArray(ye);function et(L,j,K,he){let Z=new Uint8Array(4),se=n.createTexture();n.bindTexture(L,se),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<K;ne++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Z):n.texImage2D(j+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Z);return se}let ue={};ue[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(Ys),Ye(!1),Ie(Kh),pe(n.CULL_FACE),zt(Lr);function pe(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ae(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function qe(L,j){return h[L]!==j?(n.bindFramebuffer(L,j),h[L]=j,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=j),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Be(L,j){let K=d,he=!1;if(L){K=f.get(j),K===void 0&&(K=[],f.set(j,K));let Z=L.textures;if(K.length!==Z.length||K[0]!==n.COLOR_ATTACHMENT0){for(let se=0,ne=Z.length;se<ne;se++)K[se]=n.COLOR_ATTACHMENT0+se;K.length=Z.length,he=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,he=!0);he&&n.drawBuffers(K)}function ut(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let yn={[cs]:n.FUNC_ADD,[Ip]:n.FUNC_SUBTRACT,[Pp]:n.FUNC_REVERSE_SUBTRACT};yn[Dp]=n.MIN,yn[Lp]=n.MAX;let z={[Up]:n.ZERO,[Fp]:n.ONE,[Np]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[Gp]:n.SRC_ALPHA_SATURATE,[kp]:n.DST_COLOR,[Op]:n.DST_ALPHA,[Bp]:n.ONE_MINUS_SRC_COLOR,[Kc]:n.ONE_MINUS_SRC_ALPHA,[Vp]:n.ONE_MINUS_DST_COLOR,[zp]:n.ONE_MINUS_DST_ALPHA,[Hp]:n.CONSTANT_COLOR,[Wp]:n.ONE_MINUS_CONSTANT_COLOR,[Xp]:n.CONSTANT_ALPHA,[qp]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(L,j,K,he,Z,se,ne,ce,Se,Fe){if(L===Lr){m===!0&&(Ae(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),L!==Rp){if(L!==g||Fe!==C){if((p!==cs||_!==cs)&&(n.blendEquation(n.FUNC_ADD),p=cs,_=cs),Fe)switch(L){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fa:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,w=null,T=null,D=null,N.set(0,0,0),F=0,g=L,C=Fe}return}Z=Z||j,se=se||K,ne=ne||he,(j!==p||Z!==_)&&(n.blendEquationSeparate(yn[j],yn[Z]),p=j,_=Z),(K!==S||he!==w||se!==T||ne!==D)&&(n.blendFuncSeparate(z[K],z[he],z[se],z[ne]),S=K,w=he,T=se,D=ne),(ce.equals(N)===!1||Se!==F)&&(n.blendColor(ce.r,ce.g,ce.b,Se),N.copy(ce),F=Se),g=L,C=!1}function Ke(L,j){L.side===vt?Ae(n.CULL_FACE):pe(n.CULL_FACE);let K=L.side===In;j&&(K=!K),Ye(K),L.blending===qs&&L.transparent===!1?zt(Lr):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let he=L.stencilWrite;a.setTest(he),he&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Pe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){A!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),A=L)}function Ie(L){L!==Ep?(pe(n.CULL_FACE),L!==B&&(L===Kh?n.cullFace(n.BACK):L===Ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),B=L}function kt(L){L!==V&&(W&&n.lineWidth(L),V=L)}function Pe(L,j,K){L?(pe(n.POLYGON_OFFSET_FILL),($!==j||ee!==K)&&(n.polygonOffset(j,K),$=j,ee=K)):Ae(n.POLYGON_OFFSET_FILL)}function nt(L){L?pe(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function rn(L){L===void 0&&(L=n.TEXTURE0+H-1),Q!==L&&(n.activeTexture(L),Q=L)}function Xt(L,j,K){K===void 0&&(Q===null?K=n.TEXTURE0+H-1:K=Q);let he=fe[K];he===void 0&&(he={type:void 0,texture:void 0},fe[K]=he),(he.type!==L||he.texture!==j)&&(Q!==K&&(n.activeTexture(K),Q=K),n.bindTexture(L,j||ue[L]),he.type=L,he.texture=j)}function U(){let L=fe[Q];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function M(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function R(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function b(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function v(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function y(L){Oe.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Oe.copy(L))}function P(L){ke.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ke.copy(L))}function k(L,j){let K=c.get(j);K===void 0&&(K=new WeakMap,c.set(j,K));let he=K.get(L);he===void 0&&(he=n.getUniformBlockIndex(j,L.name),K.set(L,he))}function G(L,j){let he=c.get(j).get(L);l.get(j)!==he&&(n.uniformBlockBinding(j,he,L.__bindingPointIndex),l.set(j,he))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,fe={},h={},f=new WeakMap,d=[],x=null,m=!1,g=null,p=null,S=null,w=null,_=null,T=null,D=null,N=new Me(0,0,0),F=0,C=!1,A=null,B=null,V=null,$=null,ee=null,Oe.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:Ae,bindFramebuffer:qe,drawBuffers:Be,useProgram:ut,setBlending:zt,setMaterial:Ke,setFlipSided:Ye,setCullFace:Ie,setLineWidth:kt,setPolygonOffset:Pe,setScissorTest:nt,activeTexture:rn,bindTexture:Xt,unbindTexture:U,compressedTexImage2D:E,compressedTexImage3D:J,texImage2D:b,texImage3D:v,updateUBOMapping:k,uniformBlockBinding:G,texStorage2D:M,texStorage3D:R,texSubImage2D:le,texSubImage3D:me,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ue,scissor:y,viewport:P,reset:re}}function y4(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(U){}function x(U,E){return d?new OffscreenCanvas(U,E):hl("canvas")}function m(U,E,J){let le=1,me=Xt(U);if((me.width>J||me.height>J)&&(le=J/Math.max(me.width,me.height)),le<1)if(typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&U instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&U instanceof ImageBitmap||typeof VideoFrame!="undefined"&&U instanceof VideoFrame){let ae=Math.floor(le*me.width),Ue=Math.floor(le*me.height);h===void 0&&(h=x(ae,Ue));let M=E?x(ae,Ue):h;return M.width=ae,M.height=Ue,M.getContext("2d").drawImage(U,0,0,ae,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ae+"x"+Ue+")."),M}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(U,E,J,le,me=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ae=E;if(E===n.RED&&(J===n.FLOAT&&(ae=n.R32F),J===n.HALF_FLOAT&&(ae=n.R16F),J===n.UNSIGNED_BYTE&&(ae=n.R8)),E===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ae=n.R8UI),J===n.UNSIGNED_SHORT&&(ae=n.R16UI),J===n.UNSIGNED_INT&&(ae=n.R32UI),J===n.BYTE&&(ae=n.R8I),J===n.SHORT&&(ae=n.R16I),J===n.INT&&(ae=n.R32I)),E===n.RG&&(J===n.FLOAT&&(ae=n.RG32F),J===n.HALF_FLOAT&&(ae=n.RG16F),J===n.UNSIGNED_BYTE&&(ae=n.RG8)),E===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ae=n.RG8UI),J===n.UNSIGNED_SHORT&&(ae=n.RG16UI),J===n.UNSIGNED_INT&&(ae=n.RG32UI),J===n.BYTE&&(ae=n.RG8I),J===n.SHORT&&(ae=n.RG16I),J===n.INT&&(ae=n.RG32I)),E===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),J===n.UNSIGNED_INT&&(ae=n.RGB32UI),J===n.BYTE&&(ae=n.RGB8I),J===n.SHORT&&(ae=n.RGB16I),J===n.INT&&(ae=n.RGB32I)),E===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),J===n.UNSIGNED_INT&&(ae=n.RGBA32UI),J===n.BYTE&&(ae=n.RGBA8I),J===n.SHORT&&(ae=n.RGBA16I),J===n.INT&&(ae=n.RGBA32I)),E===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),E===n.RGBA){let Ue=me?ul:bt.getTransfer(le);J===n.FLOAT&&(ae=n.RGBA32F),J===n.HALF_FLOAT&&(ae=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ae=Ue===Lt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(U,E){let J;return U?E===null||E===ds||E===da?J=n.DEPTH24_STENCIL8:E===Xi?J=n.DEPTH32F_STENCIL8:E===ha&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ds||E===da?J=n.DEPTH_COMPONENT24:E===Xi?J=n.DEPTH_COMPONENT32F:E===ha&&(J=n.DEPTH_COMPONENT16),J}function T(U,E){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==li&&U.minFilter!==Gn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function D(U){let E=U.target;E.removeEventListener("dispose",D),F(E),E.isVideoTexture&&u.delete(E)}function N(U){let E=U.target;E.removeEventListener("dispose",N),A(E)}function F(U){let E=i.get(U);if(E.__webglInit===void 0)return;let J=U.source,le=f.get(J);if(le){let me=le[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&C(U),Object.keys(le).length===0&&f.delete(J)}i.remove(U)}function C(U){let E=i.get(U);n.deleteTexture(E.__webglTexture);let J=U.source,le=f.get(J);delete le[E.__cacheKey],o.memory.textures--}function A(U){let E=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let me=0;me<E.__webglFramebuffer[le].length;me++)n.deleteFramebuffer(E.__webglFramebuffer[le][me]);else n.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)n.deleteFramebuffer(E.__webglFramebuffer[le]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=U.textures;for(let le=0,me=J.length;le<me;le++){let ae=i.get(J[le]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(J[le])}i.remove(U)}let B=0;function V(){B=0}function $(){let U=B;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),B+=1,U}function ee(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function H(U,E){let J=i.get(U);if(U.isVideoTexture&&nt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let le=U.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(J,U,E);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+E)}function W(U,E){let J=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){ue(J,U,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+E)}function oe(U,E){let J=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){ue(J,U,E);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+E)}function Y(U,E){let J=i.get(U);if(U.version>0&&J.__version!==U.version){pe(J,U,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+E)}let Q={[wr]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[jc]:n.MIRRORED_REPEAT},fe={[li]:n.NEAREST,[n1]:n.NEAREST_MIPMAP_NEAREST,[Il]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[Iu]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},xe={[o1]:n.NEVER,[h1]:n.ALWAYS,[a1]:n.LESS,[ld]:n.LEQUAL,[l1]:n.EQUAL,[f1]:n.GEQUAL,[c1]:n.GREATER,[u1]:n.NOTEQUAL};function ye(U,E){if(E.type===Xi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Gn||E.magFilter===Iu||E.magFilter===Il||E.magFilter===ir||E.minFilter===Gn||E.minFilter===Iu||E.minFilter===Il||E.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Q[E.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Q[E.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Q[E.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,fe[E.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,fe[E.minFilter]),E.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===li||E.minFilter!==Il&&E.minFilter!==ir||E.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Oe(U,E){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",D));let le=E.source,me=f.get(le);me===void 0&&(me={},f.set(le,me));let ae=ee(E);if(ae!==U.__cacheKey){me[ae]===void 0&&(me[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),me[ae].usedTimes++;let Ue=me[U.__cacheKey];Ue!==void 0&&(me[U.__cacheKey].usedTimes--,Ue.usedTimes===0&&C(E)),U.__cacheKey=ae,U.__webglTexture=me[ae].texture}return J}function ke(U,E,J){return Math.floor(Math.floor(U/J)/E)}function et(U,E,J,le){let ae=U.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,J,le,E.data);else{ae.sort((v,y)=>v.start-y.start);let Ue=0;for(let v=1;v<ae.length;v++){let y=ae[Ue],P=ae[v],k=y.start+y.count,G=ke(P.start,E.width,4),re=ke(y.start,E.width,4);P.start<=k+1&&G===re&&ke(P.start+P.count-1,E.width,4)===G?y.count=Math.max(y.count,P.start+P.count-y.start):(++Ue,ae[Ue]=P)}ae.length=Ue+1;let M=n.getParameter(n.UNPACK_ROW_LENGTH),R=n.getParameter(n.UNPACK_SKIP_PIXELS),b=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let v=0,y=ae.length;v<y;v++){let P=ae[v],k=Math.floor(P.start/4),G=Math.ceil(P.count/4),re=k%E.width,L=Math.floor(k/E.width),j=G,K=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,re,L,j,K,J,le,E.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,M),n.pixelStorei(n.UNPACK_SKIP_PIXELS,R),n.pixelStorei(n.UNPACK_SKIP_ROWS,b)}}function ue(U,E,J){let le=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=n.TEXTURE_3D);let me=Oe(U,E),ae=E.source;t.bindTexture(le,U.__webglTexture,n.TEXTURE0+J);let Ue=i.get(ae);if(ae.version!==Ue.__version||me===!0){t.activeTexture(n.TEXTURE0+J);let M=bt.getPrimaries(bt.workingColorSpace),R=E.colorSpace===Fr?null:bt.getPrimaries(E.colorSpace),b=E.colorSpace===Fr||M===R?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);let v=m(E.image,!1,r.maxTextureSize);v=rn(E,v);let y=s.convert(E.format,E.colorSpace),P=s.convert(E.type),k=w(E.internalFormat,y,P,E.colorSpace,E.isVideoTexture);ye(le,E);let G,re=E.mipmaps,L=E.isVideoTexture!==!0,j=Ue.__version===void 0||me===!0,K=ae.dataReady,he=T(E,v);if(E.isDepthTexture)k=_(E.format===pa,E.type),j&&(L?t.texStorage2D(n.TEXTURE_2D,1,k,v.width,v.height):t.texImage2D(n.TEXTURE_2D,0,k,v.width,v.height,0,y,P,null));else if(E.isDataTexture)if(re.length>0){L&&j&&t.texStorage2D(n.TEXTURE_2D,he,k,re[0].width,re[0].height);for(let Z=0,se=re.length;Z<se;Z++)G=re[Z],L?K&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,G.width,G.height,y,P,G.data):t.texImage2D(n.TEXTURE_2D,Z,k,G.width,G.height,0,y,P,G.data);E.generateMipmaps=!1}else L?(j&&t.texStorage2D(n.TEXTURE_2D,he,k,v.width,v.height),K&&et(E,v,y,P)):t.texImage2D(n.TEXTURE_2D,0,k,v.width,v.height,0,y,P,v.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){L&&j&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,k,re[0].width,re[0].height,v.depth);for(let Z=0,se=re.length;Z<se;Z++)if(G=re[Z],E.format!==ci)if(y!==null)if(L){if(K)if(E.layerUpdates.size>0){let ne=pd(G.width,G.height,E.format,E.type);for(let ce of E.layerUpdates){let Se=G.data.subarray(ce*ne/G.data.BYTES_PER_ELEMENT,(ce+1)*ne/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,ce,G.width,G.height,1,y,Se)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,G.width,G.height,v.depth,y,G.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,k,G.width,G.height,v.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,G.width,G.height,v.depth,y,P,G.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,k,G.width,G.height,v.depth,0,y,P,G.data)}else{L&&j&&t.texStorage2D(n.TEXTURE_2D,he,k,re[0].width,re[0].height);for(let Z=0,se=re.length;Z<se;Z++)G=re[Z],E.format!==ci?y!==null?L?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,G.width,G.height,y,G.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,k,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?K&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,G.width,G.height,y,P,G.data):t.texImage2D(n.TEXTURE_2D,Z,k,G.width,G.height,0,y,P,G.data)}else if(E.isDataArrayTexture)if(L){if(j&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,k,v.width,v.height,v.depth),K)if(E.layerUpdates.size>0){let Z=pd(v.width,v.height,E.format,E.type);for(let se of E.layerUpdates){let ne=v.data.subarray(se*Z/v.data.BYTES_PER_ELEMENT,(se+1)*Z/v.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,v.width,v.height,1,y,P,ne)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,v.width,v.height,v.depth,y,P,v.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,v.width,v.height,v.depth,0,y,P,v.data);else if(E.isData3DTexture)L?(j&&t.texStorage3D(n.TEXTURE_3D,he,k,v.width,v.height,v.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,v.width,v.height,v.depth,y,P,v.data)):t.texImage3D(n.TEXTURE_3D,0,k,v.width,v.height,v.depth,0,y,P,v.data);else if(E.isFramebufferTexture){if(j)if(L)t.texStorage2D(n.TEXTURE_2D,he,k,v.width,v.height);else{let Z=v.width,se=v.height;for(let ne=0;ne<he;ne++)t.texImage2D(n.TEXTURE_2D,ne,k,Z,se,0,y,P,null),Z>>=1,se>>=1}}else if(re.length>0){if(L&&j){let Z=Xt(re[0]);t.texStorage2D(n.TEXTURE_2D,he,k,Z.width,Z.height)}for(let Z=0,se=re.length;Z<se;Z++)G=re[Z],L?K&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,y,P,G):t.texImage2D(n.TEXTURE_2D,Z,k,y,P,G);E.generateMipmaps=!1}else if(L){if(j){let Z=Xt(v);t.texStorage2D(n.TEXTURE_2D,he,k,Z.width,Z.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,y,P,v)}else t.texImage2D(n.TEXTURE_2D,0,k,y,P,v);g(E)&&p(le),Ue.__version=ae.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function pe(U,E,J){if(E.image.length!==6)return;let le=Oe(U,E),me=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+J);let ae=i.get(me);if(me.version!==ae.__version||le===!0){t.activeTexture(n.TEXTURE0+J);let Ue=bt.getPrimaries(bt.workingColorSpace),M=E.colorSpace===Fr?null:bt.getPrimaries(E.colorSpace),R=E.colorSpace===Fr||Ue===M?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let b=E.isCompressedTexture||E.image[0].isCompressedTexture,v=E.image[0]&&E.image[0].isDataTexture,y=[];for(let se=0;se<6;se++)!b&&!v?y[se]=m(E.image[se],!0,r.maxCubemapSize):y[se]=v?E.image[se].image:E.image[se],y[se]=rn(E,y[se]);let P=y[0],k=s.convert(E.format,E.colorSpace),G=s.convert(E.type),re=w(E.internalFormat,k,G,E.colorSpace),L=E.isVideoTexture!==!0,j=ae.__version===void 0||le===!0,K=me.dataReady,he=T(E,P);ye(n.TEXTURE_CUBE_MAP,E);let Z;if(b){L&&j&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,re,P.width,P.height);for(let se=0;se<6;se++){Z=y[se].mipmaps;for(let ne=0;ne<Z.length;ne++){let ce=Z[ne];E.format!==ci?k!==null?L?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,0,0,ce.width,ce.height,k,ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,re,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,0,0,ce.width,ce.height,k,G,ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,re,ce.width,ce.height,0,k,G,ce.data)}}}else{if(Z=E.mipmaps,L&&j){Z.length>0&&he++;let se=Xt(y[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,re,se.width,se.height)}for(let se=0;se<6;se++)if(v){L?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,y[se].width,y[se].height,k,G,y[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,re,y[se].width,y[se].height,0,k,G,y[se].data);for(let ne=0;ne<Z.length;ne++){let Se=Z[ne].image[se].image;L?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,0,0,Se.width,Se.height,k,G,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,re,Se.width,Se.height,0,k,G,Se.data)}}else{L?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,k,G,y[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,re,k,G,y[se]);for(let ne=0;ne<Z.length;ne++){let ce=Z[ne];L?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,0,0,k,G,ce.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,re,k,G,ce.image[se])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),ae.__version=me.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function Ae(U,E,J,le,me,ae){let Ue=s.convert(J.format,J.colorSpace),M=s.convert(J.type),R=w(J.internalFormat,Ue,M,J.colorSpace),b=i.get(E),v=i.get(J);if(v.__renderTarget=E,!b.__hasExternalTextures){let y=Math.max(1,E.width>>ae),P=Math.max(1,E.height>>ae);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,ae,R,y,P,E.depth,0,Ue,M,null):t.texImage2D(me,ae,R,y,P,0,Ue,M,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,me,v.__webglTexture,0,kt(E)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,me,v.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(U,E,J){if(n.bindRenderbuffer(n.RENDERBUFFER,U),E.depthBuffer){let le=E.depthTexture,me=le&&le.isDepthTexture?le.type:null,ae=_(E.stencilBuffer,me),Ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,M=kt(E);Pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,M,ae,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,M,ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,U)}else{let le=E.textures;for(let me=0;me<le.length;me++){let ae=le[me],Ue=s.convert(ae.format,ae.colorSpace),M=s.convert(ae.type),R=w(ae.internalFormat,Ue,M,ae.colorSpace),b=kt(E);J&&Pe(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,b,R,E.width,E.height):Pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,b,R,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,R,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(E.depthTexture);le.__renderTarget=E,(!le.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let me=le.__webglTexture,ae=kt(E);if(E.depthTexture.format===na)Pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(E.depthTexture.format===pa)Pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function ut(U){let E=i.get(U),J=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let le=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){let me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",me)};le.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=le}if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let le=U.texture.mipmaps;le&&le.length>0?Be(E.__webglFramebuffer[0],U):Be(E.__webglFramebuffer,U)}else if(J){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=n.createRenderbuffer(),qe(E.__webglDepthbuffer[le],U,!1);else{let me=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ae)}}else{let le=U.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),qe(E.__webglDepthbuffer,U,!1);else{let me=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yn(U,E,J){let le=i.get(U);E!==void 0&&Ae(le.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&ut(U)}function z(U){let E=U.texture,J=i.get(U),le=i.get(E);U.addEventListener("dispose",N);let me=U.textures,ae=U.isWebGLCubeRenderTarget===!0,Ue=me.length>1;if(Ue||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=E.version,o.memory.textures++),ae){J.__webglFramebuffer=[];for(let M=0;M<6;M++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[M]=[];for(let R=0;R<E.mipmaps.length;R++)J.__webglFramebuffer[M][R]=n.createFramebuffer()}else J.__webglFramebuffer[M]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let M=0;M<E.mipmaps.length;M++)J.__webglFramebuffer[M]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let M=0,R=me.length;M<R;M++){let b=i.get(me[M]);b.__webglTexture===void 0&&(b.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Pe(U)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let M=0;M<me.length;M++){let R=me[M];J.__webglColorRenderbuffer[M]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[M]);let b=s.convert(R.format,R.colorSpace),v=s.convert(R.type),y=w(R.internalFormat,b,v,R.colorSpace,U.isXRRenderTarget===!0),P=kt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,P,y,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.RENDERBUFFER,J.__webglColorRenderbuffer[M])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),ye(n.TEXTURE_CUBE_MAP,E);for(let M=0;M<6;M++)if(E.mipmaps&&E.mipmaps.length>0)for(let R=0;R<E.mipmaps.length;R++)Ae(J.__webglFramebuffer[M][R],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+M,R);else Ae(J.__webglFramebuffer[M],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+M,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let M=0,R=me.length;M<R;M++){let b=me[M],v=i.get(b),y=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(y=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(y,v.__webglTexture),ye(y,b),Ae(J.__webglFramebuffer,U,b,n.COLOR_ATTACHMENT0+M,y,0),g(b)&&p(y)}t.unbindTexture()}else{let M=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(M=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(M,le.__webglTexture),ye(M,E),E.mipmaps&&E.mipmaps.length>0)for(let R=0;R<E.mipmaps.length;R++)Ae(J.__webglFramebuffer[R],U,E,n.COLOR_ATTACHMENT0,M,R);else Ae(J.__webglFramebuffer,U,E,n.COLOR_ATTACHMENT0,M,0);g(E)&&p(M),t.unbindTexture()}U.depthBuffer&&ut(U)}function zt(U){let E=U.textures;for(let J=0,le=E.length;J<le;J++){let me=E[J];if(g(me)){let ae=S(U),Ue=i.get(me).__webglTexture;t.bindTexture(ae,Ue),p(ae),t.unbindTexture()}}}let Ke=[],Ye=[];function Ie(U){if(U.samples>0){if(Pe(U)===!1){let E=U.textures,J=U.width,le=U.height,me=n.COLOR_BUFFER_BIT,ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(U),M=E.length>1;if(M)for(let b=0;b<E.length;b++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+b,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+b,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let R=U.texture.mipmaps;R&&R.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let b=0;b<E.length;b++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),M){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[b]);let v=i.get(E[b]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,v,0)}n.blitFramebuffer(0,0,J,le,0,0,J,le,me,n.NEAREST),l===!0&&(Ke.length=0,Ye.length=0,Ke.push(n.COLOR_ATTACHMENT0+b),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ke.push(ae),Ye.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ye)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),M)for(let b=0;b<E.length;b++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+b,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[b]);let v=i.get(E[b]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+b,n.TEXTURE_2D,v,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let E=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function kt(U){return Math.min(r.maxSamples,U.samples)}function Pe(U){let E=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function nt(U){let E=o.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function rn(U,E){let J=U.colorSpace,le=U.format,me=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==Zs&&J!==Fr&&(bt.getTransfer(J)===Lt?(le!==ci||me!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function Xt(U){return typeof HTMLImageElement!="undefined"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame!="undefined"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=V,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=oe,this.setTextureCube=Y,this.rebindTextures=yn,this.setupRenderTarget=z,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Pe}function b4(n,e){function t(i,r=Fr){let s,o=bt.getTransfer(r);if(i===Wi)return n.UNSIGNED_BYTE;if(i===Du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===td)return n.BYTE;if(i===nd)return n.SHORT;if(i===ha)return n.UNSIGNED_SHORT;if(i===Pu)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===rr)return n.HALF_FLOAT;if(i===sd)return n.ALPHA;if(i===od)return n.RGB;if(i===ci)return n.RGBA;if(i===na)return n.DEPTH_COMPONENT;if(i===pa)return n.DEPTH_STENCIL;if(i===ma)return n.RED;if(i===Uu)return n.RED_INTEGER;if(i===ad)return n.RG;if(i===Fu)return n.RG_INTEGER;if(i===Nu)return n.RGBA_INTEGER;if(i===Pl||i===Dl||i===Ll||i===Ul)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ll)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bu||i===Ou||i===zu||i===ku)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Bu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ou)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vu||i===Gu||i===Hu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vu||i===Gu)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===$u||i===Ju||i===Ku||i===ju||i===Qu||i===ef||i===tf||i===nf||i===rf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$u)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ju)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ku)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ju)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ef)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sf||i===of||i===af)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sf)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===of)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===af)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lf||i===cf||i===uf||i===ff)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===lf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ff)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===da?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var M4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S4=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ml(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ot({vertexShader:M4,fragmentShader:S4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends Tr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,m=typeof XRWebGLBinding!="undefined",g=new Ad,p={},S=t.getContextAttributes(),w=null,_=null,T=[],D=[],N=new We,F=null,C=new on;C.viewport=new Et;let A=new on;A.viewport=new Et;let B=[C,A],V=new yu,$=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let pe=T[ue];return pe===void 0&&(pe=new sa,T[ue]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ue){let pe=T[ue];return pe===void 0&&(pe=new sa,T[ue]=pe),pe.getGripSpace()},this.getHand=function(ue){let pe=T[ue];return pe===void 0&&(pe=new sa,T[ue]=pe),pe.getHandSpace()};function H(ue){let pe=D.indexOf(ue.inputSource);if(pe===-1)return;let Ae=T[pe];Ae!==void 0&&(Ae.update(ue.inputSource,ue.frame,c||o),Ae.dispatchEvent({type:ue.type,data:ue.inputSource}))}function W(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",oe);for(let ue=0;ue<T.length;ue++){let pe=D[ue];pe!==null&&(D[ue]=null,T[ue].disconnect(pe))}$=null,ee=null,g.reset();for(let ue in p)delete p[ue];e.setRenderTarget(w),d=null,f=null,h=null,r=null,_=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){s=ue,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ue){c=ue},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ue){if(r=ue,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",W),r.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(N),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,qe=null,Be=null;S.depth&&(Be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=S.stencil?pa:na,qe=S.stencil?da:ds);let ut={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ut),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new jn(f.textureWidth,f.textureHeight,{format:ci,type:Wi,depthTexture:new Ks(f.textureWidth,f.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new jn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),et.setContext(r),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(ue){for(let pe=0;pe<ue.removed.length;pe++){let Ae=ue.removed[pe],qe=D.indexOf(Ae);qe>=0&&(D[qe]=null,T[qe].disconnect(Ae))}for(let pe=0;pe<ue.added.length;pe++){let Ae=ue.added[pe],qe=D.indexOf(Ae);if(qe===-1){for(let ut=0;ut<T.length;ut++)if(ut>=D.length){D.push(Ae),qe=ut;break}else if(D[ut]===null){D[ut]=Ae,qe=ut;break}if(qe===-1)break}let Be=T[qe];Be&&Be.connect(Ae)}}let Y=new O,Q=new O;function fe(ue,pe,Ae){Y.setFromMatrixPosition(pe.matrixWorld),Q.setFromMatrixPosition(Ae.matrixWorld);let qe=Y.distanceTo(Q),Be=pe.projectionMatrix.elements,ut=Ae.projectionMatrix.elements,yn=Be[14]/(Be[10]-1),z=Be[14]/(Be[10]+1),zt=(Be[9]+1)/Be[5],Ke=(Be[9]-1)/Be[5],Ye=(Be[8]-1)/Be[0],Ie=(ut[8]+1)/ut[0],kt=yn*Ye,Pe=yn*Ie,nt=qe/(-Ye+Ie),rn=nt*-Ye;if(pe.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(rn),ue.translateZ(nt),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),Be[10]===-1)ue.projectionMatrix.copy(pe.projectionMatrix),ue.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Xt=yn+nt,U=z+nt,E=kt-rn,J=Pe+(qe-rn),le=zt*z/U*Xt,me=Ke*z/U*Xt;ue.projectionMatrix.makePerspective(E,J,le,me,Xt,U),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function xe(ue,pe){pe===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(pe.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(r===null)return;let pe=ue.near,Ae=ue.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),V.near=A.near=C.near=pe,V.far=A.far=C.far=Ae,($!==V.near||ee!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),$=V.near,ee=V.far),V.layers.mask=ue.layers.mask|6,C.layers.mask=V.layers.mask&3,A.layers.mask=V.layers.mask&5;let qe=ue.parent,Be=V.cameras;xe(V,qe);for(let ut=0;ut<Be.length;ut++)xe(Be[ut],qe);Be.length===2?fe(V,C,A):V.projectionMatrix.copy(C.projectionMatrix),ye(ue,V,qe)};function ye(ue,pe,Ae){Ae===null?ue.matrix.copy(pe.matrixWorld):(ue.matrix.copy(Ae.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(pe.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(pe.projectionMatrix),ue.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=tu*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ue){l=ue,f!==null&&(f.fixedFoveation=ue),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ue)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(ue){return p[ue]};let Oe=null;function ke(ue,pe){if(u=pe.getViewerPose(c||o),x=pe,u!==null){let Ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let qe=!1;Ae.length!==V.cameras.length&&(V.cameras.length=0,qe=!0);for(let z=0;z<Ae.length;z++){let zt=Ae[z],Ke=null;if(d!==null)Ke=d.getViewport(zt);else{let Ie=h.getViewSubImage(f,zt);Ke=Ie.viewport,z===0&&(e.setRenderTargetTextures(_,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(_))}let Ye=B[z];Ye===void 0&&(Ye=new on,Ye.layers.enable(z),Ye.viewport=new Et,B[z]=Ye),Ye.matrix.fromArray(zt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(zt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),z===0&&(V.matrix.copy(Ye.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),qe===!0&&V.cameras.push(Ye)}let Be=r.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let z=h.getDepthInformation(Ae[0]);z&&z.isValid&&z.texture&&g.init(z,r.renderState)}if(Be&&Be.includes("camera-access")&&m){e.state.unbindTexture(),h=i.getBinding();for(let z=0;z<Ae.length;z++){let zt=Ae[z].camera;if(zt){let Ke=p[zt];Ke||(Ke=new Ml,p[zt]=Ke);let Ye=h.getCameraImage(zt);Ke.sourceTexture=Ye}}}}for(let Ae=0;Ae<T.length;Ae++){let qe=D[Ae],Be=T[Ae];qe!==null&&Be!==void 0&&Be.update(qe,pe,c||o)}Oe&&Oe(ue,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),x=null}let et=new V1;et.setAnimationLoop(ke),this.setAnimationLoop=function(ue){Oe=ue},this.dispose=function(){}}},so=new Hn,w4=new je;function T4(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,fd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,S,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),m(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,S,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===In&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===In&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),w=S.envMap,_=S.envMapRotation;w&&(g.envMap.value=w,so.copy(_),so.x*=-1,so.y*=-1,so.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),g.envMapRotation.value.setFromMatrix4(w4.makeRotationFromEuler(so)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function E4(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,w){let _=w.program;i.uniformBlockBinding(S,_)}function c(S,w){let _=r[S.id];_===void 0&&(x(S),_=u(S),r[S.id]=_,S.addEventListener("dispose",g));let T=w.program;i.updateUBOMapping(S,T);let D=e.render.frame;s[S.id]!==D&&(f(S),s[S.id]=D)}function u(S){let w=h();S.__bindingPointIndex=w;let _=n.createBuffer(),T=S.__size,D=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,_),_}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let w=r[S.id],_=S.uniforms,T=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let D=0,N=_.length;D<N;D++){let F=Array.isArray(_[D])?_[D]:[_[D]];for(let C=0,A=F.length;C<A;C++){let B=F[C];if(d(B,D,C,T)===!0){let V=B.__offset,$=Array.isArray(B.value)?B.value:[B.value],ee=0;for(let H=0;H<$.length;H++){let W=$[H],oe=m(W);typeof W=="number"||typeof W=="boolean"?(B.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,V+ee,B.__data)):W.isMatrix3?(B.__data[0]=W.elements[0],B.__data[1]=W.elements[1],B.__data[2]=W.elements[2],B.__data[3]=0,B.__data[4]=W.elements[3],B.__data[5]=W.elements[4],B.__data[6]=W.elements[5],B.__data[7]=0,B.__data[8]=W.elements[6],B.__data[9]=W.elements[7],B.__data[10]=W.elements[8],B.__data[11]=0):(W.toArray(B.__data,ee),ee+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,w,_,T){let D=S.value,N=w+"_"+_;if(T[N]===void 0)return typeof D=="number"||typeof D=="boolean"?T[N]=D:T[N]=D.clone(),!0;{let F=T[N];if(typeof D=="number"||typeof D=="boolean"){if(F!==D)return T[N]=D,!0}else if(F.equals(D)===!1)return F.copy(D),!0}return!1}function x(S){let w=S.uniforms,_=0,T=16;for(let N=0,F=w.length;N<F;N++){let C=Array.isArray(w[N])?w[N]:[w[N]];for(let A=0,B=C.length;A<B;A++){let V=C[A],$=Array.isArray(V.value)?V.value:[V.value];for(let ee=0,H=$.length;ee<H;ee++){let W=$[ee],oe=m(W),Y=_%T,Q=Y%oe.boundary,fe=Y+Q;_+=Q,fe!==0&&T-fe<oe.storage&&(_+=T-fe),V.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=oe.storage}}}let D=_%T;return D>0&&(_+=T-D),S.__size=_,S.__cache={},this}function m(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function g(S){let w=S.target;w.removeEventListener("dispose",g);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var vf=class{constructor(e={}){let{canvas:t=d1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),m=new Int32Array(4),g=null,p=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Jt;let D=0,N=0,F=null,C=-1,A=null,B=new Et,V=new Et,$=null,ee=new Me(0),H=0,W=t.width,oe=t.height,Y=1,Q=null,fe=null,xe=new Et(0,0,W,oe),ye=new Et(0,0,W,oe),Oe=!1,ke=new us,et=!1,ue=!1,pe=new je,Ae=new O,qe=new Et,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function yn(){return F===null?Y:1}let z=i;function zt(I,X){return t.getContext(I,X)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Z,!1),z===null){let X="webgl2";if(z=zt(X,I),z===null)throw zt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ke,Ye,Ie,kt,Pe,nt,rn,Xt,U,E,J,le,me,ae,Ue,M,R,b,v,y,P,k,G,re;function L(){Ke=new W_(z),Ke.init(),k=new b4(z,Ke),Ye=new B_(z,Ke,e,k),Ie=new _4(z,Ke),Ye.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),kt=new Y_(z),Pe=new o4,nt=new y4(z,Ke,Ie,Pe,Ye,k,kt),rn=new z_(_),Xt=new H_(_),U=new Q3(z),G=new F_(z,U),E=new X_(z,U,kt,G),J=new $_(z,E,U,kt),v=new Z_(z,Ye,nt),M=new O_(Pe),le=new s4(_,rn,Xt,Ke,Ye,G,M),me=new T4(_,Pe),ae=new l4,Ue=new p4(Ke),b=new U_(_,rn,Xt,Ie,J,d,l),R=new x4(_,J,Ye),re=new E4(z,kt,Ye,Ie),y=new N_(z,Ke,kt),P=new q_(z,Ke,kt),kt.programs=le.programs,_.capabilities=Ye,_.extensions=Ke,_.properties=Pe,_.renderLists=ae,_.shadowMap=R,_.state=Ie,_.info=kt}L();let j=new Cd(_,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=Ke.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ke.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(I){I!==void 0&&(Y=I,this.setSize(W,oe,!1))},this.getSize=function(I){return I.set(W,oe)},this.setSize=function(I,X,te=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=I,oe=X,t.width=Math.floor(I*Y),t.height=Math.floor(X*Y),te===!0&&(t.style.width=I+"px",t.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(W*Y,oe*Y).floor()},this.setDrawingBufferSize=function(I,X,te){W=I,oe=X,Y=te,t.width=Math.floor(I*te),t.height=Math.floor(X*te),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(xe)},this.setViewport=function(I,X,te,ie){I.isVector4?xe.set(I.x,I.y,I.z,I.w):xe.set(I,X,te,ie),Ie.viewport(B.copy(xe).multiplyScalar(Y).round())},this.getScissor=function(I){return I.copy(ye)},this.setScissor=function(I,X,te,ie){I.isVector4?ye.set(I.x,I.y,I.z,I.w):ye.set(I,X,te,ie),Ie.scissor(V.copy(ye).multiplyScalar(Y).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(I){Ie.setScissorTest(Oe=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){fe=I},this.getClearColor=function(I){return I.copy(b.getClearColor())},this.setClearColor=function(){b.setClearColor(...arguments)},this.getClearAlpha=function(){return b.getClearAlpha()},this.setClearAlpha=function(){b.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,te=!0){let ie=0;if(I){let q=!1;if(F!==null){let ge=F.texture.format;q=ge===Nu||ge===Fu||ge===Uu}if(q){let ge=F.texture.type,be=ge===Wi||ge===ds||ge===ha||ge===da||ge===Du||ge===Lu,De=b.getClearColor(),Ee=b.getClearAlpha(),Ze=De.r,Je=De.g,Ve=De.b;be?(x[0]=Ze,x[1]=Je,x[2]=Ve,x[3]=Ee,z.clearBufferuiv(z.COLOR,0,x)):(m[0]=Ze,m[1]=Je,m[2]=Ve,m[3]=Ee,z.clearBufferiv(z.COLOR,0,m))}else ie|=z.COLOR_BUFFER_BIT}X&&(ie|=z.DEPTH_BUFFER_BIT),te&&(ie|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),b.dispose(),ae.dispose(),Ue.dispose(),Pe.dispose(),rn.dispose(),Xt.dispose(),J.dispose(),G.dispose(),re.dispose(),le.dispose(),j.dispose(),j.removeEventListener("sessionstart",wt),j.removeEventListener("sessionend",sn),Qt.stop()};function K(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=kt.autoReset,X=R.enabled,te=R.autoUpdate,ie=R.needsUpdate,q=R.type;L(),kt.autoReset=I,R.enabled=X,R.autoUpdate=te,R.needsUpdate=ie,R.type=q}function Z(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){let X=I.target;X.removeEventListener("dispose",se),ne(X)}function ne(I){ce(I),Pe.remove(I)}function ce(I){let X=Pe.get(I).programs;X!==void 0&&(X.forEach(function(te){le.releaseProgram(te)}),I.isShaderMaterial&&le.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,te,ie,q,ge){X===null&&(X=Be);let be=q.isMesh&&q.matrixWorld.determinant()<0,De=Fo(I,X,te,ie,q);Ie.setMaterial(ie,be);let Ee=te.index,Ze=1;if(ie.wireframe===!0){if(Ee=E.getWireframeAttribute(te),Ee===void 0)return;Ze=2}let Je=te.drawRange,Ve=te.attributes.position,ft=Je.start*Ze,Ft=(Je.start+Je.count)*Ze;ge!==null&&(ft=Math.max(ft,ge.start*Ze),Ft=Math.min(Ft,(ge.start+ge.count)*Ze)),Ee!==null?(ft=Math.max(ft,0),Ft=Math.min(Ft,Ee.count)):Ve!=null&&(ft=Math.max(ft,0),Ft=Math.min(Ft,Ve.count));let tn=Ft-ft;if(tn<0||tn===1/0)return;G.setup(q,ie,De,te,Ee);let Gt,Bt=y;if(Ee!==null&&(Gt=U.get(Ee),Bt=P,Bt.setIndex(Gt)),q.isMesh)ie.wireframe===!0?(Ie.setLineWidth(ie.wireframeLinewidth*yn()),Bt.setMode(z.LINES)):Bt.setMode(z.TRIANGLES);else if(q.isLine){let He=ie.linewidth;He===void 0&&(He=1),Ie.setLineWidth(He*yn()),q.isLineSegments?Bt.setMode(z.LINES):q.isLineLoop?Bt.setMode(z.LINE_LOOP):Bt.setMode(z.LINE_STRIP)}else q.isPoints?Bt.setMode(z.POINTS):q.isSprite&&Bt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ia("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Bt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))Bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let He=q._multiDrawStarts,Zt=q._multiDrawCounts,Tt=q._multiDrawCount,hi=Ee?U.get(Ee).bytesPerElement:1,No=Pe.get(ie).currentProgram.getUniforms();for(let di=0;di<Tt;di++)No.setValue(z,"_gl_DrawID",di),Bt.render(He[di]/hi,Zt[di])}else if(q.isInstancedMesh)Bt.renderInstances(ft,tn,q.count);else if(te.isInstancedBufferGeometry){let He=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Zt=Math.min(te.instanceCount,He);Bt.renderInstances(ft,tn,Zt)}else Bt.render(ft,tn)};function Se(I,X,te){I.transparent===!0&&I.side===vt&&I.forceSinglePass===!1?(I.side=In,I.needsUpdate=!0,zn(I,X,te),I.side=Sr,I.needsUpdate=!0,zn(I,X,te),I.side=vt):zn(I,X,te)}this.compile=function(I,X,te=null){te===null&&(te=I),p=Ue.get(te),p.init(X),w.push(p),te.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),I!==te&&I.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let ie=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){let De=ge[be];Se(De,te,q),ie.add(De)}else Se(ge,te,q),ie.add(ge)}),p=w.pop(),ie},this.compileAsync=function(I,X,te=null){let ie=this.compile(I,X,te);return new Promise(q=>{function ge(){if(ie.forEach(function(be){Pe.get(be).currentProgram.isReady()&&ie.delete(be)}),ie.size===0){q(I);return}setTimeout(ge,10)}Ke.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Fe=null;function Ct(I){Fe&&Fe(I)}function wt(){Qt.stop()}function sn(){Qt.start()}let Qt=new V1;Qt.setAnimationLoop(Ct),typeof self!="undefined"&&Qt.setContext(self),this.setAnimationLoop=function(I){Fe=I,j.setAnimationLoop(I),I===null?Qt.stop():Qt.start()},j.addEventListener("sessionstart",wt),j.addEventListener("sessionend",sn),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(X),X=j.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,X,F),p=Ue.get(I,w.length),p.init(X),w.push(p),pe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ke.setFromProjectionMatrix(pe,Gi,X.reversedDepth),ue=this.localClippingEnabled,et=M.init(this.clippingPlanes,ue),g=ae.get(I,S.length),g.init(),S.push(g),j.enabled===!0&&j.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&Dt(ge,X,-1/0,_.sortObjects)}Dt(I,X,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,fe),ut=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ut&&b.addToRenderList(g,I),this.info.render.frame++,et===!0&&M.beginShadows();let te=p.state.shadowsArray;R.render(te,I,X),et===!0&&M.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=g.opaque,q=g.transmissive;if(p.setupLights(),X.isArrayCamera){let ge=X.cameras;if(q.length>0)for(let be=0,De=ge.length;be<De;be++){let Ee=ge[be];Rn(ie,q,I,Ee)}ut&&b.render(I);for(let be=0,De=ge.length;be<De;be++){let Ee=ge[be];Rt(g,I,Ee,Ee.viewport)}}else q.length>0&&Rn(ie,q,I,X),ut&&b.render(I),Rt(g,I,X);F!==null&&N===0&&(nt.updateMultisampleRenderTarget(F),nt.updateRenderTargetMipmap(F)),I.isScene===!0&&I.onAfterRender(_,I,X),G.resetDefaultState(),C=-1,A=null,w.pop(),w.length>0?(p=w[w.length-1],et===!0&&M.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Dt(I,X,te,ie){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ke.intersectsSprite(I)){ie&&qe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pe);let be=J.update(I),De=I.material;De.visible&&g.push(I,be,De,te,qe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ke.intersectsObject(I))){let be=J.update(I),De=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),qe.copy(I.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),qe.copy(be.boundingSphere.center)),qe.applyMatrix4(I.matrixWorld).applyMatrix4(pe)),Array.isArray(De)){let Ee=be.groups;for(let Ze=0,Je=Ee.length;Ze<Je;Ze++){let Ve=Ee[Ze],ft=De[Ve.materialIndex];ft&&ft.visible&&g.push(I,be,ft,te,qe.z,Ve)}}else De.visible&&g.push(I,be,De,te,qe.z,null)}}let ge=I.children;for(let be=0,De=ge.length;be<De;be++)Dt(ge[be],X,te,ie)}function Rt(I,X,te,ie){let q=I.opaque,ge=I.transmissive,be=I.transparent;p.setupLightsView(te),et===!0&&M.setGlobalState(_.clippingPlanes,te),ie&&Ie.viewport(B.copy(ie)),q.length>0&&oi(q,X,te),ge.length>0&&oi(ge,X,te),be.length>0&&oi(be,X,te),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Rn(I,X,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new jn(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?rr:Wi,minFilter:ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let ge=p.state.transmissionRenderTarget[ie.id],be=ie.viewport||B;ge.setSize(be.z*_.transmissionResolutionScale,be.w*_.transmissionResolutionScale);let De=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Ze=_.getActiveMipmapLevel();_.setRenderTarget(ge),_.getClearColor(ee),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ut&&b.render(te);let Je=_.toneMapping;_.toneMapping=Ur;let Ve=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),et===!0&&M.setGlobalState(_.clippingPlanes,ie),oi(I,te,ie),nt.updateMultisampleRenderTarget(ge),nt.updateRenderTargetMipmap(ge),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Ft=0,tn=X.length;Ft<tn;Ft++){let Gt=X[Ft],Bt=Gt.object,He=Gt.geometry,Zt=Gt.material,Tt=Gt.group;if(Zt.side===vt&&Bt.layers.test(ie.layers)){let hi=Zt.side;Zt.side=In,Zt.needsUpdate=!0,en(Bt,te,ie,He,Zt,Tt),Zt.side=hi,Zt.needsUpdate=!0,ft=!0}}ft===!0&&(nt.updateMultisampleRenderTarget(ge),nt.updateRenderTargetMipmap(ge))}_.setRenderTarget(De,Ee,Ze),_.setClearColor(ee,H),Ve!==void 0&&(ie.viewport=Ve),_.toneMapping=Je}function oi(I,X,te){let ie=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ge=I.length;q<ge;q++){let be=I[q],De=be.object,Ee=be.geometry,Ze=be.group,Je=be.material;Je.allowOverride===!0&&ie!==null&&(Je=ie),De.layers.test(te.layers)&&en(De,X,te,Ee,Je,Ze)}}function en(I,X,te,ie,q,ge){I.onBeforeRender(_,X,te,ie,q,ge),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(_,X,te,ie,I,ge),q.transparent===!0&&q.side===vt&&q.forceSinglePass===!1?(q.side=In,q.needsUpdate=!0,_.renderBufferDirect(te,X,ie,q,I,ge),q.side=Sr,q.needsUpdate=!0,_.renderBufferDirect(te,X,ie,q,I,ge),q.side=vt):_.renderBufferDirect(te,X,ie,q,I,ge),I.onAfterRender(_,X,te,ie,q,ge)}function zn(I,X,te){X.isScene!==!0&&(X=Be);let ie=Pe.get(I),q=p.state.lights,ge=p.state.shadowsArray,be=q.state.version,De=le.getParameters(I,q.state,ge,X,te),Ee=le.getProgramCacheKey(De),Ze=ie.programs;ie.environment=I.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(I.isMeshStandardMaterial?Xt:rn).get(I.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Ze===void 0&&(I.addEventListener("dispose",se),Ze=new Map,ie.programs=Ze);let Je=Ze.get(Ee);if(Je!==void 0){if(ie.currentProgram===Je&&ie.lightsStateVersion===be)return Qi(I,De),Je}else De.uniforms=le.getUniforms(I),I.onBeforeCompile(De,_),Je=le.acquireProgram(De,Ee),Ze.set(Ee,Je),ie.uniforms=De.uniforms;let Ve=ie.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=M.uniform),Qi(I,De),ie.needsLights=o3(I),ie.lightsStateVersion=be,ie.needsLights&&(Ve.ambientLightColor.value=q.state.ambient,Ve.lightProbe.value=q.state.probe,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.directionalShadowMap.value=q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotShadowMap.value=q.state.spotShadowMap,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMap.value=q.state.pointShadowMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix),ie.currentProgram=Je,ie.uniformsList=null,Je}function bn(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=va.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Qi(I,X){let te=Pe.get(I);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function Fo(I,X,te,ie,q){X.isScene!==!0&&(X=Be),nt.resetTextureUnits();let ge=X.fog,be=ie.isMeshStandardMaterial?X.environment:null,De=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Zs,Ee=(ie.isMeshStandardMaterial?Xt:rn).get(ie.envMap||be),Ze=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Je=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ve=!!te.morphAttributes.position,ft=!!te.morphAttributes.normal,Ft=!!te.morphAttributes.color,tn=Ur;ie.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(tn=_.toneMapping);let Gt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Bt=Gt!==void 0?Gt.length:0,He=Pe.get(ie),Zt=p.state.lights;if(et===!0&&(ue===!0||I!==A)){let Jn=I===A&&ie.id===C;M.setState(ie,I,Jn)}let Tt=!1;ie.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Zt.state.version||He.outputColorSpace!==De||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==Ee||ie.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==M.numPlanes||He.numIntersection!==M.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==Je||He.morphTargets!==Ve||He.morphNormals!==ft||He.morphColors!==Ft||He.toneMapping!==tn||He.morphTargetsCount!==Bt)&&(Tt=!0):(Tt=!0,He.__version=ie.version);let hi=He.currentProgram;Tt===!0&&(hi=zn(ie,X,q));let No=!1,di=!1,ja=!1,$t=hi.getUniforms(),Ti=He.uniforms;if(Ie.useProgram(hi.program)&&(No=!0,di=!0,ja=!0),ie.id!==C&&(C=ie.id,di=!0),No||A!==I){Ie.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),$t.setValue(z,"projectionMatrix",I.projectionMatrix),$t.setValue(z,"viewMatrix",I.matrixWorldInverse);let ai=$t.map.cameraPosition;ai!==void 0&&ai.setValue(z,Ae.setFromMatrixPosition(I.matrixWorld)),Ye.logarithmicDepthBuffer&&$t.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&$t.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),A!==I&&(A=I,di=!0,ja=!0)}if(q.isSkinnedMesh){$t.setOptional(z,q,"bindMatrix"),$t.setOptional(z,q,"bindMatrixInverse");let Jn=q.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),$t.setValue(z,"boneTexture",Jn.boneTexture,nt))}q.isBatchedMesh&&($t.setOptional(z,q,"batchingTexture"),$t.setValue(z,"batchingTexture",q._matricesTexture,nt),$t.setOptional(z,q,"batchingIdTexture"),$t.setValue(z,"batchingIdTexture",q._indirectTexture,nt),$t.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&$t.setValue(z,"batchingColorTexture",q._colorsTexture,nt));let Ei=te.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&v.update(q,te,hi),(di||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,$t.setValue(z,"receiveShadow",q.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Ti.envMap.value=Ee,Ti.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&(Ti.envMapIntensity.value=X.environmentIntensity),di&&($t.setValue(z,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&mh(Ti,ja),ge&&ie.fog===!0&&me.refreshFogUniforms(Ti,ge),me.refreshMaterialUniforms(Ti,ie,Y,oe,p.state.transmissionRenderTarget[I.id]),va.upload(z,bn(He),Ti,nt)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(va.upload(z,bn(He),Ti,nt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&$t.setValue(z,"center",q.center),$t.setValue(z,"modelViewMatrix",q.modelViewMatrix),$t.setValue(z,"normalMatrix",q.normalMatrix),$t.setValue(z,"modelMatrix",q.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Jn=ie.uniformsGroups;for(let ai=0,gh=Jn.length;ai<gh;ai++){let ks=Jn[ai];re.update(ks,hi),re.bind(ks,hi)}}return hi}function mh(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function o3(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(I,X,te){let ie=Pe.get(I);ie.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Pe.get(I.texture).__webglTexture=X,Pe.get(I.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let te=Pe.get(I);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0};let a3=z.createFramebuffer();this.setRenderTarget=function(I,X=0,te=0){F=I,D=X,N=te;let ie=!0,q=null,ge=!1,be=!1;if(I){let Ee=Pe.get(I);if(Ee.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(z.FRAMEBUFFER,null),ie=!1;else if(Ee.__webglFramebuffer===void 0)nt.setupRenderTarget(I);else if(Ee.__hasExternalTextures)nt.rebindTextures(I,Pe.get(I.texture).__webglTexture,Pe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ve=I.depthTexture;if(Ee.__boundDepthTexture!==Ve){if(Ve!==null&&Pe.has(Ve)&&(I.width!==Ve.image.width||I.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(I)}}let Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(be=!0);let Je=Pe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[X])?q=Je[X][te]:q=Je[X],ge=!0):I.samples>0&&nt.useMultisampledRTT(I)===!1?q=Pe.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?q=Je[te]:q=Je,B.copy(I.viewport),V.copy(I.scissor),$=I.scissorTest}else B.copy(xe).multiplyScalar(Y).floor(),V.copy(ye).multiplyScalar(Y).floor(),$=Oe;if(te!==0&&(q=a3),Ie.bindFramebuffer(z.FRAMEBUFFER,q)&&ie&&Ie.drawBuffers(I,q),Ie.viewport(B),Ie.scissor(V),Ie.setScissorTest($),ge){let Ee=Pe.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ee.__webglTexture,te)}else if(be){let Ee=X;for(let Ze=0;Ze<I.textures.length;Ze++){let Je=Pe.get(I.textures[Ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ze,Je.__webglTexture,te,Ee)}}else if(I!==null&&te!==0){let Ee=Pe.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ee.__webglTexture,te)}C=-1},this.readRenderTargetPixels=function(I,X,te,ie,q,ge,be,De=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){Ie.bindFramebuffer(z.FRAMEBUFFER,Ee);try{let Ze=I.textures[De],Je=Ze.format,Ve=Ze.type;if(!Ye.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-ie&&te>=0&&te<=I.height-q&&(I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(X,te,ie,q,k.convert(Je),k.convert(Ve),ge))}finally{let Ze=F!==null?Pe.get(F).__webglFramebuffer:null;Ie.bindFramebuffer(z.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(I,X,te,ie,q,ge,be,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee)if(X>=0&&X<=I.width-ie&&te>=0&&te<=I.height-q){Ie.bindFramebuffer(z.FRAMEBUFFER,Ee);let Ze=I.textures[De],Je=Ze.format,Ve=Ze.type;if(!Ye.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(X,te,ie,q,k.convert(Je),k.convert(Ve),0);let Ft=F!==null?Pe.get(F).__webglFramebuffer:null;Ie.bindFramebuffer(z.FRAMEBUFFER,Ft);let tn=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await p1(z,tn,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.deleteBuffer(ft),z.deleteSync(tn),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,te=0){let ie=Math.pow(2,-te),q=Math.floor(I.image.width*ie),ge=Math.floor(I.image.height*ie),be=X!==null?X.x:0,De=X!==null?X.y:0;nt.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,te,0,0,be,De,q,ge),Ie.unbindTexture()};let l3=z.createFramebuffer(),c3=z.createFramebuffer();this.copyTextureToTexture=function(I,X,te=null,ie=null,q=0,ge=null){ge===null&&(q!==0?(ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=q,q=0):ge=0);let be,De,Ee,Ze,Je,Ve,ft,Ft,tn,Gt=I.isCompressedTexture?I.mipmaps[ge]:I.image;if(te!==null)be=te.max.x-te.min.x,De=te.max.y-te.min.y,Ee=te.isBox3?te.max.z-te.min.z:1,Ze=te.min.x,Je=te.min.y,Ve=te.isBox3?te.min.z:0;else{let Ei=Math.pow(2,-q);be=Math.floor(Gt.width*Ei),De=Math.floor(Gt.height*Ei),I.isDataArrayTexture?Ee=Gt.depth:I.isData3DTexture?Ee=Math.floor(Gt.depth*Ei):Ee=1,Ze=0,Je=0,Ve=0}ie!==null?(ft=ie.x,Ft=ie.y,tn=ie.z):(ft=0,Ft=0,tn=0);let Bt=k.convert(X.format),He=k.convert(X.type),Zt;X.isData3DTexture?(nt.setTexture3D(X,0),Zt=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(nt.setTexture2DArray(X,0),Zt=z.TEXTURE_2D_ARRAY):(nt.setTexture2D(X,0),Zt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let Tt=z.getParameter(z.UNPACK_ROW_LENGTH),hi=z.getParameter(z.UNPACK_IMAGE_HEIGHT),No=z.getParameter(z.UNPACK_SKIP_PIXELS),di=z.getParameter(z.UNPACK_SKIP_ROWS),ja=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Gt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,Je),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve);let $t=I.isDataArrayTexture||I.isData3DTexture,Ti=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Ei=Pe.get(I),Jn=Pe.get(X),ai=Pe.get(Ei.__renderTarget),gh=Pe.get(Jn.__renderTarget);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,ai.__webglFramebuffer),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,gh.__webglFramebuffer);for(let ks=0;ks<Ee;ks++)$t&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(I).__webglTexture,q,Ve+ks),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(X).__webglTexture,ge,tn+ks)),z.blitFramebuffer(Ze,Je,be,De,ft,Ft,be,De,z.DEPTH_BUFFER_BIT,z.NEAREST);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||Pe.has(I)){let Ei=Pe.get(I),Jn=Pe.get(X);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,l3),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,c3);for(let ai=0;ai<Ee;ai++)$t?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ei.__webglTexture,q,Ve+ai):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ei.__webglTexture,q),Ti?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Jn.__webglTexture,ge,tn+ai):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Jn.__webglTexture,ge),q!==0?z.blitFramebuffer(Ze,Je,be,De,ft,Ft,be,De,z.COLOR_BUFFER_BIT,z.NEAREST):Ti?z.copyTexSubImage3D(Zt,ge,ft,Ft,tn+ai,Ze,Je,be,De):z.copyTexSubImage2D(Zt,ge,ft,Ft,Ze,Je,be,De);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ti?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Zt,ge,ft,Ft,tn,be,De,Ee,Bt,He,Gt.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(Zt,ge,ft,Ft,tn,be,De,Ee,Bt,Gt.data):z.texSubImage3D(Zt,ge,ft,Ft,tn,be,De,Ee,Bt,He,Gt):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,ft,Ft,be,De,Bt,He,Gt.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,ft,Ft,Gt.width,Gt.height,Bt,Gt.data):z.texSubImage2D(z.TEXTURE_2D,ge,ft,Ft,be,De,Bt,He,Gt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Tt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,hi),z.pixelStorei(z.UNPACK_SKIP_PIXELS,No),z.pixelStorei(z.UNPACK_SKIP_ROWS,di),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ja),ge===0&&X.generateMipmaps&&z.generateMipmap(Zt),Ie.unbindTexture()},this.initRenderTarget=function(I){Pe.get(I).__webglFramebuffer===void 0&&nt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?nt.setTextureCube(I,0):I.isData3DTexture?nt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?nt.setTexture2DArray(I,0):nt.setTexture2D(I,0),Ie.unbindTexture()},this.resetState=function(){D=0,N=0,F=null,Ie.reset(),G.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Nl=new je,q1=new us,Y1=new O,Id=new je,A4=new O,Pd=new O;var C4=Math.abs;function Z1(n){let e=[];n.scene.traverse(a=>{if(!a.isInstancedMesh||a.count<17)return;a.geometry.boundingSphere||a.geometry.computeBoundingSphere();let l=a.geometry.boundingSphere,c=new Float32Array(a.count*4);for(let g=0;g<a.count;g++)a.getMatrixAt(g,Id),A4.copy(l.center).applyMatrix4(Id).toArray(c,g*4),c[g*4+3]=l.radius*Id.getMaxScaleOnAxis();let u=a.geometry.type,h=a.parent.name,f=h==="tufts"?"grass":h==="flower"?"flowers":h==="walks"?"bike":h==="garden"?"trees":h==="willow"?"willow":"structure",d=a.instanceMatrix.array.slice(),x=a.instanceColor.array.slice(),m=new Int32Array(a.count);m.fill(-1),a.instanceMatrix.setUsage(vi),a.instanceColor.setUsage(vi),e.push({o:a,spheres:c,backup:d,rgb:x,lastIndex:m,shape:f,type:u,cap:a.count})});let t=new O,i=new O(999,999,999),r=0,s=0,o="";return function(l,c,u,h){l.getWorldDirection(Pd);let f=l.position;if(!(!h&&t.dot(Pd)>.9956&&i.distanceToSquared(f)<.86&&C4(s-l.fov)<3.2&&r===l.aspect&&o===u)){t.copy(Pd),i.copy(f),s=l.fov,r=l.aspect,o=u,Nl.copy(l.projectionMatrix),Nl.elements[0]*=.79,Nl.elements[5]*=.79,Nl.multiply(l.matrixWorldInverse),q1.setFromProjectionMatrix(Nl);for(let{o:d,spheres:x,backup:m,rgb:g,lastIndex:p,shape:S,cap:w,type:_}of e){let T=d.instanceMatrix,D=d.instanceColor,N=S==="grass",F=S==="flowers",C=S==="bike",A=S==="trees";if(N&&(u||f.y>19)){d.visible=!1;continue}let B=0,V=w,$=0;for(let ee=0,H=0;ee<w;ee++,H+=4){let W=x[H],oe=x[H+1],Y=x[H+2],Q=x[H+3],fe=(f.x-W)**2+(f.y-oe)**2+(f.z-Y)**2;if(N&&(fe>(c?204:376)||c&&ee%2===0&&fe>58)||F&&(u||fe>(c?560:1156)||c&&ee%3===0&&fe>64)||C&&fe>(u?676:c?2049:3600)&&Q<1.18||fe>2130&&Q<.199||fe>4450&&Q<.661||fe>9025&&Q<1.5)continue;let xe=d.castShadow?A?16:9:1.58;if(!(fe>(Q+xe)**2&&(Y1.set(W,oe,Y),q1.planes.some(ye=>ye.distanceToPoint(Y1)<-Q-xe)))){if(p[B]!==ee){B<V&&(V=B),$=B,p[B]=ee;for(let ye=0;ye<16;ye++)T.array[B*16+ye]=m[ee*16+ye];for(let ye=0;ye<3;ye++)D.array[B*3+ye]=g[ee*3+ye]}B++}}d.count=B,d.visible=B>0,V<=$&&(T.clearUpdateRanges(),D.clearUpdateRanges(),T.addUpdateRange(0,B*16),D.addUpdateRange(0,B*3),T.needsUpdate=D.needsUpdate=!0)}}}}var R4=`varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,I4=`
 varying vec2 vUv;
 uniform sampler2D zMap;
 uniform vec2 pixel,scale,clipPlane;
 uniform float radius;
 float depth(vec2 uv){
   return clipPlane.x/(clipPlane.y-texture2D(zMap,uv).x);
 }
 vec3 viewPoint(vec2 uv,float z){return vec3((uv*2.-1.)*scale*z,-z);}
 vec3 basis(vec2 delta,vec3 base){
   float a=depth(vUv+delta),b=depth(vUv-delta);
   if(abs(a+base.z)<abs(b+base.z))return viewPoint(vUv+delta,a)-base;
   return base-viewPoint(vUv-delta,b);
 }
 void main(){
   float z=depth(vUv);
   if(z>62.){gl_FragColor=vec4(1.);return;}
   vec3 p=viewPoint(vUv,z);
   vec3 n=normalize(cross(basis(vec2(pixel.x,0.),p),basis(vec2(0.,pixel.y),p)));
   float bias=mix(.006,.014,smoothstep(2.,23.,z));
   float theta=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec2 dir=vec2(cos(theta),sin(theta));
   vec2 reach=vec2(min(.25,radius/(2.*scale.y*z)))*vec2(scale.y/scale.x,1.);
   float sum=0.;
   for(int j=0;j<16;j++){
    float dist=(float(j)+1.)/16.;
    vec2 uv=clamp(vUv+dir*(reach*dist*dist+pixel*1.63),.0001,.9999);
    vec3 delta=viewPoint(uv,depth(uv))-p;
    float d2=dot(delta,delta);
    float align=max(0.,(dot(n,delta)-bias)*inversesqrt(max(d2,.000001))-.035);
    sum+=align*max(0.,1.-d2/(radius*radius));
    dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
   }
   gl_FragColor=vec4(clamp(1.-sum*.154,.29,1.),0.,0.,1.);
 }`,P4=`
 varying vec2 vUv;
 uniform vec2 clipPlane,pixel,grainStep;
 uniform sampler2D zMap,illumination,frame;
 uniform float room;
 float depth(vec2 uv){return clipPlane.x/(clipPlane.y-texture2D(zMap,uv).x);}
 void main(){
   float z=depth(vUv);
   float light=.0,norm=0.;
   for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
    vec2 uv=vUv+grainStep*vec2(float(x),float(y));
    float diff=abs(depth(uv)-z)/(.008+z*.014);
    float weight=(x==0&&y==0?1.8:1.)/(1.+diff*diff);
    light+=texture2D(illumination,uv).r*weight;
    norm+=weight;
   }
   float ao=mix(light/norm,1.,smoothstep(33.,62.,z));
   vec3 base=texture2D(frame,vUv).rgb;
   vec3 c=base*mix(vec3(ao),vec3(1.),.09);
   float luminance=dot(c,vec3(.242,.677,.081));
   c=mix(vec3(luminance),c,1.055-room*.054);
   c*=vec3(.986,.998,1.014);
   c=pow(max(vec3(0.),c),vec3(1.036));
   // A smooth highlight shoulder preserves detail in the sunlit floors.
   vec3 excess=max(c-.756,0.);
   c=min(c,.756)+.28*excess/(excess+.28);
   vec2 radial=(vUv-.5)*1.8;
   c*=1.-.109*dot(radial,radial);
   c+=vec3(.002,.0028,.004);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`,Dd=new xt;Dd.setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3));Dd.setAttribute("uv",new Xe([0,0,2,0,0,2],2));var $1=new eo(-1,1,1,-1,0,1),Nr=n=>({value:n}),or={zMap:Nr(null),illumination:Nr(null),frame:Nr(null),scale:Nr(new We),pixel:Nr(new We),grainStep:Nr(new We),clipPlane:Nr(new We),radius:Nr(1),room:Nr(0)};function J1(n){let e=new rt(Dd,new Ot({uniforms:or,vertexShader:R4,fragmentShader:n,depthWrite:!1,depthTest:!1}));return e.frustumCulled=!1,e}var ya,ba,D4=J1(I4),L4=J1(P4);function K1(n,e,t,i){if(i||!n.extensions.has("EXT_color_buffer_float")){n.clear(),n.render(e.scene,t);return}let{width:r,height:s}=n.domElement;ya||(ya=new jn(r,s,{type:rr,samples:2,depthTexture:new Ks(r,s),minFilter:Gn,magFilter:Gn}),ba=new jn(1,1,{depthBuffer:!1,format:ma}),or.zMap.value=ya.depthTexture,or.illumination.value=ba.texture,or.frame.value=ya.texture),ya.setSize(r,s),ba.setSize(Math.ceil(r*.53),Math.ceil(s*.53)),or.scale.value.set(1/t.projectionMatrix.elements[0],1/t.projectionMatrix.elements[5]),or.pixel.value.set(1/r,1/s),or.grainStep.value.set(1/ba.width,1/ba.height),or.radius.value=e.indoor?.573:2.118,or.room.value=e.indoor?1:0,or.clipPlane.value.set(t.near*t.far/(t.far-t.near),t.far/(t.far-t.near)),n.setRenderTarget(ya),n.clear(),n.render(e.scene,t),n.setRenderTarget(ba),n.clear(),n.render(D4,$1),n.setRenderTarget(null),n.clear(),n.render(L4,$1)}var _t={value:2},Bl=["春花","盛夏","金秋","冬雪"],Q1={value:0},Ld={value:0},em={value:1},j1,ps,lo,U4=matchMedia("(prefers-reduced-motion:reduce)").matches;function tm(n){let e=[],t=[],i=7837,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<3900;u++)e.push(r()*37,r()*18,r()*37),t.push(r(),r(),r());let s=new xt;s.setAttribute("position",new Xe(e,3)),s.setAttribute("seed",new Xe(t,3)),j1=new Ot({uniforms:{season:_t,clock:Q1,shade:Ld,pixelHeight:em},transparent:!0,depthWrite:!1,vertexShader:`
    attribute vec3 seed;
    uniform float clock,season,pixelHeight;
    varying vec3 tint;
    varying vec4 angles;
    void main(){
     float snowy=step(2.5,season);
     float t=clock*(.74+seed.z*.42);
     vec3 p=position;
     float spin=t*(1.7+seed.z)+seed.x*62.83;
     p.x+=t*(.43+seed.x*.44)+.49*sin(spin);
     p.y-=t*(1.04+seed.y*.48+.57*snowy);
     p.y+=.056*cos(spin*2.);
     p.z+=.63*sin(spin*.53)+.36*t;
     vec3 delta=mod(p-cameraPosition+vec3(18.5,5.,18.5),vec3(37.,18.,37.))-vec3(18.5,5.,18.5);
     float h=delta.y+cameraPosition.y;
     vec4 v=viewMatrix*vec4(cameraPosition+delta,1.);
     gl_Position=projectionMatrix*v;
     float size=(.118+seed.z*.094)*(1.-.617*snowy);
     gl_PointSize=clamp(pixelHeight*size/max(.4,-v.z),1.25,34.);
     float d=length(delta);
     float alpha=(1.-smoothstep(14.,18.3,d))*smoothstep(.58,1.33,d)*smoothstep(-.01,.64,h)*(1.-smoothstep(9.,12.9,delta.y));
     angles=vec4(cos(spin),sin(spin),.29+.71*abs(sin(.727*spin)),alpha);
     tint=season<.5?mix(vec3(1.,.31,.46),vec3(1.,.94,.92),seed.y):
          mix(vec3(.88,.13,.026),vec3(1.,.75,.094),seed.y);
    }`,fragmentShader:`
    uniform float season,shade;
    varying vec3 tint;
    varying vec4 angles;
    void main(){
     vec2 uv=(gl_PointCoord-.5)*2.;
     vec3 rgb=tint;
     float mask;
     if(season>2.5){
       float r=dot(uv,uv);
       mask=(1.-smoothstep(.0,1.,r))*.85;
       rgb=vec3(1.);
     }else{
       vec2 q=mat2(angles.x,-angles.y,angles.y,angles.x)*uv;
       q.x/=angles.z;
       float shape=abs(q.x-.14*q.y*q.y)*1.73+pow(abs(q.y),1.65);
       if(season<.5)shape=length(q*vec2(1.4,1.))+.19*exp(-abs(q.x)*19.)*smoothstep(.23,.8,q.y);
       mask=(1.-smoothstep(.73,.975,shape))*.94;
     }
     float a=mask*angles.w;
     if(a<.012)discard;
     gl_FragColor=vec4(rgb*mix(1.,.698,shade),a);
     #include <colorspace_fragment>
    }`}),ps=new bl(s,j1),ps.frustumCulled=!1,ps.renderOrder=2,n.add(ps);let o=new xt,a=[],l=[],c=[];for(let u=0;u<3900;u++){let h=r()*Math.PI*2,f=r()*24.5,d=r()*48-24,x=r()*48-24,m=r()*6.283,g=Math.cos(m),p=Math.sin(m),S=.048+.061*r(),w=r();for(let[_,T]of[[-.31,-.07],[-.07,.39],[1,.05],[1,.05],[.57,-.48],[-.31,-.07]])c.push(d,x),a.push(d+(_*g-T*p)*S,.013+r()*.011,x+(T*g+_*p)*S),l.push(w,.5+r()*.5,r())}o.setAttribute("position",new Xe(a,3)),o.setAttribute("anchorXZ",new Xe(c,2)),o.setAttribute("color",new Xe(l,3)),lo=new rt(o,new Ot({vertexColors:!0,side:vt,uniforms:{season:_t,shade:Ld},vertexShader:`
   uniform float season,shade;
   attribute vec2 anchorXZ;
   varying vec3 hue;
   void main(){
    vec3 p=position;
    vec2 anchor=floor(cameraPosition.xz/48.+.5)*48.;
    vec2 c=anchorXZ;
    vec2 r=c+anchor-cameraPosition.xz;
    vec2 root=c+anchor-48.*floor(r/48.+.5);
    float d=length(cameraPosition-vec3(root.x,.01,root.y));
    p.xz=root+(p.xz-c)*(1.-smoothstep(13.,19.,d));
    hue=season<.5?mix(vec3(.709,.27,.39),vec3(1.,.78,.79),color.r):mix(vec3(.45,.074,.012),vec3(.91,.5,.036),color.r);
    hue*=color.g*(1.-.62*shade);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);

   }`,fragmentShader:`
   varying vec3 hue;
   void main(){
    gl_FragColor=vec4(hue,1.);
    #include <colorspace_fragment>
   }`})),lo.frustumCulled=!1,n.add(lo)}function Ol(n,e,t,i,r,s){Q1.value=n,Ld.value=s,em.value=t.domElement.height*e.projectionMatrix.elements[5]*.5,ps.visible=_t.value!==1&&!U4,lo.visible=(_t.value===2||_t.value===0)&&!r&&e.position.y<17,ps.geometry.setDrawRange(0,Math.floor((_t.value===3?3800:_t.value===0?435:329)*(r?.36:i?.67:1))),lo.geometry.setDrawRange(0,(i?1310:2490)*6)}function nm(n){let e=ps.clone(),t=lo.clone();return n.add(e,t),()=>{e.visible=ps.visible,t.visible=lo.visible}}var zl={"114769421":[[218.8,-234],[216,-228.6],[224.9,-218.9],[225.9,-206.2],[215.1,-177.6],[216.1,-167],[229.5,-166.3],[242,-170.5],[245.1,-157.7],[278.8,-145],[286.1,-135.6],[286.8,-126.1],[293.8,-136.2],[311.7,-150.7],[320.2,-161],[305.2,-166.8],[315.8,-196.8],[315.2,-223.5],[308.9,-241.2],[312.2,-251.6],[302.8,-254.4],[290.8,-249.2],[281.9,-258],[256.7,-255],[234,-241.3],[218.8,-234]],"114769429":[[166.1,127],[181.7,128.5],[191.7,130.5],[195.4,58.3],[203.9,25.5],[201.3,-47],[201.2,-88.3],[188.2,-110.1],[178.9,-168.1],[186.3,-233.7],[181.6,-271.7],[188.2,-297.9],[192.5,-316.4],[187.7,-326.3],[188.3,-339.7],[204.2,-349.3],[225.4,-361.4],[235.1,-369.7],[240.7,-384.8],[229.1,-393.8],[230.9,-404.3],[213,-420.3],[199.4,-422.4],[179.7,-423.4],[172,-425],[158.1,-439.2],[133,-446.1],[113,-447.2],[80.9,-458.6],[48.5,-467.1],[51.2,-471.1],[39.6,-504],[34.5,-515.6],[36.1,-548],[39.9,-605.4],[41.7,-622.2],[33.8,-650.6],[37.7,-668.3],[42.8,-695.2],[42.8,-721.5],[27.1,-749.9],[14.8,-768.4],[8.8,-787.6],[15.6,-801.4],[19.3,-823.4],[17.4,-833.3],[27.9,-849.1],[23.5,-899.2],[29.9,-955.1],[23.9,-985.6],[3.8,-1035.9],[-10.6,-1063.7],[-47.2,-1063.4],[-39.2,-1043.3],[-32.9,-1008.9],[-19.8,-984.8],[-7.3,-964.5],[.5,-936.5],[-1.6,-913.5],[-4.5,-904.5],[-4.7,-893.7],[-10.8,-874.3],[-25.2,-847.9],[-46.9,-825.2],[-69.3,-799.2],[-51,-799.9],[-29.8,-795.1],[-25.9,-788.1],[-30.4,-765.8],[-80.1,-768.4],[-77.1,-757.6],[-93.9,-734.8],[-99.9,-726.9],[-86.6,-689],[-29.4,-669.8],[-1.4,-652.5],[-.2,-530.6],[5.4,-504.2],[27.5,-472.6],[48.8,-450.6],[61.3,-434.9],[64.6,-408.1],[57.3,-384.2],[57.2,-373.7],[72.9,-368.5],[116,-360.4],[135.6,-351.4],[149.6,-334.3],[153.3,-270.1],[155.6,-221.6],[148.1,-185.5],[145.9,-142.2],[158.3,-98.4],[168.7,-64.3],[164.9,-40.6],[164,-4.1],[163.4,36.4],[169.9,56.2],[166.1,127]],"235298719":[[-231.2,-50.6],[-298.2,-50.5],[-297.1,53.9],[-230.7,54.3],[-231.2,-50.6]],"299869811":[[-511.6,-532.1],[-244.7,-467.3],[303.9,-476.7],[344.2,-305],[361.1,-197.9],[401.5,214.9],[149.2,175],[111.5,192.2],[73.1,197.9],[22.2,214.9],[-7.5,239.4],[-34.9,280],[-51,329.3],[-44.9,441.5],[-29.7,483.9],[16.4,541.9],[27,599.2],[15.1,667],[-341.4,551],[-331,452.5],[-364.8,326.2],[-456.8,220.1],[-548.3,149.6],[-623.4,131.5],[-558.1,-33.5],[-511.6,-532.1]],"300596212":[[18.7,676.1],[50.8,686.5],[65.4,624.5],[65.5,576.4],[55.2,539.8],[32.8,500.8],[5.5,458.9],[-5.8,423.6],[-7,319.6],[4.5,287],[28,256.2],[57.8,239.1],[85,229.7],[135.3,221.6],[157.8,210.1],[179.7,189.4],[188.1,173.6],[191.1,156.1],[191.7,130.5],[166.1,127],[159.7,163],[149.2,181.6],[130.9,193.3],[106.8,201.7],[51.6,211.2],[17.4,227.8],[-8.9,252.2],[-31.5,288.3],[-42,323.9],[-43.6,353.3],[-37.4,431.2],[-29.4,456.7],[-15.4,486.1],[23,544.4],[30.1,565.7],[36.7,597.7],[34,626.4],[18.7,676.1]],"314823417":[[207,15.9],[352.8,10.8],[352.1,-9.6],[352.6,-28.3],[206.5,-23.5]],"314823419":[[7.1,-55.9],[5.1,-303.6],[4.1,-420.8],[-7,-437.1],[-15.6,-420.4],[-14.3,-303.4],[-12.9,-187.8],[-12.8,-178.9],[-11.4,-55.3]],"314823420":[[-49.3,-29],[-56,-11.1],[-56.3,8],[-50.2,26.1],[-44.2,33.7],[-38.4,41.2],[-22.2,51.5],[-3.5,55.8],[15.6,53.7],[32.8,45.3],[46.2,31.7],[52.6,17.8],[54.3,14.3],[56.1,-3.5],[52.3,-21.1],[43.1,-36.6],[29.5,-48.5],[12.8,-55.4],[7.1,-55.9],[-5.2,-56.8],[-11.4,-55.3],[-22.7,-52.5],[-37.9,-42.9],[-43.2,-36.5],[-49.3,-29]],"314823421":[[140.9,-305],[120.2,-304.8],[5.1,-303.6],[-14.3,-303.4],[-176.4,-301.8],[-257.1,-303.3],[-335.1,-300.1],[-353.6,-294.6],[-363.9,-276.3],[-363.8,-270.8],[-361.7,-103.4],[-360.3,2],[-359,99.3],[-320.6,135.3],[-285.2,176.5],[-261,211.1]],"314823422":[[-155.9,-111.4],[-153.9,-107.5],[-150.7,-104.4],[-148,-103.1],[-146.8,-102.5],[-142.4,-102],[-138.1,-102.8],[-134.3,-105],[-131.3,-108.5],[-129.6,-112.7],[-129.4,-117.3],[-130.8,-121.7],[-132,-123.3],[-133.5,-125.4],[-137.4,-127.9],[-141.8,-129.1],[-146.4,-128.7],[-150.4,-126.9],[-153.6,-123.9],[-155.7,-120.1],[-156.5,-115.8],[-155.9,-111.4]],"314823423":[[-156.9,112.3],[-156.5,116.9],[-154.6,121.1],[-153.4,122.4],[-151.4,124.5],[-147.3,126.7],[-142.8,127.4],[-138.2,126.6],[-134.2,124.3],[-131.1,120.9],[-129.3,116.6],[-128.9,112],[-130.1,107.6],[-131.8,105.1],[-132.7,103.7],[-136.4,101],[-140.8,99.5],[-145.4,99.6],[-149.8,101.1],[-153.4,104],[-155.9,107.8],[-156.9,112.3]],"314823424":[[-44.2,33.7],[-131.8,105.1]],"314823425":[[-153.4,122.4],[-261,211.1],[-331.9,269.6],[-388.4,221.1],[-419.8,168],[-470.1,126],[-548,86.3]],"314823426":[[-176.4,-301.8],[-177,-386.1],[-177.6,-459.5],[-260,-460.3],[-339.1,-461],[-507.2,-462.5]],"314823427":[[-339.1,-461],[-337.1,-382],[-335.1,-300.1]],"314823428":[[-507.2,-462.5],[-519.8,-313.2],[-524.4,-270.5],[-542.8,-99.9],[-554.2,5.8],[-547.3,5.7],[-434.7,3.4],[-360.3,2]],"314823429":[[-359,99.3],[-385.8,130.1],[-434.1,91.4],[-434.7,3.4],[-435.5,-102],[-436.7,-270.6],[-437.1,-328.7],[-432.4,-347.4],[-423.6,-360.9],[-403.6,-376.3],[-385.6,-380.8],[-337.1,-382],[-258.5,-384],[-177,-386.1]],"314823430":[[-257.1,-303.3],[-258.5,-384],[-260,-460.3]],"314823431":[[-363.8,-270.8],[-436.7,-270.6],[-524.4,-270.5]],"314823432":[[-361.7,-103.4],[-435.5,-102],[-542.8,-99.9]],"314823433":[[-547.3,5.7],[-548,86.3],[-548.5,143.4],[-492.7,184],[-459.2,215.5],[-434.2,238.9],[-390.9,290.6]],"314823434":[[-12.9,-187.8],[-36.8,-185.3],[-66.3,-176.8],[-91.3,-165.7],[-114.5,-149.6],[-132.7,-133.4],[-137.4,-127.9]],"314823435":[[-132,-123.3],[-126.4,-129.2],[-110.5,-143.6],[-87.6,-158.8],[-66.4,-168.6],[-36.4,-176.1],[-12.8,-178.9]],"314823436":[[-149.8,101.1],[-157.9,82.7],[-164.8,63.3],[-173.2,32.5],[-175.6,7.7],[-175.2,-15.9],[-171.2,-43.5],[-164.5,-66.1],[-157.9,-83.8],[-148,-103.1]],"314823437":[[-153.9,-107.5],[-156.8,-103.4],[-166.2,-85.6],[-173,-67.4],[-180,-44.6],[-183.7,-18.2],[-184.3,7.2],[-182.8,27.7],[-180,44.2],[-173.2,66.3],[-166.5,84.1],[-155.9,107.8]],"314823438":[[-43.2,-36.5],[-131.3,-108.5]],"314823439":[[-153.6,-123.9],[-353.6,-294.6]],"314823440":[[-361.7,-103.4],[-153.9,-107.5]],"314823441":[[-385.8,130.1],[-419.8,168],[-459.2,215.5]],"314823442":[[123.7,-22.2],[120.2,-304.8]],"384966596":[[206.5,-23.5],[153.3,-22.7]],"384966597":[[319.7,-306.8],[196.2,-305.6]],"384966599":[[52.6,17.8],[154.8,16.6]],"384966601":[[154.8,16.6],[207,15.9]],"384966602":[[196.2,-305.6],[140.9,-305]],"384966604":[[153.3,-22.7],[123.7,-22.2],[52.3,-21.1]]};var im="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAoHCAkIBgoJCAkMCwoMDxoRDw4ODx8WGBMaJSEnJiQhJCMpLjsyKSw4LCMkM0Y0OD0/QkNCKDFITUhATTtBQj//2wBDAQsMDA8NDx4RER4/KiQqPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz//wAARCAC+AuADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAgMBBAUGAAf/xABAEAACAgEDAgMGBAQFAwIHAQABAgADEQQSIQUxE0FRFCJhcYGRFTJCUgYjU6EzQ2JysSSCwRbhNERUY4OS8KL/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQIDBP/EACMRAAICAgMBAQADAQEAAAAAAAABAhESIQMTMVFBImFxMgT/2gAMAwEAAhEDEQA/AEbRJ2Cdv+C9PH+T/eEOk9PH/wAuDPX3I49bOHCCEKgfKdx+F6H/AOmWCekaE9tN9mMnci9bOLFAPlCGnB8p2P4TpR20/wB2M9+E6f8AoY+TGO5DrORGlUwxo6z3M6z8JoHas/cz34VX5DEnaMDlRoaj+owx0+o/qM6b8MQev2hfhqepjsGBzI6ZUfMwx0qo+c6P8OX1P3kfhw/dHYXA58dIp/dJ/Bqv3Tf9hx+qT7JiTsf0YHP/AINT+8T34NV/UE6A6ZYI0qDzP2jsf0YowPwav+oJP4Kn7jOhFFY9Z7w6x5R2MYI578EQ9mMn8CH7jN/bWPKTis9hHYxijn/wEeTGQehEfqM6EYHZZ4sB3WOyQxRzh6Lj9R+0A9II7NOjJVv0QCi/tMdjGKOcPSnHZcwG6c696zOk2L6H7z2xfMS9jJgjmDoyP8uAdOAeVxOr8JD3Eg6Sk90l7CYHK+zj0kezj0nVjR0eaQhotN/TB+cvYMDkfAHpPCgHynYDR6fyoWT7JT/SEdowOONA8x/aR4S+h+07P2On+iPtCGkpH+UB9I7RgcT4IPZCfpCGmc9qnP0nbrQg7IPtGCpf2iTtGBw3sVp/yW+0IdPvPalp3PhL+0GQyKP0iTtZes4f8O1H9FpH4fd/SM7N0HkJXsoYjsMfOXtZMDlPw+7+mZB0Fo71mdBZVjuAPrK70sTw+BNqbJiYp0jDuuIPsx9Js+yknm1ZPslX6tQoPylzJiYh059JHgTbbS6dVz4ob6ynaK1JwP7yqVkqih4EjwZZJEEma2Qr+DPeFHkyMwBHhT3hx4Vm/KpP0hrpr27Vn7RYKnhz3hzRr0NjH31YfKW6OmLu99sCZc0iqLMLZPConsCZ2NGh0qgcqfmJaWjTqOAuPgBMPl/o0oHDjTWnsjfaENFqD2qf7Tul8Afph5r8hM9z+F60cH+H6r+i8kdN1R7Vn7zumNeOViman9kdz+FwRxf4XrP6R+4k/hWt/on7zsPFqH+XPe0UjvWI7ZfCYI4/8J139E/eR+E67+g33E686qnyrE97XX5IsdsvgwRx56Xrh/kPB/Ddb/Qs+07H2tf2rIOpz2VZe2XwYI4/8O1n9Cz7SD0/VjvS/wBp15vPpBNmfSO2XwYI45tLqF71sPpFlLV7qftOxcA/pB+kQ6Ke1Kn6TS5X8Jgcmd48jIy3oZ0rU5P/AMMkBtGrD/AA+UvYiYHO7jI3mbrdLDHhMfWIs6Yq8kgfOXNExZk7zPb5bfTIPIH5GV7EVf0//wB95tNMlAb57xIsn0EHmUg7xJPiRHM9zBR++TviBmTAHb5O+JkwBu4Sd0VmEvPcgSAZmezG001P+a3B+AzLteh0x73MfpMuSRUjOEnibdHTNJYcfzSZfr6Bpj+h/qZh8qRrBnLYE9gTsk/h/RY96tvvGr0LQAc1f3me6Jetl8t6mRvQdzM1tRgcsPvFNq1HczhR0s1jeo7GAdTjsZkHV57GCdRnzlxFmv7WfWe9sPrMc3H1nvG+MYizZ9sPrPDVn1mOLvjJF0YizZGq9TJ9pEyBf8ZPj/GKFmt7QJIvWZAv+MLxv9UlCzX8USd4PkJkC0/uk+Mf3RRbNVmGIGN3mZne0Y/VDGrx5xQs0No857asoe1Z84Q1APnFCy7hPSSAnpKfj/GLfVbRwcxQs0dqz3hiYh6owbGBx35hp1PeOIxZLRrGtfUxbov7pR9sYjygnUE+cUxZbKjPeRtlUXE+car585QM4kgwRzDVSYAQjFEhUPpGKpgBquY1UEBVMInA7zJQ9i/CQQAIh7sduYptUAuTn6RQsZbqghx4Tt8lgDVFu1Tj5rK46khbGH+ZEM69PQt9Jqn8M2N8Z/2EfOeOpAHvY+4le3W07MsMfMTM1eq07YNec/DiaUbI5UaF/Vqq+P8AxMvUdTts/wANiufhKrsjeWfjB48p1UEjm5NkNZcxyzsfrIDv+4/eGFzC2HymzIsWuP1GTvZj+Y5+Jj1C8bkBnmqXyEmi7E+BZYM71x8TE2U7O7oflHMoHlA2qe5xNIllVl57wcS01a+RgGuaRBIXJ5OJoaPS6MnN2p5/aFlXwj6Td6Satvhpps8cswmJukajtjKtPoyPcDEeuTCeqsLisEGaVVFSDCLt+AEcKEM82R2oxVqsHq3zjRS57rNYUL5QhQJMhRkjSt6f2hjTOPKa2xVHJE94lQ/NJkWjNWmwfpH2hjT2N5AS/vq8iJG9B2Mllop+xv5kQW0xHpNDep7tBYA/lYRYMtqMRZp57TSdf9QiGX4zSZKM99OG7xB0QByM5+c0+IddlSn3xx8pbZKMj2OzyLTx09qeefrNtn0uMtgA/DME2aQNt8ZAf92IyYpGWlTAcvz8sxuCo99wP+yXrW09abnsGJmXanp2pJVrmTHn2hWxpBFqD3tJPyAgBtMT/iD6kSlqV0GzNWrUnyyMmY9wcjJCMpOMjE6RhZlyo6iyzQ0V77bkx/vHMztR13TodumrSz4s2P8AxOeZM8HtI2KDyJtcS/TLmzSt67e5YKK0XywuZUs19tgJaxWPpgyuUGeBI2/CdFCKMZMM6hj+kf3i2y3fmTiRzLQB2D0kbB6Q5GYABSe2w8z0ADE9iHPYgAYk4hYE9IUHbJUc4/5kw0cIwO0HHrALel0F92DWKwPXOZ0Gg6U9QG91J+Ff/nMyOn9aTScGjcP93abdX8R6RgOcfCcJ5nSOJq1UhFxgmPBwO0yW67pR3cSB1iqz8mSPgJxxZ0tGsbIHiZmd7cG57Tx1OThWGYoWcdVr1AwbWwPWOs1NTruVyT85gScsTxmezBHDI1W1Fo4B/wD9RQ1d4bBbETQWBG8nb6+k2q9NobawWYNkTLqJVsq0618DL5+ku16oMJ46XRUryFx846mnRuvuMB8pzbRpEC74whb8Y/2GvHDZi7OnuB7jTNo0eDk+cFrgvdxKWo0OvORW+Jl6nSaur/EsLH0Bm1FP9MttG42rx+ofeeXWjzYCcuxuU8hsyV1DYwTN9ZMjqva1/cIY1IPYzkfGsz+Y/eOXV27duZOsZnTNq1A7xD69QMgyloenarVDe7NSv+rzmpV0oYwwYn1JmGoou2Uj1UDzgv1ZiDtyPrHa/pBSrKJYx8tvOJi3aTU0ECyphntNxUWZdovjrFwGAfucwfxK9+cj5TNau1BlkIghz8ZvBGbZotrHPnieTV2J+VpQDHzBhBs9pcULNJeo3AY3SPbdQf8ANaWdP/D+rvpWwW1gMMgHOYNvQuoVLkKtnqEMzcC1IXVq7y4Btxz3Jm7pr12jNmTOXdbKm22oyH0YYkraQOGI+sOFhSo7RLl9ZaqtTHecTVrHTzJ+Zmvo9eGAD5+YM4y42jakdMLkhrZntMWrXUMdoc7viI4asUjNjD5ZmMTVmxu9YDMPSYdnVz/l4+sUOsX55AK+kuDGaN4gN8BE20qMndKS9YqCdju9IwdRqtryRiTFoWhNzNyqgyi1lteSpxLV2s0yHuSfQSu3UaCCuxiPiZ1Sfww6+lWyy1x77HEViPOrXPu1gCKZg5JUATqjmzwEIQFOTjIEIfOUg1Wx5ZjA4/aIpSv6s/SRu54koWPyD2kRQJhZloWSRmLavMcIQAlJZUKEeUOqpnYBQSZZKieXKtlDgwQ09L0cja9iqR6ZmxVplqUBVVZh6LVXLYBY7Mpm6rIycPk/OeXkUr2eiDX4M2AHgAzzHauSAAJSu1dlTcIT9RMbqesuuyMlfgDJHjciuaRsW9W09T7C4LRF3VuMq649BMPR9Mu1RFj5Son83cmX26FsQtXqc8cBhibcIR02Zykwn66VP+DvPqTFNq31bZ2OM9goljTdM0dPOobxW+HaXWtRQFoXYo8gJG4rxFSf6Zo0R7szA/Fo9FdBgMfvHs2R2zEtuPlM3Zqhgexe7yfHYdzK5DSDmKBaFpPnC2s3Gf7ymCYQZvWSgXl0xI/NmSdKB3BlNbH8iZYTUW4wxOPTElMoFybD/h5X9xOMTC6i76e9bA9Nig8BGBIm3rKH1VIQWFFzzgd5T/CNJtxbuc+vabi0vTMk34V7n9r04IsRQRybG4+0xrK0RiotDD1A4nQr03p9Z5rLD9pY4nradKQFFCBR2GJpTS8MuLZz1VdR/MCR64mrpukVauvdXWyg/qOQP7y1XsoctQgrz5DtHe0WMQDYR9YlNvwqj9Jq6FoqlHjKHI7nMddXpAoUVKcdjjtBWsvyz/3kla8YAJPrOdt+s3VGNq9L4l5Y6YOhPJqG0zN1tVVQJro1S/714nTsdo7Ss7nPbI9JuM2jDicgbk9YJsQ+c6PUaPTX902Hzwo5mbquhqTnSOw+DHM7LkizDizNLr5GCWHrHP0jXo2BSX/28yzp+kWlP51bBj5Z7TblFfpKZn7hPbpp3dGVE3G8IP8AUJkvXYjlcbviPOFJPwjTQW6e3RYDeYIniZQM3T26JL/Ge3xQHb57eIktI3SUB24SQwiN0ndFFHbwIS347k/QysWkbooF72hCDy33nl1IU/4riZ5aDukxFgxumVHvVbSQh7kSKabLnCVIWY+k6XovR2U/9TXWxzkYOTEpKKKlYr8Dd6wNNTvDdmZ8Ykv/AArqAoNdq7/Q9h9Z1taLUgVQFHoILnncDPN2SOmKOK1PTOraVSP8VR32tu/sZTT2pWDmrafiMZne+L6kSl1CmvV1FSqlvLgTa5PqI4mJQ+rL/wAsngchjCbrFtWVdGDL6czJvs1OgvNVmSgPYngynbqGZiQWAPlngTahZnKjT1XXdW3uo2z6czOt1N2ocM7Zb1mp0fph1D+JagsB8uSPvOg/AtJgYqC+oBOJHKMHVFps44WNsy13I7LjMrudxyRgzs3/AIc05bKqPkTKer/htmXdTsVh5Ad5VyRDgzlgZa0WkfW3Cut0Vj2DHvOk0XRaCu3VaYFh+rJ5mnp9PptCm2mlV+IGT95Jcq/AofSvoulXVUVC/UYKnOBzNQouzCtiVmtyeIk6gCzYc5nB2zp4NtpuClqnJPo3ImNrdbqaARfQCp7EGbK3BV/MZUtCah9zqGAOQf8A2mo/2RmPoXOs1gVKDb6gngCdCmg0qpg6VCPlK9TlbiKqkUnu2Jaa0ge83MsnfhEgRTpRW6JolIxyMSnVotNXYGq0yqxPn5TUqtQjcMZnrbEPJwJm2WhlDbcA4+kuqayJhvr9PSCTYpx5AxFXXEtu2VocfGMWxkkbGs0VGpUq5BB9RmIXonTTj/p8nHfcYCawWNjkS7Tcvzk2hpmfrek9PqoJ9nIOO6kzmbVSpyK3b5EYM7x2qsXDY+sxuq6CrwjbSBuHkexnSE69Myj8OdS5lYEHkRrahnbcx5lazIc8Y+EgGd6ORaFsIWypzCBxFAtCyF4uBwZUDQg0UBrMSZKtiKzJEtEHg+snIigYYMUQMGEDFiEJSBiGIsQ1gBiEIKiMAgEiEBmQIYgEgfKMXGO0ECEIAwfOMDMBgMQIoQgYoWRYXPmTHaPRNriQz7cfWAORLvTbhp7iWBKt6TMk0tGo+7LOn0g0VBQNu5z2xEWOzNyTNg2UGvc5wD6yq2lquJNDZx3Bnlv9Z3/woVgE9o9KtzegjxpSh944gWVgflaLKMCVVgbhJUUMZSLEHk5nvFOMYElCy3YtGMKOZUtqAi3c57wRZ6mKB7wiTwIxdOqjLuIsWnPEYo3Alu0oD9xBxgyC3oJIrTvnMgqM8dpChBzjiLfJjq6yxhvVgdpAZ7AxLCaJ05YZxK9lBHcSgpEGCSZYZMRZUQQAWN6w1sYecAgwDx5wCwWJ84s/GAGz5zxPxgp5gIIYqciCT8ZGRKQd7Q+MZ4gPbtBbkkSByJBKg4bgntAKF+rGofwnzXnzYS50/wDh+g1mxtQbAw8pYWlWIJUH5iXaMooVFxK5apES+lX8Cp2FLbWKH9OJUr/h3SrdlsFB2BzkzdYWbclpVtZl85lSl9NUgdN0vQaa3xFpUt5e6OJndd6Xp9bh6StVo8wO/wA5ZsvYecqXXMwOOT6Sq7sjrw5PW6V9HYEsIOexErZmp1ircq3MrBu0y3pvRA70uEPZipwZ64u0cWtnsycxQbM9maINzIJgAws8SFIzPT3E9KDQ01j6c4V9yt3UZnTdM1psxWtezE5fp1qmzD5OOwm/o815Zcc+WZw5EbibL66qvgtkyrZrg7Ha3HwmTqtUKWO5CxPlmTpdWrjK17fnMKOrNWaniMw47SrqL2VTscZEXqdY3hlVIAx5CZo1RWweIhwfPylUSNg6jWPqQKrKDbnt7uZOl/h7UXsrMpVe5DcTT0l1LDPBHmcS2eqVVcB1USuTWoil+l3SUpo6Ai1LXjyUxxsXvmZF/Uc17wcrKf4vUzhVY5M54NmrSNq7VitSzuAB3lfTdR9qsZdPzj1mXf1Sge7Yu9TwRKFT1JqS+kvNaemTmaUNEyOra1l7nmVbtSACWHaZTay4Vg+ID8ZWu1uaiGyxMKAcjVPUaQwUnn0EQNU73l1QhewJnOGxt+4Egx1F2SRY7c9sGdOujORvrq6yTvfGPSO9v6eKgQ7A9sCZ+l0atSbtWjpWfoTKtnTLCXfTuGQHjPczOMRbNarWUF8I2Ae2fOe1NzqQFQnM59PFsvFeMOTOi6NqPGq8J/dtXIBI4llHHYTspjWvS5Vclvie00dMPa0xqnQ8ZxDp0jU3WLqKhalnfA7xN3Td740iWIv+ppltMtMvfh1BUCtKwCOSBzCq6PVXhqtu71IiNPp79Kyq7gt6EzWrdtsw21+mlTKh0V2DwMjscStdTr0JFaqeM4z3mwtjCGGLGZyaLRx2s1WurcC4Gv0EV+J6nGDZkfGdbrdGuqUhh5ek47WaJ6LmXIIB+v2neDjI5STQh7TY2TBDQDwcTwM7GBwcyS0UIQMAPMMHiLBhAwBgMYpigYQMEHCEMRQMMGCDBCEWDDBggYhrAEJZQNEMRaxqwA1XMelFhGQpgIRiW0vYDBweMTLb/Cqv0r7ZIEI8kycSkIA4hKsgAximUhKjEcg8wcRYhoDIzSLtKY94OpI9TGLZYLAU7n085VQGXaMqRwJyZ0RoeH4lY8RdrY8pVt0jkEgdpdod2wCvHrLABI5GJ5G3FndJM5uyog4I5iihE6O7T1uMkAStdo02ZWbU0yOLRgupMWVM07NOFzKdq4PabMiqwoOWMs1msnB5HzlJic4litHZAUXt3PpDQRokbUHh1j/uOImq5d2y2shycDHIMzfxTwXtquyzocDHYwfxNHcs1fJ8swuNkzRtvbp6QSxwR5YmeeoqbT+3yHnMrVauy99zt27AdpW3+eeZtcWtmXyfDsadr17hyIjUqMdpi6Dqj0IUYbgT3M3Sa7aVcEHcPIzlKDi9nRSUkZdq8yu2fSaT0k8yu1YEAz2yTBKGXvDHpDShHU88wDMwfKe2Hzl5tPg8AwTp29IBQKn0kdpcekiCtAPeAJr54jlo3HkSzTp6gOe8cyL5NJZRCVY4zLCWBFx5iVXfYYp7syUC5ZqfjKV12TFOxPnFtLQsB3z5wa39/BGcwwUBO6SAoOeJohbo6Zp7bEv1GGK9l8vnLWsWp9MalC4Ix24madWQMbpXu1y1/nYD5mSmxaRzPVOl3aM7wFaocblOc/OZoM6PV9dpT3QBYfTbObdw9jMBgE5x6T1wba2cnX4FmezABk5mzIQMbWof9QHziMwlbElFJRivY4ja9RbWcrYw+sriTLQLN2pstILtkzy6soPdLA+crSCJKQLLa+1hgniWNPr967LAJmY5kRimLLtuodWPh3EDyAMrve7NncSfUxU9CSJZaTXWqu3PETvYtkk5i5MtIowWHGISviJk5igXK9SyqcH7wbdRZYMHAHwErAwsyUhY1SoAPOZZ6ZVRf1CtNSxRCf0+spDmP0z+HqEb4w1oH0TTlBWE90qBjBklKSpHhqR6YmRpNSDUvfOJoU3jzniao7JmJ1CpKrzYmmfHqBwJe0yJsUlMH495ps6FeTx6SpcUKkLx8prK1RKHadtrnLZEuoyk5wJjJcA+AMn1lqq3AyTMtFs09qORuUH4xRret/c5UxK6gDHMadSGHeZKRYGzwRBWxgZ7xATyYmzWUIeWEqBZd7ANynEy9XoX1lhvrDLaPdPIwZom1TXwc5ihqNnPlKrXhHs5nqWjfT1brKtrE/mHnMzkTouq9S019bIwJK9vnOdJycz1Qba2cZVegxJzBEITZAhDEWIYgBiGIAhCCBiGIAhCCDBDEWIYggwQwYoQwYINBjFMSDGKYBZSWK8ecpKYxXI85KKWnPPE8DEq+e8MNKQaJIEANCDQByxyESsDGo0jNIu17TxL+mUAgzKreX9NYNwBOB6zjNaOsTcrOR5CesXKxVTD9LZENrVx3nivejvRW8M2MV3EKJNwcKFTkgd4Nln8wYIwT5Getu2WBcj6mdNsmkVxVknxO5g26eogjGD6mHdq1QcgjPnMvWau73sAbTx2m4wlIw5JEvpaAA7XLtzKer1a1K9VDcHzXzlRyT58ekS2R5T0Li+nJ8nwRbpxjcCfjmLAwY8sSMGDgTqcyMAiKYYjCMCKbMAHcRLug1j1WAB8KeDntKB7wgQJGrRU6OqbqFHhhQ2TiRUa7udwnMiw+sampZFIDnHpOD468OqmbWpdKa2fdkD0mMvVjW5K8SrfdZYeXP3lYpuPE3HjSWzLm34bWm6xYz4sUY8mxNOrUrqAcEAicn4jKMDjEn2j+YDuZcDymXxp+FUzqLFHmwPyiHKqCScYnOrq3rO5WIb1lbUaq23dutbH/MLiZczbs6rTW5XceIQ6vpSgy5yZyhtdGyD84rcc5M30ozmzqPxLcSShFY/UTNLR26a+jepBJ8jOHNzFdu7iTTq7KCSh7yPitaKpnZ3lATyAJVawYyDkTl7NbdYoU2EAeXrDXqL8ANgD1mepmszde2La4jzmWvU02e+OfhIfW1MuQ0mDLki7bqSPOYus1viMQCdwPeJ1God3I3+78JWInaMKMN2QxLMSe5kSZ6dDJ4GFBkiQBTwkSYBIhCRiexLQJzIJnpGIoBFlxwvMFWAyCM5kYnooEYkYhT2IAMmTiexAIkycT2IBAEITwEICAeEIEZ5kTwgG1pdbWu1VLL8zH39U8MhVz8SJgiFmc+tWXJm5R1Y22hTx8SZZt161uUZxkDIxOaHeHuJ5JyZHxoZM116oVY5TPpzLa9ToYZFhX4ETngZ0Wk0Om1nT1YIq2suMjymZxjH01FtjhrasbvFGO8ZRr6bGCq4zMTX9Mu0eO9inzA7Shgg+YMLjjJaYcmmdXrLwKiquwZh3x2mKci/cbTt/cAcyql1gADEsB2z5SCxPM1GFEbs2dNr2XKFmcDzMbZcrI2XJU+XYiYdVrVMSvmMSW1Fj53HvI+PYyGa1QGyGDZ8/OVhJ7yMTolRkISRIEIQAhCEgCFBAhCEAS7T0/U2otmzbW36iZHS9HpXzCBmx+Abtpq1SkE+9leQJmanTPpdQ1NhUsv7TmSMoy8Di16CpjBFCGJqjIwQxFiGDBAxDEWIYlAwGGIAhiAGDDBgCGIAYhAmAIYgDAYxTFCEDIUeGjq7iplUGSGmWrNJmmmrKjhiPlIOuJ4zM7dI3TPWjWbL51Rx3ld72YklicxGYJM0opGGxjWMcAsSB2glyRgxZMEkzRAmwYphCJgkykFMsBhiNaKaALaARGGAwkAsgQYRgNBSCcQd08YBgBd54WGvO04z3gZgscyFPO4MQ0JosmWgAxMWcxhgGUCmGYpljyIBEArtmBLBWLZZSijAMYRAIlABEEw8QSvGYAE8ZM9IAcT0mRBT09JnoB4SZ6TADxPYhYk7ZSAYkYh4nsQBeJ7EZiRiABiTiHtnsQLAxPYh7Z7bAsDE9iMxPYgAYhAScScQAcSRJxJAgEAc/GG9b1ttsRlPfDDEs1XBFVaahvByGIyczq6dHVfQvtgW2wjOSuMTlPkw9RqMbMLo3SK9eC99xQA42juZst/C2iKnZqLQccE4Mp6WkafVXEH8rlQB5DymvRqiBzzOE5yvTOkYqtlPTfw9ohXttZ3sK4JBwM+oh6TpC6LVsBYzoR7uTjEueMDkg8wfFZn7zGcn6zWKHXae6qlmqPiHvtbznP9TW0Am7RqmT+cczpa7iRtzE6/TJqdNsdyoPfEkJYvYkrRxYrZyRWpOPSABzzxOzp0mkrqC11KvGN2OT9Zz/AFXQrSzWpwC3YmeiPKpOjk4tKzMIkSZ6djB4SRIkiATCEgSRACE1uiaTT32M+rGUHAXMyRNHpbFd2ThT2mJ/86LH00tV0fSBc0XMpJ7EZxD0itVQtbnOPjC8f3PdH3kVOSw3YxPPk2qZ1pGnpXAcHA7yl1vpT33jUaNA2R74Bwc+satgrYFTmW6tSCDniZUnF2itJqmcrdpr9M+2+tkPxEACdbq66dVSi2ksAc+6ZU1/TqmXeq7dtfcTtHmT9OT4/hgAQ1BMtfhmqAH8vJIzgd4pq3r4sRlJ9RidVJPwxTQIBBhqJ5YUpAgIQEAQhBAxDEAQxACEMQBLGn09t77a1+p7RaXpUrAk5l4dKt25LDPpFX6C2moWEhhnBC+Uypxf6VxkvwQDJzBWEZoyezPQZ4mUBSCZFaPa4SsZYy8nTCFWy64BPPaMzLko+lSb8KOZKqz52IzY9BmaYq6dWQ3vMR5Hzgv1AqClFSIuewE59nxG8PrM1a7LGwiMxHoItgQcEYI7iXjq7HQKx7fCReunuRrQ5SzbkjHBM0p72Rx+GcYJhmAZswLIgkRhgGALIiysa0GCiSsArHMIBkAkiCRGmQRKBDCLIlgrB25YADvFlFJQ9vKrx6xb0srFT3+E6mmutNKpbAZR2BmTratOjNsdt5+05rktm3GkY5rbOACT6SLabK8b1xmWsEGC6swAwT6TpZkpEQCJev0ltON6kZGZXKYlTsUVWWLKy41Tbd2049cRLJKBG2CRHEQCJSCSJGI0rIIgorEjEZie2wAMT2IwLJ2QBeJIEkiSBAHFMMR5iexHbY9dBqmp8VdPYa/3BZLS9BSxI2x5rZfzKR8xPbJSCNs9tjisgLkgAZJgCts9tjipViGGCJ7bAFbZ7bG7YS1M+dsARtnts0NP0u+4EsVrHlkx6dIdSfGtVRx25zMOcV+msWZO2RiXtTplpuZUbeo7GIKTSaZl6EgQgsPbJAlBY6eFrvFrfp7Tcq1wLY3cznhwIQLDsTOM4ZOzcZUbFtwFzercw1sYLnymLucnO45hC23GN7Y+cz1FzNkakDgtgwjeAMluJhlmPdjJ3MRgkkR1DM3KtcgBKv2j16lX2dsfOc53PHEagJODzI+JDNnQN1HT7fdfBmdqtalpClQw9TH9Ppp2HxFDEnvjtLK9L0bk5JYk54OJz/hFm/5NHOPWMZDDPpF4mzrek+Cu+lywz2I5mW67WI9J6IyUvDk016KxJxCxJxNkBEb7PaKy5QhR5wUA3jJwMzVttoD1oz76yMkehmJSaeipWZYR+SUbA78S3p7V4B4mgdfprv5di+72zt7xDafSHUBlY+EfId5hyv8A6Rqq8Ya6qpcDJ+0v0mtwOMyi+k03iYqOcjjceMxb036Qj3uD2wZjGMvC216bYrULkCNrrDdziYa6y7cMtnHlLNOvfd74yPhMvjki5o1hS+Ca8ZHlKWs11m1qipQ5xkekZXrB4eVt94dwR3lTWao6khQoHr6mIRd7Qk1Wi0OpCupVQEsBjJlfXar2tkO0jaMGVcGMAnVRSdnNyb0Aq8zx4jQI9KUtYFxjyABx95tyozVlMGMWbdGm0qN4tY2sODg8GS+i0t7hkLIxOWx5zHajXWzHCwgJZu05qc4UhfLceYorNp2ZaohcZ5lmu9qxhGIHwlYA5xNVKKq6sGoO2PzGZnJL0sU34TRryyiuxdx9Y+3UeDUfdOG9REDVlfdFa9sdo7xxYuy1DtM4ur8Ou69Mo438dpJjb6hXqGUHK9xAK5npTs4UL8+IdVLO4XBPwAjqKFZSd2WHliaVZRKj4RG89z5zEuSvDUY2KTSDTqbeFGPynmVtRq7HG0nCjsBLF/iucc4lOyp9v5SZyu9s61XgoOC2TLdNKNU1h5meyWd9pxPLYyggsQPMQ1fguhthQE45gahlXS7QASx+0RbaOAg+sRznkzpGL9ZiUg1PHM8YOZOcidTmCZEkyJACRAIhmCRAFGARGkQSIKKIg4jSIJEAXiQRLNWkvvtVK62y3mRgS+/Sa66yr2sbu+QPdEw5xRpRbMcs2MZMU2fPmaw6XwSbwF8siWNPoNLXfv37wOwaR8kUVQbMrR6G7UuCEIrPdjNrS6KrTr7xDkdsjtH2XV1DbuAAEq+0Vucq4+WZwlOUjqkok6yk6mvYm1c+ZGZWHRNNsCs7E+ZEuNaDzgAfCR4647HPwmVKS8NUn6QvS9FXV4QTdxySx5mH1HptSK1lDHIJLKfIfCat1pbO3MoW7sEnt5zcJSTuzMkmjAasRRWa+pGm9nArT3ye8zmXmeuMrODVFYrB2ywVg7ZsgnbPbY7bJCQBapNLR9Gt1dYfeqIT37mVUTkTbqUabTqfauByFE48kmlo6RV+lrp/StPoaW8RRazgbg6gj6Sp1Hp/T2pPgIKLB2IPBhW9UAr/ADbj6CY+p1Nt/wCY4HoJyhGbdtmpOKVDtBp/G1SLsLjPM6pawtbBrD2wQJzmkubTWbl7HvLL6k2cliPhJyqUmINJFnW0U6wJWMrszgzPs0CBWH5WXtz3jRqdp4B+8Wbd1m5s8yxU0STiy7p9Do104S2oOTyWJ5MZZTpGqFfg1qg/L6xI1VZrAJbI9IHtSbceHk+sxU2zVxF6jp2mYA+OQQMY4xMxqCrlB72D5ec0zQ1/vIuBGLoXqYWZDAeQ7zrGeK2zDjfiMY1kHBHMjYQeJo6rD28AYA8onw51UrRhqmVgbEbcGORNDR6ezW15OqK+olc1y3o6WNRdHCFTjnsZmb1aLH0ff0ZEoLVaje48j5zIav4TY1FWowoDCzIydueJTs07qm5lwJnjk/1mpr4jOKw6aLL32VIWb0E2+n06MVFrkDsefe8peVtHUxOnpVC3cgxLmrSQXHezlmrZGKuCGHcGRtnUXabS3tutXLHzBmIdJaXxXU5B7e7NQ5VIzKDiU9suaLp9usLbGVVXuSZ46S5SN9Lgf7ZpaaxNOm1VwT3Bk5J0tFhG3soazpd2l94Ysrx+ZfL5yltnTVXByQ2MGULtJpxcx8TCnyExDlvUjUoV4ZQWPoYJYCwyvmIxq6g3ulishFQWrnlc85nVu0c/GX6bkAIRQATwPOPdnqs24beRkADvBA0680kLmWVtLMhC5ZRgHE8jf9HoRm3a9iu11OfnMxwWYk9zOmttWshrVA8gSsw9SqG9vCHu/CduKS+HOaf0pYk4jSkjbO9nIVtk7Y3bJCGLAAEYoMILCCyWAwzKBhv/AGhl2fG5icdswAIQEyULEIcTwEMITwO8A8sISyNMiUMbdyufy8SuokTTDVEiGBIAjAuZbASDJjFOB2gAAA5PPlCruZT2BHxEw9lTodXY4IAz8pbAsRQW9weplQXncCEUfSMe2y1QHPExizeSLGssV9uME45aVCIU9idIqlRhu2LUc+k0NNeiVeG2Sf3Sj5wliSyJF0aK7PeO4HA7YiDqrWAHHHbiV1znMYJlRS9NOTZDZLEnvIEMwcec6WYJRirhh5SXsbfuUkGEtLnGFJzGFaU4ZdzD48TLkipMQLHJyWMJrbGr2Fjtlh6Q9QdQFI74iGTBxzM2mapoQwJ4zxEOg+stMuDiFTp0syXYhR5DuZcklZKb0Z+zmSUE0zTp8ZFb479+8WaUtJIAqI8sd5O1FwZmlZGJbspZWCkcntjznq6iLcMm4/tm8lRjFlXbmQVmudHUQpI247iVtRXWzqtKbTnHHMyuRM04NGfiCRLV1QrcqGDRJWauyUIIgER5WCVlsC6aTdctYOM+c1adNp9KmSPEszwWHaZoUg5EZ4tgx7xPznOacvGbi0vTTfUP+lxxK7OLAfFcn5GVyNSce7nMSz7eHUgzkoHTIbY45SoscjA3HtE26e+oDFgbjnB7Sux5OIJJPczqotHNys87OWIYk+sW1Vm3eFO0+kt6ai21wQoC9iSO0stpq6feN3IPpDmloKLezHFjrxuIHpmH7RYB+YxuqCM+5SMnviViJtU0ZdoNdS6nIxBs1DOhBHeBtnisuKGTE4x5ZgMuZZSl7XCVqWY9gJqV9FRtMjvay2MMlcf2klOMfQouXhz7JA2TWHTNQ9joiZK9vjKx0lwsNfhtuHJGJpTT/SUykEJIAHJl5el6k07yoHPCk8mCumsLsAMMvOJv6Ks+EBqXyAPITHJyOPhuEb9Obsptp/xEK+XM8NLe1QsFbbD2M6o2aUKyBOCPzN5/SVLdQAAqEAL2wJzXM/hrr/s5srjuIOyaeuK2uCqAY7kecqbcTvGVqzk1TosbCDgjmGKHIBCkgywR4lpYjvyYQJD5B2/KcOw6rjF26Jq6g2QT+oekX7NZgELkH05lst7xPifYQTYR+Vjn5d5lckivjRS2Yk7ZbBb1GD8IOFDDj6es32GesUjsi48o1dRYBjMIqhfIT3fTMFlGfdHHoZluLNJSQggsxY9zGVkICNiknzIjsKwHu4nvDQ/lPMuafpMGvCqUEKomth+3PIltQh91/piHnTqCrID8ZHyflFUGeGsCZCqcH1hV2VW/4uD8CIkqiE7SGHlkQhYCm3aigfDkznr8Nb/Rvh6ZgwUbfiBiINKbh75UfESXC/5bYwOxPeQGBAy3J8oKMrCow94H6y745rwFAx6iZpTAz98GEj7SMcj4yVZbNIXknkcRF4Swkso+JiC7Y9IItGCGGZKA6iusHPf5mMZUck+XwErowXtPZG7BJAPxgFgU6ZwQ9eT69p49K0zJuWxkPpnIiVsQN35Hxh2WqyMofGRFyXjFJ/hn+G1b5KkgHgkd5Yq1bIMZ4kZATB5z8YBXPcnPyna1L05U4+Fi3V+JSyMM59RKKUvYSEGSBmOCZOMj6wgzKfT5Qmor+Idy9KzaawDJUyxoqaSrC5QSTxnuIzxmxx/eQjZPaHOTRVGKYnU6fwmwMFO4IijlgAfKX22MDuGeMd4s1JsOzuP7wuT6Rw+FPbCCyzXXn3SAAfMiQaipwZvMxiwaaQ7e8cAS17Cu84fAxnnvF1qQTg48uRHpuHc8D0nOU3embUVWwU09aH+Yc/KMVax/hgZHmTBfDdhzICYi2/WNLxFlrlavw3O4EYJxENTSEJR2JkqmTz2jBUvGGIz8ITURTkV1WM2kAHHB7RwpA7mE1YYDnBAms0TBlYjM8FlgUcZzmN8NWUYUA/CM0TBlZV5ljw2VQxwQRJVVXHmT347SwMHAz5SOYUCtPYj1r97cSeIzCnOQOJc0MGVNsYlLMM8AfGOCr58fKGCO0y5v8KoCvA49w5jfBrUY5LY+8kNwQMATwA8jzJkzWKIVCnJUMfMekaGRVBXA+GIGGHJYQSsXfpPPBjXEqQMRVaDdluYW0Ac94JYL+UR/hf8ARrWAgqcYiygPdvlPH3+cT2MHGM5haI9kpQnJY7vlJRa0DMMjy5gnHbdIYAcbjmZbb/SrX4QLAWxuYieLhTjbhfnBKNjAxiCVzx3x8Y0XYwo7PuCAfOEGtA95lET72Rub6QTu5AMAJ7F3+9mJNpDE1jb6n1hhRnLmSHVRhV4ltIm2INDFd/cnkxBWXHYuuOwHpAUDOSNx+M0pv9I4/CqajtDesDZLrAMcYH2gOi9lAGJcyYFcopA4xJZU2ABD/ujfD45IEngAAE8TLmaUQlrK0hyxzjIlDUI7OB7zHGZbscsuC0Wua2Db8yRk1srV6KL0uFDFSAYsrNBmJfJ7RTVg2jjgnmdFyfTDh8K4vtUYDRtNVmpy1j4rHdjD1Cb7MqoA7ACKIdRtyQPSZtNaLTT2VxWXt2Jzk4GZf0WgC3778FU8vImBpT4TFsDPqYTXNkgHg+WZJTb0ixivWR1BK7AGqQKc4IAlX2NtgZiBnyloOc+hkvac47n4yKbSpFcU3Z7SVjTsWAHIxmNbWrgDkESsd7jj/mJKHz7+uZn12y+LReq1oqPuuWB7jEVbqt7tuQ/CBZYq7ABwO/HMAP4l6uwOM+fAkS/TRXVtmp34MsPq2IxWpzHWChnDlRx6QHtCMfBCrn0E05qX4Zxa/SoDdax2hm+ULwNQQf5bHHfiONrAYGB8p5brBwHIly+IY/WUXQ7iGGD6YgrUznCqSfhLzHef5hDD0hi5UrwiqMeg5mu2lpGeu3spePWO9ij/ALot9dp0UlrOB3OJx46mu7lWI9ZRv1dt2QXbw/25nNyRo7NuvdPUH+cTg4wBkmLf+INEozi4+v8AKPE5HTVh7FySM8ACdTpdJZXUu11B9TyTOMubE6RhkOX+IenEJm1ssAcBCcfA4h19d6dY21dR+ojJUgSpb0eixiWCqTySi4lTUfw9UALar2UjnBGRxMr/ANCL1SNhuu9OTVJR7QNz594flX5mObqugUkNq6xg/u//AL1mBalmj0yPelFyAg42DP3IlJwL9ddYg8NHBbaMe6B5CaXNf4ZcaOrTq+gZgq6uvJ5BJwPv9IT9U0SIHbUrg9sczlKdHWdDdrC5CoQoG3JP954U1JU4bc3iLkN2K/Tn0h8zX4MWddX1HSWM6jUIGXuC2IR1mn2ljem0dzuE40VUKxyrMe2c4x9oD6XKnNjEDOOZnvsY0dovUNKx2jU1/LdAbqWjAf8A6mv3PzYM4w2lHNbgFkA5xEV71Rvezvmlyv4Q7puoaVX2HUJnaW4bIhrrNMQSNRWcDJ94cTiEYuyjCk4PljsD6QLEsUofEySm4nEvayUd7VrdNcSK70Yjy3SbdXp69vi3ouTgZafP1tdd2GzzjmDbqnCZ9eJO1/C0fRW1FSjLXIAfVhPJqqD2vrPGfzDtOBrO5PeJ+GJ6u05ABPJ7SPl/oH0Dxq8A+ImD294RDdR0iWmptQgcYyCfWcernaS7OzA5HPGfke8Qd4B2hCG9RKua/wALR21nUNJXYEfUJk+hzIu6noqUDPqEKn9vvf8AE4ulDa+whcMcesn2QG4Vs53LxxwDwD/5l7GSjsl6nockDUpwATn4xn4losqPaqiWIAAbnmcD4pOEBYY+MB2zlrRubjnJjsZKPoravT7ipvq3DGRvGee0j2vTbyhvr3LwQWE4Tp2teuwMhIXcMr3Ble4brrDkhiSSfjmXsKfRLdTRUoay5FBIAOe+Z727SBtp1NIYc/nE+eDVWNUK3dmXnAbkf3iK18QkbsZGfy/+8dhD6VZr9HWgezVVBW7HeOZ5eoaM6cX+01rU3ZmOP+ZwdVtSootrFiZzgjkfXvC9p06s6tQWpySFLf8AMnY/haR3ya7SvWGGpqKkZ/OIr8T6ftyNZQecfnE+bWXjjO7vkc9h6RrClaCUQiwDIOeJewlHf/jvS176xfoCf/Ehf4m6V2F7bsA42H7T5z4rKFfAwRHUuWLOxyeSOJXJg767+KemopNXiXNnGFUj65MNP4o6cXYbbio7MEzmcA5ygwANvcT2pZPA90OCf9XEmYo+hL/E/TySH8RMHgEDP2zGr/EnTiQQ1uDnB8M8z5rUWZjXuwcd5ZGpsFG1XcbD7vvcAxkwfR//AFB0vj/rF5+BjKus9MuGV1tX/cdp/vPmVLCwBtvz57wjeiKa2U5PbAHE1kPT6kOo6EMB7bRk/wD3BJ/FNAF3+20YzjiwT5U2rGf8ME4x6A/MCSl4C7inBOMDyltEPq69S0BBPtunHzsE8er9OUZbWVfRp8wSwM3hruDd85zHN4gpYkjC9xjvzKmmNn0e/rfT6tP4o1CWAY91GBbvjtD0fWunaqsMupRCTjZYwU/afMFv3e6R24yI2ux92FIye3EWiH1OrW6W/cKtRWxQ4bDDiT7Tpy2PGqJ9Nwny5rDUm4nd59sR9dofBIIHwMWU+oBlYZDAj4GECAOCJ8xN1iIpVyBziNXX3hchziVUTZ9K3ek8Gx6T53V1i7bkFhxGHrGpGRwT5ZMtL6S2fQCcwc8T54/XdfWzDxANp8hFN/E2vCsxfIEmvotn0nJngeO8+Y2/xNrXVQX25I7c/wDmIXr+t1LMisEA5JA5kyj9Ls+puyINzuqj1JxA9ooY+7fWfk4nya7qN7Pl3Y4XPzlZdbaWG1yAMn3hukyRaPsjugUEuAD2JMS+ooW41G+sWgZKbhnHynx2627UNiy5yo5Az2xGObD4VpcnfkZJyeJnIH1t9VpkR3fUVhVGWO4cSnZ1zpdaOzaysBWIwDknjPGO8+TWXGzK45JwTnvLIFP4cl5V/EZiow/HHqMRkWj6dX13pVlAtGsrCF9nvcHPy74+MBf4i6O+sOlXXV+KDjnIH/7dv7z5PbaTtUDaD6GC4ZcPhct55OZbIfXNR13pWnA8TXVHIyNh3f8AEU/8Q9KSpLDrECucY5yO/cd/KfJFLebdvIQmZlUDPunyiwfVP/VHRTdXWNYCbDjdtIA+ZPaPp670u+2xK9ZV/L7szAA/InvPkwdkq5ClWPbEg6hmB4UH4KB/xJkU+ur1bptlgRNfpy5OABYOeMw7Nbo62Kvq6FbzBsAM+Mh9z+8I1Gb82Tx8ZcgfW31+hAydZpx/+QSU1NFgBrvrcHttcGfIWsLvwTn4zy2YyWyfLgxkKPr1ltdYy9iKPUsBPbxjIYY+c+Ti/wAWpKgDsBzhm4zLC67XaRgBqGIBxgsTwPnLkhTPp5cDzgFwTyRPnCdf1IJ3qHx6kxifxA7b96MAANoVvvmW0TZ9D3j1EEuv7h95x9dz21pYrMAwB7+ojQ+GCsznP+rEWhs6nxV/ePvPG1f3CcsMk53MB/uni7ge7bYD5cxcS0zqPFUfqH3gG5c/mH3nKtqNStmw3EmELbe7WEjBMtomzqDap7sD9ZBuAGNwwPjOV9qtABLZHyk+1vxznPkRJcS7On8ZP3L957xk/ev3nKWapqSN5JzzxI9uI24B9/iLiTZ1RvQd3H3ke0Vf1F+85d9YykhhwDiD+JUZwyWfQLLaGzqfHq8rF+8nx6z/AJi/ecmep0jPuWYHyi26jWBlQ+R8BJaGz//Z";var rm="data:image/webp;base64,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";var sm="data:image/webp;base64,UklGRiYDAABXRUJQVlA4WAoAAAAgAAAAfwAAfwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggOAEAANAJAJ0BKoAAgAA+uVylTyclI6ahmqrA4BcJaW05AAPO1cdFcMtKJFqCDhadJoYTRzRt+BzOnnJuVkVBKxeB1xejfpuwqars7jfV4G/ba/frhnk0c0avcAD+y1vlScXEJcincAjI/wdg3FuZsh1OFO7o7Z8NWsuS/Zc85AKxxaQrxfxcGJO6Bpc7BsyCCInbqndDlStUTBSiI7PLWozq/iTrA7By+F2qV0UsKtlRHxihskFQ7CM+DhH5QTQfjszWPOe2ZrlHohYArE1z/qfOaeg46fOx5jDtp8FvpHXOTvyURSFI4iMuMGq0JnwrO+Hl75uR6ZXUZFeTtpN/noi6MZCwmPGpeptlgucvVALh8yM9v6zyLYiu848IDZb+B6YE+2SFvQgH8MY1QRmQep61bnwvcDAze/cgAA==";var om="data:image/webp;base64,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";var am="data:image/webp;base64,UklGRq4EAABXRUJQVlA4WAoAAAAgAAAAfwAAfwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggwAIAAPASAJ0BKoAAgAA+uVikTiclIyImGVqY4BcJaWk0O1r3ywbup17S+6Pyd+knCDDqATdxZeiiLxfQ0k1i2VWILaeh83DIC0iAxlZJuBeKF+tXBDj7AoxSxKmV0FFAxXQzl+MIQmjQ5rvj3WgVxoQU0SAcqOwr3cnPr2JMnW2wa2hJpihXD3Ja5qhL9fvqNssls4bFiQckd9br9xDnUiLpKQAA/k+YMVDrJ0Y1BCjahg+BWzoyAiLXhJpzws1dpfcnsD7JL2DiBVIaKZqGpTCgu6qLkz1nAKs57U0LL7VhUbqckz4ht1jX79fZYPb83D5qV5a6+VWYx9NpOBczp7iHSr+Y1cVdikCk9dwkIUo+4kZjmRWHJQ2gQ3XKpPTzJtSkZALKQYJ8HxaO3BJZQ2HJlvYvRArjwtsJigNaIOEBgBUhqBQbeuRW8b5YxvXddExDhxXF84JDzqHhLrlOlpUDLZzvfDTGxbrdt8bdl41lXhf/kYFa3NEcHV0RccXhGZMuj6U5f0bziSY72IGTm8t676mR8iyrcXRKt9m7iZvvd8YJ3fl6qetGqX+IEQ2rwQAEkdu5rAWEzHOwHzRg7NWtDhPRmYRU3VN33xVBBYY/x15ZYU/dnEQqWyvPcwbeRcPtwYEnFV+0JumrBoldZ7VlFVWZksdz4VMYI6cqiy/3sfW+YF2+5Hpk7/0sklaxavnWYTfhIqF7eIdiwtARnL45AtyaPrquYqL6/d7NOfI0n686gVqYfC75eiPVgqGk/rPmS7/v2b870BKFAlIPnAPDuwRfJ1nl6NkFVcgLHqBHaWhqYOQmyj66QUe2Rq5LBspPvK2gkAdoxMREnXqsAhEOE7WVGuPQlJnTWtbujmbu2754C01pbfHVPQQu1nnjGFd+GxHPVkUUMLqNVUqZeAtS4AFfVhZzHw132ILQvIyDgAAA";var lm="data:image/webp;base64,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";var cm="data:image/webp;base64,UklGRvpDAABXRUJQVlA4WAoAAAAwAAAA3QAA3QAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIxS0AAAH/JyRI8P94a0Sk7kkE2TadP/Zzh4hIy/OG/f86Jf7/PV9TICVg17KKYHe3u6tr55a6duva3d21uq7djd3dooICIiVI9wwwXa98Ph4XZkD3/Rnke+0b0f8JoGNbeyJJWmsPuTz2uO3NCsZiZuYZixmbu5gxQCHp/79nhAIyshYQ0f8JIP//yD51yzT+22oSQso1k32TycrJ/zPfhirCVH82qGH7QXWryJ0x3zaKyh7BxdQ9Vv6/YhQ1hgUoK4+ocjhzaq/V7RSq6iqvFZtqf9Oopr6oRYiydusA35b9VE5k3dt4yL6siUfVdRv8NjYd9ue6X3te39MnoN2Aan2mrqrh7esl+5ZR9p/UhxD39oM79WzjJqtVW0WI/FjQzgpf9sPNPf2q+7ZqGxvxsCApcsnokCVbNsxe97KZV92mqgDfbxeZp5s/47v0ZacqvWoQ92btKzGMT/WBCU1Unh7yEigY4j13YLN6u2L3qSPU+qy9IaeHtF1w8HjWqZmN97QfNLFaJeW3iqOsymRNnfZ1Vd7evwXJiOyXOTvPTRs8vpGqOL+//GRyt+BHt+Ifa1it/lpoxrVD8y4cu/ho5xt15JGHx5+dWVmV+YYhNduv/768u6xLH5VCIff16vZdjdaBvgpSLFP7XDPl9KqTUpNubDaIz1OevmJ5LikvXndzbqpY9CJBfe/lwZ9U3y6Mx8jxB9bO6dS09Uw3ZdtqM4kjQ4pl3Go0bqGShy6cHVaYmp/Bh+cUZHBAo+28WW3NMNtTTk/bcnDo927fKm7V/P4608fweH3doCBfpaxcg1Ge8soB3hVlSgXjIO8WfuGfVuX/PDHk72Ppl61aA29JsoAhlUdEkLi4mab+R5opyLcqE3B6x9xW3dM23qrTsu4YHxmRVVkYNCd0+XfeDTqpCCNXemxPnxz6fl2T5erMELVkesKhiIjUAoiIdl60m16Pa/UN4zsu6K8zLfs2793892kVWlZXuo1/0Xaz1jh/c9MmVVXl2g2tv2rRuIN329/VGJ++0AGXagaKJQQpD4zJSeOC5YwT5ptD1iRqRoujc5vs7rapddcGHZZ0D+g+PWBNsmXulZs/tfqzSWff6pt+azW0UuXj6vx3JgQRbJwWESk4QaQABSl3/mytIITIPL5nHOTMtwOR1f33cPrMFXsrdPt90S9/9W3cdf7fo6pN070IfRAXpbn83ca88ztmrui9Svs83M5KYAUOv1y0GWJ3+jJE5r9vu5wwMvdubt8QxH3UjUF9lz7e163TrZAKjZWywNMPn7a/rU632gpt6t0vpyy0LrmQFvWOLygoBIAvAEAoQkSenh7qpmg3vpsHI6vWfVJ6U9k3AiMn5TZO7lPzvcHy8nmfJacHeyh/+BhuOrv3owQFD3iT8cGsw+/et78X8oCLehD+0Ipf2QC2xVH/Tj33+4BddQOv/rb1cA/FN4Kqa/8Oj8dUXPaKzzwcuuvkj3W613sV3K3olpU38REREhTsSRb4k9tfaLn0Qt5u41D8MgqIgPzOKT/+0GjIs/Ge86/0atOrVyXm20DReNa9q218GyzR29RZWVcPTmj69nHtCrkxoWbOahWACnkFWjNvfXWXz7sfp6MI8GXOeUP+xumNF7T19OnQ4efVPfxl5NtQ1fv3tAe1K88sPDb77f7tH89Wbho/deKyAlFv4iyfOVZMiRbyMlDUCNqj+YIkivjVgc0+tu7Vjceh7ap4/xbgJSffiPK6q190Hjf16oMizeV/Ih996D1tyNN7M+dpqcRbJJqm5Y0ipYhcrvaNjuLXBkRE0Ofk7p23ZlVoO+XvI374Zig36beO9Xb1qjk8dO2vXY7fu3L4w60Q27sIDuM+2SjYWABK2WyrUW9Ke6vl1NLXADbLAePNXL46NydzWrf+KeMUcjd56VejZ8dKR8M7h55c1H1K0seT/Ya8M+vvWVmRkyS026gAYANEMGcdFLSmqNQUnqNI2S9CVuvEbLFztpywj7H7Lx3+2Xvoj6rSr2avTv51Dg2e0Xjo+gO6nEfZeTqJVZuLCiXRBIgsIEVHwRxPuUIjTwFEUeK/rHhDApuWGFqQ9zEkdPuy5D3lSz9CiJtPi8Aliz5EHE0x61hAlPhP15MRJUAUgRclB0DkbNROKSBQDr8yBcjK5fNSivJM9qPbbn2+PaiKn883gM8vw/osXj7udfLbNEFABABOlBCpgAAoWQUHBDTyFEBH8T/MpTZzXoEmpUgdHXP7ZJOc5FY1drf4BvDssXFo5LF7p+6+vCMBIGXBTAERBUQUAcAZZVECRKBfj0ZKoLHZJADr4ZTCosnRcWc7j63pLi/1GLcK9QwFcNuaZpZYARHBbBUQkTpg8YWAH0VE+l/kg5TPF4oo2HR8Dp+TtymvfedR0+qoSjtC3HefjdJaKSK3twidSojIAZaYRZQA/+t8CURO4nlJKoo+v6bP9IbNJgT06Sor9eS1AmYv4jUUqQTOvjr9rxCFrIyci3lm4z8/j9pYp8H9nz3kRM6UcrKKSmXTofvf2dUUXSA1aIukoosvisKzLr2Z8e+R9gwp7RUDLvy+abZ0oQjwywH+97gIM5gi9r8tSN6aOG73mthhslKuXPkO1Vd17L88zCSKX+F/X4wopDbN/ZPXRWO/I7PnnpvxcMa0EQ3cSjG3SZNayZUeQaPyJXQF1GC12DTGQlOGsKNrJd8t6qjeG8Z6MaUYoyqnIETea/QbFtAVAoCQpjEJZmoM+bSpwa5TG+sFBJNSX94oPcLKSYBA/68hWgTRmpETlkwfsbk/Xlpfv/vaWuP+8i3lZD/0j7HmPeQA/48Doni/UF8YtnhvIb+iYN6JpVN6/FjJr15zVWnnqfpLHa+x/t+TkHI5T65sGB0TN2tuQkromIZDW1Tw6ddSUboxNSooHrz+rGUBAf5vUQSQ7Plhz3J170fv3Xpta9++A2sr3Su7l3JyRj52LSeJiFT8P4UIJgFRsEsa1rJ9S/CNju06elXxI9+CyikcoAsEkSIipQXh3MP3owYumzei9fANPbxLO0bBeCVliYAoAvxX0n9ULHCmosKMkIvXXm8cfiQvtI1bzarV3JjSS9YgoO6oC5laQbRz9L/6XxU1h3clFe7fdi7i87bEwCZ9blRc00vOMKWWR+Cvo1dd2f0qSygQAVwAzcw7vkEvmlJeRZtibtasGNTCzef7alVUpZPMzb+GMmD940/7bp2wUBR5hP9DIDn5dEyTIQmhFk1u3KvdezpMHjlk6ob7zdxKH4YhxG9b3codGg3YfnnkquNWRJtAbV8D/lcQERAh54keNHxsjEZ9N+Ft2p/Nm/q1GBcoJ6UuU64GI//5sffsrm3K+XsGP/6sAYmj+FXZ/x1eRATrR0DE/DC9VPhqytCHl8P+8WrrzZQ68gG/XK9JvGt/17d+r99GD79lR6DoEiHnGZUQwfyBpcbCrFuPDdIuN1L6KtbdeNaKyAP777t4ZOfa0xcb728YzYaw2aQFmIpQQlFARLTlFkrAg2n1lg3Pjo+pryh1mO9fruy3ePjQNotecHvPvv7/4XM/nqbm11b1bIukFBGRdwCBIuVssY3XtDwRdmqsqtSpEmJc2WzJpqBWa6JPPvL7fj6+/tLtnYPTjABfF6cWcHBKrUeOtjuwL/+FP1PaVFr4sWja/jMbV0zvdPbp9X/Dwca7bzz/f3Cx9mBBRACRIiKbbDL8tqhzlKFiaVNzQKcX99eeiEwZN3HW6OP/PHbjo/funPzxrVm3fihSXk0h2wqIUsLE8KjDg6MXVJKVCm5VK8oI49HNkygr1Fh4/MGKXzd0jdZ9yI4bf/9ep4Mq+Om/awZWHjhW0hgplShA4bkJx3dufrFkaxBTKsibjKpJlCufqnza74vqtejRo/MXEym7S+80UdrswNK6WQqEtAu55lgbgBCRbXzy4N3akMsH1pYjLl7GyMt5+dXr16MKUfwwpV/57zL5yJxHJ0WKSBN516EjM65AiePD7ufa7YIgctnPdBr93Tqr2v9UTebqPHs37Nm554G9Y79TeXjWmtq5yxNW0D7XAFIebVQpOhLrDdRBfGNUm1lBom+0+XnG9xKb6xe8ZbUf4+o8jvat0LjWpF8qKpssrun7Ku3s87ywzIx8So1FYEcy4PW6ISBSahQg//XHj0Ke9XMqiFYuKlC+4mwXuasjrVdXUY5e2dKt2vK9swIvPAub+z5VrU/JygVRQBSApPVCBEBEBJv95EtNjkbMDIXCc2lrPZUdVjRwfXWPN/ap0qjetAOhWw7s1cQNGJbI0/DIxHgug0cMPWTrBRSdSuEpvGAOi+eT9AXqnOwVgc1mejMMw7g0BVNz0LhlOx4lpCz44+W09Kei5WauYAXKa7IQEb1wRQJkpttQUlsLn8XHHkr7rdna9C5yuU8DN6VC5rIUP3rU/G35nFVrT81dVZD+y98fJNYKyEl50cA7XKXUSCHfCmpR4O7dKdi1ol6VpfvCfeotGNR+TPcAmasiXpXdwvLCXj28rxE+/rE4U88aJRApS7Gk0tXAvRRZRPH9GwvEf8jIC/m5Srv0vUMOPTta3sdfzrgsn6D+k9Zcz34dfYLN/XThMuWenNcAlrQ9cLsawGazsWgXX+YbBTtr1RyPeT1sZDd7SnC3du4kqFZx3kpSzpdxIaoJ6rT9be4KEZfiQ+9eOJeotVmNPCBQRKSIrkqndiWICIiS8JmlgEiNnD0lpdeu/VZNS3e5nNSeoWL8G7kROZnXsOZYf+JChyUOmblv2A8ns9PXX/n3/ISnx4oAEBF4O6DzS6Osdq2cSpIE6Aggccl2nreGL2iqIESuYBT9V5X366B826pdWy9X4ha8aMqaag27LjiblGO+97uGtfMOCICICPlU+vwvL6A1A0lCBESaJKKUJeSnoZSbd7b2j/PX/eopJ4zCXVaxjap5cx8l40rkARPHNhs9bcO9eTeeJF1PzgdewhICNg5VJ1CXWHsARAERJECgVNCmiddEbWxsk2Znh/f0ClIQ4vHyD6WcIS5V3iXu2fneF1K2TjZoUw+O1JlMVi2liAgOUgSEO13yNQM0J1BEwGJZtuh9Viycndl474OPd7f2alSeEFn1yjLiatu8Hzmvz2+z9v9z7cz72D2mdFOCFRAREBEEkFBUcCSW7DaNgmTJRpSweEmggo5nH/28IPX1s/O9PZUKGSHlPZWMq2m5M3TGT1e2HT6a9O+KpJQ8q47N59A56CS2j71NF2J2n+BSQXECCIhIBRZy7CI4oUjZgjQda3h0SV2UeC1sWvdfqwyp79mgfFOZq/E/pD4wf9fT0eFxYxteF/S6G3GftRKAhIgIQvy+SQeNciy4pmmC3AuTARBFSjVgl/IlcEBEKMo2ICTfLcjfdjoiM+FIl8stmngwKsbV+Ha426dy4/sT/3h+6cTr16nsuq0RjwSOcg5I80466YRfFKp2GmjUCoGKdqqnKHGcAMVw1Ig0gtelpT65/cGSvaJrm0D3wOoqxrV4dVhau3Hbxffabn+YMHBKt/T8i6lWkYoSiogoYO2qohh0DUkLs3PZlBpY4ECixQkgAVKwWvY+1Fg+vE6YN8lN9ceFQJlr6dZ5yITHt24fnZmSfLrVmOE5S0KtH97pbQAUEXguAjJMhTQijFgm2CVARASKNrYYRNCKYKEU0iJNz499fP24bQBh6tV1k7kUj+a1Y7KKWF2GTb8p/8dx3I0+sUfenDtho5zAU6o2JEae+5AKWo7ajE4QKS2JiHyUjoJaMOXka8/drcEo3RhmiQfDuJCgPzZcO3T69tFC+9HV6Q3m5UYPG/jHvGGLDvCGN8fyQSfSfh6RmRockGl1zgH1gF9OERE4q8jHmrZ6BTbyVNUsV9tL4Tp8GgR3+fv1e52Y3nMPOyI448HhsfN2fbf6NIu217OsRiM/s6mhWTMLBRG4PADhSwAdwSqglLQgpPeIDt+PHv1z9/HHWshchbLh9AHusqDLmTd27PrAZWw82SK0b+jBJosfGKiY+PxCYqC+cy7U5dNZxHhbCaKoEax66QvAKtgAQRSoJH0YtuLy9zIibxce4DUlmLhMWVOVT/9We7evnTIn/0qzP2dsPrxu/IUTDyMWqpOSrQWWzUw+CZhwVz1J93Y0arXAIrCZGVAysAlYJCAKuTpjdmqyIevgdLc+uw8Oa1pO4ToIQ2SBA1Y19Q66GPZD8457TWxunsnw9F10kVWXaUMBbui4IzOjxLIBsITAoaOIiAggSBKP4sN7IQnzrwQMPtLShRBC6q1Z3VPV6o3lfO6ycKudfc6Znn6KSaSCOcNMP7UmMaNRlqvgOKBVfFXqIErqQqr99Cb/ZNywvl2XNLp23suleNXxbj4hw5D/0GZNeTO9UPtI/fHTnLPUEH3mtXoSo9tqQCpYTKWyaxpQ1Gm/mlNeEvUxL0Mez/zn7PT2Ff/pX2tXfw/XwTQeUUXW8+qpdf0SUo3GD88jH6a/Fzmr3cJHPTMVBqWC+VAyOLMfTGMCM1P6XwBQyI7LfnVEs3jgLzcPLZl/Yf3COjUYl0G8qzdv9V2darMfXny2U5+/fr7WKrCCHQAENQBoy0dkRibTaRuDTIojNJcgfD0JEJDP1hyI/XThzMdbndaM7TF270JPhrhSlRtD5FVf6JL+sRhfXDWKEliLEMEQ78yzen0NWJKky42fDdBl1/PGmR3giwAQQQREjuUQpdRUzQfzlSTdgwq+w5+drj3Eg7haVbdpG/JDX19lMx9bPz83m/WAkJdHeyi7VBq2bReEn28kgP0bDsg039cFLVBEKlFE5LIML7Nf/D1+kXvV+Zu6qxQKl6P0G/Y5rOh+dKwtPu1eWA7LUqT2fAQXqveTTcgyRKDLjqTdIPq+MBERKYo2ScPZshNubZ29qepkRdMd65oo5cT1MhWj7yUUcFqBV+cWGQsyAKVEAeFIQM5MlFRLhiOq1s6DUOubqeBLcWoGPspo1bCakN+bqdrU6ajwGdq94ahGMtcjq9rnwsv7YVbBKFG0SACCIAAKITGnTEANpOMqHgX5if0gCZB8FvgqVAKQkjP12Ym28IMngqq2bV2e+K6ZGLJP6XqUDQ/su6uJzOI4CgCUUhOLyB4JjucpuuRyIQOEcuoh1wSQEMHmhCIi0OJ0hXYz5R8+vRNrK1jcuc2G/AnuDFGWX7FE7nJkqvILr9itkk1XIEkSCDECAoL6Owcxs9Bh9iY2gUFVpy7cK2csBQTA4gWKiEApUAdJohJoVmduv2xXp2+vuTXrejs5IcTTm7haJqhb8w1n8tWCrpACZe32+/lURARWaI6aQ5E6U4zq4cfnjbI1VpJA1EsACFwxrJoiCmm8GA+IAGDKFuL63Uy9r41p9yCkU5NqjRTEJSumv6w1vd6uXEi2AiItEiwWFHi0rAKwr+85KWUzUb7IjRhW2Df8uiCBXUIUubwcXpNgy1nVZl984pmmaxoTly3rFvd7ypO7s035EiIiBUQUtYi0mi8TT5vIVGM4CwxJAGcAJSmWg4w0nk+1XqlbrVHw08yaDHHdPqeyTr4w6J+kU60gSdpcRET+NorNKsa7BublDUYEkbKsTeKlktA8BJspI/VVcviOG3f/3h8Y4MIUv7zd0WNLlCSxekB4nGAEann1VrR2YqGuQoTONIpHABQpFcxCNoDEicACIOUlQARE6Qp3ftnG6T+N7ObmN++hu+uS1zvVo0eqxvzBLgGX/OHDQ3NmRmaRgbYH//iqPIrx22E7ei3kveJFNaViPAeIiHY7OkLhB0ShIOb3AO/AViPc3dc+lLsqWa0xtVqmhD6NLzS/ESGXL9Co3+tvqlnj8kdv3nCkudRDTDTPLlEWUkQEDoQEKnG3RYqIlNoLBUTKSqxVHf0pdv3FnZ1nt5bLPAKIS/YJdK/xVwuPWnFZd3Ol9BQKEjXrDUZLAfuAvr+bXLjNYIn5lSLDAQSU8kWjRR9LBZFDQKRJLOUkaqGFQtZxS89ZQ7Iihrbt+HM5QmQuSTn29A9tHg+vfeZFPKfRX5tzycQZObv+0zUNzcvizgWkWeIK/N0DlXT4GwdUskt6Oy+haEKKiCCIKFHgOGtixgf+n7S9uTm9GgdWX+tNXPP3O84Prr22Z793+7JM+R+mTr6cnhOvUUvG6EKtEC0GBbnPsVK15z3v0I19inYzADXbQUIJRUSgFB1pptmW/PHj2R1XLmyu5Faj7qp29VyT3/i2Y3+uO+Bc/LF9W385rNHcTDpyPEsrmXbeLuIzrbWSvDuyRQ2mBrIQJE4SKKWgB5RQT7V6zgEEY7b5PWu43vfQtmkNGniUC74drHB3RVVHDV76ceoc04d/E5dNU+fOm/EiLTOHTXt+dXOmiGxjAjtZhiJowEFOnxd5CqyA1E7BkB0jiq+zARFpXirPvvxgejJz/LGUxDPd25yZpGzkJnc9zIDbdzvui3oTk392xuGQ+7daNTl+yiqEb55+1Jr9TC9V98RogWu+CrwkBg0wlgMARCpR4HUSoig6oCRRan0vRv42elFS8oaj9/XnFB7+DRjXE/Tg1rwe916e2Pn7r3UCVkfOX3/nzb2Yk4cS8q26iaekszgtmFTQpLFZIIEQj7ZcAIpAKQoWREQ1ICIC8EaLTbJZez08m7h+bjZy54I8fq7kekjfOnur+Izd+3FApbnlKo5cf3+Z4dmiK9uy2JBntuTQFNGXDQBV3TlSweaSUCNwAARAROQogoSOAiICgBR+MvE5K+W9f6mbcUVL7flPn3QsT1wxE+geeGlU7yUHGv35yHp6d+IN3TN1+iHdkrP50ie9QGJQAhSidJaYVT0JJPoRKIJVQkQELLGFShJrNqUXpot56sd7nidaYkYEj+q9yyWRWm0D/ORuPSb/0X3i51lzrTv2sW+epceHFkl2nqfg6vnxuQxwbPNkFtW9VgyLkbSwZIgIlqdruHCrKKSeZYWUEy8K5ndp1tMJw7gY54xMJa8avveEJi6ZY3MMXIIJTAIFTBT9BHbFKhWIjM26GCMZwRlIIiAi0KJDy3MvXb0TciVPLHwcn1k4pdfMJgwhRFahsszVMAqGMMpWwb7fdd279mZm5MMtES8SjrJ2HU4+G+E5T1ssiCBJfBSHwkX7jSRadDfJYAbkP40cNc2L+Mlb7t1fydV4T6xaZ3Bdt0lduymaxhoeXV7VadS1/NAP2Tn8GGVTS1+XARfkRQEgSs7QKFrMOg6pJl99NZtaH1nU0XYpc0TK7h5y0vREXCcPD1dTNeLoHyu2+vRfYOn6kzbl0qOYvW8/PDHwaYc+CiWQAFFEBOTsIAn4P0ydICJYnQEPCJIFqHCpz28Ln5t1RTlP30k5z+Ny1g9STLh5eW454mpVi454+NWoGNwo8f7smAtRVjEr9tiCWBBT7FACRGQRkWpFC6BzVvqf+FKKPCBmvbQWxGYcfjd6yPmbRecvnH4XXhh99eGItmFLfy7fea5/he/dXYtnUGOGkXtvHrcp8engeulpdwrij79kKbAUMUtyxqWChIh2AEBEBEQE/E9BKg4QgS0G0UIBxczsOM5wZ9SQg28PFJruPCl8Z9Gf1UfWzFpXVT6m2Y5GffxcS42QKoT4HM6o3clmvvNT2sGNqSJXeJoiD1KKAM5s8ZIekAroHAT8uoDICeCADhQRAbDkIPEAfM7CmxEvF0fmhT6wisZTaTnbErS6Z/03dq7s9tvYX6uW9y/nUjzqliPKgSkHvSronvQ8tmD6vlsSr7NKiAgSICJKiCACTxERARy+OidiGic6AQlQRIpW6QsQAKnIFya+3LDNnPSkyMyqMyy20Fm28F3r27X8XlWjYxWlX4c+dRgX4qgK6rFt/M7na8+27/vbhSufT+VTAESKIAE6iuhcpFhy8UsAkIrgRPp8l2oKJZTgSxCl8EhqTHtxMDTj+YmdswufGEVDgo59P/303Y1Nvw/sW9/LvbKfkrhYpsrwBg2XdR6RsmdeTEL41bTCRE2WE8EGDlIx9i+BL0G0AHUmZhogRpPJAYL0RRqDUJgRlcmH/Bt675+4yAdXUuIF44huUZ9v7mlWqVVVN69e5V2KzNNT5ubjQWSz6s5/cOBSnE77wfRu0eEYDoEVjIITpxIihS/4QoqIlJop8AjUrgeIyLv/XEDhi3ijNTYz4XFSwb8pOQW8xnTrYRzPFXa5xkU+GN6sR79fWtZuWE/uSuR9+yj957dsXN2veu8h15PuRmbrbNrlD9T3CoCnOVYzRRGcACJF5+AAIpRMFBAQKDVxPCekZ4loKogskNCRiiUAkf88LdT65pr67LvPusyP+S/X5plFU2iK+PzCoXsT6ixo3aKTB3GpcqX31Kibz67v37Go0/jUmAubdGxuXtSlvZvUAOc+26gkSgASIgJCMQIgokSdAO8EdDzQIkES4y3xgpiRb+Ezn73kEQQeOJYvASLaMj4YDYmvirI/Gc4lqY1ZOSZDOAhpIW/WLng2o2nnls3lroXI23U+PnTXwmep6rhpr1vWX50ftzwq07Dwp2uceDFPAgAjgN3J1wVwgiJK4q4srRlBLKR6iYatu2ATKR+XJgn5EkBJ2IeWz5bbr7i0PF5njrXlGoTYTBAiLz+KfXTnRdzzIE/iasp5r5mz6kmnmh+Sl76fVr7dyaID4VuSrAkhKelcPEsFCoiAJQYARJScIYqsAyIHQHkJJGMCBxLlrRJok3ILqe2TmbVyJQDbk9sCd/HCS3VekpazF9gAKE/5zDePPp2O79j9bqMGLoWRy1SBv/avcblo1Vbro+U/RR1pPuxZ1B8vLJH/PDuRw9qpkJjDitSOSKEYaqHoSIsxqh0AEaktPFHI0InxnDUVEW3ZBxI48+vUtIMvxBKY9TYdZ91yr3Pu+/w87v7AcCHPtNpoLYyccT1lv7/XqDNBRO7uOtx+9SGEUSraJ2SfP7PufLeg5Xvfxs9s3vvynSV709jbaZTeXRyWastGSDYCOCneQeKBgkARwShIXD4nvCuwJIogISKKCbaNuwrB8vn5uEfRiAgOogjswStpWUkH4rLfFNzUHLqfERO7/u1W9tiU+bNb1Kt1ZmJFxtfXdZAWXQkhxG2Af8G6vnvXb2q/6vnZJzGXriRP8and8uk9Y77IRd/Uo4RojZbwK0uAiGh9e43Pi+AQuQwRHWlhWNaoJQUUdc8tHIdINYBOpcyo989emRJXZhecyLFH309eeP2fzPMFx3t+P7hm7/oy4lplSkIUTQf6KhYEBjwcNejQ9sTmqkoBmwwH5pxZ3aX8pTSB16SJ6AgWO3wdjndA0EHcybORkoVHRLDczMo3XJ0Socs2AoCEiILFgacCy6W2X6mVHtkMcbrMkA/W6H3LX0XYE57mjenQ76c/ZvzK+Hm4EEIIU2XSpNY+rWSzM/esru/z+8mZ9RpNCq3b6/7TdUH9Jj/VZPMZHKLw6n2MiF8soi3KRkXRQS2I0SFaCRGBRXZXgfFs9GfzhUg7a0LnIiKCaOWsyKfZATk2+0bBjd5vhfSRUZs0l00h6cY9q1dM2VSvQjPGtRCZyk3OyMmPI9596Cj3PV5w/nrDsIRZu57MnTyjX8gps+1uqogQwbISAP0CBHN6VkpSESDC9V0JvEgRjHnWIilfT5O3fBYhaqdeKCrGOQAiUEMY6swFvP7cys+GvQPD5wdMXrpg0MtLQW6BswM8e6pch0xGCCFeoysTQlSDgoYFyiv07385yOfajrrjWydH1J67OHyH2Z4YyUpi7Kto+2s7dSYiWgFREMXY6/d1gIjpVhEQs/5e9cNVgZeAsy94Ebfs3zibBIgCIhSDCDYES1pserqdL8wrMj2q6V41UDXQ118ZPKO10n3Z+YoqxnWoxtZWkfLzRoYoCSH+22u5N+5Ss65PBWWH9jdnz/yQv37aro5Tn9mOFqZT1KoF0fpe7wwRJaAg0ew3eSxFRKSIko1NOdq4w32w/5ukHj19xPFpY+4YqEAREcEE4CBJXD6CXjKkx+TEJ917FH4gwH//yFnTKoxSenxXXcl4N5/Yi7hOee2jv7k1fOYb5E4IUQYFyz2qL+4vZ5hyAT37PR9we17iqYHTDqYKkonjNGER0t1cGyICOCCwgGh9ZREzREREgfIxdx7FLG+fVphwOSqm6a7MI/uTsnmkeTZRRNCA6IBCnoggISto/94fpX9xZ8GCf/bsP1dH1qOFgmEYomxUrbwL8ekcOCjYK7iKnCFENvRpGxmp3rSqjDDKOsu2rPCuU/vw5zvLBh6OFWzRMYXrw9SxBqMIKEngBBDtgl3intodzJr1Kbufp+6+a7yz/Me/rt1Mo1qL1mRBsGRTQJYFdAoAgKIh1WJOfHc9zxLz79voUcEXFPLHZyr/Uo1R+jfqI3Mhv7TyaFONkVUoRwiRNZ9TgZG1byIjhPj8HLV32IypHdqdjhwUvOnfNCnW/G5GQaLeJkkim2eVHBwlEAReJyCiJEQuP5YYnmS0FP3lr6wfedAooCDk5FEUYyVEqi0GEakkZtm0euHjtsuhhXnnOgUrGjCyUcuPNfCv/OO45pWVLqSKO8MQQghDiGrQsmoMkXm4KWtXYNyHzwoYt/3aT61Gvlg3Y+XGCB7xRoTpxNHbiQm6e4etiIBI0REEjYSIaL54/Y0+8WORkDZ3bF2faQdDLlosejEvBlDUGQCRClAMCAbBrN6xSP14W5ehlzf16kQcGfeGg2qPWDPLm2FcSIlbhR3yJoRhmFqXvitf94/NVZ+tXnDu+ons04svFcTnWvkI84dDZ9q+NuZH5tlRFFkKyFGggNQJ7utnhHM77brZ/h0f1dy6eOD2onSd9r2G6ljbPYpAk9liEKhu7YJ7E67vmPrX4HZ1WrVwQghReLYP9iCuuk5Nd4aUC/TzHn2xSvfvNs2pv2vOnk+f36qvRD3Zfz/kwH1qHt9rat9rURkCAORw74wUcu2imrfbqZOCTWqhwM5e/WN64kv3hmHNn+qFHSn3Y0VtlmAFtCOlxSEtGFln6fDXe36s3ej7LYc7FEcIQ1x80+2VArpM9fQ6+qri+C07v79y90Zo3p7cxZ9MxxcJYsy4nqO35T6gCJKQDYLAA2f79G7NTl5ykNhNRcjfbNL0b3UIUfTe+rgwKVt7Kx6oSAEAEbB4AN3duWvnG65X9e628+d2qpK4fHclIcS9ZafTw3tFTa+knJ79OceY9abTEjAPL0y0pw++ZzC+Mdl02RYjq+cRafzJRU2uGsKdhPbJF98HEtn3sVOJfN6i1svPPonK54AClSQO0cYXA9Qknm+fUpQ70V1eucvE5rJSxLmsYsuqPU7u9ii3IuV5TFri04g4e0TitvDTtsTQjHH9Dm7JoIXUYqIIsSZN0muzxDmYbthobluGuHff7U3k1X/yqRJtC72dLYj6QoqImOJEArAD2sb9zmd08PVqqyo/LlguK22Iz/nBP0/vWHHamYdvcl/sfrxm6ns2Ki096g5vHt04cH+cATgja0sQTWlv3+edf6FNoOgIhb1UMplH0HfVCCGMvGIYl5iT/T4SrCJIFEV0KlJEmtH+jT4qwLPf0Ja+Xf37VC11KuVubVJbNn39jzfDzi2vV2fdtbSEQsuSl1FJkmHX6td6mxSTI+TfieYKDLqH0w9N6W52kvOHW8Vf6m6czxBCSPCiZoMPXi9690Rvv6XNP/bEBM4knUA1u7wGbzl5u2OPqsR9w+uQB/LSRjVmDOM553CXzVl//zl3dsXVx989S9TP7FajTiQnfLo5OjQvfufdE/r0tJQDpxPPPRvfLs/hdbNA72pXVz3rRByZCqPKVZiyMF1rM2/clRWpBbRlmwFBAP1V9lj7FaEjE+rJGcL49KvSmpS2jMKv24jO9bw6LzrTs3WTX38e9qjx0Lc/9PWQz7+RI1gONxiyYUevuIy5l58P3br4TsabcAsiWsc0UTDlalTzUTghjJzx97n+wEDz/30paazIvjzytIgiYmGPO2vvxa0eYno6vVb/0bVkMlmpQ4hs6Of552rW9yyn+j1swqe6s7o2quXrJiPfDW+TAVz+0cvzh8SdPFz/+KR+zQ6+nrGmCBFpgFzxXaCHO0OITE6cMv7r52Uac0ysjoeMmcdfzXtnLdBoX19J27JzdmCTO8t+cfes0vMnd1IaqwL3DPCUEcJUnza0g3vtpQMbelR2J+7u1fdodRL36ac//8xr03N3QIczT2e9SdIiInbvuHB6hQrdFMRrkYoQ4h/k1rjj1gUHWEn39j0UvTlu0KUfKLrw4si6d7mP1rV2d+s+zIMhMqVKVioRxttLRgghPgPrusmqeFYe6lZ/xoBhHS/Gv5iQbhbzQxusnXk/7HluwZvdE5MtDiH+Var6qiq7u00OYAjTYnZ5t7upYwZHvly23Shok7fNS7SaN2Xt25fzcU67fsFuDKNSMeQbUFk9yMO/MlFUlFU90KVOq9OTanm3vpUhCTHXpjyekZOWff/5yfd2h80ehBDCMIqKckIq1Kvg3X69/nDbxj+t0Ij6t0WfpiZ9CBn6ct6Kd3dWju1amekkI9+GqsBJ61dVJYQQdx83mapSiz/LN/i35WUWLDcy5o/d9PZYQMMnTg54ORQrZzqs+jNmyaleDQ7mcuGDGg7Z9+OaqY07zVl6On28r6eCEA/m20Bed2HHgdVkDk5VYwa3qLfLp/W6cJ7aIieOuzG0ceBKq8PzCiUiqu8bjXpRp+vld+aCXYF1L4yutfHR05oqz9ZDjgcw5BtS3rZBgAdDSihXKhhF+cqLhwbu14pgTDowbXrT9R8d3pQvmVev+vuW9r9qsIb94aWavHel++2/jndxk6l8uiyv/S1B5A1+IYQQRSUV4+DUrXXVNuXKDbidZQdqzTvW74hDtF/JSM0lqccLOfOt+nJ5o7a+fu2ur0ybH+zjpvpxx5JvCiKTOwScaiMrAUMIo2CIR8N/Eg0iUpvBIa1CyeRVZ1vB+np6Ew+iaDFSRir4/pbTyGtI3y5eHlW+LZwzHm5MCUqoqDg4QscCOmorlUTm3eEjLxQtrMQQQgijIoSQ2h+6/F594fvl3uSb2qP5ziLWwVbTGSN39wm6ZKe2sOZupMRMYO9ynk0aV1N8WxEir7XBQQxkCGEU7j7tNr42oFQwsTxDyobKXx1oW4XCPWBkSAYgUuF+UzkpKyr6Oxnaf9MbCzpyD4YrSNlRMcABBUGigGB+MDNAKSdlid5OEBG0j2dV9lAypEwp7+AEtC+nV/NWMaSsKWvl5GGgrxtDyqCyhuDwxIeUTWVNnLz1LavUpw7R/mUUJshJUuUyiixIckivVlZpQB2yqpdVmqFjTs0yiryNk/xaZRRFbyfqMktfJ4UBZZUBTvS1yyjKP5wY65RVhjqx1SujqCY5YYPKNnxjpmziNtuJ0KSM4r7MWWNSNvXY5URszJRNPE86EZqUUbxCnPANyyje95wILcooPk+ciI3KKL7vndUnZVO/j06EemUU/wRnjcooFVKd8PXLKBVznXCNmbJJZb2zBqRsWpV3IjQqmzDB4IRtUDaRNUGn9qCyibyNM1vdsonyF2dsfVmZxPNfZ/S4b5nEP9IZGn91L4vUyC4GkpvIyh7uva3OgNr3+ZU5VJ1ywRmnO5k40q2MIa8fz6Jzdvf+SeHBTNnC4/iKeN6ZePpSjbHrZGULmYe8apzVZrfb2ZxgN0amIGVOVfMfBg8fPWHaRB/y/4wBAFZQOCA+FAAA8FUAnQEq3gDeAD65UJ9LpySioaz7KdjgFwljbuFx4OsWvw2PHbQ9Ne3n8wHnCelT/J76r6AHSdf2jzsMwz/CDwu/xv49+Z/6Jrhoo/2jtwdkP7N4gWI3XXDTZLP0dQhZQx4X/w8mH7r6hPS0/db2Ov14PPWe22q6USPG5JZc/XMLhlvCermV+NNEVhTFMskEUi0QAtqlmJBnPBY8z6xfbMJ3ak4+rDlRiCI3wxQIiH92I2euSxFIytPGRnO/sOegDji9fhPTzB+J1n/mwUeWo7IO/UAPA0+nUtxvdI8U216oYSGdnFhOZ0NjRCp1UfBbEjzK4V4mC/hPMWmsAnjMqAwEl189tpsWc3mLz2DsNJ/Plp5BKi2xTHlaG6dVBWtX34K4aCtl6CUdUgb+FcythjS+LMPifHeFrSLQiGzNqvKmNIP+2uj9OIRJTgUSslCDPOlgMB4UNHUNLnWA0iiiDmJBBYadZtqYDd8nRgJMcS9rxufXlk19gEYceoeNz7D4qv7jdvHEtn1Ve9PWGPv5P3U084A/BPBkVfHXZmsLm+DwIY/ed89oYyEUISFjwtORMoi02797kGDi7BvRueI2VUNqJTziqbPwffobYK1s9+W4ozvFyRULOE9LRPqTgTGFIvsRP5NK8U4JcN2Iaf5n/lx6MHep8ADsV4iriIV63/aaB04OiOY1Q/LVUFrgQESOn46zmF2dz7lKyPcBl+D+zwND9hUocqiGEkFzCnJiJS7SNuae40Y1tTlIjD8qolPZCOl3KkO94hYvi2dYeO8oJZjmnoqxMH6fzIe4tLcuXH2les3IOvUh1dgpRD9NhsQPIH332778PV3XBC6ZRMbNGhp/zApbVdJyhroFDob/qGCnelsYXz3J7hz9ejtwCE603bZttqulEjtU87arezBoJElbenulEgQAAP7/FWwAkLzWCLp6QlvwQigZIBYQ37ytoXiAQVjzqN4kBOCKx/xe4D2lpzaOFDASfJ03nmn/5maca1w1m2S1mtvXHA737Syuv1/0yRXCUiEgPxG9oD11Obeiik+h2SyJNgFsd+bDOw7egO42+3MRHydZ2okSC8Z4idQ07pOW7pRCwdsAYSbx6eYUK/q4M8H3O/cAZxtIDODgpqtoegRrt/tifwZmhBWzbzNi7zLjf/Dcbw9UerdUwkx6zn9PRGfdkeqwp0FXOVnc1ysqcedotSXB0cq2FymCZyUmTLmbEp2NJh1tSLCgUY5CmNqxfyYtbYJzD/i7IK6Lh14qmxFfe4x4Fuhpiyz5NwAuiSJIbg7BRTbJVVaPS5IBQ4xdJipZhao5cyYdE/Ov6VcDOm53PO071/3LfKZsiOj32apl/O5Ig1zdtikQjHQDNacMUl/wkRz2Ydr0tZjIa5uipJYQ3l4ak6bu6TwzeXMPwqCuXMZ4xaGTa0p5nNjOFdjVH56PX1Q4ms76dX9yNEK1WjTabW0NiqGqdELCTE73tqPdd1L2fO32WDwCz8n2VxP/aV/4ft3I63jJ0EKNXiyRUCpMGVC1VQbip9BFypviT7TGYeBbYFdWaHrQe93jDd3fXQydG2QGQ8TGVEa3TFcgNvfnjFcNQXuJo0OLMoZpoAeKquy8IBn0ncl+BBL2aQSzUvzkYbYuFGPV7M64wqth513NvCa4h9JlmJ7vUEeRoDXFmBkwcMUDcW2EoaaqWOKdx2TNBhL7RiNpm4sR4TQs7ULtDibDVXtDvUch3bhXlGoAsrhsZAKU2ZYYTtRDcHHsMP1g+zJmA+X4xoLS1t04392+FLhxt2ZW//FYT7TX4kWZLm75ZvLqilnFhIoZ7KG7fuHDK5yNv5LZMjkWxX+35zHFYyJaUozkZtFHa/3DIHRVa9jlVkv1qFiyJ4/Eq2KKB22MN+RDcSVdvWcvCAoVxnajPUn4I4iWShvyMWi+zNhuWPtr6stFlRZbtCOGhGDdIBHWl4pJU7bl/yRXKxNCmtsjQitaIgFluYCtPJSw3KtwDh09H6cpCfwCh/S1QdqALNbtkrWU14470fH1eQO/NgHcT+KXw6qcmjLSGlZUKOM3C+Iv17OGA5AUqJpz8ShdnvR9lJtfpWfj4yt5mNKkQ9nhdA35BcuOhbBpoVxcBNHInryF8lEcNbWo90JSpQ1JzrC1K5/M7XiVExRaRLjDN4rJL4WT9GkWu5PbQpfyMolYrKl4R03x4wQvKkJXTnRp4Hvvv+9t9SXjE9E+VgFUfToAJ9uq4c1WywGk3PYhaHFN9IlGowcb1itF4xBuXU3njk+e1lLnlqzG4zupRVrWiBUxHFpEte/FRG9n1uldBYHsLCMpp8WuMqLF/ZMKbZimXjBoWJevZPRxA+RKlKW4E/YHl8yys33PCElI6fyeuCddVvrgoxe3VsnLdhe8RDXNMfS32QjLHD07DpHWiYPLoU5fmDaG1KIzz3OSlPHP0qbZDF2DIDD4P3aqbu6wmRdyFGOgcTr2fj2c1zjnZ1nSvK/RmsrkdF8qDAzIbs/ROLC0JJ/LA1XjD2SHgVD+XsIj7ELnNWVQANO2pvY/+Vrsym2wR6bDSnWfc3PcfUbnDtLCRpfg6UsZr+WlmNp0PcLD0EO9Sib7JdfHnEpw12AadruUxeWjlM0ZPGQF4awlMXpH8tW0zCfD5YXqUp/RWH7iPidebBnpdqDQBvTgiS9uViXv6IKb6r5VtCADHh02zDXUUQoGyZHr2vc3tQXPnFd5tR66ZTuNic64POf+/6YYT9NQyoStKUwL4FwKeKzA5qOftsKLOzdEu/AV7mizXTnTzo6z2f5oOSgBVaFYWPGSWZ8KDeFe77bb2+yxzrn9c+R100G8qNaNcrnCBEMut8mC9897aOQnl2UNNSaRy1tYU8Vm1fKtUKbUgN7tRmtHlgBrLmjnGgOL6VAvsU7A4T29Xf022gPtP/LN3K7l/pfCBAQ2MCLuvBGNBJbnxJdDqNRak2MLwefBVDtX2YdtW5JeuRsudf9ocWnMHVRurIiV2uZQ6HynN1Ih+wyToMln4I1gISwC3bupHbh/HIrc99OIQQ0V3q6McnsnwTffaDG/iosY+JlnSghVf997bJ+/EXnTT7QkvE9cBOxikmltiCjmLzbN6UNS2sA1hQSkdnQNxJXETurLikSd7lOasTx1z2SceJkLktzGtyZ7aUkoyqBNtuN2Kl+KoHwN78FJ5YgXa4AbjbRUV5mk23I/0HRXvs8bNENh13PIA14BNUiCfT7ykfAksjjXUCP3ZIGR5OoVCnnlmRXjqw2j3hGcg59dkibx5+v0xgoyflaeMy3XSL7ifoF2rtmUbgK6wBzXh0wP+ujxu42CVCgERDoak2/9Ld760wwMqh6A2au2HYBoEZomFkHlyK5MbAmVFOVc+AjYbwu2lh7SZzPt0Y2p6Jrreu6V6i3yET0eMTqicfr/CuV0Mt0MFvw0Dwq2sN3P52uEvhxuV05AY9CvjUSLvXiEvg2gmZVu7zADezrZGVZ4mI+BpEGynPjy1wos+9P1dbe+ibjz9NMVdmjP0JD2EK0JwSYFKJHADBRVjfZh33U4LfzvFyMK/zFnD4LZT3pxCQwTCjt2FAEZdchI2mnnsVzTlUlQg4iGMUxnGDAZduzO/ID4qgdLIBswYMJi1Cb8RWJk0rgCFOp5zpPMf/coHN3/JanHGsG5jx1XgzYS7Nm99h7BMvYsm59JwwtLtDjgBbV1R8kS8IfG+vVpqKvwDpM2I5Uj7zolfCUqB7OAQArY3mi7CQZO9VKibKQw7QXNk0me0ffjRw5rYwce08fPeAme0wsqi8k3w33UZhrWpOrqzDGgZonVBzN8PKnl6WUldCMgIDIk46huetu+6dfGIrsv3amBUCrfhh2lO8u8L1m/lurooCMSbbJwmYgtxHGDxH8NgYKyYvjq7NJzkjRS4meoOzr8bNUT+alsbJZk1FL/BHbUlp/B5l7yHf3GCESghTIi/+/LsmyAw0OeSMDMqytg/+KbOnrGYXPPkeZLzLC6DD+ysQB7l+pwq+xHuoPUYTOdl7DexcstKpipOYA2nP2O5c+HXvDRSAGlLEHg1PVjpKuuQSo4xIVk89hAT+itiTQh0wqFyJPATfN2d1+kKe2zNXMVTvqMj5y1bC/zE2h+KP0DnxyHtQ+pOLCJHFhkKabbni17Q0xd/kUAGZ8vXWRCPmBoFTz01yYYLVBe7voSEzBTgRnLekVgU3es1gQH2wIUXCsT4ATOJAXhJRE0CFbY3Y3Eo5ml/Jei2I2hdd+1bWZNIM5O2bNLuGe4Zlzt2OTLnqvnZYP559keGHlx/BmB+5RZOr78Wxrdx8XNtxUrutRrCgbFFATcIp38nQAQTQOy+7/X1H/fmvFYkkdGgMDbSgjUuZQpr+yrsdn0XAQBp8QO1cq6E2oE+5soLutQRQ5G94rvCXBfStteTHjtyU+RVn/81WBla7pxrq3omgAoUqVzcn6zcb4ZDHSfc64tFfPpnmERzqYLVQrrBNndLk5V8o9xjNSmiIYBsm/bQaJZxsv6BGoIlOljOaJnUQnV6of06LDAvTuJQlTpiYvG2THqqUSt+7bA8z7CJ9/rxNBRjneknbShMYYTTU4jQm0BipVr8fFq/aT98lOj+z/+EdkzX7xUcXytQFVYl+k2ogXZ/Gl40Cz2R3Rolu14t2lBAfiG5wyzVf97hNeJHo9pC8F1QyqgjXH/F8zrCdjK4izrLigImi2CFCSDIEdOMQWeNrv64hTBtwO7CWm7AaZaFvPBpsfdkoSW5vM3oVwQEVl/bLEmcKkZzvVjKosyfhiL03215YKmo/q5LyQtwuP+0DsYovtGdf/BaUYkNUocAPWVRMJ9bI26dCW1VI2xszWeZAc9UimdJjVlzeiIpvE2/9icK1Blt7KYAuR6U0M4ZWnvZ+PxCWjx6C4NA0xH7XPYzU4Kc+L81Dd8QCH01vXwN/PJ9ckgEe0b5xAubcFNsZ6sMfd8mi2MojLsWo4fplVmktr98CI/1RhF0Ep5yYDkaFhToiW5Ywl7IABMSzBp9ATJUxuH6bbu2jOj3rniv1Ja4dPaTOGuT0xAU4KKdzSHKMnGAf/cNCMn1XkFrewku6bdkyMMa4pXCEf2tVjK1cntNXRpsGKapph++g3/N9WDuqDlMM3Pp77VbOogznHcKxXR2UZRbAwDO4+sgEB48EBX0Rw5wNy2z/Fg0ciDoMRd99SXlYZGURj53rjJmTcddBl9sbAg+C2+GMAeXMTl6iYOuFhAHPla3hU1wJWjKH73Ms3T0rMSOwxT8sdI4ffY65OUMi4hSoRBlV8ueF6FVQlSxqUsrSnSiw//U6Dd+hy9eJGq8K7yv/lkvMRgk2bI7qdjIDrgfb9R9qStHMGp7JE+MOIqavUlL5q+fCi9rEj+yZDXkQkKz9fab7WOcpI0sQaFog49oI9LDcDJPzggTTbjjlhgPe1HFWi3XR3i71jxB0x9lF4eE2i/uEG8QxsntgBtWAyBbdil7rKStJbnL5ujQDoq3V15ySQ0lHjlEpGu4EJdDZdcgGVHQf1dIvLjyeL/mLRkZbd7eS7oJXiDkugAUX99DC7gO8tS2rWsbRAYofFJOcAfh00GdxCkKF4Hz482OuetePp4l7OZk5zv9veYdhnFYnEdOez0YTGlrgEqbYziMtu3mrd4SkQQOWSKovoRO2z8dM016/3YojYaP+1NrWxLhjGnzg/9igA3DdqTkewRT+aDohLpDLqw2lSPX26WpzyK1MUebhS/0WbeNXLoqMFIOf9zkSXw2D2g5yLdOvU3n6lGSQ/ylN3NxsDK0wwYry17e4M0SlpPQu5FqRYiw4CLCVz8u8pJLvCcvJySwwNrH2CozFCCTYad+gKzyjzbyU35Z5jXkMJ/jiuni2kqmVaQSaEe9jzOfgsdTCiQr4QhtDSQWXRUGTrvFK3cQvtmj+TkMgcHCue3kxJNgErOq6c0de6RqFY3ilZumeY29dSkjoQmek+D5+AvlaaT++AnvoFRIbAFEniZhlahB7zfJN5olIglxBeLDROlhhrrXAxPyznpS1cMbe/gAiP29ATk9j216gsVyZiVDUlrlYPETkezwEk1uwlnPdECU3fcX9wthjfcowclhNBMns3JQU/fQRwedpYLiZjx7Nuw4i0CkPSbdyZfWgW0BteiPhVsLU3sfMOnZWd9w0C9MEm+hPRZcmqVmvl4FXm3ZZ94p9GdzND0L9aAktI3oY1AQCeAeEbEBMCXOXNwudSPfZEnh2cyzdfBfEcumCNlpYpY8Od5YshDFNqsSyd+XTwl1sHb4nwf25WkwPod+cE/6rpko3vgGYfETqfDTfZKf0HpRFEW0l90uEt1ND9QmwYunsFkbry8YTiCnKcsANzzWgugRwKcd1ksbDBL9Z+5DqXCENNuPy9HuTFlYZX/QyHHXy0oB8eqa15SfgFGIcjR/pNaMZISvipixP5KkmTO0s8MoOkJxNnhFI5R1KiWPz6CFUnZR3BKh66vQnTYAe5kWYLRQeb5x2/0EXyYqIrDHVMKavEMpuYZlNFgMcPwa9oYDlWIETgZN9GiQHaL/1pjrO4zqZOkTf4UK016HRypDFA8Z5SMUpx5WVLhq/8xmtrDvN9pg1kNKSRYdfNxPxKiKllu44hbLWthBIUWUNTfIGJdpaJ2eCZogE1akgRKEmcn63NAU+qicCRUkNvTLQCOLlkUBN05eZMbwAb4395It6EATk8JhXXsM229YrokD0sCfYisAeVI6JzXjeYzBI+KJFVAGU5nm1vgoy6mlxrSKgYpodLgY4OaXIj1B/boUJqAALurWZoIaClVrTFZxkXc7Bup5YXRdhohuh0GHKTXh5sY5aGO5gBVDYs74PgzeGai6gqPKAZbtgBCy16Aa/LDJvldFVqqHE51OUyxpcH1uy6xTJ1fmcXaJucRO5FlWAAAAA==";var um="data:image/webp;base64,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";var fm="data:image/webp;base64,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";var hm="data:image/webp;base64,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";var dm="data:image/webp;base64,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";var pm=[],yf=[],Y4=["#99cff1","#aa8776","#d9d3c8","#93b760","#999b9e","#b5ac9c","#9bc970","#8eb668","#7f9b5a","#aacc84","#809e69"];function Br(n,e=!1,t=!0,i=4){let r=new dn,s=yf.push(r)-1;return pm.push(new Promise(o=>{let a=new Image,l=!1,c=()=>{if(!l){if(clearTimeout(u),l=!0,a.onload=a.onerror=null,a.naturalWidth)r.image=a;else{let h=document.createElement("canvas");h.width=h.height=8;let f=h.getContext("2d");f&&(f.fillStyle=Y4[s],s>=6?(f.beginPath(),f.arc(4,4,3.5,0,Math.PI*2),f.fill()):f.fillRect(0,0,8,8)),r.image=h}r.needsUpdate=!0,o()}},u=setTimeout(c,3200);a.onload=a.onerror=c;try{a.src=n}catch(h){c()}})),e||(r.colorSpace=Jt),t&&(r.wrapS=r.wrapT=wr),r.anisotropy=i,r}function mm(n,e){if(!Array.isArray(n)||n.length!==yf.length)return;let t=0;function i(){if(t===n.length)return;let r=t++,s=new Image,o=()=>{s.onload=s.onerror=null,setTimeout(i,55)};if(s.onload=()=>{s.naturalWidth&&(yf[r].image=s,yf[r].needsUpdate=!0,e()),o()},s.onerror=o,!/^data:image\/(webp|jpeg);base64,/.test(n[r])){o();return}s.src=n[r]}i()}var at={sky:Br(im,!1,!1,2),wall:Br(rm,!0),pavers:Br(sm,!0),turf:Br(om,!0),road:Br(am,!0),stone:Br(lm,!0),arbor:[cm,um,fm].map(n=>Br(n,!1,!1,2)),twig:Br(hm,!1,!1,2),hedge:Br(dm,!1,!1,2)};at.sky.wrapS=wr;var gm=Promise.all(pm);var xm={branches:[[0,0,-.12,.028,.011,.613,.212,.196],[.028,.011,.613,.045,.042,1.227,.196,.179],[.045,.042,1.227,.043,.082,1.84,.179,.164],[.043,.082,1.84,.018,.117,2.453,.164,.148],[.018,.117,2.453,-.029,.133,3.067,.148,.133],[-.029,.133,3.067,-.092,.119,3.68,.133,.118],[-.092,.119,3.68,-.161,.069,4.293,.118,.103],[-.161,.069,4.293,-.223,-.014,4.907,.103,.089],[-.223,-.014,4.907,-.264,-.117,5.52,.089,.075],[-.264,-.117,5.52,-.271,-.222,6.133,.075,.062],[-.271,-.222,6.133,-.237,-.307,6.747,.062,.05],[-.237,-.307,6.747,-.16,-.351,7.36,.05,.037],[-.16,-.351,7.36,-.045,-.337,7.973,.037,.026],[.04,0,.459,.446,0,-.04,.078,.022],[.031,.026,.703,.295,.234,-.04,.078,.022],[.007,.039,.608,.054,.486,-.04,.078,.022],[-.02,.035,.588,-.223,.419,-.04,.078,.022],[-.038,.014,.641,-.236,.128,-.04,.078,.022],[-.038,-.014,.234,-.351,-.134,-.04,.078,.022],[-.02,-.035,.285,-.197,-.446,-.04,.078,.022],[.007,-.039,.258,.064,-.383,-.04,.078,.022],[.031,-.026,.302,.227,-.328,-.04,.078,.022],[.031,.099,2.13,.781,.482,2.36,.09,.07],[.781,.482,2.36,1.473,.709,2.785,.07,.05],[1.473,.709,2.785,2.207,.99,3.492,.05,.031],[.019,.116,2.434,-.613,.817,2.672,.087,.068],[-.613,.817,2.672,-1.31,1.434,3.118,.068,.049],[-1.31,1.434,3.118,-2.01,2.052,3.79,.049,.03],[-.003,.125,2.738,.017,-.662,3.056,.084,.065],[.017,-.662,3.056,-.027,-1.418,3.567,.065,.047],[-.027,-1.418,3.567,-.085,-2.212,4.298,.047,.029],[-.027,.133,3.042,.244,.821,3.246,.081,.063],[.244,.821,3.246,.56,1.491,3.617,.063,.046],[.56,1.491,3.617,.788,2.166,4.234,.046,.028],[-.057,.127,3.346,-.799,-.047,3.59,.078,.061],[-.799,-.047,3.59,-1.541,-.371,3.996,.061,.044],[-1.541,-.371,3.996,-2.22,-.776,4.678,.044,.028],[-.089,.12,3.65,.719,-.477,3.961,.075,.059],[.719,-.477,3.961,1.381,-1.082,4.415,.059,.043],[1.381,-1.082,4.415,2.04,-1.758,5.183,.043,.027],[-.123,.096,3.954,-.365,.674,4.37,.072,.057],[-.365,.674,4.37,-.691,1.274,5.002,.057,.041],[-.691,1.274,5.002,-1.011,1.823,5.886,.041,.026],[-.157,.072,4.258,-.564,-.545,4.659,.069,.054],[-.564,-.545,4.659,-.979,-1.134,5.249,.054,.04],[-.979,-1.134,5.249,-1.521,-1.632,6.089,.04,.025],[-.188,.033,4.562,.527,.108,4.955,.066,.052],[.527,.108,4.955,1.226,.295,5.557,.052,.038],[1.226,.295,5.557,1.972,.438,6.396,.038,.025],[-.219,-.008,4.866,-.936,.112,4.966,.063,.05],[-.936,.112,4.966,-1.729,.285,5.224,.05,.037],[-1.729,.285,5.224,-2.503,.313,5.763,.037,.024],[-.241,-.058,5.17,-.267,-.719,5.421,.06,.048],[-.267,-.719,5.421,-.143,-1.38,5.857,.048,.036],[-.143,-1.38,5.857,-.074,-2.034,6.54,.036,.023],[-.261,-.109,5.474,-.222,.471,5.67,.057,.046],[-.222,.471,5.67,-.124,1.018,6.079,.046,.034],[-.124,1.018,6.079,.02,1.494,6.73,.034,.023],[-.267,-.161,5.778,-.673,-.574,5.883,.054,.043],[-.673,-.574,5.883,-1.118,-.901,6.222,.043,.033],[-1.118,-.901,6.222,-1.525,-1.253,6.774,.033,.022],[-.271,-.213,6.083,.135,-.519,6.074,.051,.041],[.135,-.519,6.074,.605,-.78,6.26,.041,.031],[-.257,-.257,6.387,-.473,.251,6.428,.048,.039],[-.473,.251,6.428,-.792,.852,6.666,.039,.03],[-.24,-.299,6.691,-.185,-.934,6.885,.045,.037],[-.185,-.934,6.885,-.177,-1.432,7.236,.037,.028],[-.206,-.325,6.995,.1,-.02,7.1,.042,.035],[.1,-.02,7.1,.399,.303,7.432,.035,.027],[-.168,-.346,7.299,-.663,-.116,7.461,.039,.032],[-.663,-.116,7.461,-1.061,-.041,7.785,.032,.025],[-.115,-.345,7.603,.201,-.618,7.569,.036,.03],[-.058,-.338,7.907,-.163,-.034,7.974,.034,.028]],clusters:[[1.853,1.952,3.971,.884],[3.087,.204,4.146,.923],[1.923,1.206,4.028,.738],[1.877,.51,3.31,.755],[1.76,1.482,3.671,.697],[2.367,-.035,3.64,.756],[2.738,1.946,4.565,.891],[1.305,-.263,3.354,.649],[-2.938,1.653,4.337,.995],[-.578,1.344,3.319,.857],[-3.188,1.878,5.39,.782],[-.818,2.377,3.69,.644],[-2.473,1.804,4.512,.877],[-1.427,2.661,4.559,.959],[-1.769,1.226,3.511,.882],[-1.898,2.895,4.849,.968],[.464,-2.441,4.72,.763],[-.65,-1.978,4.773,.776],[.768,-2.859,5.474,.766],[-.96,-1.307,3.972,.639],[.377,-3.074,5.652,.842],[-.554,-2.435,5.171,.685],[.509,-1.013,3.9,.994],[-.6,-1.636,4.394,.653],[-.155,1.662,3.876,.85],[1.148,1.735,4.871,.637],[.567,3.184,5.729,.973],[1.856,1.713,4.862,.848],[.175,2.085,4.74,.874],[1.398,1.663,4.741,.665],[.49,2.336,4.789,.853],[1.788,1.723,4.566,.712],[-.894,-.818,4.141,.855],[-1.305,.31,4.335,.67],[-2.361,-2.024,6.154,.878],[-1.496,.648,4.134,.803],[-1.961,-1.007,4.982,.759],[-3.102,-.334,5.912,.633],[-1.94,-1.578,5.347,.761],[-2.016,-.206,4.439,.693],[3.008,-1.893,6.443,.844],[1.794,-2.168,5.605,.777],[1.263,-.566,4.77,.983],[2.125,-2.367,5.846,.69],[1.969,-.08,5.119,.956],[2.135,-2.856,6.464,.683],[2.511,-1.657,5.972,.884],[.544,-.818,4.707,.746],[-2.058,2.235,7.539,.681],[-.333,1.754,5.503,.676],[-.787,.437,4.885,.857],[-.197,1.114,5.294,.723],[-1.708,1.661,6.369,.851],[-.492,2.79,7.366,.644],[-.827,.806,5.008,.712],[-.176,1.268,4.905,.849],[-.442,-2.178,6.543,.888],[-1.52,-.655,5.352,.998],[-.291,-1.809,5.775,.78],[-2.605,-1.668,7.327,.733],[-1.292,-2.94,7.892,.683],[-2.763,-1.562,7.073,.679],[-1.409,-2.493,7.234,.975],[-2.711,-1.469,7.044,.759],[1.845,1.531,6.934,.713],[2.164,-.575,6.338,.906],[2.004,.962,6.453,.901],[1.892,-.423,6.232,.663],[1.244,.572,5.774,.859],[2.211,-.323,6.654,.897],[1.2,.531,6.149,.811],[2.417,-.535,6.526,.866],[-1.145,-.409,5.696,.766],[-2.295,.731,5.877,.948],[-1.644,-.905,5.612,.658],[-2.018,.872,5.867,.93],[-2.437,-.414,5.94,.905],[-1.709,.537,5.779,.667],[-1.532,-.724,5.633,.707],[-3.333,1.147,6.861,.842],[.761,-.925,6.173,.675],[-1.317,-1.191,6.176,.673],[.17,-1.77,6.508,.733],[-1.19,-1.956,6.664,.796],[.885,-.858,5.962,.68],[-.631,-1.22,6.026,.979],[.473,-.907,6.385,.68],[-.632,-1.996,7.028,.927],[-.344,1.586,6.63,.954],[.658,.314,6.481,.724],[-.293,1.662,7.249,.841],[.825,2.128,7.928,.782],[-1.054,1.838,7.723,.821],[.935,.866,6.565,.998],[-.077,2.188,7.979,.81],[.803,2.065,7.686,.798],[-.738,-1.226,7.012,.811],[-2.173,-1.065,7.718,.931],[-.959,-2.343,7.684,.79],[-1.796,-.3,6.555,.736],[-1.312,-2.155,7.541,.868],[-1.743,-.7,7.098,.881],[-.721,-2.171,7.24,.759],[-1.319,-.348,6.747,.675],[1.013,.219,6.888,.67],[1.054,-1.236,7.236,.912],[.459,-.297,6.726,.942],[1.521,-2.134,7.876,.794],[2.161,-.124,7.786,.74],[1.11,-1.384,6.988,.773],[.672,.14,6.541,.811],[.468,-1.498,7.103,.632],[-1.551,.218,7.291,.951],[.494,.782,7.146,.832],[-1.663,1.064,7.566,.872],[-.236,1.141,7.067,.776],[-1.294,1.259,7.445,.718],[.116,1.873,7.697,.857],[-1.233,.761,7.321,.768],[-.04,1.647,7.81,.706],[.972,-1.329,7.274,.695],[-.859,-1.677,7.922,.67],[.089,-2.584,9.187,.914],[-.539,-1.131,7.36,.663],[.223,-2.364,9.138,.96],[-.651,-1.928,8.102,.959],[.731,-2.578,8.435,.735],[-.761,-1.606,8.179,.992],[.411,.947,8.123,.925],[.675,.214,7.787,.877],[.047,1.32,8.255,.942],[1.021,-.431,8.239,.977],[.412,1.431,8.912,.84],[.77,-.356,7.913,.747],[.052,1.19,8.283,.663],[.709,-.615,7.584,.705],[-1.979,-.719,8.627,.638],[-1.831,.449,9.027,.76],[-1.806,-.523,8.749,.985],[-1.552,.575,8.862,.913],[-1.99,-.144,9.395,.981],[-1.618,.664,8.85,.917],[-.941,-.924,7.759,.687],[-1.8,.532,8.796,.693],[.932,-.815,8.414,.778],[.232,-1.534,8.418,.645],[1.58,-.517,8.442,.874],[.369,-2.075,9.352,.908],[1.442,-1.302,9.055,.741],[.058,-2.088,8.944,.976],[.857,-.537,8.255,.642],[-.148,-1.828,8.313,.901],[-1.19,.586,8.597,.717],[.719,.547,8.51,.953],[-.97,.306,8.447,.735],[.828,.612,8.619,.693],[-1.068,.748,8.808,.655],[.177,.384,8.436,.948],[-.798,.474,9.214,.856],[.408,1.07,9.7,.67],[-.068,-1.667,9.019,.857],[-1.177,-.323,8.74,.789],[.13,-.725,8.47,.957],[-1.205,-.795,9.444,.691],[-.088,-.937,8.718,.832],[-.954,-.671,8.832,.91],[.161,-1.193,8.95,.813],[-.827,-.49,8.691,.916],[.526,-.044,9.717,.76],[.662,.104,8.943,.76],[.193,-.555,9.664,.76],[-.174,-.513,9.645,.76],[.678,-.235,9.187,.76],[.051,-.207,9.669,.76],[.204,-.18,9.038,.76],[.432,.227,9.104,.76],[.673,-.374,9.558,.76],[.191,-.19,9.439,.76]],size:11.7,y:5.64};var vm={branches:[[0,0,-.12,.011,.004,.613,.15,.138],[.011,.004,.613,.017,.016,1.227,.138,.127],[.017,.016,1.227,.017,.032,1.84,.127,.116],[.017,.032,1.84,.007,.045,2.453,.116,.105],[.007,.045,2.453,-.011,.052,3.067,.105,.094],[-.011,.052,3.067,-.035,.046,3.68,.094,.083],[-.035,.046,3.68,-.062,.027,4.293,.083,.073],[-.062,.027,4.293,-.086,-.005,4.907,.073,.063],[-.086,-.005,4.907,-.102,-.045,5.52,.063,.053],[-.102,-.045,5.52,-.105,-.086,6.133,.053,.044],[-.105,-.086,6.133,-.092,-.119,6.747,.044,.035],[-.092,-.119,6.747,-.062,-.135,7.36,.035,.027],[.04,0,.448,.264,0,-.04,.078,.022],[.031,.026,.75,.323,.305,-.04,.078,.022],[.007,.039,.548,.051,.461,-.04,.078,.022],[-.02,.035,.606,-.235,.467,-.04,.078,.022],[-.038,.014,.303,-.299,.156,-.04,.078,.022],[-.038,-.014,.732,-.43,-.176,-.04,.078,.022],[-.02,-.035,.286,-.147,-.367,-.04,.078,.022],[.007,-.039,.3,.074,-.371,-.04,.078,.022],[.031,-.026,.658,.22,-.278,-.04,.078,.022],[.013,.037,2.101,.349,-.001,2.372,.09,.07],[.349,-.001,2.372,.73,.077,2.846,.07,.05],[.73,.077,2.846,1.008,.153,3.57,.05,.031],[.009,.043,2.346,-.107,.344,2.467,.087,.068],[-.107,.344,2.467,-.269,.537,2.807,.068,.049],[-.269,.537,2.807,-.453,.775,3.407,.049,.03],[.003,.047,2.592,.126,-.21,2.793,.085,.067],[.126,-.21,2.793,.187,-.517,3.139,.067,.048],[.187,-.517,3.139,.19,-.767,3.786,.048,.03],[-.004,.049,2.837,.181,.318,3.039,.083,.065],[.181,.318,3.039,.407,.683,3.423,.065,.047],[.407,.683,3.423,.646,.93,4.042,.047,.029],[-.012,.051,3.083,-.384,.016,3.353,.08,.063],[-.384,.016,3.353,-.785,-.127,3.827,.063,.046],[-.785,-.127,3.827,-1.262,-.232,4.568,.046,.028],[-.021,.049,3.329,.308,.065,3.42,.078,.061],[.308,.065,3.42,.654,.025,3.678,.061,.044],[.654,.025,3.678,.945,-.096,4.209,.044,.028],[-.031,.047,3.574,-.084,.363,3.881,.076,.059],[-.084,.363,3.881,-.174,.642,4.344,.059,.043],[-.174,.642,4.344,-.283,.824,5.068,.043,.027],[-.042,.042,3.82,-.233,-.351,3.839,.073,.058],[-.233,-.351,3.839,-.433,-.708,4.077,.058,.042],[-.433,-.708,4.077,-.503,-1.109,4.526,.042,.027],[-.052,.034,4.065,.335,.037,4.352,.071,.056],[.335,.037,4.352,.615,.062,4.813,.056,.041],[.615,.062,4.813,.992,.147,5.568,.041,.026],[-.063,.026,4.311,-.236,.39,4.459,.068,.054],[-.236,.39,4.459,-.557,.694,4.807,.054,.04],[-.557,.694,4.807,-.933,.903,5.405,.04,.025],[-.073,.013,4.556,.182,-.227,4.73,.066,.052],[.182,-.227,4.73,.399,-.574,5.122,.052,.039],[.399,-.574,5.122,.419,-.865,5.781,.039,.025],[-.082,0,4.802,.002,.26,4.873,.064,.05],[.002,.26,4.873,.07,.607,5.095,.05,.037],[.07,.607,5.095,.158,.81,5.605,.037,.024],[-.09,-.014,5.048,-.304,-.276,5.135,.061,.049],[-.304,-.276,5.135,-.498,-.493,5.449,.049,.036],[-.498,-.493,5.449,-.703,-.641,5.984,.036,.024],[-.096,-.03,5.293,.264,-.03,5.258,.059,.047],[.264,-.03,5.258,.496,-.043,5.391,.047,.035],[.496,-.043,5.391,.867,-.053,5.834,.035,.023],[-.102,-.046,5.539,-.098,.284,5.589,.056,.045],[-.098,.284,5.589,-.161,.689,5.816,.045,.034],[-.161,.689,5.816,-.331,.909,6.296,.034,.022],[-.103,-.063,5.784,-.251,-.264,6.027,.054,.043],[-.251,-.264,6.027,-.35,-.492,6.448,.043,.033],[-.35,-.492,6.448,-.505,-.721,7.132,.033,.022],[-.104,-.079,6.03,.099,.193,6.173,.052,.042],[.099,.193,6.173,.449,.409,6.533,.042,.031],[-.102,-.093,6.275,-.381,-.257,6.429,.049,.04],[-.381,-.257,6.429,-.605,-.337,6.785,.04,.03],[-.096,-.107,6.521,-.006,-.377,6.593,.047,.038],[-.006,-.377,6.593,.109,-.644,6.839,.038,.029],[-.091,-.119,6.767,-.23,.038,6.67,.045,.036],[-.23,.038,6.67,-.277,.232,6.759,.036,.028],[-.079,-.126,7.012,-.073,-.354,6.979,.042,.034],[-.073,-.354,6.979,-.152,-.543,7.138,.034,.027],[-.067,-.133,7.258,.168,.007,7.256,.04,.033],[.168,.007,7.256,.314,.052,7.445,.033,.025],[-.052,-.134,7.503,-.233,-.035,7.372,.037,.031],[-.034,-.132,7.749,-.047,-.318,7.729,.035,.029],[-.016,-.129,7.994,.166,-.09,7.864,.033,.027]],clusters:[[.481,.496,3.199,.661],[1.334,-.153,4.77,.518],[1.005,.354,4.276,.469],[1.101,-.434,3.258,.613],[.41,.439,3.007,.726],[1.348,-.359,4.019,.711],[.594,.354,3.216,.765],[1.05,-.347,4.012,.541],[-.439,.347,3.578,.607],[-.006,.682,3.558,.467],[-.777,.35,3.582,.702],[-.653,1.262,4.542,.513],[-.419,.479,3.814,.617],[.036,.547,2.971,.506],[-.7,.516,3.173,.507],[-.606,1.199,4.279,.513],[.515,-1.275,4.743,.593],[-.23,-1.082,4.03,.613],[.498,-1.045,4.425,.495],[-.025,-.973,4.304,.526],[.518,-.704,3.616,.482],[-.018,-.63,3.797,.57],[.468,-.651,3.964,.71],[-.209,-.718,3.558,.678],[.122,.73,3.724,.697],[1.038,.791,4.687,.599],[.148,1.135,4.383,.496],[1.153,.755,4.232,.486],[.269,.829,3.95,.564],[.89,.569,4.015,.741],[.384,1.151,4.687,.746],[1.099,1.258,4.767,.473],[-1.82,-.969,6.154,.635],[-1.284,.175,5.189,.628],[-.799,-.596,4.594,.582],[-1.727,-.016,6.165,.523],[-1.367,-.798,5.272,.709],[-.764,.435,3.953,.776],[-.874,-.469,4.879,.694],[-1.221,.097,4.29,.491],[.838,.331,4.064,.568],[.712,-.244,4.083,.771],[.986,.202,4.955,.793],[.742,-.346,4.405,.794],[1.086,.321,4.69,.654],[.589,-.456,4.16,.775],[.842,.308,4.243,.78],[1.001,-.691,4.952,.693],[-.595,.993,6.322,.567],[-.458,1.37,6.379,.491],[-.638,.263,4.612,.631],[.096,.881,5.015,.669],[-.851,1.039,6.546,.735],[-.047,1.351,6.55,.731],[-.704,.617,4.803,.579],[.032,.513,4.479,.758],[-.06,-.743,4.562,.805],[-1.044,-1.676,5.946,.731],[-.219,-1.195,4.903,.697],[-.575,-.386,4.25,.665],[-.166,-1.069,4.439,.625],[-.95,-1.112,4.928,.781],[-.178,-1.665,5.205,.73],[-.928,-.601,5.006,.632],[1.652,.76,7.028,.589],[1.382,.071,6.797,.761],[.64,.298,5.427,.669],[.731,-.306,5.347,.736],[.76,.579,5.217,.672],[1.113,.02,6.169,.488],[.31,.426,4.813,.758],[1.295,-.035,6.817,.694],[-.804,.5,5.211,.521],[-.131,1.055,5.281,.483],[-1.542,.781,6.6,.691],[-.748,1.406,5.802,.731],[-.653,.356,5.145,.642],[-.253,1.004,5.005,.672],[-1.287,1.028,6.133,.517],[-.43,.975,5.354,.459],[.494,-.388,5.391,.589],[.011,-1.266,6.59,.779],[.961,-.734,6.414,.71],[.324,-1.42,7.043,.722],[.94,-.993,6.304,.58],[.282,-.957,5.675,.51],[.712,-1.135,6.088,.595],[.207,-.783,5.235,.735],[-.382,.663,5.431,.547],[.601,.796,6.468,.685],[.075,1.302,6.571,.524],[.599,1.094,6.483,.677],[-.163,.386,5.303,.693],[.654,1.17,6.766,.751],[-.254,.365,5.526,.542],[.373,.836,6.531,.697],[-.862,-1.155,6.903,.469],[-.742,-.446,6.365,.675],[-.904,-1.262,7.055,.741],[-.854,-.316,5.586,.49],[-.562,-.736,5.905,.603],[-1.121,-.59,7.266,.658],[-.816,-1.027,6.892,.464],[-1.191,-.352,6.104,.646],[1.051,.209,6.608,.611],[.766,-.455,5.706,.598],[.95,.125,6.413,.694],[1.373,-.265,6.809,.738],[.701,.234,5.992,.672],[.342,-.535,6.086,.795],[.817,.411,6.179,.643],[.982,-.558,6.915,.805],[-.652,.802,6.829,.656],[.269,.775,6.589,.554],[-.845,1.132,7.611,.789],[-.188,1.169,6.512,.636],[-.875,.862,6.878,.746],[.159,1.051,6.57,.621],[-1.092,.959,7.4,.508],[.12,1.023,6.552,.488],[-.281,-1.374,7.908,.712],[-.866,-1.188,8.259,.656],[-.093,-.546,6.562,.505],[-.792,-.601,7.74,.472],[-.309,-1.102,8.328,.603],[-.668,-.413,6.996,.731],[-.365,-1.417,8.589,.669],[-.95,-.894,7.611,.578],[.337,.561,6.619,.754],[1.018,.207,7.567,.803],[-.097,.582,6.793,.464],[1.008,.241,8.048,.736],[.865,.826,7.848,.472],[1.276,.182,7.984,.769],[.95,.918,7.727,.544],[.994,.303,8.039,.58],[-.75,-.815,7.871,.494],[-1.08,-.197,7.712,.472],[-.662,-.678,7.055,.766],[-.877,.095,7.092,.649],[-.951,-.758,7.422,.512],[-1.204,-.243,8.233,.5],[-.738,-.608,7.109,.468],[-.547,.254,7.367,.582],[.577,-.423,7.392,.533],[-.055,-.76,7.297,.78],[.813,-.755,8.647,.725],[.228,-1.206,7.806,.561],[.683,-.549,7.758,.797],[-.198,-.822,7.356,.775],[.416,-.663,7.985,.5],[-.155,-.933,7.224,.477],[-.705,.531,7.357,.799],[-.022,.54,7.462,.467],[-.677,.288,7.528,.547],[.028,.533,7.067,.785],[-.873,.731,7.4,.724],[.03,.484,7.69,.512],[-.587,.546,7.599,.803],[-.199,.771,7.723,.495],[-.213,-.984,8.288,.457],[-.664,-.687,8.453,.801],[-.125,-.795,8.009,.754],[-.78,-.608,7.76,.586],[.029,-.569,7.514,.795],[-.7,-.44,8.033,.585],[-.385,-1.104,8.905,.758],[-.656,-.727,8.165,.724],[.259,.398,7.939,.602],[.591,-.482,7.896,.7],[.294,.213,8.011,.673],[.67,-.459,8.217,.588],[.556,.556,8.068,.501],[.763,-.215,8.143,.467],[.537,.417,7.837,.456],[.835,-.18,8.405,.663],[-1.019,.305,8.731,.667],[-.323,.285,8.319,.48],[-.704,-.041,8.114,.797],[-.553,.646,8.651,.455],[-.914,-.043,8.048,.567],[-.516,.492,8.559,.716],[-.894,.054,8.488,.722],[-.377,.324,8.067,.767],[.119,-.512,8.236,.681],[-.567,-.905,9.139,.743],[.495,-.69,8.318,.682],[-.41,-1.016,9.325,.68],[.306,-.759,8.382,.568],[-.262,-.598,8.398,.568],[.231,-1.098,9.237,.651],[-.317,-.517,8.096,.67],[.424,.568,8.977,.564],[.806,.166,9.112,.575],[.38,.631,9.341,.742],[.81,-.355,8.252,.745],[.275,.687,8.639,.605],[.759,-.02,8.601,.5],[.076,.379,8.584,.504],[.461,-.248,8.488,.71],[-.496,-.907,8.729,.696],[-.65,-.078,8.911,.761],[-.169,-.734,8.568,.514],[-.548,-.103,8.748,.759],[.191,-.749,8.491,.799],[-1.036,-.32,9.455,.67],[-.07,-.773,8.876,.537],[-.702,-.268,8.976,.725],[.041,-.526,9.486,.76],[-.07,.163,9.578,.76],[-.289,-.379,9.24,.76],[-.121,.135,9.706,.76],[.226,-.136,9.424,.76],[.158,-.198,9.282,.76],[-.155,-.23,9.707,.76],[.552,-.269,9.112,.76],[-.406,.163,9.638,.76],[.385,.28,9.16,.76]],size:11.7,y:5.64};var _m={branches:[[0,0,-.12,.003,.001,.64,.19,.175],[.003,.001,.64,.006,.005,1.28,.175,.161],[.006,.005,1.28,.005,.01,1.92,.161,.147],[.005,.01,1.92,.002,.015,2.56,.147,.133],[.002,.015,2.56,-.004,.017,3.2,.133,.119],[-.004,.017,3.2,-.011,.015,3.84,.119,.106],[-.011,.015,3.84,-.02,.009,4.48,.106,.093],[-.02,.009,4.48,-.028,-.002,5.12,.093,.08],[-.028,-.002,5.12,-.033,-.015,5.76,.08,.068],[-.033,-.015,5.76,-.034,-.028,6.4,.068,.056],[-.034,-.028,6.4,-.03,-.038,7.04,.056,.044],[-.03,-.038,7.04,-.02,-.044,7.68,.044,.034],[-.02,-.044,7.68,-.006,-.042,8.32,.034,.023],[.04,0,.607,.315,0,-.04,.078,.022],[.031,.026,.614,.23,.319,-.04,.078,.022],[.007,.039,.59,.078,.435,-.04,.078,.022],[-.02,.035,.486,-.16,.461,-.04,.078,.022],[-.038,.014,.325,-.435,.137,-.04,.078,.022],[-.038,-.014,.743,-.254,-.147,-.04,.078,.022],[-.02,-.035,.316,-.164,-.322,-.04,.078,.022],[.007,-.039,.769,.065,-.391,-.04,.078,.022],[.031,-.026,.621,.248,-.243,-.04,.078,.022],[.006,.006,1.375,.597,-.086,1.103,.054,.043],[.597,-.086,1.103,1.252,-.132,.988,.043,.032],[1.252,-.132,.988,1.93,-.064,1.056,.032,.022],[.005,.007,1.534,-.414,.373,1.35,.053,.042],[-.414,.373,1.35,-.725,.661,1.291,.042,.032],[.005,.008,1.693,-.052,-.585,1.469,.052,.042],[-.052,-.585,1.469,-.009,-1.182,1.362,.042,.032],[.005,.01,1.851,.382,.432,1.58,.051,.041],[.382,.432,1.58,.836,.772,1.424,.041,.031],[.005,.011,2.01,-.442,-.197,1.701,.051,.041],[-.442,-.197,1.701,-.944,-.383,1.517,.041,.031],[.004,.012,2.169,.486,-.016,1.918,.05,.04],[.486,-.016,1.918,1.018,-.163,1.768,.04,.03],[.003,.013,2.328,.04,.528,2.11,.049,.04],[.04,.528,2.11,.078,1.057,2.04,.04,.03],[.003,.014,2.486,-.103,-.485,2.268,.048,.039],[-.103,-.485,2.268,-.203,-1.037,2.213,.039,.03],[.002,.015,2.645,.341,.334,2.355,.048,.038],[.341,.334,2.355,.688,.539,2.227,.038,.029],[0,.015,2.804,-.314,.334,2.554,.047,.038],[-.314,.334,2.554,-.759,.59,2.453,.038,.029],[-.001,.016,2.962,.138,-.399,2.716,.046,.037],[.138,-.399,2.716,.289,-.894,2.631,.037,.029],[-.003,.016,3.121,.324,.443,2.838,.045,.037],[.324,.443,2.838,.647,.802,2.664,.037,.028],[-.005,.016,3.28,-.453,-.364,3.016,.045,.036],[-.453,-.364,3.016,-.874,-.654,2.89,.036,.028],[-.007,.016,3.438,.291,-.217,3.177,.044,.036],[.291,-.217,3.177,.697,-.409,2.994,.036,.027],[-.008,.016,3.597,-.138,.47,3.372,.043,.035],[-.138,.47,3.372,-.315,.99,3.311,.035,.027],[-.01,.015,3.756,-.097,-.429,3.516,.042,.035],[-.097,-.429,3.516,-.185,-.801,3.382,.035,.027],[-.012,.014,3.914,.391,.257,3.63,.042,.034],[.391,.257,3.63,.62,.482,3.461,.034,.026],[-.015,.013,4.073,-.387,-.015,3.777,.041,.033],[-.387,-.015,3.777,-.855,-.134,3.6,.033,.026],[-.017,.011,4.232,.201,-.348,4.005,.04,.033],[.201,-.348,4.005,.457,-.747,3.914,.033,.026],[-.019,.009,4.391,-.073,.47,4.207,.039,.032],[-.073,.47,4.207,-.286,.809,4.164,.032,.025],[-.021,.007,4.549,-.339,-.311,4.233,.039,.032],[-.023,.005,4.708,.456,-.02,4.434,.038,.031],[-.025,.002,4.867,-.327,.267,4.587,.037,.031],[-.027,-0,5.025,.102,-.249,4.741,.036,.03],[-.028,-.003,5.184,-0,.393,4.857,.036,.029],[-.03,-.006,5.343,-.335,.004,5.165,.035,.029],[-.031,-.009,5.501,.304,-.118,5.297,.034,.028],[-.032,-.013,5.66,-.154,.234,5.363,.033,.028],[-.033,-.016,5.819,-.086,-.316,5.506,.033,.027]],clusters:[[.786,.153,1.658,.56],[1.981,-.401,1.258,.399],[2.231,.196,1.377,.435],[1.007,-.402,1.514,.427],[1.675,.242,1.404,.447],[-.789,.37,1.508,.534],[-.532,.888,1.798,.538],[-1.321,.853,1.675,.588],[-1.423,1.457,1.994,.414],[-1.691,1.138,1.832,.441],[.393,-1.363,1.656,.46],[-.225,-2.382,2.205,.517],[.277,-2.001,1.608,.558],[-.083,-1.149,1.549,.54],[.2,-.724,1.891,.453],[1.17,1.345,1.891,.353],[1.528,1.042,1.82,.489],[1.336,1.444,2.037,.588],[.977,.726,1.639,.586],[.773,1.161,1.715,.611],[-1.272,-1.024,1.645,.538],[-.939,-.141,2.168,.53],[-1.755,-1.011,2.154,.492],[-1.681,-.671,2.137,.453],[-1.563,-.947,1.846,.431],[.75,.254,2.323,.608],[1.864,-.891,2.165,.38],[1.638,-.019,2.193,.514],[1.453,-.526,2.22,.598],[1.234,.099,2.096,.377],[-.129,1.011,2.533,.537],[.3,1.126,2.281,.438],[-.26,1.606,2.549,.481],[.228,2.034,2.793,.389],[-.25,1.652,2.722,.36],[-.221,-1.903,2.481,.502],[-.65,-1.435,2.554,.581],[-.251,-1.836,2.809,.638],[-.437,-.616,2.587,.525],[-.428,-2.036,2.77,.368],[1.259,1.118,2.806,.47],[1.281,.476,2.527,.5],[.969,1.026,2.502,.486],[.731,.261,2.742,.555],[1.15,1.079,2.617,.542],[-1.498,.826,2.975,.513],[-1.223,1.219,3.046,.6],[-1.52,.589,2.866,.438],[-1.021,1.161,2.979,.555],[-.697,.384,2.743,.516],[.541,-.625,3.028,.518],[-.051,-.807,2.832,.591],[.68,-.729,3.176,.456],[.678,-2.044,3.43,.4],[.536,-.723,3.177,.414],[.847,1.381,2.805,.563],[.937,.65,2.847,.618],[.118,.705,2.914,.556],[1.151,1.203,3.088,.592],[.989,1.741,3.215,.511],[-1.3,-1.039,3.289,.482],[-1.406,-.63,3.235,.356],[-.8,-.69,3.357,.415],[-1.946,-.808,3.215,.412],[-.417,-.439,3.546,.405],[.914,-.286,3.129,.388],[.602,-.555,3.5,.412],[.985,-.172,3.16,.586],[.987,-.771,3.536,.596],[.998,-.381,3.287,.555],[-.678,1.396,3.591,.384],[-.485,1.906,3.964,.399],[-.559,.788,3.595,.475],[-.014,1.16,3.467,.546],[-.434,.666,3.505,.504],[.144,-.723,3.795,.552],[-.517,-1.144,3.663,.602],[.175,-.941,3.878,.416],[-.316,-1.262,3.967,.581],[.1,-1.07,3.893,.56],[1.167,1.418,3.929,.377],[1.228,1.089,3.982,.593],[.885,1.166,4.026,.569],[.741,.315,3.697,.548],[1.004,1.211,3.836,.529],[-.936,-.208,3.84,.551],[-1.507,.047,4.043,.464],[-1.228,-.301,4.08,.549],[-.769,.075,3.916,.363],[-1.327,-.213,4.13,.425],[.829,-1.153,4.46,.41],[.006,-.466,4.206,.549],[1.094,-1.212,4.197,.442],[.142,-.762,4.15,.595],[1.033,-1.11,4.427,.581],[-.325,.451,4.488,.443],[-.084,.674,4.365,.612],[-.263,.465,4.509,.436],[-.049,1.104,4.385,.389],[-.8,1.461,4.645,.36],[-.496,-.875,4.441,.358],[-1.264,-.905,4.272,.49],[-.277,-.75,4.726,.394],[-.956,-.562,4.462,.416],[-1.052,-1.707,4.454,.535],[.632,.118,4.69,.616],[1.732,.138,4.853,.608],[.851,.155,4.678,.563],[1.302,-.085,4.392,.528],[1.091,.13,4.55,.574],[-.85,.539,4.878,.607],[-.763,1.213,4.84,.503],[-1.262,1.045,4.708,.628],[-.657,1.04,4.72,.397],[-.507,.213,4.795,.41],[.442,-.621,5.002,.399],[-.114,-.521,4.787,.536],[.325,-.318,4.887,.465],[.065,-1.265,5.276,.628],[.707,-1.387,5.019,.426],[.069,1.176,5.184,.532],[.47,1.207,5.15,.5],[-.123,1.151,5.101,.429],[.253,1.015,4.872,.541],[.092,1.567,5.046,.53],[-.803,-.279,5.6,.582],[-1.127,.05,5.34,.471],[-.553,-.296,5.31,.397],[-1.288,.165,5.689,.353],[-1.413,-.341,5.703,.44],[.944,-.218,5.701,.467],[.541,-.349,5.503,.378],[1.01,-.149,5.405,.396],[.481,-.397,5.713,.612],[.684,.073,5.72,.361],[-.429,.506,5.587,.453],[-.068,1.229,5.595,.532],[-.431,1.066,5.716,.453],[.051,1.023,5.556,.566],[-.36,.939,5.811,.454],[-.191,-1.246,5.683,.578],[-.334,-.449,5.905,.574],[-.314,-1.046,5.615,.392],[-.838,-1.202,5.47,.578],[.083,-.516,5.653,.42],[.13,.33,6.224,.404],[.206,.022,6.316,.358],[.727,.64,6.377,.539],[.899,.231,6.235,.538],[.518,.774,6.12,.505],[-1.101,.399,6.329,.581],[-.246,.473,6.014,.587],[-.331,.063,6.289,.503],[-.559,.782,6.074,.598],[-.888,.21,6.177,.576],[.351,-.258,6.614,.362],[.034,-.471,6.227,.594],[.399,-.618,6.639,.449],[.184,-.909,6.218,.512],[.275,-.551,6.409,.558],[-.029,.724,6.284,.606],[.495,.879,6.251,.374],[-.101,.725,6.5,.372],[.489,.798,6.226,.55],[-.171,.699,6.379,.406],[-.332,-.468,6.711,.403],[-.895,-.164,7.118,.614],[-.306,-.295,6.728,.584],[-.897,-.037,7.058,.554],[-.824,-.572,6.987,.393],[.285,.13,6.639,.624],[1.105,-.459,6.672,.628],[.524,.017,6.617,.408],[.502,-.53,6.717,.579],[.453,.146,6.72,.468],[-.675,.521,6.703,.402],[-.133,.469,7.008,.398],[-.521,.472,7.129,.457],[-.165,1.045,6.916,.408],[-.753,.775,7.025,.575],[-.05,-.496,7.235,.389],[-.53,-.637,7.113,.594],[-.134,-.756,6.987,.527],[-.554,-.918,7.285,.394],[-.194,-.983,7.019,.612],[-.01,.302,7.078,.616],[.557,.123,7.278,.482],[.268,.888,7.227,.354],[.661,.323,7.325,.469],[.227,.925,6.862,.51],[-.286,-.618,7.493,.393],[-.668,-.013,7.626,.504],[-.754,-.643,7.806,.461],[-.604,-.083,7.357,.352],[-.282,-.522,7.423,.627],[.612,.031,7.617,.415],[.159,-.305,7.506,.367],[.73,-.282,7.939,.37],[.541,-.359,7.782,.559],[.755,-.213,7.669,.584],[-.526,.426,7.74,.503],[.175,.777,7.836,.375],[-.318,.483,8.064,.425],[.133,.28,7.768,.425],[-.326,.606,8.065,.38],[.047,-.574,7.968,.527],[-.401,-.37,7.792,.484],[.064,-.378,8.032,.551],[-.433,-.453,8.029,.381],[.024,-.535,7.599,.49],[.712,.099,8.324,.392],[.396,-.335,8.248,.417],[.745,.169,8.462,.483],[.395,-.387,7.977,.45],[.589,.132,8.037,.54],[-.597,-.03,8.092,.485],[-.466,.598,8.285,.518],[-.379,-.051,8.215,.464],[-.207,.219,7.985,.621],[-.572,-.145,8.111,.365],[.285,-.544,8.152,.545],[-.154,-.585,8.217,.572],[.187,-.712,8.622,.378],[-.119,-.528,8.388,.371],[.12,-.457,8.588,.599],[-.103,.239,8.835,.385],[.397,.412,8.585,.596],[-.17,.297,8.474,.533],[.439,.126,8.647,.367],[-.043,.273,8.566,.569],[-.206,-.405,8.838,.451],[-.257,.227,8.809,.367],[-.206,-.51,8.644,.539],[-.691,.17,8.748,.609],[-.232,-.303,8.85,.559],[.606,.005,8.908,.417],[.317,-.543,8.708,.566],[.265,.087,8.932,.595],[.047,-.287,8.63,.413],[.278,.269,8.84,.565],[-.359,.292,9.023,.37],[.182,.5,8.794,.447],[-.361,.014,9.013,.635],[-.032,.181,9.002,.37],[-.359,.065,9.044,.461],[.495,-.128,9.554,.46],[-.022,.412,9.412,.46],[.122,-.128,9.872,.46],[.224,.448,9.374,.46],[.092,-.487,10.056,.46],[-.028,-.24,9.771,.46],[.087,.172,9.97,.46],[.302,-.319,10.039,.46],[-.067,.303,10.104,.46],[.039,.186,9.442,.46]],size:11.7,y:5.64};function bf(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new xt,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=ym(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let m=0;m<o[u].length;++m)d.push(o[u][m][f]);let x=ym(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function ym(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new hn(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<t;x++){let m=u.getComponent(f,x);a.setComponent(f+h,x,m)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var{cos:wf,sin:Mf,PI:Nd,abs:G8,min:K4,max:j4,hypot:Q4}=Math,Bd=2*Nd,bm=102741,Qn=()=>(bm=1664525*bm+1013904223>>>0)/4294967296,_i=(n=0,e=0,t=0)=>new O(n,e,t),e5=[xm,vm,_m],Od=[],zd=[],ms={value:0},kd=_i(0,1,0);function Pn(n,e,t,i=0,r=1){let s=t/10.65,o=r*(.89+.23*Qn()),a=new je().compose(_i(n,-.025,e),new Sn().setFromAxisAngle(kd,Qn()*Bd),_i(s*o,s,s*o)),l=new Me().setRGB(.69+.42*Qn(),.72+.27*Qn(),.67+.42*Qn());i!==2&&Qn()<.074&&l.setRGB(1.92,.76,.47),Od.push({x:n,z:e,type:i,mat:a,tint:l})}function ei(n,e,t,i,r,s=i,o=0){let a=new je().compose(_i(n,e,t),new Sn().setFromAxisAngle(kd,o||Qn()*Bd),_i(i,r,s)),l=new Me().setRGB(.67+Qn()*.55,.78+Qn()*.3,.84+Qn()*.45);zd.push({x:n,z:t,mat:a,tint:l})}function Ud(n,e="#ffffff",t=.35,i=0){let r=new It({map:n,color:e,side:vt,alphaTest:t,vertexColors:!0});return r.userData={foliage:!0,original:r.color.clone()},r.onBeforeCompile=s=>{s.uniforms.rustle=ms,s.uniforms.season=_t,s.uniforms.plantType={value:i};let o=`varying float seedTree; varying float branchHeight;
`;s.fragmentShader=o+`uniform float season; uniform float plantType;
`+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 leaf=diffuseColor.rgb;
    float lum=dot(leaf,vec3(.26,.66,.08));
    float foliage=smoothstep(.0,.027,leaf.g-leaf.b)*smoothstep(.115,.282,branchHeight);
    float k=seedTree;
    if(season>2.5){
      float frost=smoothstep(.018,.21,lum)*(.651+.303*smoothstep(.23,.881,branchHeight));
      float pine=step(1.5,plantType)*step(plantType,2.5);
      vec3 ice=mix(vec3(.033,.045,.058),vec3(.765,.857,.961),frost*(1.-.29*pine));
      diffuseColor.rgb=mix(leaf*vec3(.43,.58,.69),ice,smoothstep(.116,.27,branchHeight));
    }else if(season>1.5&&plantType!=2.){
      vec3 tint=k<.23?vec3(2.05,.194,.042):k<.52?vec3(2.36,.715,.051):k<.846?vec3(2.25,1.388,.098):vec3(.999,1.079,.203);
      if(plantType>2.5)tint=mix(vec3(1.08,.805,.259),vec3(1.465,.272,.081),k);
      vec3 autumn=lum*tint*(.86+.52*smoothstep(.24,.9,branchHeight));
      diffuseColor.rgb=mix(leaf,autumn,foliage*.965);
    }else if(season<.5){
      bool blossom=plantType==0.&&k<.735;
      vec3 buds=mix(vec3(1.89,.579,.727),vec3(1.52,1.11,1.24),k);
      vec3 petals=buds*pow(max(.0,lum),.625);
      diffuseColor.rgb=mix(leaf,blossom?petals:leaf*vec3(1.173,1.18,.898),foliage);
    }
   `),s.vertexShader=o+s.vertexShader,s.vertexShader=`uniform float rustle;
`+s.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 root = instanceMatrix[3].xz;
    seedTree=fract(sin(dot(floor(root*37.),vec2(.2324,2.423)))*453.123);
    branchHeight=position.y/10.82;
    if(instanceMatrix[3].y>.06)branchHeight=position.y*.74+.56;
    float phase=rustle*1.15+dot(root,vec2(.28,.16));
    transformed.x+=sin(phase+position.x*.62+position.z*.7)*(.016+sin(1.7*phase)*.009)*smoothstep(.45,6.,position.y);
  `)},r}function Vd(n){let e=[],t=[],i=[],r=[];for(let[o,a,l,c,u,h,f,d]of n){let x=_i(o,a,l),m=_i(wf(h)*c*.5,0,Mf(h)*c*.5),g=_i(-Mf(h)*Mf(f),wf(f),wf(h)*Mf(f)).multiplyScalar(u*.5),p=e.length/3;for(let[S,w]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let _=x.clone().addScaledVector(m,S).addScaledVector(g,w);e.push(_.x,_.y,_.z),i.push((1+S)*.5,(1+w)*.5);let T=d*(1+w*.063);t.push(T,T,T)}r.push(p,p+1,p+2,p+2,p+3,p)}let s=new xt;return s.setAttribute("position",new Xe(e,3)),s.setAttribute("uv",new Xe(i,2)),s.setAttribute("color",new Xe(t,3)),s.setIndex(r),s}function t5(n){let e=[];for(let[i,r,s,o,a,l,c,u]of n.branches){let h=_i(i,s,r),f=_i(o,l,a),d=f.clone().sub(h),x=h.clone().lerp(f,.5),m=new Vt(u,c,d.length()+.018,5,1,!0);m.applyQuaternion(new Sn().setFromUnitVectors(kd,d.normalize())),m.translate(...x.toArray()),e.push(m)}let t=bf(e);return e.forEach(i=>i.dispose()),t}function n5(n,e){let t=[];for(let[i,r,s,o]of n.clusters){let a=o*(e===2?3.04:2.91),l=Qn()*Bd,c=(.59+.46*K4(s/8,1))*(.74+Qn()*.39)*(1-.35*j4(0,1-Q4(i,r)/1.59));t.push([i,s,r,a,a*(e===2?.71:1),l,(Qn()-.5)*1.67,c]),Qn()<.48&&t.push([i,s,r,a*.91,a*.93,l+Nd*.5,(Qn()-.5)*2.78,c])}return Vd(t)}function i5(n){return Vd([[0,n.y,0,n.size,n.size,0,.01,1],[0,n.y,0,n.size,n.size,Nd*.5,.012,1]])}var Or=[],Fd=[],Sa,Mm=_i(-9999,-9999,-9999),r5=new pt({color:6707273});function s5(n,e,t,i,r){let s=new Xn(e,t,i);return s.castShadow=r,s.receiveShadow=!1,s.frustumCulled=!1,s.instanceMatrix.setUsage(vi),s.count=0,s.setColorAt(0,new Me),s.instanceColor.setUsage(vi),n.add(s),Fd.push(s),s}function Gd(){if(Or.length)return;let n=(t,i)=>({geometry:t,material:i});for(let t=0;t<3;t++){let i=e5[t],r=n(i5(i),Ud(at.arbor[t],"#f9fbfd",.285,t)),s=n(t5(i),r5),o=n(n5(i,t),Ud(at.twig,["#e9f3e9","#f4ffe8","#85ccd5"][t],.22,t));Or.push({distant:r,wood:s,close:o})}let e=Vd([[0,0,0,1.42,1.19,0,0,1],[0,.018,0,1.42,1.22,1.57,-.12,.9],[0,-.02,0,1.42,1.23,2.29,.13,.91],[0,.21,0,1.3,1.37,.35,1.55,1]]);Sa=n(e,Ud(at.hedge,"#d2edc7",.29,3))}function Em(n,e){Gd();let t=(i,r)=>s5(n,i.geometry,i.material,r,!0);for(let i of Or)i.distant=t(i.distant,Od.length),i.wood=t(i.wood,124),i.close=t(i.close,124);Sa=t(Sa,zd.length+1)}function Sf(n,e){let t=n.count++;n.setMatrixAt(t,e.mat),n.setColorAt(t,e.tint)}var Sm,wm=0,Ma=_i(),Tm=_i();function Hd(n,e,t,i){ms.value=n;let r=e.position;if(e.getWorldDirection(Ma),Mm.distanceToSquared(r)<4&&t===Sm&&Tm.dot(Ma)>.975&&e.aspect===wm)return;wm=e.aspect,Tm.copy(Ma);let s=wf(Math.min(2.51,.416+Math.atan(Math.tan(.666)*Math.sqrt(1+e.aspect**2))));Sm=t,Mm.copy(r);let o=t?11:i?22:35,a=t?192:316;for(let l of Fd)l.count=0;for(let l of Od){let c=(l.x-r.x)**2+(l.z-r.z)**2;if(c>a*a)continue;let u=5-r.y;if(c>576&&(l.x-r.x)*Ma.x+u*Ma.y+(l.z-r.z)*Ma.z<s*Math.sqrt(c+u*u)-9)continue;let{wood:h,close:f,distant:d}=Or[l.type];c+(r.y-5)**2<o**2&&h.count<100?(Sf(h,l),Sf(f,l)):Sf(d,l)}for(let l of zd)(l.x-r.x)**2+(l.z-r.z)**2<185**2&&Sf(Sa,l);for(let l of Fd)l.count&&(l.instanceMatrix.clearUpdateRanges(),l.instanceColor.clearUpdateRanges(),l.instanceMatrix.addUpdateRange(0,l.count*16),l.instanceColor.addUpdateRange(0,l.count*3),l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0)}var zr=[],qd=new Wn,ti=new qt,{max:cn,min:Dn,sin:Rm,cos:Im,sqrt:Xd,abs:jt,hypot:Tf,random:Tn}=Math,Wd=(n,e,t)=>cn(e,Dn(t,n));function Pm(n,e){let t={group:n,type:e,original:[],parts:[],solid:[],signs:[],meshes:[],box:new Ri,hits:0,fall:-1,rubble:null,limit:e==="pillar"?2:e==="light"||e==="bridge"?0:4};n.section=t,zr.push(t)}function Yd(n,e,t,i,r,s,o,a,l,c,u){let h=Im(l),f=Rm(l),d=s*.5,x=o*.5,m=a*.5;return{geo:n,col:e,x:t,y:i,z:r,hx:d,hy:x,hz:m,a:l,c:h,s:f,m:c,cast:u,round:n.type==="CylinderGeometry",rx:jt(h)*d+jt(f)*m,rz:jt(f)*d+jt(h)*m}}function Dm(n,e,t,i,r,s,o,a,l,c,u,h){let f=n.section,d=Yd(e,new Me(t),i,r,s,o,a,l,c,u,h);f.original.push(d),f.box.expandByPoint(new O(i-d.rx,r-d.hy,s-d.rz)),f.box.expandByPoint(new O(i+d.rx,r+d.hy,s+d.rz))}function Ef(n,e){var t;(t=n.section)==null||t.signs.push(e)}function Zd(n){n&&(n.removeFromParent(),n.dispose())}function o5(n){let e=cn(n.hx,n.hy,n.hz),t=n.hx+n.hy+n.hz-e-Dn(n.hx,n.hy,n.hz);return t>=.38||e>=1.75?0:t>=.105&&e>.42?1:2}function Lm(n){for(let t of n.meshes)Zd(t);n.meshes.length=0;let e=new Map;for(let t of n.parts){let i=t.geo.id*2048+t.m.id*2+Number(t.cast);e.has(i)||e.set(i,[]),e.get(i).push(t)}for(let t of e.values()){let i=0,r=0;for(let a of t)a.lod=o5(a),a.lod===0&&i++,a.lod<2&&r++;t.sort((a,l)=>a.lod-l.lod);let s=t[0],o=new Xn(s.geo,s.m,t.length);for(let a=0;a<t.length;a++){let l=t[a];ti.position.set(l.x,l.y,l.z),ti.rotation.set(0,-l.a,0),ti.scale.set(l.hx*2,l.hy*2,l.hz*2),ti.updateMatrix(),o.setMatrixAt(a,ti.matrix),o.setColorAt(a,l.col)}o.counts=[t.length,r,i],o.cells=t,o.castShadow=s.cast,o.receiveShadow=!0,o.computeBoundingSphere(),n.group.add(o),n.meshes.push(o)}n.solid=n.parts.filter(t=>t.hx>=.125&&t.hz>=.125&&(t.hy>.11||t.hx>1&&t.hz>1))}function $d(n=!1){for(let e of zr)!n&&!e.hits||(e.parts=e.original,e.hits=0,e.fall=-1,e.group.visible=!0,e.group.position.setScalar(0),e.group.scale.setScalar(1),e.signs.forEach(t=>t.visible=!0),Zd(e.rubble),e.rubble=null,n&&e.limit>=4&&(e.box.max.y<19?e.limit=3:e.box.max.z-e.box.min.z>155&&(e.limit=5)),Lm(e))}function a5(n,e,t,i,r){let{min:s,max:o}=n.box;return e<s.x-r||e>o.x+r||i<s.z-r||i>o.z+r||t<s.y-r||t>o.y+r}function l5(n,e,t,i){let r=jt(e-n.x)-n.rx,s=jt(t-n.y)-n.hy,o=jt(i-n.z)-n.rz;return n.round?(r=Tf(e-n.x,i-n.z)-n.hx,o=0):n.a!==0&&(r=jt((e-n.x)*n.c+(i-n.z)*n.s)-n.hx,o=jt((i-n.z)*n.c-(e-n.x)*n.s)-n.hz),r=cn(0,r),s=cn(0,s),o=cn(0,o),r*r+s*s+o*o}function c5(n,e,t,i){let r=n.x-t.x,s=n.z-t.z,o=n.y-t.y,a=e.y||1e-12,l=(-t.hy-o)/a,c=(t.hy-o)/a,u=cn(0,Dn(l,c)),h=Dn(i,cn(l,c));if(u>h)return 1/0;if(t.round){let f=e.x*e.x+e.z*e.z+1e-22,d=r*e.x+s*e.z,x=d*d-f*(r*r+s*s-t.hx*t.hx);if(x<0)return 1/0;let m=Xd(x);u=cn(u,(-d-m)/f),h=Dn(h,(-d+m)/f)}else{let f=r*t.c+s*t.s,d=s*t.c-r*t.s,x=e.x*t.c+e.z*t.s||1e-12,m=e.z*t.c-e.x*t.s||1e-12;if(l=(-t.hx-f)/x,c=(t.hx-f)/x,u=cn(u,Dn(l,c)),h=Dn(h,cn(l,c)),u>h)return 1/0;l=(-t.hz-d)/m,c=(t.hz-d)/m,u=cn(u,Dn(l,c)),h=Dn(h,cn(l,c))}return h>=u?u:1/0}var Am=new $s,Cm=new O;function Um(n,e,t){let i=e.y<-1e-5?Dn(t,cn(.01,-n.y/e.y)):t,r=null,s=null;Am.set(n,e);for(let o of zr)if(!(o.fall>=0||!o.parts.length)&&!(!o.box.containsPoint(n)&&(!Am.intersectBox(o.box,Cm)||Cm.distanceToSquared(n)>i*i)))for(let a of o.parts){let l=c5(n,e,a,i);l<i&&(r=o,s=a,i=l)}return{len:i,b:r,part:s,point:n.clone().addScaledVector(e,i)}}function Fm(n,e,t,i,r){let s=e.x,o=e.y,a=e.z,l=l5(n,s,o,a);if(l>(t+1.3)*(t+1.3)){i.push(n);return}let c=n.x-s,u=n.y-o,h=n.z-a,f=Xd(c*c+u*u+h*h),d=Tf(n.hx,n.hy,n.hz),x=cn(n.hx,n.hy,n.hz);if(f+d<t-.3||x<.92&&f<t+.5*Tn()){r.push(n);return}let m=(g,p,S,w,_,T)=>Fm(Yd(qd,n.col,g,p,S,w*2,_*2,T*2,n.a,n.m,n.cast),e,t,i,r);if(n.round&&n.hx>1.5){let g=Math.ceil(n.hz*1.45);for(let p=0;p<g;p++){let S=(p+.5)*2/g-1;m(n.x,n.y,n.z+S*n.hz,n.hx*Xd(1-S*S),n.hy,n.hz/g)}}else if(x>=.92&&l<(t+.9)*(t+.9))for(let g of[-.5,.5])x===n.hy?m(n.x,n.y+g*n.hy,n.z,n.hx,n.hy*.5,n.hz):x===n.hx?m(n.x+n.c*g*n.hx,n.y,n.z+n.s*g*n.hx,n.hx*.5,n.hy,n.hz):m(n.x-n.s*g*n.hz,n.y,n.z+n.c*g*n.hz,n.hx,n.hy,n.hz*.5);else if(l<(t+.9)*(t+.9)){let g=new Me(2694438);i.push(Bo(Oi({},n),{col:n.col.clone().lerp(g,.61+.3*Tn()),cast:!0}))}else i.push(n)}function Nm(n){let{point:e,b:t}=n,i=[];if(!t||t.fall>=0||t.type==="bridge")return{debris:i,count:0,breaks:!1};let r=t.type==="light"?3.4:t.type==="pillar"?3.6:7.2,s=[];for(let l of t.parts)jt(e.x-l.x)>l.rx+r+1.4||jt(e.z-l.z)>l.rz+r+1.4||jt(e.y-l.y)>l.hy+r+1.4?s.push(l):Fm(l,e,r,s,i);if(!i.length)return{debris:i,count:0,breaks:!1};for(let l of t.signs)l.position.distanceTo(e)<r+l.scale.x*.51&&(l.visible=!1);t.parts=s,t.hits++;let o=t.limit>0&&t.hits>=t.limit;o&&f5(t),Lm(t),o&&(t.fall=0,t.impact=e.clone(),h5(t));let a=0;for(let l of i)a+=cn(1,Math.round(l.hx*l.hy*l.hz*1.3));return{debris:i,count:a,breaks:o}}function u5(n){n.group.visible=!1;let e=n.original.filter(r=>r.hy>1.3&&r.hx>.4&&r.hz>.4);if(!e.length)return;let t=Dn(750,120+e.length*10),i=new Xn(qd,e[0].m,t);for(let r=0;r<t;r++){let s=e[Math.floor(Tn()*e.length)],o=(Tn()*2-1)*(s.hx+.9),a=(Tn()*2-1)*(s.hz+.9);ti.position.set(s.x+s.c*o-s.s*a,.15+Tn()*.37,s.z+s.s*o+s.c*a),ti.scale.set(.6+Tn()*2.65,.25+Tn()*.61,.52+Tn()*1.12),ti.rotation.set((Tn()-.5)*.83,Tn()*6,(Tn()-.5)*.65),ti.updateMatrix(),i.setMatrixAt(r,ti.matrix),i.setColorAt(r,s.col.clone().multiplyScalar(.28+Tn()*.54))}i.receiveShadow=!0,i.castShadow=!0,i.computeBoundingSphere(),n.rubble=i,n.group.parent.add(i)}function f5(n){let e=[];for(let t of n.parts){if(t.round||cn(t.hx,t.hy,t.hz)<3){e.push(t);continue}let i=Math.ceil(t.hx/2.7),r=Math.ceil(t.hy/2.1),s=Math.ceil(t.hz/2.7);for(let o=0;o<i;o++)for(let a=0;a<r;a++)for(let l=0;l<s;l++){let c=t.hx*((o+.5)*2/i-1),u=t.hz*((l+.5)*2/s-1);e.push(Yd(qd,t.col,t.x+t.c*c-t.s*u,t.y+t.hy*((a+.5)*2/r-1),t.z+t.s*c+t.c*u,t.hx*2/i,t.hy*2/r,t.hz*2/s,t.a,t.m,t.cast))}}n.parts=e}function h5(n){for(let e of n.signs)e.visible=!1;for(let e of n.meshes)e.frustumCulled=!1,e.scatter=e.cells.map(t=>{let i=t.x-n.impact.x,r=t.z-n.impact.z,s=Tf(i,r),o=.026+.32*Dn(s/64,1)+Tn()*.1,a=.38+Tn()*1.32;return{delay:o,v:1/(1-o),x:a*(.5-Tn()+i/(s+1)),z:a*(.5-Tn()+r/(s+1)),w:1.9*(Tn()-.5)}})}function Bm(){for(let n of zr)if(!(n.fall<=0||n.fall>=1))for(let e of n.meshes){for(let t=0;t<e.count;t++){let i=e.cells[t],r=e.scatter[t],s=(n.fall-r.delay)*r.v;if(s<=0)continue;let o=s*s,a=o*6+s*.46,l=i.y+s*.38-o*(n.box.max.y+4);ti.position.set(i.x+r.x*a,cn(.21,l),i.z+r.z*a),ti.rotation.set(o*r.w*2,-i.a+o*r.x*.51,r.z*s*.76);let c=l<.21?cn(.012,.13*(1-s)):1;ti.scale.set(i.hx*2*(.83+.17*c),i.hy*2*c,i.hz*2*(.83+.17*c)),ti.updateMatrix(),e.setMatrixAt(t,ti.matrix)}e.instanceMatrix.needsUpdate=!0}}function Om(n,e){let t=!1;for(let i of zr)if(i.fall>=0&&i.fall<1){let r=i.fall=Dn(i.fall+n*.73,1);if(i.group.position.x=.18*Rm(r*36)*(1-r),i.group.position.z=.15*Im(r*31)*(1-r),e(i,r),r===1){u5(i),t=!0;for(let s of i.meshes)Zd(s);i.meshes.length=0,i.parts=[],i.solid=[]}}return t}function zm(n,e,t){let s=0,o=300,a=jt(n.x-182)-25.5,l=Dn(jt(n.z+21),jt(n.z-17));a>=-.15&&a<=8&&l<=7.84&&(s=1.46*(1-cn(0,a)/8)+(l>5?.163:0));for(let u=0;u<2;u++)for(let h of zr)if(!(h.fall>=0||a5(h,n.x,n.y+1,n.z,2.6)))for(let f of h.solid){let d=f.y+f.hy,x=f.y-f.hy;if(d<n.y-.5||x>n.y+2.08+.6||jt(n.x-f.x)>f.rx+.48||jt(n.z-f.z)>f.rz+.48)continue;let m=(n.x-f.x)*f.c+(n.z-f.z)*f.s,g=(n.z-f.z)*f.c-(n.x-f.x)*f.s;if(f.round?m*m+g*g>(f.hx+.48)**2:jt(m)>=f.hx+.48||jt(g)>=f.hz+.48)continue;if(e>=d-.62&&t<=.01||e>=d-.01){s=cn(s,d);continue}if(e+2.08<=x+.04){o=Dn(o,x-2.08);continue}if(n.y>=d||n.y+2.08<x)continue;let S=0,w=0;if(f.round){let _=Tf(m,g)||.001;S=(m||.001)*((f.hx+.48)/_-1),w=g*((f.hx+.48)/_-1)}else f.hx-jt(m)<f.hz-jt(g)?S=(m>=0?1:-1)*(f.hx+.48-jt(m)):w=(g>=0?1:-1)*(f.hz+.48-jt(g));n.x+=S*f.c-w*f.s,n.z+=w*f.c+S*f.s}let c=n.y<=s+.005;return n.y=Wd(n.y,s,Dn(o,74)),n.x=Wd(n.x,-611,420),n.z=Wd(n.z,-516,650),{ground:c,head:n.y>=Dn(o,74)-.005}}var d5=n=>document.querySelector(n);var ze=Math.PI,qi=2*ze,Re=Math.sin,Ge=Math.cos,km=867513,lt=()=>(km=1664525*km+1013904223>>>0)/4294967296,wa=n=>n[Math.floor(lt()*n.length)],ht=new Ar,$e=new on(65,innerWidth/innerHeight,.12,565),Mt=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Jd=d5("#map"),Wm={antialias:!Mt&&!window.__lite,powerPreference:window.__lite?"default":"high-performance"},Xm=Jd.getContext("webgl2",Wm)||Jd.getContext("webgl2");if(!Xm)throw Error("WEBGL2_UNAVAILABLE");var St=new vf(Oi({canvas:Jd,context:Xm},Wm));St.setPixelRatio(1);St.setSize(innerWidth,innerHeight,!1);St.shadowMap.enabled=!0;St.shadowMap.type=Al;St.shadowMap.autoUpdate=!1;St.shadowMap.needsUpdate=!0;var un=new Pr(15397887,14206911,1.47),Yt=new Ii(16772566,3.12);Yt.castShadow=!0;var ar=new O(136,197,103);Yt.position.copy(ar);Object.assign(Yt.shadow.camera,{left:-104,right:104,top:104,bottom:-104,near:5,far:550});Yt.shadow.mapSize.setScalar(Mt?1024:2048);Yt.shadow.normalBias=.055;Yt.shadow.bias=-12e-5;Yt.shadow.radius=2.05;ht.add(Yt,Yt.target,un);ht.background=new Me(12313338);ht.fog=new Js(13362164,88,365);var Af=new Wn,p5=new Vt(.5,.5,1,9),Vm=new js(.5,1,9),Gm=new Cr(.5,0),Hm=new ca(.5,0),gs=new wn(1,1),mt=new pt,kr=new pt,fo=new pt,Cf=new pt,co=new pt,Yn=new pt,Qe=new pt,kl=new pt,Le=new pn({specular:8949911,shininess:62}),uo=new nn;ht.add(uo);var yi=new Vt(.5,.5,1,64),Rf=new pt,bi=1410,Vl=new dn;Vl.colorSpace=Jt;Vl.anisotropy=Mt?4:8;var Ta=new rt(new wn(bi,bi),new pt({map:Vl})),Ea,xn=0;function qm(){if(Ea)return;function n(M,R="block"){i=new nn,i.name=M,uo.add(i),R!=="scenery"&&Pm(i,R)}let e=new Map,t=new qt,i=uo;function r(M,R,b,v,y,P,k,G,re=0,L=mt,j=!0,K=null){if(i.section){Dm(i,M,R,b,v,y,P,k,G,re,L,j);return}let he=i.name==="单车"?38:110,Z=[M.id,L.id,i.id,j,Math.floor(b/he),Math.floor(y/he)].join(" ");e.has(Z)||e.set(Z,{geo:M,m:L,group:i,cast:j,arr:[]}),t.position.set(b,v,y),t.scale.set(P,k,G),t.rotation.set(0,-re,0),K&&t.quaternion.copy(K),t.updateMatrix(),e.get(Z).arr.push([t.matrix.clone(),new Me(R)])}function s(){for(let{geo:M,m:R,group:b,cast:v,arr:y}of e.values()){let P=new Xn(M,R,y.length);y.forEach(([k,G],re)=>{P.setMatrixAt(re,k),P.setColorAt(re,G)}),P.castShadow=v,P.receiveShadow=!0,P.computeBoundingSphere(),P.userData.viewLimit=b.name==="单车"?89:b.name==="座椅"?114:M===Gm||M===Vm?66:M===rn?141:1/0,b.add(P)}e.clear()}let o=(...M)=>r(Af,...M),a=(M,R,b,v,y,P,k=y,G=mt,re=!0)=>r(p5,M,R,b,v,y,P,k,0,G,re);function l(M,R,b,v,y,P,k,G,re=mt,L=!0){o(M,(R+v)/2,P,(b+y)/2,Math.hypot(v-R,y-b)+.06,G,k,Math.atan2(y-b,v-R),re,L)}function c(M,R,b,v,y){return[M+v*Ge(b)-y*Re(b),R+v*Re(b)+y*Ge(b)]}function u(M,R,b,v,y,P,k,G="#ffe17b",re="serif"){let L=document.createElement("canvas");L.width=M.length===1?160:M.length===4?440:1024,L.height=160;let j=L.getContext("2d");j.textAlign="center",j.textBaseline="middle",j.font="bold 119px "+re,j.shadowColor="#311905cc",j.shadowOffsetX=3,j.shadowOffsetY=4,j.shadowBlur=3,j.fillStyle=G,j.fillText(M,L.width/2,86,L.width-10);let K=new It({map:new gi(L),transparent:!0,depthWrite:!1,side:vt});K.map.colorSpace=Jt;let he=new rt(gs,K);return he.position.set(R,b,v),he.scale.set(y,P,1),he.rotation.y=k,i.add(he),Ef(i,he),he}let h=document.createElement("canvas"),f=null;for(let M of window.__lite?[1024,768,512]:Mt?[1536,1024,512]:[4096,2048,1024,512])try{if(h.width=h.height=M,f=h.getContext("2d",{willReadFrequently:!0}),f&&(f.fillRect(0,0,1,1),f.getImageData(0,0,1,1).data[3])){xn=M;break}}catch(R){}if(!xn)throw Error("CANVAS_BUDGET");let d=xn/bi;Ea=new Uint8Array(xn*xn/8),f.translate(xn/2,xn/2),f.scale(d,d),f.lineJoin="round",f.lineCap="round";function x(M,R,b=0,v=!1){f.beginPath(),M.forEach(([y,P],k)=>k?f.lineTo(y,P):f.moveTo(y,P)),v&&f.closePath(),b?(f.lineWidth=b,f.strokeStyle=R,f.stroke()):(f.fillStyle=R,f.fill())}function m(M,R,b,v,y,P=0){f.save(),f.translate(M,R),f.rotate(P),f.fillStyle=y,f.fillRect(-b/2,-v/2,b,v),f.restore()}function g(M,R,b,v,y=0,P=0,k=qi){f.beginPath(),f.arc(M,R,b,P,k),y?(f.strokeStyle=v,f.lineWidth=y,f.stroke()):(f.fillStyle=v,f.fill())}function p(M,R,b,v){let y=f.createRadialGradient(M,R,.2,M,R,b);y.addColorStop(0,v),y.addColorStop(1,"rgba(42,72,46,0)"),g(M,R,b,y)}let S="#93c66c",w="#e3d9c8",_="#d7ad94",T="#828c99",D="#f7ead8";m(0,0,bi,bi,S);for(let M=0;M<(xn<2048?1200:5700);M++)p(lt()*bi-bi/2,lt()*bi-bi/2,8+28*lt(),wa(["#cbe78455","#448c6335","#e8d56a30","#479a621f"]));for(let M=0;M<(xn<2048?18500:155e3);M++){let R=lt()*bi-bi/2,b=lt()*bi-bi/2;m(R,b,.2+lt()*.66,.45,wa(["#ffffff24","#33662222"]))}function N(){let M=zl[114769429],R=zl[300596212];for(let b of[M,R,zl[114769421]]){x(b,_,8,!0),x(b,"#faf3d8",2,!0),x(b,"#449c9c"),f.save(),f.clip();for(let v=0;v<2500;v++){let y=lt()*390-65,P=lt()*830-400;m(y,P,lt()*8+.8,.2+lt()*.24,wa(["#9de8dd74","#c6f4e798","#245e7a50","#29759545"]))}f.restore()}x([[166,127],[192,131]],"#449c9c",10)}N();function F(M,R=8,b=!1){x(M,_,R+6),x(M,D,R+1.4),x(M,T,R),b&&(f.setLineDash([3.6,4]),x(M,"#fbf3d9",.29),f.setLineDash([]))}for(let M of[314823421,314823425,314823426,314823427,314823429,314823430,314823431,314823432,314823433,314823428,384966597,384966602])F(zl[M],7);F([[129,-304],[130,108],[127,128],[115,139],[78,143],[40,137],[20,141],[-19,159],[-83,214],[-181,298]],7,!0),F([[-360,3],[-427,3]],7),F([[314,-426],[344,-301],[357,-202],[385,21],[406,218],[440,410]],28,!0);for(let M of[-1,1])F([[-143,115*M],[-155,92*M],[-168,64*M],[-177,32*M],[-180,0]],13,!0),F([[0,0],[-144,M*115],[-353,M*297]],M===1?10:7,!0);F([[-144,-115],[-116,-144],[-88,-164],[-60,-176],[-32,-182],[-5,-184]],12,!0),F([[-144,-115],[-356,-105]],6);for(let M of[-13,7])F([[M,0],[M,-416]],8,!0);for(let M of[-21,17])F([[0,M],[385,M]],10,!0);for(let M of[-1,1]){let R=M*115;g(-143,R,14.8,T),g(-143,R,7,w),g(-143,R,6,"#78a444"),g(-143,R,4,"#e9925b")}for(let M of[-21,17])for(let R=0;R<9;R++)m(72,M-4+R,3.3,.45,"#f5f0dc"),m(136,M-4+R,3.3,.45,"#f5f0dc");for(let M of[-13,7])m(M,-304,8,19,T),m(M,-304,20,7,T);for(let M of[-176,-257,-335,129])m(M,-304,17,7,T);m(-181,0,13,20,T),m(-13,-185,9,26,T);let C='"STKaiti","Kaiti SC","KaiTi","Songti SC","SimSun",serif';function A(){n("体育场与球场","light");let M=-265,R=0;m(M,R,146,218,w),m(M,R,138,210,"#79ae76");function b(v,y,P){f.beginPath(),f.arc(M,R-45,v,ze,2*ze),f.arc(M,R+45,v,0,ze),f.closePath(),P?(f.lineWidth=P,f.strokeStyle=y,f.stroke()):(f.fillStyle=y,f.fill())}b(53,"#6aabc6"),b(48,"#4190c2");for(let v=0;v<=8;v++)b(36+v*1.45,"#cfedf1",.19);b(35.6,"#d9826e");for(let v=0;v<14;v++)m(M,R-48.75+v*7.5,68,7.5,v%2?"#72ab65":"#87bc6b");f.strokeStyle="#f8fcdb",f.lineWidth=.36,f.strokeRect(M-33,R-51,66,102),m(M,R,66,.35,"#f8fcdb"),g(M,R,9,"#f8fcdb",.36),g(M,R,.6,"#fff");for(let v of[-1,1]){f.strokeRect(M-20,R+v*51,40,-v*16),f.strokeRect(M-9,R+v*51,18,-v*5),g(M,v*40,.44,"#fff"),l("#fff",M-4,51*v,M+4,51*v,2.65,.22,.25);for(let y of[-4,4])o("#fff",M+y,1.35,51*v,.2,2.7,.2)}for(let v=0;v<11;v++){let y=-318-v*1.22,P=(v+1)*.699;o("#c4c5c3",y,P*.5,0,1.235,P,97,0,Qe);for(let k of[-1,1])for(let G=0;G<3;G++){let re=k*(G*13.135+15.846),L=G%2?"#e6a537":"#2769a2";o("#345267",y+.051,P+.166,re,.629,.267,11.855,0,Le);for(let j=0;j<16;j++){let K=re+(j-7.5)*.744;o(L,y+.046,P+.322,K,.506,.133,.68,0,mt,!1),o(L,y-.211,P+.536,K,.093,.501,.688,0,mt,!1)}}}for(let v of[-20,-10,0,10,20]){a("#737f8b",-330,7.06,v,.58,14.12,.58,Le),o("#67757e",-322,14.459,v,22.53,.438,.282,0,Le);for(let y=0;y<4;y++)o("#8d9ba6",-328.71+y*4.807,14.879,v,.168,.624,.21,0,Le)}for(let v=0;v<12;v++){let y=-333.38+v*1.87,P=15.281+.68*Re(v*ze/10);o("#c8d1d9",y,P,0,1.902,.473,44.579,0,Yn)}for(let v of[-22.361,22.361])o("#7a8b96",-323.294,15.049,v,22.553,.739,.18,0,Le);o("#bdc8cf",-312.01,14.773,0,.638,.851,44.859,0,Yn),o("#923924",-319.144,3.698,0,3.52,7.441,18.391),o("#8b9393",-317.334,.394,0,.419,.792,18.47,0,Qe),o("#d8e0df",-317.087,7.423,0,1.198,.397,18.817,0,Le),o("#1f3848",-317.263,4.936,0,.325,2.387,15.77,0,Le);for(let v=0;v<4;v++)u("体育中心"[v],-317.054,5.03,(1.5-v)*2.084,1.55,1.62,ze/2,"#fff5ce",C);et(-317.17,0,-ze/2,.16,6.958,3.273,6);for(let v of[-40,-27,27,40]){a("#919ea7",-332,10.11,v,.466,20.163,.466,Le),o("#3c4d5a",-332,19.233,v,.361,2.147,4.192);for(let y=0;y<5;y++)for(let P=0;P<2;P++)o("#dfebeb",-331.714,18.723+P*.975,v+(y-2)*.794,.342,.772,.638,0,fo,!1)}for(let v=0;v<4;v++)o("#728795",-332,8.141+v*.326,0,.1,.082,97.25,0,Le,!1);for(let v=0;v<=28;v++)o("#798a99",-332,8.517,v*3.46-48.44,.093,1.653,.088,0,Le,!1);for(let v of[-1,1]){for(let y=0;y<=8;y++)o("#ebebe6",-265,.24+y*.292,v*53.13,7.94,.022,.028,0,mt,!1);for(let y=-11;y<=11;y++)o("#ebebe6",-265+.358*y,1.312,v*53.13,.022,2.635,.027,0,mt,!1);o("#d3d5d5",-265,2.541,v*53.13,7.996,.127,.128);for(let y of[-4,4])o("#bbbfbc",-265+y,1.277,v*53.13,.124,2.573,.125),o("#bbbfbc",-265+y,2.577,v*52.03,.128,.127,2.07)}for(let v of[-322,-290,-258,-226])for(let y of[-140,-173])if(!(v===-226&&y===-173)){m(v,y,31,33,"#83b5a6"),m(v,y,17,29,"#d58476"),f.strokeStyle="white",f.lineWidth=.24,f.strokeRect(v-7.5,y-14,15,28),m(v,y,15,.23,"white"),g(v,y,2,"white",.22);for(let P of[-1,1])g(v,y+P*12,6,"#fff",.24,P>0?ze:0,P>0?qi:ze),o("#556975",v,1.8,y+P*14,.22,3.6,.22),o("white",v,3.55,y+P*13.8,2,1.1,.15)}}A();let B="#a75034",V="#823e28",$="#b9c6ce",ee="#dbc6b1",H="#36688a",W="#f9f1dd",oe=new wn(1,1).translate(0,0,.5),Y=["#20405c","#475661","#254f83","#234965","#54758b","#384b62"];function Q(M,R,b,v,y=4,P=0,k={}){var j;let G=k.height||y*4.1+1,re=k.color||B;function L(K,he,Z,se,ne,ce,Se,Fe=mt,Ct=!0){let[wt,sn]=c(M,R,P,he,Z);o(K,wt,se,sn,ne,Se,ce,P,Fe,Ct)}if(f.save(),f.translate(M,R),f.rotate(P),f.shadowColor="rgba(35,45,30,.39)",f.shadowBlur=27,m(0,0,b+6,v+6,k.pave||_),m(0,0,b,v,"#665643"),f.restore(),L(re,0,0,G/2,b,v,G),L("#8e7669",0,0,.69,b+.38,v+.38,1.38),L($,0,0,G-.42,b+.34,v+.34,.4),L(k.top||ee,0,0,G,b-.6,v-.6,.1),!k.low)for(let K of[-1,1])L(re,0,K*(v/2-.24),G+.3,b,.5,.76),k.bare||L(re,K*(b/2-.24),0,G+.3,.5,v,.76),L("#f4ded0",0,K*(v/2-.22),G+.7,b,.55,.12),k.bare||L("#f4ded0",K*(b/2-.22),0,G+.7,.54,v,.12);if(b>26&&v>10&&!k.bare){L("#b19c89",b*.27,0,G+.63,6,4.3,1.2),L("#eee4da",b*.27,0,G+1.35,6.25,4.5,.26);for(let K=0;K<Math.floor(b/21);K++)L("#bca99b",-b*.38+9*K,-v*.24,G+.34,2.2,2,.68),L("#eee6da",-b*.38+9*K,-v*.24,G+.76,2.36,2.14,.18)}for(let K=0;K<4;K++){let ce=function(Ct,wt,sn,Qt,Dt,Rt,Rn,oi=mt){if(oi===co||oi===Cf){let[en,zn]=c(M,R,P,Z?he*(ne+Rn):wt,Z?wt:he*(ne+Rn)),bn=P+(Z?-he*ze/2:he===1?0:ze);r(oe,Ct,en,sn,zn,Qt,Dt,Rt,bn,oi,!1);return}Z?L(Ct,he*(ne+Rn),wt,sn,Rt,Qt,Dt,oi,!1):L(Ct,wt,he*(ne+Rn),sn,Qt,Rt,Dt,oi,!1)};if((j=k.skip)!=null&&j.includes(K))continue;let he=K>1?-1:1,Z=K%2,se=Z?v:b,ne=(Z?b:v)*.5,Se=Math.max(1,Math.floor((se-1)/(k.dorm?3.2:4.25))),Fe=(se-1)/Se;for(let Ct=0;Ct<Se;Ct++){let wt=Fe*(Ct-(Se-1)/2),sn=k.ribbon&&!Z;sn&&Ct%3===0&&ce(V,wt-Fe*.48,G/2,.7,G,.58,.11);for(let Qt=0;Qt<y;Qt++){let Dt=(G-1.1)*(Qt+.53)/y+.44;if(k.title&&Qt===y-1)continue;let Rt=Fe*(sn?.85:k.dorm?.68:.57),Rn=k.dorm?1.94:2.37;ce(wa(Y),wt,Dt,Rt,Rn,.16,.053,lt()<.34?Cf:co),ce(k.dorm?"#f2e8d4":"#f3cfac",wt,Dt-Rn*.5,Rt+.24,.16,.39,.14),k.dorm||(ce("#a1b1ab",wt,Dt+.44,Rt,.1,.16,.08),ce("#a1b1ab",wt,Dt,.085,Rn,.17,.093))}}}return G}function fe(M,R,b,v,y,P,k){return Q((M+b)/2,(R+v)/2,Math.hypot(b-M,v-R)+1.3,y,P,Math.atan2(v-R,b-M),k)}function xe(M,R,b,v,y,P=.7){function k(re,L,j,K,he,Z,se,ne=mt){let[ce,Se]=c(M,R,y,L,j);o(re,ce,K,Se,he,Z,se,y,ne,!1)}k(H,0,0,v/2+P,b,v,.84,kr);let G=Math.round(b/1.83);for(let re=0;re<=G;re++)k("#c5d4d0",b*(re/G-.5),.48,v/2+P,re%3?.11:.29,v,.27);for(let re=0;re<=Math.floor(v/2);re++)k("#c1cdd0",0,.51,P+re*2,b,.11,.21);k($,0,.4,v+P,b+.58,.43,1.4)}let ye=new Vt(.5,.5,1,64);function Oe(M,R,b,v,y,P,k,G,re,L=0,j=mt){let K=new rt(Af,j.clone());return K.material.color.set(M),K.material.onBeforeCompile=(he,Z)=>j.onBeforeCompile(he,Z),K.material.customProgramCacheKey=()=>j.customProgramCacheKey(),K.position.set(R,b,v),K.scale.set(y,P,k),K.rotation.order="YXZ",K.rotation.set(G,L,re),K.receiveShadow=!0,i.add(K),Ef(i,K),K}function ke(M,R,b,v,y,P=44){let k=(G,re,L,j,K,he=!0)=>r(ye,G,M,L,R,re*2,j,re*2,0,K,he);k(H,b,v+y*.5,y,kr);for(let G=0;G<Math.ceil(y/3.8);G++){let re=v+y-G*3.8;k("#536b75",b+.078,re-.089,.2,Le,!1),k("#c1cbd2",b+.14,re+.005,.119,Le,!1)}for(let G=0;G<P;G++){let re=qi*G/P,L=M+b*Ge(re),j=R+b*Re(re);o("#8b9fa8",L,v+y*.5,j,.38,y,.235,re,Le,!1),G%2===0&&o("#d5dadd",L+.118*Ge(re),v+y*.696,j+.118*Re(re),.37,y*.585,.3,re,Yn,!1)}k("#718690",b+.2,v+y+.035,.235,Le,!1),k("#dce2e4",b+.32,v+y+.215,.171,Le)}function et(M,R,b,v,y,P,k=4){let G=(L,j,K,he,Z,se,ne,ce=Le)=>{let[Se,Fe]=c(M,R,b,j,K);o(L,Se,he+v,Fe,Z,ne,se,b,ce,!1)};G("#293744",0,-.12,P*.5,y+.32,.58,P,mt),G("#244157",0,.186,P*.5,y,.14,P-.05,kr);let re=y/k;for(let L=0;L<=k;L++)G("#b7c6cb",L*re-y/2,.293,P*.5,L%2?.056:.132,.1,P);for(let L=0;L<k;L++){let j=re*(L+.5)-y/2;G("#70818a",j,.302,.174,re,.11,.27),G("#b6c9cd",j+(L%2?-1:1)*(re*.5-.168),.421,1.23,.04,.074,.72),G("#cc4a37",j,.36,1.52,re-.109,.044,.078,mt)}for(let L of[P-.053,P*.81,.043])G("#acbbc1",0,.289,L,y+.13,.14,.094)}function ue(){let M=document.createElement("canvas");M.width=M.height=256;let R=M.getContext("2d");R.translate(128,128),R.strokeStyle="#b88a47",R.lineWidth=6;for(let y of[108,88])R.beginPath(),R.arc(0,0,y,0,qi),R.stroke();R.fillStyle="#bb9149",R.textAlign="center",R.font="bold 21px serif",R.fillText("1  9  4  6",0,63);for(let y of[-1,1])R.save(),R.scale(y,1),R.beginPath(),R.moveTo(4,27),R.quadraticCurveTo(27,12,65,17),R.lineTo(65,-35),R.quadraticCurveTo(25,-41,4,-25),R.closePath(),R.fill(),R.beginPath(),R.moveTo(4,36),R.quadraticCurveTo(31,20,72,25),R.stroke(),R.restore();let b=new gi(M);b.colorSpace=Jt;let v=new rt(gs,new It({map:b,transparent:!0,depthWrite:!1}));v.rotation.order="YXZ",v.rotation.y=ze/2,v.rotation.x=-1.225,v.position.set(-73.31,4.163,0),v.scale.set(4.12,4.66,1),i.add(v),Ef(i,v)}function pe(){n("逸夫图书馆"),x([[-67,-38],[-84,-59],[-134,-56],[-155,-33],[-155,33],[-134,56],[-84,59],[-67,38]],_);let M=(b,v)=>[b*Ge(v),b*Re(v)];for(let b=-4;b<4;b++){let[v,y]=M(94,b*.132),[P,k]=M(94,(b+1)*.132);fe(-v,y,-P,k,18,5,{bare:!0,skip:[1,3],height:22,color:"#93432f",title:b===-1||b===0})}Q(-114,0,79,33,5,ze/2,{height:21.96,skip:[2],low:!0}),Q(-134,0,62,16,5,ze/2,{height:22.23});for(let b of[-1,1])fe(-93,44*b,-126,34*b,15,5,{height:21.92,bare:!0});ke(-97,0,12.32,21.84,8.22,52);for(let b=0;b<6;b++){let v=25.94+b*.014;r(ye,b===5?"#88989e":"#ced5da",-97,29.83+b*.472,0,v,.135,v,0,Le,!1)}for(let b=0;b<42;b++){let v=b*qi/42;a("#7d919c",-97+12.8*Ge(v),30.98,12.8*Re(v),.109,2.7,.109,Le,!1)}r(ye,"#435963",-97,29.9,0,24.04,.379,24.04,0,Yn);let R="#b8b9b4";for(let b=0;b<17;b++){let v=-64-b*.82;o(R,v,.18+b*.134,0,.932,.36+b*.27,37,0,Qe),o("#d3d2cb",v+.392,.32+b*.27,0,.16,.081,37,0,Qe,!1);for(let y of[-1,1])o("#e3e0d6",v,.61+b*.27,y*18.53,.93,1.17,.59,0,Qe)}o("#cbc9c4",-80.49,2.325,0,6.1,4.65,37,0,Qe);for(let b of[-1,1]){let v=18.5*b;for(let y=0;y<9;y++)a("#9caab2",-64-y*1.64,1.42+y*.54,v,.096,.826,.096,Le,!1);for(let y of[0,.46])Oe("#e2e4e5",-70.56,3.94-y,v,13.96,.079,.076,0,-.318,0,Le);for(let y=0;y<4;y++)o("#bcbcb8",-68.75-y*2.31,1.39+y*.724,b*3.23,2.43,1.42,.39,0,Qe)}for(let b=-3;b<3;b++){let v=(b+.5)*.114;if(o("#214057",-83*Ge(v),8.7,83*Re(v),10,16,5.8,ze/2-v,kr),xe(-80*Ge(v),80*Re(v),9.21,11.41,-ze/2-v,4.25),b===-3||b===2){o("#773c31",-78.9*Ge(v),2.14,78.9*Re(v),9.32,4.28,1.2,-ze/2-v);for(let y=-1;y<=1;y++){let P=v+y*.034;o("#233b41",-78.1*Ge(P),2.13,78.1*Re(P),1.4,1.5,.23,-ze/2-P,co,!1)}}}for(let b=-2;b<=2;b++){let v=b*.067;et(-78.44*Ge(v),78.44*Re(v),-ze/2-v,4.65,5.104,2.94)}for(let b=0;b<17;b++)for(let v=-1;v<=1;v++){let y=v*.118;o(b%2?"#b7c2c9":"#9eaeb2",-78.33*Ge(y),10.16+b*.286,78.33*Re(y),9.4,.111,.39,-ze/2-y,Le,!1)}o("#41494d",-77.81,8.87,0,1.38,1.83,16.96,0,Le),o("#151d23",-77.07,8.88,0,.141,1.55,16.57,0),u("静 心 阅 读　文 明 借 阅",-76.98,8.9,0,12.4,1.21,ze/2,"#ff5038","sans-serif");for(let b=-12;b<12;b++){let v=(b+.5)*.7/24;o("#a2b3bc",-79*Ge(v),15.24,79*Re(v),12.8,.46,2.591,-v,Yn),o("#c8d6dd",-72.6*Ge(v),15.19,72.6*Re(v),.485,1.5,2.17,-v,Yn),o("#e1ebee",-72.54*Ge(v),15.96,72.54*Re(v),.574,.098,2.17,-v,Le,!1),b%2===0&&o("#8598a3",-79*Ge(v),14.98,79*Re(v),11.85,.297,.261,-v,Le,!1)}for(let b of[-1,1]){let v=.35*b;o("#bac8ce",-79.03*Ge(v),9.981,79.03*Re(v),13.13,11.99,.623,-v,Yn),o("#8a9caa",-79.16*Ge(v),2.12,79.16*Re(v),13.01,4.24,.53,-v,Yn)}for(let b=-6;b<=6;b++){if(b===0)continue;let v=b*.055,y=-74.24*Ge(v),P=74.24*Re(v),k=Math.abs(b)>4?0:Math.max(0,(-y-64)*.326-.118),G=15.18;a("#adbcc4",y,(k+G)/2,P,.91,G-k,.91,Le),a("#728792",y,k+.42,P,1.01,.84,1.01,Le);for(let re of[4.728,8.32,11.9,14.927])a("#596774",y,re,P,.928,.07,.928,Le,!1)}for(let b=-5;b<=5;b++){let v=b*.046;o("#90462f",-83.92*Ge(v),20.24,83.92*Re(v),3.992,8.16,3.21,-ze/2-v),o("#79432e",-82.34*Ge(v),24.28,82.34*Re(v),3.851,.243,.44,-ze/2-v),o("#b29c88",-82.16*Ge(v),24.44,82.16*Re(v),3.828,.1,.66,-ze/2-v,Le,!1),o("#124366",-82.19*Ge(v),18.34,82.19*Re(v),b%2?1.53:2.43,4.15,.38,-ze/2-v,co,!1),o("#af9b8a",-82.02*Ge(v),16.361,82.02*Re(v),b%2?1.8:2.68,.21,.42,-ze/2-v,Qe,!1)}for(let b=0;b<5;b++){let v=(2-b)*.055;u("逸夫图书馆"[b],-81.95*Ge(v),22.576,81.95*Re(v),2.54,2.53,ze/2-v,"#ffda82",C)}Oe("#dad3be",-73.31,4.04,0,6.99,.185,6.48,0,-.345,0,Qe),ue();for(let b=0;b<3;b++){let v=-63.63-b*2.128,y=1.16+b*.638;o("#b7b9b5",v,y*.5,0,2.36,y,6.54,0,Qe),o("#d2d4d1",v,y-.057,0,2.49,.148,6.72,0,Qe),o("#385a2e",v,y+.06,0,1.97,.15,6.116,0,kl,!1),b!==1&&u(b===0?"求 实 创 新":"治 学 严 谨",v+1.205,y-(b?.32:.56),0,4.39,b?.7:.88,ze/2,"#933725",C);for(let P=0;P<38;P++){let k=v+(P%2-.5)*.64,G=(P%19-9)*.323;r(Hm,"#588444",k,y+.122,G,.575,.352,.479,P*.43,mt,!1),r(Hm,["#cf3033","#fb493a","#ff7431","#b42037"][P%4],k,y+.33+Re(P*4)*.052,G,.346,.255,.36,.103*P,mt,!1)}}for(let b of[-1,1]){n(b<0?"实验楼（推定）":"广场南侧楼群");let v=b*.67;fe(-94,b*92,-53,b*130,16,4,{ribbon:!0,height:17.8,bare:!0}),fe(-53,b*130,-31,b*141,15,4,{ribbon:!0,height:17.81,bare:!0}),fe(-86,b*101,-51,b*57,16,4,{ribbon:!0,height:17.65}),fe(-30,b*145,-25,b*75,17,4,{ribbon:!0,height:17.61});let y=-43,P=61*b,k=b>0?ze+.66:-.66;Q(y,P,39,15,4,k,{height:18,skip:[0]});let[G,re]=c(y,P,k,0,8.2);xe(G,re,28,14,k,.5);let[L,j]=c(y,P,k,0,10);o($,L,14.36,j,32,.67,5,k);for(let K=-2;K<=2;K++){let[he,Z]=c(y,P,k,K*6.7,11.8);a($,he,7,Z,.59,14)}if(b<0)for(let K of[-1,1]){let[he,Z]=c(y,P,k,K*17,4.5);o(B,he,9.7,Z,7.2,19.4,10,k),o(H,he,20,Z,7.3,3,10.1,k,kr),o($,he,21.65,Z,7.6,.42,10.4,k)}}n("东南侧楼翼"),Q(62,69,97,18,4,0,{color:"#be7354",height:17}),Q(102,95,17,56,4,0,{height:16.9}),xe(84,59,14,10,ze);for(let b=0;b<15;b++)m(25+b*5,89,2.6,5,"#efddc7");n("第一教学楼"),Q(31,-168,218,19,5,ze/2,{ribbon:!0,height:21});for(let b of[-73,-137,-202,-265])if(Q(78,b,76,17,5,0,{height:20.8,ribbon:!0}),Q(107,b,12,20,5,0,{height:22.5,bare:!0}),xe(114,b,14.9,19,ze/2),b!==-265){o("#407283",109,8.8,b-32,5.6,5.5,46,0,kr),o($,109,11.68,b-32,6.4,.33,46.5);for(let v=0;v<23;v++)for(let y of[106.1,111.9])o($,y,8.75,b-10-v*2,.16,5.6,.19);for(let v of[18,32,46])a("#dddac5",109,3.15,b-v,.84,6.3);m(74,b-32,92,3,w),m(79,b-32,3,49,w)}ke(63,-64,14.2,1,17.3),o("#d2dfdb",64,21.9,-73,57,.86,14);for(let b of[31,94])o(B,b,22.9,-67,5,5,4),o("#9e553d",b,24.8,-66,5.1,.89,8);o(B,62.5,25,-66,64,1.7,1.64);for(let b=35;b<94;b+=4)o("#f2ece1",b,24.9,-68,.28,.37,6);r(yi,"#89452f",63,.85,-64,28.71,1.7,28.71),r(yi,"#bfb9af",63,1.71,-64,28.862,.147,28.862,0,Qe);for(let b=-9;b<=9;b++){let v=b*.146,y=63+14.36*Re(v),P=-64+14.36*Ge(v);o("#acbdc4",y,13.131,P,.439,10.45,.806,-v,Yn),o("#e4eaee",y+.264*Re(v),13.131,P+.264*Ge(v),.47,10.47,.237,-v,Le,!1)}for(let b of[-1,1]){let v=63+b*21.931;o("#924429",v,10.635,-63.751,5.166,21.27,5.07),o("#572e29",v,20.376,-60.782,5.68,.784,1.52);for(let P of[4.285,13.15])o("#244658",v,P,-61.011,4.487,1.823,.501,0,co,!1),o("#e3c4a7",v,P-.99,-61.133,4.566,.211,.908,0,Qe,!1);for(let P of[-1,0,1])o("#663933",v+.611*P,17.07,-61.12,.156,1.71,.291,0,mt,!1);let y=63+b*28.456;et(y,-63.97,0,.155,7.833,3.578,6),o("#a1afb4",y,4.069,-62.525,10.621,.439,5,0,Le),o("#c7c0b6",y,.12,-61.62,11.026,.253,6.75,0,Qe);for(let P of[-1,1])a("#819099",y+P*4.166,2,-60.76,.379,4.18,.379,Le)}o("#8b422d",62.5,24.569,-80.464,64,1.271,.972);for(let b=34;b<93;b+=2.252)o("#c7cecf",b,24.65,-73.438,.278,.326,14.59,0,Le),o("#afc1c4",b,23.607,-60.927,.13,.147,3.783,0,Le,!1);o("#d7e1e3",62.5,23.646,-62.74,60,.255,.541,0,Le),o("#bccacf",62.5,23.646,-59.136,60,.284,.542,0,Le);for(let b of[33,47,77,92])o("#674232",b,22.841,-62.742,.611,2.78,.595),o("#925034",b,22.234,-64.87,.68,.832,4.925);xe(21,-120,28,18,-ze/2),o("#e6e7d5",18,5,-120,7,.6,30),n("西南侧楼群示意"),Q(-147,212,81,45,4,.68,{color:"#b87659"}),ke(-99,200,24,.8,15.5),r(yi,B,-99,14.5,200,49,5,49),r(yi,ee,-99,17.25,200,49,.63,49),fe(-89,207,-124,247,29,4,{}),fe(-91,207,-130,174,27,4,{})}pe();let Ae=[[-217,-343,0],[-217,-423,0],[-298,-423,0],[-378,-423,0],[-478,-316,0],[-479,-229,0],[-483,-145,0],[-398,-145,0],[-485,-53,0],[-397,-53,0],[-485,141,.42],[-323,161,.87],[-358,192,.87],[-404,234,.87],[-248,312,.87],[-307,359,.87],[-311,493,.32],[-215,535,.32]],qe=new Set([2,9,16,18]),Be=[[-297,-343,.7],[-398,-229,ze+.7]];function ut(){for(let M of[[[-436,-188],[-362,-188]],[[-548,143],[-511,181],[-459,216],[-390,290],[-353,349],[-345,420],[-364,480],[-352,538],[-302,555],[-167,599]],[[-261,211],[-221,251],[-177,307],[-148,358],[-130,430],[-128,504],[-137,551],[-147,614]],[[-332,270],[-265,351],[-222,406],[-175,373],[-147,356]],[[-222,406],[-269,430],[-349,413]],[[-351,537],[-285,556],[-170,590],[-144,584]],[[-349,413],[-317,416],[-301,428],[-288,468],[-257,481],[-187,499],[-131,529]],[[-262,480],[-287,553]],[[-564,-438],[-554,-295],[-575,-110],[-589,112],[-520,176]],[[-540,7],[-514,81],[-501,95],[-468,114],[-417,160],[-389,222]],[[-433,93],[-416,74],[-390,61],[-371,72],[-360,97]]])F(M,7);F([[-402,542],[-150,623],[27,678]],15,!0);for(let[M,R]of[[-176,-386],[-258,-384],[-337,-382],[-335,-300],[-436,-271],[-436,-188],[-435,-102],[-435,4],[-362,-103],[-364,-188],[-360,2],[-361,-271]])m(M,R,7,13,T),m(M,R,13,7,T);x([[-362,-270],[-360,-285],[-354,-294],[-338,-302]],T,7),x([[-353,-297],[-338,-284]],T,7),m(-398,-299,72,3.4,w),m(-398,-232,69,58,_),m(-298,-345,58,58,_);for(let M=0;M<8;M++)m(-340,-302+M,2.5,.42,W),m(-366+M,-265,.45,2.5,W);n("排球场","light");for(let M=0;M<3;M++){let R=-325+M*23;m(R,-220,22,33,"#5caa9c"),m(R,-220,12,23,"#d88067"),f.lineWidth=.22,f.strokeStyle="#fff",f.strokeRect(R-5,-230,10,20);for(let b of[-3,0,3])m(R,-220+b,10,.23,"#fff");o("#6a8080",R,2,-220,12,.9,.11);for(let b of[-6,6])a(W,R+b,1.4,-220,.18,2.8)}n("西侧配套楼示意"),Q(-464,48,57,26,2,ze/2,{color:"#dbb480",height:9.3,ribbon:!0}),Q(-514,47,55,22,2,ze/2,{color:"#d4bf9d",height:9.3}),Q(-410,38,44,21,2,ze/2,{color:"#bf8261",height:10.9}),Q(-408,117,53,18,3,.72,{color:"#e6d5bf",height:12.75}),n("南门方位示意"),g(-141,576,18,T),g(-141,576,10.7,w),g(-141,576,9.7,"#7cab55");for(let M of[-1,1])o(B,-147+M*9,3,607+M*2.9,4,6,5,.31);o(B,-147,6,607,19,2.5,2.7,.31),u("吉林财经大学",-147.5,6,608.4,11,1.48,-.31)}function yn(M,R,b,v){n(M+"号学生公寓"+(qe.has(M)?"（楼位推定）":""));let y=(Z,se)=>c(R,b,v,Z,se);function P(Z,se,ne,ce,Se,Fe,Ct,wt=mt){let[sn,Qt]=y(se,ne);o(Z,sn,ce,Qt,Se,Ct,Fe,v,wt)}function k(Z,se,ne,ce,Se=0,Fe=0){let[Ct,wt]=y(Z,se),sn=Se?ze/2:0,Qt=M>=17?"#dec4a1":M<11?"#e8eff1":"#e8e6e3";Q(Ct,wt,ne,ce,6,v+sn,{height:20.1+Fe,dorm:!0,color:Qt,top:M>=17?"#a7b3bb":"#c3c6c5",pave:"#e2d1bc",skip:[1,3],bare:!0});function Dt(Rt,Rn,oi,en,zn,bn,Qi){let[Fo,mh]=c(Ct,wt,v+sn,Rn,oi);o(Rt,Fo,en,mh,zn,Qi,bn,v+sn,mt,!1)}for(let Rt of[-1,1]){Dt(M>=17?"#625f61":"#98a3a6",0,Rt*(ce*.5+.13),.59,ne+.42,.36,1.19),Dt("#e0e2e0",0,Rt*(ce*.5+.11),20.13+Fe,ne+.39,.36,.49);for(let en=1;en<=5;en++)Dt("#a1adb3",0,Rt*(ce*.5+.048),.425+3.168*en,ne,.157,.082);let Rn=Math.floor((ne-1)/3.2),oi=(ne-1)/Rn;for(let en=0;en<Rn;en++){let zn=oi*(en-(Rn-1)/2);if((en+M)%6===0){Dt("#d5dce0",zn-1.47,Rt*(ce*.5+.283),10,.15,.174,19.92);for(let bn=1;bn<5;bn++)Dt("#868e93",zn-1.47,Rt*(ce*.5+.321),1.91+bn*3.18,.178,.183,.124)}if(M>=17){en%2&&Dt("#ecd8ba",zn+1.42,Rt*(ce*.5+.26),11.7,.33,.69,16.5);for(let bn=1;bn<6;bn++)Dt("#9b9c96",zn,Rt*(ce*.5+.31),1.21+3.16*bn,2.48,.24,.87)}else if(en%7===1||en%7===2){let bn=M<11?"#e49044":"#cbb68e";for(let Qi=1;Qi<6;Qi++){let Fo=2.12+3.17*Qi;Dt(bn,zn,Rt*(ce*.5+.32),Fo-1.04,2.67,.55,.23),Dt(bn,zn,Rt*(ce*.5+.32),Fo+1.03,2.67,.55,.23)}for(let Qi of[-1,1])Dt(bn,zn+1.23*Qi,Rt*(ce*.5+.3),11.65,.21,.49,14.95)}}Dt("#a6afb2",Rt*ne*.5,0,10.1,.36,2.1,19.7);for(let en=1;en<=5;en++)Dt("#879298",Rt*(ne*.5+.023),0,.425+3.168*en,.06,ce-.05,.143)}for(let Rt of[-1,1])Dt("#aba99d",ne*Rt*.27,0,21+Fe,4.2,4.5,1.8),Dt("#ece7dc",ne*Rt*.27,0,22+Fe,4.45,4.75,.29)}let G=0,re=0;if(M<=10){m(R,b,61,61,"#dfcdbb",v),m(R,b,35,34,"#91ba6c",v),k(0,-23,59,13.2),k(0,23,59,13.2,0,.11),k(-23,0,33.3,13,1,.23),k(23,0,33.3,13,1,.18);let Z=y(0,0);m(...Z,4,34,w,v),m(...Z,34,3,w,v),g(...Z,4.8,_);for(let se of[-1,1])for(let ne of[-1,1]){let[ce,Se]=y(9*se,9*ne);Pn(ce,Se,9.1,0,.86)}re=29.6,G=M%2?-6:6}else if(M===15)k(0,-19,92,15),k(-38,6,37,15,1,.21),k(38,6,37,15,1,.12),k(-29,26,32,13,0,.34),k(29,26,32,13,0,.31),m(R,b,42,22,"#b1c47a",v),re=32.5,G=22;else if(M===17)k(0,13,74,18),k(-28,-26,60,18,1,.17),re=22,G=4;else if(M===18)k(0,0,87,19),re=9.5;else{let Z=M===11||M===14?86:M===16?89:100;k(-Z*.25,0,Z*.5,16),k(Z*.25,3.5,Z*.5,16,0,.2),G=13,re=11.5,M===11&&k(-Z*.5+7,14,17,14,1,.33)}P("#e8dcca",G,re+3,.16,9,7,.32);let[L,j]=y(G,re+.42);et(L,j,v,.32,5.41,3.354);for(let Z of[-1,1])P("#5e727d",G+Z*3.26,re+1.77,3.621,.143,3.95,.353,Le);P("#c3d1d5",G,re+1.8,3.9,7.5,4.3,.43,Yn);for(let Z of[-1,1])P("#c4baa8",G+Z*3,re+3.2,2,.36,.36,3.8);P("#246963",G+4,re+.22,3.02,2.2,.5,2.35);let[K,he]=y(G+4,re+.53);u(qe.has(M)?"?":String(M),K,3.06,he,M>9&&!qe.has(M)?8.4:1.65,1.67,-v,"#ffffff","sans-serif")}function z(M,R,b,v){let y=M===1?"第一食堂":"第二食堂";n(y);let P=M===1?1:-1,k=(ne,ce)=>c(R,b,v,ne,ce);function G(ne,ce,Se,Fe,Ct,wt,sn,Qt=mt){let[Dt,Rt]=k(ce,Se);o(ne,Dt,Fe,Rt,Ct,sn,wt,v,Qt)}let[re,L]=k(0,-3.6);Q(re,L,M===1?49:50,M===1?42:45,3,0,{height:13.33,color:"#b7613e",ribbon:!0,bare:!0});let[j,K]=k(0,20);g(j,K,18,_),ke(j,K,13.5,0,13.8,46),r(yi,"#435860",j,14.067,K,29.82,.159,29.82,0,Le),r(yi,"#d8dedb",j,14.39,K,30.26,.53,30.26,0,Yn),r(yi,"#f4e7d1",j,14.7,K,30.29,.12,30.29,0,Le);for(let ne=-1;ne<=1;ne++){let ce=ne*.404,[Se,Fe]=k(Re(ce)*13.62,20+Ge(ce)*13.62);et(Se,Fe,v-ce,.35,5.24,3.227,4)}for(let ne=-5;ne<=5;ne++){let ce=ne*.161,Se=14.65,[Fe,Ct]=k(Re(ce)*Se,20+Ge(ce)*Se);o("#a2bec3",Fe,3.976,Ct,2.462,.157,3.16,v-ce,kr,!1),o("#677a80",Fe,3.779,Ct,.127,.232,3.52,v-ce,Le);let[wt,sn]=k(Re(ce)*16.201,20+Ge(ce)*16.201);o("#9bafb6",wt,3.87,sn,2.65,.312,.213,v-ce,Le)}for(let ne=-4;ne<=4;ne++){let ce=ne*.298,[Se,Fe]=k(Re(ce)*13.74,20+Ge(ce)*13.74);ne&&o("#c1c9c9",Se,8.91,Fe,.435,10.4,.515,v-ce,Yn),Math.abs(ne)>1&&(o("#abb9bd",Se,1.93,Fe,.601,3.86,.642,v-ce,Qe),o("#8b9499",Se,.29,Fe,.793,.587,.764,v-ce,Qe))}for(let ne of[-1,1]){G("#94462b",ne*15,20.83,6.914,7.2,8.37,13.85);for(let ce=0;ce<3;ce++)for(let Se=0;Se<8;Se++)G("#523734",ne*(13.9+.831*ce),25.04,4.77+Se*.959,.228,.165,.228,Le);G("#d7d5c9",ne*15,20.83,13.8,7.22,8.52,.159);for(let ce=0;ce<3;ce++)G("#be6840",ne*21.41,14.11+4.66*ce,6.52,.562,.65,13.04);G("#a64f2d",ne*21.44,18.3,13.122,.71,12.28,.689)}G("#a54e36",P*15,23.43,9.01,5.95,6.9,18.02),G("#acbcc2",P*15,23.48,18.31,6.252,7.248,.778,Yn);let[he,Z]=k(15*P,26.96);xe(he,Z,5.63,17.7,v,.119);let se=v-P*ze/2;[he,Z]=k(17.99*P,23.57),xe(he,Z,6.64,17.73,se,.124);for(let ne=0;ne<4;ne++){let ce=(ne-1.5)*.165,[Se,Fe]=k(Re(ce)*14.185,20+Ge(ce)*14.185);o("#263e4b",Se,5.29,Fe,2.374,1.641,.19,v-ce,Le),[Se,Fe]=k(Re(ce)*14.319,20+Ge(ce)*14.319),u(y[ne],Se,5.33,Fe,1.67,1.65,ce-v,"#ffedd3",C)}for(let ne=0;ne<2;ne++)G("#bbb9b3",0,35.72+ne,.258-ne*.175,16.6+ne*.72,5.6+.3*ne,.175,Qe);[he,Z]=k(0,37.58),m(he,Z,21,10,_,v);for(let ne of[-1,1]){let[ce,Se]=k(9.01*ne,34.04);a("#7e8177",ce,.486,Se,.752,.971,.752,Qe),a("#adad9e",ce,.951,Se,.932,.2,.932,Qe),ei(ce,1.523,Se,1.422,1.595,1.271)}for(let ne=0;ne<3;ne++)G("#737b7a",-5+ne*5,-7,14.6,3.2,3.4,1.4),G("#c6cdca",-5+ne*5,-7,15.36,3.47,3.69,.22)}function zt(){n("长税广场","light");let M=-382,R=-320;x([[-427,-322],[-416,-350],[-390,-367],[-348,-370],[-347,-313],[-364,-281],[-426,-283]],"#a0bd74"),x([[-412,-357],[-386,-320],[-372,-281]],w,4),x([[-417,-291],[-385,-318],[-345,-355]],w,4),g(M,R,16,_),g(M,R,14,w),g(M,R,11.2,"#b68f7e",.6);for(let v=0;v<6;v++){let y=v*ze/3;o("#96624a",M+11*Ge(y),.75,R+11*Re(y),3.9,.51,1,y+ze/2)}m(-361,-301,15,7,"#7a9a4a",-.68);let b=new ca(.5,1);r(b,"#c0beb8",-361,1.71,-301,12.8,4.65,4.4,-.68,Qe),u("善 治   善 教   善 思",-359.62,1.68,-299.21,9,1.4,.68,"#9e3525"),r(b,"#bdbdb3",-367,1.23,-297,2.37,3.5,2.23,-.68,Qe);for(let v=0;v<8;v++)for(let[y,P]of[[-423,-341+v*7.3],[-408+v*5.9,-288],[-382+v*4.8,-373]])P===-288&&y>-398&&y<-373||Pn(y,P,8.6,1,.88)}ut(),zt(),Ae.forEach(([M,R,b],v)=>yn(v+1,M,R,b)),Be.forEach(([M,R,b],v)=>z(v+1,M,R,b));function Ke(){n("德实广场","light"),g(0,0,68,_),g(0,0,64,D),g(0,0,63.45,T);for(let M of[-21,17])m(61,M,18,10,T),m(61,M,11,.36,"#fff3de");for(let M of[-13,7])m(M,-60,8,15,T);for(let M of[-1,1])x([[-43,M*35],[-57,M*46]],T,M==1?9:7);g(0,0,49.6,D),g(0,0,49,w),g(0,0,41,"#8eaf58"),g(0,0,34.4,"#e6d5bb"),f.lineCap="butt";for(let M=0;M<4;M++){let R=M*ze/2;for(let b=0;b<3;b++){let v=23+b*4;g(0,0,v,"#6b9a48",2.15,R-.61,R+.61);for(let y=-9;y<=9;y++){let P=R+1.19*y/19;o("#688639",v*Ge(P),.392,v*Re(P),1.67,.79,v*.067,P,kl),ei(v*Ge(P),.595,v*Re(P),1.86,.83,v*.084,-P)}}m(0,0,9,81,w,R+ze/4),m(0,0,4,81,w,R)}f.lineCap="round",g(0,0,18.8,"#f0e5cd");for(let M=0;M<4;M++)r(yi,M===3?"#e6dcc6":"#d3c5b0",0,.17+M*.27,0,20-M*.92,.3,20-M*.92);n("广场纪念柱","pillar");for(let M=0;M<5;M++){let R=19+3.6*M;o("#f1e8d0",M*1.23-2.46,R/2,0,1.22,R,5.6),o("#ba8d49",M*1.23-2.37,R/2-.46,2.83,.42,R-1.2,.3)}for(let M=0;M<9;M++)o("#d4cbb9",3.09,2+M*3.6,0,.06,.08,5.6);for(let[M,R]of["1946","1950","1958","1992","2000","2010"].entries())u(R,3.13,31.7-M*2.3,0,4.4,2,ze/2,"#745e49","Arial");i=uo}Ke();function Ye(){n("善水双桥","bridge");for(let M of[-21,17]){let R="#727980";o(R,182,.73,M,51,1.46,10,0,Rf);for(let b of[-1,1]){let v=-b*Math.atan(.1825),y=Math.hypot(8,1.46);Oe(R,182+b*29.5,.634,M,y+.099,.19,10,0,v,0,Rf);for(let P of[-1,1]){let k=M+P*6.395;Oe("#b39681",182+b*29.5,.789,k,y+.02,.252,2.778,0,v,0,Qe),Oe("#d3d1c7",182+b*29.5,.789,M+P*5.12,y+.03,.252,.271,0,v,0,Qe),Oe("#e1ddd5",182+b*29.5,2.071,M+P*7.589,y+.076,.171,.251,0,v,0,Qe);for(let re=0;re<4;re++){let L=182+b*(26.625+re*2.01),j=1.46*(1-(re+.56)*.25);o("#929da0",L,j+.772,M+P*7.587,.144,1.257,.147,0,Le)}let G=182+b*33.544;o("#a7a5a0",G,.674,M+P*7.589,.606,1.364,.59,0,Qe),o("#deddd5",G,1.36,M+P*7.589,.694,.184,.694,0,Qe),o("#757e84",182+b*25.56,1.467,k,.18,.023,2.684,0,Le,!1)}o("#434853",182+b*25.545,1.465,M,.17,.023,9.96,0,Le,!1)}for(let b of[-1,1]){let v=M+b*6.4;o("#b39681",182,.812,v,51,1.624,2.8,0,Qe),o("#cdcac0",182,1.51,M+b*5.12,51,.236,.272,0,Qe),o("#d8d6ce",182,2.803,v+b*1.185,51,.181,.261,0,Qe),o("#9a5645",182,.643,v+b*1.17,51,.96,.407);for(let y=0;y<3;y++)o("#a7b8bf",182,1.89+y*.316,v+b*1.185,51,.061,.074,0,Le,!1);for(let y=0;y<=24;y++){let P=156.5+2.125*y;o("#a0adb4",P,2.178,v+b*1.185,.136,1.281,.153,0,Le),y%4===0&&(o("#a09f98",P,2.143,v+b*1.185,.437,1.337,.469,0,Qe),o("#c5c8c4",P,2.876,v+b*1.185,.526,.149,.526,0,Qe))}}for(let b=-3;b<=3;b++)o("#e6e3d6",182+b*7.375,1.477,M,3.685,.036,.186,0,mt,!1);for(let b of[-1,1]){o("#d6d2c5",182,1.476,M+b*4.61,51.05,.034,.155,0,mt,!1);for(let v of[-1,1])Oe("#d6d2c5",182+v*29.5,.754,M+b*4.61,8.158,.028,.155,0,-v*Math.atan(1.46/8))}}n("学校东门"),m(353,-2,55,79,_),m(386,-3,22,65,T,-.12);for(let M of[-21,17])m(351,M,75,9.8,T),m(133,M,20,10,T),m(131,M,7,21,T);m(353,-2,26,35,"#b1c875"),m(349,-2,18,33,"#78a94d");for(let M=0;M<6;M++){let R=-16+M*5.6;r(yi,"#b16449",348,8.734,R,2.07,17.468,2.07,0,mt);for(let b=1;b<=8;b++)r(yi,"#664034",348,b*1.933,R,2.105,.103,2.105,0,mt,!1),r(yi,"#bd7754",348,b*1.933+.08,R,2.113,.059,2.113,0,mt,!1);r(yi,"#786654",348,17.495,R,2.14,.118,2.14,0,Le),r(yi,"#794438",348,.256,R,2.21,.542,2.21,0,Qe)}for(let M of[-1,1]){let R=-2+32*M;o("#a75031",350,6.05,R,7.5,12.1,9),o("#ced4d5",350,12.43,R,7.87,.715,9.49,0,Yn),o("#838680",350,.364,R,7.84,.68,9.37,0,Qe),o("#e6e3d8",350,12.81,R,7.956,.089,9.558,0,Le),o(V,350,1.4,R+19*M,1.85,2.81,29);for(let b=0;b<5;b++)o(B,350,1.795,R+M*(5+6.45*b),2.11,3.641,1.517),o("#c5c2b3",350,3.65,R+M*(5+6.45*b),2.33,.14,1.71,0,Qe);for(let b=0;b<5;b++)o("#8c4332",353.774,1.896+b*2.193,R,.112,.034,9.01);for(let b=0;b<12;b++)o("#dae0e1",347.06,1.093,-2+M*(15.31+b*1.021),.08,2.22,.065,0,Le,!1);for(let b=0;b<2;b++)o("#bbc2bf",347.06,.27+1.8*b,-2+M*21.39,.113,.093,12.9,0,Le,!1);for(let b=0;b<7;b++)Pn(330-b*2.1,-2+M*(26.17+b*3.22),11.9+Re(b*31),b%3,.907),ei(343.4,-.023+1.09,-2+M*(26.76+b*2.217),3.855,3.47,3.621)}for(let M of[-1,1])o("#a8afac",355.1,.541,-2+M*7.43,3.41,1.1,3.55,0,Qe),o("#c1c2bd",355.107,.976,-2+M*7.43,3.557,.299,3.739,0,Qe),o("#bcada1",355.117,.095,-2+M*7.43,3.781,.191,3.826,0,Qe);o("#c9cccf",355,3.51,-2,2.2,4.886,22,0,Qe);for(let M=0;M<6;M++)u("吉林财经大学"[M],356.153,3.6,-2+(2.5-M)*3.216,2.869,3.015,ze/2,"#8c1d17",C);for(let M=0;M<64;M++){let R=M*qi/64,b=(M+1)*qi/64;l("#c3bdb2",351.4+9.683*Ge(R),-2+17.54*Re(R),351.4+9.683*Ge(b),-2+17.54*Re(b),.104,.292,.245,Qe,!1)}f.save(),f.beginPath(),f.ellipse(351.4,-2,9.62,17.51,0,0,qi),f.fillStyle="#95b967",f.fill(),f.restore();for(let M=0;M<12;M++)ei(345,.504,M*2.15-13.9,2.37,1.81,2.451);for(let M of[-7,4]){m(280,M,107,4,"#94ad4e");for(let R=0;R<20;R++)o("#658343",227+R*5.3,.49,M,5,.99,3.9,0,kl)}}Ye();let Ie=new O(0,1,0),kt=new Ir(.357,.039,4,16),Pe=new wl(.311,.334,16),nt=new pt({side:vt}),rn=new Vt(.5,.5,1,5,1,!0);function Xt(M,R,b,v,y,P,k,G=.05,re=mt,L=!1){let j=new O(y-R,P-b,k-v),K=j.length()+.01,he=new Sn().setFromUnitVectors(Ie,j.normalize());r(rn,M,(y+R)/2,(P+b)/2,(k+v)/2,G,K,G,0,re,L,he)}function U(M,R,b=6,v=0){let y="#4b5a60",P="#98a3a7",k="#c1c9c7",G=b/6,re=Ge(v)*G,L=Re(v)*G;a("#989a90",M,.12,R,.515,.234,.515,Qe,!1),a(y,M,.637,R,.272,1.053,.272,Le),a(P,M,1.128,R,.281,.132,.281,Le,!1),a(y,M,b*.474,R,.136,b*.942,.136,Le);for(let K of[1.347,b*.874])a(P,M,K,R,.155,.064,.155,Le,!1);let j=[M,b*.931,R];for(let[K,he]of[[.056,.983],[.21,1.026],[.472,1.045],[.819,1.057],[1.266,1.072]]){let Z=[M+K*re,he*b,R+K*L];Xt(y,...j,...Z,.122,Le),j=Z}o("#59666b",M+re*1.44,b*1.075,R+1.44*L,.901*G,.136,.339*G,v,Le,!1),o("#fff1c4",M+re*1.452,b*1.06,R+1.452*L,.715*G,.094,.27*G,v,fo,!1)}function E(M,R,b){let v=(y,P,k,G,re,L,j,K=mt)=>{let[he,Z]=c(M,R,b,P,k);o(y,he,G,Z,re,j,L,b,K,!1)};for(let y of[-1,1])v("#565e61",.902*y,.02,.247,.088,.481,.474,Le),v("#434e54",.902*y,-.295,.836,.087,.083,.979,Le),v("#8a847c",.902*y,0,.071,.193,.769,.146,Qe);for(let y=0;y<4;y++)v(y%2?"#975733":"#ac7145",0,.293-.181*y,.537,2.445,.153,.106);for(let y=0;y<3;y++)v("#976646",0,-.236,.769+y*.199,2.415,.11,.168);p(M,R,1.852,"#2117109a")}function J(M,R,b,v){let y=(Z,se,ne=0)=>{let[ce,Se]=c(M,R,b,Z,ne);return[ce,se,Se]},P=(Z,se,ne,ce=.045)=>Xt(Z,...y(...se),...y(...ne),ce),k="#26343a",G="#abb6ba";for(let Z of[-1,1]){let se=y(.591*Z,.392);r(kt,k,...se,1,1,1,b,mt,!0),r(Pe,G,...se,1,1,1,b,nt,!1);for(let ne=0;ne<4;ne++){let ce=.333*Ge(ne*ze/4),Se=.333*Re(ne*ze/4);P(G,[.591*Z-ce,.392-Se],[.591*Z+ce,.392+Se],.011)}}let re=[-.121,.311],L=[-.258,.972],j=[.437,.953],K=[.591,.4],he=[-.591,.4];for(let[Z,se]of[[he,re],[re,L],[L,he],[re,j],[j,K],[[-.23,.784],[.45,.873]]])P(v,Z,se,.058);P(k,[.401,1.268],[.467,.888]),P(k,[-.25,.971],[-.296,1.149]),P(k,[.381,1.249,-.284],[.381,1.249,.284]),P(G,[-.813,.804],[-.284,.804],.033),o(k,...y(-.292,1.135),.336,.087,.196,b,mt,!1),o(k,...y(.639,1.049),.307,.26,.374,b,mt,!1);for(let Z=0;Z<3;Z++)o("#778684",...y(.639,.979+.103*Z),.338,.024,.39,b,mt,!1);p(M,R,1.335,"#2b2423ae")}function le(M,R,b,v=7){for(let y=0;y<v;y++){let[P,k]=c(M,R,b,(y-v*.5)*1.111,Ge(y)*.213);J(P,k,b+.919+Re(y*7)*.253,["#54b2ca","#ecb544","#536172","#3b899e","#eead31","#eb9f2d"][y%6])}}function me(){n("校园景观","scenery");for(let M=0;M<192;M++){let R=M*qi/192,b=(M+1)*qi/192;for(let v of[41,49.411])v===41&&(M+2)%24<4||l(M%2?"#ababa5":"#bcb9ae",v*Ge(R),v*Re(R),v*Ge(b),v*Re(b),.079,.323,.162,Qe,!1)}for(let M of[-1,1]){for(let R=0;R<4;R++){let b=ze+M*(.36+R*.158);E(44*Ge(b),44*Re(b),b+ze/2)}for(let R=0;M<0&&R<9;R++){let b=-249+7.49*R,v=5.47+2.53*(Re(R*1.31)*.5+.5);R!==4&&R!==3&&(Pn(b,-310.714,v+.4,0,1.154),p(b,-310.714,3.9,"#18290cb6")),M<0&&R%2===0&&ei(b+1.655,.708,-311.404,3.861,1.952,2.941)}for(let R=0;R<6;R++){let b=-241.32+R*9.04,v=-292+M*2.514;Math.abs(b+223)<4||(Pn(b,v,7.2+Ge(R*2.8)*1.59,R%3,1.08),p(b,v,4.22,"#1b2319cf"),ei(b+.72,1.108,v-1,2.201,2.331,1.75))}for(let R=0;R<9;R++){let b=-258.29-R%3*3.255,v=-271-R*2.866;M<0&&Pn(b,v,6.92+1.59*Ge(R*8),R%3,.984),M>0&&ei(b+1.241,.719,v,3.22,1.752,3.11)}for(let R=0;R<5;R++){let b=63+M*(18+R*4.3),v=-46.32+Re(R*2)*1.586;Pn(b,v,6.847+2.37*Re(R*2.42),R%2,.906),ei(b-.177,.784,v,2.083,1.94,2.145),p(b,v,4.117,"#1220139b")}for(let R=0;R<6;R++){let b=-382+M*(6.89+R*.296),v=-301+R*5.884;R!==0&&Pn(b+M*2.026,v,7.43+1.37*Re(R*1.494),0,.94),p(b,v,4.323,"#1326127b")}for(let R=0;R<13;R++){let v=ze+M*(.395+.008*R);R<11&&R%2===0&&o("#d4d3c6",56*Ge(v),.015,56*Re(v),12.163,.03,.36,v,mt,!1)}}n("单车","scenery");for(let[M,R,b,v]of[[-237,-311,0,8],[-212,-311,0,11],[-308.9,-307.67,.7,7],[-330.94,-324.19,.7,7],[-384,-260,.35,11],[92,-57,0,8],[43,-51,-.321,9],[-60,-23,1.57,6],[-357,-66,1.37,6],[-415,-20,.017,6],[-246,520,.31,8]])le(M,R,b,v);n("座椅","scenery");for(let[M,R,b]of[[-258,-292,ze/2],[-234,-294,0],[-204,-294,0],[-328.75,-320,.716],[-302.4,-305,.716],[-392,-313,-1],[-361,-279,1],[-220,514,-2.76],[77,-43,.2],[43,-43,.2],[-62,20,-ze/2]])E(M,R,b);for(let[M,R,b]of Ae){let v=R<=90?31:13;if(R!==-343)for(let y=-3;y<=3;y++){if(y===0||y===1||y===-1)continue;let[P,k]=c(M,R,b,y*8.171,v+.28);R>90&&R<500||(Pn(P,k,6.76+Re(k*7.9)*1.17,Math.abs(y)%2,.897),p(P,k,3.7,"#23191887"),ei(P+1.99,.81,k,2.623,1.82,2.223))}}for(let M=0;M<6;M++){let R=-79.44+M*9.721;Pn(-365.412,R,6.001+.865*Re(M*5),0,1.118),ei(-365.171,.715,R+1.041,3.255,1.877,2.561)}for(let[M,R,b]of Be)for(let v of[-1,1])for(let y=0;y<5;y++){let[P,k]=c(M,R,b,(17.62+y*2.693)*v,30+Re(y*1.43)*3.171);M===-297&&y>2&&v===-1||(Pn(P,k,7.66+1.773*Re(y*7.89),y%2,.971),p(P,k,3.812,"#262313bc"),ei(P-.144,.737,k,2.676,1.723,2.681))}for(let M=0;M<18;M++){let R=-84-M*5.83;for(let b of[-1,1])M%3!==2&&ei(R,1.073,54.7*b,3.927,2.411,3.647)}for(let M=0;M<2;M++)for(let R=0;R<6;R++){let b=11.92+5.35*R,v=-31.39-M*7.94;M===0&&R>2||Pn(b,v,8.109+1.612*Re(R*1.68),R%3,.896)}}function ae(){n("树木","scenery");let M=f.getImageData(0,0,xn,xn).data;for(let y=0,P=0;y<M.length;y+=4,P++)M[y+1]-M[y]>20&&M[y+1]-M[y+2]>46&&M[y+1]>120&&(Ea[P>>>3]|=1<<(P&7));function R(y,P){if(y<-250&&y>-365&&P<-197&&P>-242||y>327&&Math.abs(P)<51||Math.abs(y)>633||Math.abs(P)>653||Math.hypot(y,P)<69||y>370||y<-188&&y>-340&&Math.abs(P)<114)return!1;let k=(Math.floor(P*d+xn/2)*xn+Math.floor(y*d+xn/2))*4;return M[k+1]>M[k]+15&&M[k+1]>M[k+2]+33}let b=["#5b914f","#498058","#8eb14f","#82a64d","#759e4e","#a6bd58","#599457","#437d4f","#97b855","#398361"];function v(y,P,k=8,G=!1){if(y<-311&&y>-374&&P>-324&&P<-262||y>52&&y<80&&P>-54&&P<-18||y<-204&&y>-272&&P>-319&&P<-261||y<-336&&y>-373&&P>-83&&P<-48||y<-366&&y>-403&&P>-307&&P<-254||!G&&![R(y,P),R(y-2,P),R(y+2,P),R(y,P-2),R(y,P+2)].every(Boolean))return;let re=lt(),L=k*(.55+.29*lt()),j=wa(b),K=G?re<.26?2:re<.52?1:0:re<.24?2:re<.53?1:0;re>.945&&lt(),p(y,P,L*.84,"#142412b0"),p(y,P,L*.37,"#11150f8b"),Pn(y,P,k*(G?1.14:1.057),K,.76+.35*L/k)}for(let y=0;y<5700;y++){let P=lt()*810-405,k=lt()*760-380;P>-163&&P<126&&k<145&&k>-288&&lt()<.28||v(P,k,5+lt()*8)}for(let y=69;y<347;y+=6.5)for(let P of[-34,-41,31,38])v(y,P,7.1+lt()*2);for(let y of[-22,16,138,152])for(let P=-298;P<114;P+=6)v(y,P,7.4+lt()*2.8);for(let y of[191,197,203])for(let P=-.54;P<1.48;P+=.035)v(-y*Ge(P),-y*Re(P),8+3*lt());for(let y=-144;y<120;y+=5.3)for(let P of[-117,-100,-91,-49,-44,46,54,82,103,136])v(y,P,5.5+lt()*3.2);for(let y=-80;y<=80;y+=5)for(let P of[-164,-154,-143,-80,-72,121,145])v(P,y,6.5+lt()*2.3);for(let y=-267;y<129;y+=6)for(let P of[18,-24,-30,126,-351,-340])v(P,y,7+3*lt());for(let y=0;y<3300;y++){let P=lt()*820-605,k=lt()*1185-542;(P<-381||k<-370||k>270)&&v(P,k,5+5*lt())}for(let y=-450;y<88;y+=6.2)for(let P of[-564,-550,-515,-444,-428,-371,-353])v(P,y,6+3*lt());for(let y=-511;y<-158;y+=6.6)for(let P of[-471,-393,-374,-311,-292,-279,-111,-93])v(y,P,5+2*lt());for(let y=0;y<58;y++)v(-540+y*6,155+y*7.4,6+2*lt()),v(-541+y*6,177+y*7.4,7+2*lt());for(let y=0;y<23;y++)for(let P of[-1,1])Pn(-329+y*5.97,P*(104+2.01*Ge(y*52)),7.22+1.72*Re(y*1.884),y%3,1.104);for(let y=-453;y<96;y+=21)for(let P of[-441,-356])U(P,y);for(let y=-515;y<-180;y+=21)for(let P of[-388,-296,-266])U(y,P);for(let y of[-1,1]){for(let[P,k,G]of[[-58,36,12],[-56,41,10],[-67,31,11],[-62,43,13],[-55,37,8],[-71,29,9],[-52,42,11],[-69,35,13],[-66,39,8],[-46,47,12]])v(P,k*y,G,!0);for(let P=0;P<11;P++){let k=-67+13*lt(),G=y*(26+lt()*13);ei(k,.84,G,2.95,2.19,2.65)}}for(let y=0;y<20;y++){let P=(y+.5)*Math.PI/10;if(Math.abs(Re(P))<.27)continue;let k=38*Ge(P),G=38*Re(P);for(let re=0;re<34;re++){let L=k+(lt()-.5)*4.9,j=G+(lt()-.5)*5,K=.23+lt()*.33;r(Vm,"#628934",L,K*.32,j,.25,K*.87,.21,0,mt,!1),r(Gm,wa(["#ffe687","#fffbdf","#f48e57","#f9b268"]),L,K*.79,j,.22,.18,.23,0,mt,!1)}}n("路灯与人行景观","scenery");for(let y=-1;y<=1;y+=2)for(let P=68;P<357;P+=18)U(P,y*28-2,6,-y*ze/2);for(let y=-1;y<=1;y+=2)for(let P=-293;P<-62;P+=21)U(y*17-3,P,6,y>0?ze:0);for(let y=0;y<18;y++){let P=(y+.5)*qi/18;Ge(P)<-.83||U(47*Ge(P),47*Re(P),5.21,P)}for(let y of[-1,1]){U(-53,y*26.5,6,y>0?-1.24:1.24);for(let P=0;P<4;P++){let k=y*(21+P*2.61);o("#c4b4a3",-63,.43,k,1.48,.91,2.6),ei(-63,1.18,k,2.05,1.38,3.17,.004)}}for(let y=225;y<=324;y+=8)v(y,-1.5,7.3,!0)}ae(),me(),Pn(-38.06,3.35,11.68,0,1.22),p(-38.06,3.35,6.84,"#1c2919a1"),Pn(-41.7,-22.32,11.98,0,1.11),p(-41.7,-22.32,6.16,"#17281eab"),Vl.image=h,Vl.needsUpdate=!0,Ta.rotation.x=-ze/2,Ta.receiveShadow=!0,ht.add(Ta),Ta.name="校园地表 · 路网水系 © OpenStreetMap contributors ODbL",uo.name="净月校区 · 校园示意";let Ue=new rt(new wn(5e3,5e3),new pt({color:10994821}));Ue.rotation.x=-ze/2,Ue.position.y=-4,ht.add(Ue),s()}var{sin:Kd,cos:tw,PI:nw,random:iw,min:rw,max:sw}=Math,Gl=new O(-3e3,0,-3e3),Hl={value:0};function Aa(n,e=!1){St.shadowMap.enabled&&(e||Gl.distanceToSquared(n)>1260)&&(Gl.copy(n),Gl.y=0,Yt.position.copy(Gl).add(ar),Yt.target.position.copy(Gl),Yt.target.updateMatrixWorld(),St.shadowMap.needsUpdate=!0)}var Ca={value:0};function vn(){return Ca.value}function Pf(n){Ca.value=n?1:0,n?(ar.set(-173,89,-148),Yt.color.setHex(16758139),Yt.intensity=2.82,un.color.setHex(12306932),un.groundColor.setHex(14523799),un.intensity=1.336,ht.fog.color.setHex(15052698),ht.background.setHex(15052698),fo.emissive.setHex(16763525),fo.emissiveIntensity=2.24):(ar.set(136,197,103),Yt.color.setHex(16772566),Yt.intensity=3.12,un.color.setHex(15397887),un.groundColor.setHex(14206911),un.intensity=1.47,ht.fog.color.setHex(13362164),ht.background.setHex(12313338),fo.emissive.setHex(0),fo.emissiveIntensity=0),n||(_t.value===2?(ar.set(91,147,208),Yt.color.setHex(16769470),Yt.intensity=3.46,un.color.setHex(14478079),un.groundColor.setHex(16046260),un.intensity=1.42,ht.fog.color.setHex(15590350)):_t.value===3?(ar.set(129,134,148),Yt.color.setHex(16773605),Yt.intensity=2.16,un.color.setHex(13822207),un.groundColor.setHex(13360117),un.intensity=1.77,ht.fog.color.setHex(15002610)):_t.value===0&&(ar.set(154,197,133),un.color.setHex(16773882),un.intensity=1.6,ht.fog.color.setHex(15199225))),ht.traverse(e=>{var t,i;(i=(t=e.material)==null?void 0:t.userData)!=null&&i.foliage&&e.material.color.copy(e.material.userData.original).multiplyScalar(n?.455:1)}),Aa($e.position,!0),St.shadowMap.needsUpdate=!0}var Ym=`
 varying vec3 pWorld;
 varying vec3 nWorld;
 varying vec3 cellSize;
 varying vec3 origin;
 varying vec2 coord;
 `,Zm=`
 uniform sampler2D daySky;
 uniform float twilight;
 uniform float season;
 uniform sampler2D greenTree;
 uniform float elapsedT;
 const float pi=3.14159265;
 float random21(vec2 c){return fract(52.982*(fract(dot(c,vec2(.067111,.00583715)))));}
 float uSky(vec3 d){return fract(atan(d.x,d.z)/6.2831853+.4466+elapsedT*.00021);}
 vec3 day(vec3 d){
   float sy=max(0.,d.y);
   float v=.034+asin(clamp(sy,.0,.99999))*.6132;
   vec2 uv=vec2(uSky(d),clamp(v,.047,.999));
   vec2 sx=dFdx(uv),syy=dFdy(uv);
   sx.x-=floor(sx.x+.5);syy.x-=floor(syy.x+.5);
   vec3 rgb=textureGrad(daySky,uv,sx,syy).rgb;
   rgb=pow(rgb,vec3(1.14,.96,.93))*vec3(.94,1.11,1.11);
   rgb=mix(vec3(.637,.772,.897),rgb,smoothstep(.0,.115,sy));
   if(twilight>.5){
    float alignment=max(0.,dot(d,normalize(vec3(-.74,.25,-.54))));
    float hot=pow(alignment,4.);
    float y=clamp(d.y,0.,1.);
    float dither=(random21(gl_FragCoord.xy)-.5)*.007;
    float m=smoothstep(.235,.624,rgb.r+.115*rgb.g-.149*rgb.b);
    float cloud=min(1.,m*smoothstep(.048,.19,y));
    vec3 horizon=mix(vec3(.798,.319,.23),vec3(1.35,.581,.179),hot);
    vec3 middle=mix(vec3(.287,.156,.266),vec3(.572,.241,.155),hot);
    vec3 high=vec3(.051,.071,.183);
    vec3 tone=mix(horizon,middle,smoothstep(0.,.397,y));
    tone=mix(tone,high,smoothstep(.176,.728,y));
    vec3 highlight=mix(vec3(.684,.298,.222),vec3(1.17,.583,.314),hot);
    vec3 cumulus=mix(highlight*(.77+.38*rgb.g),vec3(.182,.124,.246)*(.57+.83*rgb.b),smoothstep(.197,.729,y));
    rgb=mix(tone,cumulus,cloud);
    rgb+=vec3(.111,.018,.012)*(1.-y)*rgb.r+dither;
   }
   if(twilight<.5){
     if(season>2.5)rgb=mix(vec3(.806,.854,.916),rgb*vec3(.761,.884,.963),.28+.31*sy);
     else if(season>1.5)rgb=mix(vec3(.89,.751,.511),rgb*vec3(1.14,1.056,.961),.55+.45*smoothstep(.0,.52,sy));
     else if(season<.5)rgb=mix(rgb,vec3(.866,.781,.832),.088);
   }
   return rgb;
 }
 vec3 envAt(vec3 n){
   vec3 res=day(n);
   vec2 st=vec2(uSky(n),n.y);
   float r=floor(st.x*20.);
   vec2 tc=vec2(fract(st.x*20.),st.y*(2.94+random21(vec2(r,1.))*1.72)+.135);
   vec4 t=texture2D(greenTree,clamp(tc,vec2(.002),vec2(.998)));
   vec3 land=mix(vec3(.084,.112,.105),vec3(.258,.322,.365),smoothstep(-.13,.117,st.y));
   res=mix(land,res,smoothstep(.02,.145,st.y));
   float lum=dot(t.rgb,vec3(.26,.67,.07));
   if(season>2.5)t.rgb=vec3(.871,.917,1.)*smoothstep(.012,.311,lum);
   else if(season>1.5)t.rgb=vec3(1.58,.774,.242)*lum;
   else if(season<.5)t.rgb=vec3(1.432,1.0,.994)*lum;
   res=mix(res,t.rgb*(.7-.36*twilight),t.a*smoothstep(-.1,.05,st.y)*(1.-smoothstep(.74,1.,tc.y)));
   return res;
 }
 vec2 planar(vec3 p,vec3 n){
   vec3 a=abs(n);
   return (a.y>.65?p.xz:vec2(dot(p.xz,vec2(n.z,-n.x)),p.y));
 }
 float seams(vec2 uv,float t){
   vec2 edge=min(fract(uv),1.-fract(uv)),d=min(vec2(.2),fwidth(uv)*.55+.0001);
   vec2 r=smoothstep(vec2(0.),vec2(t)+d,edge);
   return 1.-min(r.x,r.y);
 }
 `;function ni(n,e,t={},i=""){n.onBeforeCompile=r=>{let s=Oi({daySky:at.sky,greenTree:at.arbor[0]},t);r.uniforms.elapsedT=Hl,r.uniforms.twilight=Ca,r.uniforms.season=_t;for(let[a,l]of Object.entries(s))r.uniforms[a]={value:l};r.vertexShader=Ym+r.vertexShader.replace("#include <worldpos_vertex>",`
 #include <worldpos_vertex>
 vec4 loc=vec4(transformed,1.);
 vec3 nrm=normal;
 coord=uv;origin=modelMatrix[3].xyz;cellSize=vec3(1.);
 #ifdef USE_INSTANCING
 loc=instanceMatrix*loc;
 nrm=normalize(mat3(instanceMatrix)*normal);
 origin=instanceMatrix[3].xyz;
 cellSize=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 #endif
 pWorld=(modelMatrix*loc).xyz;
 nWorld=normalize(mat3(modelMatrix)*nrm);
 `);let o=Object.keys(t).map(a=>"uniform sampler2D "+a+";").join(`
`);r.fragmentShader=Ym+Zm+o+`
`+r.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 raw=diffuseColor.rgb;
 vec3 eyeDir=normalize(pWorld-cameraPosition);
 vec2 stp=planar(pWorld,nWorld);
 float eyeDist=distance(pWorld,cameraPosition);
 ${e}
 if(season>2.5&&nWorld.y>.83&&pWorld.y>.19&&cellSize.x>.183&&cellSize.z>.19){
  float speckle=random21(floor(pWorld.xz*6.1));
  vec3 layer=vec3(.776,.852,.94)*(.968+.032*speckle);
  diffuseColor.rgb=mix(diffuseColor.rgb,layer,.849);
 }
 `).replace("#include <opaque_fragment>",`
 ${i}
 #include <opaque_fragment>
 `)},n.customProgramCacheKey=()=>e+"/"+i}var m5=`
 float litSide=abs(nWorld.y);
 bool clay=raw.r>raw.g*1.82&&raw.g>.034&&raw.g<.32&&raw.b<raw.g*.83;
 float grit=texture2D(plaster,stp*.32).r;
 if(litSide<.4&&clay){
  vec2 buv=stp/vec2(3.16,2.2);
  vec3 stone=texture2D(brickFace,buv).rgb;
  float m=dot(stone,vec3(.34,.46,.2));
  float edge=texture2D(brickFace,buv+vec2(.0008,-.0016)).g-stone.g;
  float variations=.967+.055*cos(floor(stp.y*3.8)*13.01+floor(stp.x*2.36));
  diffuseColor.rgb=raw*pow(max(stone/vec3(.616,.353,.244),vec3(.08)),vec3(1.31))*variations*clamp(1.+edge*1.75,.63,1.37);
  diffuseColor.rgb*=mix(.66,1.,smoothstep(.0,1.6,pWorld.y));
  diffuseColor.rgb*=1.-.11*exp(-max(0.,cellSize.y*.5-(pWorld.y-origin.y))*1.6);
 }else{
  float grime=texture2D(conc,stp*.52).r;
  diffuseColor.rgb*=.882+grit*.189+grime*.103;
  float h=cellSize.y;
  if(h>4.&&litSide<.35)diffuseColor.rgb*=.88+.12*smoothstep(.0,3.3,pWorld.y);
  if(litSide>.78)diffuseColor.rgb*=.93+grit*.15;
 }
 diffuseColor.rgb*=mix(.59,1.,smoothstep(-.17,1.42,pWorld.y));`;ni(mt,m5,{brickFace:at.wall,plaster:at.road,conc:at.pavers});ni(Qe,`
 float grit=texture2D(soil,stp*.67).r;
 float c=texture2D(dust,stp*.37).g;
 float speckle=clamp(.54+grit*1.5+c*.14,.48,1.73);
 float join=(cellSize.z>19.&&cellSize.x<3.)?0.:seams(stp*vec2(.62,1.14),.012);
 diffuseColor.rgb*=speckle*(1.-.2*join)*mix(.61,1.,smoothstep(-.1,.77,pWorld.y));`,{soil:at.road,dust:at.stone});ni(Le,`
 float r=smoothstep(-.3,.5,nWorld.x)*.6+.4;
 float glint=pow(max(0.,dot(reflect(eyeDir,nWorld),vec3(.55,.736,.399))),11.);
 diffuseColor.rgb*=.92+.18*glint;
 `,{},"outgoingLight=mix(outgoingLight,envAt(reflect(eyeDir,nWorld))*.71,.216)+vec3(.055)*glint;");var g5=`
 vec3 R=reflect(eyeDir,nWorld);
 float edgeAngle=1.-abs(dot(nWorld,eyeDir));
 float seed=random21(floor(origin.xz*3.2)+origin.y);
 vec2 rc=vec2(dot(pWorld.xz,vec2(nWorld.z,-nWorld.x))*.598,pWorld.y*.479);
 if(abs(nWorld.y)<.35){
   vec2 fw=fwidth(rc);
   float mast=seams(rc,.017);
   vec2 index=floor(rc);
   float faceNoise=random21(index+vec2(721.,34.));
   R.y+=.007*(faceNoise-.5);
   R.x+=.008*sin(index.x*18.+index.y*6.);
   R=normalize(R);
   vec3 env=envAt(R);
   vec3 coating=mix(vec3(.066,.183,.24),vec3(.156,.277,.313),faceNoise);
   vec3 tint=mix(.014+raw*.26,coating,.71);
   vec2 cell=fract(rc);
   float vert=.63+.37*smoothstep(.0,.18,cell.y)*(1.-smoothstep(.91,1.,cell.y));
   vec3 viewCol=tint*.239+env*vec3(.311,.51,.632)*(.65+.48*edgeAngle);
   viewCol*=vert*(.84+.19*faceNoise)*(.48+.52*smoothstep(0.,13.,pWorld.y));
   viewCol= mix(viewCol,vec3(.027,.047,.066),mast*.73);
   diffuseColor.rgb=viewCol*1.28;
   if(twilight>.5){
    float bulb=step(.67,random21(floor(rc/vec2(2.,1.48))));
    vec3 tungsten=vec3(.893,.392,.074)*(1.-mast)*(.27+bulb*.73)*(.677+faceNoise*.47)*vert;
    diffuseColor.rgb=diffuseColor.rgb*.671+env*vec3(.38,.29,.41)+tungsten*.49;
   }
 }
 `;ni(kr,g5,{},"outgoingLight=.23*diffuseColor.rgb+.78*outgoingLight;");var $m=`
 vec2 uv=coord;
 float id=random21(origin.xz+origin.yy*vec2(1.019,1.98));
 vec3 R=reflect(eyeDir,nWorld);
 float edge=1.-abs(dot(nWorld,eyeDir));
 float bank=step(.63,id);
 vec2 cuv=abs(uv-.5)*2.;
 vec2 shadow=smoothstep(vec2(.67,.64),vec2(.94,.96),cuv);
 float frame=max(cuv.x,cuv.y);
 vec2 pix=clamp(fwidth(uv),vec2(.0004),vec2(.025));
 float post=1.-smoothstep(.012,.014+pix.x,abs(uv.x-.5));
 float rail=1.-smoothstep(.012,.014+pix.y,abs(uv.y-.695));
 float trim=max(max(rail,post),smoothstep(.913,.945,frame));
 float blinds=1.-smoothstep(.002,.019,abs(fract(uv.y*23.)-.45));
 float curtain=1.-smoothstep(.02,.078,uv.y-(.22+id*.60));
 float high=step(.56,random21(vec2(origin.z+origin.y,origin.x)));
 vec3 interior=mix(vec3(.011,.027,.038),vec3(.16,.15,.133),curtain*high*(.8+.2*sin(uv.x*51.)));
 interior*=.9+.12*blinds;
 vec3 env=envAt(normalize(R+vec3(.006*id,.003*id,0)));
 vec3 tint=vec3(.22,.38,.52)*(.7+.43*id);
 vec3 face=interior*.49+tint*env*(.76+.93*edge)+raw*.123;
 face*=1.-.43*max(shadow.x,shadow.y);
 face*=.58+.42*smoothstep(0.,13.,pWorld.y);
 if(abs(nWorld.y)>.1||max(cellSize.x,cellSize.z)<.42)trim=1.;
 diffuseColor.rgb=mix(face,vec3(.163,.204,.227)+vec3(.1)*high,trim);
 diffuseColor.rgb*=1.-.83*step(.973,frame);
 if(twilight>.5){
  float bulb=step(.52,id);
  float lampshade=mix(.46,.97,step(.685,uv.y))-.152*sin(uv.x*71.+id*32.);
  vec3 up=vec3(1.51,.77,.192)*(.37+.557*lampshade);
  diffuseColor.rgb+=((1.-trim)*up*bulb+env*.22)*(1.-.73*max(shadow.x,shadow.y));
 }
 `,Jm="if(twilight>.5)outgoingLight+=diffuseColor.rgb*vec3(.571,.359,.21);";ni(co,$m,{},Jm);ni(Cf,$m+"diffuseColor.rgb*=1.12;",{},Jm);ni(Yn,`
 float m=seams(stp*vec2(1.25,1.4),.012);
 float grit=texture2D(surfaceTex,stp*.45).r;
 diffuseColor.rgb*=(.87+grit*.39)*(.993-.285*m);`,{surfaceTex:at.pavers});ni(kl,`
 vec2 uv=stp*.83;
 vec3 leaf=texture2D(shrub,fract(uv)*vec2(.4,.32)+vec2(.29,.34)).rgb;
 diffuseColor.rgb=(season>2.5?mix(leaf,vec3(.62,.693,.81),.51):season>1.5?leaf*vec3(1.355,.65,.46):leaf)*vec3(.67,.85,.82)*(.5+smoothstep(.02,1.28,pWorld.y));`,{shrub:at.hedge});ni(Rf,`
 vec2 p=pWorld.xz;
 float stone=texture2D(asphalt,p*.162+vec2(.151,.401)).r;
 float scatter=texture2D(asphalt,p*.529).r;
 diffuseColor.rgb=vec3(.113,.117,.121)*clamp((stone*2.13+.04)*(.76+scatter*.54),.21,1.91);
 `,{asphalt:at.road});ni(Ta.material,`
 vec2 p=pWorld.xz;
 vec3 c=pow(max(raw,vec3(.0001)),vec3(.4545));
 float green=smoothstep(.055,.116,min(c.g-c.r,c.g-c.b));
 float warm=smoothstep(.018,.061,c.r-c.b);
 float tar=(1.-smoothstep(.066,.13,abs(c.r-c.b)+abs(c.r-c.g)))*(1.-smoothstep(.611,.775,c.g));
 tar=max(tar,(1.-smoothstep(.01,.052,length(c-vec3(.507,.545,.592)))));
 float greenAlt=1.-smoothstep(.072,.184,length(c-vec3(.555,.701,.335)));
 green=max(green,greenAlt);
 float m=texture2D(plaza,p/vec2(3.9,3.6)).r;
 float n=texture2D(asphalt,p*.157+vec2(.151,.41)).r;
 vec3 vegetation=texture2D(turf,p*.215).rgb;
 float grain=texture2D(turf,p*.067).g;
 float relief=texture2D(turf,p*.213+vec2(.01,.05)).r;
 vec3 grass=vec3(.139,.267,.043)*pow(clamp(vegetation.g*1.86,.34,1.89),1.96)*(.6+.9*grain)*(.78+.41*relief);
 grass*=mix(.6,1.32,smoothstep(.45,.85,c.g));
 vec3 pathColor=mix(vec3(.293,.288,.264),vec3(.456,.434,.37),smoothstep(.75,.95,c.r));
 float urban=step(.106,c.r-c.g);
 pathColor=mix(pathColor,vec3(.289,.183,.139),urban);
 float seam=seams(p*vec2(1.53,1.53),.012);
 vec3 paving=pathColor*clamp(pow(m*2.08,1.66),.41,1.46)*(1.-.34*seam);
 float mottled=texture2D(asphalt,p*.57).r;
 vec3 roadSurface=vec3(.102,.109,.114)*clamp((n*2.13+.035)*(.76+mottled*.54),.27,1.9);
 vec3 col=mix(raw*(.89+n*.23),paving,warm*(1.-green));
 col=mix(col,roadSurface,tar);
 col=mix(col,grass,green);
 float r=length(p);
 if(r<49.6&&r>41.)col=paving;
 if(r>49.55&&r<63.49){
   float pix=min(.214,fwidth(r)*.53);
   float roadPaint=1.-smoothstep(.108,.143+pix,abs(r-56.));
   float theta=atan(p.y,p.x)*7.0028;
   float dash=smoothstep(.014,.049,fract(theta))*(1.-smoothstep(.46,.49,fract(theta)));
   float border=1.-smoothstep(.057,.105+pix,abs(r-49.883));
   col=mix(roadSurface,vec3(.701,.691,.581)*(.75+n*.47),max(dash*roadPaint,border*.876));
 }
 
 // Short mown turf, synthetic lanes and distance-filtered field paint.
 if(p.x < -198. && p.x > -326. && abs(p.y)<102.){
   vec2 h=abs(p+vec2(265.,0.));
   float track=length(vec2(h.x,max(h.y-45.,0.)));
   float pix=max(.002,fwidth(track)*.65);
   if(track<52.85){
    vec3 rubber=vec3(.041,.229,.367)*(.681+.667*n);
    float lineDist=abs(fract((track-36.)/1.45+.5)-.5)*1.45;
    float line=(1.-smoothstep(.077-pix,.077+pix,lineDist))*min(1.,.154/pix)*step(35.83,track)*step(track,47.8);
    col=mix(rubber,vec3(.743,.837,.872),line);
    if(track<35.78){
     col=vec3(.421,.188,.091)*(.7+.56*n);
     if(h.x<=34.9&&h.y<=53.4){
      float cuts=.839+.167*mod(floor((p.y+52.5)/7.5),2.);
      vec3 turfCol=vec3(.083,.244,.057)*cuts*(.58+vegetation.r*.81)*(.7+.6*grain);
      float d=min(h.y,min(abs(h.x-33.)+max(.0,h.y-51.),abs(h.y-51.)+max(.0,h.x-33.)));
      d=min(d,abs(length(h)-9.16));
      d=min(d,abs(length(h)-.21));
      d=min(d,min(abs(h.x-20.)+max(.0,abs(h.y-43.)-8.),abs(h.y-35.)+max(.0,h.x-20.)));
      d=min(d,min(abs(h.x-9.)+max(.0,abs(h.y-48.5)-2.5),abs(h.y-46.)+max(.0,h.x-9.)));
      col=mix(turfCol,vec3(.841,.852,.704),(1.-smoothstep(.084-max(.002,fwidth(d)*.57),.084+max(.002,fwidth(d)*.57),d))*min(1.,.24/(.004+fwidth(d))));
     }
    }
   }
 }
 if(p.x>68.&&p.x<378.){
   float v=min(abs(p.y+21.),abs(p.y-17.));
   if(v<4.991){
     float offset=abs(fract((p.x-211.47)/7.375+.5)-.5);
     float mark=(1.-smoothstep(.079,.114+min(.11,fwidth(v)*.51),v))*(1.-smoothstep(.235,.249,offset));
     float pavementLine=1.-smoothstep(.064,.103+min(.128,fwidth(v)*.56),abs(v-4.61));
     col=mix(roadSurface,vec3(.697,.651,.568)*(.74+m*.41),max(mark,pavementLine));
     if(abs(p.x-73.)<1.481||abs(p.x-136.)<1.427){
       float stepDist=abs(fract(p.y+.5)-.5);
       col=mix(col,vec3(.719,.729,.694),1.-smoothstep(.194,.203+min(.08,fwidth(v)*.44),stepDist));
     }
   }
 }
 float isWater=(1.-smoothstep(.018,.121,length(c-vec3(.262,.61,.61))));
 if(isWater>.04){
   vec2 ripple=p*.8;float w=sin(ripple.x*2.6+elapsedT*1.7)+cos(ripple.y*4.+elapsedT*2.);
   vec3 R=reflect(eyeDir,normalize(vec3(.018*w,1.,.036*(n-.48))));
   col=mix(col,vec3(.018,.135,.135)*(.8+n*.38)+envAt(R)*(.19+.096*w),isWater);
 }
 if(season>2.5){
   vec3 powder=vec3(.754,.834,.957)*(.766+.26*grain+.163*m);
   float cleared=clamp(tar*1.06,0.,1.);
   float dust=mix(.224,.49,warm)*(1.-cleared*.74);
   float cover=mix(dust,1.,green);
   if(r>=49.57&&r<63.51)cover=.076;
   if(isWater>.22)cover=.49;
   if(p.x<-210.&&p.x>-319.&&abs(p.y)<98.)cover=.65;
   float flurry=smoothstep(.56,.72,n*.512+m*.496);
   col=mix(col,powder,clamp(cover+.19*flurry,0.,1.));
 }else if(season>1.5){
   col*=mix(vec3(1.03,.984,.93),vec3(1.38,.794,.545),green);
 }else if(season<.5)col*=mix(vec3(1.),vec3(1.22,1.123,1.124),green);
 diffuseColor.rgb=col;`,{plaza:at.pavers,asphalt:at.road,turf:at.turf});var xs=new rt(new Rr(487,40,26),new Ot({uniforms:{horizon:{value:ht.fog.color},softHorizon:{value:0},twilight:Ca,season:_t,elapsedT:Hl,daySky:{value:at.sky},greenTree:{value:at.arbor[0]}},side:In,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Zm+`varying vec3 dir;
 uniform vec3 horizon;uniform float softHorizon;
 void main(){
  vec3 d=normalize(dir);
  vec3 c=day(d);
  float s=clamp(dot(d,normalize(mix(season>1.5&&season<2.5?vec3(.43,.688,.981):vec3(.6,.864,.427),vec3(-.74,.25,-.54),twilight))),0.,1.);
  c+=vec3(1.,.78,.49)*(pow(s,13.)*.124+pow(s,81.)*.255+smoothstep(.9991,.9998,s));
  c+=twilight*vec3(1.,.441,.079)*(pow(s,87.)*.533+pow(s,515.)*.713+smoothstep(.9993,.99961,s));
  c=mix(c,horizon,softHorizon*(1.-smoothstep(-.029,.055,d.y)));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`}));xs.frustumCulled=!1;xs.renderOrder=-50;ht.add(xs);var If=new nn,jd=[];for(let n=0;n<9;n++){let e=n*2.9,t=Kd(n*4)*1.26,i=Math.abs(n-4)*2.3;jd.push(e-.62,t+.3,i+.29,e,t,i,e,t,i-.25,e+.66,t+.31,i+.25,e,t,i,e,t,i-.25)}var Qd=new xt;Qd.setAttribute("position",new Xe(jd,3));var x5=new rt(Qd,new It({color:"#355069",side:vt}));If.add(x5);ht.add(If);function e0(n){xs.position.copy($e.position),Hl.value=n,If.position.set(-123+42*Math.sin(n*.105),40+Kd(n*.3)*3,96*Math.sin(n*.052-.28)),If.rotation.y=n*.052;let e=Qd.attributes.position;for(let t=0;t<9;t++)for(let i of[0,3])e.setY(t*6+i,jd[t*18+i*3+1]+.48*Kd(n*5+t*9));e.needsUpdate=!0}var Wl=new O;function Pi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Wl.copy(e),Wl[i]=0,Wl.normalize();let c=.5*o/(o+a),u=1-Wl.angleTo(n)/l;return Math.sign(Wl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ho=class n extends Wn{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,m=new O,g=.5/o;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/x)){case 0:m.set(1,0,0),d[S+0]=Pi(m,c,"z","y",s,i),d[S+1]=1-Pi(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),d[S+0]=1-Pi(m,c,"z","y",s,i),d[S+1]=1-Pi(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),d[S+0]=1-Pi(m,c,"x","z",s,e),d[S+1]=Pi(m,c,"z","x",s,i);break;case 3:m.set(0,-1,0),d[S+0]=1-Pi(m,c,"x","z",s,e),d[S+1]=1-Pi(m,c,"z","x",s,i);break;case 4:m.set(0,0,1),d[S+0]=1-Pi(m,c,"x","y",s,e),d[S+1]=1-Pi(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),d[S+0]=Pi(m,c,"x","y",s,e),d[S+1]=1-Pi(m,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:v5,cos:_5,min:vs,max:po,PI:t2,sqrt:y5,abs:Df,hypot:fw}=Math,_s=(n=0,e=0,t=0)=>new O(n,e,t),_n=2*t2,Km=_s(0,1,0),b5=new wn,jm=new Wn,Qm=new Vt(.5,.5,1,9),M5=new Vt(.5,.5,1,24),S5=new Rr(.5,9,7),w5=new ho(1,1,1,1,.095),T5=new Hn,e2=new je,E5=_s(),Lf=new Sn,A5=_s(),Ce=new pt,de=new pn({specular:4539969,shininess:46}),Mi=new It,hw=new pn({specular:10066327,shininess:72}),Ra=new pn({transparent:!0,opacity:.21,depthWrite:!1,side:vt,specular:8755880}),Uf=new It({transparent:!0,depthWrite:!1,color:1840672,opacity:.35,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});function n2(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new gi(i);return r.colorSpace=Jt,r.anisotropy=4,r}Uf.map=n2(96,96,n=>{let e=n.createRadialGradient(48,48,0,48,48,48);e.addColorStop(0,"#fff"),e.addColorStop(.28,"#ffffffd8"),e.addColorStop(.63,"#ffffff65"),e.addColorStop(1,"#ffffff00"),n.fillStyle=e,n.fillRect(0,0,96,96)});var t0=new Map;function ui(n,e,t,i,r=!1,s=!1){if(t0.has(n))return t0.get(n);let o=n2(e,t,i),a=r?It:pt,l=new a({map:o,transparent:s,depthWrite:!s,alphaTest:s?.09:0});return t0.set(n,l),l}function C5(n,e,t,i,r=!0,s="sans-serif"){let o=[n,e,t,i,r,s].join("|"),a=vs(1536,Math.round(po(128,150*i))),l=Math.round(a/i);return ui(o,a,l,(c,u,h)=>{t&&(c.fillStyle=t,c.fillRect(0,0,u,h)),c.font="800 "+Math.floor(vs(h*.78,u*.95/n.length))+"px "+s,c.fillStyle=e,c.textAlign="center",c.textBaseline="middle";let f=vs(u/(n.length+.23),h*1.35);for(let d=0;d<n.length;d++)c.fillText(n[d],u*.5+f*(d-(n.length-1)/2),h*.531)},r,!t)}function Yi(n=1946){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Ff(n=!1,e=44){let t=new Ar,i=Yi(e),r=new Map,s=[],o=[],a=[],l=[],c=new je,u="",h=new Map,f=new Me;function d(H,W,oe,Y,Q,fe,xe,ye,Oe=Ce,ke=0,et=!0){ke!=null&&ke.isQuaternion?Lf.copy(ke):Array.isArray(ke)?Lf.setFromEuler(T5.set(ke[0],ke[1],ke[2],"YXZ")):Lf.setFromAxisAngle(Km,ke),e2.compose(A5.set(oe,Y,Q),Lf,E5.set(fe,xe,ye)).premultiply(c);let ue=H.id+" "+Oe.id+" "+(et?1:0)+" "+u,pe=r.get(ue);pe||(pe={geo:H,m:Oe,cast:et,matrices:[],colors:[],zone:u},r.set(ue,pe)),pe.matrices.push(...e2.elements),f.set(W),pe.colors.push(f.r,f.g,f.b)}function x(H,W,oe,Y,Q){let fe=c;c=new je().makeRotationY(Y),c.setPosition(H,W,oe),c.premultiply(fe),Q(),c=fe}function m(H,W){let oe=u;u=H,W(),u=oe}function g(H,W,oe){return _s(H,W,oe).applyMatrix4(c)}function p(H,W,oe,Y,Q,fe,xe,ye=Ce,Oe=0,ke=!0){d(jm,H,W,oe,Y,Q,fe,xe,ye,Oe,ke)}function S(H,W,oe,Y,Q,fe,xe,ye=Ce,Oe=0,ke=!1){d(S5,H,W,oe,Y,Q,fe,xe,ye,Oe,ke)}function w(H,W,oe,Y,Q,fe,xe,ye=Ce,Oe=0,ke=!0){d(w5,H,W,oe,Y,Q,fe,xe,ye,Oe,ke)}function _(H,W,oe,Y,Q,fe,xe=Ce,ye=0,Oe=!1){d(b5,H,W,oe,Y,Q,fe,1,xe,ye,Oe)}function T(H,W,oe,Y,Q,fe,xe=Ce,ye=0){_(H,W,oe,Y,Q,fe,xe,[-t2/2,ye,0])}function D(H,W,oe,Y,Q,fe,xe=Q,ye=Ce,Oe=0,ke=!0,et=!1){d(et?M5:Qm,H,W,oe,Y,Q,fe,xe,ye,Oe,ke)}let N=_s(),F=new Sn;function C(H,W,oe,Y,Q,fe,xe,ye,Oe=Ce,ke=!1,et=!1){N.set(Q-W,fe-oe,xe-Y);let ue=N.length();ue<1e-5||(F.setFromUnitVectors(Km,N.normalize()),d(et?jm:Qm,H,(Q+W)/2,(fe+oe)/2,(xe+Y)/2,ye,ue+.001,ye,Oe,F,ke))}function A(H,W,oe,Y,Q=.008,fe=0){T(16777215,H,Q,W,oe,Y,Uf,fe)}function B(H,W,oe,Y,Q,fe,xe="#fffaeb",ye=null,Oe=!0,ke){_(16777215,W,oe,Y,Q,fe,C5(H,xe,ye,Math.round(20*Q/fe)*.05,Oe,ke))}function V(H,W,oe,Y,Q=4,fe=0,xe=0,ye=!1){let Oe=g(H,0,W),ke=Math.atan2(c.elements[8],c.elements[0])+xe;s.push({x:Oe.x,z:Oe.z,w:oe*.5,d:Y*.5,top:Oe.y+Q,bottom:Oe.y+fe,c:_5(ke),s:v5(ke),r:po(oe,Y)*.74+1.2,steppable:ye})}function $(H,W,oe,Y,Q=2.4){let fe=g(H,0,W);o.push({x:fe.x,z:fe.z,target:oe,text:Y,r:Q,angle:Math.atan2(c.elements[8],c.elements[0])})}function ee(){for(let H of r.values()){let W=H.colors.length/3,oe=new Xn(H.geo,H.m,W);if(oe.instanceMatrix.array.set(H.matrices),oe.instanceColor=new tr(new Float32Array(H.colors),3),oe.receiveShadow=H.m!==Uf&&!H.m.isMeshBasicMaterial,oe.castShadow=H.cast,oe.matrixAutoUpdate=!1,oe.computeBoundingSphere(),H.m===Uf&&(oe.renderOrder=-2),H.zone){let Y=h.get(H.zone);Y||(Y=new nn,Y.name=H.zone,t.add(Y),h.set(H.zone,Y)),Y.add(oe)}else t.add(oe)}r.clear()}return{scene:t,indoor:n,solid:s,doors:o,links:a,underfoot:l,marks:h,draw:d,at:x,part:m,world:g,box:p,bulb:S,pad:w,panel:_,plate:T,cyl:D,rod:C,ao:A,sign:B,collider:V,doorway:$,finish:ee,r:i}}function n0(n,e,t,i){let{solid:r,indoor:s,bounds:o}=n,a=s?.182:.278,l=s?1.76:1.79,[c,u,h,f]=o;e.x=po(c+a,vs(u-a,e.x)),e.z=po(h+a,vs(f-a,e.z));let d=0,x=s?.01+n.ceiling:41;for(let p=0;p<2;p++)for(let S of r){let w=e.x-S.x,_=e.z-S.z;if(Df(w)>S.r||Df(_)>S.r)continue;let T=w*S.c-_*S.s,D=w*S.s+_*S.c,N=T-po(-S.w,vs(S.w,T)),F=D-po(-S.d,vs(S.d,D)),C=N*N+F*F;if(C>a*a)continue;if(S.steppable&&t>=S.top-.24||t>S.top-.001&&i<=0){d=po(d,S.top);continue}if(S.bottom>t+l-.005){x=vs(x,S.bottom);continue}if(e.y>=S.top-.001||e.y+l<=S.bottom)continue;let A=0,B=0;if(C>1e-9){let V=a/y5(C)-1;A=N*V,B=F*V}else S.w-Df(T)<S.d-Df(D)?A=(T<0?-1:1)*(S.w+a)-T:B=(D<0?-1:1)*(S.d+a)-D;e.x+=A*S.c+B*S.s,e.z+=B*S.c-A*S.s}let m=e.y+l>x;m&&(e.y=x-l);let g=e.y<=d+1e-4;return g&&(e.y=d),{head:m,ground:g}}function lr(n,e={},t="",i=0){let r=i?new pn({specular:i,shininess:57}):new pt;return ni(r,n,e,t),r}var gt=lr(`
 float micro=texture2D(speck,stp*.61).x;
 float fade=texture2D(slabs,stp*vec2(.09,.04)).y;
 float p=mix(.64,1.,smoothstep(-.25,2.,pWorld.y));
 float drip=smoothstep(.76,.999,coord.y)*.064;
 diffuseColor.rgb*=(.832+.24*micro+.163*fade)*p*(1.-drip);
`,{speck:at.road,slabs:at.stone}),Vr=lr(`
 vec2 tex=stp*vec2(.29,.233);
 vec3 grain=texture2D(stone,tex).rgb;
 vec2 grid=stp*vec2(4.3,11.25);
 grid.x+=.5*mod(floor(grid.y),2.);
 float s=seams(grid,.032)*clamp(1.-fwidth(grid.y),0.,1.);
 float k=random21(floor(grid));
 float band=1.-smoothstep(.112,.127,abs(fract((pWorld.y+.321)/3.95)-.5));
 float v=(.949+.105*k)*(.67+grain.x*.4+.25*grain.g);
 diffuseColor.rgb*=v*(1.-.16*s)*(1.-.24*band)*mix(.66,1.,smoothstep(-.25,2.,pWorld.y));
`,{stone:at.wall}),ct=lr(`
 float flake=texture2D(chip,stp).g;
 diffuseColor.rgb*=.87+.21*flake;
`,{chip:at.stone},`
 vec3 R=reflect(eyeDir,nWorld);
 outgoingLight=mix(outgoingLight,envAt(R)*vec3(.8,.91,.97),.145);
`,7369075),i2=lr(`
 vec2 q=stp*vec2(3.7,7.4);q.x+=mod(floor(q.y),2.)*.5;
 float fade=1.-smoothstep(.27,1.04,length(fwidth(q)));
 float u=seams(q,.026);
 float dark=random21(floor(q));
 vec2 tile=stp*.15;
 float green=texture2D(cement,tile).r;
 float tone=texture2D(speck,stp*.61).g;
 vec3 c=raw*(.658+.41*tone+.43*green)*mix(1.,(.885+.23*dark)*(1.-u*.242),fade);
 if(season>2.5)c=mix(c,vec3(.76,.812,.933),clamp(green*.91+tone*.4-.16,.04,.85));
 diffuseColor.rgb=c;
`,{cement:at.pavers,speck:at.road}),En=lr(`
 vec2 q=stp*vec2(1.22,1.76);
 vec3 c=raw*(.564+texture2D(cement,stp*.28).g*.84+texture2D(speck,stp).g*.32);
 c*=1.-.35*seams(q,.009)*clamp(1.-length(fwidth(q))*2.,0.,1.);
 if(season>2.5)c=mix(c,vec3(.741,.813,.917),.24);
 diffuseColor.rgb=c;
`,{cement:at.stone,speck:at.road}),i0=lr(`
 vec3 blade=texture2D(grass,stp*.319).rgb;
 float rough=texture2D(variation,stp*.069).r;
 float n=.67+rough*.77;
 vec3 c=raw*(blade*.99+vec3(.41,.46,.36))*n;
 if(season>2.5)c=vec3(.73,.798,.91)*(.738+.23*blade.g+.3*rough);
 else if(season>1.5)c*=vec3(1.53,.927,.676);
 else if(season<.5)c*=vec3(1.145,1.073,1.12);
 diffuseColor.rgb=c;
`,{grass:at.turf,variation:at.pavers}),ys=lr(`
 float token=random21(floor(origin.xz*4.3)+floor(origin.y)*13.5);
 vec2 uv=coord;
 vec2 side=vec2(nWorld.z,-nWorld.x);
 float fr=clamp(abs(dot(-eyeDir,nWorld)),.01,1.);
 vec2 offset=vec2(dot(eyeDir.xz,side),eyeDir.y)*vec2(.132,.098)/(.12+fr);
 vec2 b=uv+offset;
 vec3 R=reflect(eyeDir,nWorld);
 R.y+=(fract(token*7.45)-.5)*.018;
 vec3 reflectColor=envAt(R);
 vec3 lining=mix(vec3(.095,.217,.25),vec3(.507,.38,.277),step(.75,fract(token*43.)));
 if(token>.64)lining=vec3(.65,.699,.74);
 float a=.062+fract(token*4.33)*.42;
 float curtain=(1.-smoothstep(a-.015,a,abs(b.x-.5)));
 float ribs=.713+.19*sin(39.*b.x)+.13*cos(93.*b.x);
 float shade=smoothstep(.0,.12,b.y)*(1.-smoothstep(.72,.99,b.y));
 vec3 hom=mix(lining*ribs*(.11+.185*shade),vec3(.009,.017,.019)*(.76+.55*shade),curtain);
 float lamp=step(.447,fract(token*32.61));
 if(twilight>.5){
  vec3 amber=mix(vec3(.997,.532,.156),vec3(.929,.811,.58),step(.65,fract(token*5.1)));
  hom=mix(hom*.23,amber*mix(.314*ribs,.63,curtain)*(.81+.19*shade),lamp);
 }
 float rim=seams(uv,.023);
 float div=seams(uv*vec2(3.,1.),.026)*.94;
 float fanlight=1.-smoothstep(.004,.014+fwidth(uv.y)*.54,abs(uv.y-.759));
 float metal=max(max(div,fanlight),rim);
 vec3 windowCol=hom+reflectColor*vec3(.198,.36,.429)*(.51+.66*pow(1.-fr,2.));
 windowCol*=.82+.18*smoothstep(.0,.115,min(uv.x,1.-uv.x));
 vec3 frame=mix(vec3(.278,.288,.289),vec3(.49,.529,.54),token)*(1.-twilight*.66);
 diffuseColor.rgb=mix(windowCol,frame,metal);
`,{},"outgoingLight=.71*diffuseColor.rgb+.29*outgoingLight;"),mo=lr(`
 float seed=random21(floor(origin.xz*4.93)+floor(origin.y)*2.);
 vec3 R=reflect(eyeDir,nWorld);
 R.y+=.014*(seed-.47);
 R.x+=.0018*sin(coord.x*14.);
 vec3 env=envAt(normalize(R));
 float fresnel=.414+.45*pow(1.-abs(dot(nWorld,eyeDir)),2.);
 float internalY=pWorld.y+eyeDir.y*2.55;
 float internalX=dot(pWorld.xz+eyeDir.xz*2.55,vec2(nWorld.z,-nWorld.x));
 float slab=smoothstep(.01,.092,fract((internalY+.18)*.25));
 float bars=step(.059,fract(internalX*.309));
 float temp=fract(internalX*.316-1.1*floor(internalY*.25));
 float lo=(1.-smoothstep(.008,.025,abs(fract(internalY*.25)-.817)))*step(.44,temp);
 vec3 inside=mix(vec3(.014,.03,.032),vec3(.253,.125,.044),twilight)*(.26+.74*slab)*(.26+.74*bars);
 inside+=vec3(1.,.854,.597)*lo*(.13+.66*twilight);
 vec3 tint=raw*(.086+.086*seed);
 float edge=1.-.393*seams(coord,.009);
 float roof=smoothstep(0.,.155,coord.y);
 diffuseColor.rgb=(env*(fresnel+.19*seed)*vec3(.527,.723,.812)+tint+inside)*edge*(.746+.254*roof);
`,{},"outgoingLight=.29*outgoingLight+.71*diffuseColor.rgb;",4210752),r2=lr(`
 float glow=.55+.45*sin(coord.y*3.14);
 vec3 mirror=envAt(reflect(eyeDir,nWorld));
 diffuseColor.rgb=raw*.065+glow*vec3(.028,.021,.015)+mirror*vec3(.085,.124,.164);
 diffuseColor.rgb+=twilight*glow*vec3(.43,.222,.084);
`,{},"outgoingLight=.19*outgoingLight+.81*diffuseColor.rgb;"),Nf=lr("",{},"outgoingLight+=vec3(1.,.626,.319)*(.03+twilight*1.2);");var s2=new pt;ni(s2,`
 vec2 pitch=coord*cellSize.xz;
 vec2 p=pitch*vec2(.863,.224);
 float textureValue=texture2D(bed,stp*.19).g;
 float join=seams(p,.023)*(1.-smoothstep(.14,.68,length(fwidth(p))));
 float edge=min(min(pitch.x,pitch.y),min(cellSize.x-pitch.x,cellSize.z-pitch.y));
 diffuseColor.rgb*=(.70+.49*textureValue+.16*random21(floor(p)))*(1.-.246*join)*mix(.5,1.,smoothstep(.11,.73,edge));
`,{bed:at.pavers});function r0(n,e,t,i,r,s=0){let{box:o,collider:a}=n,l=r==="hall",c=l?4:e>40?3:e>15.7?1:0,u=l?.325:.211,h=11713214;o(l?8950938:11974578,0,.013,0,e-.23,.048,t-.227,s2,0,!1);for(let x of[-1,1]){let m=x*(t-.238)*.5;o(i,0,u/2,m,e,u,.224,gt),o(h,0,u,m,e+.081,.077,.304,ct),o(i,x*(e-.237)*.5,u/2,0,.221,u,t-.246,gt),o(h,x*(e-.237)*.5,u,0,.299,.076,t-.379,ct)}let f=l?2:1,d=(e-1.19)/Math.max(c,1);for(let x=0;x<f;x++)for(let m=0;m<c;m++){let g=(m-(c-1)*.5)*d,p=l?(x-.5)*7.6:-.77,S=l?4.48:3.289,w=l?2.79:2.39,_=l?.743:.936;o(6647929,g,.114,p,S+.512,.195,w+.481,ct),o(i,g,_*.511,p,S,_,w,gt),o(6056816,g,_-.204,p,S+.085,.31,w+.094,de),o(11056569,g,_+.032,p,S+.269,.145,w+.25,ct);for(let T of[-1,1])for(let D of[-.318,0,.318])o(10199715,g+S*D,_-.199,p+T*(w*.5+.055),.075,.319,.032,Ce,0,!1);a(g,p,S+.271,w+.256,_+.107,0)}if(!l&&s===0&&e>40)for(let x of[-1,1]){let m=e*.163*x;o(8489097,m,.216,1.81,1.18,.39,1.04,gt),o(10855579,m,.515,1.81,.91,.198,.89,gt),o(h,m,.641,1.81,1.077,.084,1.028,ct),a(m,1.81,1.1,1.047,.69)}}var o2=new pt;ni(o2,`
 if(abs(nWorld.y)<.39){
  vec2 span=vec2(abs(nWorld.z)*cellSize.x+abs(nWorld.x)*cellSize.z,cellSize.y);
  vec2 q=coord*max(vec2(1.),floor(span/vec2(3.,3.29)));
  vec2 edge=abs(fract(q)-.51);
  vec2 mask=1.-smoothstep(vec2(.189,.202),vec2(.302,.273),edge);
  float light=random21(floor(q)+floor(origin.xz));
  vec3 tone=mix(vec3(.086,.129,.177),vec3(.304,.368,.383),light);
  if(twilight>.5&&light>.635)tone=vec3(1.47,.898,.517);
  diffuseColor.rgb=mix(raw,tone,mask.x*mask.y*.86);
 }
`);function a2(n,e){let t=Yi(9044);n.part("far",()=>{let i=[11972002,10850435,13286608,11776169,11047035,12368553];function r(s,o,a,l){n.at(s,0,o,a,()=>{for(let c=0;c<l;c++){let u=(c-(l-1)*.5)*24.5+t()*4,h=-t()*18,f=13+t()*19,d=16+t()*8,x=10+t()*6;n.box(i[Math.floor(t()*6)],u,f/2,h,d,f,x,o2,0,!1),n.box(9343634,u,f,h,d+.8,.61,x+.71,Ce,0,!1),t()>.21&&n.box(11051417,u+.41,f+1.05,h,4.6,2.1,4.74,Ce,0,!1)}})}r(5,-68,0,8),r(10,138,Math.PI,8),r(-93,32,Math.PI/2,8),r(117,32,-Math.PI/2,8)}),n.part("garden",()=>{for(let i=0;i<35;i++){let r=-81+i*5.4+t();e(r,-47-t()*10,11+13*t(),i%3,1.51,!0),e(-72-t()*9,r+35,14+t()*7,i%2,1.33,!0),e(94+t()*10,r+33,12+t()*10,i%3,1.42,!0),e(r,117+t()*8,13+11*t(),i%3,1.44,!0)}})}var{PI:s0,sin:l2,cos:c2}=Math,R5=13949664,u2=11819316,o0=11253951,Bf=2634812;function h2(n,e,t,i,r=.38,s=.152){let{box:o,collider:a}=n;for(let l=0;l<t;l++){let c=(t-l)*s,u=i+(l+.5)*r;o(12629932,0,c/2,u,e,c,r+.003,En,0,!1),o(15720908,0,c-.022,u+r*.5,e+.034,.044,.049),a(0,u,e,r,c,0,0,!0)}}function d2(n,e,t,i){let{box:r,panel:s,rod:o}=n,a=e/i;r(Bf,0,t*.5,-.067,e+.16,t+.054,.087);for(let l=0;l<i;l++)n.at(a*(l-(i-1)*.5),0,0,0,()=>{s(8952728,0,t*.5,.015,a-.044,t-.078,r2),r(Bf,-a/2,t*.5,.047,.067,t,.11,de,0,!1),r(16570821,0,1.2,.056,a-.071,.081,.04,Ce,0,!1),r(11417638,0,1.21,.082,.078,.076,.021,Ce,0,!1);let c=(l%2?-1:1)*(a/2-.132);o(o0,c,.77,.138,c,1.61,.138,.038,ct);for(let u of[.79,1.59])o(o0,c,u,.019,c,u,.156,.035,ct)});for(let l of[.072,2.29,t-.05])r(Bf,0,l,.046,e+.09,.093,.106,ct,0,!1);r(Bf,e/2,t/2,.034,.069,t,.13,ct,0,!1)}function f2(n,e=4){let{panel:t,box:i}=n;for(let r=0;r<3;r++){let s=2.44+3.98*r;for(let o=0;o<e;o++){let a=(o-(e-1)*.5)*2.75;i(5976102,a,s,.029,1.38,2.16,.114,Ce,0,!1),t(8557731,a,s,.095,1.17,1.95,ys),i(15127223,a,s-1.14,.12,1.48,.112,.27,gt)}}}function a0(n,e){let{box:t,at:i,panel:r,rod:s,ao:o,cyl:a,sign:l,collider:c,doorway:u}=n,h=e===1?1:-1,f=24.7;t(u2,0,6.24,-13.95,2*f,12.48,20,Vr),t(6383979,0,12.6,-13.95,2*f+.5,.32,20.68,ct),c(0,-13.95,2*f,20,12.82),i(0,12.76,-13.95,0,()=>r0(n,2*f+.416,20.65,9201495,"hall"));for(let S of[-1,1]){let w=S*12.4;t(13594689,w,6.2,-2.91,4.65,12.4,5.85,Vr),c(w,-2.91,4.65,5.85,12.4);for(let _=0;_<3;_++){for(let T=0;T<3;T++)for(let D=0;D<3;D++){let N=w+(T-1)*.864,F=2.14+3.99*_+(D-1)*.84;t(10438698,N,F,.046,.456,.45,.058,Vr,0,!1),r(7351583,N,F+.018,.079,.316,.317,Ce),t(13861714,N,F-.151,.082,.313,.042,.096,Ce,0,!1)}for(let T of[-.13,.18])t(9255208,w,3.88+_*4+T,.045,4.66,.141,.061,Vr,0,!1)}if(t(9801094,w,.205,.027,4.62,.41,.11,gt,0,!1),t(8076848,w,12.53,-2.914,4.74,.19,6.02),i(S*(f+.01),0,-14,S*s0/2,()=>f2(n,6)),S===h){let _=S*15.05;t(9193521,_,7.83,-.146,4.824,15.66,4.73,Vr),c(_,-.146,4.84,4.73,15.66);for(let T of[0,S*s0/2])i(_,0,-.146,T,()=>{for(let D=0;D<3;D++)for(let N=0;N<7;N++){let F=(D-1)*1.54,C=1.32+N*2.157;r(7178891,F,C,2.456,1.55,2.153,mo),t(9741227,F,C+1.067,2.5,1.536,.083,.12,ct,0,!1)}for(let D=0;D<4;D++)t(9806247,(D-1.5)*1.54,7.855,2.536,.092,15.21,.134,ct);t(12107969,0,.17,2.478,4.84,.34,.16,ct),t(4675426,0,14.61,2.58,4.76,.16,.27,ct)});t(6715009,_,15.12,-.146,5.054,.18,5.435),t(10858164,_,15.61,-.146,5.27,.808,5.63,ct),t(14013391,_,16.03,-.146,5.35,.091,5.74,ct);for(let T=0;T<3;T++){let D=(18.04+2.8*T)*S;t(11553323,D,6.14,-1.47,.489,12.28,.602,Vr),c(D,-1.47,.509,.622,12.37)}t(9540497,20*S,12.37,-2.73,9.58,.27,3.66,de);for(let T=0;T<3;T++)for(let D=0;D<3;D++){let N=(17.23+D*2.84)*S,F=2.23+T*3.942;r(6588567,N,F,-3.892,2.72,3.032,mo);for(let C of[-.55,.55])t(11454924,N,F+C,-3.816,2.74,.084,.103,de,0,!1);t(u2,N+1.437*S,F,-3.655,.351,3.951,.616,Vr)}}else t(12083513,S*19.74,6.235,-3.43,9.96,12.47,4.72,Vr),c(S*19.74,-3.43,9.96,4.72,12.47),i(S*19.74,0,-1.06,0,()=>f2(n,3))}let d=15.42,x=-11.49,m=.799,g=16,p=m*2/g;for(let S=0;S<g;S++){let w=-m+(S+.5)*p,_=2*d*Math.tan(p/2);i(l2(w)*d,0,x+c2(w)*d,w,()=>{for(let T=0;T<4;T++){let D=4.89+T*2.026;r(4547187,0,D,.021,_+.019,2.033,mo),t(4609889,0,D-1.013,.078,_+.04,.093,.12,de,0,!1)}(S<4||S>=12)&&(r(3230804,0,2.057,.012,_+.05,3.54,mo),t(11843766,0,.26,.005,_+.029,.518,.16,ct),t(6648953,0,2.7,.046,_,.089,.142,ct,0,!1)),c(0,-2.762,_+.04,5.725,12.54),t(5529707,-_*.5,6.38,.085,.083,12.76,.166,de,0,!1),S%2===0&&(t(7831946,-_*.5,12.13,.97,.211,.32,3.3,ct),s(6779259,-_*.5,10.44,.22,-_*.5,12.22,2.25,.13,ct,!1,!0)),t(5792361,0,12.25,-2.701,_+.068,.27,5.672,de),t(9082006,0,12.411,-2.701,_+.079,.095,5.63,ct),S>=2&&S<14&&(t(11192519,0,3.654,1.32,_+.295,.115,2.526,Ra,0,!1),t(o0,-_*.527,3.577,1.29,.097,.149,2.91,ct),t(6386811,0,3.68,2.613,_+.287,.198,.131,ct),S%2===0&&s(9609643,-_*.52,4.763,.18,-_*.52,3.747,2.44,.054,de));for(let T=0;T<4;T++){let D=.47+T*.558;t(T===3?14869726:11779007,0,12.465,D,_+D*p+.01,.214,.243,ct)}})}for(let S of[-m,-m*.5,0,m*.5,m])i(l2(S)*(d+.293),0,x+c2(S)*(d+.293),S,()=>{t(10267056,0,6.101,0,.542,12.2,.516,ct),t(5596012,0,11.117,.015,.559,2.38,.552,ct);for(let w=1;w<9;w++)t(6384236,0,w*1.255,.012,.544,.024,.51,de,0,!1);t(R5,0,.395,0,.65,.79,.62,gt)});for(let S of[-1,1]){let w=S*.197;i(Math.sin(w)*d,.292,x+Math.cos(w)*d+.01,w,()=>d2(n,5.754,3.4,4))}c(0,-2.384,21.307,5.29,12.52),t(4673625,0,12.184,-3.738,21.994,.42,7.63,Ce),t(10069416,0,12.445,-3.691,21.52,.15,7.73,ct),t(13551285,0,3.147,4.612,7.141,.863,.361,ct),l(e===1?"学生一食堂":"学生二食堂",0,3.154,4.805,5.355,.911,"#aa1c14",null,!0,"serif"),t(12562076,0,.147,3.955,14.81,.294,3.99,En),t(8923422,0,.301,4.774,10.65,.014,1.99),c(0,3.955,14.81,3.99,.294,0,0,!0),h2(n,14.9,2,5.95,.58,.147),u(0,5.36,"hall"+e,e===1?"走进一食堂":"走进二食堂",5.45),o(0,4,30,6),o(0,7,14,2.7);for(let S of[-1,1])o(S*15.5,-.342,21,10.7)}function Xl(n,e=0,t=!0){let{at:i,box:r,panel:s,collider:o,sign:a,ao:l,doorway:c}=n,u=e===1,h=e===2,f=u?20.26:19.87,d=u?11710634:h?15520415:15461610,x=u?14862483:h?16245180:15897419,m=u?7829111:h?6644833:11580854;function g(w,_,T=f){let D=h?3.067:3.31,N=_*D,F=10.65;r(d,0,T*.5,-F/2,N,T,F,gt),o(0,-F/2,N,F,T+.052),t&&i(0,T+.03,-F/2,0,()=>r0(n,N,F,d,"dorm",w));let C=h?3.63:u?3.723:1.2;if(r(m,0,C/2,-F/2,N+.057,C,F+.104,gt),r(u?12033653:13093582,0,T-.079,-F/2,N+.136,.204,F+.186,ct,0,!1),u)for(let A of[-1,1])r(x,A*(N-.153)/2,T*.5,.045,.174,T,.165,gt);for(let A=0;A<6;A++){let B=2.12+A*3.134;A>0&&r(u?15127206:11779265,0,B-1.573,.048,N+.04,u?.298:.044,u?.144:.054,gt,0,!1);for(let V=0;V<_;V++){if(w===0&&A===0&&Math.abs(V-(_-1)*.5)<1.92)continue;let $=(V-(_-1)/2)*D,ee=(V+1)%6===2||(V+1)%6===3,H=h?1.867:u?1.62:2.133,W=h?2.21:u?1.957:1.84,oe=!u&&!h&&ee&&A>0?x:u?A===0?5724507:9868689:h?10918273:12763578,Y=ee&&!h&&!u&&A>0;if(s(4475207,$,B,.115,H+.147,W+.168,Ce),s(7638678,$,B,.127,H,W,ys),Y){for(let Q of[-1,1])r(oe,$+Q*(H*.5+.143),B,.186,.276,W+.496,.564,gt),r(oe,$,B+Q*(W*.5+.117),.186,H+.081,.243,.563,gt);r(11884842,$,B-W*.5-.237,.186,H+.581,.047,.568,gt,0,!1)}else t&&(r(h?11644328:13421252,$,B-W*.5-.093,.139,H+.209,h?.152:.081,h?.77:.26,gt,0,!1),u||r(11317166,$,B+W*.5+.085,.084,H+.178,.062,.153,gt,0,!1));if(h&&A>0){if(r(10721411,$,B-W*.5-.383,.103,H+.029,.392,.187,gt,0,!1),t)for(let Q=0;Q<3;Q++)r(6839111,$,B-W*.5-.246-.102*Q,.212,H-.177,.021,.031,de,0,!1);r(10328205,$,B-W*.5+.134,.413,H+.092,.051,.061,de,0,!1);for(let Q of[-1,1])r(9537913,$+Q*H*.5,B-W*.5+.087,.413,.046,.274,.079,de,0,!1)}if(u&&w!==0&&A>0)for(let Q=0;Q<3;Q++)r(14730911,$,B-W/2-.254-.167*Q,.091,H-.068,.1,.086,gt,0,!1);if(A===0&&t){for(let Q=-5;Q<=5;Q++)r(7173489,$+H*Q/11,B,.213,.023,W,.05,de,0,!1);for(let Q of[-.55,.55])r(9146769,$,B+Q,.214,H+.103,.041,.055,de,0,!1)}}}for(let A=0;A<_;A++)if(h||(A+3)%6===1){let B=(A-_/2)*D;if(h)r(x,B,11.611,.228,.461,16.06,.593,gt);else if(!u){r(11184805,B,9.696,.177,.16,19.329,.144,de),r(15131097,B-.032,9.744,.245,.079,19.395,.085,de,0,!1);for(let V=0;V<6;V++)r(7566711,B,1.52+V*3.18,.18,.23,.119,.281,de,0,!1)}}for(let A of[-1,1])u&&A===-Math.sign(w)||i(A*(N/2+.084),0,-F/2,A*s0/2,()=>{for(let B of[-1,1])r(h?11902077:13158590,3.798*B,T*.512,0,.64,T*.971,.182,gt);for(let B=0;B<6;B++)r(10658980,0,3.57+B*3.14,.009,10.682,.071,.111,gt,0,!1),s(5076360,0,2.154+B*3.14,.098,1.69,1.842,ys)});t&&l(0,.196,N*1.32,4.15)}if(u){i(0,0,-1.3,0,()=>g(0,6,f-.391));for(let w of[-1,1])i(w*15.92,0,.152,0,()=>g(w,4,f+.43)),i(w*28.99,0,-1.74,0,()=>g(w,4))}else g(0,h?18:19);if(!t)return;let p=u?.78:.3;i(0,0,u?-1.3:0,0,()=>{r(7172463,0,1.91,.167,8.92,3.806,.292,gt),i(0,p,.363,0,()=>d2(n,4.03,3.298-p,4));for(let w of[-1,1])r(x,w*3.389,1.96,.801,1.538,3.846,1.633,gt),r(15592162,w*3.36,2.1,1.652,.627,1.017,.067,gt),a("公寓",w*3.36,2.1,1.693,.529,.328,"#434644","#f2d697"),r(7502192,w*4.035,p/2+1.743,1.184,.141,3.385-p,2.108,de);r(12501695,0,3.671,1.296,8.641,.421,3.08,ct),r(14803157,0,3.696,2.826,8.819,.517,.171,gt),a("学生公寓",0,3.69,2.916,3.147,.574,"#7a2419",null,!0,"serif"),r(13617597,0,p/2,1.529,8.7,p,3.12,En),o(0,1.529,8.71,3.12,p,0,0,!0),o(0,.392,8.03,.795,3.84);for(let w of[-1,1])o(w*3.35,1.19,1.64,1.22,3.79);h2(n,8.81,u?5:2,3.09,.408,u?.156:.15);for(let w of[-1,1])r(11052183,w*4.31,p*.72,2.743,.307,p*1.44,5.34,En),r(15589834,w*4.31,p*1.43,2.743,.415,.12,5.43,gt);l(0,3.01,14,8.55),c(0,3.42,"room","参观四人寝",5.54)})}var ql=class n extends rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new on;let i=this,r=t.color!==void 0?new Me(t.color):new Me(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Ci,h=new O,f=new O,d=new O,x=new je,m=new O(0,0,-1),g=new Et,p=new O,S=new O,w=new Et,_=new je,T=this.camera,D=new jn(s,o,{samples:c,type:rr}),N=new Ot({name:l.name!==void 0?l.name:"unspecified",uniforms:df.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});N.uniforms.tDiffuse.value=D.texture,N.uniforms.color.value=r,N.uniforms.textureMatrix.value=_,this.material=N,this.onBeforeRender=function(F,C,A){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(A.matrixWorld),x.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),x.extractRotation(A.matrixWorld),m.set(0,0,-1),m.applyMatrix4(x),m.add(d),S.subVectors(f,m),S.reflect(h).negate(),S.add(f),T.position.copy(p),T.up.set(0,1,0),T.up.applyMatrix4(x),T.up.reflect(h),T.lookAt(S),T.far=A.far,T.updateMatrixWorld(),T.projectionMatrix.copy(A.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(T.projectionMatrix),_.multiply(T.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(T.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let V=T.projectionMatrix;w.x=(Math.sign(g.x)+V.elements[8])/V.elements[0],w.y=(Math.sign(g.y)+V.elements[9])/V.elements[5],w.z=-1,w.w=(1+V.elements[10])/V.elements[14],g.multiplyScalar(2/g.dot(w)),V.elements[2]=g.x,V.elements[6]=g.y,V.elements[10]=g.z+1-a,V.elements[14]=g.w,i.visible=!1;let $=F.getRenderTarget(),ee=F.xr.enabled,H=F.shadowMap.autoUpdate;F.xr.enabled=!1,F.shadowMap.autoUpdate=!1,F.setRenderTarget(D),F.state.buffers.depth.setMask(!0),F.autoClear===!1&&F.clear(),F.render(C,T),F.xr.enabled=ee,F.shadowMap.autoUpdate=H,F.setRenderTarget($);let W=A.viewport;W!==void 0&&F.state.viewport(W),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return D},this.dispose=function(){D.dispose(),i.material.dispose()}}};ql.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var{PI:m2,sin:I5,cos:P5}=Math,Pt=new pt,ii=new pt;function l0(n,e){n.onBeforeCompile=t=>{t.uniforms.noiseMap={value:at.road},t.uniforms.slabMap={value:at.pavers};let i=`varying vec3 wp;varying vec2 texel;
`;t.vertexShader=i+t.vertexShader.replace("#include <worldpos_vertex>",`
   #include <worldpos_vertex>
   vec4 P=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    P=instanceMatrix*P;
   #endif
   wp=(modelMatrix*P).xyz;texel=uv;
  `),t.fragmentShader=i+`uniform sampler2D noiseMap;uniform sampler2D slabMap;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+e)},n.customProgramCacheKey=()=>e}l0(Pt,`
 vec2 q=vec2((wp.x+wp.y+wp.z)*.81,wp.y*5.18+wp.z*4.733+.15*wp.x);
 float n=texture2D(noiseMap,q*.282).g;
 float p=.871+.31*n+sin(q.y*32.+n*3.)*.026;
 diffuseColor.rgb*=p;
`);l0(ii,`
 vec3 weave=texture2D(noiseMap,texel*1.3).rgb;
 diffuseColor.rgb*=.827+weave*.458;
`);var g2=new pn({specular:1579032,shininess:54});l0(g2,`
 vec2 uv=wp.xz*1.24;
 vec2 dist=min(fract(uv),1.-fract(uv));
 vec2 stroke=1.-smoothstep(vec2(.0),vec2(.003)+fwidth(uv)*.68,dist);
 float mask=max(stroke.x,stroke.y)*(1.-smoothstep(.05,.8,length(fwidth(uv))));
 float grit=texture2D(slabMap,uv*.065).r;
 float marbling=texture2D(noiseMap,uv*.145).r;
 float value=clamp(.88+grit*.147+marbling*.11,.74,1.2);
 diffuseColor.rgb*=value*(1.-.367*mask);
`);function D5(n,e,t){let i=new ql(new wn(n,e),{clipBias:.003,textureWidth:472,textureHeight:304,multisample:0}),r=i.material;return r.transparent=!0,r.depthWrite=!1,r.fragmentShader=r.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
   vec2 p=vUv.xy/vUv.w;
   vec2 a=vec2(.0019,.0048);
   vec3 b=base.rgb*.2;
   b+=.13*(texture2D(tDiffuse,p+a).rgb+texture2D(tDiffuse,p-a).rgb);
   a.x=-a.x;
   b+=.13*(texture2D(tDiffuse,p+a).rgb+texture2D(tDiffuse,p-a).rgb);
   a*=vec2(.31,2.8);
   b+=.14*(texture2D(tDiffuse,p+a).rgb+texture2D(tDiffuse,p-a).rgb);
   float sheen=clamp(.62+.076*vUv.w,.65,1.26);
   gl_FragColor=vec4(b,sheen*${t.toFixed(2)});
 `),i.renderOrder=-1,i.rotation.x=-m2/2,i.position.y=.002,i}var Gw=new It({color:16777215});function Of(n,e,t,i){let r=Ff(!0,i),s=i===3;r.ceiling=t,r.bounds=[-n/2,n/2,-e/2,e/2],r.box(s?14732712:15062721,0,-.047,0,n+.04,.094,e+.04,g2,0,!1);let o=D5(n,e,s?.077:.168);r.scene.add(o),r.box(s?16184041:16050645,0,t+.064,0,n+.32,.119,e+.43,Ce,0,!1),r.box(16051938,0,t*.5,e*.5+.121,n+.36,t,.24,Ce,0,!1);for(let u of[-1,1])r.box(8615783,u*(n*.5-.02),.052,0,.06,.104,e);let a=new Ii(16772568,.82);a.position.set(-.4,1.3,1.41),r.scene.add(a);let l=new Dr(16768930,s?1.83:6,s?4.3:10,1.8);l.position.set(s?.54:2.7,s?1.481:3.22,s?1.14:1.92),r.scene.add(l),r.light=(u,h)=>{let{sun:f,hemi:d}=r;f.position.set(s?13:-56,u?20:47,s?-104:-96),f.color.setHex(u?16750947:16773847),f.intensity=u?.45:s?2.253:1.972,d.color.setHex(u?16769733:16774371),d.groundColor.setHex(u?14790534:15328220),d.intensity=(s?2.237:2.473)*(u?.876:1),a.intensity=u?.87:.71,a.color.setHex(u?16764549:15136255),l.intensity=(s?.694:5.61)*(u?1.6:.86)},r.animate=(u,h,f,d)=>{let x=d.extensions.has("EXT_color_buffer_float");o.visible=x&&!h&&f.aspect>.2};let c=s?-8:-.66;r.plate(10264440,0,c,0,106,103);for(let u of[-1,1])r.at(29*u,c,-24,-u*.65,()=>p2(r));r.at(1,c,-39,.076,()=>p2(r));for(let u=-6;u<=6;u++){let h=Or[u%3===0?1:0].distant,f=(s?1.14:1.04)*(.76+r.r()*.43);r.draw(h.geometry,16383971,u*5.52,c,-e*.5-12.3-r.r()*9.07,f*1.2,f,f*1.2,h.material,r.r()*_n,!1)}return r}function p2(n){n.box(15325369,0,7.37,0,29,14.74,8,gt,0,!1);for(let e=-5;e<=5;e++)for(let t=0;t<5;t++)e%3===0&&n.box(15243865,e*2.49,1.69+t*2.86,4.076,2.11,2.1,.14,gt,0,!1),n.panel(10069161,e*2.49,1.69+t*2.86,4.157,1.8,1.82,ys)}function zf(n,e,t,i,r=.24,s=6976117){let{box:o,panel:a}=n,l=e/i;o(14868431,0,r*.5,.062,e,r,.211,Ce),o(14536113,0,r,.1,e+.11,.093,.237,Pt);for(let c=0;c<=i;c++){let u=l*(c-i/2);o(s,u,t*.5,0,.066,t,.105,de),c<i&&a(10667979,u+.5*l,(t+r)*.5,.028,l-.013,t-r,Ra)}for(let c of[r+.057,t-.064,t-.816])o(s,0,c,.053,e,.066,.076,de)}function kf(n,e,t="返回室外"){let{at:i,box:r,panel:s,sign:o,rod:a,doorway:l,ao:c}=n;i(0,0,e,m2,()=>{r(10258802,0,1.18,.076,1.334,2.36,.176,Pt),r(15655627,0,1.127,.186,1.187,2.254,.065,Pt);for(let u of[-1,1])r(14996665,u*.53,1.104,.242,.05,2.2,.036,Pt);for(let u=0;u<4;u++)r(11049344,0,.266+u*.046,.229,.56,.025,.013,de);r(9143677,-.451,.965,.235,.087,.22,.035,de),a(9604739,-.452,1.02,.275,-.25,1.02,.275,.037,de),o("净月 · 吉财",0,1.66,.224,.587,.165,"#fdf0ce","#185956"),c(0,.11,1.517,.463),l(0,.698,"exit",t,1.506)})}var L5=new Vt(.372,.48,1,13),U5=new Rr(.5,7,4);function bs(n,e,t,i,r,s=15789539,o=!1){let{draw:a,cyl:l,rod:c,ao:u,r:h}=n;a(L5,s,e,t+.169*r,i,.372*r,.343*r,.372*r,Ce,0,!1),l(s,e,t+.31*r,i,.398*r,.077*r,.398*r,de,0,!1),l(4666154,e,t+.351*r,i,.338*r,.016*r,.338*r,Ce,0,!1);for(let f=0;f<(o?15:10);f++){let d=f*2.399,x=I5(d),m=P5(d),g=(.086+h()*.213)*r,p=(.396+h()*(o?.653:.267))*r;c(4414507,e,t+.348*r,i,e+x*g,t+p,i+m*g,.017*r),a(U5,[1729583,5872697,3441220,8891201][f%4],e+x*g,t+p,i+m*g,.164*r,(o?.382:.226)*r,.033*r,Ce,[.47+h()*.733,d,.109],!1)}u(e,i,.641*r,.599*r,t+.006)}var{PI:F5,cos:N5,sin:B5,abs:Zw,pow:c0}=Math;function u0(n,e,t,i,r,s,o,a,l){let c=ui("sculpture"+e,Math.round(152*s/o),152,(_,T,D)=>{_.fillStyle="#fff",_.textBaseline="middle",_.textAlign="center",_.lineJoin="round",_.font='1000 132px "PingFang SC","Microsoft Yahei",sans-serif';let N=_.measureText(e),F=N.actualBoundingBoxAscent,C=N.actualBoundingBoxDescent;_.translate(T*.5,D*.5),_.scale((T-19)/N.width,(D-18)/(F+C)),_.lineWidth=6.36,_.strokeStyle="#fff",_.strokeText(e,0,(F-C)/2),_.fillText(e,0,(F-C)/2)},!1,!0);c.alphaTest=.39,c.transparent=!1,c.depthWrite=!0,c.side=vt;let u=c.map.image,f=u.getContext("2d").getImageData(0,0,u.width,u.height).data,d=u.width,x=u.height,m=[],g=[];function p(_,T){return _>=0&&_<d&&T>=0&&T<x&&f[(T*d+_)*4+3]>=111}function S(_,T,D,N){_=_/d-.5,T=.5-T/x,D=D/d-.5,N=.5-N/x;let F=m.length/3;m.push(_,T,-.5,D,N,-.5,D,N,.5,_,T,.5),g.push(F,F+2,F+1,F,F+3,F+2)}for(let _=0;_<x;_++)for(let T=0;T<d;T++)p(T,_)&&(p(T-1,_)||S(T,_,T,_+1),p(T+1,_)||S(T+1,_+1,T+1,_),p(T,_-1)||S(T+1,_,T,_),p(T,_+1)||S(T,_+1,T+1,_+1));let w=new xt;w.setAttribute("position",new Xe(m,3)),w.setIndex(g),w.computeVertexNormals(),n.draw(w,l,t,i,r,s,o,a,Ce,0,!1),n.panel(l,t,i,r+a*.5,s,o,c),n.panel(l,t,i,r-a*.5,s,o,c)}function O5(n){let{rod:e,cyl:t,draw:i,collider:r}=n,s=15262940,o=(h,f)=>{let d=h/48*F5*2,x=f/11,m=B5(d),g=N5(d),p=1/c0(c0(m,6)+c0(g,6),1/6);return[2.67*m*p*x,2.922+1.731*(1-x)**2+.183*x*p,2.67*g*p*x]},a=[],l=[];for(let h=0;h<=11;h++)for(let f=0;f<=48;f++){a.push(...o(f,h));let d=f+49*h;f>0&&h>0&&l.push(d,d-49,d-1,d-1,d-49,d-50)}let c=new xt;c.setAttribute("position",new Xe(a,3)),c.setIndex(l),c.computeVertexNormals();let u=new pt({side:vt});i(c,16447472,0,0,0,1,1,1,u,0,!0);for(let h=0;h<48;h++)e(s,...o(h,11),...o(h+1,11),.05);for(let h=0;h<4;h++){let f=o(6+h*12,11);e(s,f[0],.021,f[2],...f,.082,de,!0),r(f[0],f[2],.09,.09,3.2);for(let d=1;d<=11;d++)e(11909044,...o(6+h*12,d),...o(6+h*12,d-1),.021)}t(13155218,0,4.656,0,.082,.47,.082,de)}function x2(n){let{box:e,at:t,panel:i,sign:r,ao:s,collider:o,rod:a}=n;e(7354412,0,4.506,-5.13,20.31,9.01,10.344,gt),e(7877671,0,6.65,.022,20.52,5.018,1.18,gt),o(0,-4.838,20.31,10.138,9.16),e(12366757,0,9.162,0,20.711,.118,1.29,ct);for(let l=-10;l<10;l+=1.25)e(4465960,l,6.624,.616,.015,4.96,.017,Ce,0,!1);for(let l of[4.953,6.133,7.331,8.579])e(4728356,0,l,.616,20.29,.023,.018,Ce,0,!1);for(let l=-3;l<=3;l++){let c=l*2.64;e(4661790,c,6.84,.635,2.41,2.114,.041,Ce,0,!1),i(8557463,c,6.84,.663,2.28,1.968,ys),e(12170154,c,5.769,.667,2.411,.036,.201,ct,0,!1)}e(5057573,0,4.154,.862,20.446,.199,2.01,Pt);for(let l=-4;l<5;l++){let c=l*2.08;e(10775371,c,2.246,.321,.134,3.79,.244),i(4615808,c+.05,2.2,.298,1.92,3.506,mo),e(16773302,c,4.016,1.373,.414,.098,.355,Nf)}e(15262681,-1.648,1.81,.414,6.249,2.473,.123),r("I",-2.266,2.098,.498,.219,.55,"#452e27"),r("♥",-1.872,2.098,.498,.552,.552,"#cb3534"),r("吉财",-1.056,2.098,.498,1.09,.55,"#452e27"),r("财经超市",4.912,4.791,.678,5.663,.834,"#fff1c6"),e(15789539,-1.741,.165,2.324,7.552,.331,1.075),o(-1.741,2.324,7.676,1.025,1.825);for(let l=0;l<3;l++)u0(n,"财经里"[l],-4.514+l*1.199,1.011,2.28,1.337,1.463,.568,[16733736,2395356,14889107][l]);u0(n,"MARKET",.193,1.353,2.281,3.72,.736,.451,16562215),u0(n,"生活市集",.191,.679,2.279,3.749,.802,.468,16760106),s(-1.608,2.32,9.72,2.1,.04);for(let l of[-1,1]){let c=l*8.91;e(8865584,c,.347,1.417,1.716,.664,1.963,Pt),e(10245178,c,.735,1.417,1.846,.139,1.978,Pt),e(4995114,c,.812,1.417,1.488,.042,1.66);let u=n.plant;u&&u(c,1.413,1.38),o(c,1.417,1.736,1.97,.807)}t(4.436,0,6.239,.029,()=>O5(n));for(let l=0;l<4;l++)e(8413516,-1.61,.025,6.513+l*.783,8.467,.003,.033,Ce,0,!1);n.plate(13548702,0,.024,6.829,20.89,13.671,En)}function v2(n){let{box:e,rod:t,cyl:i,sign:r,ao:s,collider:o}=n;for(let a of[-1,1])e(14540249,.546*a,.636,0,.061,1.285,.44,de);e(14540510,0,.061,0,1.166,.111,.447,de),e(16184818,0,1.312,0,1.239,.124,.496,de),e(15327703,0,.433,.201,1.15,.678,.065,de);for(let a=0;a<10;a++){let l=a*.101-.461;i(1519195,l,.658,.064,.083,.86,.091,Ce,0,!1),i(1910329,l,1.156,.064,.026,.18,.026,de,0,!1),i(2369857,l,.929,.064,.088,.049,.096,Ce,0,!1)}r("共享雨伞",0,.566,.238,.791,.204,"#ac3e30"),e(12146497,0,.19,.241,1.146,.051,.027,Ce,0,!1),s(0,0,1.467,.927),o(0,0,1.12,.463,1.292)}function _2(n){let{sin:e,cos:t}=Math,i=Yi(371),r=[],s=[],o=new xt;for(let l=0;l<9;l++){let c=l*2.399,u=.106+i()*.141,h=t(c),f=e(c),d=.056*h,x=.063*f,m=.011+.008*i();r.push(d-m*f,0,x+m*h,d+m*f,0,x-m*h,d*(1.47+i()),u,x*(1.39+i()));let g=.389+i()*.195;s.push(.052,.108,.019,.065,.127,.018,.218,g,.093)}o.setAttribute("position",new Xe(r,3)),o.setAttribute("color",new Xe(s,3));let a=new Ot({uniforms:{season:_t,twilight:Ca,windClock:ms},vertexColors:!0,side:vt,vertexShader:`uniform float season,twilight,windClock;
   varying vec3 tint;
   void main(){
    vec3 root=instanceMatrix[3].xyz;
    vec3 blade=mat3(instanceMatrix)*position;
    float d=length(cameraPosition-root);
    blade.y*=1.-smoothstep(9.,19.,d);
    blade.x+=blade.y*(.095+.142*sin(1.4*windClock+root.x*.934+root.z*.82));
    gl_Position=projectionMatrix*viewMatrix*vec4(root+blade,1.);
    tint=color*instanceColor*mix(vec3(.97,.936,.702),vec3(.513,.342,.365),twilight);
    if(season<.5)tint*=vec3(1.24,1.03,1.27);
    if(season>1.5)tint*=vec3(1.457,.704,.536);
   }`,fragmentShader:`varying vec3 tint;
   void main(){
    gl_FragColor=vec4(tint,1.);
    #include <colorspace_fragment>
   }`});n.part("tufts",()=>{let l=new Me;for(let[c,u,h,f]of n.underfoot){let d=window.__lite?.54:.238;for(let x=.08;x<h*2-.2;x+=d)for(let m=.08;m<f*2-.2;m+=d){let g=c-h+x+.228*i(),p=u-f+m+.224*i(),S=(.548+i()*.742)*(.946+.162*t(.993*g)+.204*e(1.27*p)),w=.67+i()*.479+.147*e(g*.512+p*.691);l.setRGB(w*(.78+.3*i()),w,w*(.59+.38*i())),n.draw(o,l,g,.071,p,1.245,S,1.245,a,i()*Math.PI*2,!1)}}})}var{cos:f0,sin:Gf,PI:cr,hypot:u7}=Math,z5=new Ir(.315,.029,4,18);function k5(n,e){let{box:t,draw:i,rod:r,ao:s}=n,o=2697512;for(let l of[-.552,.552]){i(z5,o,l,.35,0,1,1,1,Ce);for(let c=0;c<5;c++){let u=cr*c/5;r(10329232,l-f0(u)*.303,.35+Gf(u)*.303,0,l+f0(u)*.303,.35-Gf(u)*.303,0,.008,de)}t(o,l,.353,0,.081,.076,.095,de,0,!1)}let a=(l,c,u,h,f,d)=>r(l,c,u,0,h,f,0,d,de,!1,!0);a(e,-.55,.351,-.103,.836,.032),a(e,-.55,.351,-.032,.32,.033),a(e,-.04,.32,.43,.741,.055),a(e,-.032,.32,-.17,.946,.045),a(e,.44,.756,-.112,.661,.035),a(o,.55,.35,.37,1.03,.033),r(o,.376,1.024,-.25,.376,1.024,.25,.04,de),t(o,-.152,.914,0,.268,.074,.141),t(4211262,.611,.803,0,.276,.218,.317,de),t(o,.611,.919,0,.287,.021,.335,de),t(1579805,.611,.936,0,.264,.011,.298),t(15197649,.755,.79,0,.016,.064,.095),s(0,0,1.94,.71,.027)}function V5(n,e){let{at:t,r:i,box:r,collider:s}=n;for(let o=0;o<e;o++){let a=(o-(e-1)*.5)*.842;o!==2&&(t(a,.018,i()*.258,cr/2+i()*.38-.19,()=>k5(n,[2723493,13813421,2770497,16231475,14373930,3106945][o%6])),s(a,.047,.552,1.53,1.04))}r(6840920,0,.136,-.676,e*.856,.136,.106,de)}function G5(n){let{box:e,ao:t,collider:i}=n;for(let r of[-.85,.85])e(3620671,r,.218,0,.083,.431,.455,de),e(3620671,r,.563,-.22,.075,.647,.066,de);for(let r=0;r<4;r++)e(r%2?9982768:11955261,0,.465,r*.134-.156,2.23,.065,.122),e(r%2?11297333:10308906,0,.568+r*.111,-.188,2.23,.096,.047);t(0,0,3.2,1.61,.038),i(0,0,2.29,.59,.935)}function H5(n){let{box:e,cyl:t,collider:i,ao:r}=n;t(5330005,0,2.126,0,.091,4.233,.091,de),t(5264984,0,.254,0,.236,.46,.236,de),t(4081219,0,4.247,0,.592,.093,.592,ct),t(16183510,0,4.412,0,.406,.243,.406,Nf),t(4408131,0,4.576,0,.78,.099,.78,de),e(998981,0,1.981,.063,.25,.506,.072),i(0,0,.156,.156,4.62),r(0,0,1.12,1,.023)}function W5(){let n=ui("willow",256,512,(t,i,r)=>{let s=Yi(846);for(let o=0;o<22;o++){let a=20+s()*215,l=s()*166,c=r-l-s()*140;t.beginPath(),t.moveTo(a,l-90),t.bezierCurveTo(a-19,128,a+s()*24,l+c*.72,a,l+c),t.strokeStyle="#556631",t.lineWidth=1.6,t.stroke();for(let u=0;u<32;u++){let h=a+5*Gf(u*.18+o),f=l+u*c/32;t.fillStyle=["#788f32","#546f28","#b5c852","#748e27","#a4ae45"][Math.floor(5*s())],t.beginPath(),t.ellipse(h,f,1.625+s()*.91,7+s()*9,(u%2?1:-1)*(.05+s()*.5),0,_n),t.fill()}}}),e=new pt({map:n.map,side:vt,alphaTest:.359});return e.onBeforeCompile=t=>{t.uniforms.windClock=ms,t.uniforms.season=_t,t.vertexShader=`uniform float windClock;
`+t.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  transformed.x+=.046*cos(1.6*windClock+position.x+instanceMatrix[3].x)*(1.-uv.y);
  `),t.fragmentShader=`uniform float season;
`+t.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  if(season>2.5)diffuseColor.rgb=vec3(.42,.398,.376)*diffuseColor.g+.125;
  else if(season>1.5)diffuseColor.rgb*=vec3(2.18,.86,.4);`)},e}function X5(n,e){let{rod:t,panel:i,r,ao:s,collider:o}=n;t(6771006,0,0,0,.17,3.26,.035,.471,Ce,!0),o(0,0,.464,.464,3.15),s(0,0,6,5,.071);for(let a=0;a<10;a++){let l=_n*a/10,c=5.35+r()*2.31,u=.817+r()*2.36,h=f0(l)*u,f=Gf(l)*u,d=Or[0].close;a===0&&n.draw(d.geometry,12635251,0,1.85,0,.787,.672,.8,d.material,1.7,!0),t(6048058,.14,2.29+r()*.8,.051,h*.74,c,f*.74,.171),t(6508349,h*.74,c,f*.74,h*1.12,c+.16,f*1.12,.081);for(let x=0;x<4;x++){let m=2.476+r()*2.67;i([14084805,11852685,16053718][x%3],h+r()*1.72-.86,c-m*.5+.443+r()*.516,f+r()*1.56-.78,1.15+r()*1.06,m,e,[.19*r(),r()*_n,.26*r()-.13],x<3)}}}function Vf(n,e,t,i,r,s,o){let a=n.r;window.__lite&&(s=Math.ceil(s/4));let l=new js(.5,1,3,1,!0);for(let c=0;c<s;c++){let u=e+(a()-.5)*i,h=t+(a()-.5)*r,f=.081+o*(.28+.75*a()),d=a(),x=d<.67?6522164:10335308;for(let m=0;m<3;m++)n.draw(l,x,u,f/2,h,.064,f,.049,Ce,[a()*.68,a()*_n,a()*.69-.345],!1);d>.76&&n.draw(q5,d>.84?16761643:d<.796?16250076:15232316,u,f+.022,h,.102,.065,.11,Ce,[.39*a(),d*_n,.22],!1)}}var q5=new Cr(.5,0);function y2(n){let{box:e,at:t,plate:i,part:r,ao:s,collider:o,r:a,draw:l}=n,c=new Set;function u(x,m,g,p=0,S=1,w=!1){let _=Or[p],T=g/10.63,D=S*T*(.91+.15*a()),N=a()*_n,F=new Me(.73+a()*.23,.8+a()*.17,.66+a()*.23);for(let C of w?[_.distant]:[_.wood,_.close])c.add(C.material),l(C.geometry,F,x,.024,m,D,T,D,C.material,N,!0);w||(o(x,m,.243,.243,4),s(x,m,5*T,4.85*T,.084))}function h(x,m,g=1){let p=Sa;c.add(p.material),l(p.geometry,16121814,x,g*.451,m,1.39*g,g,1.29*g,p.material,a()*_n,!0),s(x,m,2.49*g,1.85*g,.085)}n.leaves=c,n.plant=h,i(7706441,0,-.096,20,419,415,i0),i(11899262,8.25,0,33,105.1,114,i2),i(13287336,38.94,.023,1.79,34.67,12.38,En,-.501),i(10782324,39.21,.025,3.518,31.51,.232,En,-.501),i(10782324,39.21,.025,1.632,31.51,.246,En,-.501);let f=(x,m,g,p)=>{e(11117718,x,.018,m,g+.34,.106,p+.34,En),i(7442762,x,.073,m,g,p,i0),n.underfoot.push([x,m,g*.5,p*.5])};i(12036506,9,.01,36,7,91,En),i(12036506,5,.013,36,84,5.5,En);for(let x of[-1,1])i(9470586,9+x*3.404,.014,36,.098,91,En),i(9470586,5,.017,36+x*2.63,84,.118,En);for(let x of[7.44,8.08,16.28,16.62,27.35,27.69,30.05])i(12235944,0,.014,x,42,.179,En);for(let x of[-2,-1,0,1,2])i(14398110,6.65*x,.015,16.86,.254,22.17,En);for(let x of[[-25.4,15.52,13.27,29.21],[-25.4,47.59,13.27,28.35],[-6.42,55,18.83,26.81],[28,57.15,22.71,21.55],[29,20.4,21.571,17.36],[5.6,78.56,34.87,3.76],[43.46,15.44,4.28,11.772]])f(...x);let d=W5();for(let[x,m]of[[-15.01,15.892],[17.21,14.11],[31.98,50.477],[2.19,62.74]])r("willow",()=>t(x,0,m,a()*_n,()=>X5(n,d)));r("walks",()=>{for(let[x,m,g,p]of[[-11,6.3,0,7],[16,5.1,0,9],[-34.4,15.5,cr/2,11],[-34.4,38.9,cr/2,9],[40.6,52.22,-cr/2,8],[51.66,-4.339,-.401,10],[33.7,-9.1,-.401,9],[-5,81,cr,8]])t(x,0,m,g,()=>V5(n,p));for(let[x,m,g]of[[-12.51,11.2,.159],[40.83,7.85,cr-.49],[38.6,78.99,.7],[14.38,11.3,-.264],[-11.58,29.92,1.21],[-17.17,49.13,1.57],[2,38.5,0],[29.8,42.68,cr],[14.47,56.7,-cr/2],[-17.12,72,0],[26,70.7,cr]])t(x,0,m,g,()=>G5(n));for(let[x,m]of[[-15.15,9.028],[20.1,6.375],[-14.067,27.22],[-18,49.61],[2.257,41.54],[15.38,29.84],[16.16,55.13],[-13.7,74],[26.3,68.85],[36,33.492],[29.788,8.515],[43.794,7.741],[46.885,73.9],[-20.612,71.238]])t(x,0,m,0,()=>H5(n))}),r("flower",()=>{Vf(n,-25.334,15.54,12.72,28.6,1165,.28),Vf(n,-25.39,47.5,12.11,27.4,1857,.288),Vf(n,25.034,20.67,12.18,16.43,873,.309),Vf(n,-5.163,46.62,16.71,10.305,439,.34)}),r("garden",()=>{for(let x of[-1,1])for(let m=0;m<4;m++){let g=6.09+x*(7.53+m*1.486),p=79.64-a()*.73;h(g,p,1.38+a()*.26)}for(let x=0;x<4;x++)h(35.03+1.4*x,-12.14+.52*x,1.15);for(let x=0;x<6;x++)h(53.23+1.09*x,-2.77+.39*x,1.08);for(let[x,m,g,p,S]of[[-21,1,10.61,2],[-24,5.44,12,0],[-30.26,12.34,8.9,0],[-29,19.12,7.806,0],[-28.68,40,8.7,0],[-22.93,55.31,10.23,2],[-25.7,58.74,8.163,0],[-28,61,12.4,0],[-19.34,57.1,12.064,2],[-22.55,3.75,7,0],[-31.55,-10.22,12.42,2],[-27.35,-17.446,9.53,0],[28.3,-12.53,11,1],[54.21,9.438,11.683,0],[56.4,67.2,13.7,2],[47.58,73.26,9.8,0],[48.52,81.53,12.21,1],[-28.81,80.75,10.14,2],[24,10.57,11.93,0],[21.12,16.7,8.9,1],[27.9,4.75,11.49,2],[38.1,18.2,8.2,0],[40.7,24.47,8.63,0],[33.67,24.163,7,0],[1.8,51.98,9,0],[-4.85,49.66,7.87,0],[-10,65.46,11,1],[-13.77,62.84,10.71,0],[24.16,53.66,11,0],[35.8,61,13,1],[28.04,63,9.3,0],[-20,76,9,0],[30,76,9.9,0]])u(x,m,g,p,S);for(let[x,m,g,p]of[[-18.62,3.18,14,1],[-31,6.147,9,1],[-31.48,40.63,9,1],[-27.32,-8,7,1],[31,9.71,14,0],[41.9,11.14,5,1],[19.43,9.55,10,1],[20.34,28.174,11,0],[18.9,48.56,14,1],[-12,65.34,11,0],[-12.88,78.11,14,0]])for(let S=0;S<g;S++){let w=x+(p?a()*.82:S*1.169),_=m+(p?S*1.248:a()*.83),T=.824+a()*.66;if(x===-18.62&&_>13.3&&_<17.4){a();continue}h(w,_,T)}for(let x=0;x<42;x++){let m=-69+x*3.5;u(m,-30-a()*8,12+10.5*a(),x%3,1.2,!0),u(-55.17-a()*6,m+20,12+a()*6.25,x%2,.952,!0),u(81+a()*4,m+24,13.3+a()*9,x%3,1.15,!0),u(m,102+a()*9,11+8.5*a(),x%3,1.12,!0)}}),_2(n),a2(n,u)}var{PI:Yl,sin:Y5,cos:v7,min:_7,max:y7}=Math,b2=new It({transparent:!0,opacity:.154,depthWrite:!1,side:vt});b2.onBeforeCompile=n=>{n.uniforms.clock=Hl,n.vertexShader=`uniform float clock;varying vec2 vapor;varying float heat;
`+n.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  float t=fract(clock*.51+instanceMatrix[3].x*83.21+instanceMatrix[3].z*13.7);
  vapor=uv-.5;heat=sin(3.14159*t);
  transformed.y+=t*1.75;
  transformed.x+=heat*.31*cos(6.*t+uv.y*1.45+instanceMatrix[3].z);
  transformed.x*=.5+.9*t;
 `),n.fragmentShader=`varying vec2 vapor;varying float heat;
`+n.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  diffuseColor.a*=heat*(1.-smoothstep(.014,.238,dot(vapor,vapor)));
 `)};function M2(n){if(!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let e=0;e<8;e++)n.panel(16776436,-.076+.012*e,.195,.024*Y5(e*2.61),.082,.153,b2,e*2.33)}function S2(n){let e=ui("roundel",768,768,(t,i,r)=>{t.translate(i/2,r/2);let s=(c,u)=>{t.beginPath(),t.arc(0,0,c,0,2*Yl),t.fillStyle=u,t.fill()},o="#9f435e",a="#fff2db";s(384,a),s(363,o),s(238,a),s(222,o),s(212,a);function l(c,u,h,f,d){t.font=d,t.fillStyle=a,t.textAlign="center",t.textBaseline="middle";for(let x=0;x<c.length;x++){let m=u+x*(h-u)/(c.length-1);t.save(),t.rotate(m),t.translate(0,f),f>0&&t.rotate(Yl),t.fillText(c[x],0,0),t.restore()}}l("吉林财经大学",-1.131,1.131,-296,"800 81px serif"),l("JILIN UNIVERSITY OF FINANCE AND ECONOMICS",1.404,-1.404,303,"bold 29px sans-serif"),t.strokeStyle=o,t.lineWidth=17,t.lineCap="round";for(let c of[-1,1])t.beginPath(),t.moveTo(0,60),t.lineTo(c*124,15),t.lineTo(c*124,-99),t.lineTo(0,-53),t.closePath(),t.stroke(),t.beginPath(),t.moveTo(c*27,-23),t.lineTo(c*95,-50),t.moveTo(c*27,11),t.lineTo(c*95,-16),t.stroke();t.fillStyle=o,t.textAlign="center",t.font="bold 56px serif",t.fillText("1946",0,129)},!0,!0);n.cyl(15657175,.056,3.907,-5.532,3.313,.13,3.313,de,0,!1,!0),n.panel(16777215,.056,3.836,-5.532,3.265,3.265,e,[Yl/2,0,0])}function w2(n){let{at:e,rod:t,box:i,sign:r,ao:s,cyl:o}=n;e(-10.687,1.995,.177,Yl/2,()=>{for(let a=-27;a<=27;a++)i(a%3?11827536:10310702,a*.262,.174,.017,.167,3.587,.068,Ce,0,!1);i(1199173,0,.401,.132,7.183,1.744,.188,Ce),r("一日三餐　四季烟火",0,.558,.245,5.744,.716,"#fdedb7"),r("净月　·　二食堂",0,.05,.246,2.364,.321,"#fabb78")});for(let a=-1;a<=1;a++)e(-9.493,0,a*3.865,.026,()=>{for(let l=0;l<13;l++)i(11628611,l*.257-1.46,3.962,0,.096,.177,3.835,de,0,!1)})}function T2(n){let{box:e,rod:t,bulb:i,at:r}=n,s=new It({color:16768669});for(let o=0;o<19;o++){let a=(o-9.5)*.195,l=a+.195,c=h=>2.714+.243*h*h/1.844**2;t(7364948,a,c(a),-2.997,l,c(l),-2.997,.008);let u=.046+.065*(o%3);t(7360583,a,c(a),-2.997,a,c(a)-u,-2.997,.005),i(16770474,a,c(a)-u,-2.997,.057,.062,.057,s)}r(-1.172,0,.708,Yl/2,()=>{n.pad(15655096,0,1.216,.068,.323,.387,.119,Ce,[0,.058,.077],!1);for(let o of[-1,1])t(14340010,.12*o,1.402,.093,0,1.646,.092,.021);n.sign("J I L I N",0,1.242,.147,.254,.056,"#155b5f"),n.sign("1946",0,1.196,.147,.111,.041,"#155b5f")})}function Zl(n,e,t){n.links.push({pos:n.world(...e),target:n.world(...t)})}var{PI:Ms,sin:Ia,cos:Z5,abs:E2}=Math,$l=2578003,h0=2443848,$5=15056507,Hf=15847050;var Jl=[1462621,14922087,2638949,15525581,11621427,7573893,7110045,15522748,3426635];function A2(n){let e=ui("cloth"+n,512,512,(t,i,r)=>{t.fillStyle=n?"#32786b":"#38669c",t.fillRect(0,0,i,r);for(let s=0;s<2;s++){for(let o=0;o<8;o++){let a=64*o;t.fillStyle="#accde346",t.fillRect(0,a+7,i,24),t.fillStyle="#152b5f70",t.fillRect(0,a+3,i,6),t.fillRect(0,a+26,i,5),t.fillStyle="#ffffffd0",t.fillRect(0,a+46,i,5),t.fillRect(0,a+35,i,1.5)}t.translate(i,0),t.rotate(Ms/2)}});return e.map.wrapS=e.map.wrapT=wr,e.map.repeat.set(1.64,.87),e}function J5(){let n=new wn(1,1,52,28),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t),s=Math.max(0,(E2(r)-.388)*8.929),o=Math.max(0,(E2(i)-.456)*22.727);e.setXYZ(t,i*(1-o*o*.039),r*(1-s*s*.144),.008*Ia(14*i-12*r)+.004*Ia(49*i+15*r)-.148*s*s-.049*o*o)}return n.computeVertexNormals(),n}var K5=J5();function j5(n,e){let t=ui("wall-note-"+e,512,364,(i,r,s)=>{i.fillStyle="#f9f6ef",i.fillRect(0,0,r,s),i.fillStyle=e%2?"#c66146":"#386269",i.fillRect(0,0,r,58),i.fillStyle="#fffbe2",i.font="bold 32px sans-serif",i.fillText("本 学 期 课 表",28,40),i.fillStyle="#35646a",i.font="20px sans-serif",i.fillText("周一　　 周二　　 周三　　 周四　　 周五",23,88);let o=Yi(122+e);for(let a=0;a<5;a++)for(let l=0;l<5;l++)i.fillStyle=["#dfe9e0","#f3d6b8","#d4e7ed","#eee9e0","#ffe6ba"][Math.floor(o()*5)],i.fillRect(14+97*a,105+l*49,91,43),o()<.73&&(i.fillStyle="#818e8e",i.fillRect(29+a*97,118+l*49,54,5),i.fillRect(29+a*97,131+l*49,37,4))});n.panel(16777215,.329,1.2,-.284,.427,.303,t)}function Q5(n,e){let t=ui("screen"+e,768,480,(s,o,a)=>{let l=s.createLinearGradient(0,0,o*.18,a);l.addColorStop(0,e%2?"#445d82":"#224064"),l.addColorStop(.56,e%2?"#ffcc99":"#69bbbb"),l.addColorStop(1,"#18334b"),s.fillStyle=l,s.fillRect(0,0,o,a),s.fillStyle="#ffedca",s.beginPath(),s.arc(147,170,58,0,Ms*2),s.fill();for(let c=0;c<4;c++){s.fillStyle=["#598e99","#3d7180","#315462","#18344b"][c],s.beginPath(),s.moveTo(0,a);for(let u=0;u<=o;u+=4)s.lineTo(u,251+46*c+44*Ia((u+c*43)*.009)+20*Z5((u-c*76)*.018)+3*Ia(.413*u));s.lineTo(o,a),s.fill()}s.fillStyle="#ffffffcf",s.textAlign="center",s.font="650 58px sans-serif",s.fillText("净 月",o/2,a*.411),s.font="24px sans-serif",s.fillText("J I N G Y U E",o/2,a*.514),s.fillStyle="#f6f6e899",s.fillRect(0,460,o,20)},!0),{box:i,panel:r}=n;i(4870745,.307,.76,.044,.388,.016,.241,de),i(3488058,.307,.886,-.076,.38,.247,.019,de),r(16777215,.307,.891,-.0654,.349,.218,t);for(let s=0;s<5;s++)i(2370352,.307,.7694,-.039+.023*s,.34,.003,.019,de,0,!1);i(8557466,.307,.769,.139,.107,.004,.057,de,0,!1)}function eb(n,e){let{pad:t,rod:i,box:r,ao:s,collider:o}=n;n.at(.25,0,e%2?.638:.693,Ms+(e%2?.092:-.108),()=>{for(let a of[-1,1])i(2369318,a*.183,.015,-.184,a*.174,.853,-.183,.022,de),i(2369318,a*.19,.015,.195,a*.17,.438,.156,.023,de),i(2369318,a*.17,.412,.2,a*.18,.412,-.176,.022,de);t(3488054,0,.457,0,.43,.058,.422,ii),t(3356725,0,.778,-.206,.434,.204,.058,ii,[-.113,0,0]),s(0,0,.88,.887),o(0,0,.472,.518,.922)})}function tb(n,e){let{box:t,cyl:i,draw:r,bulb:s,rod:o,pad:a,r:l,ao:c,collider:u,panel:h}=n,f=1.014,d=A2(e===3);u(0,0,2.04,1.07,2.18);for(let m of[-f,f])for(let g of[-.473,.473])i($l,m,1.023,g,.053,2.046,.053,de),s($l,m,2.041,g,.056,.055,.056,de);for(let m of[-.47,.472])t(h0,0,1.867,m,2.062,.091,.067,de),t(4814184,0,1.917,m,2.046,.019,.065,de);for(let m of[-.264,.288,.944])o($l,m,1.85,.477,m,2.247,.477,.036,de);o($l,-.261,2.247,.477,.945,2.247,.477,.039,de);for(let m of[-.261,.945])s($l,m,2.247,.477,.04,.04,.041,de);for(let m of[-f,f])o(h0,m,2.038,-.477,m,2.038,.477,.037,de);t(13609847,0,1.861,0,2.027,.049,.895,Pt),a(15918279,0,1.963,0,2.013,.122,.894,ii),r(K5,16777215,0,2.052,0,2.033,1.146,1,d,[-Ms/2,0,0]),a(e%2?16446431:15854815,.738,2.134,-.035,.394,.169,.726,ii,[.022,.049,.024]);for(let m=0;m<2;m++)a(e%2?13689047:11124684,-.751,2.11+m*.084,-.052,.414,.091,.698,ii);t(13409629,-.62,.922,-.056,.682,1.807,.788,Pt),t($5,-.62,.924,.355,.646,1.754,.045,Pt),t(15388557,-.62,1.693,.383,.671,.245,.022,Pt),t(12161891,-.62,1.565,.394,.667,.019,.011,Pt),t(4209967,-.383,.794,.387,.024,.138,.022,de),i(11709346,-.383,.816,.404,.023,.027,.023,de,[Ms/2,0,0]),t(14531200,.327,1.26,-.349,1.271,1.167,.091,Pt),t(Hf,.319,.713,.037,1.328,.068,.802,Pt),t(14793342,.817,.371,.008,.285,.647,.738,Pt);for(let m=0;m<3;m++)t(Hf,.82,.165+m*.216,.379,.286,.205,.032,Pt),t(7492914,.82,.19+m*.216,.403,.101,.013,.016,de);t(Hf,.344,1.414,-.197,1.302,.036,.412,Pt);for(let m of[-.257,.527,.978])t(Hf,m,1.615,-.193,.036,.38,.382,Pt);let x=-.212;for(let m=0;m<15&&x<.429;m++){let g=.018+l()*.031,p=.19+l()*.114,S=Jl[(e*4+m)%Jl.length];t(S,x+g*.5,1.436+p/2,-.111,g,p,.202,Ce,0,!1),t(16311471,x+g*.5,1.462,-.004,g*.72,.017,.012,Ce,0,!1),t(16378314,x+g*.5,1.541,.001,.005,.089,.011,Ce,0,!1),x+=g+.004}for(let m=0;m<3;m++)t(Jl[(e+m)%6],.742,1.474+m*.066,-.162,.278,.055,.217);j5(n,e);for(let m=0;m<2;m++)t(m===0?3241593:14737601,-.109,.774+m*.038,.217,.187,.033,.218,Ce,.151);e!==1&&(Q5(n,e),Zl(n,[.213,1.187,.747],[.31,.986,-.19])),e===1||e===2?bs(n,.783,.748,-.007,.476):(i(e===0?14211284:2520969,.78,.906,.1,.085,.317,.085,de),i(5134941,.78,1.056,.1,.091,.042,.091,de)),i(15066318,-.129,.812,-.079,.085,.121,.085);for(let m=0;m<5;m++)o(Jl[m],-.129,.778,-.079,-.107-m*.01,1.003-l()*.052,-.118+m*.019,.009);i(14078905,.631,.763,-.117,.13,.03,.156,de),o(14145987,.631,.773,-.117,.684,1.052,-.196,.019,de),o(15592410,.684,1.052,-.196,.539,1.237,.046,.019,de),s(15263194,.546,1.233,.054,.13,.092,.127,de),i(16772261,.546,1.21,.054,.11,.019,.111,Mi,0,!1);for(let m of[-.936,-.521])o(h0,m,.019,.689,m,1.896,.488,.038,de);for(let m=0;m<6;m++)o(3627853,-.945,.241+m*.287,.661-m*.03,-.515,.241+m*.287,.661-m*.03,.036,de);u(-.737,.586,.474,.247,1.9),c(0,.034,2.471,1.73),c(-.657,.413,1.13,.821),eb(n,e)}function d0(){let n=Of(4.35,6.58,3.36,3),{box:e,at:t,rod:i,cyl:r,sign:s,ao:o}=n;for(let a of[-1,1])e(15657694,a*2.25,1.68,0,.152,3.36,6.581,Ce,0,!1),e(15195858,a*1.892,1.68,-3.36,.572,3.36,.141),e(11380375,a*2.16,.094,0,.082,.117,6.57);t(0,0,-3.316,0,()=>zf(n,3.235,3.06,4,.788,15329502)),e(15460319,0,3.226,-3.349,4.34,.339,.138);for(let a of[-1,1]){for(let l=0;l<2;l++)t(1.622*a,0,-1.177+l*2.154,-a*Ms/2,()=>tb(n,l+(a>0?2:0)));for(let l=0;l<11;l++){let c=a*(1.395+l*.061),u=-3.072+.071*Ia(l*2.512);e(l%2?6852253:9482938,c,1.729,u,.101,2.704,.088,ii,[0,.389*Ia(l*2.08),.01],!1)}}i(11184030,-2.057,3.164,-3.032,2.057,3.164,-3.032,.036,de),e(15986662,0,.51,-3.047,1.263,.425,.123,de);for(let a=-8;a<=8;a++)e(15065041,a*.075,.51,-2.96,.048,.383,.052);bs(n,-.754,.843,-3.106,.74),bs(n,.918,.84,-3.11,.49,13133113);for(let a of[-1.218,1.447]){e(11512216,0,3.311,a,.341,.085,1.35,de);for(let l of[-.074,.074])e(16776694,l,3.255,a,.084,.056,1.268,Mi)}for(let a of[-1,1])t(a*2.142,1.53,2.116,-a*Ms/2,()=>{e(7882034,0,0,0,1.047,.691,.03,Pt),e(14067563,0,0,.023,1.013,.651,.018,Pt);for(let l=0;l<4;l++)t(l*.232-.34,.084-.134*(l%2),.052,0,()=>{e(16775923,0,0,0,.183,.221,.009,Ce,0,!1),e(Jl[l+2],0,.02,.006,.163,.145,.006,Ce,0,!1),r(14765608,.003,.098,.016,.026,.023,.026,de,[Ms/2,0,0])})});return T2(n),kf(n,3.29,"回到公寓楼下"),n}var{PI:ur,sin:Wf,cos:Xf,abs:nb}=Math,C2=2630946,ib=2385223;var R2=16042268,Ss=new pn({shininess:58,specular:5461591}),rb=new Vt(.513,.272,1,17),sb=new Ir(.073,.008,5,16,ur*1.25),ob=new Cr(.5,0);function I2(n,e){let{box:t,cyl:i,draw:r,rod:s,bulb:o,ao:a,r:l}=n;if(M2(n),t(e===0?2062206:12951923,0,.02,0,.415,.026,.323,de,0,!1),a(0,0,.651,.52,.003),r(rb,15003883,-.046,.085,0,.248,.114,.248,Ss,0,!1),i(e===0?10700566:15656139,-.046,.148,0,.241,.008,.241,Ss,0,!1,!0),e===0){for(let c=0;c<5;c++)r(sb,16764781,-.046,.152+c*.003,0,.91-c*.116,1-c*.1,1,Ce,[ur/2,c*.84,0],!1);for(let c=0;c<15;c++)r(ob,c%3?8361763:12535829,-.067+l()*.125,.165,.082*l()-.041,.019,.016,.024,Ce,0,!1);o(16772532,-.103,.166,.042,.082,.03,.056,Ce),o(16754219,-.103,.179,.04,.051,.023,.041,Ce)}else{for(let c=0;c<7;c++)o(16772552,-.045+Xf(c)*.066,.159+c*.003,Wf(c)*.063,.071,.054,.042,Ss,c);o(16113334,-.046,.197,.006,.088,.044,.041,Ss)}for(let c of[-1,1])s(5844503,.123+c*.012,.046,-.115,.104+c*.007,.049,.126,.007);i(15721677,.144,.109,-.221,.088,.171,.088,Ss,0,!1),i(16380385,.144,.196,-.221,.095,.013,.095,Ss,0,!1),i(2782792,.144,.108,-.221,.09,.048,.09,Ce,0,!1),s(11184525,.144,.2,-.221,.134,.27,-.219,.008)}function P2(n,e,t,i=!1){let{box:r,rod:s,pad:o,ao:a}=n,l=t||R2;if(e){r(l,0,.469,0,.43,.096,.439,ii,0,!1),o(l,0,.689,-.206,.419,.413,.083,ii,[-.14,0,0],!1);for(let c of[-1,1])r(l,c*.184,.637,-.165,.05,.295,.091,ii,[-.32,c*-.14,0],!1),s(C2,c*.194,.01,-.187,c*.153,.432,-.143,.03,de,!1,!0),s(C2,c*.19,.018,.188,c*.153,.432,.142,.03,de,!1,!0)}else{r(l,0,.453,0,.435,.044,.397);for(let c of[-1,1])s(l,c*.2,.014,-.235,c*.19,.826,-.211,.038,Ce,!1,!0),s(l,c*.196,.015,.19,c*.17,.447,.137,.039,Ce,!1,!0);for(let c=0;c<3;c++)r(l,0,.568+c*.115,-.21,.421,c===2?.114:.071,.038,Ce,[-.066,0,0],!1)}a(0,0,.921,.849)}function D2(n,e,t,i=!1){let{box:r,at:s,ao:o,collider:a,rod:l}=n;if(r(e?13743768:15855583,0,.753,0,1.367,.063,.755,e?Pt:Ss),e)r(3156778,0,.382,0,.173,.722,.29,de),r(3618099,0,.031,0,.843,.062,.463,de);else for(let c of[-1,1])for(let u of[-1,1])l(3288356,.505*c,.016,u*.311,.505*c,.722,-.283*u,.06,de,!0,!0);o(0,0,2.013,1.46);for(let c of[-1,1])for(let u of[-1,1])s(c*.351,0,(.55+n.r()*.15)*u,u>0?ur+(n.r()-.5)*.118:.04,()=>P2(n,e,t));i&&Zl(n,[-.35,1.184,.674],[-.283,.902,-.018]),i&&s(-.326,.788,.061,.122,()=>I2(n,i===1?0:1)),a(0,0,1.367,1.624,.856)}function ab(n,e,t,i){let r=ui("sign"+e,640,118,(s,o,a)=>{s.fillStyle=t,s.fillRect(0,0,o,a),s.fillStyle="#ffffff12",s.beginPath(),s.arc(-24,39,137,0,_n),s.fill(),s.beginPath(),s.arc(o,156,193,0,_n),s.fill(),s.fillStyle="#ffeab8",s.font="600 27px Helvetica",s.fillText("0"+(i+1),23,71),s.fillStyle="#fffce6",s.font="800 62px sans-serif",s.textAlign="center",s.textBaseline="middle";for(let l=0;l<e.length;l++)s.fillText(e[l],o/2+(l-(e.length-1)/2)*75,63);s.fillRect(87,31,2,58),s.fillRect(o-58,35,18,3),s.fillRect(o-58,51,18,3),s.fillRect(o-58,67,18,3)},!0);n.panel(16777215,0,2.666,.733,3.414,.641,r)}function p0(n,e,t,i){let{box:r,panel:s,cyl:o,sign:a,rod:l,bulb:c,collider:u,ao:h,r:f}=n,d=i?["#30584e","#a84630","#384441","#b27b34"][t%4]:"#d94e25";r(14210498,0,1.046,.024,3.55,2.068,.118,de),r(i?4737094:11415574,0,2.692,.319,3.519,.814,.794),ab(n,e,d,t),r(i?12754546:14997950,0,.463,.634,3.5,.923,1.266,Pt),r(4538684,0,.091,1.27,3.5,.175,.053),r(10264220,0,1.007,.692,3.49,.108,1.45,de);for(let m of[1,1.384])for(let g of[-1.673,1.676])r(8685443,g,1.576,m,.044,1.12,.045,de);for(let m of[1.774,2.013])r(11579313,0,m,1.25,3.494,.045,.352,de);s(13954809,0,1.705,1.362,3.319,.738,Ra),r(16774858,0,1.953,1.41,3.31,.041,.052,Mi,0,!1),r(16772783,0,2.211,.371,3.22,.036,.116,Mi,0,!1);let x=ui("dishes-"+e,768,148,(m,g,p)=>{m.fillStyle="#f3e5c8",m.fillRect(0,0,g,p);let S=Yi(t+8);for(let w=0;w<5;w++){let _=w*154;m.fillStyle=d,m.fillRect(_,0,143,p),m.fillStyle="#f0ede5",m.beginPath(),m.arc(_+71,62,52,0,_n),m.fill(),m.fillStyle="#b26c2d",m.beginPath(),m.arc(_+71,62,43,0,_n),m.fill();for(let T=0;T<44;T++){let D=S()*_n,N=S()*37;m.fillStyle=["#e4ae56","#fff7d8","#864120","#ad3f1d","#698e2b","#c87619"][Math.floor(S()*6)],m.beginPath(),m.arc(_+70+Wf(D)*N,62+Xf(D)*N,2+S()*8,0,_n),m.fill()}m.fillStyle="#ffece5",m.fillRect(_+30,126,76,7)}},!0);s(16777215,0,1.874,.122,2.78,.53,x);for(let m=0;m<5;m++){let g=(m-2)*.502;r(7762797,g,1.107,.831,.483,.094,.462,de,0,!1),r([15911539,8887093,13661737,13927223,8989211][(m+t)%5],g,1.161,.831,.439,.062,.417)}r(2434342,1.21,1.209,1.292,.297,.207,.13,de,-.15,!1),s(7264456,1.222,1.213,1.374,.239,.162,Mi,-.15);for(let m=0;m<5;m++)o(15985892,-1.414,1.086+m*.047,1.088,.318,.04,.318,Ss,0,!1);u(0,.68,3.52,1.53,3.53),h(0,1.355,4.29,1.451)}function lb(n,e){let{box:t,cyl:i,bulb:r,rod:s}=n;if(e){t(2500138,0,4.168,.3,14.662,.16,15.836,de,0,!1);for(let o of[-6.1,-1.1,3.9]){for(let a of[-1,1])s(9910572,-6.91,4.034,o+a*2.244,6.91,4.034,o-a*2.244,.088,de,!1,!0),s(16776436,-6.91,3.984,o+a*2.244,6.91,3.984,o-a*2.244,.055,Mi,!1,!0);t(12602165,0,4.039,o+2.377,14.645,.1,.081)}for(let o of[-6.908,-2.361,2.361,6.908])t(8925221,o,4.025,0,.073,.145,16);for(let o=0;o<17;o++)t(3749174,7.107+o*.197,4.017,0,.087,.141,16,de,0,!1)}else{for(let o of[-7.74,-2.47,2.71,7.88])for(let a of[-5.539,-.08,5.471]){t(4601130,o,4.181,a,4.859,.101,4.987,Ce,0,!1);for(let l=0;l<19;l++)t(l%3===0?9525553:9134143,o+(l-9)*.253,4.052,a,.116,.178,4.959,Pt,0,!1);for(let l of[-7.5,-2.5,2.5,7.5])for(let c of[-1.299,1.299])t(16776171,o+l*.253,3.963,a+c,.084,.052,1.284,Mi,0,!1)}for(let o of[-5.011,0,5.34]){t(16052202,o,4,0,.624,.311,16.2);for(let a of[-6.787,-4.331,-1.723,1.197,3.97,6.26])i(16776946,o,3.841,a,.172,.038,.172,Mi,0,!1)}for(let o of[-2.88,2.71]){t(15460574,0,4.024,o,21.8,.391,.642);for(let a=0;a<3;a++){let l=_n*a/3+.04;n.at(.483*Wf(l),3.787,o+.483*Xf(l),l,()=>{i([2778188,11740710,12269863][a],0,0,0,.482,.175,1.194,de,0,!1,!0),i(16774882,0,-.094,0,.466,.027,1.175,Mi,0,!1,!0)})}}}}function cb(n){let{box:e,at:t,rod:i,bulb:r,pad:s,cyl:o,collider:a,ao:l}=n;for(let c=0;c<8;c++){let u=(c-3.5)*.164,h=Wf(u)*10.634,f=-8.028+10.634*(1-Xf(u));t(f,0,h,ur/2+u,()=>{e(9519905,0,.252,0,1.764,.436,.729,ii),s(15692851,0,.491,0,1.758,.128,.776,ii,0,!1),s(15296559,0,.864,-.318,1.764,.728,.186,ii,[-.107,0,0],!1),e(11624760,0,.526,-.66,1.874,1.05,.421,Pt),e(4536617,0,1.056,-.646,1.874,.046,.349,Ce,0,!1),bs(n,-.296,1.014,-.648,1.46,11559476,!0),bs(n,.383,1.025,-.648,.97,11036998),e(14269852,0,.736,.755,1.362,.071,.685,Pt),e(3420718,0,.36,.735,.136,.721,.251,de),e(3354668,0,.016,.736,.677,.032,.467,de),l(0,.617,2,1.86);for(let d of[-1,1])t(.324*d,0,1.31,ur,()=>P2(n,!0,14533802));if(c%3===0&&(t(.121,.776,.776,.04,()=>I2(n,2)),Zl(n,[.298,1.22,.039],[.15,.939,.784])),a(0,.286,1.732,2.621,1.288),c%2===0){i(12815169,0,1.11,-.59,0,2.534,-.59,.039,de);for(let d of[-1,1])i(14660702,0,2.5,-.59,d*.34,2.816,-.43,.033,de),i(14660702,d*.34,2.816,-.43,d*.69,2.752,-.29,.035,de),r(16313534,d*.69,2.692,-.29,.429,.171,.367,Mi)}})}for(let c of[-2.637,2.445,5.657])for(let u of[-5.63,-2.89,-.106,2.942,5.56])t(c,0,u,0,()=>D2(n,!0,c<0?13330490:14402985,u<0&&u>-.2?1:0)),i(2368810,c,4.127,u,c,2.877,u,.014),o(14259537,c,2.809,u,.157,.279,.157,de),r(14123840,c,2.688,u,.46,.245,.46,de),o(16772552,c,2.604,u,.368,.043,.368,Mi,0,!1,!0)}function m0(n){let e=Of(21.68,16.448,4.26,n?2:1),{box:t,at:i,cyl:r,ao:s,sign:o,collider:a}=e,l=10.833;t(15261910,l+.107,2.137,0,.183,4.277,16.62),t(16052961,-l-.098,2.137,0,.19,4.277,16.62),i(0,0,-8.193,0,()=>zf(e,l*2,4.22,17,.612,4085083));for(let u=-3;u<=3;u++)t(10310713,u*3.074,2.112,-8.158,.25,4.141,.341,Pt),t(16117469,u*3.074,2.112,-7.93,.282,4.141,.118);let c=n?["手工煎饼","菠菜面","牛肉汤","酱肉包"]:["延边拌饭","鸡肉卷","手工水饺","砂锅米线"];for(let u=0;u<4;u++)i(l,0,(u-1.5)*3.515,-ur/2,()=>p0(e,c[u],u,n));for(let u of[-1,1])for(let h=0;h<2;h++)i(u*(4.45+3.516*h),0,8.209,ur,()=>p0(e,n?["时令水果","手作饮品","兰州拉面","铁板烧"][h+(u+1)]:["手工包子","牛杂面","烤肉饭","大碗菜"][h+(u+1)],h+1,n));if(n)cb(e),w2(e);else{for(let u of[-7.473,-4.893,-2.378,2.378,4.893,7.473])for(let h of[-5.74,-3.02,-.216,2.578,5.24]){let f=nb(u)<3&&(h>2&&h<3||h<0&&h>-1)?u>0?1:2:0;i(u,0,h,0,()=>D2(e,!1,u<-4?15557416:R2,f))}for(let u=0;u<4;u++)i(-l,0,(u-1.5)*3.515,ur/2,()=>p0(e,["鸡肉饭","营养轻食","杂粮煎饼","酸奶果捞"][u],u,!1))}for(let u of n?[-4.509,4.004]:[-3.731,3.78])for(let h of[-4.435,1.17,5.43]){if(n&&u<0&&h>0)continue;t(n?15590876:ib,u,2.097,h,.529,4.195,.539,de),t(n?15721686:15262424,u,3.935,h,.722,.304,.735);for(let d of[-1,1])for(let x of[-1,1])t(11839624,u+d*.261,1.97,h+x*.269,.037,3.9,.034,de,0,!1);t(3552300,u,.132,h,.552,.264,.556,de),a(u,h,.566,.556,4.26),s(u,h,1.73,1.57)}lb(e,n),n||S2(e);for(let u of[-1.48,1.48])bs(e,u,0,7.39,1.57,14667174,!0),a(u,7.39,.68,.64,1.02);for(let u of[-1,1])t(9796181,u*1.219,.005,0,.093,.011,16.46,de,0,!1);for(let u of[-4.438,1.147,6.325])t(9664855,0,.005,u,21.563,.012,.101,de,0,!1);return i(-2.172,0,7.68,ur,()=>v2(e)),kf(e,8.207,"回到食堂广场"),i(0,0,8.194,ur,()=>o(n?"学生二食堂":"学生一食堂",0,2.711,.125,2.523,.497,"#fff6d7",n?"#b25629":"#215744")),e}var{PI:Kl,hypot:ub,min:J7,max:K7,abs:j7,atan2:L2}=Math,Pa=[{id:"plaza",name:"食堂广场",view:[-7.42,0,29.52,-.41,6.614,1.05],hint:"弧形玻璃幕墙"},{id:"dorm",name:"学生公寓",view:[-16.74,0,13.51,-37.15,8.43,31.37],hint:"白墙与橙色窗框"},{id:"west",name:"西侧公寓",view:[10.75,0,54.823,6.61,9.8,83.69],hint:"灰墙与米黄腰线"},{id:"room",name:"四人寝",view:[.12,0,2.943,-.086,1.414,-1.8],hint:"书桌和格子床单",inside:!0},{id:"hall1",name:"一食堂",view:[-.43,0,5.8,3.25,1.8,-3.62],hint:"黄椅与绿柱",inside:!0},{id:"hall2",name:"二食堂",view:[-4.31,0,4.916,-4.94,1.48,-2.31],hint:"橙色卡座",inside:!0},{id:"second",name:"二食堂广场",view:[21.86,0,37.15,48.38,6.18,39.738],hint:"垂柳和玻璃塔",menuOnly:!0},{id:"market",name:"商服广场",view:[-25.422,0,78.791,-35.85,2.53,71.29],hint:"彩色字与白篷",menuOnly:!0},{id:"new",name:"新公寓",view:[31.88,0,9.04,48.43,8.318,-10.09],hint:"浅米色挑檐",menuOnly:!0}];function fb(){let n=Ff();return n.bounds=[-36.66,59.345,-19.73,84.34],n.part("food",()=>a0(n,1)),n.part("second",()=>n.at(50,0,39.27,-Kl/2,()=>a0(n,2))),n.part("dorm",()=>n.at(-37,0,27.44,Kl/2,()=>Xl(n))),n.part("west",()=>n.at(6.09,0,84.34,Kl,()=>Xl(n,1))),n.part("cream",()=>n.at(48.36,0,-10.61,-.401,()=>Xl(n,2))),n.part("south",()=>n.at(-52.4,0,89.45,Kl-.579,()=>Xl(n,2,!1))),y2(n),n.part("market",()=>n.at(-36.99,0,72.283,Kl/2,()=>x2(n))),n.weather=nm(n.scene),n}var g0=new Map;function U2(n,e){let t=n.inside?n.id:"plaza";if(g0.has(t))return g0.get(t);let i=t==="plaza"?fb():t==="room"?d0():m0(t==="hall2");if(i.finish(),i.indoor||(i.cull=Z1(i)),i.id=t,i.sky=xs.clone(),i.scene.add(i.sky),!i.indoor){let a=xs.material.clone();a.uniforms=Bo(Oi({},xs.material.uniforms),{softHorizon:{value:1}}),i.sky.material=a}let r=new Ii,s=new Pr,o=i.indoor?t==="room"?5:18:57;return r.castShadow=!0,r.shadow.mapSize.setScalar(e||i.indoor&&t==="room"?1024:2048),Object.assign(r.shadow.camera,{left:-o,right:o,bottom:-o,top:o,near:.1,far:490}),r.shadow.bias=i.indoor?-41e-6:-9e-5,r.shadow.normalBias=i.indoor?.009:.035,r.shadow.radius=2.14,i.scene.fog=new Js(12835565,i.indoor?25:48,i.indoor?115:168),i.scene.add(s,r,r.target),Object.assign(i,{sun:r,hemi:s,focus:_s(200,0,0)}),g0.set(t,i),i}function x0(n,e,t,i,r,s,o=!1){let a=t.position,l=vn(),c=_t.value,{sun:u,hemi:h,focus:f,scene:d}=n;if(ms.value=i,n.sky.position.copy(a),o||n.dusk!==l||n.value!==c||!n.indoor&&f.distanceToSquared(a)>256){if(n.dusk=l,n.value=c,d.fog.color.copy(ht.fog.color),u.color.copy(Yt.color),u.intensity=Yt.intensity,h.color.copy(un.color),h.groundColor.copy(un.groundColor),h.intensity=un.intensity,n.indoor)f.set(0,0,0),n.light(l,c);else{if(f.copy(a),f.y=1,h.intensity*=1.06,n.leaves)for(let x of n.leaves)x.userData.foliage&&x.color.copy(x.userData.original).multiplyScalar(l?.453:1);u.target.position.copy(f),u.position.copy(f).add(ar)}u.target.updateMatrixWorld(),e.shadowMap.needsUpdate=!0}n.cull&&n.cull(t,r,s,o),n.weather&&(Ol(i,t,e,r,s,l),n.weather(),n.marks.get("flower").visible=n.marks.get("tufts").visible=!s&&c!==3),n.animate&&n.animate(i,s,t,e),K1(e,n,t,s||r)}function F2(n,e,t){let[i,r,s,o,a,l]=n.view,c=n.inside?1.59:1.664,u=_s(i,r,s),h=L2(i-o,s-l),f=L2(a-r-c,ub(i-o,s-l));return t&&(u=t.pos.clone(),h=t.yaw,f=t.pitch),{pos:u,rot:h,elevation:f,h:c}}var Ua=0,Gr,Hr,G2,jl,N2=-999,B2=-999,H2={value:0},W2={value:0},X2={value:0},{abs:v0,min:nT,max:iT,sin:go,cos:ws,hypot:rT,floor:qf}=Math;function _0(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function O2(n=!1){let e=[],t=[],i=(c,u,h,f,d,x)=>{e.push(c,u,h),t.push(f,d,x)},r=c=>[c*.262,c*.454,c*.048],s=n?1:8;for(let c=0;c<s;c++){let u=c*2.4,h=.124*go(u),f=.136*ws(u),d=.85+.245*go(c*14.7),x=.017,m=.154+.096*ws(u*3.94);n&&(m=.294);let g=n?0:h*.45,p=n?0:f*.45;if(i(g-x*ws(u),.003,p+x*go(u),...r(.177*d)),i(g+x*ws(u),.003,p-x*go(u),...r(.246*d)),i(h,m,f,...r(d)),n)for(let S=0;S<7;S++){let w=S*.898;i(h,m,f,1,.34,.024);for(let _ of[-1,1])i(h+.067*ws(w+_*.436),m+.008+.023*ws(S*5),f+.067*go(w+_*.436),1,.851,.062)}}let o=new xt;o.setAttribute("position",new Xe(e,3)),o.setAttribute("color",new Xe(t,3));let a=new Ot({vertexColors:!0,side:vt,uniforms:{wind:H2,range:W2,sunset:X2,season:_t},vertexShader:`uniform float wind,range,sunset,season;
   varying vec3 pigment;
   void main(){
     vec3 root=instanceMatrix[3].xyz;
     float d=length(cameraPosition-root);
     float factor=1.-smoothstep(range*.52,range,d);
     vec3 p=mat3(instanceMatrix)*position;
     p*=factor;
     p.x+=p.y*(sin(dot(root.xz,vec2(.36,.46))+wind*1.283)*.158+.15);
     gl_Position=projectionMatrix*viewMatrix*vec4(root+p,1.);
     pigment=color*mix(vec3(.81,.731,.692),vec3(.524,.271,.267),sunset);
     if(season>1.5)pigment*=vec3(1.32,.884,.628);
     if(season<.5)pigment*=vec3(1.14,1.168,1.171);
     #ifdef USE_INSTANCING_COLOR
       pigment*=instanceColor;
     #endif
   }`,fragmentShader:`varying vec3 pigment;
    void main(){
     gl_FragColor=vec4(pigment,1.);
     #include <colorspace_fragment>
   }`}),l=new Xn(o,a,n?1300:14400);return l.frustumCulled=!1,l.count=0,l.setColorAt(0,new Me),l.instanceColor.setUsage(vi),l.instanceMatrix.setUsage(vi),l}function q2(n,e,t,i){Ua=i,G2=e,jl=t?10.6:17.3,Gr=O2(),Hr=O2(!0),n.add(Gr,Hr)}var Da=new je,y0=new Me,La=new O,z2=new O,k2=0,V2=-200;function b0(n,e,t,i){H2.value=n,W2.value=jl,X2.value=i;let{x:r,y:s,z:o}=e.position,a=_t.value!==3&&!t&&s<jl;if(Gr.visible=Hr.visible=a,!a||(e.getWorldDirection(La),v0(r-N2)<1.43&&v0(o-B2)<1.43&&z2.dot(La)>.969&&e.aspect===k2&&v0(s-V2)<1.62))return;k2=e.aspect,V2=s,z2.copy(La);let l=Math.cos(.293+Math.atan(.828*Math.sqrt(1+e.aspect**2)));N2=r,B2=o;let c=qf(r/.285),u=qf(o/.285),h=Math.ceil((jl+2)/.285),f=(jl+1.18)**2;Gr.count=Hr.count=0;for(let d=-h;d<=h;d++)for(let x=-h;x<=h;x++){let m=x+c,g=d+u,p=_0(m,g),S=_0(g+831,m-141),w=(m+.961*p)*.285,_=(g+.932*S)*.285;if(Math.abs(w+265)<35&&Math.abs(_)<56||(w-r)**2+(_-o)**2>f)continue;let T=w-r,D=_-o;if(T*La.x+D*La.z-s*La.y<l*Math.sqrt(T*T+D*D+s*s)-2.48)continue;let N=qf(_*Ua/1410+Ua/2)*Ua+qf(w*Ua/1410+Ua/2);if(!(G2[N>>>3]&1<<(N&7)))continue;let F=_0(m-62,g+25),C=S*6.283,A=(.49+.71*F)*(.851+.205*ws(w*.49)+.059*go(_*2.843)),B=.61+.48*p;Da.makeRotationY(C),Da.elements[5]=A,Da.setPosition(w,0,_),y0.setRGB(B*(.88+S*.32),B,.86+F*.6),Gr.setMatrixAt(Gr.count,Da),Gr.setColorAt(Gr.count++,y0),F>.922&&go(w*.9)+ws(_*1.17)>.71&&(Da.elements[5]=1.32*A,Hr.setMatrixAt(Hr.count,Da),Hr.setColorAt(Hr.count++,y0))}for(let d of[Gr,Hr])d.count&&(d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,d.count*16),d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,d.count*3),d.instanceMatrix.needsUpdate=d.instanceColor.needsUpdate=!0)}var{sin:vo,cos:Fa,sqrt:hb,max:Ts,min:Zf,abs:db,pow:Yf,random:_e,PI:J2}=Math,Es=2*J2,Ln=(n,e,t)=>new O(n,e,t),dr=(n,e=0,t=1)=>Zf(t,Ts(e,n)),$f=n=>n[n.length*_e()|0],Wr=[],_o=[],yo=[],nc=[],ic=[],rc=[],S0=new Dr(16742434,0,38,1.5);ht.add(S0);var pb=Ln(0,1,0),fr=new qt,mb=Ln(),Y2=new Me;function K2(n,e,t){let i=new Xn(n,e,t);return i.frustumCulled=!1,i.instanceMatrix.setUsage(vi),i.count=0,ht.add(i),i}var j2=Mt?260:500,Q2=Mt?310:580,eg=Mt?255:440,Ql=K2(Af,new pt,j2),gb=new Vt(.14,.52,1,5),ec=K2(gb,new It({toneMapped:!1}),Q2),xb=new Me("#ff4b0c"),vb=new Me("#fffbaf"),tg=["#784936","#59494a","#b4572c","#e3d5a8","#c5d7e3","#684134","#9a3e1f"];function _b(){let n=192,e=64,t=new Float32Array(e*e);for(let o=0;o<t.length;o++)t[o]=_e();function i(o,a){let l=Math.floor(o),c=Math.floor(a),u=(d,x)=>(d&63)+((x&63)<<6),h=o-l,f=a-c;return h*=h*(3-2*h),f*=f*(3-2*f),(1-f)*(t[u(l,c)]*(1-h)+t[u(l+1,c)]*h)+f*(t[u(l,c+1)]*(1-h)+t[u(l+1,c+1)]*h)}let r=new Uint8Array(n*n*4);for(let o=0;o<n;o++)for(let a=0;a<n;a++){let l=(o+.5)/n*2-1,c=(a+.5)/n*2-1,u=hb(l*l+c*c),h=(o+a*n)*4,f=0,d=1,x=3,m=0;for(let g=0;g<6;g++){let p=i(l*x+23+g*2,c*x+29-g*8)-.5;f+=d*p,g>0&&(m+=d*p),x*=2.18,d*=.57}r[h]=dr((.84-u)*1.7+.58*f)*255,r[h+1]=dr(.53+f*.58+(c-l)*.21)*255,r[h+2]=dr(.5+m*.87)*255,r[h+3]=dr(1-u)*255}let s=new la(r,n,n,ci);return s.magFilter=Gn,s.minFilter=ir,s.generateMipmaps=!0,s.needsUpdate=!0,s}var bo=new El;bo.index=gs.index;bo.setAttribute("position",gs.attributes.position);bo.setAttribute("uv",gs.attributes.uv);var ng=(n,e)=>{let t=new tr(new Float32Array(e*eg),e).setUsage(vi);return bo.setAttribute(n,t),t},Z2=ng("iPos",4),$2=ng("iParams",4),yb=new Ot({uniforms:{puffs:{value:_b()}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`attribute vec4 iPos; attribute vec4 iParams; varying vec2 vUv; varying vec4 vParams;
 void main(){
 vec4 center = modelViewMatrix * vec4(iPos.xyz,1.);
 float s=sin(iParams.x),c=cos(iParams.x);
 center.xy+=mat2(c,s,-s,c)*position.xy*iPos.w;
 gl_Position=projectionMatrix*center;
 vUv=uv;vParams=iParams;
 }`,fragmentShader:`varying vec2 vUv;varying vec4 vParams;uniform sampler2D puffs;
 void main(){
 vec4 sm=texture2D(puffs,vUv);
 float heat=vParams.y,kind=vParams.w;
 float a=smoothstep(.04,.43,sm.r)*smoothstep(0.,.19,sm.a)*vParams.z;
 float f=sm.g*.65+sm.b*.35;
 vec3 base=mix(vec3(.105,.099,.124),vec3(.38,.33,.32),f);
 if(kind>.5) base=mix(vec3(.47,.38,.33),vec3(.93,.80,.63),f);
 if(kind>1.5)base=mix(vec3(.53,.54,.62),vec3(.98,.95,.88),f);
 if(heat>.0){
  float h=heat+.48*(sm.g-.5)+.42*(sm.b-.5)+.29*(sm.a-.47);
  vec3 c=mix(base,vec3(.72,.084,.019),smoothstep(.04,.35,h));
  c=mix(c,vec3(1.,.26,.012),smoothstep(.27,.52,h));
  c=mix(c,vec3(1.,.72,.045),smoothstep(.47,.85,h));
  c=mix(c,vec3(1.,.95,.55),smoothstep(.82,1.12,h));
  c=mix(c,vec3(1.,1.,.94),smoothstep(1.11,1.35,h));
  base=c;
  a*=smoothstep(.005,.24,sm.r);
 }
 if(a<.003)discard;
 gl_FragColor=vec4(base,a);
 }`}),w0=new rt(bo,yb);w0.frustumCulled=!1;w0.renderOrder=3;ht.add(w0);bo.instanceCount=0;function Ba(n,e,t,i,r=0,s=0,o=2.6,a=3.5,l=1,c=0){Wr.length>=eg&&Wr.shift(),Wr.push({p:n.clone(),vel:e,size:t,life:i,fire:r,kind:s,drag:o,rise:a,opacity:l,age:-c,angle:_e()*Es,spin:(_e()-.5)*1.8})}function ig(n,e,t=1){let i=Ln(_e()-.5,_e()-.4,_e()-.5).multiplyScalar(1.6);Ba(n,i,t*(.71+_e()*.55),.35+_e()*.26,.17,2,2,.11,.39)}function bb(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createRadialGradient(128,128,1,128,128,128);for(let[i,r]of[[0,"#fff"],[.19,"#ffffffec"],[.42,"#ffe8b66c"],[.73,"#ffb27323"],[1,"#ff903200"]])t.addColorStop(i,r);return e.fillStyle=t,e.fillRect(0,0,256,256),new gi(n)}var Mb=bb();function Kf(n){let e=new yl(new aa({map:Mb,transparent:!0,blending:fa,depthWrite:!1,color:n}));return e.renderOrder=7,e.frustumCulled=!1,e}var xo=Kf(16751668),tc=Kf(16772015);ht.add(xo,tc);var rg=new Ot({uniforms:{fade:{value:1}},transparent:!0,depthWrite:!1,side:vt,blending:fa,vertexShader:`varying vec2 vUv;
 void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vUv;uniform float fade;void main(){
 vec2 q=(vUv-.5)*2.;
 float r=length(q),phi=atan(q.y,q.x);
 float k=.95+.009*sin(13.*phi)+.005*cos(19.*phi);
 float w=abs(r-k);
 float a=(1.-smoothstep(.003,.018,w))*.64+(1.-smoothstep(.003,.10,w))*.31;
 a*=.73+.25*sin(7.*phi+sin(12.*phi)*2.);
 gl_FragColor=vec4(vec3(1.,.91,.65),a*fade);
 }`}),Na=new rt(gs,rg);Na.renderOrder=6;ht.add(Na);var Jf=100,sg=1,M0=Ln(),hr=Ln();function Sb(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=e.createRadialGradient(256,256,15,256,256,239);t.addColorStop(0,"#1a1016f3"),t.addColorStop(.32,"#291516d3"),t.addColorStop(.61,"#37242386"),t.addColorStop(1,"#43241b00"),e.fillStyle=t,e.fillRect(0,0,512,512);for(let i=0;i<142;i++){let r=Es*_e(),s=_e()*185+23;e.save(),e.translate(256+Fa(r)*s,256+vo(r)*s),e.rotate(r),e.fillStyle=i%3?"#19121976":"#67372075",e.fillRect(0,0,_e()*43,_e()*5),e.restore()}for(let i=0;i<17;i++){let r=Es*_e();e.lineWidth=1+_e()*3,e.beginPath(),e.moveTo(256,256);for(let s=1;s<=9;s++)r+=.17*_e()-.085,e.lineTo(256+Fa(r)*s*24,256+vo(r)*s*24);e.strokeStyle="#1b13157a",e.stroke()}return new gi(n)}var wb=new It({map:Sb(),transparent:!0,opacity:.83,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});function Tb(n,e){let t=nc.length>=24?nc.shift():new rt(gs,wb);t.position.set(n.x,.023,n.z),t.rotation.set(-J2/2,0,_e()*Es),t.scale.setScalar(e),ht.add(t),nc.push(t)}function og(n,e,t,i,r){_o.length>=j2&&_o.shift(),_o.push({p:n.clone(),vel:e,col:t,sz:Ln(i*(.55+_e()*1.23),i*(.18+_e()*.7),i*(.34+_e()*.83)),spin:Ln(_e()*11,_e()*10,_e()*8),angle:_e()*Es,age:0,life:r,bounces:0})}function ag(n,e,t,i,r=1){yo.length>=Q2&&yo.shift(),yo.push({p:n.clone(),vel:e,len:t,age:0,life:i,scale:r})}function lg(n,e,t){let{point:i,b:r}=n,s=t.breaks?1.24:1;Jf=0,sg=s,M0.copy(i),hr.copy(e).negate(),i.y<.42&&(hr.y=Ts(.75,hr.y),hr.normalize());let o=i.clone().addScaledVector(hr,Zf(4.3,$e.position.distanceTo(i)*.31));S0.position.copy(o).addScaledVector(hr,3.4),i.y<6&&Tb(i,13*s);let a=Mt?.65:1;for(let l=0;l<28*a;l++){let c=l*2.4,u=(.4+_e()*.64)*s,h=Ln(Fa(c)*u,vo(c)*u,.8*_e()-.4);h.applyQuaternion($e.quaternion).addScaledVector(hr,.08+_e()*.36);let f=l<6?.5:1;Ba(o,h.multiplyScalar((17+_e()*19)*f),s*(7.4+_e()*6.3),1.45+_e()*.86,l<6?1.52:.73+_e()*.55,0,3.8,3.3+_e()*1.3,1,_e()*.077)}for(let l=0;l<8;l++){let c=Ln(_e()-.5,_e()-.5,_e()-.5).multiplyScalar(14).addScaledVector(hr,14);Ba(o,c,6+_e()*5,.65+_e()*.36,1.9,0,3,1.4,1,.03+_e()*.05)}for(let l=0;l<9*a;l++){let c=Es*(l+_e()*.6)/(9*a),u=Ln(Fa(c),vo(c)+.18,_e()*.5).applyQuaternion($e.quaternion).multiplyScalar(19+_e()*20);ic.push({p:o.clone(),v:u,t:0,life:.32+_e()*.4})}for(let l=0;l<125*a;l++){let c=_e()*Es,u=9+_e()**.53*37,h=Ln(Fa(c)*u,vo(c)*u,1+_e()*24).applyQuaternion($e.quaternion);h.y+=6;let f=t.debris.length?$f(t.debris).col.clone().multiplyScalar(.49+_e()*.55):new Me($f(tg)),d=l<15?.64+_e()*.75:.11+_e()**2*.57;og(o.clone().addScaledVector(h,.047),h.multiplyScalar(.48+_e()*.43),f,d,2.1+_e()*2.65)}for(let l=0;l<147*a;l++){let c=_e()*Es,u=11+_e()*57,h=Ln(Fa(c)*u,vo(c)*u,-6+_e()*28).applyQuaternion($e.quaternion);ag(o,h,.41+_e()**2*3.08,.28+_e()*.91,.6+_e()*1.4)}r&&t.count&&rc.push({p:o,time:0,next:0,t:1.45})}function cg(n,e){let t=n.impact,i=n.box.min,r=n.box.max,s=n.big||(n.big=n.original.filter(o=>o.hx>1&&o.hz>1&&o.hy>2));if(e>=1||!n.lastSmoke||e<n.lastSmoke||e-n.lastSmoke>.075){n.lastSmoke=e;for(let o=0;o<(e>=1?40:8);o++){let a=s.length&&o%2?$f(s):null,l=a?a.x+(_e()*2-1)*a.rx:t.x+(_e()-.5)*48,c=a?a.z+(_e()*2-1)*a.rz:t.z+(_e()-.5)*39,u=Ln(dr(l,i.x-4,r.x+4),1.55,dr(c,i.z-4,r.z+4));Ba(u,Ln(_e()*16-8,_e()*12,_e()*16-8),7+_e()*14,1+_e()*1.7,0,1,2.1,1.64,.88),og(u,Ln(_e()*25-12,_e()*16+1,_e()*25-12),a?a.col:new Me($f(tg)),.42+_e(),2.75)}}}function T0(){Wr=[],_o=[],yo=[],ic=[],rc=[],Jf=30;for(let n of nc)n.removeFromParent();nc=[]}function E0(n){Jf+=n;let e=Jf,t=sg;S0.intensity=e>.89?0:1550*t*Yf(Ts(0,1-e/.89),2.9)*(1+.15*vo(42*e)),Na.visible=e<.55,xo.visible=e<.81,tc.visible=e<.32,e<.81&&(Na.quaternion.copy($e.quaternion),Na.position.copy(M0).addScaledVector(hr,4.5),Na.scale.setScalar((3+46*(1-Yf(Ts(0,1-e/.54),2.1)))*t),rg.uniforms.fade.value=Yf(Ts(0,1-e/.54),1.16),xo.position.copy(M0).addScaledVector(hr,Zf(9,2+16*e)),xo.position.y+=e*3,xo.scale.setScalar((24+20*e)*t),xo.material.opacity=dr(1-e/.82)*.85,tc.position.copy(xo.position),tc.scale.set(49*t,3.1+12*e,1),tc.material.opacity=Yf(Ts(0,1-e/.32),2));for(let r=ic.length-1;r>=0;r--){let s=ic[r];if(s.t+=n,s.v.y-=18*n,s.p.addScaledVector(s.v,n),s.t>s.life||s.p.y<.1){ic.splice(r,1);continue}if(!s.next||s.t>s.next){s.next=s.t+.048;let o=s.t/s.life;Ba(s.p,Ln(0,.15,0),1.33+1.59*(1-o),.5+.4*_e(),.68*(1-o),0,3,1,.86),ag(s.p,s.v.clone().multiplyScalar(.72),.48,.17,2.1)}}for(let r=rc.length-1;r>=0;r--){let s=rc[r];if(s.time+=n,s.time>s.t){rc.splice(r,1);continue}if(s.time>=s.next){s.next=s.time+.088;let o=Ln((_e()-.5)*9,_e()*6,_e()*8-4);Ba(s.p,o,3+_e()*4,1.45,.53,0,2,2.9,.67)}}let i=0;for(let r=_o.length-1;r>=0;r--){let s=_o[r];if(s.age+=n,s.age>s.life){_o.splice(r,1);continue}s.bounces<3&&(s.vel.y-=32*n,s.p.addScaledVector(s.vel,n),s.p.y<s.sz.y*.42&&(s.p.y=s.sz.y*.42,s.vel.y=db(s.vel.y)*.31,s.vel.x*=.65,s.vel.z*=.65,s.bounces++),s.angle+=n/(1+s.bounces)),fr.position.copy(s.p),fr.rotation.set(s.angle*s.spin.x,s.angle*s.spin.y,s.angle*s.spin.z),fr.scale.copy(s.sz).multiplyScalar(dr((s.life-s.age)*2.1)),fr.updateMatrix(),Ql.setMatrixAt(i,fr.matrix),Ql.setColorAt(i,s.col),i++}Ql.count=i,i&&(Ql.instanceMatrix.needsUpdate=!0,Ql.instanceColor.needsUpdate=!0),i=0;for(let r=yo.length-1;r>=0;r--){let s=yo[r],o=(s.age+=n)/s.life;if(s.vel.y-=20*n,s.vel.multiplyScalar(Math.exp(-1.23*n)),s.p.addScaledVector(s.vel,n),o>=1||s.p.y<0){yo.splice(r,1);continue}fr.position.copy(s.p),fr.quaternion.setFromUnitVectors(pb,mb.copy(s.vel).normalize());let a=(1-o)*.14*s.scale;fr.scale.set(a,Ts(.09,s.len*(1-o)**1.6),a),fr.updateMatrix(),Y2.copy(vb).lerp(xb,Zf(1,o*1.12)),ec.setMatrixAt(i,fr.matrix),ec.setColorAt(i,Y2),i++}ec.count=i,i&&(ec.instanceMatrix.needsUpdate=!0,ec.instanceColor.needsUpdate=!0),i=0;for(let r=Wr.length-1;r>=0;r--){let s=Wr[r],o=(s.age+=n)/s.life;if(o>=1){Wr.splice(r,1);continue}if(o<0)continue;let a=Math.exp(-s.drag*n);s.p.addScaledVector(s.vel,(1-a)/s.drag),s.vel.multiplyScalar(a),s.p.y+=s.rise*n,s.p.x+=.44*n,s.dist=s.p.distanceToSquared($e.position)}Wr.sort((r,s)=>s.dist-r.dist);for(let r of Wr){if(r.age<0)continue;let s=r.age/r.life,o=1-Math.exp(-r.age*(r.kind===2?16:9)),a=r.opacity*dr((1-s)*1.48)*dr(r.dist/7),l=Ts(0,r.fire*(1-s*1.9)-s*.46);Z2.setXYZW(i,r.p.x,r.p.y,r.p.z,r.size*(.21+o*.68+s*.55)),$2.setXYZW(i,r.angle+r.spin*r.age,l,a,r.kind),i++}bo.instanceCount=i,i&&(Z2.needsUpdate=!0,$2.needsUpdate=!0)}var{sin:Xr,cos:R0,PI:oc,abs:Eb,min:A0,max:C0}=Math,eh=new Ar,Oa=new on(55,1,.015,6),jf=new nn,Ut=new nn,An=new nn,fi=new nn,za=new nn;jf.add(Ut,An,fi,za);eh.add(jf);var Ab=new pn({vertexColors:!0,specular:6253428,shininess:29,flatShading:!1}),Cb=new pn({vertexColors:!0,specular:1843238,shininess:9}),Rb=new It({vertexColors:!0}),Di="#475562",qr="#283341",As="#131c27",Zi="#09101b",Qf="#ff8a23",I0="#fff1c8",P0="#ffcb38";var D0="#59fff2",L0="#a3b6c4",Ib="#ed431b";var Pb="#495954",sc=new Map;function U0(n,e,t,i,r,s,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e;c.deleteAttribute("uv"),c.applyMatrix4(new je().makeRotationFromEuler(new Hn(o,a,l,"YXZ"))),c.translate(i,r,s);let u=new Me(t),h=new Float32Array(c.attributes.position.count*3);for(let f=0;f<h.length;f+=3)u.toArray(h,f);c.setAttribute("color",new hn(h,3)),sc.has(n)||sc.set(n,[]),sc.get(n).push(c)}var yt=(n,e,t,i,r,s,o,a,l=.001,c=0,u=0,h=0)=>U0(n,l>0?new ho(s,o,a,1,l):new Wn(s,o,a),e,t,i,r,c,u,h);function Cn(n,e,t,i,r,s=r,o=20,a=0,l=0){U0(n,new Vt(s,r,Eb(t-i),o),e,a,l,(t+i)/2,-oc/2)}function ug(n,e,t,i,r,s,o=-1){U0(n,new Vt(r,r,r*.67,8),s,e,t,i,0,0,o*oc/2)}for(let[n,e,t,i]of[[.27,-.45,.089,qr],[.208,.106,.109,As],[.105,-.175,.109,Qf],[.033,-.118,.11,"#f6992a"],[.1,.075,.115,Di],[.076,.061,.116,As],[-.144,-.157,.115,I0],[-.167,-.211,.106,As],[-.2,-.212,.11,Di],[-.212,-.356,.095,qr],[-.342,-.364,.102,L0],[-.363,-.422,.112,Di],[-.373,-.394,.113,As],[-.42,-.46,.119,As],[-.46,-.473,.113,Qf]])Cn(Ut,i,n,e,t);for(let n=0;n<4;n++)Cn(Ut,Zi,-.225-n*.027,-.238-n*.027,.098);for(let n=0;n<12;n++){let e=n*oc/6,t=Xr(e),i=R0(e);yt(Ut,qr,.112*t,.112*i,-.415,.027,.009,.055,.002,0,0,-e),yt(Ut,Di,.111*t,.111*i,.127,.027,.012,.06,.002,0,0,-e),yt(Ut,Zi,.109*t,.109*i,-.097,.026,.007,.051,.002,0,0,-e)}Cn(Ut,L0,-.462,-.466,.119);Cn(Ut,As,-.472,-.48,.094);Cn(Ut,"#7391a0",-.479,-.49,.068);Cn(Ut,Zi,-.488,-.494,.054);yt(Ut,Zi,-.087,.036,-.046,.055,.051,.29,.009);yt(Ut,Di,-.101,.036,-.044,.038,.041,.283,.007);yt(Ut,As,-.12,.037,-.035,.01,.035,.148,.003);for(let n=0;n<3;n++)yt(za,D0,-.126,.037,-.073+.032*n,.004,.015,.021,.001);for(let n of[-.159,.075])ug(Ut,-.122,.036,n,.012,Zi),ug(Ut,-.126,.036,n,.007,L0);yt(Ut,qr,0,.11,-.018,.088,.024,.303,.005);for(let n=0;n<10;n++)yt(Ut,Di,0,.127,.104-n*.025,.099,.012,.014,.002);yt(Ut,Zi,0,.147,-.063,.087,.043,.129,.006);yt(Ut,Di,0,.155,-.061,.091,.032,.1,.004);yt(Ut,qr,0,.184,-.077,.089,.07,.053,.007);yt(Ut,Zi,0,.189,-.049,.064,.038,.007,.002);for(let n=0;n<3;n++)yt(za,D0,-.019+.019*n,.19,-.044,.012,.018,.004,.001);yt(Ut,qr,-.047,.124,-.29,.036,.059,.044,.003);yt(Ut,Di,-.047,.164,-.29,.009,.04,.015,.001);yt(za,D0,-.047,.185,-.29,.012,.015,.015,.001);yt(Ut,qr,-.003,.097,-.3,.128,.029,.064,.005);for(let n of[-1,1]){yt(Ut,qr,n*.085,-.032,-.02,.047,.053,.18,.008),yt(Ut,Di,n*.109,-.03,-.016,.007,.031,.173,.002);for(let e=0;e<5;e++)yt(Ut,Zi,n*.115,-.03,.032-e*.022,.005,.022,.014,.002,-.25)}Cn(An,Zi,-.444,-.6,.042);Cn(An,Di,-.492,-.552,.052);Cn(An,P0,-.552,-.57,.054);Cn(An,"#ad3d1e",-.57,-.66,.048,.116,14);Cn(An,Qf,-.66,-.705,.116,.128,14);Cn(An,I0,-.705,-.736,.128,.128,14);Cn(An,Ib,-.736,-.789,.128,.127,14);Cn(An,As,-.789,-.823,.128,.122,14);Cn(An,P0,-.823,-.871,.122,.114,14);Cn(An,Qf,-.871,-1.042,.114,.061,14);Cn(An,I0,-1.042,-1.064,.061,.053,14);Cn(An,Di,-1.064,-1.134,.053,.009,14);for(let n=0;n<6;n++){let e=n*oc/3;yt(An,Di,.074*Xr(e),.074*R0(e),-.608,.016,.06,.156,.003,0,0,-e),yt(An,P0,.108*Xr(e),.108*R0(e),-.625,.016,.013,.114,.001,0,0,-e)}yt(fi,Zi,0,-.134,-.309,.088,.15,.098,.017);yt(fi,qr,-.046,-.154,-.314,.156,.137,.178,.041);yt(fi,"#26374a",-.162,-.26,-.267,.143,.37,.166,.041,-.22,.1,-.93);yt(fi,"#172537",-.133,-.226,-.289,.16,.105,.176,.019,-.25,.1,-.92);yt(fi,"#f48d27",-.113,-.209,-.297,.161,.032,.178,.008,-.25,.1,-.92);yt(fi,"#1e2d3e",-.092,-.197,-.306,.149,.031,.166,.008,-.25,.1,-.92);for(let n=0;n<4;n++){let e=-.382+.044*n,t=-.088+Xr(n*.99)*.018;yt(fi,"#151f28",-.092,t,e,.057,.115,.042,.014,.13,0,-.23),yt(fi,"#4b5356",-.111,t-.013,e,.039,.054,.041,.01,.13,0,-.24),yt(fi,"#232c34",-.085,t+.045,e,.057,.047,.041,.01,.13,0,-.5)}yt(fi,Zi,-.102,-.119,-.239,.073,.074,.134,.023,-.52,.23,.25);yt(fi,Pb,-.132,-.115,-.24,.027,.051,.096,.012,-.52,.23,.25);for(let[n,e]of sc){let t=bf(e,!1);n.add(new rt(t,n===fi?Cb:n===za?Rb:Ab));for(let i of e)i.dispose()}sc.clear();function Db(){let n=document.createElement("canvas");n.width=512,n.height=188;let e=n.getContext("2d");e.fillStyle="#192433",e.fillRect(0,0,512,188),e.strokeStyle="#637883",e.lineWidth=5,e.strokeRect(3,3,506,182),e.fillStyle="#fff6db",e.font="italic 900 105px Arial Black, Arial,sans-serif",e.fillText("RPG",20,112),e.fillStyle="#ff993a",e.fillRect(23,132,206,10),e.fillRect(23,150,134,5),e.fillStyle="#fba32a";for(let r=0;r<3;r++){e.beginPath();let s=296+60*r;e.moveTo(s,37),e.lineTo(s+43,37),e.lineTo(s+9,94),e.lineTo(s+43,151),e.lineTo(s,151),e.lineTo(s-35,94),e.fill()}let t=new gi(n);t.colorSpace=Jt,t.anisotropy=4;let i=new rt(new wn(.17,.062),new It({map:t}));i.position.set(-.12,.083,-.024),i.rotation.set(0,-oc/2,-.46,"YXZ"),Ut.add(i)}var F0=new rt(new ho(.054,.071,.195,1,.005),new pn({color:3687244}));F0.rotation.z=-.46;F0.position.set(-.084,.078,-.024);Ut.add(F0);Db();var fg=new Ii(16772311,2.4),hg=new Ii(12312575,2.5);fg.position.set(-3,7,2);hg.position.set(1.2,1.5,-2);var N0=new Dr(16757319,0,1.65,1.5);N0.position.set(0,.22,-1.18);eh.add(new Pr(14413823,16772310,1.62),fg,hg,N0);function dg(n){Oa.aspect=n,Oa.fov=n<1?61:55,Oa.updateProjectionMatrix()}function pg(n,e,t,i,r,s,o,a,l){let c=i===1?0:Xr(Math.PI*C0(0,A0(1,(i-.135)/.865)))**1.4,u=Xr(e)*t,h=A0(1,Oa.aspect/1.28);jf.position.set((.294-.093*a)*(.2+.8*h)+.013*u+s+.055*c,-.253-.076*(1-h)+.004*Xr(n*2.5)+.008*t*Xr(e*2)+o-.11*c+.03*a+l,-.541+.158*r-.053*c+.038*a-.286*(1-h)),jf.rotation.set(.045+.167*r-.195*c+Xr(e*2)*t*.011,.103*h+.016*u-.111*c-.03*a,-.055-.41*c+s*2+.032*u,"YXZ"),za.visible=i>.87,An.visible=i>.61,An.position.y=.156*C0(0,1-i/.94),An.position.z=-A0(.5,2.2*C0(0,.94-i)),fi.position.y=-.026*c,N0.intensity=r*3}var mg="";var gg="";var xg="";var vg="";var _g="";var th={boost:mg,burst:gg,load:xg,garden:vg,stone:_g},Is={},Rs,an,uc=.62,fc=!1,lc=[];function yg(n){for(let[e,t]of Object.entries(n)){if(!t||Is[e])continue;let i=Uint8Array.from(atob(t),r=>r.charCodeAt(0));an.decodeAudioData(i.buffer).then(r=>{Is[e]=r,e==="garden"&&Ps(Mo,cc);let s=lc.filter(o=>o[0]===e);lc=lc.filter(o=>o[0]!==e);for(let o of s)performance.now()-o[3]<490&&So(...o)}).catch(()=>{})}}function bg(n){if(!(!n||typeof n!="object")){for(let e of Object.keys(th))typeof n[e]=="string"&&(th[e]=n[e]);an&&yg(th)}}function nh(){try{if(!an){let n=window.AudioContext||window.webkitAudioContext;an=new n,Rs=an.createGain(),Rs.connect(an.destination),Rs.gain.value=fc?0:uc*.8,yg(th)}an.state==="suspended"&&an.resume().catch(()=>{})}catch(n){}}function Mg(n,e){uc=n,fc=e,Rs&&Rs.gain.setTargetAtTime(fc?0:uc*.8,an.currentTime,.015)}function So(n,e=1,t=1){if(!an||fc||!uc)return;if(!Is[n]){lc.length<6&&lc.push([n,e,t,performance.now()]);return}let i=an.createBufferSource(),r=an.createGain();i.buffer=Is[n],i.playbackRate.value=t,r.gain.value=e,i.connect(r),r.connect(Rs),i.start()}var B0=!1;function Sg(n){B0=!!n,Ps(Mo,cc)}var Cs,ac,ka,Mo=!1,cc=!1,Lb=0;function Ps(n,e=!1){if(Mo=n,cc=!!e,!an||!Is.garden||(Mo&&!Cs&&(Cs=an.createBufferSource(),Cs.buffer=Is.garden,Cs.loop=!0,ka=an.createBiquadFilter(),ka.type="lowpass",ka.Q.value=.12,ac=an.createGain(),ac.gain.value=0,Cs.connect(ka),ka.connect(ac),ac.connect(Rs),Cs.start()),!Cs))return;let t=_t.value===3?[.175,1790,.864]:_t.value===2?[.228,8300,.953]:[.242,10300,1.02],i=an.currentTime;ac.gain.setTargetAtTime(Mo?t[0]*(B0?.2:1)*(cc?.82:1):0,i,Mo?.283:.042),ka.frequency.setTargetAtTime(t[1]*(B0?.28:1)*(cc?.714:1),i,.21),Cs.playbackRate.setTargetAtTime(t[2],i,.384)}function wg(n,e){if(!Mo||!an||!Is.stone||!uc||fc)return;let t=an.createBufferSource(),i=an.createGain(),r=_t.value===3,s=(r?.77:n?.886:1.015)*(.939+.12*Math.random());if(t.buffer=Is.stone,t.playbackRate.value=s,i.gain.value=(r?.31:n?.22:.306)*Math.min(1.18,.64+e*.036),n||r){let o=an.createBiquadFilter();o.type="lowpass",o.frequency.value=r?2720:4310,o.Q.value=.15,t.connect(o),o.connect(i)}else t.connect(i);i.connect(Rs),t.start(0,Lb++%4*.5,.491)}var si=n=>document.querySelector(n),mc=n=>[...document.querySelectorAll(n)],{sin:wo,cos:k0,max:Bi,min:ji,sqrt:Dg,hypot:$r,exp:Yr,random:Lg,PI:Ub,atan2:sh,abs:V0}=Math,Va=(n,e,t)=>n+(e-n)*t,Ni=(n,e=0,t=1)=>Bi(e,ji(t,n)),Ha=(n,e,t)=>new O(n,e,t),wi=St.domElement,Bn=document.body,Te=n=>document.getElementById(n);Bn.classList.toggle("touch",Mt);var Jr=[["德实广场",-31.7,-11,-76,-1,10],["教学区",53,2,64,-58,10],["食堂广场",-338,-298,-307,-322,8],["公寓区",-257,-275,-215,-342,12],["体育场",-258,39,-322,0,6],["善水双桥",221,-20,118,-21,4],["校园东门",393,2,349,-2,4.4],["南苑",-228,588,-216,530,10],["长税广场",-381,-317,-386,-246,7.4],["西侧公寓",-339,-74,-400,-54,10]],At="home",Fi=!1,Li=!1,Io=!1,fn=window.__lite?"lite":"auto",oh=1,To=.62,Ls=!1,Wa=!matchMedia("(prefers-reduced-motion:reduce)").matches,Os=!1,_c=!1,jr=new Set,qa=0,Ya=0,Za=0,$a=0,Fn=null,yc=0,ih=0,G0=0,Ug=0,Zn=0,gc=0,Fs=0,Ns=0,Eo=0,Po=0,zs=0,Ja=20,ri=1,xc=!0,Bs=[],Zr=Ha(),Us=!0,Si=!1,Ne=Ha(),Ui=0,pr=0,Un=0,Ao=0,vc=!1,Kr=!1,Fb=1.28,Fg=2.08,Ji=!1,Xa=0,bc=!1,On=!0,Ds=1,Tg=1,hc=0,dc=0;Te("quality").value=fn;Te("shake").checked=Wa;var tt={};for(let n of["points","collapsed","ammo","ready","bar","feedback","event","fragBar","zone","glint","hit","ticks","fireBtn","knob","stick","message","menu","begin","map","load","flying","ascend","descend"])tt[n]=Te(n);var we=null,Wt=null,H0=null,Co=null,Do=!0,Ro=n=>Pa.find(e=>e.id===n),Ng=()=>location.hash.slice(1).split("."),Bg=Ng(),Og=Ro(Bg[0])||Pa[0],zg=n=>{n.length>=3&&/^[0-3]$/.test(n[1])&&/^[01]$/.test(n[2])&&(Sc(+n[1]),dh(n[2]==="1"?"dusk":"day"))},ah=[],kg=[],$i=null;function X0(n=!1){if(!(At!=="run"||!(we!=null&&we.indoor))){if($i)Ne.copy($i.pos),Ui=$i.yaw,pr=$i.pitch,$i=null;else if(!n&&we.links.length){let e=we.links.reduce((i,r)=>i.pos.distanceToSquared(Ne)<r.pos.distanceToSquared(Ne)?i:r);$i={pos:Ne.clone(),yaw:Ui,pitch:pr},Ne.copy(e.pos);let t=e.target.clone().sub(Ne);Ui=sh(-t.x,-t.z),pr=sh(t.y,$r(t.x,t.z))}n||es(),Fs=gc=Un=Ao=0,Zr.setScalar(0),Bn.classList.toggle("sitting",!!$i),si("#sit span").textContent=$i?"起身":"坐下",On=!0}}Te("sit").onclick=()=>X0();function q0(){$i=null,Bn.classList.remove("sitting"),si("#sit span").textContent="坐下"}var Eg=0;Te("copySpot").onclick=async()=>{if(!we||!mr)return;let n=mr+"play.html#"+Wt.id+"."+_t.value+"."+Number(vn()),e=si("#copySpot span");try{await navigator.clipboard.writeText(n),e.textContent="已复制链接",clearTimeout(Eg),Eg=setTimeout(()=>e.textContent="复制场景链接",1650)}catch(t){let i=Te("manualLink");i.hidden=!1,i.value=n,i.focus(),i.select(),i.setSelectionRange(0,i.value.length),e.textContent="请复制下方网址"}};function ch(){si(".sub").textContent="净月校区 · "+(Wt!=null&&Wt.menuOnly?Wt.name:"生活区漫游"),Te("copySpot").hidden=!we||!mr,Te("manualLink").hidden=!0,si("#copySpot span").textContent="复制场景链接";for(let e of[...ah,...kg])e.setAttribute("aria-pressed",String(we&&e.dataset.stop===Wt.id||!1));let n=!!(we!=null&&we.indoor);Bn.classList.toggle("inside",n),Bn.classList.toggle("district",!!we),Te("restore").lastChild.nodeValue=we?"回到起点":"复原场景",Sg(n),we||Vg(null)}function Vg(n){H0=n;let e=!!n;e&&si("#interaction span").textContent!==n.text&&(si("#interaction span").textContent=n.text),Te("interaction").hidden===e&&(Te("interaction").hidden=!e,Bn.classList.toggle("linkReady",e))}function Nb(){let n=Wt.id,e=yc,t=null;if(we.indoor)t=we.doors[0];else{Ne.z>61&&Ne.x<-21.25?(n="market",e=9):Ne.z>52&&Ne.x>-17&&Ne.x<20||Ne.z>60?(n="west",e=9):Ne.x>24&&Ne.z<14?(n="new",e=3):Ne.x>20&&Ne.z>16&&Ne.z<57?(n="second",e=2):Ne.x<-13.8&&Ne.z>2?(n="dorm",e=3):(n="plaza",e=2);for(let r of we.doors)if(Ne.y<2.87&&$r(r.x-Ne.x,r.z-Ne.z)<r.r){t=r;break}}n!==Wt.id&&(Wt=Ro(n));let i=Wt.name;return tt.zone.textContent!==i&&(tt.zone.textContent=i),Vg(t),e}function Ki(n,e=!1,t=null,i=!1){if(!n)return;q0(),es(),i||(Co=null);for(let s of Bs)$0(s);Bs=[],T0(),Wt=n,we=U2(Wt,Mt),wc(!0,!1),(!we.indoor||!Co)&&(yc=["west","market"].includes(Wt.id)?9:["dorm","room","new"].includes(Wt.id)?3:2);let r=F2(Wt,$e.aspect,t);Ne.copy(r.pos),Ui=r.rot,pr=r.elevation,Zr.setScalar(0),Fs=Un=Ao=gc=zs=Za=$a=Po=Eo=Ns=0,Us=!0,uh(!1),Ga=.52,Ja=12,xc=!0,ri=1,$e.near=.033,$e.updateProjectionMatrix(),ch(),fh(),Do=On=!0,e||(At!=="run"&&Ka(),$n(Wt.inside?Wt.name+"　·　室内漫游":Wt.name,1e3))}var Ag=!1;function Gg(){var n;if(Ag)return!0;try{return qm(),$d(!0),qb(),Em(ht,Mt),q2(ht,Ea,Mt,xn),Te("total").textContent=zr.filter(e=>e.limit>0).length,Pf(!!vn()),Ag=!0,!0}catch(e){return(n=window.campusBoot)==null||n.fail("memory"),!1}}function Hg(n=0){Gg()&&(q0(),we=null,Wt=null,Co=null,Do=!0,$e.near=.12,$e.updateProjectionMatrix(),ch(),Z0(n))}function Wg(){if(!(!we||At!=="run"||!H0||Nn.open))if(we.indoor)if(Co){let n=Co;Ki(n.stop,!1,n)}else Ki(Ro(Wt.id==="room"?"dorm":Wt.id==="hall2"?"second":"plaza"));else{let n=H0,e=n.target==="room"?3.66:3.27;Co={stop:Ro(n.target==="room"?Ne.x>25?"new":Ne.z>60?"west":"dorm":n.target==="hall2"?"second":"plaza"),pos:Ha(n.x+wo(n.angle)*e,0,n.z+k0(n.angle)*e),yaw:n.angle+Ub,pitch:.062},Ki(Ro(n.target),!1,null,!0)}}function Xg(){we&&Hg(0),!we&&(wc(!1,!1),Ka(),$n(Mt?"左侧移动　右侧滑动转向":"WASD 移动　M 切换区域　H 漫游",2200))}function Y0(){wc(!0,!1),Ka(),$n(Mt?"左侧移动　右侧转向":we!=null&&we.indoor?"WASD 移动　Q 坐下　E 出门　M 换场景":"WASD 移动　M 换区域　E 进出房间",2540)}function qg(){es(),Ps(!1,vn()),Fi=!1,At="home",Io=!1,document.pointerLockElement&&document.exitPointerLock(),Bn.classList.remove("run","paused"),tt.menu.hidden=!0,Ki(Wt||Og,!0),tt.message.style.opacity=0,Xa=performance.now()}for(let n of Pa){let t='<svg><use href="#s-'+({second:"plaza",market:"pin",new:"dorm"}[n.id]||n.id)+'"/></svg>',i=document.createElement("button");i.innerHTML=t+"<span>"+n.name+"</span>",i.title="预览"+n.name,i.dataset.stop=n.id,i.onclick=()=>{Fi||Ki(n,!0)},n.menuOnly||(Te("scenes").append(i),ah.push(i));let r=document.createElement("button");r.innerHTML=t+"<div>"+n.name+"<small>"+n.hint+"</small></div>",r.dataset.stop=n.id,r.classList.toggle("insideButton",!!n.inside),r.onclick=()=>Ki(n),Te("walks").append(r),kg.push(r)}Te("interaction").onclick=Wg;Te("homeBack").onclick=qg;window.addEventListener("hashchange",()=>{let n=Ng(),e=Ro(n[0]);e&&bc&&!Nn.open&&(qg(),zg(n),Ki(e,!0))});var Lo=()=>At==="menu";function $n(n,e=1600){tt.message.textContent=n,tt.message.style.opacity=1,clearTimeout($n.timer),$n.timer=setTimeout(()=>tt.message.style.opacity=0,e)}function uh(n,e=!1){we!=null&&we.indoor&&(n=!1),Si=n,Un=0,tt.flying.hidden=!n,tt.descend.hidden=!n,Te("flybtn").classList.toggle("on",n),Te("flybtn").textContent=n?"步行":"飞行",n&&Us&&(Ne.y+=.86,Us=!1,Un=4.7),e&&$n(n?Mt?"飞行开启 · 点击箭头升降":"飞行开启　空格上升　C 下降":"返回步行")}function fh(){if(we)return Nb();let n=0,e=1e9;for(let i=0;i<Jr.length;i++){let r=(Jr[i][1]-Ne.x)**2+(Jr[i][2]-Ne.z)**2;r<e&&(n=i,e=r)}let t=Jr[n][0];return e>32041?t="校园绿地":Ne.x<-170&&Ne.z>46&&Ne.z<452?t="南部生活区":Ne.x<-147&&Ne.z<-368?t="北部生活区":Ne.x>8&&Ne.z<-37&&Ne.x<130?t="教学区":Ne.x<-70&&Ne.x>-152&&Math.abs(Ne.z)<56&&(t="图书馆"),t!==tt.zone.textContent&&(tt.zone.textContent=t),n}function Z0(n){Ga=.56,yc=n;let[e,t,i,r,s,o]=Jr[n];Ne.set(t,0,i),Zr.setScalar(0),Ui=sh(t-r,i-s),pr=sh(o-Fg,$r(t-r,i-s)),uh(!1),Us=!0,Un=0,Fs=0,Ao=0,Za=$a=Ns=Eo=Po=zs=0,Ja=20,ri=1,xc=!0;for(let a of Bs)$0(a);Bs=[],T0(),fh(),hh(0),Aa(Ne,!0),On=!0}function Yg(){if(we){Ki(Wt,!1,null,!0);return}$d(),G0=0,Ug=0,ih=0,tt.points.textContent="0",tt.collapsed.textContent="0",Z0(yc),$n("模型已复原")}function hh(n){let e=Wa?Eo:0;$e.position.copy(Ne),$e.position.y+=($i?0:we?we.indoor?1.59:1.664:Fg)+Ao+(we?.036:.051)*Fs*wo(gc*2),$e.rotation.set(pr+e*wo(Zn*51)*.016+(Wa?Ns*.043:0),Ui+e*wo(Zn*99)*.018,e*.008*wo(Zn*46),"YXZ");let t=(we!=null&&we.indoor?$e.aspect<.94?89:77:we?$e.aspect<.94?78:62:$e.aspect<.94?73:65)-zs*20+Fs*2.25+(Wa?Ns*3.8:0);V0($e.fov-t)>.006&&($e.fov=t,$e.updateProjectionMatrix()),$e.updateMatrixWorld(),pg(Zn,gc,Fs,ri,Ns,Za,$a,zs,Ni(-Un*.0019,-.031,.031))}function Zg(n,e,t=!1){if(At!=="run")return;let i=(t?.0045:.00228)*oh*(1-zs*.47);Ui-=n*i,pr=Ni(pr-e*i,-1.51,1.53),Za=Ni(Za-n*21e-5,-.048,.048),$a=Ni($a+e*16e-5,-.042,.042)}var Cg=n=>Math.floor(n*xn/1410+xn/2),Ga=0;function Bb(n){let e=g=>Number(jr.has(g));Ui+=n*1.87*oh*(e("ArrowLeft")-e("ArrowRight")),pr=Ni(pr+n*1.35*oh*(e("ArrowUp")-e("ArrowDown")),-1.51,1.53);let t=e("KeyD")-e("KeyA")+qa,i=e("KeyW")-e("KeyS")-Ya,r=Bi(1,$r(t,i));if($i)if($r(t,i)>.14||e("Space"))X0(!0);else return;let s=e("ShiftLeft")||e("ShiftRight")||Mt&&$r(qa,Ya)>.943,o=(we?we.indoor?s?3.61:2.26:Si?s?16:10:s?7.74:4.736:Si?s?38:21:s?16:8.3)*(1-.41*zs),a=1-Yr(-n*(Si?7:15));Zr.x=Va(Zr.x,(t*k0(Ui)-i*wo(Ui))*o/r,a),Zr.z=Va(Zr.z,(-t*wo(Ui)-i*k0(Ui))*o/r,a);let l=Zr.length()*n,c=Ne.y,u=Ne.x,h=Ne.z;Ne.addScaledVector(Zr,n),Si?Un=Va(Un,(e("Space")-e("KeyC"))*o*.71,1-Yr(-n*12)):(vc&&Us&&!(we!=null&&we.indoor)&&(Un=we?7.7:10.7,Us=!1),Un=Bi(-44,Un-26*n)),vc=!1,Ne.y+=n*Un;let{ground:f,head:d}=we?n0(we,Ne,c,Un):zm(Ne,c,Un);(f&&Un<0||d&&Un>0)&&(Un=0),f&&Us&&(Ao=Ni(Ao+c-Ne.y,-1.7,.88)),Us=f,Ao*=Yr(-19*n);let x=$r(Ne.x-u,Ne.z-h),m=x/n;if(f&&!Si&&m>.9){if(Ga+=x/(we?1.02+ji(m,6)*.096:3.08+.078*ji(18,m)),Ga>=1){let g=Cg(Ne.z)*xn+Cg(Ne.x),p=we?we.underfoot.some(([S,w,_,T])=>V0(Ne.x-S)<_&&V0(Ne.z-w)<T):!!(Ea[g>>>3]&1<<(g&7));wg(p,we?m*1.65:m),Ga%=1}}else(!f||Si)&&(Ga=.25);gc+=x*(we?1.732:.84),Fs=Va(Fs,Si?0:Ni(m/(we?7:12)),a)}var Ob=new Vt(.075,.226,1.25,9),zb=new It({color:16745524}),kb=new It({color:16775344}),Vb=new Vt(.16,.02,1.32,8);function Gb(){let n=$e.position.clone(),e=$e.getWorldDirection(Ha()),t=Um(n,e,340),i=n.clone().add(Ha(.425,-.345,-1.91).applyQuaternion($e.quaternion));t.len<2.6&&i.copy(n);let r=new nn,s=new rt(Ob,zb),o=new rt(Vb,kb);o.position.y=-1.11,r.add(s,o);let a=Kf(16758352);a.scale.setScalar(3.4),a.position.y=-1.47,r.add(a),ht.add(r),r.position.copy(i);let l=t.point.clone().sub(i),c=ji(1.63,Bi(.05,l.length()/136));r.quaternion.setFromUnitVectors(Ha(0,1,0),l.clone().normalize()),Bs.push({target:t,start:i,path:l,dir:e,model:r,dur:c,t:0}),Ns=1,Po=Bi(Po,.26),ri=0,xc=!1,Ug++,So("boost",.79,.98+Lg()*.07)}function $0(n){n.model.removeFromParent(),n.model.children[2].material.dispose()}function Hb(n){let e=n.target,t=Nm(e);lg(e,n.dir,t);let i=Ni(1.22-e.point.distanceTo($e.position)*.006,.22,1);So("burst",i*.96,(t.breaks?.78:.96)+Lg()*.08),t.count&&(G0+=t.count,tt.points.textContent=G0.toLocaleString("en-US"),t.breaks&&(ih++,tt.collapsed.textContent=ih),tt.event.innerHTML=(t.breaks?"模型坍塌　":"")+"<b>+"+t.count+"</b> 碎块",tt.fragBar.innerHTML=Array.from({length:e.b.limit},(r,s)=>'<i class="'+(s<e.b.hits?"done":"")+'"></i>').join(""),Ja=0,St.shadowMap.needsUpdate=!0,t.breaks&&ih===+Te("total").textContent&&$n("全部模型已拆除　可以复原再玩一次",4e3)),Eo=(t.breaks?1.43:1)*i,Po=.95*i}function Wb(n){if(Zn+=n,Ja+=n,ri=ji(1,ri+n/Fb),!xc&&ri>.62&&(So("load",.51,1.12),xc=!0),ri>.999999&&(ri=1),Ns*=Yr(-n*9.3),Eo*=Yr(-n*5.6),Po*=Yr(-n*11.5),zs=Va(zs,_c?1:0,1-Yr(-n*14)),Za*=Yr(-n*12),$a*=Yr(-n*12),Bb(n),we){Kr=Os=!1;return}!Ji&&(Kr||Os||jr.has("KeyE"))&&ri===1&&(hh(n),Gb()),Kr=!1;for(let e=Bs.length-1;e>=0;e--){let t=Bs[e],i=t.t;t.t=ji(t.t+n,t.dur),t.model.position.copy(t.start).addScaledVector(t.path,t.t/t.dur);let r=Math.max(1,Math.ceil((t.t-i)*t.path.length()/t.dur/1.28));for(let s=0;s<r;s++){let o=Va(i,t.t,s/r)/t.dur,a=t.start.clone().addScaledVector(t.path,o);$e.position.distanceToSquared(a)>9&&ig(a,t.dir,.32+o*.39)}t.t>=t.dur&&($0(t),Bs.splice(e,1),Hb(t))}Om(n,(e,t)=>{cg(e,t),t>=1&&(Eo=Bi(Eo,.6*Ni(1.3-e.impact.distanceTo(Ne)*.008)),So("burst",.43,.59))})&&(St.shadowMap.needsUpdate=!0),E0(n)}var Rg=null;function Xb(){tt.glint.style.opacity=Wa?Po.toFixed(2):"0",tt.hit.style.opacity=Ni(1-Ja*2.8).toFixed(2),tt.ticks.style.transform="scale("+(1+Ns*.47).toFixed(2)+")",tt.feedback.style.opacity=Ni((1.08-Ja)*3).toFixed(2),tt.bar.style.transform="scaleX("+ri.toFixed(3)+")",tt.bar.style.background=ri<1?"#70f2df":"#ffcd43";let n=ri<1?"00":"01";tt.ammo.textContent!==n&&(tt.ammo.textContent=n,tt.ready.textContent=ri<1?"RPG · 装填中":"RPG · 已就绪",tt.fireBtn.style.background=ri<1?"#b3cad690":""),Rg!==Si&&(Rg=Si,Te("altitude").hidden=!Si),fh()}function es(){jr.clear(),Os=_c=!1,Kr=!1,vc=!1,Fn=null,qa=Ya=0,tt.knob.style.transform=""}function lh(n){for(let e of mc("[data-page]")){let t=e.dataset.page===n;e.classList.toggle("active",t),Te(e.dataset.page).hidden=!t}if(tt.menu.scrollTop=0,n==="walks"&&ch(),n==="spots"){let e=fh();mc("#spots button").forEach((t,i)=>t.classList.toggle("here",i===e))}}function Qr(n=we?"walks":"spots"){if(Lo()){lh(n);return}es(),Ps(!1,vn()),At="menu",Io=!1,Bn.classList.add("paused"),tt.menu.hidden=!1,Te("heading").textContent=Fi?Ji?"漫游暂停":"游戏暂停":"方块吉财",si("#resume span").textContent=(Fi?"继续":"开始")+(Ji?"漫游":"游戏"),lh(n),document.pointerLockElement&&document.exitPointerLock()}function Mc(){if(Fi){Ka();return}Bn.classList.remove("paused"),At="home",tt.menu.hidden=!0,On=!0}function pc(){At!=="run"||Li||(Io=!1,Bn.classList.add("unlocked"),$n(Ji?"拖动转向　按 H 返回游戏":"拖动转向，单击发射　也可用方向键和 E",3e3))}function Ka(){if(!(At==="run"||!bc)&&(At="run",Bn.classList.add("run"),Bn.classList.remove("paused","unlocked"),tt.menu.hidden=!0,es(),nh(),e3(),Ps(!0,vn()),wi.focus({preventScroll:!0}),Fi=!0,Xa=performance.now(),On=!0,!Mt)){Io=!0;try{if(!wi.requestPointerLock){pc();return}let n=wi.requestPointerLock();n&&n.catch&&n.catch(pc),setTimeout(()=>{Io&&!Li&&pc()},700)}catch(n){pc()}}}function W0(n){if(!(n<0||n>=Jr.length)){if(Ji&&[2,3,9].includes(n)){Ki(Ro(n===3?"dorm":n===9?"west":"plaza"));return}Gg()&&(we&&(q0(),we=null,Wt=null,Co=null,ch(),$e.near=.12,$e.updateProjectionMatrix()),es(),Z0(n),At!=="run"&&Ka(),$n(Jr[n][0],800))}}function $g(){nh(),Ls=!Ls,!Ls&&To===0&&(To=.62,Te("volume").value=62),Jg(),At==="run"&&$n(Ls?"音效已关":"音效已开",800)}function Jg(){si("#mute use").setAttribute("href",Ls||To===0?"#s-mute":"#s-sound"),Mg(To,Ls),Ls?Te("volume").value=0:Te("volume").value=Math.round(To*100)}function Kg(){try{let n=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();n==null||n.catch(()=>$n("请用浏览器的全屏功能"))}catch(n){$n("请用浏览器的全屏功能")}}(!document.documentElement.requestFullscreen||document.fullscreenEnabled===!1)&&(Te("fullscreen").hidden=!0);document.addEventListener("fullscreenchange",()=>{si("#fullscreen use").setAttribute("href",document.fullscreenElement?"#s-exit":"#s-full"),Uo()});for(let[n,e]of Jr.entries()){let t=document.createElement("button");t.innerHTML='<kbd class="desk">'+(n+1)%10+"</kbd>"+e[0]+'<svg><use href="#s-arrow"/></svg>',t.onclick=()=>W0(n),Te("spots").append(t)}Te("begin").onclick=Xg;Te("tourStart").onclick=Y0;Te("resume").onclick=Ka;Te("dismiss").onclick=Mc;Te("settingsBtn").onclick=()=>Qr("settings");Te("placeBtn").onclick=()=>Qr();Te("restore").onclick=()=>{Yg(),Lo()&&Mc()};Te("mute").onclick=$g;Te("fullscreen").onclick=Kg;Te("sens").oninput=n=>{oh=+n.target.value};Te("volume").oninput=n=>{To=+n.target.value*.01,Ls=To===0,Jg()};Te("volume").onchange=()=>{nh(),So("load",.58)};function Sc(n,e=!1){if(!(!Number.isInteger(n)||n<0||n>=Bl.length)){_t.value=n,Te("season").value=String(n);for(let t of mc("[data-season]"))t.setAttribute("aria-pressed",String(Number(t.dataset.season)===n));Pf(vn()),Ps(At==="run",vn()),On=!0,e&&At==="run"&&$n(Bl[n],850)}}for(let n of mc("[data-season]"))n.onclick=()=>Sc(+n.dataset.season);Te("season").onchange=n=>Sc(+n.target.value);Te("hour").onclick=()=>dh(vn()?"day":"dusk");var rh=!1,Nn=Te("postcard");typeof Nn.showModal!="function"&&(Nn.classList.add("dialogCompat"),Nn.showModal=()=>{Nn.open=!0,Nn.setAttribute("open","")},Nn.close=()=>{Nn.open=!1,Nn.removeAttribute("open")});function jg(){if(!bc||Nn.open||ot!=null&&ot.cancelled)return;rh=Lo(),rh||Qr("settings");let n=innerWidth,e=innerHeight,t=St.getPixelRatio(),i=ji((Mt?1620:1920)/Bi(n,e),Dg((Mt?146e4:21e5)/(n*e))),r=we&&fn==="auto"&&i>t*1.061;try{r&&St.setDrawingBufferSize(n,e,i),hh(0),e0(Zn),we?x0(we,St,$e,Zn,Mt,fn==="lite",!0):(i3(),Hd(Zn,$e,fn==="lite",Mt),b0(Zn,$e,fn==="lite",vn()),Ol(Zn,$e,St,Mt,fn==="lite",vn()),Aa(Ne),St.clear(),St.render(ht,$e));let s=wi.toDataURL("image/jpeg",.96),o=tt.zone.textContent||Jr[yc][0],a=Bl[_t.value]+(vn()?" · 晚霞":" · 日光");if(s.length<64)throw Error("empty frame");Te("sceneImage").src=s,Te("savePic").href=s,Te("savePic").download="方块吉财-"+o+"-"+Bl[_t.value]+"-"+(vn()?"晚霞":"日光")+".jpg",si("#sceneTitle span").textContent=o,si("#sceneTitle small").textContent=a,Bn.classList.add("inPhoto"),Nn.showModal(),Te("backToPlay").focus()}catch(s){Bn.classList.remove("inPhoto"),rh||Mc(),$n("画面暂时无法保存，请重试")}finally{r&&(St.setDrawingBufferSize(n,e,t),On=Do=!0)}}function J0(){Nn.open&&(Nn.close(),Bn.classList.remove("inPhoto"),Te("sceneImage").removeAttribute("src"),Te("savePic").removeAttribute("href"),rh?Te("captureRow").focus():Mc(),On=!0)}Te("shotBtn").onclick=Te("captureRow").onclick=jg;Te("backToPlay").onclick=J0;Nn.addEventListener("cancel",n=>{n.preventDefault(),J0()});function dh(n){let e=n==="dusk"?"日光":"晚霞";si("#hour span").textContent=e,si("#hour use").setAttribute("href",n==="dusk"?"#s-summer":"#s-sunset"),Te("hour").setAttribute("aria-label","切换到"+e),Te("hour").title="切换到"+e+" (T)",Te("lighting").value=n,Pf(n==="dusk"),Ps(At==="run",vn()),On=!0}function wc(n,e=!0){!n&&we&&(Hg(0),we)||(Ji=!!n,Bn.classList.toggle("walkthrough",Ji),Te("explore").checked=Ji,si("#resume span").textContent=(Fi?"继续":"开始")+(Ji?"漫游":"游戏"),Os=Kr=!1,On=!0,e&&At==="run"&&$n(n?"漫游模式　K 拍照　J 换季　H 返回":"已返回游戏",2100))}Te("lighting").onchange=n=>dh(n.target.value);Te("explore").onchange=n=>wc(n.target.checked);Te("shake").onchange=n=>{Wa=n.target.checked};var O0=!1;function Qg(){O0||fn==="lite"||!(ot!=null&&ot.hd)||(O0=!0,fetch(ot.hd,{credentials:"omit"}).then(n=>n.ok?n.json():Promise.reject()).then(n=>{mm(n,()=>{On=Do=!0})}).catch(()=>{O0=!1}))}var z0=!1;function e3(){!(ot!=null&&ot.audio)||z0||(z0=!0,fetch(ot.audio,{credentials:"omit"}).then(n=>n.ok?n.json():Promise.reject()).then(bg).catch(()=>{z0=!1}))}Te("quality").onchange=n=>{fn=n.target.value,Ds=1,Uo(),Qg()};for(let n of mc("[data-page]"))n.onclick=()=>lh(n.dataset.page);document.addEventListener("pointerlockchange",()=>{let n=Li;if(Li=document.pointerLockElement===wi,Bn.classList.toggle("unlocked",!Li&&!Mt),!Io&&Li&&Lo()){document.exitPointerLock();return}n&&!Li&&At==="run"&&(Io=!1,Qr())});document.addEventListener("pointerlockerror",pc);document.addEventListener("contextmenu",n=>{Nn.open||n.preventDefault()});window.addEventListener("keydown",n=>{var t;let e=n.code;if(!(n.altKey||n.ctrlKey||n.metaKey||!bc)){if(Nn.open){e==="Escape"&&(n.preventDefault(),J0());return}if(e==="KeyK"&&!n.repeat){jg();return}if(!Fi&&!Lo()&&(e==="ArrowLeft"||e==="ArrowRight")){n.preventDefault(),n.repeat||Ki(Pa[(Pa.indexOf(Wt)+(e==="ArrowLeft"?-1:1)+ah.length)%ah.length],!0);return}if(e==="KeyQ"&&(we!=null&&we.indoor)&&At==="run"){n.repeat||X0();return}if(e==="KeyE"&&we&&At==="run"){n.repeat||Wg();return}if(e==="KeyJ"&&!n.repeat){Sc((_t.value+1)%4,!0);return}if(Lo()){e==="Escape"||e==="KeyP"||e==="KeyM"&&(!Te("spots").hidden||!Te("walks").hidden)?(n.preventDefault(),n.repeat||Mc()):e==="KeyM"?lh(we?"walks":"spots"):!Te("spots").hidden&&/^Digit/.test(e)&&W0((Number(e.slice(5))+9)%10);return}if(e==="KeyM"||e==="KeyP"){n.repeat||Qr(e==="KeyM"?we?"walks":"spots":"settings");return}if(e==="KeyT"&&!n.repeat){dh(vn()?"day":"dusk");return}if(e==="KeyH"&&!n.repeat){if(!Fi){Xg();return}wc(!Ji);return}if(e==="KeyG"&&!n.repeat){Kg();return}if(e==="KeyV"&&!n.repeat){$g();return}if(!(!Fi&&((t=n.target)==null?void 0:t.tagName)==="BUTTON"&&(e==="Space"||e==="Enter"))){if(!Fi){!n.repeat&&(e==="Enter"||e==="Space")&&(n.preventDefault(),Y0());return}if(e==="Escape"){n.repeat||Qr();return}if(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight","Tab"].includes(e)&&n.preventDefault(),!n.repeat){if(e==="KeyF"){uh(!Si,!0);return}if(e==="KeyR"){es(),Yg();return}if(/^Digit/.test(e)){W0((Number(e.slice(5))+9)%10);return}jr.add(e),e==="Space"&&(vc=!0),e==="KeyE"&&(Kr=!0)}}}});window.addEventListener("keyup",n=>jr.delete(n.code));window.addEventListener("blur",()=>{es(),At==="run"&&Qr()});document.addEventListener("visibilitychange",()=>{document.hidden&&At==="run"&&Qr()});wi.addEventListener("pointerdown",n=>{if(At==="home"&&n.button===0){Y0();return}if(At==="run"&&(n.pointerType==="touch"||!Li)){if(n.button===2){_c=!0;return}if(Fn)return;wi.setPointerCapture(n.pointerId),Fn={id:n.pointerId,x:n.clientX,y:n.clientY,delta:0,touch:n.pointerType==="touch"}}});document.addEventListener("mousedown",n=>{At!=="run"||!Li||n.target!==wi||(n.button===0&&(Os=!0,Kr=!0),n.button===2&&(_c=!0))});document.addEventListener("mousemove",n=>{Li&&Zg(n.movementX,n.movementY)});document.addEventListener("mouseup",n=>{n.button===0&&(Os=!1),n.button===2&&(_c=!1)});wi.addEventListener("pointermove",n=>{if(Li||(Fn==null?void 0:Fn.id)!==n.pointerId)return;let e=n.clientX-Fn.x,t=n.clientY-Fn.y;Fn.delta+=$r(e,t),Zg(e,t,Fn.touch),Fn.x=n.clientX,Fn.y=n.clientY});function t3(n){(Fn==null?void 0:Fn.id)===n.pointerId&&(n.type==="pointerup"&&Fn.delta<7&&!Li&&At==="run"&&(Kr=!0),Fn=null)}wi.addEventListener("pointerup",t3);wi.addEventListener("pointercancel",t3);function ph(n,e,t,i){let r=null;n.addEventListener("pointerdown",s=>{At==="run"&&r===null&&(s.preventDefault(),n.setPointerCapture(s.pointerId),r=s.pointerId,e(s))}),n.addEventListener("pointermove",s=>{r===s.pointerId&&t&&At==="run"&&t(s)});for(let s of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(s,o=>{r===o.pointerId&&(i(),r=null)})}function Ig(n){let e=tt.stick.getBoundingClientRect(),t=n.clientX-e.left-e.width/2,i=n.clientY-e.top-e.height/2,r=$r(t,i),s=e.width*.045,o=r<=s?1/0:Bi(r,r*e.width*.286/(r-s));qa=t/o,Ya=i/o,tt.knob.style.transform="translate("+qa*e.width*.29+"px,"+Ya*e.width*.29+"px)"}ph(tt.stick,Ig,Ig,()=>{qa=Ya=0,tt.knob.style.transform=""});ph(tt.fireBtn,()=>{Os=Kr=!0},null,()=>Os=!1);ph(tt.ascend,()=>{jr.add("Space"),vc=!0},null,()=>jr.delete("Space"));ph(tt.descend,()=>jr.add("KeyC"),null,()=>jr.delete("KeyC"));Te("flybtn").onclick=()=>uh(!Si,!0);wi.addEventListener("webglcontextlost",n=>{n.preventDefault(),Qr(),Te("alert").textContent="图形上下文中断，正在恢复…",Te("alert").hidden=!1});wi.addEventListener("webglcontextrestored",()=>{Te("alert").hidden=!0,Uo(),St.shadowMap.needsUpdate=!0,On=!0});function Uo(){let n=innerWidth,e=innerHeight,t=n/Bi(1,e);Mt&&Math.abs($e.aspect-t)>.32&&es(),$e.aspect=t,$e.updateProjectionMatrix(),dg(t),Tg=ji(devicePixelRatio,fn==="lite"?.86:1.65,Dg((fn==="high"?37e5:fn==="lite"?73e4:Mt?115e4:225e4)/(n*e)))*(fn==="auto"?Ds:1),St.setPixelRatio(Bi(.46,Tg)),St.setSize(n,e,!1),St.shadowMap.enabled=fn!=="lite",Do=!0,Aa(Ne,!0),On=!0,dc=hc=0}var n3=[];function qb(){uo.traverse(n=>{n.isInstancedMesh&&!n.parent.section&&n3.push(n)})}function i3(){let n=fn==="lite",e=n?185:Mt&&fn!=="high"?247:312;ht.fog.far=e+9,ht.fog.near=e*.315;for(let t of n3){let i=t.boundingSphere,r=ji(e,(t.userData.viewLimit||1/0)*(n?.61:Mt?.86:1))+i.radius;t.visible=i.center.distanceToSquared($e.position)<r*r}for(let t of zr){let i=t.box.distanceToPoint($e.position);if(t.rubble&&(t.rubble.visible=i<e),t.fall>=1||!(t.group.visible=i<e+6))continue;let r=i*(n?1.8:Mt?1.31:1),s=t.fall>=0||t.type==="bridge"?0:r>118?2:r>73?1:0;for(let o of t.meshes)o.count=o.counts[s]}}function r3(n){if(hh(n),e0(Zn),Xb(),we){x0(we,St,$e,Zn,Mt,fn==="lite",Do),Do=On=!1;return}i3(),Bm(),Hd(Zn,$e,fn==="lite",Mt),Ol(Zn,$e,St,Mt,fn==="lite",vn()),b0(Zn,$e,fn==="lite",vn()),Aa(Ne),St.clear(),St.render(ht,$e),!Ji&&Fi&&(St.clearDepth(),St.render(eh,Oa)),On=!1}function Yb(n){if(At==="run")for(let e=n;e>1e-6;e-=1/90)Wb(ji(e,1/90));else At==="home"&&(Zn+=n);r3(n)}function s3(n){if(ot!=null&&ot.cancelled||(requestAnimationFrame(s3),document.hidden||Lo()&&!On)||At==="home"&&!On&&n-Xa<48)return;let e=Bi(0,(n-Xa)/1e3);if(Xa=n,fn==="auto"&&At==="run"&&e<.55&&(dc+=e,hc++,dc>2.4&&hc>7)){let t=hc/dc;dc=hc=0,t<31&&Ds>.69?(Ds=Bi(.68,Ds-.115),Uo()):t>57&&Ds<.99&&(Ds=ji(1,Ds+.06),Uo())}Yb(Ni(e,.001,.105))}var Pg=()=>new Promise(n=>setTimeout(n,20)),ot=window.campusBoot;async function Zb(){if(!(ot!=null&&ot.cancelled)&&(ot==null||ot.step("准备校园场景",82),await Pg(),!(ot!=null&&ot.cancelled)&&(tm(ht),Gd(),Sc(1),St.autoClear=!1,Uo(),zg(Bg),Ki(Og,!0),E0(0),ot==null||ot.step("绘制第一帧",94),await Pg(),!(ot!=null&&ot.cancelled)))){if(r3(0),St.getContext().isContextLost())throw Error("WEBGL_CONTEXT_LOST");if(!(ot!=null&&ot.cancelled)){bc=!0,tt.load.hidden=!0,ot==null||ot.done();try{Q0()}catch(n){}setTimeout(()=>{e3(),setTimeout(Qg,380)},180),window.addEventListener("resize",Uo),Xa=performance.now(),requestAnimationFrame(s3)}}}ot==null||ot.step("读取场景贴图",74);gm.then(Zb).catch(n=>{ot?ot.fail("init"):tt.load.textContent="场景加载失败，请刷新重试。"});})();
/*JCF-END*/