(()=>{var qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hh=0,$c=1,zh=2;var tl=1,Wa=2,mi=3,Si=0,Xe=1,ge=2,Di=0,fs=1,yo=2,el=3,nl=4,Vh=5,Vi=100,Yh=101,Wh=102,Xh=103,Jh=104,Kh=200,qh=201,Zh=202,jh=203,_a=204,va=205,$h=206,tu=207,eu=208,nu=209,iu=210,su=211,ru=212,ou=213,au=214,Xa=0,Ja=1,Ka=2,Qi=3,qa=4,Za=5,ja=6,$a=7,tA=0,Au=1,cu=2,Ri=0,lu=1,hu=2,uu=3,eA=4,fu=5,du=6,pu=7;var il=300,_s=301,vs=302,nA=303,iA=304,Io=306,cn=1e3,zi=1001,ya=1002,Ye=1003,gu=1004;var bo=1005;var Le=1006,sA=1007;var _n=1008,sl=1008,kn=1009,rl=1010,ol=1011,Er=1012,rA=1013,Ei=1014,li=1015,En=1016,oA=1017,aA=1018,Br=1020,al=35902,Al=35899,cl=1021,ll=1022,hn=1023,ir=1026,xr=1027,Cr=1028,AA=1029,hl=1030,cA=1031;var lA=1033,So=33776,Qo=33777,To=33778,Do=33779,hA=35840,uA=35841,fA=35842,dA=35843,pA=36196,gA=37492,mA=37496,EA=37808,BA=37809,xA=37810,CA=37811,MA=37812,wA=37813,_A=37814,vA=37815,yA=37816,IA=37817,bA=37818,SA=37819,QA=37820,TA=37821,DA=36492,RA=36494,UA=36495,FA=36283,PA=36284,LA=36285,NA=36286;var Zr=2300,Ia=2301,Ma=2302,Oc=2400,Gc=2401,kc=2402;var mu=3200,Eu=3201;var OA=0,Bu=1,Ui="",ye="srgb",ds="srgb-linear",jr="linear",pe="srgb";var us=7680;var Hc=519,xu=512,Cu=513,Mu=514,ul=515,wu=516,_u=517,vu=518,yu=519,zc=35044,fl=35048;var dl="300 es",ai=2e3,$r=2001;var pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,Xr=Math.PI/180,ps=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function pl(n,t){return(n%t+t)%t}function gd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function md(n,t,e){return n!==t?(e-n)/(t-n):0}function Jr(n,t,e){return(1-e)*n+e*t}function Ed(n,t,e,i){return Jr(n,t,1-Math.exp(-e*i))}function Bd(n,t=1){return t-Math.abs(pl(n,t*2)-t)}function xd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Cd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Md(n,t){return n+Math.floor(Math.random()*(t-n+1))}function wd(n,t){return n+Math.random()*(t-n)}function _d(n){return n*(.5-Math.random())}function vd(n){n!==void 0&&(fh=n);let t=fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yd(n){return n*Xr}function Id(n){return n*ps}function bd(n){return(n&n-1)===0&&n!==0}function Sd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Td(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),A=r((t+i)/2),l=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*l,c*h,c*d,a*A);break;case"YZY":n.set(c*d,a*l,c*h,a*A);break;case"ZXZ":n.set(c*h,c*d,a*l,a*A);break;case"XZX":n.set(a*l,c*m,c*u,a*A);break;case"YXY":n.set(c*u,a*l,c*m,a*A);break;case"ZYZ":n.set(c*m,c*u,a*l,a*A);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ro={DEG2RAD:Xr,RAD2DEG:ps,generateUUID:ys,clamp:se,euclideanModulo:pl,mapLinear:gd,inverseLerp:md,lerp:Jr,damp:Ed,pingpong:Bd,smoothstep:xd,smootherstep:Cd,randInt:Md,randFloat:wd,randFloatSpread:_d,seededRandom:vd,degToRad:yd,radToDeg:Id,isPowerOfTwo:bd,ceilPowerOfTwo:Sd,floorPowerOfTwo:Qd,setQuaternionFromProperEuler:Td,normalize:gn,denormalize:tr},Rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],A=i[s+1],l=i[s+2],h=i[s+3],d=r[o+0],u=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=A,t[e+2]=l,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=g;return}if(h!==g||c!==d||A!==u||l!==m){let p=1-a,f=c*d+A*u+l*m+h*g,C=f>=0?1:-1,B=1-f*f;if(B>Number.EPSILON){let S=Math.sqrt(B),I=Math.atan2(S,f*C);p=Math.sin(p*I)/S,a=Math.sin(a*I)/S}let E=a*C;if(c=c*p+d*E,A=A*p+u*E,l=l*p+m*E,h=h*p+g*E,p===1-a){let S=1/Math.sqrt(c*c+A*A+l*l+h*h);c*=S,A*=S,l*=S,h*=S}}t[e]=c,t[e+1]=A,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],A=i[s+2],l=i[s+3],h=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+l*h+c*u-A*d,t[e+1]=c*m+l*d+A*h-a*u,t[e+2]=A*m+l*u+a*d-c*h,t[e+3]=l*m-a*h-c*d-A*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,A=a(i/2),l=a(s/2),h=a(r/2),d=c(i/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*l*h+A*u*m,this._y=A*u*h-d*l*m,this._z=A*l*m+d*u*h,this._w=A*l*h-d*u*m;break;case"YXZ":this._x=d*l*h+A*u*m,this._y=A*u*h-d*l*m,this._z=A*l*m-d*u*h,this._w=A*l*h+d*u*m;break;case"ZXY":this._x=d*l*h-A*u*m,this._y=A*u*h+d*l*m,this._z=A*l*m+d*u*h,this._w=A*l*h-d*u*m;break;case"ZYX":this._x=d*l*h-A*u*m,this._y=A*u*h+d*l*m,this._z=A*l*m-d*u*h,this._w=A*l*h+d*u*m;break;case"YZX":this._x=d*l*h+A*u*m,this._y=A*u*h+d*l*m,this._z=A*l*m-d*u*h,this._w=A*l*h-d*u*m;break;case"XZY":this._x=d*l*h-A*u*m,this._y=A*u*h-d*l*m,this._z=A*l*m+d*u*h,this._w=A*l*h+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],A=e[2],l=e[6],h=e[10],d=i+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-c)*u,this._y=(r-A)*u,this._z=(o-s)*u}else if(i>a&&i>h){let u=2*Math.sqrt(1+i-a-h);this._w=(l-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+A)/u}else if(a>h){let u=2*Math.sqrt(1+a-i-h);this._w=(r-A)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+l)/u}else{let u=2*Math.sqrt(1+h-i-a);this._w=(o-s)/u,this._x=(r+A)/u,this._y=(c+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,A=e._z,l=e._w;return this._x=i*l+o*a+s*A-r*c,this._y=s*l+o*c+r*a-i*A,this._z=r*l+o*A+i*c-s*a,this._w=o*l-i*a-s*c-r*A,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let A=Math.sqrt(c),l=Math.atan2(A,a),h=Math.sin((1-e)*l)/A,d=Math.sin(e*l)/A;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,A=2*(o*s-a*i),l=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*A+o*h-a*l,this.y=i+c*l+a*A-r*h,this.z=s+c*h+r*l-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new X,dh=new ln,ie=class n{constructor(t,e,i,s,r,o,a,c,A){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,A)}set(t,e,i,s,r,o,a,c,A){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],A=i[1],l=i[4],h=i[7],d=i[2],u=i[5],m=i[8],g=s[0],p=s[3],f=s[6],C=s[1],B=s[4],E=s[7],S=s[2],I=s[5],P=s[8];return r[0]=o*g+a*C+c*S,r[3]=o*p+a*B+c*I,r[6]=o*f+a*E+c*P,r[1]=A*g+l*C+h*S,r[4]=A*p+l*B+h*I,r[7]=A*f+l*E+h*P,r[2]=d*g+u*C+m*S,r[5]=d*p+u*B+m*I,r[8]=d*f+u*E+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8];return e*o*l-e*a*A-i*r*l+i*a*c+s*r*A-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],h=l*o-a*A,d=a*c-l*r,u=A*r-o*c,m=e*h+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=h*g,t[1]=(s*A-l*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(l*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(i*c-A*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),A=Math.sin(r);return this.set(i*c,i*A,-i*(c*o+A*a)+o+t,-s*A,s*c,-s*(-A*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(dc.makeScale(t,e)),this}rotate(t){return this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dc=new ie;function gl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Iu(){let n=sr("canvas");return n.style.display="block",n}var ph={};function rr(n){n in ph||(ph[n]=!0,console.warn(n))}function bu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let n={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ds]:{primaries:t,whitePoint:i,transfer:jr,toXYZ:gh,fromXYZ:mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:gh,fromXYZ:mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),n}var Ae=Dd();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gs===void 0&&(Gs=sr("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bi(e[i]/255)*255):e[i]=bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,Yi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ud=0,gc=new X,He=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,s=zi,r=Le,o=_n,a=hn,c=kn,A=n.DEFAULT_ANISOTROPY,l=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ys(),this.name="",this.source=new Yi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cn:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cn:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=il;He.DEFAULT_ANISOTROPY=1;var le=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,A=c[0],l=c[4],h=c[8],d=c[1],u=c[5],m=c[9],g=c[2],p=c[6],f=c[10];if(Math.abs(l-d)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(A+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(A+1)/2,E=(u+1)/2,S=(f+1)/2,I=(l+d)/4,P=(h+g)/4,O=(m+p)/4;return B>E&&B>S?B<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(B),s=I/i,r=P/i):E>S?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=I/s,r=O/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=P/r,s=O/r),this.set(i,s,r,e),this}let C=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(d-l)*(d-l));return Math.abs(C)<.001&&(C=1),this.x=(p-m)/C,this.y=(h-g)/C,this.z=(d-l)/C,this.w=Math.acos((A+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new He(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Sa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},to=class extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gs=class extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),$o.subVectors(this.max,Or),ks.subVectors(t.a,Or),Hs.subVectors(t.b,Or),zs.subVectors(t.c,Or),Pi.subVectors(Hs,ks),Li.subVectors(zs,Hs),As.subVectors(ks,zs);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-As.z,As.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,As.z,0,-As.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-As.y,As.x,0];return!mc(e,ks,Hs,zs,$o)||(e=[1,0,0,0,1,0,0,0,1],!mc(e,ks,Hs,zs,$o))?!1:(ta.crossVectors(Pi,Li),e=[ta.x,ta.y,ta.z],mc(e,ks,Hs,zs,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new X,new X,new X,new X,new X,new X,new X,new X],si=new X,jo=new qn,ks=new X,Hs=new X,zs=new X,Pi=new X,Li=new X,As=new X,Or=new X,$o=new X,ta=new X,cs=new X;function mc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),A=e.dot(cs),l=i.dot(cs);if(Math.max(-Math.max(c,A,l),Math.min(c,A,l))>a)return!1}return!0}var Fd=new qn,Gr=new X,Ec=new X,Un=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Ec)),this.expandByPoint(Gr.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_i=new X,Bc=new X,ea=new X,Ni=new X,xc=new X,na=new X,Cc=new X,ms=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bc.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Bc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=Ni.dot(this.direction),c=-Ni.dot(ea),A=Ni.lengthSq(),l=Math.abs(1-o*o),h,d,u,m;if(l>0)if(h=o*c-a,d=o*a-c,m=r*l,h>=0)if(d>=-m)if(d<=m){let g=1/l;h*=g,d*=g,u=h*(h+o*d+2*a)+d*(o*h+d+2*c)+A}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+A;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+A;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+A):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+A):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+A);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+A;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bc).addScaledVector(ea,d),u}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let i=_i.dot(this.direction),s=_i.dot(_i)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,A=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return A>=0?(i=(t.min.x-d.x)*A,s=(t.max.x-d.x)*A):(i=(t.max.x-d.x)*A,s=(t.min.x-d.x)*A),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,i,s,r){xc.subVectors(e,t),na.subVectors(i,t),Cc.crossVectors(xc,na);let o=this.direction.dot(Cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let c=a*this.direction.dot(na.crossVectors(Ni,na));if(c<0)return null;let A=a*this.direction.dot(xc.cross(Ni));if(A<0||c+A>o)return null;let l=-a*Ni.dot(Cc);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,c,A,l,h,d,u,m,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,A,l,h,d,u,m,g,p)}set(t,e,i,s,r,o,a,c,A,l,h,d,u,m,g,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=A,f[6]=l,f[10]=h,f[14]=d,f[3]=u,f[7]=m,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),A=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*l,u=o*h,m=a*l,g=a*h;e[0]=c*l,e[4]=-c*h,e[8]=A,e[1]=u+m*A,e[5]=d-g*A,e[9]=-a*c,e[2]=g-d*A,e[6]=m+u*A,e[10]=o*c}else if(t.order==="YXZ"){let d=c*l,u=c*h,m=A*l,g=A*h;e[0]=d+g*a,e[4]=m*a-u,e[8]=o*A,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=u*a-m,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*l,u=c*h,m=A*l,g=A*h;e[0]=d-g*a,e[4]=-o*h,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*l,e[9]=g-d*a,e[2]=-o*A,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*l,u=o*h,m=a*l,g=a*h;e[0]=c*l,e[4]=m*A-u,e[8]=d*A+g,e[1]=c*h,e[5]=g*A+d,e[9]=u*A-m,e[2]=-A,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*A,m=a*c,g=a*A;e[0]=c*l,e[4]=g-d*h,e[8]=m*h+u,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-A*l,e[6]=u*h+m,e[10]=d-g*h}else if(t.order==="XZY"){let d=o*c,u=o*A,m=a*c,g=a*A;e[0]=c*l,e[4]=-h,e[8]=A*l,e[1]=d*h+g,e[5]=o*l,e[9]=u*h-m,e[2]=m*h-u,e[6]=a*l,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Ld)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Oi.crossVectors(i,Dn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Oi.crossVectors(i,Dn)),Oi.normalize(),ia.crossVectors(Dn,Oi),s[0]=Oi.x,s[4]=ia.x,s[8]=Dn.x,s[1]=Oi.y,s[5]=ia.y,s[9]=Dn.y,s[2]=Oi.z,s[6]=ia.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],A=i[12],l=i[1],h=i[5],d=i[9],u=i[13],m=i[2],g=i[6],p=i[10],f=i[14],C=i[3],B=i[7],E=i[11],S=i[15],I=s[0],P=s[4],O=s[8],w=s[12],b=s[1],F=s[5],z=s[9],j=s[13],G=s[2],N=s[6],it=s[10],rt=s[14],q=s[3],mt=s[7],Mt=s[11],Z=s[15];return r[0]=o*I+a*b+c*G+A*q,r[4]=o*P+a*F+c*N+A*mt,r[8]=o*O+a*z+c*it+A*Mt,r[12]=o*w+a*j+c*rt+A*Z,r[1]=l*I+h*b+d*G+u*q,r[5]=l*P+h*F+d*N+u*mt,r[9]=l*O+h*z+d*it+u*Mt,r[13]=l*w+h*j+d*rt+u*Z,r[2]=m*I+g*b+p*G+f*q,r[6]=m*P+g*F+p*N+f*mt,r[10]=m*O+g*z+p*it+f*Mt,r[14]=m*w+g*j+p*rt+f*Z,r[3]=C*I+B*b+E*G+S*q,r[7]=C*P+B*F+E*N+S*mt,r[11]=C*O+B*z+E*it+S*Mt,r[15]=C*w+B*j+E*rt+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],A=t[13],l=t[2],h=t[6],d=t[10],u=t[14],m=t[3],g=t[7],p=t[11],f=t[15];return m*(+r*c*h-s*A*h-r*a*d+i*A*d+s*a*u-i*c*u)+g*(+e*c*u-e*A*d+r*o*d-s*o*u+s*A*l-r*c*l)+p*(+e*A*h-e*a*u-r*o*h+i*o*u+r*a*l-i*A*l)+f*(-s*a*l-e*c*h+e*a*d+s*o*h-i*o*d+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],h=t[9],d=t[10],u=t[11],m=t[12],g=t[13],p=t[14],f=t[15],C=h*p*A-g*d*A+g*c*u-a*p*u-h*c*f+a*d*f,B=m*d*A-l*p*A-m*c*u+o*p*u+l*c*f-o*d*f,E=l*g*A-m*h*A+m*a*u-o*g*u-l*a*f+o*h*f,S=m*h*c-l*g*c-m*a*d+o*g*d+l*a*p-o*h*p,I=e*C+i*B+s*E+r*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return t[0]=C*P,t[1]=(g*d*r-h*p*r-g*s*u+i*p*u+h*s*f-i*d*f)*P,t[2]=(a*p*r-g*c*r+g*s*A-i*p*A-a*s*f+i*c*f)*P,t[3]=(h*c*r-a*d*r-h*s*A+i*d*A+a*s*u-i*c*u)*P,t[4]=B*P,t[5]=(l*p*r-m*d*r+m*s*u-e*p*u-l*s*f+e*d*f)*P,t[6]=(m*c*r-o*p*r-m*s*A+e*p*A+o*s*f-e*c*f)*P,t[7]=(o*d*r-l*c*r+l*s*A-e*d*A-o*s*u+e*c*u)*P,t[8]=E*P,t[9]=(m*h*r-l*g*r-m*i*u+e*g*u+l*i*f-e*h*f)*P,t[10]=(o*g*r-m*a*r+m*i*A-e*g*A-o*i*f+e*a*f)*P,t[11]=(l*a*r-o*h*r-l*i*A+e*h*A+o*i*u-e*a*u)*P,t[12]=S*P,t[13]=(l*g*s-m*h*s+m*i*d-e*g*d-l*i*p+e*h*p)*P,t[14]=(m*a*s-o*g*s-m*i*c+e*g*c+o*i*p-e*a*p)*P,t[15]=(o*h*s-l*a*s+l*i*c-e*h*c-o*i*d+e*a*d)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,A=r*o,l=r*a;return this.set(A*o+i,A*a-s*c,A*c+s*a,0,A*a+s*c,l*a+i,l*c-s*o,0,A*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,A=r+r,l=o+o,h=a+a,d=r*A,u=r*l,m=r*h,g=o*l,p=o*h,f=a*h,C=c*A,B=c*l,E=c*h,S=i.x,I=i.y,P=i.z;return s[0]=(1-(g+f))*S,s[1]=(u+E)*S,s[2]=(m-B)*S,s[3]=0,s[4]=(u-E)*I,s[5]=(1-(d+f))*I,s[6]=(p+C)*I,s[7]=0,s[8]=(m+B)*P,s[9]=(p-C)*P,s[10]=(1-(d+g))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ri.copy(this);let A=1/r,l=1/o,h=1/a;return ri.elements[0]*=A,ri.elements[1]*=A,ri.elements[2]*=A,ri.elements[4]*=l,ri.elements[5]*=l,ri.elements[6]*=l,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,e.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ai,c=!1){let A=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===ai)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===$r)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=d,A[12]=0,A[1]=0,A[5]=h,A[9]=u,A[13]=0,A[2]=0,A[6]=0,A[10]=m,A[14]=g,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ai,c=!1){let A=this.elements,l=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===ai)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===$r)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=0,A[12]=d,A[1]=0,A[5]=h,A[9]=0,A[13]=u,A[2]=0,A[6]=0,A[10]=m,A[14]=g,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Vs=new X,ri=new re,Pd=new X(0,0,0),Ld=new X(1,1,1),Oi=new X,ia=new X,Dn=new X,Eh=new re,Bh=new ln,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],A=s[5],l=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,A),this._z=0);break;case"YXZ":this._x=Math.asin(-se(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,A)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,A),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,xh=new X,Ys=new ln,vi=new re,sa=new X,kr=new X,Od=new X,Gd=new ln,Ch=new X(1,0,0),Mh=new X(0,1,0),wh=new X(0,0,1),_h={type:"added"},kd={type:"removed"},Ws={type:"childadded",child:null},Mc={type:"childremoved",child:null},fe=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new Zn,i=new ln,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ie}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Mh,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Mh,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(kr,sa,this.up):vi.lookAt(sa,kr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(vi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let A=0,l=c.length;A<l;A++){let h=c[A];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,A=this.material.length;c<A;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),A=o(t.textures),l=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),A.length>0&&(i.textures=A),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let A in a){let l=a[A];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};fe.DEFAULT_UP=new X(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new X,yi=new X,wc=new X,Ii=new X,Xs=new X,Js=new X,vh=new X,_c=new X,vc=new X,yc=new X,Ic=new le,bc=new le,Sc=new le,Hi=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){oi.subVectors(s,e),yi.subVectors(i,e),wc.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(yi),c=oi.dot(wc),A=yi.dot(yi),l=yi.dot(wc),h=o*A-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(A*c-a*l)*d,m=(o*l-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ic.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Ic.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,i),Sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ic,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(t,e,i,s){return oi.subVectors(i,e),yi.subVectors(t,e),oi.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),oi.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,i),Js.subVectors(r,i),_c.subVectors(t,i);let c=Xs.dot(_c),A=Js.dot(_c);if(c<=0&&A<=0)return e.copy(i);vc.subVectors(t,s);let l=Xs.dot(vc),h=Js.dot(vc);if(l>=0&&h<=l)return e.copy(s);let d=c*h-l*A;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(i).addScaledVector(Xs,o);yc.subVectors(t,r);let u=Xs.dot(yc),m=Js.dot(yc);if(m>=0&&u<=m)return e.copy(r);let g=u*A-c*m;if(g<=0&&A>=0&&m<=0)return a=A/(A-m),e.copy(i).addScaledVector(Js,a);let p=l*m-u*h;if(p<=0&&h-l>=0&&u-m>=0)return vh.subVectors(r,s),a=(h-l)/(h-l+(u-m)),e.copy(s).addScaledVector(vh,a);let f=1/(p+g+d);return o=g*f,a=d*f,e.copy(i).addScaledVector(Xs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Qc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=pl(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Qc(o,r,t+1/3),this.g=Qc(o,r,t),this.b=Qc(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let i=Su[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return Ae.workingToColorSpace(an.copy(this),t),Math.round(se(an.r*255,0,255))*65536+Math.round(se(an.g*255,0,255))*256+Math.round(se(an.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(an.copy(this),e);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,A,l=(a+o)/2;if(a===o)c=0,A=0;else{let h=o-a;switch(A=l<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=A,t.l=l,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=ye){Ae.workingToColorSpace(an.copy(this),t);let e=an.r,i=an.g,s=an.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(ra);let i=Jr(Gi.h,ra.h,e),s=Jr(Gi.s,ra.s,e),r=Jr(Gi.l,ra.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Gt;Gt.NAMES=Su;var Hd=0,gi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=fs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=va,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_a&&(i.blendSrc=this.blendSrc),this.blendDst!==va&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=tA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new X,oa=new Rt,zd=0,oe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zc,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=tr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}};var no=class extends oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var io=class extends oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vd=0,Kn=new re,Tc=new fe,Ks=new X,Rn=new qn,Hr=new qn,Ze=new X,te=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gl(t)?io:no)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,i){return Kn.makeTranslation(t,e,i),this.applyMatrix4(Kn),this}scale(t,e,i){return Kn.makeScale(t,e,i),this.applyMatrix4(Kn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Rn.min,Hr.min),Rn.expandByPoint(Ze),Ze.addVectors(Rn.max,Hr.max),Rn.expandByPoint(Ze)):(Rn.expandByPoint(Hr.min),Rn.expandByPoint(Hr.max))}Rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let A=0,l=a.count;A<l;A++)Ze.fromBufferAttribute(a,A),c&&(Ks.fromBufferAttribute(t,A),Ze.add(Ks)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<i.count;O++)a[O]=new X,c[O]=new X;let A=new X,l=new X,h=new X,d=new Rt,u=new Rt,m=new Rt,g=new X,p=new X;function f(O,w,b){A.fromBufferAttribute(i,O),l.fromBufferAttribute(i,w),h.fromBufferAttribute(i,b),d.fromBufferAttribute(r,O),u.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),l.sub(A),h.sub(A),u.sub(d),m.sub(d);let F=1/(u.x*m.y-m.x*u.y);isFinite(F)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(h,-u.y).multiplyScalar(F),p.copy(h).multiplyScalar(u.x).addScaledVector(l,-m.x).multiplyScalar(F),a[O].add(g),a[w].add(g),a[b].add(g),c[O].add(p),c[w].add(p),c[b].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let O=0,w=C.length;O<w;++O){let b=C[O],F=b.start,z=b.count;for(let j=F,G=F+z;j<G;j+=3)f(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let B=new X,E=new X,S=new X,I=new X;function P(O){S.fromBufferAttribute(s,O),I.copy(S);let w=a[O];B.copy(w),B.sub(S.multiplyScalar(S.dot(w))).normalize(),E.crossVectors(I,w);let F=E.dot(c[O])<0?-1:1;o.setXYZW(O,B.x,B.y,B.z,F)}for(let O=0,w=C.length;O<w;++O){let b=C[O],F=b.start,z=b.count;for(let j=F,G=F+z;j<G;j+=3)P(t.getX(j+0)),P(t.getX(j+1)),P(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,A=new X,l=new X,h=new X;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),A.fromBufferAttribute(i,p),a.add(l),c.add(l),A.add(l),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,A.x,A.y,A.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),i.setXYZ(d+0,l.x,l.y,l.z),i.setXYZ(d+1,l.x,l.y,l.z),i.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let A=a.array,l=a.itemSize,h=a.normalized,d=new A.constructor(c.length*l),u=0,m=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*l;for(let f=0;f<l;f++)d[m++]=A[u++]}return new oe(d,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],A=t(c,i);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let c=[],A=r[a];for(let l=0,h=A.length;l<h;l++){let d=A[l],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let A in c)c[A]!==void 0&&(t[A]=c[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let A=i[c];t.data.attributes[c]=A.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let A=this.morphAttributes[c],l=[];for(let h=0,d=A.length;h<d;h++){let u=A[h];l.push(u.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let A in s){let l=s[A];this.setAttribute(A,l.clone(e))}let r=t.morphAttributes;for(let A in r){let l=[],h=r[A];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(e));this.morphAttributes[A]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,l=o.length;A<l;A++){let h=o[A];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new re,ls=new ms,aa=new Un,Ih=new X,Aa=new X,ca=new X,la=new X,Dc=new X,ha=new X,bh=new X,ua=new X,ee=class extends fe{constructor(t=new te,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let c=0,A=r.length;c<A;c++){let l=a[c],h=r[c];l!==0&&(Dc.fromBufferAttribute(h,t),o?ha.addScaledVector(Dc,l):ha.addScaledVector(Dc.sub(e),l))}e.add(ha)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(aa.containsPoint(ls.origin)===!1&&(ls.intersectSphere(aa,Ih)===null||ls.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(yh.copy(r).invert(),ls.copy(t.ray).applyMatrix4(yh),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,A=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let p=d[m],f=o[p.materialIndex],C=Math.max(p.start,u.start),B=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let E=C,S=B;E<S;E+=3){let I=a.getX(E),P=a.getX(E+1),O=a.getX(E+2);s=fa(this,f,t,i,A,l,h,I,P,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=m,f=g;p<f;p+=3){let C=a.getX(p),B=a.getX(p+1),E=a.getX(p+2);s=fa(this,o,t,i,A,l,h,C,B,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let p=d[m],f=o[p.materialIndex],C=Math.max(p.start,u.start),B=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let E=C,S=B;E<S;E+=3){let I=E,P=E+1,O=E+2;s=fa(this,f,t,i,A,l,h,I,P,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let p=m,f=g;p<f;p+=3){let C=p,B=p+1,E=p+2;s=fa(this,o,t,i,A,l,h,C,B,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Yd(n,t,e,i,s,r,o,a){let c;if(t.side===Xe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Si,a),c===null)return null;ua.copy(a),ua.applyMatrix4(n.matrixWorld);let A=e.ray.origin.distanceTo(ua);return A<e.near||A>e.far?null:{distance:A,point:ua.clone(),object:n}}function fa(n,t,e,i,s,r,o,a,c,A){n.getVertexPosition(a,Aa),n.getVertexPosition(c,ca),n.getVertexPosition(A,la);let l=Yd(n,t,e,i,Aa,ca,la,bh);if(l){let h=new X;Hi.getBarycoord(bh,Aa,ca,la,h),s&&(l.uv=Hi.getInterpolatedAttribute(s,a,c,A,h,new Rt)),r&&(l.uv1=Hi.getInterpolatedAttribute(r,a,c,A,h,new Rt)),o&&(l.normal=Hi.getInterpolatedAttribute(o,a,c,A,h,new X),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:A,normal:new X,materialIndex:0};Hi.getNormal(Aa,ca,la,d.normal),l.face=d,l.barycoord=h}return l}var ze=class n extends te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],A=[],l=[],h=[],d=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(A,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2));function m(g,p,f,C,B,E,S,I,P,O,w){let b=E/P,F=S/O,z=E/2,j=S/2,G=I/2,N=P+1,it=O+1,rt=0,q=0,mt=new X;for(let Mt=0;Mt<it;Mt++){let Z=Mt*F-j;for(let K=0;K<N;K++){let ot=K*b-z;mt[g]=ot*C,mt[p]=Z*B,mt[f]=G,A.push(mt.x,mt.y,mt.z),mt[g]=0,mt[p]=0,mt[f]=I>0?1:-1,l.push(mt.x,mt.y,mt.z),h.push(K/P),h.push(1-Mt/O),rt+=1}}for(let Mt=0;Mt<O;Mt++)for(let Z=0;Z<P;Z++){let K=d+Z+N*Mt,ot=d+Z+N*(Mt+1),vt=d+(Z+1)+N*(Mt+1),Bt=d+(Z+1)+N*Mt;c.push(K,ot,Bt),c.push(ot,vt,Bt),q+=6}a.addGroup(u,q,w),u+=q,d+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function Wd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ml(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var GA={clone:Is,merge:un},Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},so=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new X,Sh=new Rt,Qh=new Rt,_e=class extends so{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,Qh),e.subVectors(Qh,Sh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/A,s*=o.width/c,i*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Zs=1,or=class extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _e(qs,Zs,t,e);s.layers=this.layers,this.add(s);let r=new _e(qs,Zs,t,e);r.layers=this.layers,this.add(r);let o=new _e(qs,Zs,t,e);o.layers=this.layers,this.add(o);let a=new _e(qs,Zs,t,e);a.layers=this.layers,this.add(a);let c=new _e(qs,Zs,t,e);c.layers=this.layers,this.add(c);let A=new _e(qs,Zs,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let A of e)this.remove(A);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,A,l]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,A),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,l),t.setRenderTarget(h,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ro=class extends He{constructor(t=[],e=_s,i,s,r,o,a,c,A,l){super(t,e,i,s,r,o,a,c,A,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ar=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:Di});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===_n&&(e.minFilter=Le),new or(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},An=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),f=this._getHandJoint(A,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let l=A.joints["index-finger-tip"],h=A.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=.02,m=.005;A.inputState.pinching&&d>u+m?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&d<=u-m&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ti=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mn=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jn=class extends He{constructor(t=null,e=1,i=1,s,r,o,a,c,A=Ye,l=Ye,h,d){super(null,o,a,c,A,l,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends oe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new re,Th=new re,da=[],Dh=new qn,qd=new re,zr=new ee,Vr=new Un,We=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Dh.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Vr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(i),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Th.multiplyMatrices(i,js),zr.matrixWorld=Th,zr.raycast(t,da);for(let o=0,a=da.length;o<a;o++){let c=da[o];c.instanceId=r,c.object=this,e.push(c)}da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,Cr,li));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<i.length;A++)o+=i[A];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rc=new X,Zd=new X,jd=new ie,Cn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rc.subVectors(i,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jd.getNormalMatrix(t),s=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new Un,$d=new Rt(.5,.5),pa=new X,lr=class{constructor(t=new Cn,e=new Cn,i=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],A=r[3],l=r[4],h=r[5],d=r[6],u=r[7],m=r[8],g=r[9],p=r[10],f=r[11],C=r[12],B=r[13],E=r[14],S=r[15];if(s[0].setComponents(A-o,u-l,f-m,S-C).normalize(),s[1].setComponents(A+o,u+l,f+m,S+C).normalize(),s[2].setComponents(A+a,u+h,f+g,S+B).normalize(),s[3].setComponents(A-a,u-h,f-g,S-B).normalize(),i)s[4].setComponents(c,d,p,E).normalize(),s[5].setComponents(A-c,u-d,f-p,S-E).normalize();else if(s[4].setComponents(A-c,u-d,f-p,S-E).normalize(),e===ai)s[5].setComponents(A+c,u+d,f+p,S+E).normalize();else if(e===$r)s[5].setComponents(c,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=$d.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hr=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rh=new re,Vc=new ms,ga=new Un,ma=new X,oo=class extends fe{constructor(t=new te,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Rh.copy(s).invert(),Vc.copy(t.ray).applyMatrix4(Rh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,A=i.index,h=i.attributes.position;if(A!==null){let d=Math.max(0,o.start),u=Math.min(A.count,o.start+o.count);for(let m=d,g=u;m<g;m++){let p=A.getX(m);ma.fromBufferAttribute(h,p),Uh(ma,p,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let m=d,g=u;m<g;m++)ma.fromBufferAttribute(h,m),Uh(ma,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uh(n,t,e,i,s,r,o){let a=Vc.distanceSqToPoint(n);if(a<e){let c=new X;Vc.closestPointToPoint(n,c),c.applyMatrix4(i);let A=s.ray.origin.distanceTo(c);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ai=class extends He{constructor(t,e,i,s,r,o,a,c,A){super(t,e,i,s,r,o,a,c,A),this.isCanvasTexture=!0,this.needsUpdate=!0}},Es=class extends He{constructor(t,e,i=Ei,s,r,o,a=Ye,c=Ye,A,l=ir,h=1){if(l!==ir&&l!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,c,l,i,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ao=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ao=class n extends te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],A=new X,l=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=i+h/e*s;A.x=t*Math.cos(u),A.y=t*Math.sin(u),o.push(A.x,A.y,A.z),a.push(0,0,1),l.x=(o[d]/t+1)/2,l.y=(o[d+1]/t+1)/2,c.push(l.x,l.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fn=class n extends te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let A=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],d=[],u=[],m=0,g=[],p=i/2,f=0;C(),o===!1&&(t>0&&B(!0),e>0&&B(!1)),this.setIndex(l),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(u,2));function C(){let E=new X,S=new X,I=0,P=(e-t)/i;for(let O=0;O<=r;O++){let w=[],b=O/r,F=b*(e-t)+t;for(let z=0;z<=s;z++){let j=z/s,G=j*c+a,N=Math.sin(G),it=Math.cos(G);S.x=F*N,S.y=-b*i+p,S.z=F*it,h.push(S.x,S.y,S.z),E.set(N,P,it).normalize(),d.push(E.x,E.y,E.z),u.push(j,1-b),w.push(m++)}g.push(w)}for(let O=0;O<s;O++)for(let w=0;w<r;w++){let b=g[w][O],F=g[w+1][O],z=g[w+1][O+1],j=g[w][O+1];(t>0||w!==0)&&(l.push(b,F,j),I+=3),(e>0||w!==r-1)&&(l.push(F,z,j),I+=3)}A.addGroup(f,I,0),f+=I}function B(E){let S=m,I=new Rt,P=new X,O=0,w=E===!0?t:e,b=E===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,p*b,0),d.push(0,b,0),u.push(.5,.5),m++;let F=m;for(let z=0;z<=s;z++){let G=z/s*c+a,N=Math.cos(G),it=Math.sin(G);P.x=w*it,P.y=p*b,P.z=w*N,h.push(P.x,P.y,P.z),d.push(0,b,0),I.x=N*.5+.5,I.y=it*.5*b+.5,u.push(I.x,I.y),m++}for(let z=0;z<s;z++){let j=S+z,G=F+z;E===!0?l.push(G,G+1,j):l.push(G+1,G,j),O+=3}A.addGroup(f,O,E===!0?1:2),f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qa=class n extends te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),A(i),l(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let B=new X,E=new X,S=new X;for(let I=0;I<e.length;I+=3)u(e[I+0],B),u(e[I+1],E),u(e[I+2],S),c(B,E,S,C)}function c(C,B,E,S){let I=S+1,P=[];for(let O=0;O<=I;O++){P[O]=[];let w=C.clone().lerp(E,O/I),b=B.clone().lerp(E,O/I),F=I-O;for(let z=0;z<=F;z++)z===0&&O===I?P[O][z]=w:P[O][z]=w.clone().lerp(b,z/F)}for(let O=0;O<I;O++)for(let w=0;w<2*(I-O)-1;w++){let b=Math.floor(w/2);w%2===0?(d(P[O][b+1]),d(P[O+1][b]),d(P[O][b])):(d(P[O][b+1]),d(P[O+1][b+1]),d(P[O+1][b]))}}function A(C){let B=new X;for(let E=0;E<r.length;E+=3)B.x=r[E+0],B.y=r[E+1],B.z=r[E+2],B.normalize().multiplyScalar(C),r[E+0]=B.x,r[E+1]=B.y,r[E+2]=B.z}function l(){let C=new X;for(let B=0;B<r.length;B+=3){C.x=r[B+0],C.y=r[B+1],C.z=r[B+2];let E=p(C)/2/Math.PI+.5,S=f(C)/Math.PI+.5;o.push(E,1-S)}m(),h()}function h(){for(let C=0;C<o.length;C+=6){let B=o[C+0],E=o[C+2],S=o[C+4],I=Math.max(B,E,S),P=Math.min(B,E,S);I>.9&&P<.1&&(B<.2&&(o[C+0]+=1),E<.2&&(o[C+2]+=1),S<.2&&(o[C+4]+=1))}}function d(C){r.push(C.x,C.y,C.z)}function u(C,B){let E=C*3;B.x=t[E+0],B.y=t[E+1],B.z=t[E+2]}function m(){let C=new X,B=new X,E=new X,S=new X,I=new Rt,P=new Rt,O=new Rt;for(let w=0,b=0;w<r.length;w+=9,b+=6){C.set(r[w+0],r[w+1],r[w+2]),B.set(r[w+3],r[w+4],r[w+5]),E.set(r[w+6],r[w+7],r[w+8]),I.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),O.set(o[b+4],o[b+5]),S.copy(C).add(B).add(E).divideScalar(3);let F=p(S);g(I,b+0,C,F),g(P,b+2,B,F),g(O,b+4,E,F)}}function g(C,B,E,S){S<0&&C.x===1&&(o[B]=C.x-1),E.x===0&&E.z===0&&(o[B]=S/2/Math.PI+.5)}function p(C){return Math.atan2(C.z,-C.x)}function f(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},co=class n extends Qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,A;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),A=i[s]-o,A<0)a=s+1;else if(A>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let l=i[s],d=i[s+1]-l,u=(o-l)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],o=[],a=new X,c=new re;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new X)}r[0]=new X,o[0]=new X;let A=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=A&&(A=l,i.set(1,0,0)),h<=A&&(A=h,i.set(0,1,0)),d<=A&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends Pn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,u=A-this.aY;c=d*l-u*h+this.aX,A=d*h+u*l+this.aY}return i.set(c,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ta=class extends ur{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function El(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,A){s(o,a,A*(a-r),A*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,A,l,h){let d=(o-r)/A-(a-r)/(A+l)+(a-o)/l,u=(a-o)/l-(c-o)/(l+h)+(c-a)/h;d*=l,u*=l,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ea=new X,Uc=new El,Fc=new El,Pc=new El,Ln=class extends Pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let A,l;this.closed||a>0?A=s[(a-1)%r]:(Ea.subVectors(s[0],s[1]).add(s[0]),A=Ea);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Ea),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(A.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(l),u);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),Uc.initNonuniformCatmullRom(A.x,h.x,d.x,l.x,m,g,p),Fc.initNonuniformCatmullRom(A.y,h.y,d.y,l.y,m,g,p),Pc.initNonuniformCatmullRom(A.z,h.z,d.z,l.z,m,g,p)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(A.x,h.x,d.x,l.x,this.tension),Fc.initCatmullRom(A.y,h.y,d.y,l.y,this.tension),Pc.initCatmullRom(A.z,h.z,d.z,l.z,this.tension));return i.set(Uc.calc(c),Fc.calc(c),Pc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function tp(n,t){let e=1-n;return e*e*t}function ep(n,t){return 2*(1-n)*n*t}function np(n,t){return n*n*t}function Kr(n,t,e,i){return tp(n,t)+ep(n,e)+np(n,i)}function ip(n,t){let e=1-n;return e*e*e*t}function sp(n,t){let e=1-n;return 3*e*e*n*t}function rp(n,t){return 3*(1-n)*n*n*t}function op(n,t){return n*n*n*t}function qr(n,t,e,i,s){return ip(n,t)+sp(n,e)+rp(n,i)+op(n,s)}var lo=class extends Pn{constructor(t=new Rt,e=new Rt,i=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends Pn{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Pn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Pn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Pn{constructor(t=new Rt,e=new Rt,i=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Pn{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],A=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Fh(a,c.x,A.x,l.x,h.x),Fh(a,c.y,A.y,l.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},Yc=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Ln,CubicBezierCurve:lo,CubicBezierCurve3:Da,EllipseCurve:ur,LineCurve:ho,LineCurve3:Ra,QuadraticBezierCurve:uo,QuadraticBezierCurve3:fo,SplineCurve:po}),Ua=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),A=c===0?0:1-o/c;return a.getPointAt(A,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let A=0;A<c.length;A++){let l=c[A];i&&i.equals(l)||(e.push(l),i=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Yc[s.type]().fromJSON(s))}return this}},go=class extends Ua{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ho(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new uo(this.currentPoint.clone(),new Rt(t,e),new Rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new lo(this.currentPoint.clone(),new Rt(t,e),new Rt(i,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new po(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let A=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+A,e+l,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let A=new ur(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=A.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(A);let l=A.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fr=class extends go{constructor(t){super(t),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function ap(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Qu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,A;if(i&&(r=up(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let l=-1/0,h=-1/0;for(let d=e;d<s;d+=e){let u=n[d],m=n[d+1];u<a&&(a=u),m<c&&(c=m),u>l&&(l=u),m>h&&(h=m)}A=Math.max(l-a,h-c),A=A!==0?32767/A:0}return mo(r,o,e,a,c,A,0),o}function Qu(n,t,e,i,s){let r;if(s===wp(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Ph(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Ph(o/i|0,n[o],n[o+1],r);return r&&dr(r,r.next)&&(Bo(r),r=r.next),r}function Bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(dr(e,e.next)||Se(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&mp(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,A=n.next;if(r?cp(n,i,s,r):Ap(n)){t.push(c.i,n.i,A.i),Bo(n),n=A.next,a=A.next;continue}if(n=A,n===a){o?o===1?(n=lp(Bs(n),t),mo(n,t,e,i,s,r,2)):o===2&&hp(n,t,e,i,s,r):mo(Bs(n),t,e,i,s,r,1);break}}}function Ap(n){let t=n.prev,e=n,i=n.next;if(Se(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,A=i.y,l=Math.min(s,r,o),h=Math.min(a,c,A),d=Math.max(s,r,o),u=Math.max(a,c,A),m=i.next;for(;m!==t;){if(m.x>=l&&m.x<=d&&m.y>=h&&m.y<=u&&Wr(s,a,r,c,o,A,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cp(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Se(s,r,o)>=0)return!1;let a=s.x,c=r.x,A=o.x,l=s.y,h=r.y,d=o.y,u=Math.min(a,c,A),m=Math.min(l,h,d),g=Math.max(a,c,A),p=Math.max(l,h,d),f=Wc(u,m,t,e,i),C=Wc(g,p,t,e,i),B=n.prevZ,E=n.nextZ;for(;B&&B.z>=f&&E&&E.z<=C;){if(B.x>=u&&B.x<=g&&B.y>=m&&B.y<=p&&B!==s&&B!==o&&Wr(a,l,c,h,A,d,B.x,B.y)&&Se(B.prev,B,B.next)>=0||(B=B.prevZ,E.x>=u&&E.x<=g&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&Wr(a,l,c,h,A,d,E.x,E.y)&&Se(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;B&&B.z>=f;){if(B.x>=u&&B.x<=g&&B.y>=m&&B.y<=p&&B!==s&&B!==o&&Wr(a,l,c,h,A,d,B.x,B.y)&&Se(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;E&&E.z<=C;){if(E.x>=u&&E.x<=g&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&Wr(a,l,c,h,A,d,E.x,E.y)&&Se(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function lp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!dr(i,s)&&Du(i,e,e.next,s)&&Eo(i,s)&&Eo(s,i)&&(t.push(i.i,e.i,s.i),Bo(e),Bo(e.next),e=n=s),e=e.next}while(e!==n);return Bs(e)}function hp(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xp(o,a)){let c=Ru(o,a);o=Bs(o,o.next),c=Bs(c,c.next),mo(o,t,e,i,s,r,0),mo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function up(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,A=Qu(n,a,c,i,!1);A===A.next&&(A.steiner=!0),s.push(Bp(A))}s.sort(fp);for(let r=0;r<s.length;r++)e=dp(s[r],e);return e}function fp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function dp(n,t){let e=pp(n,t);if(!e)return t;let i=Ru(e,n);return Bs(i,i.next),Bs(e,e.next)}function pp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(dr(n,e))return e;do{if(dr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,A=o.y,l=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Tu(s<A?i:r,s,c,A,s<A?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Eo(e,n)&&(h<l||h===l&&(e.x>o.x||e.x===o.x&&gp(o,e)))&&(o=e,l=h)}e=e.next}while(e!==a);return o}function gp(n,t){return Se(n.prev,n,t.prev)<0&&Se(t.next,n,n.next)<0}function mp(n,t,e,i){let s=n;do s.z===0&&(s.z=Wc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ep(s)}function Ep(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let A=0;A<e&&(a++,o=o.nextZ,!!o);A++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Wc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Bp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Tu(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Wr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Tu(n,t,e,i,s,r,o,a)}function xp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Cp(n,t)&&(Eo(n,t)&&Eo(t,n)&&Mp(n,t)&&(Se(n.prev,n,t.prev)||Se(n,t.prev,t))||dr(n,t)&&Se(n.prev,n,n.next)>0&&Se(t.prev,t,t.next)>0)}function Se(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function dr(n,t){return n.x===t.x&&n.y===t.y}function Du(n,t,e,i){let s=xa(Se(n,t,e)),r=xa(Se(n,t,i)),o=xa(Se(e,i,n)),a=xa(Se(e,i,t));return!!(s!==r&&o!==a||s===0&&Ba(n,e,t)||r===0&&Ba(n,i,t)||o===0&&Ba(e,n,i)||a===0&&Ba(e,t,i))}function Ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xa(n){return n>0?1:n<0?-1:0}function Cp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Du(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Eo(n,t){return Se(n.prev,n,n.next)<0?Se(n,t,n.next)>=0&&Se(n,n.prev,t)>=0:Se(n,t,n.prev)<0||Se(n,n.next,t)<0}function Mp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ru(n,t){let e=Xc(n.i,n.x,n.y),i=Xc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ph(n,t,e,i){let s=Xc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Bo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Jc=class{static triangulate(t,e,i=2){return ap(t,e,i)}},nr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Lh(t),Nh(i,t);let o=t.length;e.forEach(Lh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Nh(i,e[c]);let a=Jc.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Lh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Wi=class n extends te{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],A=[],l=1/e,h=new X,d=new Rt,u=new X,m=new X,g=new X,p=0,f=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:p=t[C+1].x-t[C].x,f=t[C+1].y-t[C].y,u.x=f*1,u.y=-p,u.z=f*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:p=t[C+1].x-t[C].x,f=t[C+1].y-t[C].y,u.x=f*1,u.y=-p,u.z=f*0,m.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(m)}for(let C=0;C<=e;C++){let B=i+C*l*s,E=Math.sin(B),S=Math.cos(B);for(let I=0;I<=t.length-1;I++){h.x=t[I].x*E,h.y=t[I].y,h.z=t[I].x*S,o.push(h.x,h.y,h.z),d.x=C/e,d.y=I/(t.length-1),a.push(d.x,d.y);let P=c[3*I+0]*E,O=c[3*I+1],w=c[3*I+0]*S;A.push(P,O,w)}}for(let C=0;C<e;C++)for(let B=0;B<t.length-1;B++){let E=B+C*t.length,S=E,I=E+t.length,P=E+t.length+1,O=E+1;r.push(S,I,O),r.push(P,O,I)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ne=class n extends te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),A=a+1,l=c+1,h=t/a,d=e/c,u=[],m=[],g=[],p=[];for(let f=0;f<l;f++){let C=f*d-o;for(let B=0;B<A;B++){let E=B*h-r;m.push(E,-C,0),g.push(0,0,1),p.push(B/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let C=0;C<a;C++){let B=C+A*f,E=C+A*(f+1),S=C+1+A*(f+1),I=C+1+A*f;u.push(B,E,I),u.push(E,S,I)}this.setIndex(u),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var xo=class n extends te{constructor(t=new fr([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)A(t);else for(let l=0;l<t.length;l++)A(t[l]),this.addGroup(a,c,l),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function A(l){let h=s.length/3,d=l.extractPoints(e),u=d.shape,m=d.holes;nr.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,f=m.length;p<f;p++){let C=m[p];nr.isClockWise(C)===!0&&(m[p]=C.reverse())}let g=nr.triangulateShape(u,m);for(let p=0,f=m.length;p<f;p++){let C=m[p];u=u.concat(C)}for(let p=0,f=u.length;p<f;p++){let C=u[p];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let p=0,f=g.length;p<f;p++){let C=g[p],B=C[0]+h,E=C[1]+h,S=C[2]+h;i.push(B,E,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _p(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function _p(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Qe=class n extends te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),A=0,l=[],h=new X,d=new X,u=[],m=[],g=[],p=[];for(let f=0;f<=i;f++){let C=[],B=f/i,E=0;f===0&&o===0?E=.5/e:f===i&&c===Math.PI&&(E=-.5/e);for(let S=0;S<=e;S++){let I=S/e;h.x=-t*Math.cos(s+I*r)*Math.sin(o+B*a),h.y=t*Math.cos(o+B*a),h.z=t*Math.sin(s+I*r)*Math.sin(o+B*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),p.push(I+E,1-B),C.push(A++)}l.push(C)}for(let f=0;f<i;f++)for(let C=0;C<e;C++){let B=l[f][C+1],E=l[f][C],S=l[f+1][C],I=l[f+1][C+1];(f!==0||o>0)&&u.push(B,E,I),(f!==i-1||c<Math.PI)&&u.push(E,S,I)}this.setIndex(u),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class n extends te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],A=[],l=new X,h=new X,d=new X;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){let g=m/s*r,p=u/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(g),h.y=(t+e*Math.cos(p))*Math.sin(g),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),l.x=t*Math.cos(g),l.y=t*Math.sin(g),d.subVectors(h,l).normalize(),c.push(d.x,d.y,d.z),A.push(m/s),A.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){let g=(s+1)*u+m-1,p=(s+1)*(u-1)+m-1,f=(s+1)*(u-1)+m,C=(s+1)*u+m;o.push(g,p,C),o.push(p,f,C)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var xs=class n extends te{constructor(t=new fo(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,c=new X,A=new Rt,l=new X,h=[],d=[],u=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(u,2));function g(){for(let B=0;B<e;B++)p(B);p(r===!1?e:0),C(),f()}function p(B){l=t.getPointAt(B/e,l);let E=o.normals[B],S=o.binormals[B];for(let I=0;I<=s;I++){let P=I/s*Math.PI*2,O=Math.sin(P),w=-Math.cos(P);c.x=w*E.x+O*S.x,c.y=w*E.y+O*S.y,c.z=w*E.z+O*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=l.x+i*c.x,a.y=l.y+i*c.y,a.z=l.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let B=1;B<=e;B++)for(let E=1;E<=s;E++){let S=(s+1)*(B-1)+(E-1),I=(s+1)*B+(E-1),P=(s+1)*B+E,O=(s+1)*(B-1)+E;m.push(S,I,O),m.push(I,P,O)}}function C(){for(let B=0;B<=e;B++)for(let E=0;E<=s;E++)A.x=B/e,A.y=E/s,u.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Yc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var wn=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=OA,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ci=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=OA,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=tA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fa=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function vp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},La=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,a=2*e-i;break;case kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gc:o=t,c=2*i-e;break;case kc:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let A=(i-e)*.5,l=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(c-i),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),g=m*m,p=g*m,f=-d*p+2*d*g-d*m,C=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*m+1,B=(-1-u)*p+(1.5+u)*g+.5*m,E=u*p-u*g;for(let S=0;S!==a;++S)r[S]=f*o[l+S]+C*o[A+S]+B*o[c+S]+E*o[h+S];return r}},Na=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=(i-e)/(s-e),h=1-l;for(let d=0;d!==a;++d)r[d]=o[A+d]*h+o[c+d]*l;return r}},Oa=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&vp(s))for(let a=0,c=s.length;a!==c;++a){let A=s[a];if(isNaN(A)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,A=t[a],l=t[a+1];if(A!==l&&(a!==1||A!==t[0]))if(s)c=!0;else{let h=a*i,d=h-i,u=h+i;for(let m=0;m!==i;++m){let g=e[h+m];if(g!==e[d+m]||g!==e[u+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,A=0;A!==i;++A)e[c+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ia;var Xi=class extends On{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Zr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};Ga.prototype.ValueTypeName="color";var ka=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};ka.prototype.ValueTypeName="number";var Ha=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),A=t*a;for(let l=A+a;A!==l;A+=4)ln.slerpFlat(r,0,o,A-a,o,A,c);return r}},Co=class extends On{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends On{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Zr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};za.prototype.ValueTypeName="vector";var wa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Va=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return A.push(l,h),this},this.removeHandler=function(l){let h=A.indexOf(l);return h!==-1&&A.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=A.length;h<d;h+=2){let u=A[h],m=A[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uu=new Va,pr=class{constructor(t){this.manager=t!==void 0?t:Uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=new WeakMap,gr=class extends pr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=$s.get(o);h===void 0&&(h=[],$s.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=sr("img");function c(){l(),e&&e(this);let h=$s.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}$s.delete(this),r.manager.itemEnd(t)}function A(h){l(),s&&s(h),wa.remove(`image:${t}`);let d=$s.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(h)}$s.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Mo=class extends pr{constructor(t){super(t)}load(t,e,i,s){let r=new He,o=new gr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Ms=class extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Gn=class extends Ms{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lc=new re,Oh=new X,Gh=new X,wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kc=class extends wo{constructor(){super(new _e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ps*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},_o=class extends Ms{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},kh=new re,Yr=new X,Nc=new X,qc=class extends wo{constructor(){super(new _e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Yr),Nc.copy(i.position),Nc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Nc),i.updateMatrixWorld(),s.makeTranslation(-Yr.x,-Yr.y,-Yr.z),kh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,i.coordinateSystem,i.reversedDepth)}},Ki=class extends Ms{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ws=class extends so{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends wo{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mn=class extends Ms{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ya=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bl="\\[\\]\\.:\\/",yp=new RegExp("["+Bl+"]","g"),xl="[^"+Bl+"]",Ip="[^"+Bl.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",xl),Sp=/(WCOD+)?/.source.replace("WCOD",Ip),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xl),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xl),Dp=new RegExp("^"+bp+Sp+Qp+Tp+"$"),Rp=["material","materials","bones","map"],jc=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yp,"")}static parseTrackName(t){let e=Dp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let A=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===A){A=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(A!==void 0){if(t[A]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=jc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dB=new Float32Array(1);var mr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vo=class extends pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Cl(n,t,e,i){let s=Up(i);switch(e){case cl:return n*t;case Cr:return n*t/s.components*s.byteLength;case AA:return n*t/s.components*s.byteLength;case hl:return n*t*2/s.components*s.byteLength;case cA:return n*t*2/s.components*s.byteLength;case ll:return n*t*3/s.components*s.byteLength;case hn:return n*t*4/s.components*s.byteLength;case lA:return n*t*4/s.components*s.byteLength;case So:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case To:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uA:case dA:return Math.max(n,16)*Math.max(t,8)/4;case hA:case fA:return Math.max(n,8)*Math.max(t,8)/2;case pA:case gA:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mA:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case EA:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case BA:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xA:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case CA:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case MA:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wA:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _A:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vA:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yA:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case IA:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bA:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case SA:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case QA:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case TA:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case DA:case RA:case UA:return Math.ceil(n/4)*Math.ceil(t/4)*16;case FA:case PA:return Math.ceil(n/4)*Math.ceil(t/4)*8;case LA:case NA:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(n){switch(n){case kn:case rl:return{byteLength:1,components:1};case Er:case ol:case En:return{byteLength:2,components:1};case oA:case aA:return{byteLength:2,components:4};case Ei:case rA:case li:return{byteLength:4,components:1};case al:case Al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function kp(n){let t=new WeakMap;function e(a,c){let A=a.array,l=a.usage,h=A.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,A,l),a.onUploadCallback();let u;if(A instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)u=n.HALF_FLOAT;else if(A instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(A instanceof Int16Array)u=n.SHORT;else if(A instanceof Uint32Array)u=n.UNSIGNED_INT;else if(A instanceof Int32Array)u=n.INT;else if(A instanceof Int8Array)u=n.BYTE;else if(A instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:d,type:u,bytesPerElement:A.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,A){let l=c.array,h=c.updateRanges;if(n.bindBuffer(A,a),h.length===0)n.bufferSubData(A,0,l);else{h.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<h.length;u++){let m=h[d],g=h[u];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,h[d]=g)}h.length=d+1;for(let u=0,m=h.length;u<m;u++){let g=h[u];n.bufferSubData(A,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let A=t.get(a);if(A===void 0)t.set(a,e(a,c));else if(A.version<a.version){if(A.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,a,c),A.version=a.version}}return{get:s,remove:r,update:o}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,G0=`struct PhysicalMaterial {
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
}`,k0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,am=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,dm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Hp,alphahash_pars_fragment:zp,alphamap_fragment:Vp,alphamap_pars_fragment:Yp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:Jp,aomap_pars_fragment:Kp,batching_pars_vertex:qp,batching_vertex:Zp,begin_vertex:jp,beginnormal_vertex:$p,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:A0,color_pars_vertex:c0,color_vertex:l0,common:h0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:f0,displacementmap_pars_vertex:d0,displacementmap_vertex:p0,emissivemap_fragment:g0,emissivemap_pars_fragment:m0,colorspace_fragment:E0,colorspace_pars_fragment:B0,envmap_fragment:x0,envmap_common_pars_fragment:C0,envmap_pars_fragment:M0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:U0,envmap_vertex:_0,fog_vertex:v0,fog_pars_vertex:y0,fog_fragment:I0,fog_pars_fragment:b0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:Q0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:D0,lights_pars_begin:R0,lights_toon_fragment:F0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:N0,lights_physical_fragment:O0,lights_physical_pars_fragment:G0,lights_fragment_begin:k0,lights_fragment_maps:H0,lights_fragment_end:z0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:Y0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:J0,map_pars_fragment:K0,map_particle_fragment:q0,map_particle_pars_fragment:Z0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:$0,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:Ag,normal_vertex:cg,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:gg,premultiplied_alpha_fragment:mg,project_vertex:Eg,dithering_fragment:Bg,dithering_pars_fragment:xg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:_g,shadowmap_vertex:vg,shadowmask_pars_fragment:yg,skinbase_vertex:Ig,skinning_pars_vertex:bg,skinning_vertex:Sg,skinnormal_vertex:Qg,specularmap_fragment:Tg,specularmap_pars_fragment:Dg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Ug,transmission_fragment:Fg,transmission_pars_fragment:Pg,uv_pars_fragment:Lg,uv_pars_vertex:Ng,uv_vertex:Og,worldpos_vertex:Gg,background_vert:kg,background_frag:Hg,backgroundCube_vert:zg,backgroundCube_frag:Vg,cube_vert:Yg,cube_frag:Wg,depth_vert:Xg,depth_frag:Jg,distanceRGBA_vert:Kg,distanceRGBA_frag:qg,equirect_vert:Zg,equirect_frag:jg,linedashed_vert:$g,linedashed_frag:tm,meshbasic_vert:em,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:om,meshnormal_vert:am,meshnormal_frag:Am,meshphong_vert:cm,meshphong_frag:lm,meshphysical_vert:hm,meshphysical_frag:um,meshtoon_vert:fm,meshtoon_frag:dm,points_vert:pm,points_frag:gm,shadow_vert:mm,shadow_frag:Em,sprite_vert:Bm,sprite_frag:xm},Nt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Bi={basic:{uniforms:un([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:un([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:un([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:un([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:un([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:un([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:un([Nt.points,Nt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:un([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:un([Nt.common,Nt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:un([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:un([Nt.sprite,Nt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:un([Nt.common,Nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:un([Nt.lights,Nt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Bi.physical={uniforms:un([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var kA={r:0,b:0,g:0},bs=new Zn,Cm=new re;function Mm(n,t,e,i,s,r,o){let a=new Gt(0),c=r===!0?0:1,A,l,h=null,d=0,u=null;function m(B){let E=B.isScene===!0?B.background:null;return E&&E.isTexture&&(E=(B.backgroundBlurriness>0?e:t).get(E)),E}function g(B){let E=!1,S=m(B);S===null?f(a,c):S&&S.isColor&&(f(S,1),E=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(B,E){let S=m(E);S&&(S.isCubeTexture||S.mapping===Io)?(l===void 0&&(l=new ee(new ze(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Is(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,P,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),bs.copy(E.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),l.material.uniforms.envMap.value=S,l.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(bs)),l.material.toneMapped=Ae.getTransfer(S.colorSpace)!==pe,(h!==S||d!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=n.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(A===void 0&&(A=new ee(new Ne(2,2),new ve({name:"BackgroundMaterial",uniforms:Is(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(A)),A.material.uniforms.t2D.value=S,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.toneMapped=Ae.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),A.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==n.toneMapping)&&(A.material.needsUpdate=!0,h=S,d=S.version,u=n.toneMapping),A.layers.enableAll(),B.unshift(A,A.geometry,A.material,0,0,null))}function f(B,E){B.getRGB(kA,ml(n)),i.buffers.color.setClear(kA.r,kA.g,kA.b,E,o)}function C(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return a},setClearColor:function(B,E=1){a.set(B),c=E,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(B){c=B,f(a,c)},render:g,addToRenderList:p,dispose:C}}function wm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,F,z,j,G){let N=!1,it=h(j,z,F);r!==it&&(r=it,A(r.object)),N=u(b,j,z,G),N&&m(b,j,z,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,E(b,F,z,j),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function A(b){return n.bindVertexArray(b)}function l(b){return n.deleteVertexArray(b)}function h(b,F,z){let j=z.wireframe===!0,G=i[b.id];G===void 0&&(G={},i[b.id]=G);let N=G[F.id];N===void 0&&(N={},G[F.id]=N);let it=N[j];return it===void 0&&(it=d(c()),N[j]=it),it}function d(b){let F=[],z=[],j=[];for(let G=0;G<e;G++)F[G]=0,z[G]=0,j[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:j,object:b,attributes:{},index:null}}function u(b,F,z,j){let G=r.attributes,N=F.attributes,it=0,rt=z.getAttributes();for(let q in rt)if(rt[q].location>=0){let Mt=G[q],Z=N[q];if(Z===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Mt===void 0||Mt.attribute!==Z||Z&&Mt.data!==Z.data)return!0;it++}return r.attributesNum!==it||r.index!==j}function m(b,F,z,j){let G={},N=F.attributes,it=0,rt=z.getAttributes();for(let q in rt)if(rt[q].location>=0){let Mt=N[q];Mt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor));let Z={};Z.attribute=Mt,Mt&&Mt.data&&(Z.data=Mt.data),G[q]=Z,it++}r.attributes=G,r.attributesNum=it,r.index=j}function g(){let b=r.newAttributes;for(let F=0,z=b.length;F<z;F++)b[F]=0}function p(b){f(b,0)}function f(b,F){let z=r.newAttributes,j=r.enabledAttributes,G=r.attributeDivisors;z[b]=1,j[b]===0&&(n.enableVertexAttribArray(b),j[b]=1),G[b]!==F&&(n.vertexAttribDivisor(b,F),G[b]=F)}function C(){let b=r.newAttributes,F=r.enabledAttributes;for(let z=0,j=F.length;z<j;z++)F[z]!==b[z]&&(n.disableVertexAttribArray(z),F[z]=0)}function B(b,F,z,j,G,N,it){it===!0?n.vertexAttribIPointer(b,F,z,G,N):n.vertexAttribPointer(b,F,z,j,G,N)}function E(b,F,z,j){g();let G=j.attributes,N=z.getAttributes(),it=F.defaultAttributeValues;for(let rt in N){let q=N[rt];if(q.location>=0){let mt=G[rt];if(mt===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor)),mt!==void 0){let Mt=mt.normalized,Z=mt.itemSize,K=t.get(mt);if(K===void 0)continue;let ot=K.buffer,vt=K.type,Bt=K.bytesPerElement,k=vt===n.INT||vt===n.UNSIGNED_INT||mt.gpuType===rA;if(mt.isInterleavedBufferAttribute){let U=mt.data,Y=U.stride,at=mt.offset;if(U.isInstancedInterleavedBuffer){for(let At=0;At<q.locationSize;At++)f(q.location+At,U.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let At=0;At<q.locationSize;At++)p(q.location+At);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let At=0;At<q.locationSize;At++)B(q.location+At,Z/q.locationSize,vt,Mt,Y*Bt,(at+Z/q.locationSize*At)*Bt,k)}else{if(mt.isInstancedBufferAttribute){for(let U=0;U<q.locationSize;U++)f(q.location+U,mt.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let U=0;U<q.locationSize;U++)p(q.location+U);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let U=0;U<q.locationSize;U++)B(q.location+U,Z/q.locationSize,vt,Mt,Z*Bt,Z/q.locationSize*U*Bt,k)}}else if(it!==void 0){let Mt=it[rt];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(q.location,Mt);break;case 3:n.vertexAttrib3fv(q.location,Mt);break;case 4:n.vertexAttrib4fv(q.location,Mt);break;default:n.vertexAttrib1fv(q.location,Mt)}}}}C()}function S(){O();for(let b in i){let F=i[b];for(let z in F){let j=F[z];for(let G in j)l(j[G].object),delete j[G];delete F[z]}delete i[b]}}function I(b){if(i[b.id]===void 0)return;let F=i[b.id];for(let z in F){let j=F[z];for(let G in j)l(j[G].object),delete j[G];delete F[z]}delete i[b.id]}function P(b){for(let F in i){let z=i[F];if(z[b.id]===void 0)continue;let j=z[b.id];for(let G in j)l(j[G].object),delete j[G];delete z[b.id]}}function O(){w(),o=!0,r!==s&&(r=s,A(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:p,disableUnusedAttributes:C}}function _m(n,t,e){let i;function s(A){i=A}function r(A,l){n.drawArrays(i,A,l),e.update(l,i,1)}function o(A,l,h){h!==0&&(n.drawArraysInstanced(i,A,l,h),e.update(l,i,h))}function a(A,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,A,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,i,1)}function c(A,l,h,d){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<A.length;m++)o(A[m],l[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(i,A,0,l,0,d,0,h);let m=0;for(let g=0;g<h;g++)m+=l[g]*d[g];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==hn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let O=P===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==kn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==li&&!O)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",l=c(A);l!==A&&(console.warn("THREE.WebGLRenderer:",A,"not supported, using",l,"instead."),A=l);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),B=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:C,maxVaryings:B,maxFragmentUniforms:E,vertexTextures:S,maxSamples:I}}function ym(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Cn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||s;return s=d,i=h.length,u},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=l(h,d,0)},this.setState=function(h,d,u){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||m===null||m.length===0||r&&!p)r?l(null):A();else{let C=r?0:i,B=C*4,E=f.clippingState||null;c.value=E,E=l(m,d,B,u);for(let S=0;S!==B;++S)E[S]=e[S];f.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=C}};function A(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(h,d,u,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,m!==!0||p===null){let f=u+g*4,C=d.matrixWorldInverse;a.getNormalMatrix(C),(p===null||p.length<f)&&(p=new Float32Array(f));for(let B=0,E=u;B!==g;++B,E+=4)o.copy(h[B]).applyMatrix4(C,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Im(n){let t=new WeakMap;function e(o,a){return a===nA?o.mapping=_s:a===iA&&(o.mapping=vs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===nA||a===iA)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let A=new ar(c.height);return A.fromEquirectangularTexture(n,o),t.set(o,A),o.addEventListener("dispose",s),e(A.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var wr=4,Fu=[.125,.215,.35,.446,.526,.582],Ts=20,Ml=new ws,Pu=new Gt,wl=null,_l=0,vl=0,yl=!1,Qs=(1+Math.sqrt(5))/2,Mr=1/Qs,Lu=[new X(-Qs,Mr,0),new X(Qs,Mr,0),new X(-Mr,0,Qs),new X(Mr,0,Qs),new X(0,Qs,-Mr),new X(0,Qs,Mr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],bm=new X,VA=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=bm}=r;wl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,_l,vl),this._renderer.xr.enabled=yl,t.scissorTest=!1,HA(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:En,format:hn,colorSpace:ds,depthBuffer:!1},s=Nu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(r)),this._blurMaterial=Qm(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,i,s,r){let c=new _e(90,1,e,i),A=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Pu),h.toneMapping=Ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new nn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),p=new ee(new ze,g),f=!1,C=t.background;C?C.isColor&&(g.color.copy(C),t.background=null,f=!0):(g.color.copy(Pu),f=!0);for(let B=0;B<6;B++){let E=B%3;E===0?(c.up.set(0,A[B],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[B],r.y,r.z)):E===1?(c.up.set(0,0,A[B]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[B],r.z)):(c.up.set(0,A[B],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[B]));let S=this._cubeSize;HA(s,E*S,B>2?S:0,S,S),h.setRenderTarget(s),f&&h.render(p,c),h.render(t,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=C}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===_s||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;HA(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(s-r-1)%Lu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,A=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new ee(this._lodPlanes[s],A),d=A.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ts-1),g=r/m,p=isFinite(r)?1+Math.floor(l*g):Ts;p>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ts}`);let f=[],C=0;for(let P=0;P<Ts;++P){let O=P/g,w=Math.exp(-O*O/2);f.push(w),P===0?C+=w:P<p&&(C+=2*w)}for(let P=0;P<f.length;P++)f[P]=f[P]/C;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:B}=this;d.dTheta.value=m,d.mipInt.value=B-i;let E=this._sizeLods[s],S=3*E*(s>B-wr?s-B+wr:0),I=4*(this._cubeSize-E);HA(e,S,I,3*E,2*E),c.setRenderTarget(e),c.render(h,Ml)}};function Sm(n){let t=[],e=[],i=[],s=n,r=n-wr+1+Fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-wr?c=Fu[o-n+wr-1]:o===0&&(c=0),i.push(c);let A=1/(a-2),l=-A,h=1+A,d=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,m=6,g=3,p=2,f=1,C=new Float32Array(g*m*u),B=new Float32Array(p*m*u),E=new Float32Array(f*m*u);for(let I=0;I<u;I++){let P=I%3*2/3-1,O=I>2?0:-1,w=[P,O,0,P+2/3,O,0,P+2/3,O+1,0,P,O,0,P+2/3,O+1,0,P,O+1,0];C.set(w,g*m*I),B.set(d,p*m*I);let b=[I,I,I,I,I,I];E.set(b,f*m*I)}let S=new te;S.setAttribute("position",new oe(C,g)),S.setAttribute("uv",new oe(B,p)),S.setAttribute("faceIndex",new oe(E,f)),t.push(S),s>wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nu(n,t,e){let i=new je(n,t,e);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function HA(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qm(n,t,e){let i=new Float32Array(Ts),s=new X(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Ou(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Gu(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Pl(){return`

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
	`}function Tm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,A=c===nA||c===iA,l=c===_s||c===vs;if(A||l){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new VA(n)),h=A?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let u=a.image;return A&&u&&u.height>0||l&&u&&s(u)?(e===null&&(e=new VA(n)),h=A?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,A=6;for(let l=0;l<A;l++)a[l]!==void 0&&c++;return c===A}function r(a){let c=a.target;c.removeEventListener("dispose",r);let A=t.get(c);A!==void 0&&(t.delete(c),A.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rm(n,t,e,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){let d=h.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function A(h){let d=[],u=h.index,m=h.attributes.position,g=0;if(u!==null){let C=u.array;g=u.version;for(let B=0,E=C.length;B<E;B+=3){let S=C[B+0],I=C[B+1],P=C[B+2];d.push(S,I,I,P,P,S)}}else if(m!==void 0){let C=m.array;g=m.version;for(let B=0,E=C.length/3-1;B<E;B+=3){let S=B+0,I=B+1,P=B+2;d.push(S,I,I,P,P,S)}}else return;let p=new(gl(d)?io:no)(d,1);p.version=g;let f=r.get(h);f&&t.remove(f),r.set(h,p)}function l(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&A(h)}else A(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:l}}function Um(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function A(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*o,m),e.update(u,i,m))}function l(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let p=0;for(let f=0;f<m;f++)p+=u[f];e.update(p,i,1)}function h(d,u,m,g){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)A(d[f]/o,u[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,g,0,m);let f=0;for(let C=0;C<m;C++)f+=u[C]*g[C];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=A,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function Fm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pm(n,t,e){let i=new WeakMap,s=new le;function r(o,a,c){let A=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,d=i.get(a);if(d===void 0||d.count!==h){let w=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],B=0;u===!0&&(B=1),m===!0&&(B=2),g===!0&&(B=3);let E=a.attributes.position.count*B,S=1;E>t.maxTextureSize&&(S=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let I=new Float32Array(E*S*4*h),P=new to(I,E,S,h);P.type=li,P.needsUpdate=!0;let O=B*4;for(let b=0;b<h;b++){let F=p[b],z=f[b],j=C[b],G=E*S*4*b;for(let N=0;N<F.count;N++){let it=N*O;u===!0&&(s.fromBufferAttribute(F,N),I[G+it+0]=s.x,I[G+it+1]=s.y,I[G+it+2]=s.z,I[G+it+3]=0),m===!0&&(s.fromBufferAttribute(z,N),I[G+it+4]=s.x,I[G+it+5]=s.y,I[G+it+6]=s.z,I[G+it+7]=0),g===!0&&(s.fromBufferAttribute(j,N),I[G+it+8]=s.x,I[G+it+9]=s.y,I[G+it+10]=s.z,I[G+it+11]=j.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new Rt(E,S)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<A.length;g++)u+=A[g];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",A)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Lm(n,t,e,i){let s=new WeakMap;function r(c){let A=i.render.frame,l=c.geometry,h=t.get(c,l);if(s.get(h)!==A&&(t.update(h),s.set(h,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==A&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,A))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==A&&(d.update(),s.set(d,A))}return h}function o(){s=new WeakMap}function a(c){let A=c.target;A.removeEventListener("dispose",a),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:r,dispose:o}}var of=new He,ku=new Es(1,1),af=new to,Af=new gs,cf=new ro,Hu=[],zu=[],Vu=new Float32Array(16),Yu=new Float32Array(9),Wu=new Float32Array(4);function vr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function WA(n,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Nm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Om(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function Gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function km(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function Hm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;Wu.set(i),n.uniformMatrix2fv(this.addr,!1,Wu),Ke(e,i)}}function zm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;Yu.set(i),n.uniformMatrix3fv(this.addr,!1,Yu),Ke(e,i)}}function Vm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;Vu.set(i),n.uniformMatrix4fv(this.addr,!1,Vu),Ke(e,i)}}function Ym(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function Xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function Jm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function Km(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function qm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function Zm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function jm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function $m(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ku.compareFunction=ul,r=ku):r=of,e.setTexture2D(t||r,s)}function t1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Af,s)}function e1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cf,s)}function n1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||af,s)}function i1(n){switch(n){case 5126:return Nm;case 35664:return Om;case 35665:return Gm;case 35666:return km;case 35674:return Hm;case 35675:return zm;case 35676:return Vm;case 5124:case 35670:return Ym;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return Jm;case 5125:return Km;case 36294:return qm;case 36295:return Zm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}function s1(n,t){n.uniform1fv(this.addr,t)}function r1(n,t){let e=vr(t,this.size,2);n.uniform2fv(this.addr,e)}function o1(n,t){let e=vr(t,this.size,3);n.uniform3fv(this.addr,e)}function a1(n,t){let e=vr(t,this.size,4);n.uniform4fv(this.addr,e)}function A1(n,t){let e=vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function c1(n,t){let e=vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function l1(n,t){let e=vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h1(n,t){n.uniform1iv(this.addr,t)}function u1(n,t){n.uniform2iv(this.addr,t)}function f1(n,t){n.uniform3iv(this.addr,t)}function d1(n,t){n.uniform4iv(this.addr,t)}function p1(n,t){n.uniform1uiv(this.addr,t)}function g1(n,t){n.uniform2uiv(this.addr,t)}function m1(n,t){n.uniform3uiv(this.addr,t)}function E1(n,t){n.uniform4uiv(this.addr,t)}function B1(n,t,e){let i=this.cache,s=t.length,r=WA(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||of,r[o])}function x1(n,t,e){let i=this.cache,s=t.length,r=WA(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Af,r[o])}function C1(n,t,e){let i=this.cache,s=t.length,r=WA(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cf,r[o])}function M1(n,t,e){let i=this.cache,s=t.length,r=WA(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||af,r[o])}function w1(n){switch(n){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return A1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return g1;case 36295:return m1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return M1}}var bl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}},Sl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}},Ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Xu(n,t){n.seq.push(t),n.map[t.id]=t}function _1(n,t,e){let i=n.name,s=i.length;for(Il.lastIndex=0;;){let r=Il.exec(i),o=Il.lastIndex,a=r[1],c=r[2]==="]",A=r[3];if(c&&(a=a|0),A===void 0||A==="["&&o+2===s){Xu(e,A===void 0?new bl(a,n,t):new Sl(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Ql(a),Xu(e,h)),e=h}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var v1=37297,y1=0;function I1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ku=new ie;function b1(n){Ae._getMatrix(Ku,Ae.workingColorSpace,n);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case jr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+I1(n.getShaderSource(t),a)}else return r}function S1(n,t){let e=b1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q1(n,t){let e;switch(t){case lu:e="Linear";break;case hu:e="Reinhard";break;case uu:e="Cineon";break;case eA:e="ACESFilmic";break;case du:e="AgX";break;case pu:e="Neutral";break;case fu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zA=new X;function T1(){Ae.getLuminanceCoefficients(zA);let n=zA.x.toFixed(4),t=zA.y.toFixed(4),e=zA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function R1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function U1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Uo(n){return n!==""}function Zu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ju(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(n){return n.replace(F1,L1)}var P1=new Map;function L1(n,t){let e=ne[t];if(e===void 0){let i=P1.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tl(e)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(n){return n.replace(N1,O1)}function O1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function G1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wa?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function k1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case vs:t="ENVMAP_TYPE_CUBE";break;case Io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function z1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tA:t="ENVMAP_BLENDING_MULTIPLY";break;case Au:t="ENVMAP_BLENDING_MIX";break;case cu:t="ENVMAP_BLENDING_ADD";break}return t}function V1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Y1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=G1(e),A=k1(e),l=H1(e),h=z1(e),d=V1(e),u=D1(e),m=R1(r),g=s.createProgram(),p,f,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Uo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Uo).join(`
`),f.length>0&&(f+=`
`)):(p=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),f=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,S1("linearToOutputTexel",e.outputColorSpace),T1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Tl(o),o=Zu(o,e),o=ju(o,e),a=Tl(a),a=Zu(a,e),a=ju(a,e),o=$u(o),a=$u(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let B=C+p+o,E=C+f+a,S=Ju(s,s.VERTEX_SHADER,B),I=Ju(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,I),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(F){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",j=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(I)||"",N=z.trim(),it=j.trim(),rt=G.trim(),q=!0,mt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,I);else{let Mt=qu(s,S,"vertex"),Z=qu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+N+`
`+Mt+`
`+Z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(it===""||rt==="")&&(mt=!1);mt&&(F.diagnostics={runnable:q,programLog:N,vertexShader:{log:it,prefix:p},fragmentShader:{log:rt,prefix:f}})}s.deleteShader(S),s.deleteShader(I),O=new _r(s,g),w=U1(s,g)}let O;this.getUniforms=function(){return O===void 0&&P(this),O};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,v1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=I,this}var W1=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Rl(t),e.set(t,i)),i}},Rl=class{constructor(t){this.id=W1++,this.code=t,this.usedTimes=0}};function X1(n,t,e,i,s,r,o){let a=new eo,c=new Dl,A=new Set,l=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return A.add(w),w===0?"uv":`uv${w}`}function p(w,b,F,z,j){let G=z.fog,N=j.geometry,it=w.isMeshStandardMaterial?z.environment:null,rt=(w.isMeshStandardMaterial?e:t).get(w.envMap||it),q=rt&&rt.mapping===Io?rt.image.height:null,mt=m[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let Mt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=Mt!==void 0?Mt.length:0,K=0;N.morphAttributes.position!==void 0&&(K=1),N.morphAttributes.normal!==void 0&&(K=2),N.morphAttributes.color!==void 0&&(K=3);let ot,vt,Bt,k;if(mt){let Kt=Bi[mt];ot=Kt.vertexShader,vt=Kt.fragmentShader}else ot=w.vertexShader,vt=w.fragmentShader,c.update(w),Bt=c.getVertexShaderID(w),k=c.getFragmentShaderID(w);let U=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),at=j.isInstancedMesh===!0,At=j.isBatchedMesh===!0,ft=!!w.map,$=!!w.matcap,T=!!rt,_t=!!w.aoMap,wt=!!w.lightMap,tt=!!w.bumpMap,lt=!!w.normalMap,Tt=!!w.displacementMap,Qt=!!w.emissiveMap,Dt=!!w.metalnessMap,Lt=!!w.roughnessMap,Pt=w.anisotropy>0,H=w.clearcoat>0,M=w.dispersion>0,R=w.iridescence>0,W=w.sheen>0,ht=w.transmission>0,_=Pt&&!!w.anisotropyMap,st=H&&!!w.clearcoatMap,ut=H&&!!w.clearcoatNormalMap,ct=H&&!!w.clearcoatRoughnessMap,et=R&&!!w.iridescenceMap,gt=R&&!!w.iridescenceThicknessMap,yt=W&&!!w.sheenColorMap,dt=W&&!!w.sheenRoughnessMap,v=!!w.specularMap,D=!!w.specularColorMap,J=!!w.specularIntensityMap,Q=ht&&!!w.transmissionMap,V=ht&&!!w.thicknessMap,nt=!!w.gradientMap,pt=!!w.alphaMap,It=w.alphaTest>0,Ct=!!w.alphaHash,Ut=!!w.extensions,zt=Ri;w.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(zt=n.toneMapping);let Jt={shaderID:mt,shaderType:w.type,shaderName:w.name,vertexShader:ot,fragmentShader:vt,defines:w.defines,customVertexShaderID:Bt,customFragmentShaderID:k,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:At,batchingColor:At&&j._colorsTexture!==null,instancing:at,instancingColor:at&&j.instanceColor!==null,instancingMorph:at&&j.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:U===null?n.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ds,alphaToCoverage:!!w.alphaToCoverage,map:ft,matcap:$,envMap:T,envMapMode:T&&rt.mapping,envMapCubeUVHeight:q,aoMap:_t,lightMap:wt,bumpMap:tt,normalMap:lt,displacementMap:d&&Tt,emissiveMap:Qt,normalMapObjectSpace:lt&&w.normalMapType===Bu,normalMapTangentSpace:lt&&w.normalMapType===OA,metalnessMap:Dt,roughnessMap:Lt,anisotropy:Pt,anisotropyMap:_,clearcoat:H,clearcoatMap:st,clearcoatNormalMap:ut,clearcoatRoughnessMap:ct,dispersion:M,iridescence:R,iridescenceMap:et,iridescenceThicknessMap:gt,sheen:W,sheenColorMap:yt,sheenRoughnessMap:dt,specularMap:v,specularColorMap:D,specularIntensityMap:J,transmission:ht,transmissionMap:Q,thicknessMap:V,gradientMap:nt,opaque:w.transparent===!1&&w.blending===fs&&w.alphaToCoverage===!1,alphaMap:pt,alphaTest:It,alphaHash:Ct,combine:w.combine,mapUv:ft&&g(w.map.channel),aoMapUv:_t&&g(w.aoMap.channel),lightMapUv:wt&&g(w.lightMap.channel),bumpMapUv:tt&&g(w.bumpMap.channel),normalMapUv:lt&&g(w.normalMap.channel),displacementMapUv:Tt&&g(w.displacementMap.channel),emissiveMapUv:Qt&&g(w.emissiveMap.channel),metalnessMapUv:Dt&&g(w.metalnessMap.channel),roughnessMapUv:Lt&&g(w.roughnessMap.channel),anisotropyMapUv:_&&g(w.anisotropyMap.channel),clearcoatMapUv:st&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:dt&&g(w.sheenRoughnessMap.channel),specularMapUv:v&&g(w.specularMap.channel),specularColorMapUv:D&&g(w.specularColorMap.channel),specularIntensityMapUv:J&&g(w.specularIntensityMap.channel),transmissionMapUv:Q&&g(w.transmissionMap.channel),thicknessMapUv:V&&g(w.thicknessMap.channel),alphaMapUv:pt&&g(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(lt||Pt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!N.attributes.uv&&(ft||pt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:j.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:ft&&w.map.isVideoTexture===!0&&Ae.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:Qt&&w.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ge,flipSided:w.side===Xe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Jt.vertexUv1s=A.has(1),Jt.vertexUv2s=A.has(2),Jt.vertexUv3s=A.has(3),A.clear(),Jt}function f(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(C(b,w),B(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function C(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function B(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function E(w){let b=m[w.type],F;if(b){let z=Bi[b];F=GA.clone(z.uniforms)}else F=w.uniforms;return F}function S(w,b){let F;for(let z=0,j=l.length;z<j;z++){let G=l[z];if(G.cacheKey===b){F=G,++F.usedTimes;break}}return F===void 0&&(F=new Y1(n,b,w,r),l.push(F)),F}function I(w){if(--w.usedTimes===0){let b=l.indexOf(w);l[b]=l[l.length-1],l.pop(),w.destroy()}}function P(w){c.remove(w)}function O(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:E,acquireProgram:S,releaseProgram:I,releaseShaderCache:P,programs:l,dispose:O}}function J1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function K1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ef(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,u,m,g,p){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:u,groupOrder:m,renderOrder:h.renderOrder,z:g,group:p},n[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=u,f.groupOrder=m,f.renderOrder=h.renderOrder,f.z=g,f.group=p),t++,f}function a(h,d,u,m,g,p){let f=o(h,d,u,m,g,p);u.transmission>0?i.push(f):u.transparent===!0?s.push(f):e.push(f)}function c(h,d,u,m,g,p){let f=o(h,d,u,m,g,p);u.transmission>0?i.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function A(h,d){e.length>1&&e.sort(h||K1),i.length>1&&i.sort(d||ef),s.length>1&&s.sort(d||ef)}function l(){for(let h=t,d=n.length;h<d;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:l,sort:A}}function q1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new nf,n.set(i,[o])):s>=r.length?(o=new nf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Z1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Gt};break;case"SpotLight":e={position:new X,direction:new X,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function j1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $1=0;function tE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function eE(n){let t=new Z1,e=j1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let A=0;A<9;A++)i.probe.push(new X);let s=new X,r=new re,o=new re;function a(A){let l=0,h=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,m=0,g=0,p=0,f=0,C=0,B=0,E=0,S=0,I=0,P=0;A.sort(tE);for(let w=0,b=A.length;w<b;w++){let F=A[w],z=F.color,j=F.intensity,G=F.distance,N=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)l+=z.r*j,h+=z.g*j,d+=z.b*j;else if(F.isLightProbe){for(let it=0;it<9;it++)i.probe[it].addScaledVector(F.sh.coefficients[it],j);P++}else if(F.isDirectionalLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let rt=F.shadow,q=e.get(F);q.shadowIntensity=rt.intensity,q.shadowBias=rt.bias,q.shadowNormalBias=rt.normalBias,q.shadowRadius=rt.radius,q.shadowMapSize=rt.mapSize,i.directionalShadow[u]=q,i.directionalShadowMap[u]=N,i.directionalShadowMatrix[u]=F.shadow.matrix,C++}i.directional[u]=it,u++}else if(F.isSpotLight){let it=t.get(F);it.position.setFromMatrixPosition(F.matrixWorld),it.color.copy(z).multiplyScalar(j),it.distance=G,it.coneCos=Math.cos(F.angle),it.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),it.decay=F.decay,i.spot[g]=it;let rt=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,rt.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[g]=rt.matrix,F.castShadow){let q=e.get(F);q.shadowIntensity=rt.intensity,q.shadowBias=rt.bias,q.shadowNormalBias=rt.normalBias,q.shadowRadius=rt.radius,q.shadowMapSize=rt.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=N,E++}g++}else if(F.isRectAreaLight){let it=t.get(F);it.color.copy(z).multiplyScalar(j),it.halfWidth.set(F.width*.5,0,0),it.halfHeight.set(0,F.height*.5,0),i.rectArea[p]=it,p++}else if(F.isPointLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),it.distance=F.distance,it.decay=F.decay,F.castShadow){let rt=F.shadow,q=e.get(F);q.shadowIntensity=rt.intensity,q.shadowBias=rt.bias,q.shadowNormalBias=rt.normalBias,q.shadowRadius=rt.radius,q.shadowMapSize=rt.mapSize,q.shadowCameraNear=rt.camera.near,q.shadowCameraFar=rt.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=F.shadow.matrix,B++}i.point[m]=it,m++}else if(F.isHemisphereLight){let it=t.get(F);it.skyColor.copy(F.color).multiplyScalar(j),it.groundColor.copy(F.groundColor).multiplyScalar(j),i.hemi[f]=it,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=d;let O=i.hash;(O.directionalLength!==u||O.pointLength!==m||O.spotLength!==g||O.rectAreaLength!==p||O.hemiLength!==f||O.numDirectionalShadows!==C||O.numPointShadows!==B||O.numSpotShadows!==E||O.numSpotMaps!==S||O.numLightProbes!==P)&&(i.directional.length=u,i.spot.length=g,i.rectArea.length=p,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=B,i.pointShadowMap.length=B,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=B,i.spotLightMatrix.length=E+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=P,O.directionalLength=u,O.pointLength=m,O.spotLength=g,O.rectAreaLength=p,O.hemiLength=f,O.numDirectionalShadows=C,O.numPointShadows=B,O.numSpotShadows=E,O.numSpotMaps=S,O.numLightProbes=P,i.version=$1++)}function c(A,l){let h=0,d=0,u=0,m=0,g=0,p=l.matrixWorldInverse;for(let f=0,C=A.length;f<C;f++){let B=A[f];if(B.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(B.isSpotLight){let E=i.spot[u];E.position.setFromMatrixPosition(B.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(B.isRectAreaLight){let E=i.rectArea[m];E.position.setFromMatrixPosition(B.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(B.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(B.width*.5,0,0),E.halfHeight.set(0,B.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(B.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(B.matrixWorld),E.position.applyMatrix4(p),d++}else if(B.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(B.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function sf(n){let t=new eE(n),e=[],i=[];function s(l){A.camera=l,e.length=0,i.length=0}function r(l){e.push(l)}function o(l){i.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let A={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:A,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function nE(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sf(n),t.set(s,[a])):r>=o.length?(a=new sf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var iE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sE=`uniform sampler2D shadow_pass;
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
}`;function rE(n,t,e){let i=new lr,s=new Rt,r=new Rt,o=new le,a=new Fa({depthPacking:Eu}),c=new Pa,A={},l=e.maxTextureSize,h={[Si]:Xe,[Xe]:Si,[ge]:ge},d=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:iE,fragmentShader:sE}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new te;m.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ee(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let f=this.type;this.render=function(I,P,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Di),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let j=f!==mi&&this.type===mi,G=f===mi&&this.type!==mi;for(let N=0,it=I.length;N<it;N++){let rt=I[N],q=rt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let mt=q.getFrameExtents();if(s.multiply(mt),r.copy(q.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/mt.x),s.x=r.x*mt.x,q.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/mt.y),s.y=r.y*mt.y,q.mapSize.y=r.y)),q.map===null||j===!0||G===!0){let Z=this.type!==mi?{minFilter:Ye,magFilter:Ye}:{};q.map!==null&&q.map.dispose(),q.map=new je(s.x,s.y,Z),q.map.texture.name=rt.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let Mt=q.getViewportCount();for(let Z=0;Z<Mt;Z++){let K=q.getViewport(Z);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),z.viewport(o),q.updateMatrices(rt,Z),i=q.getFrustum(),E(P,O,q.camera,rt,this.type)}q.isPointLightShadow!==!0&&this.type===mi&&C(q,O),q.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(w,b,F)};function C(I,P){let O=t.update(g);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new je(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(P,null,O,d,g,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(P,null,O,u,g,null)}function B(I,P,O,w){let b=null,F=O.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)b=F;else if(b=O.isPointLight===!0?c:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let z=b.uuid,j=P.uuid,G=A[z];G===void 0&&(G={},A[z]=G);let N=G[j];N===void 0&&(N=b.clone(),G[j]=N,P.addEventListener("dispose",S)),b=N}if(b.visible=P.visible,b.wireframe=P.wireframe,w===mi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:h[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let z=n.properties.get(b);z.light=O}return b}function E(I,P,O,w,b){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===mi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,I.matrixWorld);let j=t.update(I),G=I.material;if(Array.isArray(G)){let N=j.groups;for(let it=0,rt=N.length;it<rt;it++){let q=N[it],mt=G[q.materialIndex];if(mt&&mt.visible){let Mt=B(I,mt,w,b);I.onBeforeShadow(n,I,P,O,j,Mt,q),n.renderBufferDirect(O,null,j,Mt,I,q),I.onAfterShadow(n,I,P,O,j,Mt,q)}}}else if(G.visible){let N=B(I,G,w,b);I.onBeforeShadow(n,I,P,O,j,N,null),n.renderBufferDirect(O,null,j,N,I,null),I.onAfterShadow(n,I,P,O,j,N,null)}}let z=I.children;for(let j=0,G=z.length;j<G;j++)E(z[j],P,O,w,b)}function S(I){I.target.removeEventListener("dispose",S);for(let O in A){let w=A[O],b=I.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var oE={[Xa]:Ja,[Ka]:ja,[qa]:$a,[Qi]:Za,[Ja]:Xa,[ja]:Ka,[$a]:qa,[Za]:Qi};function aE(n,t){function e(){let Q=!1,V=new le,nt=null,pt=new le(0,0,0,0);return{setMask:function(It){nt!==It&&!Q&&(n.colorMask(It,It,It,It),nt=It)},setLocked:function(It){Q=It},setClear:function(It,Ct,Ut,zt,Jt){Jt===!0&&(It*=zt,Ct*=zt,Ut*=zt),V.set(It,Ct,Ut,zt),pt.equals(V)===!1&&(n.clearColor(It,Ct,Ut,zt),pt.copy(V))},reset:function(){Q=!1,nt=null,pt.set(-1,0,0,0)}}}function i(){let Q=!1,V=!1,nt=null,pt=null,It=null;return{setReversed:function(Ct){if(V!==Ct){let Ut=t.get("EXT_clip_control");Ct?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),V=Ct;let zt=It;It=null,this.setClear(zt)}},getReversed:function(){return V},setTest:function(Ct){Ct?U(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(Ct){nt!==Ct&&!Q&&(n.depthMask(Ct),nt=Ct)},setFunc:function(Ct){if(V&&(Ct=oE[Ct]),pt!==Ct){switch(Ct){case Xa:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case Ka:n.depthFunc(n.LESS);break;case Qi:n.depthFunc(n.LEQUAL);break;case qa:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case ja:n.depthFunc(n.GREATER);break;case $a:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=Ct}},setLocked:function(Ct){Q=Ct},setClear:function(Ct){It!==Ct&&(V&&(Ct=1-Ct),n.clearDepth(Ct),It=Ct)},reset:function(){Q=!1,nt=null,pt=null,It=null,V=!1}}}function s(){let Q=!1,V=null,nt=null,pt=null,It=null,Ct=null,Ut=null,zt=null,Jt=null;return{setTest:function(Kt){Q||(Kt?U(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(Kt){V!==Kt&&!Q&&(n.stencilMask(Kt),V=Kt)},setFunc:function(Kt,Ve,xe){(nt!==Kt||pt!==Ve||It!==xe)&&(n.stencilFunc(Kt,Ve,xe),nt=Kt,pt=Ve,It=xe)},setOp:function(Kt,Ve,xe){(Ct!==Kt||Ut!==Ve||zt!==xe)&&(n.stencilOp(Kt,Ve,xe),Ct=Kt,Ut=Ve,zt=xe)},setLocked:function(Kt){Q=Kt},setClear:function(Kt){Jt!==Kt&&(n.clearStencil(Kt),Jt=Kt)},reset:function(){Q=!1,V=null,nt=null,pt=null,It=null,Ct=null,Ut=null,zt=null,Jt=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,A=new WeakMap,l={},h={},d=new WeakMap,u=[],m=null,g=!1,p=null,f=null,C=null,B=null,E=null,S=null,I=null,P=new Gt(0,0,0),O=0,w=!1,b=null,F=null,z=null,j=null,G=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,rt=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(q)[1]),it=rt>=1):q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),it=rt>=2);let mt=null,Mt={},Z=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),ot=new le().fromArray(Z),vt=new le().fromArray(K);function Bt(Q,V,nt,pt){let It=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(Q,Ct),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<nt;Ut++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(V+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Ct}let k={};k[n.TEXTURE_2D]=Bt(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=Bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=Bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=Bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(n.DEPTH_TEST),o.setFunc(Qi),tt(!1),lt($c),U(n.CULL_FACE),_t(Di);function U(Q){l[Q]!==!0&&(n.enable(Q),l[Q]=!0)}function Y(Q){l[Q]!==!1&&(n.disable(Q),l[Q]=!1)}function at(Q,V){return h[Q]!==V?(n.bindFramebuffer(Q,V),h[Q]=V,Q===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=V),Q===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=V),!0):!1}function At(Q,V){let nt=u,pt=!1;if(Q){nt=d.get(V),nt===void 0&&(nt=[],d.set(V,nt));let It=Q.textures;if(nt.length!==It.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,Ut=It.length;Ct<Ut;Ct++)nt[Ct]=n.COLOR_ATTACHMENT0+Ct;nt.length=It.length,pt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,pt=!0);pt&&n.drawBuffers(nt)}function ft(Q){return m!==Q?(n.useProgram(Q),m=Q,!0):!1}let $={[Vi]:n.FUNC_ADD,[Yh]:n.FUNC_SUBTRACT,[Wh]:n.FUNC_REVERSE_SUBTRACT};$[Xh]=n.MIN,$[Jh]=n.MAX;let T={[Kh]:n.ZERO,[qh]:n.ONE,[Zh]:n.SRC_COLOR,[_a]:n.SRC_ALPHA,[iu]:n.SRC_ALPHA_SATURATE,[eu]:n.DST_COLOR,[$h]:n.DST_ALPHA,[jh]:n.ONE_MINUS_SRC_COLOR,[va]:n.ONE_MINUS_SRC_ALPHA,[nu]:n.ONE_MINUS_DST_COLOR,[tu]:n.ONE_MINUS_DST_ALPHA,[su]:n.CONSTANT_COLOR,[ru]:n.ONE_MINUS_CONSTANT_COLOR,[ou]:n.CONSTANT_ALPHA,[au]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(Q,V,nt,pt,It,Ct,Ut,zt,Jt,Kt){if(Q===Di){g===!0&&(Y(n.BLEND),g=!1);return}if(g===!1&&(U(n.BLEND),g=!0),Q!==Vh){if(Q!==p||Kt!==w){if((f!==Vi||E!==Vi)&&(n.blendEquation(n.FUNC_ADD),f=Vi,E=Vi),Kt)switch(Q){case fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yo:n.blendFunc(n.ONE,n.ONE);break;case el:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case el:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}C=null,B=null,S=null,I=null,P.set(0,0,0),O=0,p=Q,w=Kt}return}It=It||V,Ct=Ct||nt,Ut=Ut||pt,(V!==f||It!==E)&&(n.blendEquationSeparate($[V],$[It]),f=V,E=It),(nt!==C||pt!==B||Ct!==S||Ut!==I)&&(n.blendFuncSeparate(T[nt],T[pt],T[Ct],T[Ut]),C=nt,B=pt,S=Ct,I=Ut),(zt.equals(P)===!1||Jt!==O)&&(n.blendColor(zt.r,zt.g,zt.b,Jt),P.copy(zt),O=Jt),p=Q,w=!1}function wt(Q,V){Q.side===ge?Y(n.CULL_FACE):U(n.CULL_FACE);let nt=Q.side===Xe;V&&(nt=!nt),tt(nt),Q.blending===fs&&Q.transparent===!1?_t(Di):_t(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let pt=Q.stencilWrite;a.setTest(pt),pt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Qt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?U(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(Q){b!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),b=Q)}function lt(Q){Q!==Hh?(U(n.CULL_FACE),Q!==F&&(Q===$c?n.cullFace(n.BACK):Q===zh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),F=Q}function Tt(Q){Q!==z&&(it&&n.lineWidth(Q),z=Q)}function Qt(Q,V,nt){Q?(U(n.POLYGON_OFFSET_FILL),(j!==V||G!==nt)&&(n.polygonOffset(V,nt),j=V,G=nt)):Y(n.POLYGON_OFFSET_FILL)}function Dt(Q){Q?U(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function Lt(Q){Q===void 0&&(Q=n.TEXTURE0+N-1),mt!==Q&&(n.activeTexture(Q),mt=Q)}function Pt(Q,V,nt){nt===void 0&&(mt===null?nt=n.TEXTURE0+N-1:nt=mt);let pt=Mt[nt];pt===void 0&&(pt={type:void 0,texture:void 0},Mt[nt]=pt),(pt.type!==Q||pt.texture!==V)&&(mt!==nt&&(n.activeTexture(nt),mt=nt),n.bindTexture(Q,V||k[Q]),pt.type=Q,pt.texture=V)}function H(){let Q=Mt[mt];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function W(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ht(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function _(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ut(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ct(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function et(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function gt(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function yt(Q){ot.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),ot.copy(Q))}function dt(Q){vt.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),vt.copy(Q))}function v(Q,V){let nt=A.get(V);nt===void 0&&(nt=new WeakMap,A.set(V,nt));let pt=nt.get(Q);pt===void 0&&(pt=n.getUniformBlockIndex(V,Q.name),nt.set(Q,pt))}function D(Q,V){let pt=A.get(V).get(Q);c.get(V)!==pt&&(n.uniformBlockBinding(V,pt,Q.__bindingPointIndex),c.set(V,pt))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},mt=null,Mt={},h={},d=new WeakMap,u=[],m=null,g=!1,p=null,f=null,C=null,B=null,E=null,S=null,I=null,P=new Gt(0,0,0),O=0,w=!1,b=null,F=null,z=null,j=null,G=null,ot.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:Y,bindFramebuffer:at,drawBuffers:At,useProgram:ft,setBlending:_t,setMaterial:wt,setFlipSided:tt,setCullFace:lt,setLineWidth:Tt,setPolygonOffset:Qt,setScissorTest:Dt,activeTexture:Lt,bindTexture:Pt,unbindTexture:H,compressedTexImage2D:M,compressedTexImage3D:R,texImage2D:et,texImage3D:gt,updateUBOMapping:v,uniformBlockBinding:D,texStorage2D:ut,texStorage3D:ct,texSubImage2D:W,texSubImage3D:ht,compressedTexSubImage2D:_,compressedTexSubImage3D:st,scissor:yt,viewport:dt,reset:J}}function AE(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new Rt,l=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,M){return u?new OffscreenCanvas(H,M):sr("canvas")}function g(H,M,R){let W=1,ht=Pt(H);if((ht.width>R||ht.height>R)&&(W=R/Math.max(ht.width,ht.height)),W<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let _=Math.floor(W*ht.width),st=Math.floor(W*ht.height);h===void 0&&(h=m(_,st));let ut=M?m(_,st):h;return ut.width=_,ut.height=st,ut.getContext("2d").drawImage(H,0,0,_,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+_+"x"+st+")."),ut}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),H;return H}function p(H){return H.generateMipmaps}function f(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function B(H,M,R,W,ht=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let _=M;if(M===n.RED&&(R===n.FLOAT&&(_=n.R32F),R===n.HALF_FLOAT&&(_=n.R16F),R===n.UNSIGNED_BYTE&&(_=n.R8)),M===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(_=n.R8UI),R===n.UNSIGNED_SHORT&&(_=n.R16UI),R===n.UNSIGNED_INT&&(_=n.R32UI),R===n.BYTE&&(_=n.R8I),R===n.SHORT&&(_=n.R16I),R===n.INT&&(_=n.R32I)),M===n.RG&&(R===n.FLOAT&&(_=n.RG32F),R===n.HALF_FLOAT&&(_=n.RG16F),R===n.UNSIGNED_BYTE&&(_=n.RG8)),M===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(_=n.RG8UI),R===n.UNSIGNED_SHORT&&(_=n.RG16UI),R===n.UNSIGNED_INT&&(_=n.RG32UI),R===n.BYTE&&(_=n.RG8I),R===n.SHORT&&(_=n.RG16I),R===n.INT&&(_=n.RG32I)),M===n.RGB_INTEGER&&(R===n.UNSIGNED_BYTE&&(_=n.RGB8UI),R===n.UNSIGNED_SHORT&&(_=n.RGB16UI),R===n.UNSIGNED_INT&&(_=n.RGB32UI),R===n.BYTE&&(_=n.RGB8I),R===n.SHORT&&(_=n.RGB16I),R===n.INT&&(_=n.RGB32I)),M===n.RGBA_INTEGER&&(R===n.UNSIGNED_BYTE&&(_=n.RGBA8UI),R===n.UNSIGNED_SHORT&&(_=n.RGBA16UI),R===n.UNSIGNED_INT&&(_=n.RGBA32UI),R===n.BYTE&&(_=n.RGBA8I),R===n.SHORT&&(_=n.RGBA16I),R===n.INT&&(_=n.RGBA32I)),M===n.RGB&&(R===n.UNSIGNED_INT_5_9_9_9_REV&&(_=n.RGB9_E5),R===n.UNSIGNED_INT_10F_11F_11F_REV&&(_=n.R11F_G11F_B10F)),M===n.RGBA){let st=ht?jr:Ae.getTransfer(W);R===n.FLOAT&&(_=n.RGBA32F),R===n.HALF_FLOAT&&(_=n.RGBA16F),R===n.UNSIGNED_BYTE&&(_=st===pe?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT_4_4_4_4&&(_=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(_=n.RGB5_A1)}return(_===n.R16F||_===n.R32F||_===n.RG16F||_===n.RG32F||_===n.RGBA16F||_===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_}function E(H,M){let R;return H?M===null||M===Ei||M===Br?R=n.DEPTH24_STENCIL8:M===li?R=n.DEPTH32F_STENCIL8:M===Er&&(R=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ei||M===Br?R=n.DEPTH_COMPONENT24:M===li?R=n.DEPTH_COMPONENT32F:M===Er&&(R=n.DEPTH_COMPONENT16),R}function S(H,M){return p(H)===!0||H.isFramebufferTexture&&H.minFilter!==Ye&&H.minFilter!==Le?Math.log2(Math.max(M.width,M.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?M.mipmaps.length:1}function I(H){let M=H.target;M.removeEventListener("dispose",I),O(M),M.isVideoTexture&&l.delete(M)}function P(H){let M=H.target;M.removeEventListener("dispose",P),b(M)}function O(H){let M=i.get(H);if(M.__webglInit===void 0)return;let R=H.source,W=d.get(R);if(W){let ht=W[M.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&w(H),Object.keys(W).length===0&&d.delete(R)}i.remove(H)}function w(H){let M=i.get(H);n.deleteTexture(M.__webglTexture);let R=H.source,W=d.get(R);delete W[M.__cacheKey],o.memory.textures--}function b(H){let M=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let ht=0;ht<M.__webglFramebuffer[W].length;ht++)n.deleteFramebuffer(M.__webglFramebuffer[W][ht]);else n.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)n.deleteFramebuffer(M.__webglFramebuffer[W]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let R=H.textures;for(let W=0,ht=R.length;W<ht;W++){let _=i.get(R[W]);_.__webglTexture&&(n.deleteTexture(_.__webglTexture),o.memory.textures--),i.remove(R[W])}i.remove(H)}let F=0;function z(){F=0}function j(){let H=F;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),F+=1,H}function G(H){let M=[];return M.push(H.wrapS),M.push(H.wrapT),M.push(H.wrapR||0),M.push(H.magFilter),M.push(H.minFilter),M.push(H.anisotropy),M.push(H.internalFormat),M.push(H.format),M.push(H.type),M.push(H.generateMipmaps),M.push(H.premultiplyAlpha),M.push(H.flipY),M.push(H.unpackAlignment),M.push(H.colorSpace),M.join()}function N(H,M){let R=i.get(H);if(H.isVideoTexture&&Dt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&R.__version!==H.version){let W=H.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(R,H,M);return}}else H.isExternalTexture&&(R.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+M)}function it(H,M){let R=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&R.__version!==H.version){k(R,H,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+M)}function rt(H,M){let R=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&R.__version!==H.version){k(R,H,M);return}e.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+M)}function q(H,M){let R=i.get(H);if(H.version>0&&R.__version!==H.version){U(R,H,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+M)}let mt={[cn]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[ya]:n.MIRRORED_REPEAT},Mt={[Ye]:n.NEAREST,[gu]:n.NEAREST_MIPMAP_NEAREST,[bo]:n.NEAREST_MIPMAP_LINEAR,[Le]:n.LINEAR,[sA]:n.LINEAR_MIPMAP_NEAREST,[_n]:n.LINEAR_MIPMAP_LINEAR},Z={[xu]:n.NEVER,[yu]:n.ALWAYS,[Cu]:n.LESS,[ul]:n.LEQUAL,[Mu]:n.EQUAL,[vu]:n.GEQUAL,[wu]:n.GREATER,[_u]:n.NOTEQUAL};function K(H,M){if(M.type===li&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Le||M.magFilter===sA||M.magFilter===bo||M.magFilter===_n||M.minFilter===Le||M.minFilter===sA||M.minFilter===bo||M.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,mt[M.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,mt[M.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,mt[M.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,Mt[M.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,Mt[M.minFilter]),M.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,Z[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ye||M.minFilter!==bo&&M.minFilter!==_n||M.type===li&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ot(H,M){let R=!1;H.__webglInit===void 0&&(H.__webglInit=!0,M.addEventListener("dispose",I));let W=M.source,ht=d.get(W);ht===void 0&&(ht={},d.set(W,ht));let _=G(M);if(_!==H.__cacheKey){ht[_]===void 0&&(ht[_]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,R=!0),ht[_].usedTimes++;let st=ht[H.__cacheKey];st!==void 0&&(ht[H.__cacheKey].usedTimes--,st.usedTimes===0&&w(M)),H.__cacheKey=_,H.__webglTexture=ht[_].texture}return R}function vt(H,M,R){return Math.floor(Math.floor(H/R)/M)}function Bt(H,M,R,W){let _=H.updateRanges;if(_.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,R,W,M.data);else{_.sort((gt,yt)=>gt.start-yt.start);let st=0;for(let gt=1;gt<_.length;gt++){let yt=_[st],dt=_[gt],v=yt.start+yt.count,D=vt(dt.start,M.width,4),J=vt(yt.start,M.width,4);dt.start<=v+1&&D===J&&vt(dt.start+dt.count-1,M.width,4)===D?yt.count=Math.max(yt.count,dt.start+dt.count-yt.start):(++st,_[st]=dt)}_.length=st+1;let ut=n.getParameter(n.UNPACK_ROW_LENGTH),ct=n.getParameter(n.UNPACK_SKIP_PIXELS),et=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let gt=0,yt=_.length;gt<yt;gt++){let dt=_[gt],v=Math.floor(dt.start/4),D=Math.ceil(dt.count/4),J=v%M.width,Q=Math.floor(v/M.width),V=D,nt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,J,Q,V,nt,R,W,M.data)}H.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,et)}}function k(H,M,R){let W=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(W=n.TEXTURE_3D);let ht=ot(H,M),_=M.source;e.bindTexture(W,H.__webglTexture,n.TEXTURE0+R);let st=i.get(_);if(_.version!==st.__version||ht===!0){e.activeTexture(n.TEXTURE0+R);let ut=Ae.getPrimaries(Ae.workingColorSpace),ct=M.colorSpace===Ui?null:Ae.getPrimaries(M.colorSpace),et=M.colorSpace===Ui||ut===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=g(M.image,!1,s.maxTextureSize);gt=Lt(M,gt);let yt=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),v=B(M.internalFormat,yt,dt,M.colorSpace,M.isVideoTexture);K(W,M);let D,J=M.mipmaps,Q=M.isVideoTexture!==!0,V=st.__version===void 0||ht===!0,nt=_.dataReady,pt=S(M,gt);if(M.isDepthTexture)v=E(M.format===xr,M.type),V&&(Q?e.texStorage2D(n.TEXTURE_2D,1,v,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,v,gt.width,gt.height,0,yt,dt,null));else if(M.isDataTexture)if(J.length>0){Q&&V&&e.texStorage2D(n.TEXTURE_2D,pt,v,J[0].width,J[0].height);for(let It=0,Ct=J.length;It<Ct;It++)D=J[It],Q?nt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,D.width,D.height,yt,dt,D.data):e.texImage2D(n.TEXTURE_2D,It,v,D.width,D.height,0,yt,dt,D.data);M.generateMipmaps=!1}else Q?(V&&e.texStorage2D(n.TEXTURE_2D,pt,v,gt.width,gt.height),nt&&Bt(M,gt,yt,dt)):e.texImage2D(n.TEXTURE_2D,0,v,gt.width,gt.height,0,yt,dt,gt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Q&&V&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,v,J[0].width,J[0].height,gt.depth);for(let It=0,Ct=J.length;It<Ct;It++)if(D=J[It],M.format!==hn)if(yt!==null)if(Q){if(nt)if(M.layerUpdates.size>0){let Ut=Cl(D.width,D.height,M.format,M.type);for(let zt of M.layerUpdates){let Jt=D.data.subarray(zt*Ut/D.data.BYTES_PER_ELEMENT,(zt+1)*Ut/D.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,zt,D.width,D.height,1,yt,Jt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,D.width,D.height,gt.depth,yt,D.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,It,v,D.width,D.height,gt.depth,0,D.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,D.width,D.height,gt.depth,yt,dt,D.data):e.texImage3D(n.TEXTURE_2D_ARRAY,It,v,D.width,D.height,gt.depth,0,yt,dt,D.data)}else{Q&&V&&e.texStorage2D(n.TEXTURE_2D,pt,v,J[0].width,J[0].height);for(let It=0,Ct=J.length;It<Ct;It++)D=J[It],M.format!==hn?yt!==null?Q?nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,It,0,0,D.width,D.height,yt,D.data):e.compressedTexImage2D(n.TEXTURE_2D,It,v,D.width,D.height,0,D.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?nt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,D.width,D.height,yt,dt,D.data):e.texImage2D(n.TEXTURE_2D,It,v,D.width,D.height,0,yt,dt,D.data)}else if(M.isDataArrayTexture)if(Q){if(V&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,v,gt.width,gt.height,gt.depth),nt)if(M.layerUpdates.size>0){let It=Cl(gt.width,gt.height,M.format,M.type);for(let Ct of M.layerUpdates){let Ut=gt.data.subarray(Ct*It/gt.data.BYTES_PER_ELEMENT,(Ct+1)*It/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,gt.width,gt.height,1,yt,dt,Ut)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,yt,dt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,v,gt.width,gt.height,gt.depth,0,yt,dt,gt.data);else if(M.isData3DTexture)Q?(V&&e.texStorage3D(n.TEXTURE_3D,pt,v,gt.width,gt.height,gt.depth),nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,yt,dt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,v,gt.width,gt.height,gt.depth,0,yt,dt,gt.data);else if(M.isFramebufferTexture){if(V)if(Q)e.texStorage2D(n.TEXTURE_2D,pt,v,gt.width,gt.height);else{let It=gt.width,Ct=gt.height;for(let Ut=0;Ut<pt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,v,It,Ct,0,yt,dt,null),It>>=1,Ct>>=1}}else if(J.length>0){if(Q&&V){let It=Pt(J[0]);e.texStorage2D(n.TEXTURE_2D,pt,v,It.width,It.height)}for(let It=0,Ct=J.length;It<Ct;It++)D=J[It],Q?nt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,yt,dt,D):e.texImage2D(n.TEXTURE_2D,It,v,yt,dt,D);M.generateMipmaps=!1}else if(Q){if(V){let It=Pt(gt);e.texStorage2D(n.TEXTURE_2D,pt,v,It.width,It.height)}nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,dt,gt)}else e.texImage2D(n.TEXTURE_2D,0,v,yt,dt,gt);p(M)&&f(W),st.__version=_.version,M.onUpdate&&M.onUpdate(M)}H.__version=M.version}function U(H,M,R){if(M.image.length!==6)return;let W=ot(H,M),ht=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+R);let _=i.get(ht);if(ht.version!==_.__version||W===!0){e.activeTexture(n.TEXTURE0+R);let st=Ae.getPrimaries(Ae.workingColorSpace),ut=M.colorSpace===Ui?null:Ae.getPrimaries(M.colorSpace),ct=M.colorSpace===Ui||st===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let et=M.isCompressedTexture||M.image[0].isCompressedTexture,gt=M.image[0]&&M.image[0].isDataTexture,yt=[];for(let Ct=0;Ct<6;Ct++)!et&&!gt?yt[Ct]=g(M.image[Ct],!0,s.maxCubemapSize):yt[Ct]=gt?M.image[Ct].image:M.image[Ct],yt[Ct]=Lt(M,yt[Ct]);let dt=yt[0],v=r.convert(M.format,M.colorSpace),D=r.convert(M.type),J=B(M.internalFormat,v,D,M.colorSpace),Q=M.isVideoTexture!==!0,V=_.__version===void 0||W===!0,nt=ht.dataReady,pt=S(M,dt);K(n.TEXTURE_CUBE_MAP,M);let It;if(et){Q&&V&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,J,dt.width,dt.height);for(let Ct=0;Ct<6;Ct++){It=yt[Ct].mipmaps;for(let Ut=0;Ut<It.length;Ut++){let zt=It[Ut];M.format!==hn?v!==null?Q?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut,0,0,zt.width,zt.height,v,zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut,J,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut,0,0,zt.width,zt.height,v,D,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut,J,zt.width,zt.height,0,v,D,zt.data)}}}else{if(It=M.mipmaps,Q&&V){It.length>0&&pt++;let Ct=Pt(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,J,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(gt){Q?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,yt[Ct].width,yt[Ct].height,v,D,yt[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,J,yt[Ct].width,yt[Ct].height,0,v,D,yt[Ct].data);for(let Ut=0;Ut<It.length;Ut++){let Jt=It[Ut].image[Ct].image;Q?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut+1,0,0,Jt.width,Jt.height,v,D,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut+1,J,Jt.width,Jt.height,0,v,D,Jt.data)}}else{Q?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,v,D,yt[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,J,v,D,yt[Ct]);for(let Ut=0;Ut<It.length;Ut++){let zt=It[Ut];Q?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut+1,0,0,v,D,zt.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut+1,J,v,D,zt.image[Ct])}}}p(M)&&f(n.TEXTURE_CUBE_MAP),_.__version=ht.version,M.onUpdate&&M.onUpdate(M)}H.__version=M.version}function Y(H,M,R,W,ht,_){let st=r.convert(R.format,R.colorSpace),ut=r.convert(R.type),ct=B(R.internalFormat,st,ut,R.colorSpace),et=i.get(M),gt=i.get(R);if(gt.__renderTarget=M,!et.__hasExternalTextures){let yt=Math.max(1,M.width>>_),dt=Math.max(1,M.height>>_);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,_,ct,yt,dt,M.depth,0,st,ut,null):e.texImage2D(ht,_,ct,yt,dt,0,st,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),Qt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,ht,gt.__webglTexture,0,Tt(M)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,ht,gt.__webglTexture,_),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(H,M,R){if(n.bindRenderbuffer(n.RENDERBUFFER,H),M.depthBuffer){let W=M.depthTexture,ht=W&&W.isDepthTexture?W.type:null,_=E(M.stencilBuffer,ht),st=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=Tt(M);Qt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,_,M.width,M.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,_,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,_,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,H)}else{let W=M.textures;for(let ht=0;ht<W.length;ht++){let _=W[ht],st=r.convert(_.format,_.colorSpace),ut=r.convert(_.type),ct=B(_.internalFormat,st,ut,_.colorSpace),et=Tt(M);R&&Qt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,ct,M.width,M.height):Qt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,ct,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ct,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(H,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(M.depthTexture);W.__renderTarget=M,(!W.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),N(M.depthTexture,0);let ht=W.__webglTexture,_=Tt(M);if(M.depthTexture.format===ir)Qt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,_):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(M.depthTexture.format===xr)Qt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,_):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function ft(H){let M=i.get(H),R=H.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==H.depthTexture){let W=H.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),W){let ht=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,W.removeEventListener("dispose",ht)};W.addEventListener("dispose",ht),M.__depthDisposeCallback=ht}M.__boundDepthTexture=W}if(H.depthTexture&&!M.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");let W=H.texture.mipmaps;W&&W.length>0?At(M.__webglFramebuffer[0],H):At(M.__webglFramebuffer,H)}else if(R){M.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[W]),M.__webglDepthbuffer[W]===void 0)M.__webglDepthbuffer[W]=n.createRenderbuffer(),at(M.__webglDepthbuffer[W],H,!1);else{let ht=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_=M.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,_),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,_)}}else{let W=H.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),at(M.__webglDepthbuffer,H,!1);else{let ht=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,_)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $(H,M,R){let W=i.get(H);M!==void 0&&Y(W.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&ft(H)}function T(H){let M=H.texture,R=i.get(H),W=i.get(M);H.addEventListener("dispose",P);let ht=H.textures,_=H.isWebGLCubeRenderTarget===!0,st=ht.length>1;if(st||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=M.version,o.memory.textures++),_){R.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){R.__webglFramebuffer[ut]=[];for(let ct=0;ct<M.mipmaps.length;ct++)R.__webglFramebuffer[ut][ct]=n.createFramebuffer()}else R.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){R.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)R.__webglFramebuffer[ut]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(st)for(let ut=0,ct=ht.length;ut<ct;ut++){let et=i.get(ht[ut]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&Qt(H)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let ut=0;ut<ht.length;ut++){let ct=ht[ut];R.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[ut]);let et=r.convert(ct.format,ct.colorSpace),gt=r.convert(ct.type),yt=B(ct.internalFormat,et,gt,ct.colorSpace,H.isXRRenderTarget===!0),dt=Tt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,yt,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,R.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),at(R.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),K(n.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Y(R.__webglFramebuffer[ut][ct],H,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ct);else Y(R.__webglFramebuffer[ut],H,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);p(M)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let ut=0,ct=ht.length;ut<ct;ut++){let et=ht[ut],gt=i.get(et),yt=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(yt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,gt.__webglTexture),K(yt,et),Y(R.__webglFramebuffer,H,et,n.COLOR_ATTACHMENT0+ut,yt,0),p(et)&&f(yt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ut=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,W.__webglTexture),K(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Y(R.__webglFramebuffer[ct],H,M,n.COLOR_ATTACHMENT0,ut,ct);else Y(R.__webglFramebuffer,H,M,n.COLOR_ATTACHMENT0,ut,0);p(M)&&f(ut),e.unbindTexture()}H.depthBuffer&&ft(H)}function _t(H){let M=H.textures;for(let R=0,W=M.length;R<W;R++){let ht=M[R];if(p(ht)){let _=C(H),st=i.get(ht).__webglTexture;e.bindTexture(_,st),f(_),e.unbindTexture()}}}let wt=[],tt=[];function lt(H){if(H.samples>0){if(Qt(H)===!1){let M=H.textures,R=H.width,W=H.height,ht=n.COLOR_BUFFER_BIT,_=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=i.get(H),ut=M.length>1;if(ut)for(let et=0;et<M.length;et++)e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let ct=H.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let et=0;et<M.length;et++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,st.__webglColorRenderbuffer[et]);let gt=i.get(M[et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,R,W,0,0,R,W,ht,n.NEAREST),c===!0&&(wt.length=0,tt.length=0,wt.push(n.COLOR_ATTACHMENT0+et),H.depthBuffer&&H.resolveDepthBuffer===!1&&(wt.push(_),tt.push(_),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let et=0;et<M.length;et++){e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,st.__webglColorRenderbuffer[et]);let gt=i.get(M[et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let M=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Tt(H){return Math.min(s.maxSamples,H.samples)}function Qt(H){let M=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Dt(H){let M=o.render.frame;l.get(H)!==M&&(l.set(H,M),H.update())}function Lt(H,M){let R=H.colorSpace,W=H.format,ht=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||R!==ds&&R!==Ui&&(Ae.getTransfer(R)===pe?(W!==hn||ht!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),M}function Pt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(A.width=H.naturalWidth||H.width,A.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(A.width=H.displayWidth,A.height=H.displayHeight):(A.width=H.width,A.height=H.height),A}this.allocateTextureUnit=j,this.resetTextureUnits=z,this.setTexture2D=N,this.setTexture2DArray=it,this.setTexture3D=rt,this.setTextureCube=q,this.rebindTextures=$,this.setupRenderTarget=T,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Qt}function cE(n,t){function e(i,s=Ui){let r,o=Ae.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===oA)return n.UNSIGNED_SHORT_4_4_4_4;if(i===aA)return n.UNSIGNED_SHORT_5_5_5_1;if(i===al)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Al)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rl)return n.BYTE;if(i===ol)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===rA)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===En)return n.HALF_FLOAT;if(i===cl)return n.ALPHA;if(i===ll)return n.RGB;if(i===hn)return n.RGBA;if(i===ir)return n.DEPTH_COMPONENT;if(i===xr)return n.DEPTH_STENCIL;if(i===Cr)return n.RED;if(i===AA)return n.RED_INTEGER;if(i===hl)return n.RG;if(i===cA)return n.RG_INTEGER;if(i===lA)return n.RGBA_INTEGER;if(i===So||i===Qo||i===To||i===Do)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hA||i===uA||i===fA||i===dA)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pA||i===gA||i===mA)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pA||i===gA)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===EA||i===BA||i===xA||i===CA||i===MA||i===wA||i===_A||i===vA||i===yA||i===IA||i===bA||i===SA||i===QA||i===TA)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===EA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===BA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===CA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===MA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_A)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===IA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===SA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===QA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===TA)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===DA||i===RA||i===UA)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===DA)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===RA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===UA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===FA||i===PA||i===LA||i===NA)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===FA)return r.COMPRESSED_RED_RGTC1_EXT;if(i===PA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===LA)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===NA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var lE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hE=`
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

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ve({vertexShader:lE,fragmentShader:hE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Ne(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,A=null,l=null,h=null,d=null,u=null,m=null,g=typeof XRWebGLBinding<"u",p=new Ul,f={},C=e.getContextAttributes(),B=null,E=null,S=[],I=[],P=new Rt,O=null,w=new _e;w.viewport=new le;let b=new _e;b.viewport=new le;let F=[w,b],z=new Ya,j=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let U=S[k];return U===void 0&&(U=new Ar,S[k]=U),U.getTargetRaySpace()},this.getControllerGrip=function(k){let U=S[k];return U===void 0&&(U=new Ar,S[k]=U),U.getGripSpace()},this.getHand=function(k){let U=S[k];return U===void 0&&(U=new Ar,S[k]=U),U.getHandSpace()};function N(k){let U=I.indexOf(k.inputSource);if(U===-1)return;let Y=S[U];Y!==void 0&&(Y.update(k.inputSource,k.frame,A||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function it(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",rt);for(let k=0;k<S.length;k++){let U=I[k];U!==null&&(I[k]=null,S[k].disconnect(U))}j=null,G=null,p.reset();for(let k in f)delete f[k];t.setRenderTarget(B),u=null,d=null,h=null,s=null,E=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(O),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(k){A=k},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(B=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",it),s.addEventListener("inputsourceschange",rt),C.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,at=null,At=null;C.depth&&(At=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=C.stencil?xr:ir,at=C.stencil?Br:Ei);let ft={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new je(d.textureWidth,d.textureHeight,{format:hn,type:kn,depthTexture:new Es(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new je(u.framebufferWidth,u.framebufferHeight,{format:hn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),A=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(k){for(let U=0;U<k.removed.length;U++){let Y=k.removed[U],at=I.indexOf(Y);at>=0&&(I[at]=null,S[at].disconnect(Y))}for(let U=0;U<k.added.length;U++){let Y=k.added[U],at=I.indexOf(Y);if(at===-1){for(let ft=0;ft<S.length;ft++)if(ft>=I.length){I.push(Y),at=ft;break}else if(I[ft]===null){I[ft]=Y,at=ft;break}if(at===-1)break}let At=S[at];At&&At.connect(Y)}}let q=new X,mt=new X;function Mt(k,U,Y){q.setFromMatrixPosition(U.matrixWorld),mt.setFromMatrixPosition(Y.matrixWorld);let at=q.distanceTo(mt),At=U.projectionMatrix.elements,ft=Y.projectionMatrix.elements,$=At[14]/(At[10]-1),T=At[14]/(At[10]+1),_t=(At[9]+1)/At[5],wt=(At[9]-1)/At[5],tt=(At[8]-1)/At[0],lt=(ft[8]+1)/ft[0],Tt=$*tt,Qt=$*lt,Dt=at/(-tt+lt),Lt=Dt*-tt;if(U.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Lt),k.translateZ(Dt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),At[10]===-1)k.projectionMatrix.copy(U.projectionMatrix),k.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let Pt=$+Dt,H=T+Dt,M=Tt-Lt,R=Qt+(at-Lt),W=_t*T/H*Pt,ht=wt*T/H*Pt;k.projectionMatrix.makePerspective(M,R,W,ht,Pt,H),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Z(k,U){U===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(U.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let U=k.near,Y=k.far;p.texture!==null&&(p.depthNear>0&&(U=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),z.near=b.near=w.near=U,z.far=b.far=w.far=Y,(j!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),j=z.near,G=z.far),z.layers.mask=k.layers.mask|6,w.layers.mask=z.layers.mask&3,b.layers.mask=z.layers.mask&5;let at=k.parent,At=z.cameras;Z(z,at);for(let ft=0;ft<At.length;ft++)Z(At[ft],at);At.length===2?Mt(z,w,b):z.projectionMatrix.copy(w.projectionMatrix),K(k,z,at)};function K(k,U,Y){Y===null?k.matrix.copy(U.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(U.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(U.projectionMatrix),k.projectionMatrixInverse.copy(U.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ps*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(k){return f[k]};let ot=null;function vt(k,U){if(l=U.getViewerPose(A||o),m=U,l!==null){let Y=l.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let at=!1;Y.length!==z.cameras.length&&(z.cameras.length=0,at=!0);for(let T=0;T<Y.length;T++){let _t=Y[T],wt=null;if(u!==null)wt=u.getViewport(_t);else{let lt=h.getViewSubImage(d,_t);wt=lt.viewport,T===0&&(t.setRenderTargetTextures(E,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(E))}let tt=F[T];tt===void 0&&(tt=new _e,tt.layers.enable(T),tt.viewport=new le,F[T]=tt),tt.matrix.fromArray(_t.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(_t.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(wt.x,wt.y,wt.width,wt.height),T===0&&(z.matrix.copy(tt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),at===!0&&z.cameras.push(tt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let T=h.getDepthInformation(Y[0]);T&&T.isValid&&T.texture&&p.init(T,s.renderState)}if(At&&At.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let T=0;T<Y.length;T++){let _t=Y[T].camera;if(_t){let wt=f[_t];wt||(wt=new ao,f[_t]=wt);let tt=h.getCameraImage(_t);wt.sourceTexture=tt}}}}for(let Y=0;Y<S.length;Y++){let at=I[Y],At=S[Y];at!==null&&At!==void 0&&At.update(at,U,A||o)}ot&&ot(k,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),m=null}let Bt=new rf;Bt.setAnimationLoop(vt),this.setAnimationLoop=function(k){ot=k},this.dispose=function(){}}},Ss=new Zn,uE=new re;function fE(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,ml(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,C,B,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),l(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&u(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),m(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,C,B):f.isSpriteMaterial?A(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Xe&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Xe&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let C=t.get(f),B=C.envMap,E=C.envMapRotation;B&&(p.envMap.value=B,Ss.copy(E),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),p.envMapRotation.value.setFromMatrix4(uE.makeRotationFromEuler(Ss)),p.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,C,B){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*C,p.scale.value=B*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function A(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function u(p,f,C){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xe&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let C=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dE(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,B){let E=B.program;i.uniformBlockBinding(C,E)}function A(C,B){let E=s[C.id];E===void 0&&(m(C),E=l(C),s[C.id]=E,C.addEventListener("dispose",p));let S=B.program;i.updateUBOMapping(C,S);let I=t.render.frame;r[C.id]!==I&&(d(C),r[C.id]=I)}function l(C){let B=h();C.__bindingPointIndex=B;let E=n.createBuffer(),S=C.__size,I=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,B,E),E}function h(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let B=s[C.id],E=C.uniforms,S=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,B);for(let I=0,P=E.length;I<P;I++){let O=Array.isArray(E[I])?E[I]:[E[I]];for(let w=0,b=O.length;w<b;w++){let F=O[w];if(u(F,I,w,S)===!0){let z=F.__offset,j=Array.isArray(F.value)?F.value:[F.value],G=0;for(let N=0;N<j.length;N++){let it=j[N],rt=g(it);typeof it=="number"||typeof it=="boolean"?(F.__data[0]=it,n.bufferSubData(n.UNIFORM_BUFFER,z+G,F.__data)):it.isMatrix3?(F.__data[0]=it.elements[0],F.__data[1]=it.elements[1],F.__data[2]=it.elements[2],F.__data[3]=0,F.__data[4]=it.elements[3],F.__data[5]=it.elements[4],F.__data[6]=it.elements[5],F.__data[7]=0,F.__data[8]=it.elements[6],F.__data[9]=it.elements[7],F.__data[10]=it.elements[8],F.__data[11]=0):(it.toArray(F.__data,G),G+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(C,B,E,S){let I=C.value,P=B+"_"+E;if(S[P]===void 0)return typeof I=="number"||typeof I=="boolean"?S[P]=I:S[P]=I.clone(),!0;{let O=S[P];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return S[P]=I,!0}else if(O.equals(I)===!1)return O.copy(I),!0}return!1}function m(C){let B=C.uniforms,E=0,S=16;for(let P=0,O=B.length;P<O;P++){let w=Array.isArray(B[P])?B[P]:[B[P]];for(let b=0,F=w.length;b<F;b++){let z=w[b],j=Array.isArray(z.value)?z.value:[z.value];for(let G=0,N=j.length;G<N;G++){let it=j[G],rt=g(it),q=E%S,mt=q%rt.boundary,Mt=q+mt;E+=mt,Mt!==0&&S-Mt<rt.storage&&(E+=S-Mt),z.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=rt.storage}}}let I=E%S;return I>0&&(E+=S-I),C.__size=E,C.__cache={},this}function g(C){let B={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(B.boundary=4,B.storage=4):C.isVector2?(B.boundary=8,B.storage=8):C.isVector3||C.isColor?(B.boundary=16,B.storage=12):C.isVector4?(B.boundary=16,B.storage=16):C.isMatrix3?(B.boundary=48,B.storage=48):C.isMatrix4?(B.boundary=64,B.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),B}function p(C){let B=C.target;B.removeEventListener("dispose",p);let E=o.indexOf(B.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function f(){for(let C in s)n.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:A,dispose:f}}var YA=class{constructor(t={}){let{canvas:e=Iu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:A=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,C=[],B=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,S=!1;this._outputColorSpace=ye;let I=0,P=0,O=null,w=-1,b=null,F=new le,z=new le,j=null,G=new Gt(0),N=0,it=e.width,rt=e.height,q=1,mt=null,Mt=null,Z=new le(0,0,it,rt),K=new le(0,0,it,rt),ot=!1,vt=new lr,Bt=!1,k=!1,U=new re,Y=new X,at=new le,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function $(){return O===null?q:1}let T=i;function _t(L,Et){return e.getContext(L,Et)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:A,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",It,!1),T===null){let Et="webgl2";if(T=_t(Et,L),T===null)throw _t(Et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let wt,tt,lt,Tt,Qt,Dt,Lt,Pt,H,M,R,W,ht,_,st,ut,ct,et,gt,yt,dt,v,D,J;function Q(){wt=new Dm(T),wt.init(),v=new cE(T,wt),tt=new vm(T,wt,t,v),lt=new aE(T,wt),tt.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),Tt=new Fm(T),Qt=new J1,Dt=new AE(T,wt,lt,Qt,tt,v,Tt),Lt=new Im(E),Pt=new Tm(E),H=new kp(T),D=new wm(T,H),M=new Rm(T,H,Tt,D),R=new Lm(T,M,H,Tt),gt=new Pm(T,tt,Dt),ut=new ym(Qt),W=new X1(E,Lt,Pt,wt,tt,D,ut),ht=new fE(E,Qt),_=new q1,st=new nE(wt),et=new Mm(E,Lt,Pt,lt,R,u,c),ct=new rE(E,R,tt),J=new dE(T,Tt,tt,lt),yt=new _m(T,wt,Tt),dt=new Um(T,wt,Tt),Tt.programs=W.programs,E.capabilities=tt,E.extensions=wt,E.properties=Qt,E.renderLists=_,E.shadowMap=ct,E.state=lt,E.info=Tt}Q();let V=new Fl(E,T);this.xr=V,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let L=wt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=wt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(L){L!==void 0&&(q=L,this.setSize(it,rt,!1))},this.getSize=function(L){return L.set(it,rt)},this.setSize=function(L,Et,bt=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=L,rt=Et,e.width=Math.floor(L*q),e.height=Math.floor(Et*q),bt===!0&&(e.style.width=L+"px",e.style.height=Et+"px"),this.setViewport(0,0,L,Et)},this.getDrawingBufferSize=function(L){return L.set(it*q,rt*q).floor()},this.setDrawingBufferSize=function(L,Et,bt){it=L,rt=Et,q=bt,e.width=Math.floor(L*bt),e.height=Math.floor(Et*bt),this.setViewport(0,0,L,Et)},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(Z)},this.setViewport=function(L,Et,bt,St){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,Et,bt,St),lt.viewport(F.copy(Z).multiplyScalar(q).round())},this.getScissor=function(L){return L.copy(K)},this.setScissor=function(L,Et,bt,St){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,Et,bt,St),lt.scissor(z.copy(K).multiplyScalar(q).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(L){lt.setScissorTest(ot=L)},this.setOpaqueSort=function(L){mt=L},this.setTransparentSort=function(L){Mt=L},this.getClearColor=function(L){return L.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(L=!0,Et=!0,bt=!0){let St=0;if(L){let xt=!1;if(O!==null){let Ft=O.texture.format;xt=Ft===lA||Ft===cA||Ft===AA}if(xt){let Ft=O.texture.type,Ot=Ft===kn||Ft===Ei||Ft===Er||Ft===Br||Ft===oA||Ft===aA,Vt=et.getClearColor(),Ht=et.getClearAlpha(),jt=Vt.r,$t=Vt.g,qt=Vt.b;Ot?(m[0]=jt,m[1]=$t,m[2]=qt,m[3]=Ht,T.clearBufferuiv(T.COLOR,0,m)):(g[0]=jt,g[1]=$t,g[2]=qt,g[3]=Ht,T.clearBufferiv(T.COLOR,0,g))}else St|=T.COLOR_BUFFER_BIT}Et&&(St|=T.DEPTH_BUFFER_BIT),bt&&(St|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),et.dispose(),_.dispose(),st.dispose(),Qt.dispose(),Lt.dispose(),Pt.dispose(),R.dispose(),D.dispose(),J.dispose(),W.dispose(),V.dispose(),V.removeEventListener("sessionstart",xe),V.removeEventListener("sessionend",Yn),Pe.stop()};function nt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let L=Tt.autoReset,Et=ct.enabled,bt=ct.autoUpdate,St=ct.needsUpdate,xt=ct.type;Q(),Tt.autoReset=L,ct.enabled=Et,ct.autoUpdate=bt,ct.needsUpdate=St,ct.type=xt}function It(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ct(L){let Et=L.target;Et.removeEventListener("dispose",Ct),Ut(Et)}function Ut(L){zt(L),Qt.remove(L)}function zt(L){let Et=Qt.get(L).programs;Et!==void 0&&(Et.forEach(function(bt){W.releaseProgram(bt)}),L.isShaderMaterial&&W.releaseShaderCache(L))}this.renderBufferDirect=function(L,Et,bt,St,xt,Ft){Et===null&&(Et=At);let Ot=xt.isMesh&&xt.matrixWorld.determinant()<0,Vt=ld(L,Et,bt,St,xt);lt.setMaterial(St,Ot);let Ht=bt.index,jt=1;if(St.wireframe===!0){if(Ht=M.getWireframeAttribute(bt),Ht===void 0)return;jt=2}let $t=bt.drawRange,qt=bt.attributes.position,ce=$t.start*jt,me=($t.start+$t.count)*jt;Ft!==null&&(ce=Math.max(ce,Ft.start*jt),me=Math.min(me,(Ft.start+Ft.count)*jt)),Ht!==null?(ce=Math.max(ce,0),me=Math.min(me,Ht.count)):qt!=null&&(ce=Math.max(ce,0),me=Math.min(me,qt.count));let De=me-ce;if(De<0||De===1/0)return;D.setup(xt,St,Vt,bt,Ht);let Me,Be=yt;if(Ht!==null&&(Me=H.get(Ht),Be=dt,Be.setIndex(Me)),xt.isMesh)St.wireframe===!0?(lt.setLineWidth(St.wireframeLinewidth*$()),Be.setMode(T.LINES)):Be.setMode(T.TRIANGLES);else if(xt.isLine){let Zt=St.linewidth;Zt===void 0&&(Zt=1),lt.setLineWidth(Zt*$()),xt.isLineSegments?Be.setMode(T.LINES):xt.isLineLoop?Be.setMode(T.LINE_LOOP):Be.setMode(T.LINE_STRIP)}else xt.isPoints?Be.setMode(T.POINTS):xt.isSprite&&Be.setMode(T.TRIANGLES);if(xt.isBatchedMesh)if(xt._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Be.renderMultiDrawInstances(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount,xt._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))Be.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Zt=xt._multiDrawStarts,Ie=xt._multiDrawCounts,ue=xt._multiDrawCount,Qn=Ht?H.get(Ht).bytesPerElement:1,Os=Qt.get(St).currentProgram.getUniforms();for(let Tn=0;Tn<ue;Tn++)Os.setValue(T,"_gl_DrawID",Tn),Be.render(Zt[Tn]/Qn,Ie[Tn])}else if(xt.isInstancedMesh)Be.renderInstances(ce,De,xt.count);else if(bt.isInstancedBufferGeometry){let Zt=bt._maxInstanceCount!==void 0?bt._maxInstanceCount:1/0,Ie=Math.min(bt.instanceCount,Zt);Be.renderInstances(ce,De,Ie)}else Be.render(ce,De)};function Jt(L,Et,bt){L.transparent===!0&&L.side===ge&&L.forceSinglePass===!1?(L.side=Xe,L.needsUpdate=!0,Ns(L,Et,bt),L.side=Si,L.needsUpdate=!0,Ns(L,Et,bt),L.side=ge):Ns(L,Et,bt)}this.compile=function(L,Et,bt=null){bt===null&&(bt=L),f=st.get(bt),f.init(Et),B.push(f),bt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(Et.layers)&&(f.pushLight(xt),xt.castShadow&&f.pushShadow(xt))}),L!==bt&&L.traverseVisible(function(xt){xt.isLight&&xt.layers.test(Et.layers)&&(f.pushLight(xt),xt.castShadow&&f.pushShadow(xt))}),f.setupLights();let St=new Set;return L.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let Ft=xt.material;if(Ft)if(Array.isArray(Ft))for(let Ot=0;Ot<Ft.length;Ot++){let Vt=Ft[Ot];Jt(Vt,bt,xt),St.add(Vt)}else Jt(Ft,bt,xt),St.add(Ft)}),f=B.pop(),St},this.compileAsync=function(L,Et,bt=null){let St=this.compile(L,Et,bt);return new Promise(xt=>{function Ft(){if(St.forEach(function(Ot){Qt.get(Ot).currentProgram.isReady()&&St.delete(Ot)}),St.size===0){xt(L);return}setTimeout(Ft,10)}wt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Kt=null;function Ve(L){Kt&&Kt(L)}function xe(){Pe.stop()}function Yn(){Pe.start()}let Pe=new rf;Pe.setAnimationLoop(Ve),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(L){Kt=L,V.setAnimationLoop(L),L===null?Pe.stop():Pe.start()},V.addEventListener("sessionstart",xe),V.addEventListener("sessionend",Yn),this.render=function(L,Et){if(Et!==void 0&&Et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Et.parent===null&&Et.matrixWorldAutoUpdate===!0&&Et.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(Et),Et=V.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,Et,O),f=st.get(L,B.length),f.init(Et),B.push(f),U.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),vt.setFromProjectionMatrix(U,ai,Et.reversedDepth),k=this.localClippingEnabled,Bt=ut.init(this.clippingPlanes,k),p=_.get(L,C.length),p.init(),C.push(p),V.enabled===!0&&V.isPresenting===!0){let Ft=E.xr.getDepthSensingMesh();Ft!==null&&Wn(Ft,Et,-1/0,E.sortObjects)}Wn(L,Et,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(mt,Mt),ft=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,ft&&et.addToRenderList(p,L),this.info.render.frame++,Bt===!0&&ut.beginShadows();let bt=f.state.shadowsArray;ct.render(bt,L,Et),Bt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let St=p.opaque,xt=p.transmissive;if(f.setupLights(),Et.isArrayCamera){let Ft=Et.cameras;if(xt.length>0)for(let Ot=0,Vt=Ft.length;Ot<Vt;Ot++){let Ht=Ft[Ot];Mi(St,xt,L,Ht)}ft&&et.render(L);for(let Ot=0,Vt=Ft.length;Ot<Vt;Ot++){let Ht=Ft[Ot];Sn(p,L,Ht,Ht.viewport)}}else xt.length>0&&Mi(St,xt,L,Et),ft&&et.render(L),Sn(p,L,Et);O!==null&&P===0&&(Dt.updateMultisampleRenderTarget(O),Dt.updateRenderTargetMipmap(O)),L.isScene===!0&&L.onAfterRender(E,L,Et),D.resetDefaultState(),w=-1,b=null,B.pop(),B.length>0?(f=B[B.length-1],Bt===!0&&ut.setGlobalState(E.clippingPlanes,f.state.camera)):f=null,C.pop(),C.length>0?p=C[C.length-1]:p=null};function Wn(L,Et,bt,St){if(L.visible===!1)return;if(L.layers.test(Et.layers)){if(L.isGroup)bt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Et);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||vt.intersectsSprite(L)){St&&at.setFromMatrixPosition(L.matrixWorld).applyMatrix4(U);let Ot=R.update(L),Vt=L.material;Vt.visible&&p.push(L,Ot,Vt,bt,at.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||vt.intersectsObject(L))){let Ot=R.update(L),Vt=L.material;if(St&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),at.copy(L.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),at.copy(Ot.boundingSphere.center)),at.applyMatrix4(L.matrixWorld).applyMatrix4(U)),Array.isArray(Vt)){let Ht=Ot.groups;for(let jt=0,$t=Ht.length;jt<$t;jt++){let qt=Ht[jt],ce=Vt[qt.materialIndex];ce&&ce.visible&&p.push(L,Ot,ce,bt,at.z,qt)}}else Vt.visible&&p.push(L,Ot,Vt,bt,at.z,null)}}let Ft=L.children;for(let Ot=0,Vt=Ft.length;Ot<Vt;Ot++)Wn(Ft[Ot],Et,bt,St)}function Sn(L,Et,bt,St){let xt=L.opaque,Ft=L.transmissive,Ot=L.transparent;f.setupLightsView(bt),Bt===!0&&ut.setGlobalState(E.clippingPlanes,bt),St&&lt.viewport(F.copy(St)),xt.length>0&&Ls(xt,Et,bt),Ft.length>0&&Ls(Ft,Et,bt),Ot.length>0&&Ls(Ot,Et,bt),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Mi(L,Et,bt,St){if((bt.isScene===!0?bt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[St.id]===void 0&&(f.state.transmissionRenderTarget[St.id]=new je(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?En:kn,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));let Ft=f.state.transmissionRenderTarget[St.id],Ot=St.viewport||F;Ft.setSize(Ot.z*E.transmissionResolutionScale,Ot.w*E.transmissionResolutionScale);let Vt=E.getRenderTarget(),Ht=E.getActiveCubeFace(),jt=E.getActiveMipmapLevel();E.setRenderTarget(Ft),E.getClearColor(G),N=E.getClearAlpha(),N<1&&E.setClearColor(16777215,.5),E.clear(),ft&&et.render(bt);let $t=E.toneMapping;E.toneMapping=Ri;let qt=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),f.setupLightsView(St),Bt===!0&&ut.setGlobalState(E.clippingPlanes,St),Ls(L,bt,St),Dt.updateMultisampleRenderTarget(Ft),Dt.updateRenderTargetMipmap(Ft),wt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let me=0,De=Et.length;me<De;me++){let Me=Et[me],Be=Me.object,Zt=Me.geometry,Ie=Me.material,ue=Me.group;if(Ie.side===ge&&Be.layers.test(St.layers)){let Qn=Ie.side;Ie.side=Xe,Ie.needsUpdate=!0,Lr(Be,bt,St,Zt,Ie,ue),Ie.side=Qn,Ie.needsUpdate=!0,ce=!0}}ce===!0&&(Dt.updateMultisampleRenderTarget(Ft),Dt.updateRenderTargetMipmap(Ft))}E.setRenderTarget(Vt,Ht,jt),E.setClearColor(G,N),qt!==void 0&&(St.viewport=qt),E.toneMapping=$t}function Ls(L,Et,bt){let St=Et.isScene===!0?Et.overrideMaterial:null;for(let xt=0,Ft=L.length;xt<Ft;xt++){let Ot=L[xt],Vt=Ot.object,Ht=Ot.geometry,jt=Ot.group,$t=Ot.material;$t.allowOverride===!0&&St!==null&&($t=St),Vt.layers.test(bt.layers)&&Lr(Vt,Et,bt,Ht,$t,jt)}}function Lr(L,Et,bt,St,xt,Ft){L.onBeforeRender(E,Et,bt,St,xt,Ft),L.modelViewMatrix.multiplyMatrices(bt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),xt.onBeforeRender(E,Et,bt,St,L,Ft),xt.transparent===!0&&xt.side===ge&&xt.forceSinglePass===!1?(xt.side=Xe,xt.needsUpdate=!0,E.renderBufferDirect(bt,Et,St,xt,L,Ft),xt.side=Si,xt.needsUpdate=!0,E.renderBufferDirect(bt,Et,St,xt,L,Ft),xt.side=ge):E.renderBufferDirect(bt,Et,St,xt,L,Ft),L.onAfterRender(E,Et,bt,St,xt,Ft)}function Ns(L,Et,bt){Et.isScene!==!0&&(Et=At);let St=Qt.get(L),xt=f.state.lights,Ft=f.state.shadowsArray,Ot=xt.state.version,Vt=W.getParameters(L,xt.state,Ft,Et,bt),Ht=W.getProgramCacheKey(Vt),jt=St.programs;St.environment=L.isMeshStandardMaterial?Et.environment:null,St.fog=Et.fog,St.envMap=(L.isMeshStandardMaterial?Pt:Lt).get(L.envMap||St.environment),St.envMapRotation=St.environment!==null&&L.envMap===null?Et.environmentRotation:L.envMapRotation,jt===void 0&&(L.addEventListener("dispose",Ct),jt=new Map,St.programs=jt);let $t=jt.get(Ht);if($t!==void 0){if(St.currentProgram===$t&&St.lightsStateVersion===Ot)return Zo(L,Vt),$t}else Vt.uniforms=W.getUniforms(L),L.onBeforeCompile(Vt,E),$t=W.acquireProgram(Vt,Ht),jt.set(Ht,$t),St.uniforms=Vt.uniforms;let qt=St.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qt.clippingPlanes=ut.uniform),Zo(L,Vt),St.needsLights=ud(L),St.lightsStateVersion=Ot,St.needsLights&&(qt.ambientLightColor.value=xt.state.ambient,qt.lightProbe.value=xt.state.probe,qt.directionalLights.value=xt.state.directional,qt.directionalLightShadows.value=xt.state.directionalShadow,qt.spotLights.value=xt.state.spot,qt.spotLightShadows.value=xt.state.spotShadow,qt.rectAreaLights.value=xt.state.rectArea,qt.ltc_1.value=xt.state.rectAreaLTC1,qt.ltc_2.value=xt.state.rectAreaLTC2,qt.pointLights.value=xt.state.point,qt.pointLightShadows.value=xt.state.pointShadow,qt.hemisphereLights.value=xt.state.hemi,qt.directionalShadowMap.value=xt.state.directionalShadowMap,qt.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,qt.spotShadowMap.value=xt.state.spotShadowMap,qt.spotLightMatrix.value=xt.state.spotLightMatrix,qt.spotLightMap.value=xt.state.spotLightMap,qt.pointShadowMap.value=xt.state.pointShadowMap,qt.pointShadowMatrix.value=xt.state.pointShadowMatrix),St.currentProgram=$t,St.uniformsList=null,$t}function qo(L){if(L.uniformsList===null){let Et=L.currentProgram.getUniforms();L.uniformsList=_r.seqWithValue(Et.seq,L.uniforms)}return L.uniformsList}function Zo(L,Et){let bt=Qt.get(L);bt.outputColorSpace=Et.outputColorSpace,bt.batching=Et.batching,bt.batchingColor=Et.batchingColor,bt.instancing=Et.instancing,bt.instancingColor=Et.instancingColor,bt.instancingMorph=Et.instancingMorph,bt.skinning=Et.skinning,bt.morphTargets=Et.morphTargets,bt.morphNormals=Et.morphNormals,bt.morphColors=Et.morphColors,bt.morphTargetsCount=Et.morphTargetsCount,bt.numClippingPlanes=Et.numClippingPlanes,bt.numIntersection=Et.numClipIntersection,bt.vertexAlphas=Et.vertexAlphas,bt.vertexTangents=Et.vertexTangents,bt.toneMapping=Et.toneMapping}function ld(L,Et,bt,St,xt){Et.isScene!==!0&&(Et=At),Dt.resetTextureUnits();let Ft=Et.fog,Ot=St.isMeshStandardMaterial?Et.environment:null,Vt=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ds,Ht=(St.isMeshStandardMaterial?Pt:Lt).get(St.envMap||Ot),jt=St.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,$t=!!bt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),qt=!!bt.morphAttributes.position,ce=!!bt.morphAttributes.normal,me=!!bt.morphAttributes.color,De=Ri;St.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(De=E.toneMapping);let Me=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,Be=Me!==void 0?Me.length:0,Zt=Qt.get(St),Ie=f.state.lights;if(Bt===!0&&(k===!0||L!==b)){let pn=L===b&&St.id===w;ut.setState(St,L,pn)}let ue=!1;St.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ie.state.version||Zt.outputColorSpace!==Vt||xt.isBatchedMesh&&Zt.batching===!1||!xt.isBatchedMesh&&Zt.batching===!0||xt.isBatchedMesh&&Zt.batchingColor===!0&&xt.colorTexture===null||xt.isBatchedMesh&&Zt.batchingColor===!1&&xt.colorTexture!==null||xt.isInstancedMesh&&Zt.instancing===!1||!xt.isInstancedMesh&&Zt.instancing===!0||xt.isSkinnedMesh&&Zt.skinning===!1||!xt.isSkinnedMesh&&Zt.skinning===!0||xt.isInstancedMesh&&Zt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Zt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Zt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Zt.instancingMorph===!1&&xt.morphTexture!==null||Zt.envMap!==Ht||St.fog===!0&&Zt.fog!==Ft||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ut.numPlanes||Zt.numIntersection!==ut.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==$t||Zt.morphTargets!==qt||Zt.morphNormals!==ce||Zt.morphColors!==me||Zt.toneMapping!==De||Zt.morphTargetsCount!==Be)&&(ue=!0):(ue=!0,Zt.__version=St.version);let Qn=Zt.currentProgram;ue===!0&&(Qn=Ns(St,Et,xt));let Os=!1,Tn=!1,Nr=!1,be=Qn.getUniforms(),Xn=Zt.uniforms;if(lt.useProgram(Qn.program)&&(Os=!0,Tn=!0,Nr=!0),St.id!==w&&(w=St.id,Tn=!0),Os||b!==L){lt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),be.setValue(T,"projectionMatrix",L.projectionMatrix),be.setValue(T,"viewMatrix",L.matrixWorldInverse);let xn=be.map.cameraPosition;xn!==void 0&&xn.setValue(T,Y.setFromMatrixPosition(L.matrixWorld)),tt.logarithmicDepthBuffer&&be.setValue(T,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&be.setValue(T,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,Tn=!0,Nr=!0)}if(xt.isSkinnedMesh){be.setOptional(T,xt,"bindMatrix"),be.setOptional(T,xt,"bindMatrixInverse");let pn=xt.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),be.setValue(T,"boneTexture",pn.boneTexture,Dt))}xt.isBatchedMesh&&(be.setOptional(T,xt,"batchingTexture"),be.setValue(T,"batchingTexture",xt._matricesTexture,Dt),be.setOptional(T,xt,"batchingIdTexture"),be.setValue(T,"batchingIdTexture",xt._indirectTexture,Dt),be.setOptional(T,xt,"batchingColorTexture"),xt._colorsTexture!==null&&be.setValue(T,"batchingColorTexture",xt._colorsTexture,Dt));let Jn=bt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&gt.update(xt,bt,Qn),(Tn||Zt.receiveShadow!==xt.receiveShadow)&&(Zt.receiveShadow=xt.receiveShadow,be.setValue(T,"receiveShadow",xt.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(Xn.envMap.value=Ht,Xn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),St.isMeshStandardMaterial&&St.envMap===null&&Et.environment!==null&&(Xn.envMapIntensity.value=Et.environmentIntensity),Tn&&(be.setValue(T,"toneMappingExposure",E.toneMappingExposure),Zt.needsLights&&hd(Xn,Nr),Ft&&St.fog===!0&&ht.refreshFogUniforms(Xn,Ft),ht.refreshMaterialUniforms(Xn,St,q,rt,f.state.transmissionRenderTarget[L.id]),_r.upload(T,qo(Zt),Xn,Dt)),St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(_r.upload(T,qo(Zt),Xn,Dt),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&be.setValue(T,"center",xt.center),be.setValue(T,"modelViewMatrix",xt.modelViewMatrix),be.setValue(T,"normalMatrix",xt.normalMatrix),be.setValue(T,"modelMatrix",xt.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){let pn=St.uniformsGroups;for(let xn=0,uc=pn.length;xn<uc;xn++){let as=pn[xn];J.update(as,Qn),J.bind(as,Qn)}}return Qn}function hd(L,Et){L.ambientLightColor.needsUpdate=Et,L.lightProbe.needsUpdate=Et,L.directionalLights.needsUpdate=Et,L.directionalLightShadows.needsUpdate=Et,L.pointLights.needsUpdate=Et,L.pointLightShadows.needsUpdate=Et,L.spotLights.needsUpdate=Et,L.spotLightShadows.needsUpdate=Et,L.rectAreaLights.needsUpdate=Et,L.hemisphereLights.needsUpdate=Et}function ud(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,Et,bt){let St=Qt.get(L);St.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,St.__autoAllocateDepthBuffer===!1&&(St.__useRenderToTexture=!1),Qt.get(L.texture).__webglTexture=Et,Qt.get(L.depthTexture).__webglTexture=St.__autoAllocateDepthBuffer?void 0:bt,St.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Et){let bt=Qt.get(L);bt.__webglFramebuffer=Et,bt.__useDefaultFramebuffer=Et===void 0};let fd=T.createFramebuffer();this.setRenderTarget=function(L,Et=0,bt=0){O=L,I=Et,P=bt;let St=!0,xt=null,Ft=!1,Ot=!1;if(L){let Ht=Qt.get(L);if(Ht.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(T.FRAMEBUFFER,null),St=!1;else if(Ht.__webglFramebuffer===void 0)Dt.setupRenderTarget(L);else if(Ht.__hasExternalTextures)Dt.rebindTextures(L,Qt.get(L.texture).__webglTexture,Qt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let qt=L.depthTexture;if(Ht.__boundDepthTexture!==qt){if(qt!==null&&Qt.has(qt)&&(L.width!==qt.image.width||L.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(L)}}let jt=L.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ot=!0);let $t=Qt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($t[Et])?xt=$t[Et][bt]:xt=$t[Et],Ft=!0):L.samples>0&&Dt.useMultisampledRTT(L)===!1?xt=Qt.get(L).__webglMultisampledFramebuffer:Array.isArray($t)?xt=$t[bt]:xt=$t,F.copy(L.viewport),z.copy(L.scissor),j=L.scissorTest}else F.copy(Z).multiplyScalar(q).floor(),z.copy(K).multiplyScalar(q).floor(),j=ot;if(bt!==0&&(xt=fd),lt.bindFramebuffer(T.FRAMEBUFFER,xt)&&St&&lt.drawBuffers(L,xt),lt.viewport(F),lt.scissor(z),lt.setScissorTest(j),Ft){let Ht=Qt.get(L.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ht.__webglTexture,bt)}else if(Ot){let Ht=Et;for(let jt=0;jt<L.textures.length;jt++){let $t=Qt.get(L.textures[jt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+jt,$t.__webglTexture,bt,Ht)}}else if(L!==null&&bt!==0){let Ht=Qt.get(L.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ht.__webglTexture,bt)}w=-1},this.readRenderTargetPixels=function(L,Et,bt,St,xt,Ft,Ot,Vt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Qt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ht=Ht[Ot]),Ht){lt.bindFramebuffer(T.FRAMEBUFFER,Ht);try{let jt=L.textures[Vt],$t=jt.format,qt=jt.type;if(!tt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Et>=0&&Et<=L.width-St&&bt>=0&&bt<=L.height-xt&&(L.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Vt),T.readPixels(Et,bt,St,xt,v.convert($t),v.convert(qt),Ft))}finally{let jt=O!==null?Qt.get(O).__webglFramebuffer:null;lt.bindFramebuffer(T.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(L,Et,bt,St,xt,Ft,Ot,Vt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Qt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ht=Ht[Ot]),Ht)if(Et>=0&&Et<=L.width-St&&bt>=0&&bt<=L.height-xt){lt.bindFramebuffer(T.FRAMEBUFFER,Ht);let jt=L.textures[Vt],$t=jt.format,qt=jt.type;if(!tt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ce),T.bufferData(T.PIXEL_PACK_BUFFER,Ft.byteLength,T.STREAM_READ),L.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Vt),T.readPixels(Et,bt,St,xt,v.convert($t),v.convert(qt),0);let me=O!==null?Qt.get(O).__webglFramebuffer:null;lt.bindFramebuffer(T.FRAMEBUFFER,me);let De=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await bu(T,De,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ce),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Ft),T.deleteBuffer(ce),T.deleteSync(De),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Et=null,bt=0){let St=Math.pow(2,-bt),xt=Math.floor(L.image.width*St),Ft=Math.floor(L.image.height*St),Ot=Et!==null?Et.x:0,Vt=Et!==null?Et.y:0;Dt.setTexture2D(L,0),T.copyTexSubImage2D(T.TEXTURE_2D,bt,0,0,Ot,Vt,xt,Ft),lt.unbindTexture()};let dd=T.createFramebuffer(),pd=T.createFramebuffer();this.copyTextureToTexture=function(L,Et,bt=null,St=null,xt=0,Ft=null){Ft===null&&(xt!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ft=xt,xt=0):Ft=0);let Ot,Vt,Ht,jt,$t,qt,ce,me,De,Me=L.isCompressedTexture?L.mipmaps[Ft]:L.image;if(bt!==null)Ot=bt.max.x-bt.min.x,Vt=bt.max.y-bt.min.y,Ht=bt.isBox3?bt.max.z-bt.min.z:1,jt=bt.min.x,$t=bt.min.y,qt=bt.isBox3?bt.min.z:0;else{let Jn=Math.pow(2,-xt);Ot=Math.floor(Me.width*Jn),Vt=Math.floor(Me.height*Jn),L.isDataArrayTexture?Ht=Me.depth:L.isData3DTexture?Ht=Math.floor(Me.depth*Jn):Ht=1,jt=0,$t=0,qt=0}St!==null?(ce=St.x,me=St.y,De=St.z):(ce=0,me=0,De=0);let Be=v.convert(Et.format),Zt=v.convert(Et.type),Ie;Et.isData3DTexture?(Dt.setTexture3D(Et,0),Ie=T.TEXTURE_3D):Et.isDataArrayTexture||Et.isCompressedArrayTexture?(Dt.setTexture2DArray(Et,0),Ie=T.TEXTURE_2D_ARRAY):(Dt.setTexture2D(Et,0),Ie=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Et.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Et.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,Et.unpackAlignment);let ue=T.getParameter(T.UNPACK_ROW_LENGTH),Qn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Os=T.getParameter(T.UNPACK_SKIP_PIXELS),Tn=T.getParameter(T.UNPACK_SKIP_ROWS),Nr=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Me.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Me.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,jt),T.pixelStorei(T.UNPACK_SKIP_ROWS,$t),T.pixelStorei(T.UNPACK_SKIP_IMAGES,qt);let be=L.isDataArrayTexture||L.isData3DTexture,Xn=Et.isDataArrayTexture||Et.isData3DTexture;if(L.isDepthTexture){let Jn=Qt.get(L),pn=Qt.get(Et),xn=Qt.get(Jn.__renderTarget),uc=Qt.get(pn.__renderTarget);lt.bindFramebuffer(T.READ_FRAMEBUFFER,xn.__webglFramebuffer),lt.bindFramebuffer(T.DRAW_FRAMEBUFFER,uc.__webglFramebuffer);for(let as=0;as<Ht;as++)be&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Qt.get(L).__webglTexture,xt,qt+as),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Qt.get(Et).__webglTexture,Ft,De+as)),T.blitFramebuffer(jt,$t,Ot,Vt,ce,me,Ot,Vt,T.DEPTH_BUFFER_BIT,T.NEAREST);lt.bindFramebuffer(T.READ_FRAMEBUFFER,null),lt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(xt!==0||L.isRenderTargetTexture||Qt.has(L)){let Jn=Qt.get(L),pn=Qt.get(Et);lt.bindFramebuffer(T.READ_FRAMEBUFFER,dd),lt.bindFramebuffer(T.DRAW_FRAMEBUFFER,pd);for(let xn=0;xn<Ht;xn++)be?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Jn.__webglTexture,xt,qt+xn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Jn.__webglTexture,xt),Xn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pn.__webglTexture,Ft,De+xn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,pn.__webglTexture,Ft),xt!==0?T.blitFramebuffer(jt,$t,Ot,Vt,ce,me,Ot,Vt,T.COLOR_BUFFER_BIT,T.NEAREST):Xn?T.copyTexSubImage3D(Ie,Ft,ce,me,De+xn,jt,$t,Ot,Vt):T.copyTexSubImage2D(Ie,Ft,ce,me,jt,$t,Ot,Vt);lt.bindFramebuffer(T.READ_FRAMEBUFFER,null),lt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Xn?L.isDataTexture||L.isData3DTexture?T.texSubImage3D(Ie,Ft,ce,me,De,Ot,Vt,Ht,Be,Zt,Me.data):Et.isCompressedArrayTexture?T.compressedTexSubImage3D(Ie,Ft,ce,me,De,Ot,Vt,Ht,Be,Me.data):T.texSubImage3D(Ie,Ft,ce,me,De,Ot,Vt,Ht,Be,Zt,Me):L.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Ft,ce,me,Ot,Vt,Be,Zt,Me.data):L.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Ft,ce,me,Me.width,Me.height,Be,Me.data):T.texSubImage2D(T.TEXTURE_2D,Ft,ce,me,Ot,Vt,Be,Zt,Me);T.pixelStorei(T.UNPACK_ROW_LENGTH,ue),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Qn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Os),T.pixelStorei(T.UNPACK_SKIP_ROWS,Tn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Nr),Ft===0&&Et.generateMipmaps&&T.generateMipmap(Ie),lt.unbindTexture()},this.initRenderTarget=function(L){Qt.get(L).__webglFramebuffer===void 0&&Dt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Dt.setTextureCube(L,0):L.isData3DTexture?Dt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Dt.setTexture2DArray(L,0):Dt.setTexture2D(L,0),lt.unbindTexture()},this.resetState=function(){I=0,P=0,O=null,lt.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};function lf(n,t,e){let i=new _o(16768425,0,14,1.05,.96,1.78);i.castShadow=!0,i.shadow.mapSize.setScalar(innerWidth<720?512:1024),i.shadow.camera.near=.09,i.shadow.normalBias=.009,i.shadow.bias=-22e-5,i.shadow.focus=1,i.shadow.radius=2,i.position.set(0,2,20),i.target.position.set(0,1,16),e.shadow.autoUpdate=!1,e.shadow.needsUpdate=!0,n.add(i,i.target);let s=new re;return(r,o)=>{if(r.shadowMap.needsUpdate&&(e.shadow.needsUpdate=!0),!t.lantern){i.intensity=0;return}o.updateMatrixWorld(),(!i.intensity||!s.equals(o.matrixWorld))&&(s.copy(o.matrixWorld),i.position.set(-.38,-.29,-.04).applyMatrix4(s),i.target.position.set(.02,0,-3.8).applyMatrix4(s),r.shadowMap.needsUpdate=!0),i.intensity=28}}function hf(n){let t=g=>document.getElementById(g),e=t("lightPanel"),i=t("bLight"),s=t("exposure"),r=t("lightEV"),o=[...e.querySelectorAll("[data-effect]")],a=[...e.querySelectorAll("[data-quality]")],c=n.extensions.has("EXT_color_buffer_float"),A,l;function h(){e.hidden=!0,i.setAttribute("aria-expanded","false")}function d(){if(A){if(!e.hidden)return h();e.hidden=!1,i.setAttribute("aria-expanded","true"),u()}}function u(){if(!A)return;let g=A.settings;r.value=(g.ev>0?"+":"")+g.ev.toFixed(1)+" EV",s.value=g.ev;for(let p of o){let f=p.dataset.effect,C=f==="air"||f==="bounce";p.disabled=!c&&(f==="air"||f==="reflection")||f==="reflection"&&g.quality==="fast"||C&&A.hasField===!1,p.setAttribute("aria-pressed",String(!p.disabled&&g[f]))}for(let p of a)p.setAttribute("aria-pressed",String(g.quality===p.dataset.quality));t("qChoices").hidden=!c,i.classList.toggle("lit",g.lantern),i.title=g.lantern?"\u5149\u5F71\u8BBE\u7F6E \xB7 \u968F\u8EAB\u63D0\u706F\u5DF2\u5F00\u542F":"\u5149\u5F71\u8BBE\u7F6E"}function m(g){A&&(A.settings[g]=!A.settings[g],A.refreshLight(),u())}return i.onclick=d,t("lightClose").onclick=()=>{h(),i.focus()},t("lightReset").onclick=()=>{Object.assign(A.settings,l),A.refreshLight(),u()},s.oninput=()=>{A.settings.ev=Number(s.value),u()},o.forEach(g=>g.onclick=()=>m(g.dataset.effect)),a.forEach(g=>g.onclick=()=>{A.settings.quality=g.dataset.quality,u()}),document.addEventListener("pointerdown",g=>{!e.hidden&&!e.contains(g.target)&&!i.contains(g.target)&&h()},!0),document.addEventListener("keydown",g=>{if(!(!A||t("below").hidden||g.altKey||g.ctrlKey||g.metaKey||document.querySelector("dialog[open]"))){if(g.key==="Escape"&&!e.hidden){h(),g.preventDefault(),g.stopPropagation(),i.focus();return}g.code==="KeyF"&&!g.repeat&&(m("lantern"),g.preventDefault()),g.code==="KeyL"&&!g.repeat&&!t("below").classList.contains("clean")&&(d(),g.preventDefault()),!e.hidden&&e.contains(g.target)&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(g.code)&&g.stopPropagation()}},!0),{close:h,open(g){h(),A=g.settings?g:null,i.hidden=!A,A&&(l??={...A.settings},u(),A.lightReady.then(u))}}}function uf({material:n,add:t,box:e,black:i,copper:s}){let r=n(5328197,{side:ge,roughness:.63},"stone"),o=n(6512211,{roughness:.57},"stone"),a=new Fn(1,1,1,7),c=new Map;function A(l,h,d,u){let m=Math.max(l,h)-Math.min(l,h)*.68,g=l>h?m:0,p=h>l?m:0,f=[],C=[];function B(I,P,O,w){let b=P[0]-I[0],F=P[1]-I[1],z=P[2]-I[2];C.push({x:(I[0]+P[0])*.5,y:(I[1]+P[1])*.5,z:(I[2]+P[2])*.5,len:Math.hypot(b,F,z),r:O,finish:w,rx:Math.atan2(Math.hypot(b,z),F),ry:Math.atan2(b,z)})}let E=I=>d*I*(.82+.18*I);for(let I of[-1,1])for(let P=0;P<2;P++){let[O,w,b,F]=P?[h,l,p,g]:[l,h,g,p],z=(G,N)=>P?[I*(w-(w-F)*G),E(G),N]:[N,E(G),I*(w-(w-F)*G)];for(let G=0;G<4;G++){let N=G*.25,it=N+.25,rt=O-(O-b)*N,q=O-(O-b)*it,mt=z(N,-rt),Mt=z(N,rt),Z=z(it,q),K=z(it,-q);if(f.push(...mt,...Mt,...Z),q>1e-4&&f.push(...mt,...Z,...K),!P)for(let ot of[-1,1])B(z(N,rt*ot),z(it,q*ot),u*.336,s)}let j=Math.round(2*O/u);for(let G=0;G<j;G++){let N=((G+.5)/j*2-1)*O,it=Math.min(1,(O-Math.abs(N))/(O-b));B(z(-.022,N),z(it*.5,N),u*.174,o),B(z(it*.5,N),z(it,N),u*.166,o)}}B([-g,d,-p],[g,d,p],u*.43,s);let S=new te;return S.setAttribute("position",new Wt(f,3)),S.computeVertexNormals(),{mesh:S,ribs:C}}return(l,h,d,u=!1)=>{let[m,g,p,f]=u?[2.625,2.175,.728,.205]:[1.34,1.945,.545,.148];c.has(u)||c.set(u,A(m,g,p,f));let{mesh:C,ribs:B}=c.get(u);e(i,l,h-.043,d,2*m-.034,.099,2*g-.034),e(s,l,h-.027,d,2*m,.021,2*g),t(C,r,l,h,d);for(let E of B)t(a,E.finish,l+E.x,h+E.y,d+E.z,E.r,E.len+.008,E.r,E.ry,0,E.rx)}}var Fo=new X;function $n(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Fo.copy(t),Fo[i]=0,Fo.normalize();let A=.5*o/(o+a),l=1-Fo.angleTo(n)/c;return Math.sign(Fo[e])===1?l*A:a/(o+a)+A+A*(1-l)}var yr=class n extends ze{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new X,A=new X,l=new X(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,g=new X,p=.5/o;for(let f=0,C=0;f<h.length;f+=3,C+=2)switch(c.fromArray(h,f),A.copy(c),A.x-=Math.sign(A.x)*p,A.y-=Math.sign(A.y)*p,A.z-=Math.sign(A.z)*p,A.normalize(),h[f+0]=l.x*Math.sign(c.x)+A.x*r,h[f+1]=l.y*Math.sign(c.y)+A.y*r,h[f+2]=l.z*Math.sign(c.z)+A.z*r,d[f+0]=A.x,d[f+1]=A.y,d[f+2]=A.z,Math.floor(f/m)){case 0:g.set(1,0,0),u[C+0]=$n(g,A,"z","y",r,i),u[C+1]=1-$n(g,A,"y","z",r,e);break;case 1:g.set(-1,0,0),u[C+0]=1-$n(g,A,"z","y",r,i),u[C+1]=1-$n(g,A,"y","z",r,e);break;case 2:g.set(0,1,0),u[C+0]=1-$n(g,A,"x","z",r,t),u[C+1]=$n(g,A,"z","x",r,i);break;case 3:g.set(0,-1,0),u[C+0]=1-$n(g,A,"x","z",r,t),u[C+1]=1-$n(g,A,"z","x",r,i);break;case 4:g.set(0,0,1),u[C+0]=1-$n(g,A,"x","y",r,t),u[C+1]=1-$n(g,A,"y","x",r,e);break;case 5:g.set(0,0,-1),u[C+0]=$n(g,A,"x","y",r,t),u[C+1]=1-$n(g,A,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function ji(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new te,A=0;for(let l=0;l<n.length;++l){let h=n[l],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(A,u,l),A+=u}}if(e){let l=0,h=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let m=0;m<u.count;++m)h.push(u.getX(m)+l);l+=n[d].attributes.position.count}c.setIndex(h)}for(let l in r){let h=ff(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<h;++d){let u=[];for(let g=0;g<o[l].length;++g)u.push(o[l][g][d]);let m=ff(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(m)}}return c}function ff(n){let t,e,i,s=-1,r=0;for(let A=0;A<n.length;++A){let l=n[A];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new oe(o,e,i),c=0;for(let A=0;A<n.length;++A){let l=n[A];if(l.isInterleavedBufferAttribute){let h=c/e;for(let d=0,u=l.count;d<u;d++)for(let m=0;m<e;m++){let g=l.getComponent(d,m);a.setComponent(d+h,m,g)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:$e,cos:Ll,sin:Ir,hypot:pE}=Math,Nl=$e*2;function Oe(n,t,e,i=0){let s=new Path2D(t);i?(n.strokeStyle=e,n.lineWidth=i,n.stroke(s)):(n.fillStyle=e,n.fill(s))}function vn(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,Nl),n.fillStyle=s,n.fill()}function Ds(n,t,e,i,s,r=1){n.save(),n.translate(t,e),n.rotate(i),n.scale(s,r*s);let o="M-133 10 C-80 -13 -88 -79 -11 -79 C60 -79 94 -32 67 11 C47 45 -6 49 -22 17 C-41 -19 1 -44 22 -27 C42 -5 10 15 4 -4 Q22 1 14 -11 C0 -32 -24 5 3 12 C45 26 76 -43 4 -53 C-33 -58 -54 -17 -45 18 C-28 93 74 42 102 72 Q69 68 43 78 C-39 107 -79 63 -74 -9 Q-105 16 -177 32Z";Oe(n,o,"#050c13",11),Oe(n,o,"#8a6139",6),Oe(n,o,"#2d494a"),Oe(n,"M-145 23 C-59 -1 -99 -39 -13 -68 C34 -78 88 -22 47 17 C19 45 -19 28 -15 0 M-59 -2 Q-70 82 44 68","#c09258",3),Oe(n,"M-212 39 Q-126 6 -94 -52 Q-113 -5 -212 39","#c08048"),Oe(n,"M-191 59 Q-126 41 -85 5 Q-101 51 -191 59","#92351e"),n.restore()}function df(n,t,e,i,s){n.fillStyle="#0b1726",n.fillRect(0,0,t,e);let r=384,o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),c=a.createImageData(r,r),A=new Float32Array(256*256);for(let h=0;h<A.length;h++)A[h]=i();function l(h,d){let u=Math.floor(h),m=Math.floor(d);h-=u,d-=m,h=h*h*(3-2*h),d=d*d*(3-2*d);let g=u+m*256&65535;return(1-d)*(A[g]*(1-h)+A[g+1&65535]*h)+d*(A[g+256&65535]*(1-h)+A[g+257&65535]*h)}for(let h=0;h<r;h++)for(let d=0;d<r;d++){let u=d/r-.5,m=h/r-.5,g=4*(h*r+d),p=l(u*5,m*5)*.51+l(u*14,m*14)*.25+l(u*39,m*39)*.135+l(u*105,m*105)*.105,f=u+.31*Ir(m*3)+.31*(p-.51)+.042*Ir(m*20),C=(s?1:.63)*Math.max(0,1.09-1.55*(u*u+m*m)),B=C*(.1+p)*(.38+1.47*Math.exp(-32*f*f))*(p+.1),E=C*Math.exp(-140*(f+.09)**2)*Math.max(0,p-.39);c.data.set([6+18*B+93*E,12+41*B+81*E,20+50*B+49*E,255],g)}a.putImageData(c,0,0),n.drawImage(o,0,0,t,e);for(let h=0;h<2e4;h++){let d=i(),u=h<8e3,m=u?.48-.31*Ir((d-.5)*3)+(i()+i()+i()-1.5)*.113:i(),g=.27+Math.pow(i(),6)*(u?1.11:2.14);vn(n,m*t,d*e,g,i()<.64?"#d4edebcc":"#edc683be")}for(let h=0;h<30;h++){let d=t*h/29;n.fillStyle="#04090d5f",n.fillRect(d,0,2,e),n.fillStyle="#aca8911b",n.fillRect(d+2,0,1,e)}}function gE(n,t,e){n.fillStyle="#2a1e18",n.fillRect(0,0,t,e);for(let i=0;i<8;i++)n.save(),n.translate(i*256+125,128),n.scale(1,i%2?1:-1),Oe(n,"M-128 0 C-56 14 -43 -99 25 -78 C108 -54 67 43 21 24 C-8 12 -9 -32 24 -24 C41 -18 37 2 20 -4","#bd8b50",30),Oe(n,"M-128 0 C-56 14 -43 -99 25 -78 C108 -54 67 43 21 24 C-8 12 -9 -32 24 -24 C41 -18 37 2 20 -4","#752a17",22),Oe(n,"M-108 28 C-16 -32 -19 77 31 53 Q77 21 128 0","#b18b54",23),Oe(n,"M-108 28 C-16 -32 -19 77 31 53 Q77 21 128 0","#2f5348",15),Oe(n,"M-118 43 Q-75 82 -11 84 Q-95 101 -118 43","#c9864d"),n.restore();for(let i of[4,17,231,244])n.fillStyle="#bf8850",n.fillRect(0,i,t,5)}function pf(n,{material:t,paint:e,black:i,red:s,gold:r,copper:o}){let a=1679,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,A=new An;A.name="\u5929\u6587 \xB7 \u9AF9\u6F06\u5D4C\u73E0\u85FB\u4E95",n.add(A);let l=new ze,h=new Qe(1,12,8),d=new Nn(1,.035,8,60).rotateX($e/2),u=new Fn(1,1,1,64),m=new Ne().rotateX($e/2),g=new Map,p=new fe;function f(Z,K,ot,vt,Bt,k,U,Y,at=0){g.has(Z)||g.set(Z,new Map),g.get(Z).has(K)||g.get(Z).set(K,[]),p.position.set(ot,vt,Bt),p.scale.set(k,U,Y),p.rotation.y=at,p.updateMatrix(),g.get(Z).get(K).push(p.matrix.clone())}function C(Z,K,ot,vt,Bt,k,U,Y=0){f(Z,l,K,ot,vt,Bt,k,U,Y)}let B=t(15516032,{emissive:10379303,emissiveIntensity:.32},"gilt"),E=t(14658414,{emissive:11236654,emissiveIntensity:.52},"bronze"),S=t(16775392,{emissive:new Gt(2.91,1.96,.79)},"jade"),I=t(11853275,{emissive:new Gt(.51,.667,.764)},"jade"),P=e(2048,256,gE),O=t(16510434,{map:P,emissiveMap:P,emissive:9138004,emissiveIntensity:.58,roughness:.41}),w=t(5447961,{},"wood"),b=Math.tan($e/8),F=new Map;function z(Z,K,ot,vt,Bt){let k=new ze(1,Bt,vt),U=k.attributes.position;for(let Y=0;Y<U.count;Y++)U.setX(Y,U.getX(Y)*2*b*(K+U.getZ(Y)));F.has(Z)||F.set(Z,[]),F.get(Z).push(k.translate(0,ot,K))}for(let[Z,K,ot,vt,Bt]of[[i,12.39,14.69,1.05,.54],[w,12.59,14.38,.61,.21],[o,12.84,14.26,.086,.055],[B,12.35,14.26,.057,.06],[s,11.95,14.6,.48,.36],[E,11.83,14.38,.057,.087],[i,11.66,14.81,.44,.7],[B,11.49,14.46,.076,.078],[w,11.38,15.14,.36,.52],[o,11.32,14.87,.12,.091],[i,10.95,15.39,.68,.57],[B,10.7,15.1,.082,.07],[s,10.57,15.77,.39,.73],[E,10.39,15.42,.098,.06],[i,10.25,16.09,.57,.59],[r,10.18,15.79,.078,.063],[w,9.85,16.34,.33,.6],[B,9.71,16.06,.092,.085],[i,9.55,16.68,.4,.55],[o,9.48,16.38,.085,.07],[B,9.33,16.66,.059,.042]])z(Z,K,ot,vt,Bt);for(let[Z,K]of F){let ot=ji(K);for(let vt=0;vt<8;vt++)f(Z,ot,0,0,0,1,1,1,vt*$e/4)}for(let Z=0;Z<8;Z++){let K=Z*$e/4,ot=Ll(K),vt=Ir(K);for(let[Bt,k,U]of[[11.99,14.41,.42],[10.97,15.098,.49],[9.827,16.03,.26]])f(O,m,Bt*vt,k,Bt*ot,2*b*(Bt-U*.5),1,U,K);for(let Bt=-5;Bt<=5;Bt++){let k=Bt*.795,U=(Y,at,At,ft,$,T)=>C(Y,vt*at+k*ot,At,ot*at-k*vt,ft,$,T,K);U(i,11.565,14.934,.392,.431,.707),U(w,11.328,14.942,.273,.269,.75),U(r,11.04,14.798,.28,.032,.136),U(s,10.448,15.775,.314,.428,.812),U(o,10.188,15.55,.311,.041,.095),f(B,h,12.584*vt+k*ot,14.267,12.584*ot-k*vt,.066,.045,.066)}}let j=16.89;function G(Z,K=1){return t(12111070,{map:Z,emissiveMap:Z,emissive:14543090,emissiveIntensity:K,roughness:.66},"mural")}let N=e(2048,2048,(Z,K,ot)=>{df(Z,K,ot,c,!0),Z.save(),Z.translate(K*.5,ot*.5);for(let vt=0;vt<8;vt++){Z.save(),Z.rotate(vt*$e/4);for(let Bt of[-1,1])Z.save(),Z.scale(Bt,1),Oe(Z,"M42 895 Q206 789 390 889 M12 861 Q169 745 367 850","#a28250",3),Oe(Z,"M12 874 Q169 762 367 854","#8a371e",7),Ds(Z,295,791,.03,.8,-1),Ds(Z,358,868,.32,.47),Ds(Z,111,830,-.47,.484),Z.restore();Z.restore()}Z.restore()});f(G(N,.87),m,0,j,0,20.5,1,20.5);let it=e(1536,1536,(Z,K,ot)=>{df(Z,K,ot,c,!1);for(let vt=0;vt<4;vt++){Z.save(),Z.translate(K/2,ot/2),Z.rotate(vt*$e/2);for(let Bt=-3;Bt<=3;Bt++)Ds(Z,Bt*202,689,-.25,.674,Bt%2?1:-1);Z.restore()}}),rt=G(it,.8),q=new fr;q.moveTo(13.52,13.49),q.lineTo(4.41,13.49),q.lineTo(13.52,4.38),q.closePath();let mt=new xo(q).rotateX($e/2);for(let Z=0;Z<4;Z++)f(w,mt,0,14.74,0,1,1,1,Z*$e/2);C(i,0,17.122,0,27.2,.28,80);for(let Z of[-1,1])C(i,13.223*Z,14.83,0,.78,.39,79.93);for(let Z of[-1,1]){f(rt,m,0,14.84,Z*26.49,27.1,1,27.1,Z<0?$e:0),C(i,0,14.39,Z*13.04,27,.29,.58),C(s,0,14.31,Z*13.38,27,.34,.24),C(B,0,14.144,Z*13.285,27,.06,.046);for(let K of[-1,1]){for(let ot=0;ot<5;ot++){let vt=12.61-.768*ot,Bt=1.19+2.011*ot;C(ot%2?s:i,Z*vt,14.615,K*vt,Bt,.28,.448,Z*K*$e/4),C(o,Z*vt,14.451,K*vt,Bt+.037,.055,.085,Z*K*$e/4)}C(i,11.276*Z,14.462,11.276*K,5.143,.266,.694,-Z*K*$e/4),C(s,11.276*Z,14.306,11.276*K,5.143,.079,.51,-Z*K*$e/4),f(O,m,11.276*Z,14.262,11.276*K,5.126,1,.49,-Z*K*$e/4)}}function Mt(Z,K=!1,ot=j){let vt;for(let[Bt,k,U=1]of Z){let Y=U*(K?.165:.057);if(vt){let at=vt[0]-Bt,At=vt[1]-k;C(K?E:B,Bt+at/2,ot-.022,k+At/2,pE(at,At),.036,K?.038:.019,-Math.atan2(At,at))}(!vt||Bt!==Z[0][0]||k!==Z[0][1])&&(K&&(f(o,u,Bt,ot-.048,k,Y*1.63,.086,Y*1.63),f(B,d,Bt,ot-.102,k,Y*1.48,.957,Y*1.48),f(i,u,Bt,ot-.094,k,Y*1.25,.046,Y*1.25)),f(K?S:I,h,Bt,ot-(K?.119:.039),k,Y,Y*.81,Y)),vt=[Bt,k]}}Mt([[-4.24,2.69,1.04],[-2.89,1.22,.94],[-1.21,.81,.92],[.24,-.48,1.07],[-.13,-2.72,.84],[2.45,-3.37,1.12],[3.5,-1.02,1.19],[.24,-.48]],!0);for(let Z of[[[-5.65,4.82],[-4.69,5.56],[-4.12,5.25],[-3.4,6.32]],[[-.99,4.7],[.41,5.28],[1.02,4.92],[1.6,5.61],[1.73,6.28]],[[2.23,2.27],[2.98,2.39],[3.38,3.01],[4.13,3.17],[4.28,2.69]],[[-5.55,-3.39],[-4.18,-3.64],[-3.71,-2.43],[-2.87,-2.51],[-2.44,-1.81]],[[-2.39,-6.8],[-2.08,-6.07],[-.82,-6.25],[.15,-5.95],[.68,-6.4]],[[3.31,-6.15],[4.28,-5.91],[4.64,-4.92],[5.51,-4.53]]])Mt(Z.map(([K,ot])=>[K,ot,.69+.66*c()]));for(let Z of[-1,1])for(let K=0;K<4;K++)for(let ot=0;ot<4;ot++){let vt=-10.6+5.23*K+c()*2,Bt=Z*(16.22+ot*5.83+c()*2),k=[];for(let U=0;U<3+(K+ot)%4;U++)k.push([vt,Bt,.62+.83*c()]),vt+=.42+c()*.84,Bt+=c()*2.01-1.005;Mt(k,!1,14.84)}for(let Z of[-1,1]){let K=Z<0,ot=6.51*Z,vt=-.58*Z,Bt=e(768,768,(Y,at,At)=>{Y.translate(at/2,At/2),Y.fillStyle="#231613",Y.fillRect(-384,-384,768,768),vn(Y,0,0,376,K?"#d58438":"#a4aca1"),vn(Y,0,0,366,"#141719");for(let ft=0;ft<24;ft++)Y.rotate($e/12),Oe(Y,"M-31 350 Q-8 325 31 358 Q-20 348 -31 350",K?"#e5b465":"#ccd5be"),vn(Y,25,337,4,"#c6834e");if(vn(Y,0,0,324,"#b9793d"),vn(Y,0,0,319,"#42251b"),vn(Y,0,0,313,K?"#9e3723":"#223947"),vn(Y,0,0,288,K?"#f5a847":"#b6d4d7"),vn(Y,0,0,274,K?"#aa4a23":"#4f696f"),vn(Y,0,0,262,K?"#ef8932":"#ccdeda"),K){let ft="#381d16";for(let $ of[-1,1]){Y.save(),Y.scale($,1),Oe(Y,"M-33 8 C41 -106 133 31 226 -145 C213 -13 123 32 68 53 L20 85Z",ft);for(let T=0;T<3;T++)Y.rotate(.135),Oe(Y,"M15 12 C97 -10 171 -50 210 -113 Q165 -11 21 24","#d58944",6);Oe(Y,"M74 62 Q134 37 198 -85 Q176 69 40 85",ft),Y.restore()}Oe(Y,"M-72 -73 C-80 -152 51 -160 121 -117 Q43 -115 35 -96 C12 -37 95 -12 43 73 L14 112 L6 195 L-44 166 L-22 112 C-135 -9 8 -66 -72 -73",ft),Oe(Y,"M-55 -75 Q-163 -110 -122 -151 Q-128 -112 -55 -109 M-29 -89 Q-112 -152 -42 -205 Q-76 -165 5 -117",ft),Oe(Y,"M-29 60 L-91 112 L-76 154 L-104 167 M25 68 L70 102 L66 144 L116 149 M-8 86 L-8 187 L17 203",ft,12),vn(Y,16,-104,10,"#ecb664"),vn(Y,18,-104,5,"#271512"),Oe(Y,"M-28 18 C-11 -23 54 17 17 47 C-10 69 -28 18 7 26","#b25929",7)}else{vn(Y,-85,-53,245,"#162735");for(let ft=0;ft<26;ft++){let $=c()*Nl,T=187*c();vn(Y,T*Ll($)-43,T*Ir($)-39,1+4*c(),"#e0d0a8")}Ds(Y,-88,36,-.55,.49,-1),Ds(Y,6,-81,-.24,.31,1),Ds(Y,-118,-122,.1,.23,-1)}for(let ft=0;ft<42e3;ft++)Y.fillStyle=c()<.42?"#27141253":"#d794511f",Y.fillRect(c()*768-384,c()*768-384,.8+5*c()**3,.8+6*c()**5)}),k=t(16637103,{map:Bt,emissiveMap:Bt,emissive:K?16765314:11915999,emissiveIntensity:K?.91:.69,metalness:.49},"gilt");f(i,u,ot,j-.091,vt,1.618,.174,1.618),f(o,d,ot,j-.153,vt,1.59,1.83,1.59),f(B,d,ot,j-.183,vt,1.408,.911,1.408);let U=new Ao(1,96).rotateX($e/2);f(k,U,ot,j-.192,vt,1.391,1,1.391);for(let Y=0;Y<28;Y++){let at=Nl*Y/28;f(B,h,ot+1.495*Ir(at),j-.18,vt+1.495*Ll(at),.048,.062,.048)}}for(let[Z,K]of g)for(let[ot,vt]of K){let Bt=new We(ot,Z,vt.length);vt.forEach((k,U)=>Bt.setMatrixAt(U,k)),A.add(Bt)}}function gf(n){let t=new gs(new Uint8Array([0,0,0,255]),1,1,1);t.needsUpdate=!0;let e={value:t},i={value:0},s={value:0},r={ev:0,lantern:!1,bounce:!0,air:!0,reflection:!0,quality:"auto"},o=!1,a=n?.("irradiance").then(c=>{if(c.byteLength!==1280*100*7*4)throw new Error("Unexpected irradiance dimensions");let A=new gs(new Uint8Array(c),64,140,100);A.minFilter=A.magFilter=Le,A.needsUpdate=!0,e.value=A,t.dispose(),o=!0,i.value=r.bounce?1:0}).catch(c=>console.warn("\u95F4\u63A5\u5149\u6570\u636E\u6682\u4E0D\u53EF\u7528",c));return{grid:e,strength:i,settings:r,time:s,ready:a,hdr:{value:!1},get active(){return o},update(c){s.value=c,i.value=o&&r.bounce?1:0}}}var XA=`
 uniform highp sampler3D roomField;
 uniform float bounce;
 vec3 fieldPos(vec3 P){
    vec3 bounds=vec3(.5/64.,.5/20.,.5/100.);
    vec3 q=clamp(P/vec3(50.,15.,80.)+vec3(.5,0.,.5),bounds,1.-bounds);
    q.y/=7.;
    return q;
 }
 vec4 ambientCube(vec3 p,vec3 n){
    vec3 f=(vec3(.0,2.,4.)+step(vec3(.0),n))*(1./7.);
    vec4 a=texture(roomField,p+vec3(0.,f.x,0.));
    vec4 b=texture(roomField,p+vec3(0.,f.y,0.));
    vec4 c=texture(roomField,p+vec3(0.,f.z,0.));
    vec4 result=a*n.x*n.x+b*n.y*n.y+c*n.z*n.z;
    result.rgb*=result.rgb;
    return result;
 }`,mf=`
 vec3 worldN=inverseTransformDirection(normal,viewMatrix);
 vec3 samplePos=fieldPos(site+worldN*.38);
 vec4 bounced=ambientCube(samplePos,worldN);
 float localAO=mix(1.,smoothstep(.09,.96,bounced.w),bounce);
 // Receive coloured light from the facing hemisphere, including the underside
 // of beams, where the indirect component is normally the most apparent.
 irradiance*=mix(1.,.41+.24*localAO,bounce);
 irradiance+=bounce*PI*bounced.rgb*vec3(1.44,1.6,1.7);
 #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
   iblIrradiance*=mix(1.,.34,bounce);
   vec3 rayWorld=normalize(mix(reflect(normalize(site-cameraPosition),worldN),worldN,roughnessFactor*roughnessFactor));
   vec4 localSpec=ambientCube(samplePos,rayWorld);
   float blend=smoothstep(.16,.74,roughnessFactor);
   radiance=mix(radiance,radiance*(1.-.6*blend)+localSpec.rgb*(.65+blend),bounce);
 #endif
 reflectedLight.directDiffuse*=.46+.54*localAO;
 reflectedLight.directSpecular*=.67+.33*localAO;
`,Ef=`
   vec3 edge=mix(vec3(-24.5,.0,-39.5),vec3(24.5,15.,39.5),step(vec3(0.),reflectVec));
   vec3 reach=(edge-site)/(reflectVec+vec3(.00001));
   float travel=max(0.,min(min(reach.x,reach.y),reach.z));
   vec3 hit=site+travel*reflectVec-vec3(0.,4.93,5.4);
   reflectVec=normalize(mix(reflectVec,normalize(hit),.89));
`;var Po=class n extends ee{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new _e;let i=this,s=e.color!==void 0?new Gt(e.color):new Gt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||n.ReflectorShader,A=e.multisample!==void 0?e.multisample:4,l=new Cn,h=new X,d=new X,u=new X,m=new re,g=new X(0,0,-1),p=new le,f=new X,C=new X,B=new le,E=new re,S=this.camera,I=new je(r,o,{samples:A,type:En}),P=new ve({name:c.name!==void 0?c.name:"unspecified",uniforms:GA.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=I.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=E,this.material=P,this.onBeforeRender=function(O,w,b){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(b.matrixWorld),m.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),f.subVectors(d,u),f.dot(h)>0===!0&&this.forceUpdate===!1)return;f.reflect(h).negate(),f.add(d),m.extractRotation(b.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(u),C.subVectors(d,g),C.reflect(h).negate(),C.add(d),S.position.copy(f),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(h),S.lookAt(C),S.far=b.far,S.updateMatrixWorld(),S.projectionMatrix.copy(b.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(S.projectionMatrix),E.multiply(S.matrixWorldInverse),E.multiply(i.matrixWorld),l.setFromNormalAndCoplanarPoint(h,d),l.applyMatrix4(S.matrixWorldInverse),p.set(l.normal.x,l.normal.y,l.normal.z,l.constant);let z=S.projectionMatrix;B.x=(Math.sign(p.x)+z.elements[8])/z.elements[0],B.y=(Math.sign(p.y)+z.elements[9])/z.elements[5],B.z=-1,B.w=(1+z.elements[10])/z.elements[14],p.multiplyScalar(2/p.dot(B)),z.elements[2]=p.x,z.elements[6]=p.y,z.elements[10]=p.z+1-a,z.elements[14]=p.w,i.visible=!1;let j=O.getRenderTarget(),G=O.xr.enabled,N=O.shadowMap.autoUpdate;O.xr.enabled=!1,O.shadowMap.autoUpdate=!1,O.setRenderTarget(I),O.state.buffers.depth.setMask(!0),O.autoClear===!1&&O.clear(),O.render(w,S),O.xr.enabled=G,O.shadowMap.autoUpdate=N,O.setRenderTarget(j);let it=b.viewport;it!==void 0&&O.state.viewport(it),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return I},this.dispose=function(){I.dispose(),i.material.dispose()}}};Po.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Rs=.454,{abs:Ce,cos:Bf,sin:br,floor:JA,max:Sr,min:yn,sqrt:mE}=Math,Gl=n=>yn(1,Sr(0,n)),kl=n=>n*n*(3-2*n),fn=(n,t,e)=>kl(Gl((e-n)/(t-n))),Qr=(n,t,e)=>n+(t-n)*e,Ol=[-1,1];function xf(n){return .155+yn(.52,Sr(0,yn(n-2.24,12.07-n)*.307))}function EE(){let n=92774,t=Float32Array.from({length:65536},()=>(n=Math.imul(n,1664525)+1013904223>>>0)/2147483648-1);return function(i,s){let r=JA(i),o=JA(s),a=kl(i-r),c=kl(s-o),A=r&255,l=r+1&255,h=(o&255)<<8,d=(o+1&255)<<8;return Qr(Qr(t[A+h],t[l+h],a),Qr(t[A+d],t[l+d],a),c)}}function BE(n){let e=new Uint8Array(1048576);for(let s=0;s<512*512;s++){let r=s%512*.5,o=JA(s/512)*.5,a=n(r,o),c=n(r*2,o*2),A=n(r*3,o*3),l=n(r*5+2*a,o*6+1.2*c);e[s*4]=127+126*(.52*a+.21*c+.18*A+.09*l),e[s*4+1]=127+127*l,e[s*4+2]=127+127*a,e[s*4+3]=127+127*c}let i=new jn(e,512,512);return i.wrapS=i.wrapT=cn,i.minFilter=_n,i.magFilter=Le,i.generateMipmaps=!0,i.needsUpdate=!0,i}function xE(n){let t=new wn({vertexColors:!0,roughness:.77,metalness:.13});return t.onBeforeCompile=e=>{e.uniforms.grit={value:n},e.vertexShader=`varying vec3 relPos,relNormal;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       relPos=position;
       relNormal=normal;
       #ifdef USE_INSTANCING
         relPos=(instanceMatrix*vec4(position,1.)).xyz;
         relNormal=normalize(mat3(instanceMatrix)*normal);
       #endif
     `),e.fragmentShader=`uniform sampler2D grit; varying vec3 relPos,relNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
       vec3 weight=pow(abs(relNormal),vec3(4.));
       weight/=max(.001,weight.x+weight.y+weight.z);
       vec4 A=weight.y*texture2D(grit,relPos.xz*.018)+weight.x*texture2D(grit,relPos.yz*.018)+weight.z*texture2D(grit,relPos.xy*.018)-.5;
       vec2 warp=vec2(A.r,A.b)*.002;
       vec4 B=weight.y*texture2D(grit,relPos.xz*.085+warp)+weight.x*texture2D(grit,relPos.yz*.085+warp)+weight.z*texture2D(grit,relPos.xy*.085+warp)-.5;
       vec4 C=weight.y*texture2D(grit,relPos.xz*.282)+weight.x*texture2D(grit,relPos.yz*.282)+weight.z*texture2D(grit,relPos.xy*.282)-.5;
       vec3 U=relPos;
       float fault=U.y+.21*U.x+.11*U.z+.13*A.b+.029*B.r+.006*C.a;
       float strata=fault*14.08+sin(fault*8.43)*.95;
       float seam=abs(fract(strata)-.5)*2.;
       float visible=1.-smoothstep(.12,.68,fwidth(strata));
       float cut=(1.-smoothstep(.01,.16,seam))*visible*smoothstep(-.15,.18,A.g+.45*B.g);
       float band=smoothstep(.22,.9,seam)*visible;
       float breccia=1.-smoothstep(.004,.035,abs(A.r+.14*B.r));
       float flake=smoothstep(.29,.46,B.g+.35*C.a);
       float damp=1.-smoothstep(.457,.552,U.y-.048*B.r-.071*A.b);
       float fray=clamp(.93+.94*A.r+.84*B.r+.35*C.r+.21*C.a-.29*cut+.13*band,.14,1.72);
       diffuseColor.rgb*=fray;
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.44,1.04,.82),smoothstep(.03,.36,A.b+.33*B.r));
       diffuseColor.rgb+=vec3(.104,.093,.063)*(flake+.36*breccia);
       diffuseColor.rgb*=1.-.54*damp;
       float height=.0025*A.r+.012*B.r+.0039*C.r-.0014*cut-.0024*breccia+.00065*C.a;
     `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
       roughnessFactor=clamp(.56+.27*B.g-.39*damp-.24*flake,.12,.88);
     `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition);
       normal=normalize(mix(normal,normalize(cross(X,Y)),.38));
       // Convert the relief height derivatives to the surface basis.
       vec3 S=cross(Y,normal),T=cross(normal,X);
       float det=dot(X,S);
       vec3 grad=dFdx(height)*S+dFdy(height)*T;
       normal=normalize(normal-grad*sign(det)/max(abs(det),.00000001));
     `).replace("#include <opaque_fragment>",`
       vec2 q=abs(U.xz);
       vec3 lamp=q.x>8.?vec3(12.58,2.21,floor(q.y*.125+.5)*8.):
         (q.y>8.76?vec3(2.46,1.13,max(12.,floor(q.y*.25+.5)*4.)):
          vec3(4.02,2.94,q.y<1.71?0.:q.y<4.57?3.42:5.72));
       vec3 beam=mat3(viewMatrix)*(lamp*vec3(sign(U.x),1.,sign(U.z))-U);
       vec3 H=normalize(normalize(beam)+geometryViewDir);
       float alignment=max(0.,dot(normal,normalize(beam)));
       float shine=pow(max(0.,dot(normal,H)),mix(21.,95.,damp));
       vec3 bounce=vec3(1.,.52,.205)/(.65+dot(beam,beam)*.32);
       outgoingLight+=bounce*(diffuseColor.rgb*(.39+3.32*alignment)+shine*(.091+1.66*damp));
       // Fine ochre mineral veins and glints on exposed facets.
       float rim=pow(max(0.,1.-max(0.,dot(normal,geometryViewDir))),3.);
       float mica=pow(max(0.,dot(normal,H)),12.)*flake;
       outgoingLight+=vec3(.98,.61,.227)*(.172*breccia*max(0.,A.g)+mica*.55);
       outgoingLight+=vec3(.039,.057,.059)*rim*max(.0,normal.y+.23);
       outgoingLight*=1.-.12*cut;
       #include <opaque_fragment>
     `)},t}function CE(){return{name:"Liquid silver",uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},clock:{value:0},micro:{value:null}},vertexShader:`
    uniform mat4 textureMatrix;
    attribute float depthBed;
    attribute vec2 bank;
    varying vec4 projected;
    varying vec3 positionWorld;
    varying float depth;
    varying vec2 grad;
    void main(){
      projected=textureMatrix*vec4(position,1.);
      positionWorld=(modelMatrix*vec4(position,1.)).xyz;
      depth=depthBed;grad=bank;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse,micro;
    uniform float clock;
    varying vec3 positionWorld;
    varying float depth;
    varying vec2 grad;
    varying vec4 projected;
    // An outgoing train of capillary waves dies off around each inlet.
    vec2 wake(vec2 offset,float tick){
      float r=max(.005,length(offset));
      float phase=r*28.-tick*5.4;
      float d=fract(phase*.026+.5)-.5;
      float pulse=(.16+.84*exp(-d*d*36.))*(1.-smoothstep(.16,1.22,r));
      return offset/r*pulse*(.117*cos(phase)+.025*cos(phase*2.));
    }
    // The small flames are subpixel in the planar capture. Integrate their
    // specular lobes analytically against the moving surface normals.
    vec3 wick(vec3 light,vec3 R){
      vec3 delta=light-positionWorld;
      float dist2=dot(delta,delta);
      float mismatch=max(0.,1.-dot(normalize(delta),R));
      float spec=1./(1.+mismatch*426.);
      return vec3(1.,.59,.251)*(spec*spec*9.+.51*spec)/(.72+.023*dist2);
    }
    void main(){
      vec2 p=positionWorld.xz;
      if(abs(abs(p.y)-8.76)<1.54 && (abs(p.x)<4.11 || abs(p.x)>10.2)) discard;
      vec3 E=normalize(cameraPosition-positionWorld);
      vec2 uv=projected.xy/projected.w;
      vec2 inward=normalize(grad+1.e-7);
      float edge=exp(-max(0.,depth)*143.);
      float t=clock,dir=sign(p.x);
      vec2 flow=vec2(.012,.061*dir);
      vec2 a=texture2D(micro,(p+t*flow)*vec2(.0053,.0081)).ba-.5;
      vec2 b=texture2D(micro,(p-t*flow*.58)*vec2(.021,.033)).ba-.5;
      vec2 slope=.088*a+.036*b;
      slope+=wake(vec2(abs(p.x)-(dir>0.?7.38:5.63),p.y*dir-11.84),t);
      slope+=wake(vec2(abs(p.x)-8.89,p.y*dir+2.85),t+8.);
      slope+=wake(vec2(abs(p.x)-(dir>0.?7.27:5.65),p.y*dir+13.74),t+2.);
      slope+=.015*vec2(.51,-1.)*sin(12.1*p.y-3.12*p.x+2.11*clock*dir+4.2*a.x);
      slope+=.011*vec2(1.,.6)*sin(21.*p.y+16.*p.x-2.3*clock+2.85*b.y);
      // Mercury beads away from stone: a convex meniscus turns the
      // reflected ceiling into a narrow, moving roll of light.
      slope-=inward*edge*.96;
      vec3 N=normalize(vec3(slope.x,1.,slope.y));
      vec3 R=reflect(-E,N);
      vec3 delta=mat3(viewMatrix)*(R-reflect(-E,vec3(0.,1.,0.)));
      vec2 st=clamp(uv+delta.xy*mix(.37,.075,edge),vec2(.003),vec2(.997));
      vec3 refl=texture2D(tDiffuse,st).rgb;
      vec2 blur=vec2(.0012,.0018);
      refl=.76*refl+.06*(texture2D(tDiffuse,st+blur).rgb+texture2D(tDiffuse,st-blur).rgb+
        texture2D(tDiffuse,st+vec2(blur.x,-blur.y)).rgb+texture2D(tDiffuse,st+vec2(-blur.x,blur.y)).rgb);
      // Select the actual lamps nearest to the specular ray at flame height.
      float axial=R.z/max(R.y,.10);
      float zi=4.*floor((p.y+.676*axial)*.25+.5);
      float zo=8.*floor((p.y+1.756*axial)*.125+.5);
      vec3 lamp=wick(vec3(dir*12.58,2.21,clamp(zo,-32.,32.)),R);
      lamp+=wick(vec3(dir*2.46,1.13,sign(zi)*clamp(abs(zi),12.,36.)),R)*step(2.,abs(zi));
      // Soft sources at the ceiling and along the gallery, in linear HDR.
      float up=R.y+.052*R.x;
      float roof=abs(up-.481);
      float side=abs(R.x-.214*R.z);
      float sheen=1./(1.+364.*roof*roof);
      float glint=1./(1.+2043.*side*side);
      vec3 soft=vec3(1.,.944,.868)*(.175*sheen+.029*glint+2.71*sheen*glint);
      soft+=vec3(.84,.94,1.)*.17/(1.+370.*pow(abs(up-.82),2.));
      float under=1.-smoothstep(.78,1.62,abs(abs(p.y)-8.76));
      vec3 lit=refl*vec3(.99,.948,.903)+(soft+lamp)*(1.-under*.86)+vec3(.013,.013,.012);
      lit=mix(lit,vec3(.014,.012,.009)+soft*1.6+lamp*.8,smoothstep(.47,.99,edge));
      gl_FragColor=vec4(lit,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}}function Cf(n,{box:t,ash:e,gold:i,black:s}){let r=innerWidth<840,o=EE(),a=BE(o),c=xE(a),A=[],l=[],h=[],d=[],u=[],m=[],g=new fe,p=939150,f=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;function C(N){let it=r?88:128,rt=r?366:536,q=it+1,mt=q*(rt+1),Mt=new Ne(1,1,it,rt),Z=Mt.attributes.position,K=new Float32Array(mt*3),ot=new Float32Array(mt),vt=l.length;for(let $=0;$<=rt;$++){let T=42*($/rt-.5),_t=2.94+3.31*(1-fn(7,10,Ce(T))),wt=11.65-_t,tt=yn(Ce(T+17.7),Ce(T+14.6),Ce(T-13.41),Ce(T-18.15)),lt=.49+.143*br(.53*T+N*1.4)+.089*Bf(.778*T+N*.64)+.062*o(T*.88,23*N),Tt=fn(-.2,.93,o(T*.257,12*N));for(let Qt=0;Qt<=it;Qt++){let Dt=Qt+$*q,Lt=Qt/it,Pt=_t+Lt*wt,H=Pt*N,M=o(H*.68,T*.68),R=o(H*1.78,T*1.78),W=o(H*4.81,T*4.81),ht=o(H*10.5,T*10.5),_=M*.24+R*.13+W*.059+ht*.018,st=Ce((Lt-lt)*wt+_)-(.087+Tt*.088)*wt,ut=Ce(T-14.6*N+.96*br(.88*H)+.41*br(1.74*H)+_)-.33,ct=Ce(T+4.1*N+br(1.42*Pt)+.4*(Pt-8)+_)-.29,et=Ce(T+15.6*N+1.32*Bf(1.04*Pt)+_)-.43,gt=yn(st,ut,ct,et),yt=H*.83+T*.48+.44*M+.12*R,dt=.6+.21*br(1.64*yt)+.26*o(H*.43,T*.49),D=.35+.45*yn(1,Ce(br(3.07*yt+.35*o(H,T)*N)))+.2*Ce(o(6.82*H+T*2.3,T*1.17)),J=Sr(0,1-Ce(Pt-_t-wt*(Lt<lt?.205:.817)-M*.51-R*.24)*.58),Q=fn(0,1.31,gt),V=(.36+J*.73)*(.32+dt)*(.29+.82*D),nt=.451+.2*yn(.57,gt)+Q*V;nt+=fn(0,.45,gt)*(.094*R+.059*W+.031*ht);let pt=(nt+.16*H+.09*T+.14*M+.036*W)/.154,It=pt-JA(pt);nt+=fn(.02,.33,gt)*(.053+.036*M)*(fn(.32,.47,It)-It);let Ct=fn(0,.85,yn(Lt*wt,(1-Lt)*wt,21-Ce(T)));nt=Qr(.497,nt,Ct);let Ut=mE((Pt-3.54)**2+tt**2);nt=Qr(.472,nt,fn(.66,1.72,Ut));let zt=yn(Pt-4.1,10.2-Pt),Jt=Ce(Ce(T)-8.76);nt=Sr(nt,.537-.245*fn(1.55,2.24,Jt)-.27*fn(-.15,.33,zt)),nt=Qr(.081+.27*fn(-.33,.3,zt),nt,fn(.974,1.47,Jt));let Kt=Ct*fn(1.76,2.23,Jt),Ve=H+Kt*wt*.215/it*o(H*37,T*19),xe=T+Kt*42*.215/rt*o(H*32,T*41);Z.setXYZ(Dt,Ve,nt,xe),ot[Dt]=nt,A.push(Ve,-xe,0),l.push(Rs-nt)}}let Bt=Mt.index.array;for(let $=0;$<Bt.length;$+=6)Ce(ot[Bt[$]]-ot[Bt[$+4]])<Ce(ot[Bt[$+1]]-ot[Bt[$+2]])&&(Bt[$+2]=Bt[$+4],Bt[$+3]=Bt[$]);if(N<0)for(let $=0;$<Bt.length;$+=3){let T=Bt[$];Bt[$]=Bt[$+2],Bt[$+2]=T}for(let $=0;$<Bt.length;$+=3){let T=Bt[$],_t=Bt[$+1],wt=Bt[$+2];yn(ot[T],ot[_t],ot[wt])<Rs&&d.push(T+vt,_t+vt,wt+vt)}Mt.computeVertexNormals();let k=new Gt,U=new Gt(4349787),Y=new Gt(6839886),at=new Gt(8086090),At=new Gt(11312503);for(let $=0;$<=rt;$++)for(let T=0;T<=it;T++){let _t=T+$*q,wt=Z.getX(_t),tt=Z.getZ(_t),lt=ot[_t],Tt=1-Mt.attributes.normal.getY(_t);h.push(Mt.attributes.normal.getX(_t),Mt.attributes.normal.getZ(_t));let Qt=0;for(let R of[2,6,15]){let W=ot[_t-T+Sr(0,T-R)]+ot[_t-T+yn(it,T+R)]+ot[q*yn(rt,$+R)+T]+ot[q*Sr(0,$-R)+T]-4*lt;Qt+=Gl(W/(R*.26))}let Dt=.16*o(wt*1.38,tt*1.38)+.073*o(wt*6,tt*6);if(k.copy(U).lerp(Y,Gl(.01+Dt*1.88+Tt*1.36)).lerp(At,fn(1.18,1.97,lt+Dt)).lerp(at,1-fn(.44,.604,lt+Dt*.35)),k.multiplyScalar((1-.214*Qt)*(.96+1.14*Dt)*(.29+.71*fn(.61,1.56,Ce(Ce(tt)-8.76)))),k.toArray(K,3*_t),$<4||T<4||$>rt-4||T>it-4||Ce(Ce(tt)-8.76)<1.24||Ce(wt)<4.26&&yn(Ce(tt+17.7),Ce(tt+14.6),Ce(tt-13.41),Ce(tt-18.15))<.8)continue;let Lt=lt>=Rs&&lt<Rs+.047,Pt=o(wt*2.65,tt*2.55);if(Lt&&Pt>.08&&f()<(r?.107:.091)){let R=.006+.038*f()**2,W=f()<.63?1:3;for(let ht=0;ht<W;ht++){let _=R/(1+ht*.74);m.push([wt+R*ht*1.13,lt+_*.39,tt-R*ht*1.18,_])}}if(lt<Rs-.025||Pt<-.31)continue;let H=Lt?.15:Tt>.24?.059:.018;if(f()>H*(r?1.13:1)*(.52+Pt))continue;let M=(Lt?.021:.034)+(Lt?.087:.154)*f()**1.81;g.position.set(wt,lt-M*.24,tt),g.rotation.set(.045+.19*f(),-.74+1.2*f(),-.12+.34*f()),g.scale.set(M*(1+f()*.26),(.41+f()*.46)*M,M*(.7+.68*f())),g.updateMatrix(),u.push([g.matrix.clone(),k.clone().multiplyScalar(.73+1.01*f())])}Mt.setAttribute("color",new oe(K,3));let ft=new ee(Mt,c);ft.receiveShadow=!0,ft.castShadow=!0,ft.name="\u5C71\u5DDD\u6D6E\u96D5",n.add(ft);for(let $ of Ol){t(s,N*7.29,.183,$*15.45,8.88,.366,11.1),t(s,N*9.01,.046,$*8.76,5.44,.092,2.82),t(s,N*4.54,.038,$*9.56,3.32,.076,2.87),t(s,N*7.29,.38,$*21,8.9,.32,.17),t(i,N*7.29,.483,$*21.09,8.9,.026,.021),t(s,N*2.937,.345,$*15.47,.16,.357,11.09),t(i,N*2.85,.44,$*15.47,.019,.029,11.11);for(let T=0;T<26;T++){let _t=2.334+T*.383,wt=xf(_t);t(e,N*_t,wt-.116,$*8.76,.379,.232,1.905);for(let tt of Ol)t(s,N*_t,wt-.146,$*8.76+tt*.951,.384,.275,.086),t(i,N*_t,wt-.045,$*8.76+tt*.997,.374,.018,.015),t(i,N*_t,wt+.002,$*8.76+tt*.796,.035,.012,.035,.785)}}t(s,N*9.04,.19,0,5.48,.38,15.46);for(let[$,T]of[[0,15.46],[15.395,11.21],[-15.395,11.21]])t(s,N*11.65,.266,$,.16,.501,T),t(i,N*11.738,.448,$,.026,.031,T);t(s,N*6.25,.338,0,.14,.353,15.47),t(i,N*6.17,.448,0,.028,.031,15.46)}for(let N of Ol)C(N);let B=new co(1),E=B.attributes.position;for(let N=0;N<E.count;N++){let it=E.getX(N),rt=E.getY(N),q=E.getZ(N);E.setXYZ(N,it+.21*rt,yn(.52-.15*q,.19*it+rt)+.21*q,q+.13*it-.11*rt)}B.computeVertexNormals(),B.setAttribute("color",new oe(new Float32Array(3*E.count).fill(1),3));let S=new We(B,c,u.length);u.forEach(([N,it],rt)=>{S.setMatrixAt(rt,N),S.setColorAt(rt,it)}),S.name="\u77F3\u5C51",S.receiveShadow=!0,n.add(S);let I=new wn({color:16777215,roughness:.084,metalness:.97,envMapIntensity:2.4});I.onBeforeCompile=N=>{N.fragmentShader=N.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 r=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
     float lobe=max(0.,dot(r,normalize(vec3(-.21,.85,.43))));
     outgoingLight*=.47+.4*smoothstep(-.44,.16,r.y);
     outgoingLight+=vec3(.28,.289,.291)*smoothstep(.26,.64,r.y);
     outgoingLight+=vec3(2.8,2.14,1.38)*pow(lobe,15.);
     outgoingLight+=vec3(.096,.083,.070)/(1.+80.*r.y*r.y);
     #include <opaque_fragment>
   `)};let P=new We(new Qe(1,r?8:10,r?5:7),I,m.length);m.forEach(([N,it,rt,q],mt)=>{g.position.set(N,it,rt),g.rotation.set(0,f()*3.14,0),g.scale.set(1.21*q,.89*q,q),g.updateMatrix(),P.setMatrixAt(mt,g.matrix)}),P.name="\u6C5E\u73E0",n.add(P);let O=new te;O.setAttribute("position",new Wt(A,3)),O.setAttribute("bank",new Wt(h,2)),O.setAttribute("depthBed",new Wt(l,1)),O.setIndex(d);let w=new Po(O,{textureWidth:r?400:768,textureHeight:r?448:480,multisample:0,shader:CE()});w.rotation.x=-Math.PI/2,w.position.y=Rs,w.name="\u6C5F\u6D77\u955C\u9762";let b=w.material.uniforms;b.micro.value=a;let F=!0,z=w.onBeforeRender,j=new re,G=new re;return w.onBeforeRender=function(N,it,rt,...q){if(it.overrideMaterial||!rt.isPerspectiveCamera||rt.position.y<Rs||rt.isCubeCamera)return;let mt=rt.userData.restProjection||rt.projectionMatrix;!F&&rt.matrixWorld.equals(j)&&mt.equals(G)||(N.extensions.has("EXT_color_buffer_float")||(w.getRenderTarget().texture.type=kn),j.copy(rt.matrixWorld),G.copy(mt),z.call(this,N,it,rt,...q),F=!1)},n.add(w),{bridge:xf,update(N){b.clock.value=N},invalidate(){F=!0}}}function KA(n,t,e,i){let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#140d0a"),s.addColorStop(.24,i),s.addColorStop(.78,i),s.addColorStop(1,"#100a08"),n.fillStyle=s,n.fillRect(0,0,t,e)}function qA(n,t,e){let i=76027,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<7800;a++)n.fillStyle=a%2?"rgba(5,2,2,.031)":"rgba(241,185,112,.025)",n.fillRect(s()*t,s()*e,6+s()**4*t*.45,.53+s()**3*2.3);let r=n.getImageData(0,0,t,e),o=r.data;for(let a=0;a<e;a++)for(let c=0;c<t;c++){let A=4*(a*t+c),l=(s()+s()-.92)*13,h=Math.min(c,t-c,a,e-a),d=.63+.37*Math.min(1,h/(e*.115)),u=s()<(h<5?.17:.006)?s()*.77:1;for(let m=A;m<A+3;m++)o[m]=o[m]*d*u+l}n.putImageData(r,0,0)}function ME(n,t,e){KA(n,t,e,"#241719"),n.save(),n.scale(t/1800,e/648);let i="#903825",s="#ba895b",r="#bd4528",o="#617469",a="#211616",c=(h,d,u=0)=>{let m=new Path2D(h);n.fillStyle=d,n.strokeStyle=d,u?(n.lineWidth=u,n.stroke(m)):n.fill(m)};function A(h,d,u){for(let[m,g]of[[a,u+10],[s,u+4],[a,u],[d,u-5],[a,1.5]])c(h,m,g)}function l(h,d,u,m=1){n.save(),n.translate(h,d),n.scale(u*m,u),A("M-94,48 C-29,43 -31,-79 40,-46 C106,-12 16,62 1,3 C-7,-33 42,-24 29,-3 C20,10 15,-1 19,-7",i,15),c("M-99 45 Q-53 47 -35 -41 Q-52 -8 -109 12 Q-35 -6 -99 45",r),c("M-79 31 Q-52 10 -44 -20",s,2),c("M-76 43 Q-24 20 -19 -15 Q-32 51 -76 43",o),n.restore()}for(let h of[1,-1]){n.save(),n.translate(900,324),n.scale(h,1);for(let d=-1;d<=1;d++){n.save(),n.translate(407,d*184),n.scale(1,d===0?1:.7);for(let u=-2;u<=2;u++)n.save(),n.translate(163*u,0),n.scale(1,u%2?-1:1),c("M-81 0 Q-35 -105 0 -3 Q40 97 81 0",i,6),c("M-83 8 Q-35 -95 0 3 Q40 107 84 8","#995a36",2),n.restore();n.restore()}A("M137 69 C267 181 218 -197 421 -151 C599 -108 566 237 738 133 C814 73 728 -14 677 53 C665 130 763 98 714 65",i,37),A("M132 -96 C342 -284 306 242 534 148 C699 78 676 -224 783 -140 C821 -109 755 -62 751 -103",o,26),A("M323 -102 C308 102 526 124 508 -47 C468 -214 305 16 436 -5 C492 -24 425 -90 419 -46",r,24);for(let d=0;d<4;d++){let u=150-21*d,m=334+9*d;c("M"+m+" "+u+" Q"+(m-41)+" "+(u+37)+" 148 211 Q292 161 "+m+" "+(u-16),d%2?i:s)}l(665,-109,1,-1),l(342,164,.67),l(811,20,.76,-1),l(523,-159,.73),l(534,174,.72,-1),l(295,-141,.76,-1);for(let d=0;d<11;d++)for(let u of[1,-1])n.save(),n.translate(36+d*79,260*u),n.scale(1,u),c("M-40 -22 H18 V7 H-4 V-5 H8 M40 22 H-20 V-6 H-11 V13 H14",s,4),c("M-40 -30 H29 V14 H40",r,6),n.restore();n.restore()}for(let h of[16,29,96,105,543,552,619,632])n.fillStyle=h===96||h===552?r:s,n.fillRect(0,h,1800,4);for(let h of[1,-1]){n.save(),n.translate(h>0?51:1749,324),n.scale(h*.47,.48);for(let d of[-318,-106,106,318])l(0,d,.99);n.restore()}n.restore(),qA(n,t,e)}function wE(n,t,e){KA(n,t,e,"#281e1a"),n.save(),n.scale(t/1600,e/884);function i(r,o,a="#cc9e64",c=2){let A=new Path2D(r);o&&(n.fillStyle=o,n.fill(A)),n.strokeStyle=a,n.lineWidth=c,n.stroke(A)}function s(r,o,a,c,A){n.strokeStyle=c,n.lineWidth=A,n.beginPath(),n.arc(r,o,a,0,2*Math.PI),n.stroke()}for(let r of[1,-1]){n.save(),n.translate(800,442),n.scale(r,r);for(let o=0;o<5;o++)for(let a=0;a<7;a++)n.save(),n.translate(77+o*123,a*91-279),n.scale(.67,a%2?-.73:.75),i("M-83 35 C-9 21 -20 -77 41 -46 C119 -10 40 55 6 9 C-8 -12 24 -34 38 -7 C39 7 19 9 20 -3",null,"#6e321d",6),n.restore();for(let o of[350,363,400,417])n.fillStyle=o===400?"#ae4123":"#ac8554",n.fillRect(-787,o,1574,o===400?11:3);for(let o of[708,748])n.fillStyle="#7e5c3e",n.fillRect(o,-360,4,720);for(let o=0;o<33;o++)n.save(),n.translate(-751+47*o,382),n.scale(1,o%2?-1:1),i("M-22 0 L0 -14 L25 0 L0 14Z","#943721"),i("M-8 0 L0 -7 L8 0 L0 7Z","#2c473f"),n.restore();i("M248 86 C476 373 725 167 610 71 C513 -10 480 146 567 138 C621 137 569 63 559 97 Q594 76 586 147 C572 222 447 220 313 18Z","#792519","#bc7849",5),i("M186 124 C372 413 690 321 669 157 Q583 343 285 95Z","#465044","#af7e4f",4),i("M327 189 Q535 351 669 178",null,"#be6942",5),i("M245 41 C350 -70 537 -321 646 -215 C723 -133 616 -79 588 -124 C675 -175 516 -176 390 -20Z","#7a2b1d","#d09558",4),i("M267 -19 Q631 -329 637 -167",null,"#d59852",5);for(let o=0;o<6;o++)n.save(),n.translate(262,57),n.rotate(-.62+o*.174),i("M0 0 C117 -114 259 -40 367 -130 C287 -20 134 -60 0 35Z",o%2?"#922b19":"#526455","#c9965d",3),i("M35 -2 Q205 -57 318 -98",null,"#301512",5),n.restore();i("M114 88 C106 -10 238 -58 174 -153 Q140 -181 39 -133 C86 -190 137 -202 168 -202 C237 -210 265 -164 242 -79 C227 -8 299 15 372 56 C338 117 208 233 114 88Z","#9a301d","#daaa67",5),i("M192 -127 C176 -11 91 15 151 95 C199 157 332 108 280 38 C242 1 188 22 212 56 C227 76 250 65 240 49",null,"#d79650",7);for(let o=0;o<3;o++)n.save(),n.translate(-18*o,-22*o),n.rotate(.025*o),i("M164 -182 Q236 -289 445 -273 C318 -239 281 -174 226 -180 Q286 -209 353 -249 C263 -215 203 -163 164 -182Z",o===1?"#a24320":"#496052","#bf8654",3),n.restore();s(160,-177,12,"#cbb888",10),s(160,-177,4,"#140d0d",7);for(let o=0;o<5;o++)s(121+23*o,218+18*o,7,"#995632",4);n.restore()}for(let[r,o,a]of[[126,"#201515",15],[117,"#9d6538",8],[104,"#633028",10],[89,"#957241",8],[73,"#c3a269",3],[41,"#ac4825",19],[35,"#9b794a",7],[16,"#998a5a",11]])s(800,442,r,o,a);n.restore(),qA(n,t,e)}function _E(n,t,e){KA(n,t,e,"#281514"),n.save(),n.scale(t/2048,e/256);for(let i of[1,-1]){n.save(),n.translate(1024,0),n.scale(i,1);for(let s=0;s<7;s++){n.save();let r=140*s+57,o=r/1024;n.translate(r,150+78*o*o),n.rotate(.177*o),n.scale(.93-.28*o,1-.71*o*o);let a=new Path2D("M-112 35 C-31 61 -65 -60 12 -53 C100 -41 69 74 5 47 C-43 27 -9 -32 19 -12 C39 3 21 30 10 16");for(let[c,A]of[["#b48d5c",22],["#281b13",18],[s%2?"#526257":"#b14123",14],["#8d5028",2]])n.strokeStyle=c,n.lineWidth=A,n.stroke(a);n.restore()}n.restore()}for(let[i,s,r]of[[16,"#a8773e",5],[27,"#83291a",9],[41,"#a8773e",3]])n.strokeStyle=s,n.lineWidth=r,n.beginPath(),n.moveTo(0,i+211),n.quadraticCurveTo(1024,i-211,2048,i+211),n.stroke();for(let i of[228,240])n.fillStyle="#b8824c",n.fillRect(0,i,2048,4);n.restore(),qA(n,t,e)}function vE(n,t,e){KA(n,t,e,"#581d16"),n.save(),n.scale(t/1024,e/128);for(let i=0;i<16;i++){n.save(),n.translate(i*64,64),n.scale(1,i%2?1:-1),n.beginPath(),n.moveTo(0,-41),n.lineTo(56,0),n.lineTo(0,41),n.lineTo(-56,0),n.closePath(),n.fillStyle=i%2?"#281411":"#341512",n.fill();for(let[s,r]of[["#b68b57",5],["#281511",2]])n.strokeStyle=s,n.lineWidth=r,n.stroke();n.beginPath(),n.moveTo(-9,0),n.lineTo(0,18),n.lineTo(23,0),n.lineTo(0,-18),n.closePath(),n.fillStyle=i%2?"#8b6b42":"#99412b",n.fill(),n.restore()}for(let i of[7,15,112,120])n.fillStyle="#b89163",n.fillRect(0,i,1024,4);n.restore(),qA(n,t,e)}function Lo(n,t,e,i=!1){let s=new ze(n,t,e,56,1,1),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.uv;for(let c=0;c<r.count;c++){let A=r.getX(c),l=r.getZ(c),h=r.getY(c)/t+.5,d=A*2/n;if(r.setY(c,t*h*(1-.82*d*d)),o.getY(c)>.8){let u=3.28*t*d/n,m=1/Math.hypot(u,1);o.setXYZ(c,m*u,m,0),a.setXY(c,.5+l/e,.5+A/n)}Math.abs(o.getZ(c))>.8&&a.setXY(c,.5+A/n,h*(1-.82*d*d))}if(i){let c=s.groups[4].start,A=s.clone();return A.setIndex(new oe(s.index.array.slice(c),1)),s.setIndex(new oe(s.index.array.slice(0,c),1)),[s,A]}return s}function Mf(n,{material:t,paint:e}){let{PI:i,sin:s,cos:r}=Math,o=[-1,1],a=e(1536,576,ME),c=e(1536,864,wE),A=e(1024,128,_E),l=e(768,96,vE),h=t(2496792),d=t(7086358),u=t(9909022),m=t(789258,{},"wood"),g=t(8807490,{},"bronze"),p=t(12687708,{},"gilt"),f=t(9349770,{},"jade"),C=t(4150345,{},"bronze"),B=t(16775407,{map:a}),E=t(16775407,{map:c}),S=t(16775407,{map:A}),I=t(16050646,{map:l},"silk"),P=new An,O=new An;P.name="\u6F06\u6901 \xB7 \u53EF\u5206\u79BB\u62F1\u76D6",O.name="\u6F06\u6901 \xB7 \u5185\u5916\u5C42",n.add(O,P);let w=new Map,b=new Map,F=new fe,z=O;function j(U,Y){return w.has(U)||w.set(U,Y()),w.get(U)}function G(U,Y,at,At,ft,$=0,T=0,_t=0,wt=1,tt=1,lt=1){b.has(U)||b.set(U,[]),F.position.set(at,At,ft),F.rotation.set(T,$,_t,"YXZ"),F.scale.set(wt,tt,lt),F.updateMatrix(),b.get(U).push({g:Y,t:F.matrix.clone()})}function N(){for(let[U,Y]of b){let at=Y.map(({g:$,t:T})=>{let _t=$.clone();return _t.index||_t.setIndex(Array.from({length:_t.attributes.position.count},(wt,tt)=>tt)),_t.applyMatrix4(T)}),At=ji(at),ft=new ee(At,U);ft.castShadow=!0,ft.receiveShadow=!0,z.add(ft)}b.clear()}let it=new ze,rt=new Ne;function q(U,Y,at,At,ft,$,T,_t=0){if(_t){let wt=j(ft+":"+$+":"+T+":"+_t,()=>new yr(ft,$,T,1,_t));G(U,wt,Y,at,At)}else G(U,it,Y,at,At,0,0,0,ft,$,T)}function mt(U,Y,at,At){let[ft,$]=Lo(U,Y,at,!0);G(E,ft,0,At,0),G(S,$,0,At,0)}function Mt(U,Y,at,At,ft,$,T=0){for(let _t of o)q(U,_t*(at-$)/2,Y,0,$,At,ft,T),q(U,0,Y,_t*(ft-$)/2,at-2*$,At,$,T)}let Z=new Qe(1,8,5),K=new Fn(1,1,1,64),ot=new Qe(1,20,12),vt=new Nn(1,.103,10,48),Bt=new Nn(1,.078,6,36);function k(U,Y,at,At,ft){let $=(_t,wt,tt,lt,Tt,Qt,Dt,Lt,Pt=0,H=0)=>G(_t,wt,U+ft*(tt*r(at)+Tt*s(at)),At+ft*lt,Y+ft*(Tt*r(at)-tt*s(at)),at,H,Pt,Qt*ft,Dt*ft,Lt*ft),T=(_t,wt,tt,lt)=>$(_t,K,0,0,wt,tt,lt,tt,0,i/2);T(m,.016,.355,.032),T(g,.036,.332,.037),T(h,.057,.278,.012),T(C,.071,.233,.024),$(g,Bt,0,0,.075,.216,.216,.155),$(p,Bt,0,0,.082,.172,.172,.098),$(C,Bt,0,0,.097,.153,.153,.16),$(p,Bt,0,0,.059,.285,.285,.13);for(let _t=0;_t<16;_t++){let wt=_t*i/8;$(_t%2?g:p,Z,.315*s(wt),.315*r(wt),.06,.018,.018,.011),_t%2?($(g,Z,.235*s(wt),.235*r(wt),.082,.031,.031,.009),$(h,Z,.235*s(wt),.235*r(wt),.087,.02,.02,.009),$(p,Z,.235*s(wt),.235*r(wt),.092,.009,.009,.009)):($(g,Z,.218*s(wt),.218*r(wt),.082,.038,.077,.017,-wt),$(p,Z,.218*s(wt),.218*r(wt),.092,.022,.062,.014,-wt),$(h,Z,.218*s(wt),.218*r(wt),.103,.009,.041,.006,-wt))}$(g,ot,0,0,.085,.155,.155,.062),$(p,Bt,0,0,.128,.116,.116,.063),$(h,Bt,0,0,.136,.095,.095,.102),$(C,ot,0,0,.144,.089,.096,.073),$(f,vt,0,-.176,.189,.171,.183,.218),$(g,Bt,0,-.176,.187,.148,.159,.188),$(p,ot,0,.009,.209,.038,.042,.025)}q(h,0,2.193,0,4.045,.18,7.12,.042),q(m,0,2.276,0,3.835,.075,6.856),Mt(h,3.05,3.88,1.734,6.94,.19,.021);for(let[U,Y,at,At,ft,$,T]of[[g,2.201,4.076,.024,7.152,.145,.009],[d,2.312,4.01,.084,7.045,.19,.013],[m,2.378,3.968,.061,7.025,.153,.009],[p,2.414,3.986,.016,7.042,.158,.006],[u,2.454,3.95,.065,7.006,.139,.014],[d,3.767,3.956,.063,7.018,.123,.014],[p,3.813,3.992,.019,7.052,.145,.007],[m,3.855,4.034,.068,7.122,.218,.015],[h,3.918,4.074,.078,7.154,.366,.023],[g,3.961,4.043,.019,7.123,.051,.008],[d,3.962,3.916,.013,6.988,.094,.004],[p,3.958,3.418,.019,6.49,.037,.005]])Mt(U,Y,at,At,ft,$,T);for(let U of o){G(B,rt,0,3.109,3.472*U,U<0?i:0,0,0,3.82,1.279,1),k(0,U*3.47,U<0?i:0,3.159,1);for(let Y of o)G(B,rt,U*1.942,3.109,Y*1.709,i*U/2,0,0,3.383,1.279,1),k(U*1.94,Y*1.709,i*U/2,3.159,.85);for(let Y of[-1,0,1]){q(g,U*1.953,3.085,Y*3.375,.054,1.457,.129,.011),q(h,U*1.984,3.085,Y*3.375,.014,1.287,.063);for(let at=0;at<5;at++)G(p,Z,U*1.998,2.543+at*.28,Y*3.375,0,0,0,.013,.019,.019)}for(let Y of o){q(g,Y*1.831,3.085,U*3.486,.141,1.449,.056,.012),q(h,Y*1.831,3.085,U*3.517,.066,1.287,.011);for(let at=0;at<5;at++)G(p,Z,Y*1.831,2.543+at*.28,U*3.524,0,0,0,.021,.021,.015);for(let at of o){let At=3.116+at*.546;q(g,Y*1.824,At,U*3.503,.222,.14,.064,.021),q(C,Y*1.824,At,U*3.539,.192,.113,.012,.006);for(let ft of o)G(p,Z,Y*1.824+ft*.063,At,U*3.541,0,0,0,.017,.017,.01);G(g,Z,Y*1.824,At,U*3.544,0,0,0,.027,.027,.016)}}}q(m,0,2.368,0,3.596,.22,6.59);for(let U of o){q(I,U*.971,2.485,0,.389,.014,5.101),q(h,0,2.485,U*2.316,1.483,.019,.597);for(let Y=0;Y<10;Y++){let at=(Y-4.5)*.477,At=s(Y*8.7+U*5.66);G(Y%3?g:f,Z,U*(.97+.021*At),2.527,at,0,0,0,.083,.052,.081),G(p,Bt,U*(.97+.021*At),2.545,at,0,i/2,0,.11,.11,.16)}}Mt(d,3.011,2.694,1.075,5.544,.134,.022);for(let U of o){G(B,rt,0,3.054,U*2.636,U>0?i:0,0,0,2.376,.691,1),G(B,rt,0,3.171,U*3.277,U>0?i:0,0,0,3.432,.931,1);for(let Y of o)G(B,rt,U*1.209,3.054,Y*1.311,-U*i/2,0,0,2.597,.691,1),G(B,rt,U*1.747,3.171,Y*1.636,-U*i/2,0,0,3.21,.931,1)}Mt(g,3.52,2.773,.095,5.606,.19,.018),Mt(h,3.586,2.702,.078,5.57,.128,.013),Mt(p,3.626,2.656,.012,5.524,.036,.004),Mt(d,2.522,3.067,.152,5.949,.191,.017),q(h,0,2.881,0,1.46,.911,3.873,.065),q(I,0,3.227,0,1.491,.179,3.898,.009),q(p,0,3.347,0,1.506,.026,3.915,.01),mt(1.516,.258,3.922,3.36);for(let U of[-1,1]){G(g,Lo(1.543,.271,.135),0,3.359,U*1.385);for(let Y of[-1,1])G(p,Lo(1.557,.278,.014),0,3.359,U*1.385+Y*.062);q(I,U*1.55,2.597,0,.378,.046,5.859,.009);for(let Y=0;Y<10;Y++){let at=(Y-4.5)*.577;G(Y%2?f:g,Bt,U*1.557,2.635,at,.12*Y,i/2,.06,.146,.146,.204),G(p,Z,U*1.557,2.65,at,0,0,0,.052,.041,.052)}}for(let U of[.207,.169,.127,.071])G(U===.169?f:p,Bt,0,3.627,0,0,i/2,0,U,U,.298);G(p,Z,0,3.642,0,0,0,0,.056,.022,.056),N(),z=P,q(m,0,3.991,0,4.059,.054,7.128,.009),q(h,0,4.065,0,4.198,.137,7.294,.037),q(p,0,4.125,0,4.199,.019,7.295,.007),q(I,0,4.184,0,4.145,.118,7.242,.012),q(d,0,4.257,0,4.161,.052,7.266,.014),mt(4.105,.491,7.196,4.28);for(let U of[-1,0,1]){let Y=U*3.29,at=.14;G(h,Lo(4.137,.519,at),0,4.28,Y);for(let At of o){q(g,At*2.073,4.193,Y,.047,.298,at+.015,.018);for(let ft of[-.066,.066])G(p,Z,At*2.104,4.19+ft,Y,0,0,0,.017,.021,.021)}for(let At of o)G(g,Lo(4.15,.531,.024),0,4.28,Y+At*at*.467);for(let At=-8;At<=8;At++){let ft=.237*At;G(p,Z,ft,4.798-.426*(ft/2.068)**2,Y,0,0,0,.025,.022,.025)}}return N(),P}var wf={paving:["slate_floor",5.25,.432,.04,.7,.82,.024,0],stone:["rust_coarse_01",2.85,.78,.02,1.8,.9,.13,0],lacquer:["dark_wood",1.91,.349,.08,2.4,.58,.118,0],wood:["dark_wood",2.43,.48,.025,4,.89,.118,0],bronze:["rust_coarse_01",.91,.39,.76,.81,.79,.13,1],gilt:["rust_coarse_01",.72,.28,.87,.48,.53,.13,.25],jade:["rust_coarse_01",.88,.24,.04,.27,.38,.13,0],silk:["dark_wood",.55,.73,.02,4.3,.49,.118,0],mural:["rust_coarse_01",3.32,.78,.03,1.19,.76,.13,0],clay:["rust_coarse_01",.82,.77,0,1.82,.82,.13,0]},yE=`
 vec3 plane=abs(cross(dFdx(site),dFdy(site)));
 vec2 grain=plane.y>max(plane.x,plane.z)?site.xz:(plane.x>plane.z?site.zy:site.xy);
 if(details.w>0.5 && plane.y<max(plane.x,plane.z) && vertical>.5)grain=grain.yx;
 if(surf.w>.5)grain+=vec2(.18,.043)*sin(grain.yx*1.47+sin(.72*grain));
 grain*=surf.x;
 float fleck=texture2D(pigment,grain).r*surf.y;
 float mottling=texture2D(pigment,grain*.337+vec2(.32,.17)).r*surf.y;
 vec2 polish=texture2D(finish,grain).rg;
 float wear=clamp(.71*fleck+.29*mottling,.19,2.16);
 float oxide=details.z*(1.-smoothstep(.49,.91,wear+.49*(polish.r-.94)));
 diffuseColor.rgb*=1.+(wear-1.)*surf.z;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.054,.145,.106)*(.36+.78*fleck),oxide*.87);
 diffuseColor.rgb*=mix(1.,polish.r,.68);
 // Grain darkened by successive coats of lacquer. Worn patches reveal
 // the warmer base on the long structural members.
 if(details.w>.5){
   float spots=texture2D(finish,grain*2.09+grain.yx*.11).g;
   float rubbed=smoothstep(.688,.748,spots)*smoothstep(.99,1.56,wear);
   float dull=1.-smoothstep(.06,.48,site.y+.12*(mottling-1.));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.059,.024),.43*rubbed+.11*dull);
   polish.g+=.063*rubbed+.08*dull;
 }
 #ifdef USE_COLOR
   // Broken pigment on fired clay, local exposure of the ceramic body.
   if(details.z<.01){
     float loss=.23+.46*smoothstep(1.04,1.71,wear);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.156,.112,.084)*wear,loss);
   }
 #endif
`,IE=`
 vec3 q=abs(site);
 vec3 facing=vec3(site.x<0.?-1.:1.,1.,site.z<0.?-1.:1.);
 vec3 nearest;
 float power;
 if(q.z<9.0 && q.x<8.){
   nearest=vec3(4.02,2.93,q.z<1.71?0.:q.z<4.57?3.42:5.72);
   power=3.8;
 } else if(q.x<8.){
   nearest=vec3(2.46,1.115,clamp(floor(q.z*.25+.5)*4.,12.,36.));
   power=2.9;
 } else if(q.x<17.74){
   nearest=vec3(12.58,2.185,min(32.,floor(q.z*.125+.5)*8.));
   power=11.4;
 } else {
   nearest=vec3(22.9,1.962,floor(q.z*.125)*8.+4.);
   power=8.7;
 }
 if(site.z< -30. && q.x<15.){
   nearest=vec3(q.x<5.25?3.:q.x<8.25?7.5:q.x<11.35?9.:13.7,1.68,33.27);
   power=7.;
 }
 vec3 ray=nearest*facing-site;
 float phase=dot(nearest.xz*facing.xz,vec2(6.21,15.77));
 power*=1.+.051*sin(lampTime*9.54+phase)+.033*sin(lampTime*4.7+phase);
 float height=nearest.y>2.8?1.19:nearest.y/1.115;
 // The broad oil bowl masks direct light on its stem and on the ground
 // directly underneath it. A little bounced light reaches the bronze there.
 float lateral=length(ray.xz);
 float visibility=mix(1.,smoothstep(1.01,2.32,lateral/max(.01,ray.y)),
                       smoothstep(.081,.184,ray.y/height));
 float d2=dot(ray,ray);
 vec3 L=normalize(mat3(viewMatrix)*ray);
 vec3 H=normalize(L+geometryViewDir);
 float nh=saturate(dot(normal,H));
 float nl=saturate(dot(normal,L));
 float a=clamp(roughnessFactor*roughnessFactor+.082/(.4+d2),.095,.92);
 float denom=nh*nh*(a*a-1.)+1.;
 vec3 highlight=material.specularColor*(.105*a*a)/(denom*denom);
 vec3 flux=vec3(1.,.459,.147)*power*(1.-smoothstep(12.,40.,d2))/(.22+d2);
 outgoingLight+=flux*(visibility*nl*(material.diffuseColor+highlight)+(.019+.047*visibility)*diffuseColor.rgb);
 // Local amber bounce on the paving around the stands.
 if(site.y<.08)outgoingLight+=diffuseColor.rgb*vec3(1.05,.38,.102)*exp(-.73*lateral)*smoothstep(.0,.57,lateral);
 outgoingLight*=.65+.35*smoothstep(-.02,.52,site.y);
`;function _f(n,t){if(!n)return{material:(a,c)=>new wn({color:a,...c})};let e=new gr,i=new Map,s=[];function r(a,c,A=!1){let l=document.createElement("canvas");l.width=l.height=1;let h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1,1);let d=new He(l);A&&(d.colorSpace=ye),d.wrapS=d.wrapT=cn,d.anisotropy=4,d.needsUpdate=!0;let u=n(a+".jpg","image/jpeg");return s.push(new Promise(m=>{e.load(u,g=>{d.dispose(),d.source=new Yi(g),d.needsUpdate=!0,m()},void 0,()=>{console.warn("\u7EB9\u7406\u52A0\u8F7D\u5931\u8D25",a),m()})})),d}for(let a of new Set(Object.values(wf).map(c=>c[0]))){let c=a==="slate_floor"?"#2a2a2a":"#606060";i.set(a,{pigment:r(a+"_Diffuse",c,!0),finish:r(a+"_arm","#f09900"),normal:r(a+"_nor_gl","#8080ff")})}function o(a,c={},A="lacquer"){let[l,h,d,u,m,g,p,f]=wf[A],{pigment:C,finish:B,normal:E}=i.get(l),S=new wn({color:a,roughness:d,metalness:u,normalMap:E,normalScale:new Rt(m,m),...c});return S.customProgramCacheKey=()=>"room-pbr",S.onBeforeCompile=I=>{I.uniforms.linearOutput=t.hdr,I.uniforms.roomField=t.grid,I.uniforms.bounce=t.strength,I.uniforms.lampTime=t.time,I.uniforms.pigment={value:C},I.uniforms.finish={value:B},I.uniforms.surf={value:new le(1/h,1/p,g,A==="stone"?1:0)},I.uniforms.details={value:new le(l==="slate_floor"?.126:l==="dark_wood"?.627:.777,A==="paving"?1.07:1.36,f,l==="dark_wood"?1:0)},I.vertexShader=`varying vec3 site;varying float vertical;
`+I.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
       vec4 anchor=vec4(transformed,1.);
       vertical=0.;
       #ifdef USE_INSTANCING
         vertical=step(max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)),length(instanceMatrix[1].xyz));
         anchor=instanceMatrix*anchor;
       #endif
       site=(modelMatrix*anchor).xyz;`),I.fragmentShader=XA+`uniform bool linearOutput; uniform float lampTime; varying vec3 site;varying float vertical; uniform sampler2D pigment,finish; uniform vec4 surf,details;
`+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+yE).replace("#include <roughnessmap_fragment>",`
          float roughnessFactor=clamp(roughness+details.y*(polish.g-details.x)+.23*oxide+.084*(1.-wear),.17,.97);`).replace("#include <metalnessmap_fragment>","float metalnessFactor=metalness*(1.-.81*oxide);").replace("#include <normal_fragment_begin>",ne.normal_fragment_begin.replaceAll("vNormalMapUv","grain")).replace("#include <normal_fragment_maps>",ne.normal_fragment_maps.replaceAll("vNormalMapUv","grain")).replace("#include <envmap_physical_pars_fragment>",ne.envmap_physical_pars_fragment.replace("reflectVec = inverseTransformDirection( reflectVec, viewMatrix );","$&"+Ef)).replace("#include <lights_fragment_end>",mf+`
#include <lights_fragment_end>`).replace("#include <opaque_fragment>",IE+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          // Alpha in the off-screen HDR buffer holds the reflection weight.
          if(linearOutput)gl_FragColor.a=clamp((1.-smoothstep(.22,.72,roughnessFactor))*(.32+.51*metalnessFactor),.0,.92);
       `)},S}return{material:o,loaded:Promise.all(s)}}var vf=XA+`
 varying vec2 vUv;
 uniform sampler2D distances,color;
 uniform vec2 texel,projection,clipPlanes;
 uniform mat4 eye;
 uniform bool air,reflectSurface;
 uniform float seed;
 float depthAt(vec2 p){
   return (clipPlanes.x*clipPlanes.y)/mix(clipPlanes.y,clipPlanes.x,texture(distances,p).r);
 }
 vec3 surfaceAt(vec2 uv){
   return vec3((uv*2.-1.)*projection,-1.)*depthAt(uv);
 }
 vec3 reflection(vec3 p,float strength,float rand){
   if(strength<.026||strength>.94||-p.z>28.)return vec3(0.);
   vec3 a=surfaceAt(vUv+vec2(texel.x,0.))-p;
   vec3 b=p-surfaceAt(vUv-vec2(texel.x,0.));
   vec3 c=surfaceAt(vUv+vec2(0.,texel.y))-p;
   vec3 d=p-surfaceAt(vUv-vec2(0.,texel.y));
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec3 ray=reflect(normalize(p),N);
   float incidence=dot(ray,N);
   if(incidence<.028)return vec3(0.);
   vec3 start=p+N*(.018-.0015*p.z);
   float t=.06,stepSize=.067+.04*rand;
   for(int i=0;i<RAY_STEPS;i++){
     t+=stepSize;
     vec3 s=start+ray*t;
     if(s.z>-.14)break;
     vec2 uv=.5-.5*s.xy/(s.z*projection);
     vec2 edge=min(uv,1.-uv);
     if(min(edge.x,edge.y)<.002)break;
     float err=-s.z-depthAt(uv);
     if(err>0.){
       float lo=t-stepSize,hi=t;
       for(int j=0;j<4;j++){
         float m=(lo+hi)*.5;
         s=start+m*ray;uv=.5-.5*s.xy/(s.z*projection);
         err=-s.z-depthAt(uv);
         if(err<0.)lo=m;else hi=m;
       }
       if(abs(err)<.068+.018*t){
         float fade=smoothstep(.0,.12,min(edge.x,edge.y))*smoothstep(.062,.64,t)*(1.-smoothstep(8.,20.,t));
         float fresnel=.14+1.64*pow(1.-incidence,3.);
         vec3 sampleColor=texture(color,uv).rgb;
         return min(sampleColor,vec3(1.78,.95,.59))*strength*fade*fresnel;
       }
       break;
     }
     stepSize*=1.184;
   }
   return vec3(0.);
 }
 void main(){
   vec3 p=surfaceAt(vUv);
   float rand=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+seed);
   vec3 extra=vec3(0.);
   if(air){
     // Integrate incident lamp energy until the first visible surface. The
     // occluded field contains the shadows of the walls and columns.
     vec3 dir=mat3(eye)*normalize(p);
     float reach=min(62.,length(p)),stepSize=reach/float(AIR_STEPS);
     vec3 scatter=vec3(0.);
     for(int i=0;i<AIR_STEPS;i++){
       float t=(float(i)+rand)*stepSize;
       vec3 pos=eye[3].xyz+dir*t;
       vec4 illumination=texture(roomField,fieldPos(pos)+vec3(0.,6./7.,0.));
       float rho=.33+.67*exp(-.32*max(0.,pos.y-1.));
       scatter+=illumination.rgb*illumination.rgb*(rho*illumination.a*exp(-.049*t));
     }
     extra=scatter*stepSize*vec3(.0042,.0041,.0042);
   }
   if(reflectSurface)extra+=reflection(p,texture(color,vUv).a,rand);
   gl_FragColor=vec4(extra,-p.z);
 }`;var bE=new ws(-1,1,1,-1,0,1),Hl=class extends te{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},SE=new Hl,$i=class{constructor(t){this._mesh=new ee(SE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,bE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var No=`
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,QE=`
 varying vec2 vUv;
 uniform sampler2D color;
 uniform vec2 stepSize;
 uniform bool threshold;
 void main(){
   vec3 c=texture2D(color,vUv).rgb*4.;
   c+=texture2D(color,vUv+stepSize).rgb;
   c+=texture2D(color,vUv-stepSize).rgb;
   c+=texture2D(color,vUv+vec2(-stepSize.x,stepSize.y)).rgb;
   c+=texture2D(color,vUv+vec2(stepSize.x,-stepSize.y)).rgb;
   c*=.125;
   if(threshold)c*=smoothstep(.45,1.7,max(c.r,max(c.g,c.b)));
   gl_FragColor=vec4(min(c,vec3(9.)),1.);
 }`,TE=`
 varying vec2 vUv;
 uniform sampler2D distances;
 uniform float seed;
 uniform vec2 clipPlanes,projection,texel;
 vec3 positionAt(vec2 uv){
   float d=texture2D(distances,uv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   return vec3((uv*2.-1.)*projection,-1.)*z;
 }
 // Reconstruct a foreground normal from the more continuous side of each
 // depth discontinuity. Sample a spiral with a radius in view-space metres.
 float occlusion(vec3 p,float noise){
   vec3 a=positionAt(vUv+vec2(texel.x,0.))-p;
   vec3 b=p-positionAt(vUv-vec2(texel.x,0.));
   vec3 c=positionAt(vUv+vec2(0.,texel.y))-p;
   vec3 d=p-positionAt(vUv-vec2(0.,texel.y));
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec2 dir=vec2(cos(noise*6.283),sin(noise*6.283));
   vec2 reach=.5/projection*min(.29,.78/-p.z);
   float sum=0.;
   for(int i=0;i<SAMPLES;i++){
     float r=(float(i)+.52)/float(SAMPLES);
     vec2 delta=dir*(reach*r*r+texel*1.25);
     vec3 q=positionAt(vUv+floor(delta/texel+.5)*texel)-p;
     float len2=dot(q,q);
     float above=max(0.,(dot(N,q)-.003)*inversesqrt(.00001+len2)-.061);
     sum+=above*(1.-smoothstep(.0,.91,len2));
     dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
   }
   return max(.29,exp(-5.6*sum/float(SAMPLES)));
 }
 void main(){
   vec3 p=positionAt(vUv);
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+seed);
   gl_FragColor=vec4(occlusion(p,noise),-p.z,0.,1.);
 }`,DE=`
 varying vec2 vUv;
 uniform sampler2D color,distances,glow,glowWide,contacts,airLight;
 uniform sampler2D history;
 uniform float memory;
 uniform vec2 clipPlanes;
 void main(){
   float d=texture2D(distances,vUv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   vec2 size=vec2(textureSize(contacts,0));
   vec2 ij=floor(vUv*size);
   float total=.025,weights=.025;
   vec3 reflected=vec3(0.);
   float norm=.001;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 uv=(ij+vec2(float(x),float(y))+.5)/size;
     vec2 sampleAO=texture2D(contacts,uv).rg;
     vec4 atmosphere=texture2D(airLight,uv);
     vec2 offset=(uv-vUv)*size;
     float dz=(z-sampleAO.g)/(.028+.013*z);
     float w=1./(1.+dot(offset,offset)+dz*dz);
     weights+=w;total+=w*sampleAO.r;
     float edge=(z-atmosphere.a)/(.026+.033*z);
     float weight=1./(1.+1.6*dot(offset,offset)+edge*edge);
     reflected+=weight*atmosphere.rgb;norm+=weight;
   }
   float ao=total/weights;
   vec3 c=texture2D(color,vUv).rgb;
   c+=reflected/norm;
   c*=mix(ao,1.,smoothstep(.84,3.,max(c.r,c.g)));
   c+=.133*texture2D(glow,vUv).rgb+.207*texture2D(glowWide,vUv).rgb;
   // A mild cool toe retains detail in the black lacquer and unlit aisles.
   float energy=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(energy),c,.88);
   c*=mix(vec3(.78,.975,1.18),vec3(1.,.99,.992),smoothstep(.0,.38,energy));
   vec2 q=2.*vUv-1.;
   c*=1.-.205*smoothstep(.12,1.82,dot(q,q));
   // Temporal filtering for a stationary eye. Fire remains responsive.
   if(memory>.01){
     vec3 h=texture2D(history,vUv).rgb;
     float light=max(max(c.r,c.g),max(h.r,h.g));
     float keep=mix(memory,.2,smoothstep(.76,2.7,light));
     c=mix(c,h,keep);
   }
   gl_FragColor=vec4(c,1.);
 }`,RE=`
 varying vec2 vUv;
 uniform sampler2D image;
 uniform float clarity;
 void main(){
    vec3 c=texture2D(image,vUv).rgb;
    // Restore small-scale contrast after temporal sampling without
    // producing bright fringes along high-contrast silhouettes.
    vec2 stepSize=1./vec2(textureSize(image,0));
    vec2 x=vec2(stepSize.x,0.),y=vec2(0.,stepSize.y);
    vec3 blur=.25*(texture2D(image,vUv+x).rgb+texture2D(image,vUv-x).rgb+
                   texture2D(image,vUv+y).rgb+texture2D(image,vUv-y).rgb);
    c+=clarity*clamp(c-blur,-.29*c,.28*c);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    gl_FragColor.rgb+=(noise-.5)*.011;
 }`,UE=[[0,0],[.25,-.39],[-.25,.39],[.375,.17],[-.375,-.17],[-.125,.06],[.125,-.28],[0,.22]];function FE(n,t){let{settings:e}=t,i=new je(1,1,{type:En,depthBuffer:!1,minFilter:Ye,magFilter:Ye}),s=new je(1,1,{type:En,depthBuffer:!1}),r=s.clone(),o={image:{value:null},clarity:{value:.2}},a=new $i(new ve({vertexShader:No,fragmentShader:RE,uniforms:o,depthTest:!1,depthWrite:!1})),c=new re,A=new re,l=0,h="",d=-1,u=new Es(1,1,Ei),m=new je(1,1,{type:En,depthTexture:u,samples:n?0:2}),g=[4,8,16].map(()=>new je(1,1,{type:En,depthBuffer:!1})),p={color:{value:null},threshold:{value:!0},stepSize:{value:new Rt}},f=new $i(new ve({vertexShader:No,fragmentShader:QE,uniforms:p,depthTest:!1,depthWrite:!1,toneMapped:!1})),C=new je(1,1,{type:En,depthBuffer:!1,minFilter:Ye,magFilter:Ye}),B={memory:{value:0},history:{value:null},airLight:{value:i.texture},roomField:t.grid,bounce:t.strength,air:{value:!0},reflectSurface:{value:!0},seed:{value:0},eye:{value:new re},contacts:{value:C.texture},color:{value:m.texture},distances:{value:u},glow:{value:g[1].texture},glowWide:{value:g[2].texture},texel:{value:new Rt},clipPlanes:{value:new Rt},projection:{value:new Rt}},E=new $i(new ve({vertexShader:No,fragmentShader:TE,uniforms:B,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{SAMPLES:n?10:16}})),S=new $i(new ve({vertexShader:No,fragmentShader:vf,uniforms:B,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{AIR_STEPS:n?12:26,RAY_STEPS:n?14:24}})),I=new $i(new ve({vertexShader:No,fragmentShader:DE,uniforms:B,toneMapped:!1,depthTest:!1,depthWrite:!1})),P=new Rt;return(O,w,b)=>{O.getDrawingBufferSize(P);let F=e.quality==="fast",z=e.quality==="fine",G=Math.min(F?.78:1,Math.sqrt((F?9e5:z?34e5:n?108e4:236e4)/(P.x*P.y))),N=Math.ceil(P.x*G),it=Math.ceil(P.y*G),rt=[N,it,e.quality,t.active,e.lantern,e.bounce,e.air,e.reflection,b.environment?.id].join("/");w.updateMatrixWorld(),(!w.matrixWorld.equals(c)||!w.projectionMatrix.equals(A)||rt!==h||O.shadowMap.needsUpdate||t.time.value-d>.17)&&(l=0),h=rt,c.copy(w.matrixWorld),A.copy(w.projectionMatrix),d=t.time.value,w.userData.restProjection=A;let q=F?0:l%8,mt=UE[q];B.seed.value=q*.618034,B.eye.value.copy(w.matrixWorld),B.air.value=e.air&&t.active,B.reflectSurface.value=e.reflection&&!F,w.projectionMatrix.elements[8]+=mt[0]*2/N,w.projectionMatrix.elements[9]+=mt[1]*2/it,w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),m.setSize(N,it),O.setRenderTarget(m);try{O.render(b,w)}finally{w.projectionMatrix.copy(A),w.projectionMatrixInverse.copy(A).invert()}let Mt=m;for(let[K,ot]of g.entries())ot.setSize(Math.ceil(N/(4<<K)),Math.ceil(it/(4<<K))),p.threshold.value=K===0,p.color.value=Mt.texture,p.stepSize.value.set(.48/ot.width,.48/ot.height),O.setRenderTarget(ot),f.render(O),Mt=ot;B.clipPlanes.value.set(w.near,w.far),B.projection.value.set(1/w.projectionMatrix.elements[0],1/w.projectionMatrix.elements[5]),B.texel.value.set(1/N,1/it);let Z=F?.4:z?.75:n?.46:.59;if(C.setSize(Math.ceil(N*Z),Math.ceil(it*Z)),O.setRenderTarget(C),E.render(O),i.setSize(C.width,C.height),O.setRenderTarget(i),S.render(O),F&&s.width>1&&s.setSize(1,1),r.setSize(N,it),B.history.value=F||l===0?m.texture:s.texture,B.memory.value=F?0:Math.min(.84,l/(l+1)),O.setRenderTarget(r),I.render(O),o.image.value=r.texture,o.clarity.value=z?.43:F?.2:.31,!F){let K=s;s=r,r=K,l++}O.setRenderTarget(null),a.render(O)}}function yf(n,t,e,i){let s=!1,r,o;return t.then(()=>{s=!0,e.invalidate()}),(a,c)=>{let A=a.extensions.has("EXT_color_buffer_float");if(i.hdr.value=A,s&&!r&&A){let d=new ar(128,{type:En});r=new or(.08,88,d),r.position.set(0,4.93,5.4);let u=n.getObjectByName("\u6C5F\u6D77\u955C\u9762");u.visible=!1;try{r.update(a,n)}finally{u.visible=!0}n.environment=d.texture,n.environmentIntensity=1.08}let l=a.toneMapping,h=a.toneMappingExposure;a.toneMapping=eA,a.toneMappingExposure=1.12*Math.pow(2,i.settings.ev);try{A?(o??=FE(Math.min(innerWidth,innerHeight)<580||navigator.maxTouchPoints>1,i),o(a,c,n)):a.render(n,c)}finally{a.setRenderTarget(null),a.toneMapping=l,a.toneMappingExposure=h}}}var{sin:Ue,cos:Fe,PI:Vl,abs:Oo,pow:zl}=Math,tn=Vl*2,ts=(n,t)=>Math.sign(n)*zl(Oo(n),t);function ti(){let n=[],t=[],e=[];function i(A,l,h,d,u=!1){let m=n.length/3,g=A+(u?0:1);for(let p=0;p<=l;p++)for(let f=0;f<g;f++){let C=h(f/A,p/l,p,f),B=typeof d=="function"?d(f/A,p/l,p,f):d,E=n.length/3,S=E+1===m+(p+1)*g?E+1-g:E+1;n.push(...C),t.push(...typeof B=="number"?[B,B,B]:B),p<l&&(u||f<A)&&e.push(E,S,E+g,S,S+g,E+g)}}function s(A,l,h=12,d=1,u,m=!0){if(i(h,A.length-1,(g,p,f)=>{let[C,B,E,S=0,I=0]=A[f],P=[S+B*ts(Ue(g*tn),d),C,I+E*ts(Fe(g*tn),d)];return u?u(P,g*tn,f):P},(g,p,f)=>{let C=A[f][5]??1;return typeof l=="number"?C*l:l.map(B=>B*C)},!0),m)for(let g of[0,A.length-1]){let[p,f,C,B=0,E=0]=A[g];i(h,1,(S,I)=>[B+I*f*ts(Ue(S*tn),d)*(g?-1:1),p,E+I*C*ts(Fe(S*tn),d)],l,!0)}}function r(A,l,h,d,u,m,g,p=10,f=6,C=0){i(p,f,(B,E)=>{let S=(E-.5)*Vl,I=d*Fe(S)*Ue(B*tn),P=u*Ue(S);return[A+I*Fe(C)-P*Ue(C),l+P*Fe(C)+I*Ue(C),h+m*Fe(S)*Fe(B*tn)]},g,!0)}function o(A,l,h,d=6){let u=A.map(p=>new X(...p)),m=new X(0,0,1),g=u.map((p,f)=>{let C=u[Math.min(f+1,u.length-1)].clone().sub(u[Math.max(f-1,0)]).normalize();Oo(m.dot(C))>.98&&m.set(0,1,0);let B=new X().crossVectors(C,m).normalize(),E=m=new X().crossVectors(B,C).normalize();return[B,E]});i(d,u.length-1,(p,f,C)=>{let B=A[C][3]??l;return u[C].clone().addScaledVector(g[C][0],B*Ue(p*tn)).addScaledVector(g[C][1],B*Fe(p*tn)).toArray()},h,!0)}function a(A,l,h,d,u,m,g){let p=[[0,1,2],[1,2,0],[2,0,1]];for(let f=0;f<3;f++)for(let C of[-1,1])i(1,1,(B,E)=>{let S=[A,l,h],I=[d,u,m],[P,O,w]=p[f];return S[w]+=C*I[w]/2,S[P]+=(B-.5)*C*I[P],S[O]+=(E-.5)*I[O],S},g)}function c(){let A=new te;return A.setAttribute("position",new Wt(n,3)),A.setAttribute("color",new Wt(t,3)),A.setIndex(e),A.computeVertexNormals(),A}return{patch:i,oval:r,loft:s,cord:o,block:a,done:c}}var hi=(n,t)=>Array.from({length:n+1},(e,i)=>t(i/n));function PE({loft:n,oval:t,cord:e,patch:i,block:s},r,o){let a=[.96,1.06,1,.99,1.04,.97,1.023,.997][r],c=[0,1,2,0,1,2,2,2][r];if(n([[1.37,.078,.074],[1.585,.07,.075]],.8,9),n([[1.433,.095,.093],[1.467,.091,.09],[1.481,.09,.091],[1.485,.086,.089],[1.502,.091,.088],[1.515,.082,.081]],.51,12),o){n([[1.537,.031,.044,.051,.73],[1.545,.045,.058,.05,.88],[1.556,.059,.073,.041,1],[1.565,.065,.077,.033,1],[1.582,.074,.093,.018,.94],[1.602,.082,.099,.011,.96],[1.624,.088,.098,.009,1.04],[1.637,.091,.1,.006,.92],[1.651,.091,.102,0,.76],[1.66,.09,.104,0,.9],[1.67,.089,.106,0,1.03],[1.686,.089,.105],[1.706,.09,.104],[1.73,.086,.1],[1.76,.071,.079],[1.78,.032,.042]].map(([h,d,u,m,g])=>[h,d*a,u,0,m,g]),1,40,.86,([h,d,u],m,g)=>{if(Fe(m)>0){let p=Oo(h);u+=Math.exp(-(((p-.046)/.024)**2))*([0,0,0,0,0,0,.006,.002,-.005,-.004,.002][g]||0),u+=Math.exp(-((h/.03)**2))*([0,0,.001,.001,.003,.003][g]||0)}return[h,d,u]}),n([[1.601,.006,.007,0,.118,.44],[1.607,.015,.014,0,.118],[1.613,.014,.019,0,.119],[1.628,.011,.015,0,.113],[1.65,.009,.01,0,.105],[1.673,.012,.007,0,.1]],1,12);for(let h of[-1,1]){let d=(p,f,C=.101)=>[h*p*a,f,C];t(...d(.09,1.624,.002),.014,.031,.021,.92,10,7,-h*.21),t(...d(.097,1.626,.013),.008,.019,.011,.48,8,6),t(...d(.097,1.62,.018),.007,.01,.008,.92,8,5),e([[h*.093*a,1.602,.012,.0035],[h*.102*a,1.623,.021,.003],[h*.104*a,1.644,.016,.004],[h*.097*a,1.651,.006,.003],[h*.091*a,1.65,-.004,.002]],.004,1.02),t(h*.012,1.609,.119,.008,.008,.009,.89),t(h*.009,1.604,.124,.004,.0024,.004,.24,8,5);let u=(.035+.0014*Ue(r*1.74))*a,m=1.649+(r%2?0:.002),g=(p,f,C,B=0)=>[h*(u+p*.02),m+f+C*(1-p*p)+p*(r%3===1?.001:.003),.098-.0085*p+.0015*(1-p*p)+B];i(10,4,(p,f)=>g(2*p-1,0,.0054*(f*2-1),.0015*Ue(f*Vl)),.88),t(h*u,m,.101,.0047,.0049,.0019,.3,12,6),e(hi(10,p=>g(2*p-1,0,.0053,7e-4)),.00165,.22),e(hi(10,p=>g(2*p-1,.0017,.006,5e-4)),.0024,.98),e(hi(10,p=>g(2*p-1,-5e-4,-.005,-1e-4)),.0017,.73),e(hi(10,p=>g(2*p-1,.0045,.007,0)),.001,.48),e(hi(9,p=>[h*(.012+.055*p)*a,1.665+(.005+.003*Fe(r*4))*Ue(p*2.75)+(r%2?.001:-.002),.107-.026*zl(p,1.65),.0045-.004*p*p]),.003,.32),c!==2&&e(hi(10,p=>[h*(.002+.04*p),1.598-(c===1?.013:.006)*zl(p,1.5),.117-.012*p,.002+.004*Ue(p*3.6)]),.003,.3)}for(let h of[-1,1])e(hi(12,d=>{let u=d*2-1;return[u*.026,1.583+h*.0026*(1-u*u)+.002*u*u,.116-.005*u*u,.001+.0027*(1-u*u)]}),.002,.83);e(hi(12,h=>[.052*(h-.5),1.583+.006*(h-.5)**2,.117-.021*(h-.5)**2]),9e-4,.27),c===1&&e([[0,1.568,.112,.006],[0,1.547,.11,.011],[0,1.521,.096,.001]],.004,.33)}else{n([[1.54,.053,.064,0,.029],[1.59,.085,.095,0,.011],[1.698,.093,.103],[1.765,.069,.079]],.98,8,.8),t(0,1.642,.108,.012,.03,.021,.93,5,3);for(let l of[-1,1])t(.037*l,1.648,.099,.024,.005,.007,.36,6,3,l*.07),t(.034*l,1.661,.103,.026,.004,.006,.26,6,3,l*.06),t(.089*l,1.626,.001,.017,.029,.019,.92,6,4),c!==2&&t(.019*l,1.591,.111,.021,.004,.005,.24,6,3,-.19*l);t(0,1.578,.119,.019,.003,.005,.32,5,3)}let A=(l,h)=>[.102*a*ts(Ue(l),.84)*Fe(h*1.55),1.668+.129*Ue(h*1.57)+(.067*Fe(l)-.01)*(1-h),.117*ts(Fe(l),.84)*Fe(h*1.55)-.006];if(r!==4&&i(o?36:8,o?9:3,(l,h)=>A(l*tn,h),.46,!0),o&&r!==4)for(let l=0;l<32;l++)e(hi(8,h=>A(l*tn/32+h*.4,h)),.00265,.71,4);if(r===4){n([[1.687,.1,.115],[1.714,.101,.117],[1.724,.103,.118],[1.78,.088,.105,0,-.015],[1.805,.078,.092,0,-.039]],.41,14,.63),n([[1.692,.101,.117],[1.7,.105,.12],[1.706,.101,.119]],.57,14,.63,null,!1),s(0,1.825,-.088,.12,.078,.06,.43);for(let l of[-1,1])e([[l*.08,1.72,.035],[l*.092,1.63,.045],[l*.071,1.558,.039],[0,1.53,.079]],.005,.53)}else{let l=r===3||r===7?0:r===6?.039:-.045,h=r===3||r===7?-.084:-.013;if(t(l,1.782,h,.039,.047,.045,.5,o?14:7,o?9:4,.25),t(l-.009,1.815,h-.002,.033,.03,.035,.46),o)for(let d=-3;d<=3;d++)e(hi(14,u=>[l-.006+.037*Fe(u*tn),1.813+.028*Ue(u*tn),h+d*.008]),.0036,.56,4),Oo(d)<2&&e(hi(14,u=>[l+.039*Fe(u*tn),1.793+d*.005,h+.044*Ue(u*tn)]),.003,.7,4)}}function Yl(n,t){let e=ti(),{loft:i,oval:s,block:r,cord:o,patch:a}=e,c=n>1&&n<6,A=n%3,l=t?16:7;r(0,.026,0,.42,.052,.382,.48);for(let u of[-1,1]){let m=u*.115,g=.027*u*(n%2?1:-1);if(i([[.053,.057,.148,m,g+.036],[.083,.059,.147,m,g+.04],[.11,.05,.134,m,g+.042],[.157,.054,.082,m,g]],.69,l,.68,([p,f,C])=>[p+u*.12*(C-g),f+.034*Math.max(0,(C-g-.14)/.045)**2,C]),i([[.111,.052,.065,m,g],[.243,.068,.074,m,g],[.393,.072,.078,m,g],[.5,.064,.067,m,g],[.533,.089,.087,m,g],[.641,.09,.093,m,g]],.68,l),t)for(let p=0;p<6;p++){let f=.168+p*.054,C=.064+.01*Ue(p*.6);i([[f,C,C+.004,m,g],[f+.009,C+.001,C+.006,m,g]],.88,l,1,([B,E,S])=>[B,E+.11*(B-m),S],!1)}}if(i([[.574,.237,.17,0,0,.62],[.593,.235,.17],[.722,.209,.153],[.88,.205,.14],[1.085,.18,.12],[1.32,.216,.142],[1.398,.218,.116],[1.422,.204,.112],[1.481,.092,.086]],.82,l*2,.83,([u,m,g],p)=>[u,m+.013*Fe(p),g+Ue(p*14)*.005*Math.max(0,1.2-m)]),t){o([[-.213,.586,.068],[-.149,.687,.141],[-.102,.821,.143],[-.097,.984,.131],[-.117,1.13,.118]],.009,.63);for(let u=0;u<5;u++)o([[.14,.789-u*.04,.111,.002],[.047,.832-u*.02,.151,.007],[0,.854-u*.02,.145,.001]],.007,.94)}if(o([[.085,1.456,-.011],[.082,1.444,.079],[.01,1.384,.137],[-.106,1.3,.137],[-.173,1.239,.104],[-.198,1.204,.061]],.028,.63,8),o([[-.092,1.453,-.01],[-.069,1.448,.087],[.006,1.378,.15],[.038,1.348,.136,.013],[.051,1.33,.108,.001]],.025,.88,8),!c)i([[.993,.196,.138],[1.061,.194,.135]],.46,l,.8),r(.055,1.023,.137,.074,.061,.021,.86);else if(i([[.83,.235,.169],[.985,.213,.15],[1.15,.212,.147],[1.325,.236,.166],[1.398,.198,.123],[1.414,.111,.107]],.52,l,.78),t){let m=(g,p,f=0)=>{let C=(g-.5)*tn/24,B=.826+.077*p,E=Oo(p-3.5)/3.5;return[(.209+.025*E+f)*ts(Ue(C),.78),B+.019*Fe(C*2)*p/7,(.15+.018*E+f)*ts(Fe(C),.8)]};for(let g=0;g<7;g++)for(let p=0;p<24;p++){let f=(B,E)=>m(p+B*.951,g+E*.95,.004+.007*E),C=.83+.065*Ue(p*57+g*33);a(2,2,f,(B,E)=>C*(.81+.28*E));for(let B of[0,1])a(2,1,(E,S)=>m(p+E*.951,g+B*.95,(.004+.007*B)*S),.69);if(p<=4||p>=20)for(let B of[.2,.77])s(...f(B,.72),.0037,.0048,.0037,1.02,4,3)}for(let g of[-1,1]){o([[g*.126,1.315,.134],[g*.127,1.385,.12],[g*.126,1.427,.073],[g*.14,1.427,-.04],[g*.14,1.364,-.118]],.017,.86);for(let p=0;p<3;p++)i([[1.214+.064*p,.091,.115,g*.222,0],[1.267+.064*p,.08,.111,g*.214,0],[1.292+.064*p,.06,.09,g*.201,0],[1.301+.064*p,.04,.071,g*.189,0]],.77+.12*(p%2),12,.91)}}for(let u of[-1,1]){let m=A===0?u<0?.04:.336:A===1?u>0?.05:.362:.253,g=m<.1?.775:A===1?1.161:1.016;n===6&&(m=u>0?.264:.279,g=u>0?.919:1.085),n===7&&(m=u<0?.072:.29,g=u<0?.758:1.233);let p=u*(m<.1?.262:A===2?.058:n===6?.074:.167),f=u*.219,C=u*.26;if(o([[u*.16,1.384,-.011,.07],[f,1.339,0,.092],[C,1.11,.01,.077],[C,1.041,.043,.083],[(p+C)/2,(1.011+g)/2,m*.433,.079],[p,g,m*.82,.077]],.08,.83,l),t){for(let I=0;I<3;I++)o([[f,1.178-.044*I,.033,.004],[u*.324,1.209-.044*I,.023,.012],[u*.29,1.134-.04*I,-.041,.003]],.009,.92);let S=[p,g,m*.82];o([[(p+C)*.5,(1.011+g)/2,m*.433,.081],S],.08,.71,l),o([S,[p,m<.1?g-.016:g,m*.89,.07],[p,m<.1?g-.019:g,m*.886,.043]],.079,.45,l)}let B=g-(m<.1?.079:0),E=m<.1?m:m+.018;if(o([[p,g,m*.72,.056],[p,m<.1?g-.045:g,m*.934,.045],[p,B,E,.042]],.045,.91,t?10:5),s(p,B,E,.046,.062,.057,.98,l,t?7:4),t){for(let S=0;S<4;S++)s(p-u*.011,B-.031+S*.021,E+.032,.034,.012,.028,.89,9,5);s(p-u*.038,B+.025,E+.017,.018,.033,.021,.91,9,5,u*.32)}}PE(e,n,t);let h=e.done(),d=h.attributes.position;for(let u=0;u<d.count;u++){let m=d.getX(u),g=d.getY(u),p=d.getZ(u);if(g<1.48)continue;let f=Math.min(1,(g-1.48)/.061);d.setXYZ(u,m*(1+f*(.046*Ue(n*1.9)+.044*Fe(n*1.4)*Math.max(0,(1.68-g)/.14))),g+f*((g-1.67)*.058*Ue(n*2.91)-.006),p+f*Math.max(0,(1.636-g)/.086)*.007*Fe(n*2.734))}return h}function If(){let n=ti(),{loft:t,patch:e,cord:i,oval:s}=n;function r(a,c){e(22,a.length-1,(A,l,h)=>{let[d,u,m,g]=a[h];return[m*Ue(A*tn),u-g*Fe(A*tn),d]},c,!0)}r([[-.89,1.116,.01,.033],[-.853,1.09,.132,.152],[-.782,1.085,.197,.206],[-.66,1.078,.226,.242],[-.55,1.064,.231,.243],[-.416,1.045,.232,.24],[-.265,1.018,.25,.267],[-.113,1.012,.274,.292],[.075,1.015,.271,.286],[.225,1.025,.241,.274],[.379,1.035,.224,.26],[.46,1.035,.186,.208],[.513,1.045,.11,.134],[.535,1.069,.01,.01]],.93),t([[1.044,.189,.23,0,.293],[1.168,.201,.302,0,.29],[1.234,.182,.298,0,.31],[1.334,.15,.257,0,.376],[1.451,.119,.198,0,.465],[1.54,.102,.157,0,.56],[1.619,.084,.117,0,.628],[1.657,.05,.06,0,.646]],.97,20);let o=[[0,1.286,.01,.044],[0,1.36,.116,.044],[0,1.458,.217,.041],[0,1.558,.344,.038],[0,1.64,.458,.037],[0,1.66,.604,.042],[0,1.655,.728,.031],[0,1.605,.796,.016]];i(o,.04,.55,12);for(let a=0;a<o.length-1;a++)for(let c=0;c<8;c++){let[A,l,h,d]=o[a],u=o[a+1],m=l+(u[1]-l)*c/8,g=h+(u[2]-h)*c/8;for(let p of[-1,1])i([[p*d,m-.026,g+.036,.005],[p*(d+.002),m,g,.004],[p*d*.6,m+.035,g-.016,.002]],.003,.64,4)}for(let a of[-1,1]){let c=a*.151;for(let A of[!0,!1]){let l=A?.314:-.65;t((A?[[.003,.056,.072,.024],[.043,.049,.056,.018],[.066,.041,.048,.006],[.128,.038,.04,-.018],[.16,.043,.047,-.02],[.195,.031,.036,-.016],[.39,.031,.043,-.025],[.439,.046,.054,-.021],[.49,.046,.049,-.024],[.531,.04,.046,-.032],[.671,.057,.067,-.055],[.771,.075,.084,-.065],[.864,.091,.114,-.037],[.968,.096,.14,-.006],[1.061,.089,.12,-.008],[1.16,.048,.064,-.078]]:[[.003,.056,.071,.005],[.054,.048,.06,-.003],[.123,.036,.048,-.034],[.161,.043,.049,-.044],[.225,.032,.039,-.037],[.376,.035,.045,-.039],[.463,.045,.06,-.058],[.514,.053,.074,-.053],[.619,.067,.086,-.012],[.724,.075,.123,.075],[.827,.082,.145,.074],[.924,.097,.176,.008],[1.044,.097,.193,-.015],[1.184,.076,.147,-.026],[1.254,.045,.091,-.042]]).map(([d,u,m,g])=>[d,u,m,c,l+g,d<.06?.47:.84]),1,14)}}r([[.491,1.491,.01,.03],[.554,1.486,.088,.098],[.652,1.5,.126,.139],[.736,1.501,.119,.132],[.791,1.486,.104,.117],[.847,1.451,.092,.103],[.954,1.39,.071,.086],[1.016,1.363,.078,.087],[1.067,1.345,.081,.078],[1.108,1.332,.061,.054],[1.12,1.332,.005,.014]],.99),s(0,1.289,1.02,.076,.048,.091,.88,15,10);for(let a of[-1,1])s(a*.079,1.468,.681,.059,.093,.106,.96,15,9),s(a*.096,1.531,.777,.026,.024,.034,.52,14,8),s(a*.107,1.534,.782,.018,.017,.019,.87,12,8),i([[a*.117,1.519,.734],[a*.126,1.553,.766],[a*.112,1.553,.803],[a*.085,1.536,.855]],.009,1,8),t([[1.58,.039,.048,a*.062,.65],[1.629,.041,.043,a*.078,.646],[1.687,.024,.03,a*.094,.66],[1.732,.003,.005,a*.099,.681]],.88,12),s(a*.087,1.666,.691,.016,.042,.008,.36,12,6,-a*.2),s(a*.063,1.363,1.072,.027,.032,.028,.94),s(a*.073,1.363,1.088,.013,.021,.013,.31),i([[a*.064,1.313,.995],[a*.079,1.309,1.053],[a*.057,1.302,1.099],[0,1.303,1.117]],.005,.26);i([[0,1.232,-.773,.062],[0,1.177,-.902,.065],[0,1.109,-.934,.049],[0,1.059,-.942,.061],[0,.931,-.951,.053],[0,.813,-.958,.027],[0,.796,-.96,.001]],.04,.65,14);for(let a=-3;a<=3;a++)i([[a*.011,1.051,-.991,.006],[a*.014,.959,-.991,.005],[a*.007,.838,-.979,.004]],.006,.72);return n.done()}function bf(n){let t=ti(),{loft:e,block:i,oval:s,cord:r}=t,o=n<2||n>=6;for(let a of[-1,1]){e([[.051,.063,.128,a*.116,.035],[.14,.055,.068,a*.114],[.604,.078,.083,a*.115]],.61,5);let c=n%3===0?a>0:n%3===1?a<0:!0;r([[a*.173,1.378,0],[a*.245,1.268,0],[a*.271,1.008,.032],[a*.178,c?1.076:.714,c?.365:.022,.045]],.083,.76,5)}return e([[.574,.237,.167,0,0,.62],[.841,.213,.162],[1.01,.193,.14],[1.342,.217,.152],[1.447,.118,.096]],o?.84:.77,7,.76),o&&e([[.994,.198,.146],[1.061,.193,.141]],.43,7,.75,null,!1),e([[1.429,.077,.072],[1.525,.076,.071],[1.561,.069,.09,0,.022,1.9],[1.68,.096,.113,0,.006,2.2],[1.764,.078,.092]],.49,7,.75),s(-.038,1.789,-.008,.044,.051,.044,.52,5,3),n===4&&i(0,1.773,-.038,.18,.133,.207,.5),t.done()}var{sin:Yt,cos:ae,PI:en,abs:es,pow:Wl}=Math,ei=(n,t=1)=>new Gt(n).multiplyScalar(t).toArray(),ZA=(n,t)=>Array.from({length:n+1},(e,i)=>t(i/n)),Xt=(n,t)=>Math.exp(-(n*n)/(t*t)),Us=n=>Math.max(0,Math.min(1,n)),In=(n,t)=>n.map(e=>e*t);function LE(n){let{loft:t,patch:e,cord:i,oval:s,done:r}=ti(),o=ei([5069656,8408121,5657685,6836806][n]),a=ei([3359810,6896176,4013120,5584171][n]),c=ei(8679778),A=ei(2959657),l=ei(8996913),h=ei(11830366),d=ei([11438192,12031612,12620925,11240815][n]),u=ei(8476997),m=ei(4470319);t([[.001,.194,.16,0,.014],[.022,.194,.16,0,.014],[.029,.188,.151,0,.014]],c,16,.23);for(let k of[-1,1]){let U=k*.088,Y=([at,At,ft])=>[at+k*.101*ft,At,ft];t([[.03,.066,.143,U,.028],[.048,.065,.141,U,.028],[.051,.062,.139,U,.028]],A,12,.33,Y),t([[.05,.062,.139,U,.029],[.083,.064,.138,U,.028],[.101,.064,.098,U,-.009],[.122,.057,.08,U,-.014]],c,12,.5,Y);for(let at=0;at<4;at++)i([[U-.046,.093,.077+at*.017],[U,.101-at*.003,.087+at*.017],[U+.05,.094,.077+at*.017]],.0025,A,5);t([[.092,.071,.077,U,-.015,.69],[.12,.071,.077,U,-.015],[.243,.083,.092,U,-.025],[.383,.087,.097,U,-.022],[.47,.084,.09,U,-.012],[.669,.082,.099,U,0,.65]],ei(4408386),14,.69,([at,At,ft],$)=>[at,At+.009*Yt($+1),ft-.004*ae(5*$+At*4)])}let g=[[.472,.209,.18,-.01],[.479,.212,.181,-.011],[.507,.209,.18,-.01],[.541,.207,.177,-.007],[.625,.202,.172,0],[.712,.19,.163,0],[.786,.177,.153,0],[.876,.161,.146,.007],[.91,.153,.14,.01],[.943,.151,.136,.01],[1.012,.163,.136,.016],[1.096,.167,.14,.018],[1.132,.17,.139,.018],[1.17,.174,.138,.019],[1.238,.18,.135,.016],[1.291,.184,.131,.015],[1.335,.185,.125,.012],[1.381,.183,.115,.009],[1.404,.18,.107,.005],[1.44,.151,.092,0],[1.477,.079,.079,0]],p=([k,U,Y],at)=>{let At=Us((1-U)*1.83),ft=.48*n,$=Yt(12*at+3*U+ft)+.58*Yt(15*at-2*U-ft)+.33*ae(8*at-5*U+n),T=At*(.008*$+.003*ae(16*at+3*U)),_t=Xt(U-1.23,.186)*Us(ae(at)*2),wt=Yt((U-k*.96)*51+ft+4*k*k)+.46*Yt((U-k*1.26)*88-3*ft);return[k+T*Yt(at),U+At*(.041*ae(at)+.009*Yt(3*at+ft)),Y+T*ae(at)+.008*_t*wt]};t(g.map(([k,U,Y,at])=>[k,U,Y,0,at,.98-.31*Xt(k-.914,.13)-.2*Xt(k-.477,.02)]),o,36,.82,p,!1);for(let[k,U,Y]of[[.469,.017,A],[.486,.009,l],[.507,.004,h]])t([[k,.213,.183,0,-.01],[k+U,.213,.183,0,-.01]],Y,36,.82,p,!1);t([[.47,.213,.183,0,-.01],[.473,.196,.164,0,-.01],[.574,.175,.151,0,-.01]],A,36,.82,p,!1),t([[.897,.166,.148,0,.011],[.903,.169,.15,0,.011],[.939,.167,.149,0,.011],[.945,.164,.147,0,.011]],A,20,.76,null,!1);for(let k of[-.017,.027])i([[-.163,.927,k],[-.188,.848,k],[-.195,.784,k]],.005,A);t([[.676,.015,.031,-.208],[.69,.022,.045,-.207],[.789,.019,.038,-.199],[.797,.018,.038,-.194]],ei(6111283),10,.49),t([[.774,.021,.041,-.201],[.783,.021,.041,-.2]],A,10,.49,null,!1);let f=ei(6378050);i([[-.153,.928,.061,.009],[-.184,.835,.079,.012],[-.202,.729,.094,.012],[-.211,.64,.11,.006]],.011,f,7),i([[-.177,.853,.075],[-.192,.846,.085],[-.201,.847,.04]],.004,A,5);let C=[0,.071,.12,.17,.218,.29,.35,.43,.488,.549,.58,.626,.687,.724,.728,.751,.756,.773,.779,.822,.879,.889,.901,.913,.919,.949,.956,.988,1];for(let k of[-1,1]){t([[.916,.044,.053,.165,.138],[.936,.073,.071,.178,.107],[.963,.084,.089,.183,.092],[1.047,.078,.092,.188,.061],[1.081,.086,.087,.187,.042],[1.139,.074,.081,.185,.023],[1.257,.074,.073,.179,.007],[1.361,.061,.078,.167,-.001],[1.419,.056,.072,.149,.001],[1.439,.043,.059,.117,.004],[1.454,.014,.032,.096,.006],[1.448,.002,.008,.085,.006]].map(([at,At,ft,$,T])=>[at,At,ft,k*$,T]),o,16,.95,([at,At,ft],$)=>{let T=.009*Yt(4*$+17*At+n)*Xt(At-1.138,.116);return[at+T*Yt($),At+.013*ae($)+.006*Yt(2*$+4*At),ft+T*ae($)]},!1);let Y=(at,At)=>ae(At*(20+n)+2*Yt(at+.5*k)+.6*Yt(4*at+5*At+n))+.29*ae(34*At-3*Yt(at));e(16,C.length-1,(at,At,ft)=>{let $=C[ft],T=at*2*en,_t=.078+.02*$+(1-$**4)*(.005*Y(T,$)+.004*ae(T*3+$*5))+.002*k*$,wt=.186*(1-$)+.011*k*$-.005*$**9,tt=.105+(.092+.008*Yt(1.9*n))*Yt($*en/2),lt=.994-.091*Yt(2.28*$)+.018*Yt(2.3*n)+k*(1-$)*.012*ae(n),Tt=.78*(1-$);return[k*(wt+Yt(Tt)*_t*ae(T)),lt+Yt(T)*_t*(1.12+.042*ae(5*T+$*11)),tt+ae(Tt)*_t*ae(T)]},(at,At,ft)=>{let $=C[ft],T=$<.726?o:$>.952||$>.752&&$<.775?l:$>.89&&$<.915?h:a;return In(T,.86+.156*Y(at*2*en,$)+.066*Yt(en*$)-.13*Xt($-.99,.055))},!0)}let B=(k,U)=>{let Y=1;for(;Y<g.length-1&&g[Y][0]<U;)Y++;let at=g[Y-1],At=g[Y],ft=Us((U-at[0])/(At[0]-at[0])),$=_t=>at[_t]+(At[_t]-at[_t])*ft,T=Math.asin(Math.sign(k)*Us(es(k)/$(1))**(1/.82));return p([k,U,$(3)+$(2)*ae(T)**.82],T)[2]};for(let k of[-1,1]){let U=[-.5,-.38,-.34,-.3,-.235,.22,.28,.41,.5],Y=[A,A,h,h,l,l,A,A,a];e(U.length-1,k>0?16:7,(at,At,ft,$)=>{let T=1-At,_t=k*(.071-.218*Wl(T*(k>0?1:.393),1.16))+.048*U[$]+.003*Yt(n+11*T),wt=1.458-T*(k>0?.415:.154),tt=B(_t,wt)+(k>0?.009:.003)+.005*ae(en*U[$])-(k>0?.018:.008)*Xt(T-1,.058);return[_t,wt,tt]},(at,At,ft,$)=>Y[$])}t([[1.423,.075,.077],[1.573,.064,.073,0,.024]],d,16);let E=([k,U,Y],at)=>[k,U-.023*ae(at)+.01*Yt(2*at+n*.12),Y+.004*Yt(4*at)];t([[1.421,.091,.089,0,.007,.83],[1.453,.104,.101,0,.018],[1.479,.106,.104,0,.023],[1.502,.101,.099,0,.021],[1.519,.086,.082,0,.021,.79],[1.526,.077,.075,0,.021,.68],[1.523,.063,.066,0,.021,.61],[1.505,.052,.055,0,.018,.54]],a,19,.87,E,!1),t([[1.446,.108,.106,0,.018],[1.455,.108,.106,0,.019]],l,19,.87,E,!1);let S=[1.015,.95,.992,1.042][n],I=[1.03,.94,.9,1.09][n],P=[1.08,.98,.9,1.04][n],O=[.84,1.03,.71,1.11][n],w=[2,4,-1,3][n],b=[.5,-.9,1.4,-.2][n],F=(k,U,Y)=>[.001*k,.001*U,.001*Y],z=[[1509,24,111,42],[1514,35,127,27],[1521,45,135,15],[1528,55,137,2],[1536,61,135,-13],[1544,66,132,-26],[1554,70,135,-43],[1568,74,135,-56],[1580,78,132,-67],[1591,81,129,-72],[1604,84,126,-76],[1615,85,124,-78],[1630,84,125,-79],[1641,83,127,-78],[1656,83,126,-76],[1678,82,124,-72],[1698,79,119,-65],[1719,70,108,-59],[1737,53,93,-43],[1751,13,51,6]];function j(k){let U=1;for(;U<z.length-1&&z[U][0]<k;)U++;let Y=z[U-1],at=z[U],At=Us((k-Y[0])/(at[0]-Y[0])),ft=$=>Y[$]+(at[$]-Y[$])*At;return[ft(1)*S*(1+(I-1)*Xt(k-1546,40)),ft(2)+w*Xt(k-1526,18),ft(3)]}let G=1616+[1,0,1,-1][n],N=[34,33,34,36][n],it=1556+[0,1,2,-1][n],rt=k=>it+[2,-1,2,-2][n]*(k/26)**2+.91*Xt(es(k)-6,4)+.65*Yt(k*.132+n);function q(k,U,Y=j(U)){let[at,At,ft]=Y,$=es(k),T=Math.min(1,$/at),_t=$-N,wt=U-G,tt=$-19-.46*(1578-U),lt=7*Xt($-47,21)*Xt(U-1598,15);lt-=3.7*Xt($-46,13)*Xt(U-1564,19),lt+=4.6*Xt($-13,19)*Xt(U-1564,20),lt-=2.5*Xt(tt,3.9)*Xt(U-1566,n===2?8:17),lt+=7.1*O*Xt(_t,27)*Xt(wt-17+.07*_t,8),lt-=7.3*O*Xt(_t,21)*Xt(wt,8.7),lt-=1.8*Xt(_t,16)*Xt(wt+10+.09*_t,2.6),lt+=2.3*Xt(_t,13)*Xt(wt+8,5),lt+=P*(17.6*Xt($,10)*Xt(U-1604,27)+15.1*Xt($,11)*Xt(U-1589,8.6)+12*Xt($-12,7)*Xt(U-1586,6.8)-3.8*Xt($-19,4)*Xt(U-1587,7)),lt+=1.4*(Xt($-4,3)-Xt($,3))*Xt(U-1570,7);let Tt=U-rt(k);lt+=(4.4*Xt(Tt-3,3.7)+5.7*Xt(Tt+3.6,3.6)-1.8*Xt(Tt,1.4))*Xt($,19),lt-=2.7*Xt($-24,4)*Xt(Tt,5),lt+=1.7*Xt($,19)*Xt(U-1531,9);let Qt=Math.sqrt(Math.max(0,1-T**2.48));return(At+ft)*.5+((At-ft)*.5+lt)*Qt}let mt=[1509,1514,1521,1528,1536,1544,1549,1552,1555,1557,1559,1562,1565,1570,1576,1580,1583,1586,1589,1592,1595,1599,1603,1607,1610,1613,1616,1619,1622,1626,1630,1635,1641,1651,1663,1678,1698,1719,1737,1751],Mt=34,Z;e(Mt+8,mt.length-1,(k,U,Y,at)=>{let At=mt[Y],ft=j(At),[$,T,_t]=ft;if(at>Mt){let Dt=en*(at-Mt)/8;return Z=In(d,.75),F($*ae(Dt),At,(T+_t)*.5-(T-_t)*.5*Yt(Dt))}let wt=2*at/Mt-1,tt=$*wt*(.76+.24*wt*wt),lt=es(tt),Tt=.32*Xt(lt-N,22)*Xt(At-G,8)+.31*Xt(lt,19)*Xt(At-1579,4)+.19*Xt(lt,22)*Xt(At-1546,4)+.16*Xt(lt-22,6)*Xt(At-1568,13),Qt=Xt(At-rt(tt),4)*Xt(lt,21);return Z=d.map((Dt,Lt)=>Dt*(1-Tt)*(.94+.06*Xt(At-1598,17))*(1-(Lt?.33:.12)*Qt)),F(tt,At,q(tt,At,ft))},()=>Z,!0);for(let k of[-1,1]){let U=[17,16.6,17.5,16.2][n],Y=[4.1,4.8,5.1,3.9][n],at=(At,ft=0,$=0,T=0)=>{let _t=k*(N+U*At),wt=1-At*At,tt=G+[1.2,2.1,2.3,.55][n]*At+ft*wt+$+k*.43;return F(_t,tt,q(_t,tt)+wt*(3.95-es(ft)*.44)+T)};e(12,4,(At,ft)=>at(k*(2*At-1),-3.4+ft*(3.4+Y),0,.48),(At,ft)=>In(d,.84+.07*Yt(ft*en))),e(7,4,(At,ft)=>{let $=(At-.5)*9.2+b,T=k*$/U;return at(T,(ft*2-1)*3.48*Math.sqrt(Math.max(.12,1-(2*At-1)**2)),0,1.51)},In(m,.73));for(let[At,ft,$,T,_t]of[[Y,.22,1,1.24,In(u,.69)],[Y,1.7,.37,1.58,d],[Y,4.1,.09,.69,In(u,.92)],[-3.4,-.23,.73,1.06,In(d,.82)]])i(ZA(9,wt=>[...at(wt*2-1,At,ft,$),T*.001*(.43+.57*Yt(wt*en))]),.001,_t,4);s(k*.084*S,1.595,.024,.014,.03,.017,d,9,6,-k*.21),s(k*.093*S,1.598,.034,.008,.018,.008,u,8,5,-k*.17),i(ZA(9,At=>{let ft=3.88*At-1.32;return F(k*S*(91+8*ae(ft)+3*Yt(ft)),1597+24*Yt(ft),36+5*ae(ft))}),.0027,d,5),i(ZA(6,At=>F(k*(6+10*At),1582+1.8*Yt(At*en),q(6+10*At,1582+1.8*Yt(At*en))+.6)),.0015,In(u,.74),5),e(11,3,(At,ft)=>{let $=k>0?At:1-At,T=k*(12+53*$),_t=1632+6*Yt($*en*.97)-[4,2,6,3][n]*$+(ft-.5)*(4.8+3*Yt(5*$))+.8*Yt(6*$+n+k);return F(T,_t,q(T,_t)+.45+1.75*Yt(ft*en))},(At,ft)=>In(m,1.61+.64*ae(At*9)+2.2*es(ft-.5))),n!==2&&e(12,5,(At,ft)=>{let $=k>0?At:1-At,T=k*(1+[34,32,31,39][n]*$),_t=1571-[10,7,5,18][n]*Wl($,1.65)+(ft-.5)*(5+5*Yt(4.1*$))+.43*Yt(16*ft);return F(T,_t,q(T,_t)+.51+1.5*Yt(en*ft)+.39*ae(17*ft))},(At,ft)=>In(m,1.4+.33*Yt(17*ft)+1.1*es(ft-.5)))}i(ZA(16,k=>{let U=(k-.5)*48,Y=rt(U);return[...F(U,Y,q(U,Y)+1.3),5e-4+65e-5*Yt(en*k)]}),.001,In(u,.67),5),(n===0||n===3)&&e(10,7,(k,U)=>{let Y=1500+39*U,at=(k*2-1)*(3+U*(n===0?13:20));return F(at,Y,q(at,Math.max(Y,1515))+.58+2*Yt(en*U)+.46*ae(30*k)-Math.max(0,1515-Y)*.38)},(k,U)=>In(m,1.2+.63*Yt(31*k)+U*.65)),e(30,5,(k,U)=>{let Y=2*en*k,at=ae(Y),At=1606+62*at+4*ae(3*Y+n),ft=At+(1696-At)*U,$=j(ft),[T,_t,wt]=$,tt=T*Yt(Y),lt=at>0?q(tt,ft,$):(_t+wt)*.5+(_t-wt)*at*.5,Tt=1.017+.032*Yt(U*en)+.011*Yt(Y*15+U*4);return F(tt*Tt,ft,(lt-20)*Tt+20)},(k,U)=>In(m,1.12+.27*ae(87*k+4*U)),!0);let K=([k,U,Y],at)=>[k*S,U-.008*Yt(at)**2+.004*ae(at),Y];t([[1.679,.093,.113,0,.019],[1.682,.094,.114,0,.019],[1.695,.094,.115,0,.019],[1.698,.092,.113,0,.019],[1.724,.087,.109,0,.013],[1.743,.073,.098,0,.001],[1.752,.049,.089,0,-.007],[1.754,.001,.001,0,-.008]],A,20,.9,K,!1),t([[1.681,.095,.115,0,.019],[1.686,.095,.116,0,.019]],In(m,1.3),20,.9,K,!1);for(let k of[-1,1]){let U=[.26,.32,.28,.35][n],Y=([At,ft,$])=>[At,ft+Math.max(0,.046-$)*U,$];t([[1.732,.022,.094,.024*k,-.006],[1.758,.022,.114,.024*k,-.017],[1.779,.02,.121,.024*k,-.029],[1.782,.02,.119,.024*k,-.029]],m,14,.44,Y,!1);for(let At of[!0,!1])e(14,1,(ft,$)=>{let T=ft*2*en,_t=wt=>Math.sign(wt)*Wl(es(wt),.44)*$;return Y([.024*k+(At?.02:.022)*_t(Yt(T)),At?1.782:1.732,(At?-.029:-.006)+(At?.119:.094)*_t(ae(T))])},m,!0);let at=[[1684,61],[1652,60],[1626,61],[1604,62],[1581,65],[1558,73],[1543,80],[1530,87],[1521,94],[1514,99]].map(([At,ft])=>{let $=j(At),T=0,_t=$[0];for(let wt=0;wt<9;wt++){let tt=(T+_t)*.5;q(tt,At,$)>ft?T=tt:_t=tt}return F(k*(T+(At>1645?4.6:2.1)),At,ft)});i([...at,F(k*17,1507,105),F(0,1505,107)],.0042,A,6)}let ot=r(),vt=ot.attributes.position,Bt=ot.attributes.color;for(let k=0;k<vt.count;k++){let U=vt.getY(k),Y=vt.getX(k),at=vt.getZ(k),At=Yt(24*Y+16*U+n)*Yt(32*U-17*at)+.41*Yt(Y*72-U*84+at*71),ft=Us(.082+.087*At+.03*ae(15*at+n)),$=(_t,wt)=>_t*(1-ft)+c[wt]*ft;Bt.setXYZ(k,$(Bt.getX(k),0),$(Bt.getY(k),1),$(Bt.getZ(k),2));let T=Us((U-1.474)/.057);if(T>0){let _t=T*[.116,.07,.135,.091][n],wt=T*[-.097,.078,-.027,.113][n],tt=U-1.51+T*(U-1.628)*[.012,.046,-.028,-.011][n],lt=at*ae(_t)+tt*Yt(_t),Tt=[.016,-.032,.025,.019][n]*T;Y+=Tt*tt,vt.setXYZ(k,Y*ae(wt)+lt*Yt(wt),1.51+tt*ae(_t)-at*Yt(_t)-Y*Tt,lt*ae(wt)-Y*Yt(wt))}else U>.18&&vt.setXYZ(k,Y+.005*(U-.88)*Yt(n)+.0017*At,U,at+.0016*At)}return ot.computeVertexNormals(),ot}function Sf(n,t,e){let i=new fe,s=[],r=Array.from({length:8},()=>[]);t.forEach((o,a)=>{let c=Math.floor(a/8),A=Math.floor(a/2)%4,l=t.length<=4?a:(A*3+a%2*2+c)%4;r[l+(o[1]<0?4:0)].push(o)});for(let o=0;o<r.length;o++){let a=o%4,c=r[o];if(!c.length)continue;s[a]??=LE(a);let A=new We(s[a],e,c.length);A.name="\u957F\u51A0\u8896\u624B\u4FD1 "+(a+1),A.castShadow=A.receiveShadow=!0,c.forEach(([l,h,d=0,u=0],m)=>{let g=2.66*m+1.23*o;i.position.set(l,u,h),i.rotation.y=d+.043*Yt(g),i.scale.set(.974+.043*Yt(g),.99+.021*Yt(9*m+4*a),1+.028*ae(g)),i.updateMatrix(),A.setMatrixAt(m,i.matrix),A.setColorAt(m,new Gt(.951+.11*ae(g),.959+.091*Yt(g+1),.937+.082*ae(g*.39)))}),n.add(A)}}var Xl=new Map;function NE(n){let t=n!=="swan",e=n==="craneUp",{sin:i,cos:s,PI:r}=Math,o=[],a=11639141,c=6721920,A=4478030,l=13805655,h=12236695,d=2895661;function u(F,z){F.deleteAttribute("uv");let j=new Gt(z),G=F.attributes.position.count,N=new Float32Array(G*3);for(let it=0;it<G;it++)j.toArray(N,it*3);F.setAttribute("color",new oe(N,3)),o.push(F)}function m(F,z,j,G,N,it,rt,q=0,mt=0){u(new Qe(1,12,8).scale(N,it,rt).rotateX(q).rotateY(mt).translate(z,j,G),F)}function g(F,z,j=.004,G=10){let N=new Ln(z.map(it=>new X(...it)));u(new xs(N,G,j,6,!1),F)}function p(F,z,j=16,G=(z.length-1)*3){let N=new Ln(z.map(([Mt,Z,K,ot,vt])=>new X(vt||0,Z,Mt))),it=new Ln(z.map(([Mt,Z,K,ot],vt)=>new X(K,ot,vt*.1))),rt=[],q=[];for(let Mt=0;Mt<=G;Mt++){let Z=Mt/G,K=N.getPoint(Z),ot=it.getPoint(Z),vt=N.getTangent(Z),Bt=vt.clone().cross(new X(1,0,0)).normalize(),k=Bt.clone().cross(vt);for(let U=0;U<j;U++){let Y=2*r*U/j;if(rt.push(...K.clone().addScaledVector(k,s(Y)*ot.x).addScaledVector(Bt,i(Y)*ot.y).toArray()),Mt){let at=(Mt-1)*j+U,At=(Mt-1)*j+(U+1)%j;q.push(at,At,At+j,at,At+j,at+j)}}}let mt=new te;mt.setAttribute("position",new Wt(rt,3)),mt.setIndex(q),mt.computeVertexNormals(),u(mt,F)}let f=t?.62:.234;p(h,[[-.347,f+.046,.004,.002],[-.294,f+.049,.084,.032],[-.212,f+.028,.117,.083],[-.108,f+.01,.133,.121],[.028,f,.146,.135],[.162,f-.01,.13,.126],[.222,f-.012,.102,.089],[.265,f,.035,.05],[.274,f,.004,.005]],22);for(let F of[-1,1]){m(a,F*.102,f+.025,-.031,.057,.098,.211,.09,-F*.106);for(let G=0;G<7;G++){let N=G/6,it=t?.156*N:.045*N,rt=-.373+.112*N,q=f+.047-.073*N;p(G%2?A:c,[[.074-.065*N,q+.019,.012,.009,.137*F],[-.095,q+.021,.022,.033,.14*F],[-.228,q+.017,.019,.031,(.106+N*.023)*F],[rt+.017,q-.74*it,.012,.021,(.04+.057*N)*F],[rt,q-it,.002,.002,(.04+.057*N)*F]],8,11),g(G%2?a:h,[[F*.153,q+.018,.042],[F*.161,q+.019,-.08],[(.126+.022*N)*F,q+.015,-.22],[(.053+.057*N)*F,q-.695*it,rt+.025]],.0026,8)}for(let G=0;G<4;G++)for(let N=0;N<6;N++){let it=.127-.062*G+.016*(N%2),rt=.077-.025*N,q=F*(.166-.035*(it/.175)**2-.024*(rt/.081)**2);m(N%2?a:h,q,f+rt,it,.011,.018,.044,.11-.084*N,-F*it*.92)}let z=F*.066,j=.018*F;m(c,z,f-.103,j,.039,.066,.048),p(A,[[j+.015,f-.1,.016,.016,z],[j-.028,f*.51,.012,.013,z],[j-.03,f*.46,.015,.014,z],[j+.012,.046,.009,.009,z],[j+.018,.022,.014,.012,z]],10,14),m(a,z,f*.48,j-.03,.014,.018,.015);for(let G of[-1,0,1])g(a,[[z,.023,j+.016],[z+.024*G,.019,j+.06],[z+.05*G,.013,j+.127-.031*Math.abs(G)]],.006,6);t||m(c,z,.015,j+.067,.053,.005,.07),g(a,[[z,.023,j+.019],[z,.02,j-.018],[z+.018*F,.017,j-.046]],.005);for(let G=0;G<2;G++)u(new ze(.295,.014,.018).translate(0,.007,F*.142).rotateY(r/4+G*r/2).translate(0,0,.05),A);g(c,[[F*.185,.009,.05],[F*.107,.008,.05],[F*.046,.009,.049],[.001*F,.009,.05]],.009),g(c,[[0,.01,.05+F*.194],[0,.009,.05+F*.083],[0,.009,.05]],.009);for(let G=0;G<2;G++){let N=Array.from({length:16},(it,rt)=>{let q=rt*.51,mt=.059-rt*.0031;return[F*(.056+s(q)*mt),.009,.043+(G-.5)*.095+mt*i(q)]});g(c,N,.008,18)}}p(h,t?e?[[.13,.61,.094,.078],[.255,.649,.058,.06],[.316,.746,.042,.041],[.277,.882,.036,.032],[.24,1.025,.032,.029],[.287,1.153,.025,.029],[.323,1.195,.029,.032]]:[[.116,.621,.089,.084],[.259,.646,.06,.064],[.369,.675,.046,.047],[.465,.62,.037,.04],[.508,.481,.03,.034],[.502,.338,.027,.032],[.479,.224,.025,.027],[.497,.166,.025,.03]]:[[.151,.205,.086,.079],[.269,.271,.046,.049],[.335,.353,.034,.037],[.396,.337,.029,.032],[.438,.248,.029,.026],[.448,.134,.024,.027],[.455,.083,.027,.025]],18,32);let B=e?1.218:t?.158:.095,E=e?.334:t?.5:.459,S=e?.2:t?-.89:-.696,I=(F,z=0,j=0)=>[j,B+i(S)*F+s(S)*z,E+s(S)*F-i(S)*z];m(t?A:h,...I(0),.04,.042,.067,-S),t&&m(10045748,...I(.006,.033),.025,.011,.036,-S);for(let F of[-1,1])m(l,...I(.019,.011,F*.036),.006,.011,.012,-S),m(1250834,...I(.019,.011,F*.041),.004,.0075,.0075),m(h,...I(.021,.014,F*.045),.0015,.0015,.0015),g(a,[I(-.038,.003,.031*F),I(.005,.022,.033*F),I(.036,.022,.028*F)],.003);let P=t?.187:.132,O=(F,z,j,G)=>{let[N,it,rt]=I(F,z);return[rt,it,j,G,N]};p(t?l:a,[O(.028,0,.029,.022),O(.057,0,.024,.018),O(P-.018,-.005,t?.006:.017,.008),O(P,-.006,.002,.002)],12);for(let F of[-1,1])g(d,[I(.045,-.005,F*.027),I(.085,-.004,F*(t?.019:.021)),I(P-.013,-.006,F*(t?.006:.015))],.0018,6);t&&!e&&g(a,[I(.176,.03),I(.183,.005),I(.18,-.018),I(.163,-.028)],.004);let w=ji(o);w.computeBoundingBox();let b=w.boundingBox;return e||w.scale(1,(t?.775:.395)/(b.max.y-b.min.y),(t?1.01:.915)/(b.max.z-b.min.z)),w.computeBoundingBox(),w.translate(0,-w.boundingBox.min.y,0),w}function Qf(n,t,e,i,s,r,o,a){Xl.has(t)||Xl.set(t,NE(t));let c=new ee(Xl.get(t),a);return c.position.set(e,i,s),c.rotation.y=r,c.scale.setScalar(o),c.castShadow=!0,c.receiveShadow=!0,n.add(c),c}function Tf(n,t){let e=new Mn,i=Math.PI,{sin:s,cos:r,abs:o,pow:a,max:c,min:A}=Math,l=212,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;e.background=new Gt(1055527),e.fog=new Ti(2175296,.019);let d=new Map,u=new Map,m=new fe;function g(v,D,J,Q,V,nt=1,pt=1,It=1,Ct=0,Ut=0,zt=0){d.has(D)||d.set(D,new Map);let Jt=d.get(D);Jt.has(v)||Jt.set(v,[]),m.position.set(J,Q,V),m.rotation.set(zt,Ct,Ut,"YXZ"),m.scale.set(nt,pt,It),m.updateMatrix(),Jt.get(v).push(m.matrix.clone())}let p=new ze;function f(v,D,J,Q,V,nt,pt,It=0){g(p,v,D,J,Q,V,nt,pt,It)}function C(v,D,J,Q,V,nt,pt,It=.017){let Ct=[V,nt,pt,It].join("/");u.has(Ct)||u.set(Ct,new yr(V,nt,pt,1,It)),g(u.get(Ct),v,D,J,Q)}function B(v,D,J,Q,V,nt,pt,It=24){let Ct="c"+(V/nt).toFixed(3)+"_"+It;u.has(Ct)||u.set(Ct,new Fn(V/nt,1,1,It)),g(u.get(Ct),v,D,J,Q,nt,pt,nt)}let E=new Qe(1,16,12),S=(v,D,J,Q,V)=>g(E,v,D,J,Q,V,V,V),I=gf(t),{material:P,loaded:O}=_f(n,I);function w(v,D,J){if(!n)return new He;let Q=document.createElement("canvas");Q.width=v,Q.height=D;let V=Q.getContext("2d");J(V,v,D);let nt=new Ai(Q);return nt.colorSpace=ye,nt.wrapS=nt.wrapT=cn,nt.anisotropy=8,nt}let b=w(1024,128,(v,D,J)=>{v.fillStyle="#591911",v.fillRect(0,0,D,J),v.fillStyle="#180e0d",v.fillRect(0,12,D,J-24),v.strokeStyle="#edbc63",v.lineWidth=4;for(let Q of[4,15,113,124])v.beginPath(),v.moveTo(0,Q),v.lineTo(1024,Q),v.stroke();for(let Q=0;Q<8;Q++){v.save(),v.translate(128*Q,0);for(let V=0;V<2;V++)v.save(),V&&(v.translate(128,128),v.rotate(i)),v.strokeStyle="#e0a04b",v.lineWidth=5,v.beginPath(),v.moveTo(0,25),v.lineTo(82,25),v.lineTo(82,39),v.lineTo(18,39),v.lineTo(18,88),v.lineTo(49,88),v.lineTo(49,54),v.lineTo(34,54),v.lineTo(34,71),v.stroke(),v.restore();v.fillStyle="#96a986",v.beginPath(),v.moveTo(64,45),v.lineTo(72,64),v.lineTo(64,83),v.lineTo(56,64),v.fill(),v.restore()}}),F=P(5461591,{},"paving"),z=P(3154203),j=P(7811362),G=P(7759449,{},"stone"),N=P(14920793,{},"gilt"),it=P(9876897,{},"jade"),rt=P(9864292,{},"bronze"),q=P(2170656,{},"wood"),mt=P(15258550,{map:b,metalness:.29}),Mt=P(2368548,{},"stone"),Z=[-1,1],K=new nn({color:new Gt(8,3.25,.46)}),ot={value:0};K.onBeforeCompile=v=>{v.uniforms.clock=ot,v.vertexShader=`uniform float clock; varying float tip;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     tip=position.y*3.97;
     float phase=dot(instanceMatrix[3].xz,vec2(6.21,15.77));
     transformed.x+=tip*tip*(.027*sin(4.7*clock+phase)+.011*sin(10.6*clock+phase));
     transformed.y*=1.+tip*.078*sin(9.54*clock+phase);
   `),v.fragmentShader=`varying float tip;
`+v.fragmentShader.replace("#include <opaque_fragment>",`
     outgoingLight*=mix(vec3(1.72,2.01,3.3),vec3(.41,.19,.02),tip);
     #include <opaque_fragment>
   `)};let vt=w(128,128,v=>{let D=v.createRadialGradient(64,64,0,64,64,64);for(let[J,Q]of[[0,.85],[.28,.71],[.55,.37],[.81,.079],[1,0]])D.addColorStop(J,"rgba(0,0,0,"+Q+")");v.fillStyle=D,v.fillRect(0,0,128,128)}),Bt=new nn({map:vt,transparent:!0,depthWrite:!1,fog:!1,opacity:.78}),k=new Ne(1,1).rotateX(-i/2);function U(v,D,J,Q){g(k,Bt,v,D,J,Q,1,Q)}let Y=new mn(16771020,.8);Y.position.set(-10,29,14),Y.castShadow=!0,Y.shadow.mapSize.setScalar(innerWidth<720?1024:2048),Object.assign(Y.shadow.camera,{left:-27,right:27,top:38,bottom:-38,near:.5,far:72}),Y.shadow.camera.updateProjectionMatrix(),Y.shadow.bias=-24e-5,Y.shadow.normalBias=.021,e.add(Y,new Gn(12179194,12814947,.84));function at(v,D,J,Q,V,nt){let pt=new Ki(Q,V,nt,1.72);pt.position.set(v,D,J),e.add(pt)}at(-2.7,8.8,4,16766101,73,20),at(3.9,7.3,-5.2,16761220,54,20),at(0,11,18,9483217,81,28),at(0,11,-18,9483217,81,28),f(F,0,-.19,0,50,.36,80);let At=[-36,-28,-20,-12,-4,4,12,20,28,36];for(let v of Z){f(G,v*25.35,7.4,0,.75,15,80),f(G,0,7.4,40.3*v,50,15,.65);for(let D of At){f(z,v*24.8,5,D,.22,8.6,7.8);for(let J=0;J<18;J++)f(j,v*24.65,5,D-3.6+J*.423,.19,8.6,.085);for(let J of[1,3,7,9])f(N,v*24.54,J,D,.09,.068,7.9);f(j,v*24.51,6,D+3.91,.5,12,.5)}for(let D=-22;D<=22;D+=4){f(z,D,6,v*39.9,3.98,12,.38),f(j,D+1.94,6,v*39.65,.22,12,.33);for(let J=0;J<9;J++)f(rt,D-1.62+.405*J,7,v*39.68,.12,8,.1);for(let J of[1.1,3.1,7,10.9])f(N,D,J,v*39.52,4,.09,.16)}for(let D of[-32,-24,-16,-8,0,8,16,24,32]){let J=13.95*v;U(J,-.004,D,5.03),B(G,J,.27,D,1.14,1.31,.56,8),B(z,J,.84,D,.94,1.03,.69,12),B(j,J,6.05,D,.61,.79,9.99,36);for(let[Q,V,nt]of[[.51,1.18,.09],[.62,1.08,.1],[.77,1.027,.055],[1.035,.957,.041],[1.24,.902,.043],[2.58,.854,.032],[8.91,.74,.053],[10.48,.755,.2]])B(Q<.67?G:Q===.77?rt:z,J,Q,D,V,V+.014,nt,32);for(let Q of[1.12,1.38,2.7,8.8,9.86,10.54])B(N,J,Q,D,.885-Q*.017,.885-Q*.017,.09);for(let Q of[2,9.42])B(mt,J,Q,D,.854-Q*.017,.854-Q*.017,1.04);for(let Q=0;Q<4;Q++){let V=2.3+Q*1.4;C(Q%2?z:j,J,10.77+Q*.65,D,V,.54,1.34),C(Q%2?j:z,J,11+Q*.65,D,1.34,.53,V);for(let nt of Z)f(mt,J+nt*(V*.5-.38),11.1+Q*.65,D,.78,.3,1.42),f(N,J,11.32+Q*.65,D+nt*(V*.5-.37),1.4,.08,.84)}C(z,19.8*v,11.78,D,11,.62,.61)}for(let D of At)f(mt,13.82*v,13.28,D,.45,.62,8);f(j,14.02*v,14.15,0,1.35,.84,80),f(z,19.15*v,13.91,0,11.75,1.6,80);for(let D of[13.65,14.55])f(N,13.31*v,D,0,.12,.105,80);for(let D=-39;D<40;D+=2)f(G,19.3*v,12.94,D,11.1,.35,.38);for(let D of[2.1,2.33,2.64])f(D===2.33?j:N,v*D,.008,0,D===2.33?.33:.04,.025,79)}pf(e,{material:P,paint:w,add:g,box:f,tube:B,bead:S,black:z,red:j,gold:N,copper:rt,trim:mt});let ft=w(128,128,v=>{let D=v.createRadialGradient(64,64,0,64,64,64);for(let[J,Q]of[[0,"#ffefba"],[.04,"#ffce6eeb"],[.17,"#ff981150"],[.48,"#ed65061c"],[1,"#fe620000"]])D.addColorStop(J,Q);v.fillStyle=D,v.fillRect(0,0,128,128)}),$=[],T=new Wi([[.002,0],[.258,0],[.266,.025],[.263,.045],[.202,.056],[.198,.08],[.145,.092],[.086,.164],[.056,.196],[.052,.27],[.034,.63],[.052,.735],[.106,.8],[.151,.836],[.235,.865],[.271,.91],[.288,.982],[.303,1.01],[.301,1.033],[.277,1.042],[.245,.953],[.156,.925],[.001,.915]].map(v=>new Rt(...v)),32),_t=new Nn(1,.033,7,36),wt=new Wi([[.001,0],[.026,.02],[.041,.054],[.036,.11],[.018,.16],[.011,.194],[.001,.252]].map(v=>new Rt(...v)),12),tt=wt.attributes.position;for(let v=0;v<tt.count;v++)tt.setX(v,tt.getX(v)+.027*Math.pow(tt.getY(v)*4,2));function lt(v,D,J=0,Q=1){g(T,rt,v,J,D,Q,Q,Q),U(v,J+.024,D,1.08*Q);for(let[V,nt]of[[.256,.046],[.092,.162],[.071,.259],[.066,.686],[.235,.875],[.3,1.028]]){let pt=V*Q;g(_t,N,v,J+Q*nt,D,pt,pt,pt,0,0,i/2)}B(q,v,J+.958*Q,D,.242*Q,.23*Q,.018*Q),B(Mt,v,J+1.002*Q,D,.014*Q,.02*Q,.089*Q),g(wt,K,v,J+1.026*Q,D,Q,Q,Q,v*.6+D),$.push([v,J+1.125*Q,D,Q*2.75])}for(let v of Z){for(let D=-36;D<=36;D+=4)o(D)>=12&&lt(2.46*v,D);for(let D=-32;D<=32;D+=8)lt(v*12.58,D,0,1.96);for(let D=-36;D<=36;D+=8)lt(v*22.9,D,0,1.76)}for(let v=0;v<4;v++){C(v%2?z:G,0,.19+v*.4,0,11.6-.66*v,.4,14.4-.6*v);let D=v%2?mt:N,J=11.63-.66*v,Q=14.43-.6*v,V=v%2?.087:.027;for(let nt of Z)f(D,nt*J/2,.31+v*.4,0,.065,V,Q),f(D,0,.31+v*.4,nt*Q/2,J,V,.068)}for(let v of Z)for(let D=0;D<10;D++)C(z,0,.08+D*.16,v*(10.13-D*.428),4.42,.16,.46),f(N,0,.151+D*.16,v*(10.333-D*.428),4.45,.021,.042);for(let v of Z)for(let D of[-5.72,-3.42,0,3.42,5.72])lt(4.02*v,D,1.6,1.19);for(let v=0;v<4;v++)C(v%2?j:z,0,1.662+v*.145,0,5.17-.32*v,.15,8.64-.35*v);let Tt=uf({material:P,add:g,box:f,black:z,copper:rt}),Qt=new Nn(.257,.057,10,36),Dt=w(1536,448,(v,D,J)=>{v.fillStyle="#1b1619",v.fillRect(0,0,D,J);let Q=["#743320","#a34828","#c9924e","#d6ac63","#5a7965"];for(let V=0;V<132;V++){let nt=h()*D,pt=32+h()*(J-55);v.strokeStyle=Q[V%5],v.lineWidth=1+h()*3,v.beginPath(),v.moveTo(nt-36,pt),v.bezierCurveTo(nt+34,pt,nt+38,pt-42,nt+5,pt-35),v.bezierCurveTo(nt-15,pt-30,nt+4,pt-8,nt+11,pt-27),v.stroke()}for(let V=0;V<3;V++){v.beginPath(),v.moveTo(0,J);for(let nt=0;nt<=D;nt+=6)v.lineTo(nt,J-112+V*37+Math.sin(nt*.019+V)*46+Math.sin(nt*.031)*17+h()*11);v.lineTo(D,J),v.fillStyle=["#80663a","#672311","#171a15"][V],v.fill(),v.strokeStyle="#f6cf79",v.lineWidth=3,v.stroke()}for(let V of[0,1,2]){v.save(),v.translate(238+V*516,205+18*s(V)),V===1&&v.scale(-1,1),v.lineWidth=7,v.fillStyle=["#923218","#30625b","#923218"][V],v.strokeStyle="#ddad61",v.beginPath(),v.moveTo(46,-30),v.bezierCurveTo(29,-56,87,-133,71,-141),v.bezierCurveTo(82,-163,117,-148,146,-132),v.lineTo(98,-127),v.bezierCurveTo(60,-88,123,-66,94,-17),v.bezierCurveTo(52,43,11,42,-43,6),v.bezierCurveTo(-129,-57,-185,88,-227,66),v.bezierCurveTo(-125,34,-152,-76,-17,-32),v.closePath(),v.fill(),v.stroke();for(let nt=0;nt<5;nt++){let pt=function(It){return 85-It*30};v.beginPath(),v.moveTo(40-nt*9,4),v.quadraticCurveTo(-pt(nt),-43-nt*21,-122+nt*6,-70-nt*23),v.quadraticCurveTo(-51,-56-nt*26,40-nt*9,4),v.fill(),v.stroke()}v.fillStyle="#f4d58b",v.beginPath(),v.arc(94,-140,4,0,2*i),v.fill(),v.restore()}}),Lt=P(14601144,{map:Dt,emissiveMap:Dt,emissive:3744528},"mural");for(let v of Z){for(let D of[-32,-16,0,16,32]){f(z,v*24.32,4.9,D,.32,4.66,15.63),f(Lt,v*24.08,4.9,D,.18,4.38,15.45);for(let J of Z)f(N,v*24,4.9+J*2.2,D,.26,.086,15.64)}f(Lt,v*9,8.02,-39.29,16,4.63,.16);for(let D of[4.97,11.7]){let J=D*v;for(let Q=0;Q<18;Q++)f(Q===0?z:G,J,.127+Q*.24,-36.5,4.9-Q*.073,.246,4.4-Q*.069);f(mt,J,4.32,-36.5,4.38,.34,3.87);for(let Q=0;Q<2;Q++){let V=4.45+Q*2.13;f(z,J,V+.65,-36.5,3.65,1.34,2.8);for(let nt=-3;nt<=3;nt++){f(j,J+.56*nt,V+.63,-34.98,.11,1.45,.16);for(let pt=1;pt<=3&&nt<3;pt++)f(rt,J+.56*nt+.14*pt,V+.72,-35.05,.035,.94,.055);f(N,J+.56*nt,V+.26,-34.824,.069,.49,.061)}f(j,J,V+.51,-34.77,3.86,.09,.09),f(mt,J,V+1.28,-36.5,4.12,.24,3.76),Tt(J,V+1.45,-36.5,!0)}}C(j,1.495*v,2.62,-36.17,2.935,5.25,.32);for(let D=0;D<10;D++)f(z,v*(.126+D*.297),2.62,-35.997,.019,5.19,.042);for(let D of[0,1,2,3])f(q,1.5*v,.32+D*1.52,-35.89,3,.26,.154);for(let D=0;D<6;D++)for(let J=0;J<4;J++)S(N,v*(.23+.48*D),.32+J*1.52,-35.785,.063);S(rt,v*.48,2.89,-35.85,.206),g(Qt,N,v*.48,2.59,-35.68);for(let D of[3,7.5,9,13.7])lt(v*D,-33.27,0,1.5)}f(mt,0,5.38,-36.24,6.41,.57,1.84),f(z,0,5.85,-36.22,7.15,.51,2.14);let Pt=Mf(e,{box:f,tube:B,add:g,bead:S,material:P,paint:w,ash:G,trim:mt,black:z,red:j,obsidian:q,gold:N,jade:it,copper:rt,coal:Mt}),H=Cf(e,{box:f,ash:G,gold:N,black:z}),{bridge:M}=H;for(let v of Z)for(let D of[-30,-24,24,30]){let J=v*8.5;f(G,J,.46,D,8.44,.92,5.34),f(mt,J,.91,D,8.51,.28,5.4),f(z,J,1.048,D,8.55,.063,5.44);for(let Q of[-1,0,1]){let V=J+Q*2.76;for(let nt=0;nt<(Q?1:2);nt++){let pt=1.15+nt*1.25;f(z,V,pt,D,2.5,.18,3.66),f(j,V,pt+.36,D,1.68,.76,2.66);for(let It of Z){f(z,V,pt+.42,D+It*1.34,1.56,.53,.056);for(let Ct=-6;Ct<=6;Ct++)f(Ct%3===0?j:rt,V+Ct*.122,pt+.42,D+It*1.379,.042,.53,.03);f(mt,V,pt+.694,D+It*1.386,1.8,.093,.058)}for(let It of Z){for(let Ct=-2;Ct<=2;Ct++){f(z,V+It*.85,pt+.42,D+Ct*.47,.055,.53,.42);for(let Ut=-2;Ut<=2;Ut++)f(rt,V+It*.89,pt+.49,D+Ct*.47+Ut*.074,.028,.39,.023)}f(mt,V+It*1.07,pt+.73,D,.085,.145,3.51);for(let Ct=-4;Ct<=4;Ct++)f(j,V+It*1.255,pt+.041,D+Ct*.39,.08,.215,.082);f(N,V+It*1.255,pt+.164,D,.08,.056,3.46)}for(let It of Z)for(let Ct=-2;Ct<=2;Ct++)B(N,V+It*1.05,pt+.39,D+Ct*.78,.056,.056,.89,8);Tt(V,pt+.814,D)}}}let R=new Qe(1,8,6),W=new Wi([[.001,0],[.062,0],[.067,.016],[.057,.061],[.065,.229],[.078,.26],[.088,.316],[.093,.336],[.094,.383],[.002,.398]].map(v=>new Rt(...v)),14),ht=new Wi([[.001,.07],[.22,.082],[.363,.13],[.47,.285],[.49,.52],[.525,.57],[.535,.64],[.47,.64],[.442,.53],[.41,.29],[.29,.185],[.001,.15]].map(v=>new Rt(...v)),40);at(17,3.8,1.7,16770228,61,9),at(-17,3.8,1.7,16770228,61,9);for(let v of Z)for(let D of[-30,-20,-10,0,10,20,30]){let J=v*19.11;C(z,J,.31,D,2.32,.62,7.1),f(mt,J,.63,D,2.4,.17,7.22),C(z,J,.746,D,2.44,.072,7.32);for(let Q=-2;Q<=2;Q++){let V=1.12-.13*o(Q),nt=D+Q*1.39;if(o(D)%20===10){for(let pt=0;pt<3;pt++)f(pt%2?j:z,J,.89+.249*pt,nt,1.47,.245,1.13),f(N,J,.991+.249*pt,nt,1.48,.022,1.14);g(Qt,it,J,1.55,nt,1.54,1.54,1.54,0,0,i/2);continue}U(J,.786,nt,1.46*V),g(ht,rt,J,.76+V*.25,nt,V,V,V);for(let pt=0;pt<3;pt++){let It=pt*i*2/3-.21,Ct=J+s(It)*.29*V,Ut=nt+r(It)*.29*V;U(Ct,.789,Ut,.37*V),g(W,rt,Ct,.78,Ut,V,V,V),B(N,Ct,.78+.249*V,Ut,.073*V,.073*V,.009*V,14)}for(let pt=0;pt<24;pt++){let It=pt*i/12;g(R,rt,J+s(It)*.486*V,.76+V*.646,nt+r(It)*.486*V,V*.021,V*.026,V*.021)}for(let pt of[.43,.54,.609]){let It=pt>.58?.55:pt>.5?.528:.494;B(N,J,.76+V*(pt+.25),nt,It*V,It*V,.012*V,40)}B(mt,J,.76+V*.737,nt,.515*V,.491*V,.098*V,40);for(let pt of Z){for(let It of Z)f(rt,J+It*.112*V,.76+1.002*V,nt+pt*.46*V,.055*V,.28*V,.052*V);f(rt,J,.76+1.128*V,nt+pt*.46*V,.278*V,.055*V,.05*V)}}}let _=[],st=P(15788765,{vertexColors:!0,side:ge},"bronze");for(let v of Z){for(let D=0;D<8;D++){let J=v*3.28,Q=21.91+D*1.61;for(let V of Z)C(z,J,.11,Q*V,.88,.22,.83),f(mt,J,.158,Q*V,.89,.061,.84),C(G,J,.241,Q*V,.902,.061,.86),U(J,.276,Q*V,.76),_.push([J,Q*V,-v*1.24,.273])}for(let D of[-17.7,-14.6,13.41,18.15]){let J=3.54*v;B(G,J,.488,D,.65,.725,.59,10),B(rt,J,.791,D,.661,.66,.054,10),U(J,.821,D,.91),Qf(e,D===-14.6?"crane":D===18.15?"craneUp":"swan",J,.821,D,v*(D<0?-.23:-1.7),1,st)}}Sf(e,_,P(13156791,{vertexColors:!0,side:ge},"clay")),at(.8,4.3,25,16770224,21,10),at(-2.35,5.9,-31,16764556,69,15),at(.76,5.34,7.44,16768417,15,9);let ut=new We(new Ne,new nn({map:ft,opacity:.52,blending:yo,transparent:!0,depthWrite:!1,fog:!1}),$.length);ut.frustumCulled=!1,e.add(ut);for(let[v,D]of d)for(let[J,Q]of D){let V=new We(J,v,Q.length);Q.forEach((nt,pt)=>V.setMatrixAt(pt,nt)),V.castShadow=v!==F&&v!==K&&v!==Bt,V.receiveShadow=v!==K&&v!==Bt,e.add(V)}let ct=[{name:"\u5165\u5BA4",at:[0,25.5,0,.126],quote:"\u7A7F\u4E09\u6CC9",note:"\u4E3B\u5893\u5BA4\u4ECD\u672A\u53D1\u6398\u3002\u6CBF\u7740\u706F\u706B\u8D70\u5230\u4E2D\u592E\uFF0C\u62AC\u5934\u662F\u661F\u8C61\uFF0C\u811A\u4E0B\u662F\u8C61\u5F81\u5C71\u6CB3\u7684\u5730\u5F62\u3002\u623F\u95F4\u91C7\u7528\u4E00\u79CD\u7269\u63A2\u89E3\u91CA\u7684\u4F30\u8BA1\u5C3A\u5EA6\u3002"},{name:"\u4FEF\u77B0",at:[.2,18.7,0,-.475],eye:12.06,quote:"\u4E0B\u5177\u5730\u7406",note:"\u4ECE\u865A\u62DF\u9AD8\u5904\u770B\u4E24\u9053\u94F6\u8272\u6C34\u7CFB\u7ED5\u8FC7\u4E2D\u592E\u6901\u53F0\uFF0C\u8FDC\u7AEF\u662F\u5BAB\u9619\u3002\u5730\u8C8C\u53D6\u610F\u4E8E\u516C\u5F00\u7684\u590D\u539F\u56FE\uFF0C\u6C34\u7CFB\u8D70\u5411\u548C\u9AD8\u53F0\u4F4D\u7F6E\u5747\u4E3A\u63A8\u60F3\u3002"},{name:"\u6C34\u94F6\u6C5F\u6D77",at:[6.58,8.75,-2.95,-.293],quote:"\u4EE5\u6C34\u94F6\u4E3A\u767E\u5DDD\u6C5F\u6CB3\u5927\u6D77",note:"\u7814\u7A76\u4EBA\u5458\u66FE\u6D4B\u5F97\u5C01\u571F\u4E0A\u65B9\u7684\u6C5E\u5F02\u5E38\u3002\u8FD9\u91CC\u7528\u6D41\u52A8\u7684\u94F6\u5149\u8868\u73B0\u53E4\u4E66\u8BB0\u8FF0\uFF0C\u5B9E\u9645\u6C5E\u91CF\u3001\u6CB3\u9053\u8F6E\u5ED3\u53CA\u6D41\u52A8\u72B6\u6001\u4ECD\u672A\u77E5\u3002"},{name:"\u5916\u6901",at:[-1.87,7.44,-.399,.166],quote:"\u4E0B\u94DC\u800C\u81F4\u6901",note:"\u6901\u662F\u68FA\u5916\u7684\u56F4\u62A4\u7ED3\u6784\u3002\u201C\u4E0B\u94DC\u201D\u6709\u4E0D\u540C\u89E3\u91CA\u3002\u8FD9\u91CC\u7528\u6F06\u6728\u3001\u91D1\u8272\u8FB9\u9970\u548C\u7389\u73AF\u793A\u610F\uFF0C\u539F\u6587\u672A\u8BF4\u6574\u4E2A\u5916\u6901\u7531\u94DC\u94F8\u6210\u3002"},{name:"\u68FA\u6901\u5256\u89C6",at:[2.85,4.92,.54,-.82],eye:9.24,cut:!0,quote:"\u81F4\u6901",note:"\u79FB\u53BB\u4E0A\u76D6\uFF0C\u5206\u8FA8\u5916\u6901\u3001\u5185\u5C42\u4E0E\u6F06\u68FA\u3002\u5C42\u6570\u3001\u6750\u8D28\u3001\u53CC\u51E4\u7EB9\u6837\u4E0E\u968F\u846C\u7389\u5668\u5747\u4E3A\u793A\u610F\u3002\u8D70\u52A8\u5373\u53EF\u8FD4\u56DE\u5730\u9762\u89C6\u89D2\u5E76\u5408\u4E0A\u6901\u76D6\u3002"},{name:"\u661F\u8C61",at:[.05,9.3,0,1.045],portrait:[.05,18.2,0,.752],quote:"\u4E0A\u5177\u5929\u6587",note:"\u4EE5\u5317\u6597\u3001\u65E5\u6708\u548C\u661F\u7FA4\u8868\u73B0\u5929\u6587\u3002\u300A\u53F2\u8BB0\u300B\u6CA1\u6709\u8BB0\u8F7D\u661F\u56FE\u3002\u85FB\u4E95\u3001\u65E5\u4E2D\u9E1F\u3001\u5D4C\u73E0\u548C\u661F\u4F4D\u5747\u4E3A\u827A\u672F\u63A8\u6F14\u3002"},{name:"\u767E\u5B98",at:[1.27,26.87,-1.114,-.207],quote:"\u5BAB\u89C2\u767E\u5B98",note:"\u51A0\u3001\u4EA4\u9886\u957F\u8966\u548C\u8896\u624B\u59FF\u6001\u53D6\u81EA\u5C01\u571F\u897F\u5357 K0006 \u5751\u7684\u9676\u4FD1\u3002\u8FD9\u91CC\u501F\u5B83\u4EEC\u8868\u73B0\u201C\u767E\u5B98\u201D\uFF0C\u4E3B\u5893\u5BA4\u5185\u662F\u5426\u6709\u540C\u7C7B\u4EBA\u4FD1\u5C1A\u672A\u77E5\u3002"},{name:"\u6C34\u79BD",at:[1.91,-14.1,-1.34,-.229],quote:"\u5947\u5668\u73CD\u602A",note:"\u89C5\u98DF\u7684\u94DC\u9E64\u548C\u5929\u9E45\u53D6\u6750\u4E8E K0007 \u966A\u846C\u5751\u3002\u5C06\u5B83\u4EEC\u7F6E\u4E8E\u6C5F\u6D77\u65C1\u662F\u8054\u60F3\uFF0C\u53E4\u4E66\u672A\u5217\u51FA\u5177\u4F53\u5668\u7269\u6216\u9648\u653E\u5730\u70B9\u3002"},{name:"\u5BAB\u89C2",at:[-.63,-21.55,-1.25,-.162],eye:3.41,quote:"\u5BAB\u89C2",note:"\u5C0F\u578B\u6BBF\u9601\u501F\u9274\u5730\u9762\u5EFA\u7B51\u7684\u7070\u74E6\u4E0E\u6731\u67F1\u3002\u4E3A\u5448\u73B0\u53E4\u4E66\u4E2D\u7684\u5BAB\u89C2\u800C\u91C7\u7528\u7F29\u666F\uFF0C\u539F\u6709\u5EFA\u7B51\u7684\u5F62\u5236\u3001\u5C3A\u5EA6\u548C\u6570\u91CF\u672A\u77E5\u3002"},{name:"\u7FA1\u95E8",at:[0,-23.28,0,.162],quote:"\u95ED\u4E2D\u7FA1\uFF0C\u4E0B\u5916\u7FA1\u95E8",note:"\u7FA1\u662F\u901A\u5411\u5893\u5BA4\u7684\u901A\u9053\u3002\u6587\u732E\u63D0\u53CA\u5C01\u95ED\u5893\u9053\uFF0C\u773C\u524D\u7684\u95E8\u6247\u3001\u56DB\u5EA7\u9619\u53F0\u548C\u58C1\u753B\u662F\u53C2\u7167\u590D\u539F\u56FE\u6240\u4F5C\u7684\u8BBE\u8BA1\u3002"},{name:"\u793C\u5668",at:[16.03,2.29,-1.2,-.13],quote:"\u5947\u5668\u73CD\u602A",note:"\u6CBF\u4FA7\u5ECA\u53EF\u89C1\u9F0E\u3001\u7389\u74A7\u4E0E\u6F06\u5323\u3002\u8FD9\u91CC\u501F\u540C\u65F6\u671F\u5668\u7269\u7C7B\u578B\u8868\u73B0\u968F\u846C\u9648\u8BBE\uFF0C\u6570\u91CF\u548C\u7EC4\u5408\u5C1A\u65E0\u53D1\u6398\u8BC1\u636E\u3002"},{name:"\u706F\u70DB",at:[.58,17.46,-.86,-.155],quote:"\u4EBA\u9C7C\u818F\u4E3A\u70DB",note:"\u53F8\u9A6C\u8FC1\u5199\u5230\u5E0C\u671B\u706F\u706B\u957F\u4E45\u4E0D\u706D\u3002\u201C\u4EBA\u9C7C\u201D\u6240\u6307\u4ECD\u6709\u4E89\u8BAE\uFF0C\u94DC\u706F\u9020\u578B\u3001\u6570\u91CF\u3001\u5149\u8272\u548C\u4ECA\u5929\u7684\u72B6\u6001\u90FD\u65E0\u6CD5\u7531\u6587\u5B57\u786E\u5B9A\u3002"}];function et(v,D){return D<-35.3||D<-33.92&&o(v)>2.35&&o(v)<14.52||D<-32.6&&D>-34&&[3,7.5,9,13.7].some(J=>o(J-o(v))<.68)||(v=o(v),D=o(D),v>2.54&&v<4.05&&D>21.18&&D<33.95)?!1:v>=1.93&&v<=12.19&&o(D-8.76)<.691?!0:v>=23.7||D>=39.05||v<2.45&&D<4.76||v>2.53&&v<11.96&&D>9.44&&D<21.6||v>5.86&&v<11.86&&D<8.08||v>3.95&&v<13.06&&D>20.99&&D<33.08||v>17.56&&v<20.66&&D<34&&o((D+5)%10-5)<3.96||(v<6.07&&D<7.42||v<2.58&&D<10.55)&&!(v<=2.03&&D>=5.1||v<=3.57&&D<=5.98)||Math.hypot(v-13.95,(D+4)%8-4)<1.47&&D<35||Math.hypot(v-12.58,(D+4)%8-4)<.79&&D<35||D>10&&Math.hypot(v-2.46,(D+2)%4-2)<.33?!1:!(D>2&&Math.hypot(v-22.9,D%8-4)<.69)}if(!n)return{scene:e,embers:$};let gt=yf(e,Promise.all([O,I.ready]),H,I),yt=lf(e,I.settings,Y);function dt(v,D){yt(v,D),gt(v,D)}return{scene:e,render:dt,stops:ct,settings:I.settings,refreshLight:H.invalidate,lightReady:I.ready,get hasField(){return I.active},spawn:ct[0].at,walkable:et,cutaway(v){Pt.visible===!!v&&(H.invalidate(),Y.shadow.needsUpdate=!0),Pt.visible=!v},height(v,D){return o(v)>=2.06&&o(v)<12.19&&o(o(D)-8.76)<.691?M(o(v)):o(v)<=2.08||o(v)<3.72&&o(D)<6.01?A(1.6,c(0,(10.42-o(D))*.373)):0},update(v,D){I.update(v),ot.value=v,H.update(v,D),$.forEach(([J,Q,V,nt],pt)=>{m.position.set(J,Q,V),m.quaternion.copy(D.quaternion),m.scale.setScalar(nt*(1+.11*s(v*7+pt*3)+.04*r(v*11+pt))),m.updateMatrix(),ut.setMatrixAt(pt,m.matrix)}),ut.instanceMatrix.needsUpdate=!0}}}var{abs:ui,min:G2,max:k2,sin:Tr,cos:H2,PI:Jl,floor:jA,hypot:OE}=Math,Df=(n,t=0,e=1)=>Math.min(Math.max(n,t),e);function GE(n){let e=new Uint8Array(262144);for(let r=0;r<e.length;r++)e[r]=n()*255;let i=new jn(e,256,256,hn);i.wrapS=i.wrapT=cn,i.magFilter=Le,i.minFilter=sl,i.generateMipmaps=!0,i.needsUpdate=!0;let s=new ci({vertexColors:!0,side:ge});return s.onBeforeCompile=r=>{r.uniforms.grit={value:i},r.vertexShader=`varying vec3 clayPt;varying vec3 clayObj;varying vec3 clayN;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   clayObj=position;
   vec4 pM=vec4(position,1.);
   clayN=normal;
   #ifdef USE_INSTANCING
      pM=instanceMatrix*pM;
      clayN=mat3(instanceMatrix)*normal;
   #endif
   clayPt=(modelMatrix*pM).xyz;`),r.fragmentShader=`varying vec3 clayPt;varying vec3 clayObj;varying vec3 clayN;uniform sampler2D grit;
   vec3 clayNoise(vec3 p,vec3 w){
     return texture2D(grit,p.xy).rgb*w.z+texture2D(grit,p.yz).rgb*w.x+texture2D(grit,p.zx).rgb*w.y;
   }
   `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 weights=abs(clayN)+vec3(.00001);
    weights*=weights;
    weights/=dot(weights,vec3(1.));
    vec3 coarse=clayNoise(clayPt*.017,weights)-.5;
    vec3 fine=clayNoise(clayPt*.126,weights)-.5;
    vec3 silt=clayNoise(clayPt*.83,weights)-.5;
    vec3 c=diffuseColor.rgb;
    float m=1.+dot(silt,vec3(.4,.32,.38))+dot(fine,vec3(.31,.14,.19))+dot(coarse,vec3(.12,.17,.12));
    vec3 ash=clayNoise(clayPt*.042,weights);
    #ifdef USE_INSTANCING
       float wear=clamp((ash.r+fine.g*.37-.75)*3.,0.,1.);
       c=mix(c,c*vec3(1.48,1.61,1.63),wear*.7);
       float dye=step(.096,clayObj.z)*step(.72,clayObj.y)*step(clayObj.y,1.42)*step(clayObj.z,.365);
       c=mix(c,c*vec3(1.51,.47,.32),dye*smoothstep(.27,.54,coarse.g+fine.r)*.88);
       c=mix(c,c*vec3(.47,.96,.84),dye*smoothstep(.28,.56,coarse.b+fine.b)*.75);
    #else
       float layer=fract((clayPt.y+fine.b*.022+coarse.g*.036)*8.7);
       m-=.18*(1.-smoothstep(0.,.14,layer));
       m+=fine.r*.37+coarse.r*.28;
    #endif
    float shelter=1.-.72*smoothstep(10.,17.,-clayPt.z);
    float ao=.51+.49*smoothstep(0.,.49,clayPt.y);
    vec3 shafts=mix(vec3(.71,.8,.93),vec3(1.17,1.07,.88),smoothstep(-.7,.87,sin(clayPt.x*1.19+clayPt.z*.39+clayPt.y*.4)));
    diffuseColor.rgb=c*clamp(m,.18,2.)*shelter*ao*shafts;`)},s}function Rf(){let n=new Mn,t=2038809;n.background=new Gt(t),n.fog=new Ti(t,.048);let e=new ee(new Qe(68,32,18),new ve({side:Xe,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){
    vec3 d=normalize(dir);
    float t=smoothstep(-.3,.64,d.y);
    vec3 a=mix(vec3(.056,.038,.026),vec3(.0025,.0035,.004),t);
    a+=vec3(.094,.067,.04)*pow(max(0.,dot(d,normalize(vec3(-.59,.53,-1.)))),14.);
    gl_FragColor=vec4(a,1.);
    #include <colorspace_fragment>
   }`}));e.renderOrder=-2,n.add(e);let i=20260302,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(tt=1)=>(s()-.5)*2*tt,o=GE(s),a=new X,c=new ln,A=new X,l=new X(0,1,0),h=(tt,lt,Tt,Qt=0,Dt=1,Lt=Dt,Pt=Dt)=>new re().compose(a.set(tt,lt,Tt),c.setFromAxisAngle(l,Qt),A.set(Dt,Lt,Pt)),d=(tt,lt=1)=>new Gt(tt).multiplyScalar(lt),u=d(10057822),m=d(9603454),g=d(5717289);function p(tt,lt=!0){return tt.castShadow=lt,tt.receiveShadow=!0,n.add(tt),tt}function f(tt,lt,Tt=!0){let Qt=p(new We(tt,o,lt.length),Tt);return lt.forEach(([Dt,Lt],Pt)=>{Qt.setMatrixAt(Pt,Dt),Qt.setColorAt(Pt,Lt)}),Qt}function C(tt,lt,Tt=!0){let Qt=tt.done(),Dt=Qt.attributes.color;for(let Lt=0;Lt<Dt.count;Lt++)Dt.setXYZ(Lt,Dt.getX(Lt)*lt.r,Dt.getY(Lt)*lt.g,Dt.getZ(Lt)*lt.b);p(new ee(Qt,o),Tt)}let B=Array.from({length:8},()=>[]),E=[],S=[],I=[];function P(tt,lt,Tt,Qt=0){let Dt=.99+r(.033),Lt=1+r(.04);B[Tt].push([h(tt,0,lt,Qt+r(.08),Lt,Dt,1+r(.03)),d([12169638,12102300,12098949,11904662,11049613,11774362][jA(s()*6)],.97+r(.12)),tt,lt]),S.push([tt,lt,.41,.39]),I.push([tt,lt,.56,.53])}function O(tt,lt){for(let Tt=-1.5;Tt<2;Tt++){let Qt=tt+Tt*.708,Dt=lt+r(.09);w(Qt,Dt,Tt*.039)}}function w(tt,lt,Tt){E.push([h(tt,0,lt,Tt,.989+r(.011)),d(12164742,.98+r(.1))]),S.push([tt,lt,.39,1.27]),I.push([tt,lt,.55,1.23])}for(let tt=0;tt<3;tt++)for(let lt=-34;lt<34;lt++){let Tt=(lt+.5)*.835;ui(Tt)<.65||ui(ui(Tt)-5.2)<.59||ui(ui(Tt)-10.4)<.57||P(Tt+r(.035),.53+tt*1.06+r(.05),lt===-34||lt===33?4:[0,1,6,7][jA(s()*4)])}let b=ti(),F=ti(),z=ti(),j=[];for(let tt=-5;tt<=5;tt++){let lt=ui(tt)===5,Tt=lt?Math.sign(tt)*25.23:tt*5.2,Qt=tt===1?-2.96:tt===-2?-4.46:tt===3?-7.12:tt===-4?-9.2:null;Qt!==null&&O(Tt,Qt);for(let Dt=0;Dt<15;Dt++){let Lt=-1.14-1.13*Dt;if(!(Qt!==null&&(tt===1||Lt<Qt+2.05)&&Lt>Qt-3.2))if(lt)P(Tt,Lt,2+Dt%4,Math.sign(tt)*Jl/2);else{let H=(tt===0||tt===-1||tt===2)&&Dt<11?[-1.026,1.026]:[-1.012,-.338,.338,1.012];for(let M of H){let R=Dt===0&&tt===0?M<0?4:3:2+jA(s()*4);P(Tt+M+r(.016),Lt+r(.042),R)}}}}let G=B.map((tt,lt)=>{let Tt=[Yl(lt,!0),Yl(lt,!1),bf(lt)].map(Qt=>{let Dt=p(new We(Qt,o,tt.length));return Dt.frustumCulled=!1,Dt.count=0,Dt});return{people:tt,layers:Tt}});f(If(),E);let N=1e5,it=1e5;function rt(tt,lt){let{x:Tt,z:Qt}=lt.position;if(e.position.copy(lt.position),!(OE(N-Tt,it-Qt)<.2)){N=Tt,it=Qt;for(let{people:Dt,layers:Lt}of G){for(let Pt of Lt)Pt.count=0;for(let[Pt,H,M,R]of Dt){let W=(Tt-M)**2+(Qt-R)**2,ht=Lt[W<12.4?0:W<113?1:2];ht.setMatrixAt(ht.count,Pt),ht.setColorAt(ht.count++,H)}for(let Pt of Lt)Pt.visible=Pt.count>0,Pt.instanceMatrix.needsUpdate=!0,Pt.instanceColor&&(Pt.instanceColor.needsUpdate=!0)}}}function q(tt,lt,Tt,Qt=0){let Dt=lt/2,Lt=110,Pt=[[-1,-.04,.54],[-1,.08,.69],[-.975,.55,.92],[-.94,.9,.94],[-.851,.992,1.02],[-.516,1,1.1],[0,.98,1.12],[.54,1,1.12],[.839,.992,1.01],[.94,.906,.93],[.969,.57,.9],[1,.082,.73],[1,-.04,.6]],H=Array.from({length:Lt+1},(M,R)=>{let W=-Tt*R/Lt,ht=Qt||1.03+.18*Tr(W*.76+tt)+.096*Tr(W*2.57+tt*3)+.068*Tr(3.9*W)+2.11*Df((-W-8.4)/4.4)+r(.082);return Pt.map(([_,st,ut])=>[tt+_*Dt+r(.045),st*ht+r(.04),W+r(.048),ut*(1+r(.11))])});b.patch(Pt.length-1,Lt,(M,R,W,ht)=>H[W][ht].slice(0,3),(M,R,W,ht)=>H[W][ht][3]);for(let M of[0,Lt])b.patch(Pt.length-1,1,(R,W,ht,_)=>[tt+(H[M][_][0]-tt)*W,.47+(H[M][_][1]-.47)*W,H[M][_][2]*W+(1-W)*(M?-Tt:0)],.85)}for(let tt=-5;tt<=4;tt++){let lt=(tt+.5)*5.2;j.push(lt),q(lt,2,18.5);for(let Tt of[-1,1]){let Qt=lt+Tt*1.105;F.block(Qt,.081,-8.96,.232,.161,17.89,.76);for(let Dt=0;Dt<11;Dt++){let Lt=-.48-1.645*Dt,Pt=Dt<6?.19+s()*.92:3.09,H=.14+r(.012);F.loft([[.105,H,H,Qt,Lt],[Pt,H*.983,H*.992,Qt,Lt]],.84+r(.15),10,1,([M,R,W],ht,_)=>[M,R+(_&&Dt<6?r(.094):0),W])}F.block(Qt,3.012,-14.28,.24,.28,8.18,.88)}}for(let tt=0;tt<34;tt++){let lt=-10.3-tt*.249;F.loft([[-27,.13,.132,0,lt],[27,.125,.13,0,lt]],1+r(.22),10,1,([Tt,Qt,Dt])=>[Qt,3.296-Tt,Dt])}for(let tt=-27;tt<=27;tt++)tt%5===0&&F.block(tt,3.46,-14.5,.14,.11,8.1,.84);b.block(0,4.01,-14.77,56,1.14,8.48,.62),b.block(0,2,-18.63,56,4,.3,.71);for(let tt of[-1,1])b.block(tt*27.85,2,-9.5,3.22,4,19,.81),b.block(tt*30,2,6.5,2.78,4,13,.81);let mt=ti();for(let tt=0;tt<4;tt++)mt.patch(96,1,(lt,Tt)=>[(lt-.5)*56,3.426+(tt+Tt)*.04,-10.463+Tr(33*lt+tt*.8)*.027],.72+r(.7));for(let tt=0;tt<550;tt++)F.block((tt-274)*.1,3.439,-10.47+r(.042),.085,.022,.41,1.62+r(.48));for(let tt=0;tt<4;tt++)mt.patch(210,1,(lt,Tt)=>[(lt-.5)*56,3.57+(tt+Tt)*.26+.036*Tr(lt*82+tt)+r(.025),-10.463+r(.028)],.67+r(.24));mt.patch(126,5,(tt,lt)=>[(tt-.5)*56,4.526+lt*.88+(Tr(tt*61+lt)*.11+r(.11))*lt,-10.482-4*lt],.84),C(mt,u),z.block(0,-.125,-7.5,57,.172,22.4,.47);function Mt(tt,lt){return .54*Df(lt-3.74,0,6.6)}let Z=[];for(let tt=0;tt<91;tt++)for(let lt=-66;lt<=65;lt++){let Tt=.44*lt+.218+.217*(tt%2),Qt=3.64-tt*.242;Qt<-.5&&j.some(Dt=>ui(Tt-Dt)<.84)||Z.push([h(Tt,-.034+r(.002),Qt,r(.007),.429+r(.003),.066,.232+r(.003)),m.clone().multiplyScalar(.92+r(.18))])}let K=ti();K.block(0,0,0,1,1,1,1),f(K.done(),Z,!1);for(let tt=0;tt<2;tt++){let lt=tt?10.34:3.714,Tt=tt?13:10.34;z.patch(1,1,(Qt,Dt)=>[(Qt-.5)*56,Mt(0,Tt+(lt-Tt)*Dt)-.007,Tt+(lt-Tt)*Dt],.94)}for(let tt=0;tt<49;tt++){let lt=3.78+tt*.168;F.block(0,Mt(0,lt)-.036,lt,55,.078,.043,1.56)}b.block(0,4.1,13.66,56,8,1.42,.73);for(let tt of[-1,1])for(let lt=0;lt<21;lt++){let Tt=3.93+lt*.43;F.block(tt*16.22,Mt(0,Tt)+.161,Tt,.26,.456,.422,.96)}C(b,u),C(F,g),C(z,m,!1);let ot=[],vt=ti();vt.loft([[0,.98,.85],[.62,.76,.884],[1,.41,.49,.27,.1]],1,6,.7,([tt,lt,Tt])=>[tt+r(.14),lt+r(.13),Tt+r(.14)]);for(let tt=0;tt<2500;tt++){let lt=j[jA(s()*j.length)],Tt=-s()*12,Qt=.016+s()**2*.078;ot.push([h(lt+(s()<.5?-1:1)*(1+s()*.52),.002,Tt,r(Jl),Qt,Qt*(.33+s()),Qt*(.5+s())),u.clone().multiplyScalar(.86+r(.46))])}f(vt.done(),ot,!1);let Bt=new ve({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.06,.038,.023,.81*pow(max(0.,1.-r*r),2.));}"}),k=new We(new Ne(2,2).rotateX(-Jl/2),Bt,I.length);I.forEach(([tt,lt,Tt,Qt],Dt)=>k.setMatrixAt(Dt,h(tt,.003,lt,0,Tt,1,Qt))),n.add(k);let U=new mn(16769471,4.16),Y=new mn(11390194,.96);Y.position.set(-6,4,-6),U.position.set(-12,17,5),U.target.position.set(0,0,-4.5),U.castShadow=!0;let at=U.shadow;at.mapSize.set(2048,2048),at.bias=-14e-5,at.normalBias=.008,Object.assign(at.camera,{left:-16,right:16,bottom:-15,top:15,near:.2,far:62}),at.camera.updateProjectionMatrix();let At=new Gn(14806271,11504754,1.29);n.add(U,U.target,Y,At);let ft=[];for(let tt=0;tt<1110;tt++)ft.push(r(20),s()*6,-2+r(8));let $=new te;$.setAttribute("position",new Wt(ft,3)),n.add(new oo($,new hr({color:16768679,size:.009,transparent:!0,opacity:.36,depthWrite:!1})));function T(tt,lt){if(lt>11.78||lt<-15.9||ui(tt)>15.87||lt<.28&&j.some(Tt=>ui(tt-Tt)<1.46))return!1;if(lt>3.4)return!0;for(let[Tt,Qt,Dt,Lt]of S)if(ui(Tt-tt)<Dt&&ui(Qt-lt)<Lt)return!1;return!0}let _t=[{name:"\u4E1C\u7AEF\u4FEF\u77B0",at:[.05,9.78,.015,-.292],note:"\u4E00\u53F7\u5751\u5728\u9675\u56ED\u4EE5\u4E1C\uFF0C\u4E0E\u5730\u5BAB\u5206\u5F00\u3002\u5341\u9053\u592F\u571F\u9694\u6881\u5206\u51FA\u5341\u4E00\u6761\u8FC7\u6D1E\u3002\u8FD9\u91CC\u4EC5\u5C55\u793A\u4E1C\u6BB5\uFF0C\u5761\u9762\u548C\u901A\u884C\u7A7A\u9699\u4E3A\u865A\u62DF\u6E38\u89C8\u589E\u8BBE\u3002"},{name:"\u524D\u5217\u9676\u4FD1",at:[.46,4.21,-.51,-.26],note:"\u4E1C\u7AEF\u957F\u5ECA\u5185\u6709\u4E09\u6392\u9762\u4E1C\u7684\u9676\u4FD1\u3002\u53EF\u8FD1\u770B\u53D1\u9AFB\u3001\u8863\u895F\u4E0E\u7ED1\u817F\u3002\u9676\u4FD1\u539F\u65BD\u5F69\u7ED8\uFF0C\u6B64\u5904\u4EE5\u7070\u9676\u4E3A\u4E3B\uFF0C\u8272\u75D5\u4E3A\u793A\u610F\u3002"},{name:"\u8FC7\u6D1E\u7532\u4FD1",at:[-.49,.014,.437,-.14],note:"\u4E2D\u95F4\u4E5D\u6761\u8FC7\u6D1E\u5BBD\u7EA6 3.2 \u7C73\uFF0C\u5730\u9762\u94FA\u9752\u7816\u3002\u8FD9\u91CC\u6309\u51FA\u571F\u4FD1\u7684\u670D\u9970\u7279\u70B9\u5851\u9020\uFF0C\u4EBA\u7269\u3001\u59FF\u6001\u53CA\u6392\u5217\u5747\u4F5C\u6982\u62EC\u3002"},{name:"\u56DB\u9A6C\u4E00\u7EC4",at:[5.25,.054,.045,-.218],note:"\u633D\u8F66\u7684\u9676\u9A6C\u901A\u5E38\u56DB\u5339\u6210\u7EC4\u3002\u53C2\u8003\u6545\u5BAB\u85CF\u54C1\u7684\u4F53\u91CF\uFF0C\u5851\u51FA\u77ED\u9B03\u3001\u7ACB\u8033\u548C\u6536\u675F\u7684\u5C3E\u90E8\u3002\u6B64\u5904\u4EC5\u590D\u539F\u9A6C\u7FA4\u3002"},{name:"\u68DA\u6728\u65AD\u9762",at:[0,-7.5,.05,.04],note:"\u539F\u6765\u7684\u5751\u5185\u51C0\u9AD8\u7EA6 3.2 \u7C73\u3002\u7ACB\u67F1\u6258\u4F4F\u678B\u6728\uFF0C\u4E0A\u9762\u5BC6\u6392\u68DA\u6728\uFF0C\u518D\u94FA\u5E2D\u8986\u571F\u3002\u6B64\u5904\u4EE5\u5C40\u90E8\u63ED\u9876\u7684\u65B9\u5F0F\u5C55\u793A\u7ED3\u6784\u3002"}],wt=_t[0].at;return{scene:n,spawn:wt,stops:_t,walkable:T,update:rt,height:Mt}}var{PI:ns,sin:Bn,cos:sn,atan2:Uf,hypot:Ff}=Math,Hn=2*ns,Fs=(n,t,e)=>new X(n,t,e);function ni(n,t=1){let e=new wn({color:n,roughness:.45,metalness:.27,side:ge}),i={factor:{value:0},color:{value:new Gt(n)}};return e.userData.paint=i,e.onBeforeCompile=s=>{s.uniforms.paintWeight=i.factor,s.uniforms.paintColor=i.color,s.vertexShader=`varying vec3 localPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),s.fragmentShader=`
   uniform float paintWeight;
   uniform vec3 paintColor;
   varying vec3 localPos;
   float bh(vec3 p){
     p=fract(p*.1031);
     p+=dot(p,p.yxz+33.33);
     return fract((p.x+p.y)*p.z);
   }
   float bn(vec3 p){
     vec3 i=floor(p), f=fract(p);
     f=f*f*(3.-2.*f);
     vec3 e=vec3(1.,0.,0.);
     return mix(
       mix(mix(bh(i),bh(i+e.xyy),f.x),mix(bh(i+e.yxy),bh(i+e.xxy),f.x),f.y),
       mix(mix(bh(i+e.yyx),bh(i+e.xyx),f.x),mix(bh(i+e.yxx),bh(i+e.xxx),f.x),f.y),
     f.z);
   }
`+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float a=bn(localPos*13.)*.4+bn(localPos*53.)*.3+bn(localPos*132.)*.2+bn(localPos*350.)*.1;
   float f=bh(floor(localPos*850.));
   vec3 cu=mix(vec3(.090,.060,.035),diffuseColor.rgb,smoothstep(.24,.47,a));
   cu=mix(cu,vec3(.11,.255,.199),smoothstep(.5,.72,a));
   cu=mix(cu,vec3(.43,.32,.197),smoothstep(.65,.825,a+.035*f));
   vec3 worn=mix(diffuseColor.rgb,cu,${t.toFixed(2)})*(.84+.31*f);
   vec3 pigment=paintColor*(.91+.10*f+.12*a);
   diffuseColor.rgb=mix(worn,pigment,paintWeight);
   `)},e.customProgramCacheKey=()=>"patina"+t,e}function Pf(){let n=new Mn;n.background=new Gt("#10121a");let t=new Gn(16311763,12229253,1.16);n.add(t);let e=new mn(16772309,3.95);e.position.set(-2.8,5.6,3.5),e.target.position.y=1.1,e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:.5,far:12}),e.shadow.bias=-18e-5,e.shadow.normalBias=.002,n.add(e,e.target);let i=new mn(10408937,2.45);i.position.set(1.1,2.25,-3),n.add(i);let s=new Ki(16764819,2.4,4);s.position.set(1.7,2.2,1.2),n.add(s);let r=new Ki(16767664,.75,1.6);r.position.set(-.22,1.615,.52),n.add(r);let o=(_,st=.76,ut=.04)=>new wn({color:_,roughness:st,metalness:ut,side:ge}),a=ni(7440248),c=ni(5726555,.42),A=o(3353892,.56,.2),l=o(16038996,.29,.48),h=o(12829618,.34,.36),d=ni(9913137,.35),u=o(1183500,.27),m=ni(13282962,.27),g=ni(13285778,.36),p=ni(4083274,.35),f=ni(3367514,.5),C=o(11832919,.57,.16),B=ni(5726555,.42),E=ni(4083274,.35),S=ni(9016710,.94),I=ni(7377302,.35),P=[[B,13616819],[E,12944498],[S,16118248],[a,15260866],[I,8435394],[c,4478557],[g,14603970],[p,2569278],[m,15120289],[d,11154468],[f,2648135]];for(let[_,st]of P)_.userData.paint.color.value.setHex(st);let O=_=>new nn({color:_,side:ge}),w=.77,b=0,F=new Map;function z(_,st){let ut=F.get(_);ut||F.set(_,ut=[]),st.translate(0,w,b),st.index||st.setIndex(Array.from({length:st.attributes.position.count},(ct,et)=>et)),st.deleteAttribute("uv"),ut.push(st)}function j(_=!0){for(let[st,ut]of F){let ct=new ee(ji(ut),st);ct.castShadow=_,ct.receiveShadow=!0,n.add(ct)}F.clear()}function G(_,st,ut,ct,et,gt,yt,dt=0,v=0){z(_,new ze(et,gt,yt).rotateZ(dt).rotateY(v).translate(st,ut,ct))}function N(_,st,ut,ct,et,gt,yt,dt=0,v=0,D=14){z(_,new Qe(1,D,Math.max(6,D/2|0)).scale(et,gt,yt).rotateX(v).rotateZ(dt).translate(st,ut,ct))}function it(_,st,ut,ct,et=ct,gt=10){let yt=Fs(...st),dt=Fs(...ut),v=dt.clone().sub(yt),D=new Fn(et,ct,v.length(),gt);D.applyQuaternion(new ln().setFromUnitVectors(Fs(0,1,0),v.normalize())),z(_,D.translate(...yt.lerp(dt,.5).toArray()))}function rt(_,st,ut=.003,ct=0,et=!1,gt=7){let yt=new Ln(st.map(dt=>Fs(...dt)),et);z(_,new xs(yt,ct||Math.max(8,st.length*2),ut,gt,et))}function q(_,st,ut,ct,et,gt,yt=0,dt=0,v=48){z(_,new Nn(et,gt,8,v).rotateX(dt).rotateZ(yt).translate(st,ut,ct))}function mt(_,st,ut,ct,et,gt,yt=.003,dt=64){rt(_,Array.from({length:dt},(v,D)=>[st+et*sn(D*Hn/dt),ut,ct+gt*Bn(D*Hn/dt)]),yt,dt,!0)}function Mt(_,st,ut,ct,et=!1){let gt=[],yt=[];for(let v=0;v<=st;v++)for(let D=0;D<=ut;D++)if(gt.push(...ct(v/st,D/ut)),v&&D){let J=v*(ut+1)+D,Q=J-ut-1;yt.push(...et?[Q-1,J,Q,J,Q-1,J-1]:[Q-1,Q,J,J,J-1,Q-1])}let dt=new te;dt.setAttribute("position",new Wt(gt,3)),dt.setIndex(yt),dt.computeVertexNormals(),z(_,dt)}function Z(_,st,ut=!1,ct=22){let et=new Ln(st.map(D=>Fs(...D))),gt=new Ln(st.map((D,J)=>Fs(D[3],D[4],J*.06))),yt=st.length*3,dt,v;Mt(_,yt,ct,(D,J)=>{J===0&&(dt=et.getPoint(D),v=gt.getPoint(D));let Q=v.x*sn(J*Hn),V=dt.z+v.y*Bn(J*Hn);return ut?[dt.x,dt.y+Q,V]:[dt.x+Q,dt.y,V]},!ut)}let K=[-1,1];function ot(_){let st=Math.abs(_)>1;b=_*.355;let ut=Math.sign(_),ct=st?.011:-.004,et=st?-.007:.011;Z(S,[[-1.192,.515,0,.01,.01],[-1.154,.526,0,.106,.094],[-1.08,.532,0,.153,.123],[-.98,.524,0,.16,.128],[-.84,.505,0,.145,.136],[-.71,.511,0,.137,.128],[-.61,.506,0,.122,.108],[-.501,.521,0,.157,.125],[-.392,.5,0,.154,.118],[-.325,.494,0,.121,.091],[-.293,.507,0,.014,.007]],!0,34),Z(S,[[-1.034,.47,0,.127,.106],[-1.054,.552,0,.159,.121],[-1.092,.641,0,.138,.102],[-1.122,.726,0,.109,.072],[-1.18,.823+et,0,.093,.061],[-1.234,.863+et,0,.074,.061],[-1.248,.891+et,0,.016,.026]]),Z(S,[[-1.482,.601+et,0,.005,.003],[-1.47,.611+et,0,.038,.044],[-1.448,.625+et,0,.055,.055],[-1.405,.665+et,0,.062,.05],[-1.345,.754+et,0,.068,.053],[-1.302,.781+et,0,.092,.063],[-1.256,.792+et,0,.104,.072],[-1.199,.792+et,0,.083,.054],[-1.156,.808+et,0,.025,.02]],!0),N(S,-1.464,.608+et,0,.058,.034,.055,.79),N(c,-1.422,.577+et,0,.048,.018,.046,.61),N(S,-1.405,.579+et,0,.05,.018,.04,.63);for(let dt of K){N(S,-1.28,.749+et,dt*.047,.068,.079,.031,.43),N(c,-1.323,.8+et,dt*.056,.031,.019,.012,.29),N(u,-1.326,.798+et,dt*.065,.014,.009,.006,.25),N(h,-1.33,.8+et,dt*.071,.003,.002,.001),rt(S,[[-1.348,.803+et,dt*.059],[-1.323,.816+et,dt*.066],[-1.302,.812+et,dt*.065]],.005),N(E,-1.478,.624+et,dt*.042,.017,.011,.009,.67),N(u,-1.481,.624+et,dt*.049,.011,.006,.005,.67),Z(S,[[-1.245,.859+et,dt*.041,.018,.014],[-1.24,.896+et,dt*.047,.023,.013],[-1.257,.935+et,dt*.056,.015,.009],[-1.268,.964+et,dt*.068,.001,.001]],!1,12),N(p,-1.266,.921+et,dt*.051,.004,.034,.008,.35);let v=[[-1.229,.883+et,dt*.05],[-1.252,.827+et,dt*.072],[-1.279,.778+et,dt*.079],[-1.367,.689+et,dt*.058],[-1.442,.602+et,dt*.056]];rt(A,v,.008),rt(l,v.map(([V,nt,pt])=>[V,nt,pt+.005*dt]),.0055),rt(l,[[-1.38,.717+et,dt*.052],[-1.355,.657+et,dt*.047],[-1.326,.635+et,dt*.039]],.0055),rt(l,[[-1.248,.819+et,dt*.071],[-1.21,.704+et,dt*.073],[-1.192,.681+et,dt*.04]],.0055),q(h,-1.427,.595+et,dt*.062,.02,.003,0,0,16);for(let[V,nt,pt]of[v[1],v[2],v[3],v[4]])N(h,V,nt,pt+dt*.01,.012,.012,.005),N(l,V,nt,pt+dt*.015,.006,.006,.002);rt(l,[[-1.232,.878+et,dt*.052],[-1.251,.889+et,dt*.043],[-1.265,.887+et,0]],.004);for(let V=1;V<7;V++){let nt=V/7;N(V%2?h:l,-1.279-.088*nt,.778+et-.089*nt,dt*(.085-.021*nt),.005,.005,.005,0,0,8)}let D=-1.043+dt*ct,J=dt*.082;Z(S,[[D+.006,.022,J,.022,.022],[D-.009,.064,J,.022,.02],[D+.007,.107,J,.026,.023],[D+.011,.14,J,.017,.017],[D+.004,.236,J,.019,.019],[D-.004,.267,J,.032,.023],[D,.286,J,.031,.025],[D+.022,.345,J,.041,.031],[D+.012,.386,J,.063,.036],[D,.458,J,.075,.051],[D-.024,.534,J,.083,.045],[D-.012,.599,J,.017,.02]],!1,14);let Q=-.375-dt*ct;Z(S,[[Q,.025,J,.023,.019],[Q-.01,.058,J,.02,.02],[Q+.005,.106,J,.029,.023],[Q+.006,.141,J,.018,.017],[Q+.021,.233,J,.021,.018],[Q+.028,.265,J,.033,.025],[Q+.018,.285,J,.037,.028],[Q-.036,.329,J,.048,.036],[Q-.08,.362,J,.07,.041],[Q-.082,.432,J,.101,.055],[Q-.072,.512,J*.86,.117,.058],[Q-.072,.593,J*.78,.079,.047],[Q-.067,.64,J*.55,.025,.027]],!1,16);for(let V of[D,Q])Z(B,[[V-.022,.001,J,.039,.032],[V-.023,.013,J,.041,.033],[V-.015,.046,J,.031,.026],[V-.013,.056,J,.024,.021]],!1,15);rt(c,[[-1.17,.455,dt*.062],[-1.08,.431,dt*.124],[-.932,.461,dt*.127],[-.78,.481,dt*.138],[-.612,.491,dt*.111],[-.441,.475,dt*.133],[-.32,.447,dt*.094]],.009);for(let V=0;V<11;V++){let nt=V/10;N(V%2?l:h,-1.077+nt*.294,.434+.05*nt,dt*(.131+.013*nt),.007,.007,.006,0,0,8)}}for(let[dt,v,D]of[[-1.276,.832+et,.074],[-1.394,.672+et,.059]])rt(l,[[dt+.005,v-.056,D],[dt-.032,v-.012,D*.96],[dt-.048,v+.015,0],[dt-.032,v-.012,-D*.96],[dt+.005,v-.056,-D]],.006);let gt=[[-.94,.679,0],[-.988,.712,0],[-1.062,.821+et,0],[-1.152,.892+et,0],[-1.239,.9+et,0]];for(let dt=-1;dt<=1;dt++)rt(B,gt.map(([v,D])=>[v,D-.01,dt*.011]),.013);let yt=new Ln(gt.map(dt=>Fs(...dt)));for(let dt=1;dt<17;dt++){let v=yt.getPoint(dt/17);rt(B,[[v.x-.035,v.y-.052,0],[v.x,v.y-.015,0],[v.x+.006,v.y-.004,0]],.011,4)}rt(B,[[-1.232,.887+et,0],[-1.294,.881+et,0],[-1.327,.849+et,0]],.018),Z(B,[[-.265,.275,.075*ut,.002,.002],[-.203,.312,.081*ut,.026,.022],[-.219,.366,.067*ut,.023,.026],[-.221,.471,.032*ut,.03,.035],[-.278,.549,.004,.035,.028],[-.363,.597,0,.033,.026]]),it(l,[-.223,.461,.034*ut],[-.23,.479,.03*ut],.038,.039,13),rt(c,[[-1.146,.467,.091],[-1.191,.48,0],[-1.146,.467,-.091]],.012);for(let dt=0;dt<7;dt++)N(dt%2?l:h,-1.205+.003*(dt-3)**2,.48,.022*(dt-3),.007,.009,.008,0,0,9);for(let dt=-1;dt<=1;dt++)q(dt?c:l,-.864+dt*.009,.518,0,.142,.0035,ns/2,ns/2);if(st){for(let dt=0;dt<12;dt++){let v=Hn*dt/12;N(dt%3?C:l,-1.186+.042*sn(v),.692+.042*Bn(v),ut*.099,.016,.011,.009,v)}N(c,-1.186,.692,ut*.107,.036,.036,.012),N(l,-1.186,.692,ut*.118,.018,.018,.008)}}for(let _ of[-1.5,-.5,.5,1.5])ot(_);b=0;let vt=.882,Bt=.318;it(p,[vt,Bt,-.66],[vt,Bt,.66],.03,.03,20),rt(c,[[-1.085,.711,0],[-.873,.664,0],[-.417,.466,0],[.152,.332,0],[.58,.329,0],[1.37,.329,0]],.03,42,!1,16),it(a,[-1.046,.712,-.334],[-1.046,.712,.334],.017);for(let _ of K){it(h,[-1.046,.712,.315*_],[-1.046,.712,.341*_],.02),rt(d,[[-1.11,.484,.057*_],[-1.035,.68,.097*_],[-1.044,.72,.184*_],[-1.053,.673,.27*_],[-1.126,.491,.314*_]],.019);for(let ut of[-.134,.134]){let ct=(.178+ut)*_;it(C,[-1.13,.482,ct],[-1.043,.726,(.18+ut*.61)*_],.009),N(h,-1.043,.73,(.18+ut*.61)*_,.014,.026,.013)}rt(A,[[-1.134,.442,.404*_],[-.985,.427,.387*_],[-.635,.38,.375*_],[.21,.334,.185*_],[.53,.33,.175*_],[.57,.35,.175*_]],.006);for(let ut of[1,2]){let ct=(ut-.5)*.355*_;for(let et of K)rt(A,[[-1.437,.592,ct+.065*et],[-1.257,.594,ct+.122*et],[-1.04,.584,ct+.139*et],[-.78,.632,ct+.12*et],[-.46,.664,ct*.9+.066*et],[-.16,.627,ct*.62+.056*et],[.226,.677,.067*_+.004*et]],.0025,26)}G(c,vt,.347,.298*_,.182,.064,.051);let st=.505*_;q(c,vt,Bt,st,Bt-.019,.019,0,0,96);for(let ut of K)q(C,vt,Bt,st+.014*ut,Bt-.012,.003,0,0,96),q(d,vt,Bt,st+.014*ut,Bt-.027,.006,0,0,96);for(let ut=0;ut<30;ut++){let ct=ut*Hn/30,et=gt=>[vt+Bn(ct)*gt,Bt+sn(ct)*gt,st+_*(gt-.1)*.027];it(a,et(.046),et(.306),.008,.005,8),it(d,et(.065),et(.081),.0085,.008,8),it(d,et(.275),et(.288),.0059,.0056,8),N(C,...et(.3),.008,.008,.021,0,0,8)}for(let[ut,ct,et,gt,yt]of[[.398,.09,.039,.048,a],[.488,.062,.05,.051,p],[.55,.109,.051,.026,a],[.654,.032,.028,.022,h],[.685,.023,.023,.018,l]])it(yt,[vt,Bt,ut*_],[vt,Bt,(ut+ct)*_],et,gt,24);for(let[ut,ct]of[[.481,.047],[.544,.05],[.564,.048],[.629,.033],[.653,.028]])q(l,vt,Bt,ut*_,ct,.003,0,0,30);it(A,[vt,.267,.671*_],[vt,.377,.671*_],.0055,.0074)}function k(_,st,ut,ct,et,gt=!1){let yt=(dt,v,D,J)=>{let Q=([V,nt])=>gt?[_,st+nt,ut+V]:[_+V,st+nt,ut];it(dt,Q(v),Q(D),J,J,6)};for(let dt of K){for(let v=-ct-et;v<=ct+et;v+=.043){let D=Math.max(-ct,-et-v),J=Math.min(ct,et-v);J-D<.001||yt(c,[D,dt*(D+v)],[J,dt*(J+v)],.0037)}yt(C,[dt*ct,-et],[dt*ct,et],.007),yt(C,[-ct,dt*et],[ct,dt*et],.007)}}let U=.963;G(a,U,.38,0,.89,.047,.787),G(d,U,.41,0,.86,.016,.731),G(p,U,.433,0,.77,.022,.652),G(C,.591,.445,0,.038,.056,.56);for(let _ of K){let st=_*.39;G(a,U,.552,st,.88,.296,.021),G(c,U,.896,st,.88,.082,.021),G(c,U,.592,st,.898,.024,.043),G(C,U,.6,st,.892,.005,.045);for(let ct of[U-.306,U+.306])G(a,ct,.771,st,.268,.17,.021);k(U,.778,.397*_,.175,.083);for(let ct of[.528,.776,1.15,1.4])G(c,ct,.765,_*.4,.018,.341,.021),G(d,ct,.774,_*.413,.005,.334,.003);for(let ct of[.431,.562,.625,.677,.878,.9])G(ct===.625||ct===.9?C:d,U,ct,_*.404,.882,.01,.005);for(let ct=0;ct<12;ct++){let et=.56+ct*.073;rt(ct%2===0?d:C,[[et-.03,.652,_*.406],[et,.629,_*.406],[et+.03,.652,_*.406],[et,.673,_*.406]],.0035,8,!0),N(g,et,.652,_*.406,.005,.005,.003,0,0,7)}for(let ct=0;ct<6;ct++){let et=.6+ct*.145;for(let gt of K)rt(ct%2===0?d:p,Array.from({length:18},(yt,dt)=>{let v=.051-.0023*dt,D=dt*.52;return[et+gt*(.024+Bn(D)*v),.498+gt*v*sn(D),_*.403]}),.004,22)}for(let ct of[.651,1.269])rt(C,[[ct-.086,.776,.405*_],[ct,.704,.405*_],[ct+.086,.776,.405*_],[ct,.849,.405*_]],.004,8,!0),N(d,ct,.776,.405*_,.043,.041,.009),q(C,ct,.776,.413*_,.022,.003);let ut=_*.274;G(a,1.405,.663,ut,.022,.537,.231),G(c,1.423,.673,_*.157,.028,.54,.026),G(f,1.416,.668,_*.076,.026,.545,.147);for(let ct of[.453,.563,.828,.915])G(C,1.434,ct,_*.076,.007,.009,.144),G(p,1.43,ct,ut,.015,.025,.22);G(d,1.434,.68,_*.015,.008,.535,.02),q(l,1.455,.648,_*.045,.019,.003,ns/2,ns/2),N(C,1.442,.665,_*.045,.014,.009,.009);for(let ct of[.502,.834])G(C,1.441,ct,.158*_,.014,.032,.106);G(a,.526,.756,.275*_,.022,.215,.236),G(d,.511,.756,.275*_,.009,.149,.15),G(C,.501,.756,.275*_,.009,.103,.103,0);for(let ct=0;ct<5;ct++){let et=.47+ct*.086;rt(ct%2===0?d:C,[[1.421,et,.198*_],[1.421,et+.037,.281*_],[1.421,et,.36*_],[1.421,et-.037,.281*_]],.003,8,!0),N(f,1.423,et,.281*_,.008,.012,.032)}for(let ct of K)rt(d,[[1.436,.628+.13*ct,.039*_],[1.436,.65+.13*ct,.062*_],[1.436,.62+.13*ct,.107*_]],.003);for(let ct of[.49,.846])for(let et of[.132,.182])N(p,1.45,ct,et*_,.005,.005,.005,0,0,8);for(let ct of[.63,.842,1.071,1.245])G(C,ct,.406,_*.402,.017,.034,.008),N(p,ct,.406,_*.408,.006,.006,.004,0,0,8)}G(a,.526,.531,0,.026,.263,.776),G(a,.526,.911,0,.022,.106,.776),k(.519,.758,0,.16,.103,!0),G(A,.342,.381,0,.366,.05,.36),G(a,.165,.498,0,.024,.23,.36),G(c,.142,.613,0,.118,.027,.396),G(C,.083,.613,0,.01,.013,.396);for(let _ of K){G(a,.26,.5,_*.173,.204,.211,.017),G(c,.261,.607,_*.175,.206,.018,.028);for(let st of[.422,.577])G(d,.263,st,_*.186,.203,.015,.009),G(d,.149,st,_*.084,.017,.014,.181);it(c,[.374,.389,_*.17],[.374,.656,_*.17],.01),N(h,.374,.658,_*.17,.016,.018,.016),q(C,.257,.5,_*.185,.045,.005,0,0,18),rt(d,Array.from({length:20},(st,ut)=>{let ct=ut*.478,et=.04-.0017*ut;return[.257+et*sn(ct),.5+et*Bn(ct),_*.187]}),.003,22);for(let st=0;st<4;st++){let ut=(.028+st*.043)*_;rt(C,[[.149,.446,ut],[.149,.498,ut+.018],[.149,.555,ut],[.149,.498,ut-.018]],.003,8,!0)}}G(A,.355,.416,0,.238,.02,.236),Z(I,[[.407,.436,0,.079,.102],[.422,.47,0,.09,.1],[.415,.556,0,.067,.086],[.394,.653,0,.065,.118],[.4,.704,0,.047,.097],[.399,.731,0,.028,.036]]),N(p,.41,.53,0,.078,.026,.095),G(l,.335,.53,0,.013,.036,.05);for(let _ of K){N(I,.343,.464,.061*_,.124,.047,.045,-.095),rt(g,[[.4,.724,.058*_],[.359,.697,.069*_],[.333,.67,.016*_],[.332,.639,-.048*_]],.011),rt(d,[[.4,.73,.052*_],[.358,.704,.063*_],[.329,.678,.016*_],[.327,.647,-.048*_]],.004),N(I,.351,.582,.123*_,.055,.053,.048),N(I,.401,.659,.104*_,.046,.052,.045),rt(p,[[.427,.677,.139*_],[.412,.653,.152*_],[.364,.589,.17*_],[.262,.653,.119*_]],.002),it(I,[.406,.677,.103*_],[.356,.583,.123*_],.042,.05),it(I,[.356,.583,.123*_],[.256,.655,.081*_],.054,.041),it(p,[.26,.652,.08*_],[.24,.664,.075*_],.036,.032),N(m,.224,.676,.071*_,.03,.026,.023,-.28);for(let st=0;st<4;st++)N(m,.202,.661+st*.009,.072*_,.008,.006,.018)}it(m,[.395,.715,0],[.39,.773,0],.028),Z(m,[[.365,.737,0,.027,.025],[.372,.752,0,.041,.041],[.385,.792,0,.058,.052],[.39,.825,0,.054,.051],[.396,.851,0,.027,.031]]),N(A,.411,.816,0,.054,.056,.058),N(A,.394,.835,0,.056,.032,.054),rt(A,[[.378,.817,.049],[.346,.819,.035],[.337,.82,0],[.346,.819,-.035],[.378,.817,-.049]],.005),N(A,.428,.845,0,.031,.038,.033),G(c,.409,.857,0,.105,.022,.098,.09),G(p,.438,.882,0,.061,.043,.081,-.15),G(d,.415,.878,0,.073,.009,.087,.06),N(m,.324,.782,0,.01,.021,.008,-.19),N(m,.321,.773,0,.009,.006,.011),N(m,.333,.748,0,.006,.011,.015),N(d,.327,.759,0,.004,.002,.014),N(A,.336,.74,0,.004,.006,.015);for(let _ of K)rt(A,[[.327,.8,_*.008],[.331,.804,_*.02],[.341,.806,_*.032],[.349,.802,_*.039]],.002,10),rt(A,[[.323,.767,_*.003],[.326,.766,_*.014],[.332,.759,_*.02]],.002,8),N(g,.332,.793,_*.02,.005,.003,.011),N(A,.329,.793,_*.019,.003,.003,.004),rt(A,[[.328,.793,_*.008],[.331,.796,_*.02],[.341,.795,_*.032]],.0015,8),N(m,.395,.788,_*.051,.013,.016,.008),rt(A,[[.368,.832,.044*_],[.377,.804,.055*_],[.376,.781,.052*_],[.366,.747,.035*_],[.346,.737,.012*_]],.0025);let Y=.767,at=.89,At=.6475;function ft(_,st,ut=0){return[Y+_*at*sn(st),1.057-.142*(.72*_*_+.28*_**4)+ut,At*_*Bn(st)]}Mt(a,32,112,(_,st)=>ft(1e-4+.9999*_,st*Hn));for(let _=0;_<36;_++){let st=(_+.5)*Hn/36;rt(c,Array.from({length:9},(et,gt)=>ft(gt/8,st,-.006)),.006,18);let ut=ft(1,st,-.006);N(C,...ut,.012,.01,.012,0,0,9);let ct=(et,gt)=>ft(et,st+gt*Hn/36,.003);if(rt(_%2?d:C,[ct(.88,0),ct(.922,.45),ct(.959,0),ct(.922,-.45)],.004,8,!0),N(f,...ct(.922,0),.017,.004,.017),_%2===0){let et=Array.from({length:22},(gt,yt)=>{let dt=yt*Hn/22;return ct(.458+.195*sn(dt),Bn(dt)*(.48+.252*sn(dt)))});rt(d,et,.002,25,!0),rt(f,Array.from({length:19},(gt,yt)=>ct(.39+yt*.011,sn(yt*.431)*.292)),.003,24)}rt(C,Array.from({length:23},(et,gt)=>{let yt=gt/22,dt=.066*(1-.86*yt),v=yt*Hn*1.3;return ct(.794+dt*sn(v),.07+dt*5.6*Bn(v))}),.003,24)}for(let[_,st,ut]of[[1,c,.012],[.983,C,.004],[.973,d,.005],[.869,d,.006],[.859,C,.004],[.716,f,.007],[.704,C,.004],[.162,C,.005],[.135,d,.006]])mt(st,Y,ft(_,0,.003)[1],0,at*_,At*_,ut,98);j(),w=0;let $=o(2303017,.61),T=o(4604728,.78),_t=o(1053460,.62),wt=o(11899225,.3,.6),tt=O(16766621),lt=ni(8484189,.14);G($,0,.323,0,3.46,.64,1.534),G(wt,0,.615,0,3.49,.013,1.56),G(_t,0,.67,0,3.588,.08,1.654),G(tt,0,.708,0,3.597,.01,1.663),G(T,0,.728,0,3.678,.032,1.76),G(wt,0,.746,0,3.681,.006,1.762),G(lt,0,.757,0,3.686,.018,1.764),G(T,0,.766,0,3.357,.008,1.491);for(let _ of K){G(C,0,.77,.789*_,3.481,.002,.004),G(C,1.74*_,.77,0,.004,.002,1.582);for(let st=-16;st<=16;st++)G(wt,.1*st,.771,.796*_,.002,.001,st%5?.011:.025)}let Tt=o(987925),Qt=o(1382939,.62,.23);G(_t,0,-.06,0,13,.11,13);for(let _=-6;_<=6;_++)for(let st=-6;st<=6;st++)G(_%2===st%2?Qt:_t,_*.867,-.015,st*.867,.863,.03,.863);for(let _=0;_<144;_++){let st=Hn*_/144;G(_%3===1?Tt:_t,5.09*Bn(st),2.32,5.09*sn(st),.227,4.72,.09,0,st),G(_%9===0?wt:Qt,5.006*Bn(st),2.32,5.006*sn(st),.021,4.72,.084,0,st)}for(let _ of[.108,.19,3.88,3.93,4.13])mt(_===.19||_===3.88?tt:wt,0,_,0,4.932,4.932,.009,180);for(let _ of[2.77,2.83,4.54])mt(wt,0,.001,0,_,_,.003,160);G(_t,0,4.53,0,12,.21,12);for(let _ of[1.95,2,2.1,2.7,3.76])mt(_===2?tt:wt,0,4.39,0,_,_,.018,128);for(let _=0;_<9;_++){let st=_*Hn/9;it(Qt,[2.55*Bn(st),4.41,2.55*sn(st)],[2.55*Bn(st),4.16,2.55*sn(st)],.078),it(tt,[2.55*Bn(st),4.17,2.55*sn(st)],[2.55*Bn(st),4.149,2.55*sn(st)],.063)}j(!1);function Dt(_,st,ut){let ct=document.createElement("canvas");ct.width=_,ct.height=st,ut(ct.getContext("2d"),_,st);let et=new Ai(ct);return et.colorSpace=ye,et.anisotropy=4,et}let Lt=Dt(128,128,_=>{let st=_.createRadialGradient(64,64,0,64,64,64);st.addColorStop(0,"#000"),st.addColorStop(.31,"#0009"),st.addColorStop(.62,"#0004"),st.addColorStop(1,"#0000"),_.fillStyle=st,_.fillRect(0,0,128,128)});function Pt(_,st,ut,ct,et,gt=.7){let yt=new ee(new Ne(ct,et),new nn({transparent:!0,map:Lt,opacity:gt,depthWrite:!1}));yt.rotation.x=-ns/2,yt.position.set(_,st,ut),n.add(yt)}for(let _ of[-1.5,-.5,.5,1.5]){let st=_*.355;Pt(-.786,.772,st,1.57,.52,.47);for(let ut of[-1.06,-.395])for(let ct of K)Pt(ut,.772,st+.081*ct,.221,.16,.87)}Pt(.853,.772,0,2.11,1.58,.76);for(let _ of K)Pt(vt,.772,.505*_,.69,.146,.95);Pt(0,.004,0,7.24,3.84,.85);function H(_,st,ut,ct,et,gt,yt){let dt=Dt(1280,256,(D,J)=>{D.fillStyle="#f4d6a6",D.textAlign="center",D.font='100px "Songti SC","Noto Serif CJK SC",serif',D.fillText(_,J/2,131),D.font="37px Georgia,serif",D.fillStyle="#baa582",D.fillText(st,J/2,220)}),v=new ee(new Ne(yt,yt/5),new nn({map:dt,transparent:!0,depthWrite:!1}));v.position.set(ut,ct,et),v.rotation.y=gt,n.add(v)}for(let _ of K)H(_>0?"\u79E6 \u9675 \u4E8C \u53F7 \u94DC \u8F66 \u9A6C":"\u4E8C \u53F7 \u94DC \u8F66 \u9A6C  \xB7  \u539F \u5F69 \u63A8 \u60F3",_>0?"Q I N   \xB7   B R O N Z E   C A R R I A G E   I I":"C O L O U R    S T U D Y",0,.396,.77*_,_>0?0:ns,1.42),H("\u9A77 \u9A6C \u5B89 \u8F66","3.17 m    \xD7    1.06 m",1.733*_,.398,0,_*ns/2,1.17);let M=(_,st,ut=0,ct=0,et=1.31)=>[_,st,Uf(_-ut,st-ct),Uf(et-1.62,Ff(_-ut,st-ct))],R=innerWidth/innerHeight<.82,W=innerWidth/innerHeight<1.14,ht=[{name:"\u9A77\u9A6C\u5B89\u8F66",at:R?M(-3.41,3.073,-.442,.137,1.286):W?M(-2.46,3.32,-.21,.13,1.29):M(-1.63,2.46,-.13,.08,1.29),note:"1980 \u5E74\uFF0C\u5C01\u571F\u897F\u4FA7\u51FA\u571F\u4E24\u4E58\u94DC\u8F66\u9A6C\u3002\u8FD9\u91CC\u4EE5\u865A\u62DF\u5C55\u53F0\u5355\u72EC\u5C55\u793A\u4E8C\u53F7\u5B89\u8F66\uFF0C\u901A\u957F\u7EA6 3.17 \u7C73\u3001\u9AD8\u7EA6 1.06 \u7C73\uFF0C\u7EA6\u4E3A\u5B9E\u8F66\u7684\u4E00\u534A\u3002"},{name:"\u4E24\u670D\u4E24\u9A96",at:R?M(-3.695,.33,-1.158,.04,1.336):M(-2.46,.5,-1.22,.04,1.433),note:"\u4E2D\u95F4\u4E3A\u4E24\u5339\u670D\u9A6C\uFF0C\u5916\u4FA7\u4E3A\u4E24\u5339\u9A96\u9A6C\u3002\u53EF\u8FD1\u770B\u91D1\u94F6\u7EDC\u9970\u4E0E\u7F30\u7EF3\uFF0C\u7EC6\u90E8\u8FDE\u63A5\u65B9\u5F0F\u7ECF\u8FC7\u7B80\u5316\u3002"},{name:"\u5FA1\u5B98\u524D\u5BA4",at:R?M(-.37,1.54,.347,0,1.386):M(-.22,1.177,.31,0,1.421),note:"\u524D\u5BA4\u7A84\u5C0F\uFF0C\u5FA1\u5B98\u8DFD\u5750\u6267\u7F30\u3002\u540E\u5BA4\u8F83\u5BBD\uFF0C\u524D\u9762\u548C\u4E24\u4FA7\u6709\u7A97\uFF0C\u540E\u90E8\u5F00\u95E8\u3002\u8F66\u8EAB\u5F69\u7ED8\u6309\u7EB9\u6837\u7C7B\u578B\u4F5C\u793A\u610F\u3002"},{name:"\u8206\u7A97\u4E0E\u8F66\u8F6E",at:R?M(1.189,2.073,.953,.397,1.29):M(1.123,1.58,.953,.397,1.294),note:"\u4E24\u8F6E\u5404\u6709\u4E09\u5341\u8F90\u3002\u900F\u8FC7\u8F6E\u8F90\u53EF\u4EE5\u770B\u5230\u8F66\u8F74\uFF0C\u8F66\u8206\u4E0A\u90E8\u4E3A\u83F1\u683C\u7A97\u3002\u94DC\u9508\u3001\u7EB9\u9970\u548C\u8272\u6CFD\u5747\u4E3A\u89C6\u89C9\u63A8\u60F3\u3002"},{name:"\u8F66\u540E\u4E0E\u7BF7\u76D6",at:R?M(3.668,-.701,1.07,0,1.32):M(2.627,-.715,1.204,0,1.35),note:"\u7A79\u7ABF\u72B6\u8F66\u76D6\u8986\u76D6\u524D\u540E\u4E24\u5BA4\uFF0C\u8FB9\u7F18\u5916\u4F38\u3002\u5B89\u8F66\u53EF\u4F9B\u5750\u4E58\uFF0C\u590D\u539F\u4E2D\u672A\u5047\u8BBE\u4E58\u5BA2\u7684\u8EAB\u4EFD\u3002"},{name:"\u539F\u5F69\u63A8\u60F3",at:R?M(-3.41,-3.073,-.442,-.137,1.286):W?M(-2.46,-3.32,-.21,-.13,1.29):M(-1.72,-2.41,-.17,-.11,1.325),note:"\u8D70\u5230\u5C55\u53F0\u53E6\u4E00\u4FA7\uFF0C\u94DC\u9508\u5916\u89C2\u4F1A\u8FC7\u6E21\u5230\u767D\u9A6C\u4E0E\u767D\u5E95\u5F69\u7ED8\u7684\u63A8\u60F3\u8272\u3002\u989C\u8272\u53D6\u610F\u4E8E\u6B8B\u7559\u989C\u6599\uFF0C\u5177\u4F53\u8272\u76F8\u3001\u7EB9\u6837\u4E0E\u5206\u5E03\u4E3A\u793A\u610F\u3002"}];return{scene:n,spawn:ht[0].at,stops:ht,walkable:(_,st)=>Ff(_,st)<4.69&&(Math.abs(_)>1.986||Math.abs(st)>1.027),height:()=>0,update:(_,st)=>{if(!st)return;let ut=Ro.smoothstep(-st.position.z,.75,1.38);for(let[ct]of P)ct.userData.paint.factor.value=ut}}}var ii=n=>document.getElementById(n),Kl={tomb:["\u5C01\u571F\u4E0B\u7684\u4E3B\u5893\u5BA4","\u5C1A\u672A\u53D1\u6398\u3000\xB7\u3000\u6587\u732E\u63A8\u60F3",Tf],pit:["\u4E00\u53F7\u5175\u9A6C\u4FD1\u5751","\u9675\u56ED\u4E1C\u4FA7\u3000\xB7\u3000\u4E1C\u7AEF\u5C40\u90E8\u590D\u539F",Rf],bronze:["\u4E8C\u53F7\u94DC\u8F66\u9A6C","\u5C01\u571F\u897F\u4FA7\u51FA\u571F\u3000\xB7\u3000\u865A\u62DF\u5C55\u53F0",Pf]};function Lf(n,t,e,i,s,r){let o=hf(t),a=0,c=!1,A,l,h,d,u=0,m=0,g=0,p=0,f=0,C=0,B=-1,E=!0,S={},I=new Set,P=[0,0],O=ii("bStick"),w=new _e(64,1,.035,185),b=K=>Math.min(1.41,Math.max(-1.42,K)),F=ii("below"),z=ii("bName");function j(){I.clear(),C=0,h=d=null,P.fill(0),O.firstElementChild.style.transform=""}function G(K){B=K;let ot=A.stops[K];if(location.protocol!=="file:"){let vt=K?l==="tomb"&&K===1?"/overview":l==="tomb"&&K===4?"/cutaway":"/"+(K+1):"";history.replaceState(null,"",location.pathname+location.search+"#"+l+vt)}z.textContent=ot.name+(ot.quote?"  \xB7  \u300C"+ot.quote+"\u300D":""),ii("bText").textContent=ot.note,Array.from(ii("bStops").children).forEach((vt,Bt)=>vt.classList.toggle("sel",K===Bt))}function N(K){j(),a=0;let ot=A.stops[K];[u,m,g,p=-.1]=ot.portrait&&innerWidth/innerHeight<.61?ot.portrait:ot.at,c=!!ot.eye,A.cutaway?.(ot.cut),f=ot.eye??A.height(u,m)+1.62,E=!0,G(K);let vt=ii("bStops"),Bt=vt.children[K];vt.scrollLeft=Bt.offsetLeft-vt.clientWidth*.5+Bt.offsetWidth*.5}function it(K,ot=0){l=K,A=S[K]??=Kl[K][2](s,r),o.open(A),F.dataset.room=K,ii("bTitle").textContent=Kl[K][0],ii("bBadge").textContent=Kl[K][1];for(let vt of document.querySelectorAll("#rooms button"))vt.classList.toggle("sel",K===vt.dataset.room);ii("bStops").replaceChildren(...A.stops.map((vt,Bt)=>{let k=document.createElement("button");return k.textContent=vt.name,k.onclick=()=>N(Bt),k.title="\u524D\u5F80"+vt.name,k})),N(A.stops[ot]?ot:0)}document.querySelectorAll("#rooms button").forEach(K=>K.onclick=()=>i(K.dataset.room));function rt(K){o.close(),document.body.classList.toggle("clean",K),F.classList.toggle("clean",K),ii("bHide").textContent=K?"\u663E\u793A\u754C\u9762":"\u51C0\u89C8"}ii("bHide").onclick=()=>rt(!F.classList.contains("clean")),n.addEventListener("wheel",K=>{q()&&(K.preventDefault(),a=Math.max(-9,Math.min(34,a-K.deltaY*.034)))},{passive:!1});let q=()=>e()&&!document.querySelector("dialog[open]");addEventListener("blur",j),document.addEventListener("visibilitychange",j),addEventListener("keydown",K=>{if(!q()||K.altKey||K.ctrlKey||K.metaKey)return;let ot=K.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","ShiftLeft","ShiftRight"].includes(ot)&&(K.preventDefault(),I.add(ot)),ot==="KeyH"&&!K.repeat&&ii("bHide").click(),ot==="Space"&&(K.preventDefault(),K.repeat||N((B+1)%A.stops.length))}),addEventListener("keyup",K=>I.delete(K.code)),n.addEventListener("pointerdown",K=>{!q()||h||(n.setPointerCapture(K.pointerId),h={id:K.pointerId,x:K.clientX,y:K.clientY})}),n.addEventListener("pointermove",K=>{if(!q()||h?.id!==K.pointerId)return;let ot=2.75/Math.max(435,Math.min(innerWidth,innerHeight));g-=(K.clientX-h.x)*ot,p=b(p+(K.clientY-h.y)*ot),h.x=K.clientX,h.y=K.clientY});for(let K of["lostpointercapture","pointercancel","pointerup"])n.addEventListener(K,ot=>{ot.pointerId===h?.id&&(h=null)}),O.addEventListener(K,ot=>{ot.pointerId===d&&(P.fill(0),d=null,O.firstElementChild.style.transform="")});function mt(K){let ot=O.getBoundingClientRect(),vt=K.clientX-ot.x-ot.width/2,Bt=K.clientY-ot.y-ot.height/2,k=Math.max(ot.width*.35,Math.hypot(vt,Bt));P[0]=vt/k,P[1]=-Bt/k,O.firstElementChild.style.transform="translate("+vt/k*24+"px,"+Bt/k*24+"px)"}O.onpointerdown=K=>{d=K.pointerId,O.setPointerCapture(K.pointerId),mt(K)},O.onpointermove=K=>{K.pointerId===d&&mt(K)},n.addEventListener("dblclick",()=>{q()&&N(B)});let Mt=K=>Number(I.has(K));function Z(K){if(!q()||!A||document.hidden){j();return}let ot=C?Math.min(.075,(K-C)/1e3):1/60;C=K;let vt=Mt("ArrowLeft")-Mt("ArrowRight");g+=ot*1.96*vt;let Bt=Mt("KeyD")-Mt("KeyA")+P[0],k=Mt("KeyW")-Mt("KeyS")+Mt("ArrowUp")-Mt("ArrowDown")+P[1],U=(l==="bronze"?1.43:l==="pit"?2.17:3.1)*ot*(Mt("ShiftLeft")||Mt("ShiftRight")?1.86:1),Y=U/Math.max(1,Math.hypot(Bt,k));if(Bt||k){c&&(c=!1,E=!0,A.cutaway?.(!1),A.stops[B].cut?([u,m,g,p]=A.stops[3].at,G(3)):(p=.08,G(0)),f=A.height(u,m)+1.62);let At=Math.ceil(U/.05),ft=Y*(Math.cos(g)*Bt-Math.sin(g)*k)/At,$=Y*(-Math.sin(g)*Bt-Math.cos(g)*k)/At;for(let wt=0;wt<At;wt++)A.walkable(u+ft,m)&&(u+=ft),A.walkable(u,m+$)&&(m+=$);let T=l==="bronze"?.48:l==="pit"?1.25:1.36,_t=innerWidth/innerHeight<.61;A.stops.forEach((wt,tt)=>{let lt=_t&&wt.portrait?wt.portrait:wt.at,Tt=Math.hypot(u-lt[0],m-lt[1]);!wt.eye&&Tt<T&&!(l==="tomb"&&Math.hypot(u,m-25.5)<1.44)&&(tt!==B&&G(tt),T=Tt)})}let at=c?A.stops[B].eye:A.height(u,m)+1.62;f+=(at-f)*(1-Math.exp(-ot*21)),w.position.set(u,f,m),w.rotation.set(p,g,0,"YXZ"),w.aspect=innerWidth/innerHeight,w.fov=(innerWidth<720?78:l==="bronze"?56:64)-a,w.updateProjectionMatrix(),A.update(K*.001,w),E&&(t.shadowMap.needsUpdate=!0),A.render?A.render(t,w):t.render(A.scene,w),E=!1}return{open:it,draw:Z,clear(){j(),rt(!1)},refresh(){E=!0}}}function Nf(){let n=Math.PI,t=n*2,{sin:e,cos:i,sqrt:s,abs:r,atan2:o}=Math,a=(M,R=0,W=1)=>Math.max(R,Math.min(M,W)),c=(M,R,W)=>M+(R-M)*W,A=M=>a(M)**2*(3-2*a(M)),l=X,h=(M,R=0,W=0,ht=0)=>{let _=new An;return _.position.set(R,W,ht),M?.add(_),_},d=h(null),u=h(d),m=h(u),g=h(m,0,.592,-.014),p=2180934,f=1454387,C=3234135,B=1123880,E=1055776,S=10302502,I=12799538,P=6563102,O=13084033,w=5518889,b=8999989,F=3417378,z=11635281,j=13938535,G=2104090,N=3418661,it=13209706,rt=12155220,q=10574656,mt=new wn({vertexColors:!0,roughness:.79,metalness:.014,side:ge}),Mt=new Map;function Z(M){return Mt.has(M)||Mt.set(M,new Gt(M)),Mt.get(M)}function K(M){let R=[],W=[],ht=[];function _([v,D,J],Q,V=1){let nt=Z(Q);R.push(v,D,J),W.push(nt.r*V,nt.g*V,nt.b*V)}function st(v,D,J,Q){ht.push(v,D,Q,D,J,Q)}function ut(v,D,J=20,Q=0){let V=R.length/3;for(let pt=0;pt<D.length;pt++){let[It,Ct,Ut,zt=0,Jt=0,Kt=v,Ve=0]=D[pt];for(let xe=0;xe<J;xe++){let Yn=t*xe/J+Ve,Pe=i(7*Yn+.3)+.63*e(11*Yn+1.5),Wn=1+Q*Pe;if(_([zt+Ct*e(Yn)*Wn,It,Jt+Ut*i(Yn)*Wn],Kt,1+Pe*Q*2.2),pt>0){let Sn=V+(pt-1)*J;st(Sn+xe,Sn+(xe+1)%J,Sn+(xe+1)%J+J,Sn+xe+J)}}}let nt=V+J*(D.length-1);for(let pt=1;pt<J-1;pt++)ht.push(V,V+pt+1,V+pt,nt,nt+pt,nt+pt+1)}function ct(v,D,J,Q,V,nt,pt,It=14,Ct=8){let Ut=[];for(let zt=0;zt<=Ct;zt++){let Jt=n*(zt/Ct-.5),Kt=Math.max(.001,i(Jt));Ut.push([J+nt*e(Jt),V*Kt,pt*Kt,D,Q])}ut(v,Ut,It)}function et(v,D,J,Q,V=Q,nt=8){let pt=new l(...D),It=new l(...J),Ct=It.clone().sub(pt).normalize(),Ut=new l(r(Ct.x)<.81?1:0,r(Ct.x)<.81?0:1,0).cross(Ct).normalize(),zt=new l().crossVectors(Ct,Ut),Jt=R.length/3;for(let Kt=0;Kt<nt;Kt++){let Ve=Kt*t/nt,xe=Ut.clone().multiplyScalar(i(Ve)).addScaledVector(zt,e(Ve));_(pt.clone().addScaledVector(xe,Q).toArray(),v),_(It.clone().addScaledVector(xe,V).toArray(),v);let Yn=Jt+2*Kt,Pe=Jt+2*((Kt+1)%nt);st(Yn,Pe,Pe+1,Yn+1)}for(let Kt=1;Kt<nt-1;Kt++)ht.push(Jt,Jt+2*Kt+2,Jt+2*Kt,Jt+1,Jt+2*Kt+1,Jt+2*Kt+3)}function gt(v,D,J,Q=7){for(let V=1;V<D.length;V++)et(v,D[V-1],D[V],J,J,Q)}function yt(v,D,J,Q){let V=R.length/3;D.forEach(([nt,pt,It],Ct)=>{for(let Ut of[-.5,.5])_([nt+Ut*J[0]*Q,pt+Ut*J[1]*Q,It+Ut*J[2]*Q],v);if(Ct){let Ut=V+2*Ct-2;st(Ut,Ut+1,Ut+3,Ut+2)}})}function dt(){let v=new te;v.setAttribute("position",new Wt(R,3)),v.setAttribute("color",new Wt(W,3)),v.setIndex(ht),v.computeVertexNormals(),v.computeBoundingSphere();let D=new ee(v,mt);return D.castShadow=!0,D.receiveShadow=!0,M.add(D),D}return{loft:ut,oval:ct,cylinder:et,cord:gt,tape:yt,finish:dt}}let ot=K(m);ot.loft(p,[[-.048,.132,.089],[.042,.16,.104],[.104,.168,.12],[.156,.164,.118],[.198,.16,.119],[.225,.178,.134,0,0,f],[.25,.187,.14,0,0,C],[.326,.181,.141],[.438,.201,.145,0,-.01],[.493,.207,.127,0,-.01],[.534,.179,.107,0,-.012],[.565,.105,.093,0,-.011],[.578,.071,.07,0,-.012]],48,.017),ot.loft(it,[[.531,.065,.064,0,-.01],[.606,.057,.057,0,-.014],[.67,.064,.068,0,-.014]]),ot.loft(O,[[.543,.096,.087,0,-.014],[.582,.088,.08,0,-.012],[.599,.07,.069,0,-.014]]),ot.loft(E,[[.536,.122,.108,0,-.011],[.582,.098,.09,0,-.011],[.593,.083,.081,0,-.012]]),ot.loft(S,[[.559,.112,.101,0,-.011],[.571,.107,.097,0,-.011]]);for(let M of[-1,1]){let R=[[M*.077,.585,-.08],[M*.078,.553,-.108],[M*.048,.507,-.142],[0,.461,-.165],[-M*.05,.417,-.169],[-M*.103,.365,-.138],[-M*.155,.315,-.092],[-M*.178,.264,-.04]];M<0&&R.splice(4),ot.tape(B,R,[.76,-.75*M,0],.054),ot.tape(S,R.map(([W,ht,_])=>[W+.006,ht,_-.009]),[.76,-.75*M,0],.018),ot.cord(O,R.map(([W,ht,_])=>[W+.016,ht,_-.01]),.003,5)}let vt=[[.158,.152,.06],[.133,.224,.109],[.086,.29,.134],[.036,.352,.145],[-.027,.417,.144],[-.093,.479,.122],[-.136,.511,.089],[-.149,.539,.043],[-.149,.55,-.003],[-.148,.536,-.07],[-.115,.491,-.129],[-.062,.432,-.158],[.009,.373,-.161],[.092,.304,-.131],[.154,.247,-.087],[.172,.176,-.038]];ot.tape(F,vt,[.78,.62,0],.048),ot.tape(b,vt.map(([M,R,W])=>[M,R,W+(W>0?.001:-.001)]),[.78,.62,0],.031);for(let M of[-1,1])ot.cord(w,vt.map(([R,W,ht])=>[R+M*.015,W+M*.012,ht]),.0028,5);for(let[M,R,W]of[[-.078,.468,.128],[.082,.294,.14]])ot.cylinder(z,[M-.019,R-.015,W+.005],[M+.019,R+.015,W+.005],.005),ot.oval(j,M,R,W+.01,.0055,.0055,.004,8,4);ot.loft(B,[[.102,.182,.136],[.202,.175,.133]],36),ot.loft(F,[[.109,.187,.142],[.191,.182,.142]],36),ot.loft(w,[[.119,.188,.143],[.18,.184,.143]],36);for(let M of[.114,.185])ot.loft(b,[[M,.188,.145],[M+.004,.188,.145]],36);for(let M=0;M<15;M++){let R=M*t/15;ot.oval(z,.187*e(R),.15,.145*i(R),.006,.007,.006,8,4)}ot.oval(z,0,.15,-.151,.052,.032,.011),ot.oval(F,0,.15,-.16,.036,.022,.006),ot.oval(j,0,.15,-.166,.012,.012,.005);for(let M of[-.063,.063])ot.loft(b,[[.108,.014,.012,M,.133],[.193,.014,.012,M,.133]],8);ot.finish();let Bt=h(m,.134,.158,.116),k=K(Bt);k.loft(w,[[-.188,.042,.036,.026,.02],[-.177,.084,.05,.018,.023],[-.147,.101,.061,.015,.024],[-.05,.104,.064,.012,.021],[-.019,.087,.052,.015,.02],[.004,.06,.023]],18),k.loft(b,[[-.114,.013,.012,.018,.085],[-.091,.078,.017,.014,.081],[-.062,.099,.03,.012,.067],[-.023,.095,.039,.011,.046],[.003,.069,.043,.005,.023]],20),k.cord(F,[[-.08,-.069,.077],[-.052,-.095,.088],[.015,-.114,.098],[.084,-.092,.087],[.105,-.063,.072]],.004),k.cylinder(w,[.016,-.084,.096],[.016,-.152,.087],.012),k.oval(z,.016,-.106,.103,.015,.016,.007),k.oval(j,.016,-.106,.11,.007,.008,.004,8,5),k.finish();let U=K(g);U.loft(it,[[.027,.024,.042,0,-.043],[.039,.044,.064,0,-.033],[.072,.065,.074,0,-.022],[.108,.076,.088,0,-.011],[.136,.076,.093,0,-.006],[.172,.075,.089,0,-.004],[.203,.067,.078,0,0],[.222,.051,.063],[.235,.016,.019]],28),U.loft(it,[[.08,.01,.009,0,-.096],[.09,.016,.015,0,-.103],[.103,.01,.011,0,-.102],[.133,.007,.008,0,-.095]],12),U.cord(q,[[-.022,.065,-.096],[0,.064,-.099],[.022,.065,-.096]],.0026,6),U.cord(G,[[-.022,.049,-.09],[0,.046,-.096],[.022,.049,-.09]],.002,5);for(let M of[-1,1])U.oval(rt,M*.073,.109,.001,.014,.027,.017),U.oval(it,M*.078,.113,-.004,.011,.019,.01),U.oval(rt,M*.031,.12,-.091,.021,.008,.004,12,5),U.oval(13675912,M*.031,.121,-.095,.015,.0045,.003,10,5),U.oval(G,M*.029,.12,-.098,.004,.0045,.0025,8,5),U.cord(G,[[M*.013,.14,-.098],[M*.038,.142,-.089],[M*.054,.137,-.076]],.0038),U.cord(G,[[M*.072,.096,-.036],[M*.074,.138,-.041],[M*.066,.181,-.049]],.007,6);U.loft(G,[[.05,.04,.045,0,.045],[.077,.064,.07,0,.032],[.133,.079,.086,0,.016],[.166,.082,.096,0,.009],[.187,.079,.102,0,.003],[.215,.067,.085,0,.005],[.233,.05,.061,0,.008],[.247,.02,.028,0,.012]],28,.014);for(let M=-5;M<=5;M++){let R=M/5;U.cord(M%2?2827040:N,[[R*.048,.075,.098-.023*R*R],[R*.069,.128,.103-.035*R*R],[R*.071,.178,.103-.041*R*R],[R*.051,.216,.085-.019*R*R],[R*.024,.24,.053]],.0025,5)}U.oval(G,0,.253,.035,.05,.04,.046,22,12),U.loft(P,[[.228,.04,.045,0,.033],[.24,.046,.046,0,.033],[.247,.041,.044,0,.034]]),U.loft(S,[[.234,.047,.047,0,.033],[.241,.048,.047,0,.033]]),U.cylinder(b,[-.069,.257,.025],[.068,.249,.032],.0045,.0038),U.oval(z,-.067,.257,.025,.0075,.008,.0075,10,6),U.oval(S,.004,.232,.081,.015,.014,.013,10,7),U.finish();let Y=[];for(let M of[-1,1]){let R=h(g,.004,.232,.081),W=K(R),ht=[[0,0,0],[M*.014,-.024,.014],[M*.025,-.082,.03],[M*.022,-.143,.036],[M*.008,-.195+(M>0?.049:0),.04]];W.tape(M===1?I:S,ht,[1,0,0],.019),W.tape(P,ht.map(([_,st,ut])=>[_+.008,st,ut+.001]),[1,0,0],.003),W.finish(),Y.push(R)}let at=[],At=[];for(let M of[-1,1]){let R=h(m,.188*M,.48,0),W=h(R,0,-.284,0),ht=K(R),_=K(W);ht.loft(p,[[-.341,.061,.081,0,0,f],[-.316,.076,.101,0,.012],[-.274,.083,.113,0,.026],[-.224,.081,.101,0,.018,C],[-.19,.084,.11,0,.014],[-.086,.08,.091],[-.013,.074,.081],[.029,.066,.074,-.009*M,0],[.057,.046,.05,-.024*M],[.064,.015,.023,-.027*M]],32,.031),ht.finish(),_.loft(p,[[-.254,.076,.106,0,.045,f],[-.202,.084,.122,0,.056],[-.172,.085,.12,0,.05,C],[-.153,.084,.121,0,.045],[-.052,.084,.118,0,.032],[.001,.078,.098,0,.012],[.053,.057,.061]],32,.037),_.loft(B,[[-.259,.078,.109,0,.045],[-.204,.086,.124,0,.056]],26),_.loft(S,[[-.234,.085,.12,0,.051],[-.215,.086,.123,0,.055]],26),_.loft(O,[[-.245,.082,.116,0,.048],[-.24,.083,.117,0,.05]],26),_.loft(1121050,[[-.26,.069,.094,0,.046],[-.256,.07,.094,0,.045]],24),_.loft(it,[[-.359,.017,.026,0,-.009],[-.341,.022,.037],[-.307,.022,.041],[-.278,.024,.033],[-.234,.024,.03]],14);for(let dt=0;dt<4;dt++){let v=(dt-1.5)*.017;_.oval(it,-M*.007,-.356+.004*r(dt-1),v,.013,.031-.004*r(dt-1),.009,8,5)}_.oval(rt,-M*.019,-.317,-.03,.013,.029,.014,9,6),_.finish(),at.push({upper:R,lower:W,s:M});let st=h(u,.088*M,0,0),ut=h(st,0,-.431,0),ct=h(ut,0,-.431,0),et=K(st),gt=K(ut),yt=K(ct);et.loft(f,[[-.471,.052,.059],[-.392,.057,.06],[-.345,.056,.058],[-.18,.05,.054],[-.06,.05,.061],[.034,.054,.064]],20,.024),et.finish(),gt.loft(f,[[-.405,.038,.042],[-.327,.039,.043],[-.222,.044,.046],[-.123,.069,.074,0,.012],[-.085,.067,.068],[-.06,.072,.075],[.022,.061,.068],[.046,.042,.052]],20,.026),gt.loft(5326135,[[-.408,.049,.05],[-.282,.054,.061,0,.004],[-.199,.064,.068,0,.008],[-.135,.068,.076,0,.011]],18);for(let dt=0;dt<7;dt++){let v=dt/6,D=.05+.018*v,J=-.376+.236*v;gt.loft(dt===6?F:8614490,[[J,D+.002,D+.009,0,.01*v],[J+.011,D+.003,D+.01,0,.01*v]],16)}gt.loft(F,[[-.431,.055,.064],[-.331,.059,.071],[-.315,.059,.073]],18),gt.finish(),yt.loft(F,[[-.078,.055,.127,0,-.059],[-.06,.057,.131,0,-.06],[-.036,.056,.13,0,-.06],[-.014,.054,.093,0,-.025],[.026,.049,.064]],22),yt.loft(2367003,[[-.08,.054,.126,0,-.06],[-.063,.058,.132,0,-.06]],24),yt.oval(w,0,-.037,-.147,.049,.026,.05,16,8),yt.finish(),At.push({thigh:st,knee:ut,ankle:ct,s:M})}let ft=80,$=[[-.408,B],[-.393,E],[-.392,I],[-.379,S],[-.378,B],[-.356,B],[-.355,10122822],[-.351,z],[-.35,f],[-.33,p],[-.248,p],[-.175,p],[-.092,p],[-.036,p],[.038,p],[.086,p],[.125,f]],T=new te,_t=new oe(new Float32Array(ft*$.length*3),3);_t.setUsage(fl);let wt=[],tt=[],lt=[];for(let M=0;M<ft;M++)lt.push([e(M*t/ft),i(M*t/ft),M*t/ft]);$.forEach(([M,R],W)=>{for(let ht=0;ht<ft;ht++){let _=lt[ht][2],st=ht+W*ft,ut=W*ft+(ht+1)%ft;W&&tt.push(st-ft,ut-ft,st,ut-ft,ut,st);let ct=Math.round((.415-.17*(M+.408))*ft),et=W===4&&ht%4===0||W===5&&ht%4===2,gt=Z(et?9070400:ht===ct&&M>-.35?E:ht===ct+1&&M>-.35?C:R),yt=.94+.077*i(13*_+.36)+.036*i(20*_);wt.push(gt.r*yt,gt.g*yt,gt.b*yt)}}),T.setIndex(tt),T.setAttribute("position",_t),T.setAttribute("color",new Wt(wt,3)),T.boundingSphere=new Un(new l(0,-.17,0),.95);let Tt=new ee(T,mt);Tt.castShadow=!0,Tt.receiveShadow=!0,u.add(Tt);let Qt=new l,Dt=0,Lt=0,Pt=0;function H(M,R){M=a(M,0,.08),Lt+=M,Pt=c(Pt,a(R,0,11),1-Math.exp(-M*(R>Pt?11:14)));let W=A(Pt/.9),ht=A((Pt-2.75)/2.25),_=A((Pt-5.4)/5.5),st=c(.685+.255*Pt,1.42+.074*Pt,ht);Dt=(Dt+M*st*W)%1;let ut=.411+.009*ht+.023*_,ct=Math.min(.583-.139*ht,2*st*ut/Math.max(Pt,.01)),et=Pt*ct/(2*st),gt=(Dt+.25-.5*ct)*t,yt=e(Lt*2.15),dt=.033*W+.142*ht+.081*_,v=e(gt-.09),D=i(2*t*(Dt+.036)),J=.908+yt*.0025+W*(-.043-.028*D)+ht*(-.011-.009*D);for(let Q of At){let V=(Dt+(Q.s===1?.5:0))%1,nt=V<ct,pt=nt?V/ct:(V-ct)/(1-ct),It=nt?0:e(pt*n),Ct=nt?(2*pt-1)*et:et*i(pt*n)+Math.min(.108+ht*.042,et*(1-ct)/(n*ct))*e(2*pt*n)*(1-.68*A(2*pt-1))*W,zt=(nt?.144*(1-A(pt/.19))-(.28+.28*ht)*A((pt-.76)/.24):c(-.28-.28*ht,.144,A(1.38*pt))-(.23+.48*ht)*It*(1+.47*e(pt*t)))*W,Jt=.08+Math.max(.19*-e(zt),.055*e(zt))+It**1.62*(.062+.059*ht+.015*_)*(1+.88*e(pt*t))*W;Q.z=Ct,Q.foot=zt,Q.y=Jt,J=Math.min(J,Jt+s(.858**2-Ct*Ct))}u.position.set(-v*.023*W,J,0),m.rotation.set(-dt+.005*yt,-i(gt-.22)*W*(.132+.132*ht),.029*v*W+.006*e(Lt*1.42),"YXZ"),g.rotation.set(dt*.83+e(gt*2)*.019*W+.012*yt,-m.rotation.y*.77+.043*e(Lt*.87),-m.rotation.z*.75);for(let Q of At){let V=J-Q.y,nt=Math.acos(a(Math.hypot(V,Q.z)/.862)),pt=o(-Q.z,V)+nt;Q.thigh.rotation.x=pt,Q.knee.rotation.x=-2*nt,Q.ankle.rotation.x=Q.foot-pt+2*nt,Q.ankle.rotation.y=-Q.s*.053,Q.kz=-.431*e(pt),Q.ky=-.431*i(pt)}for(let{upper:Q,lower:V,s:nt}of at){let pt=nt*i(gt-.18)*(.365+ht*.34+_*.106)*W,It=.186+.115*W+.83*ht+.16*_;Q.rotation.set(pt-.416*It+dt*.51+.02*yt,.035*nt,nt*(.161+.101*ht+.019*r(pt))),V.rotation.set(It+pt*.14+.026*e(2*gt)*W,.16*nt,-nt*(.047+.122*ht))}Bt.rotation.set(.058-.112*i(gt-.45)*W,.57,.041+.069*e(2*gt-.55)*W);for(let Q=0;Q<2;Q++)Y[Q].rotation.x=-.09-.29*W-.4*ht-.118*e(gt*2-Q*.62)*W,Y[Q].rotation.z=.077*e(Lt*2.38+Q)+.197*e(gt-.88*Q)*W;for(let Q=0;Q<$.length;Q++){let V=$[Q][0],nt=a((.113-V)/.521),pt=nt**1.62,It=Pe=>{if(V>=0)return 0;let Wn=V/Math.min(-.22,Pe.ky),Sn=Math.min(1.09,Wn),Mi=c(Sn,A(Sn*.98),.41);return Pe.kz*Mi},Ct=It(At[0]),Ut=It(At[1]),zt=A((V+.091)/.216),Jt=Math.max(0,-Ct,-Ut),Kt=Math.max(0,Ct,Ut),Ve=(Kt-Jt)*.415+.011*pt,xe=.145+.012*nt+.03*pt+(Kt+Jt)*.462,Yn=.185+.041*nt+.036*pt+r(Ct-Ut)*.065;for(let Pe=0;Pe<ft;Pe++){let[Wn,Sn,Mi]=lt[Pe],Ls=e(12*Mi+.24*nt)+.48*i(19*Mi+nt*.73),Lr=(.003+.014*pt)*Ls,Ns=.008*i(4*Mi)+.016*ht+.015*e(gt*2+Mi*3-.72)*W,qo=(Yn+Lr)*Wn+.014*pt*W*e(gt-.64),Zo=Ve+(xe+Lr)*Sn+Wn*(Ut-Ct)*.206+.022*ht*pt;Qt.set(.176*Wn,V+.024,.131*Sn).applyQuaternion(m.quaternion),_t.setXYZ(Q*ft+Pe,c(qo,Qt.x,zt),c(V+pt*Ns,Qt.y,zt),c(Zo,Qt.z,zt))}}_t.needsUpdate=!0,T.computeVertexNormals()}return H(0,0),{root:d,animate:H}}var Ge=[{name:"\u5916\u4E1C\u95E8",at:[554,0],angle:-Math.PI/2},{name:"\u4E09\u51FA\u9619",at:[453,0],angle:-Math.PI/2},{name:"\u5185\u4E1C\u95E8",at:[344,0],angle:-Math.PI/2},{name:"\u5C01\u571F",at:[195,0],angle:-Math.PI/2},{name:"\u5BDD\u6BBF",at:[-128,231],angle:0},{name:"\u5317\u533A",at:[-128,358],angle:0}],Fi=2161;var ql=(n,t)=>Math.round((t+830)*2)*Fi+Math.round((n+500)*2),rn=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),is=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e],kE=n=>[n%Fi/2-500,Math.floor(n/Fi)/2-830],$A=[Ge[0].at,Ge[1].at,Ge[2].at,Ge[3].at,[195,193],[-128,193],Ge[4].at,[-128,201],[-173,201],[-173,288],[-128,288],Ge[5].at];function Of(n){let t=(l,h)=>l<-499||l>579||h<-829||h>1419?255:n[ql(l,h)],e=(l,h)=>t(l,h)<255,i=(l,h)=>.006*l-.021*h+Math.min(.34,t(l,h)*.01);function s(l,h,d=0){let u=Math.ceil(rn(l,h)*5);for(let m=0;m<=u;m++){let[g,p]=is(l,h,m/(u||1));if(!e(g,p)||d&&(!e(g-d,p)||!e(g+d,p)||!e(g,p+d)||!e(g,p-d)))return!1}return!0}let r=[],o=[];for(let l=0;l<$A.length;l++){let h=$A[l],d=Ge.findIndex(g=>g.at===h);if(d>=0){o[d]=r.length,r.push(h);continue}let u=$A[l-1],m=$A[l+1];for(let g=10;g>=0;g-=2){let p=is(h,u,g/rn(u,h)),f=is(h,m,g/rn(h,m)),C=Array.from({length:13},(B,E)=>is(is(p,h,E/12),is(h,f,E/12),E/12));if(C.every((B,E)=>s(E?C[E-1]:r.at(-1),B,.15))&&s(f,m)){r.push(...C);break}}}let a=new Map;for(let l=0;l<r.length-1;l++){let h=Math.ceil(rn(r[l],r[l+1])*3);for(let d=0;d<=h;d++){let u=is(r[l],r[l+1],d/h);a.set(ql(...u),l)}}function c(l,h){let d=1/0,u;for(let B=0;B<r.length-1;B++){let E=r[B],S=r[B+1],I=S[0]-E[0],P=S[1]-E[1],O=Math.min(1,Math.max(0,((l[0]-E[0])*I+(l[1]-E[1])*P)/(I*I+P*P||1))),w=is(E,S,O),b=rn(l,w)+1e-5*Math.abs(B+O-h);b<d&&s(l,w,.1)&&(d=b,u={path:[w],i:B})}if(u)return u;let m=ql(...l),g=new Int8Array(n.length),p=new Int32Array(n.length),f=[1,-1,Fi,-Fi,Fi+1,Fi-1,1-Fi,-Fi-1];p[0]=m,g[m]=9;let C=1;for(let B=0;B<C;B++){let E=p[B];if(a.has(E)){let S=[];for(let O=E;O!==m;O-=f[g[O]-1])S.push(kE(O));S.reverse();let I=[],P=l;for(let O=0;O<S.length;){let w=Math.min(S.length-1,O+90);for(;w>O&&!s(P,S[w],.14);)w--;P=S[w],I.push(P),O=w+1}return{path:I,i:a.get(E)}}for(let S=0;S<8;S++){let I=E+f[S];g[I]||n[I]===255||S>=4&&(n[E+f[S%2]]===255||n[E+f[S<6?2:3]]===255)||(g[I]=S+1,p[C++]=I)}}}function A(l,h){let d=o[h],u=r[d];if(rn(l,u)<40&&s(l,u,.1))return[u];let m=c(l,d);if(!m)return[];let{i:g}=m,p=d>g?r.slice(g+1,d+1):r.slice(d,g+1).reverse(),f=[...m.path,...p],C=0;for(let E=0;E<f.length&&rn(l,f[E])<22;E++)s(l,f[E],.45)&&(C=E);let B=[];for(let E of f.slice(C))B.length&&rn(E,B.at(-1))<.001||B.push(E);return B}return{cell:t,clear:e,height:i,line:s,path:r,plan:A,grid:n}}function Gf(n,t,e,i){let s=new ci({vertexColors:!0,side:ge}),r=t.map(g=>{let p=new DataView(g),f=g.byteLength/9,C=new Float32Array(f*3),B=new Uint8Array(f*3);for(let I=0;I<f;I++)for(let P=0;P<3;P++)C[I*3+P]=p.getInt16(I*9+2*P,!0)/1024,B[I*3+P]=i[p.getUint8(I*9+6+P)];let E=new te;E.setAttribute("position",new oe(C,3)),E.setAttribute("color",new oe(B,3,!0)),E.computeVertexNormals();let S=new We(E,s,130);return S.frustumCulled=!1,S.castShadow=S.receiveShadow=!0,n.add(S),S}),o=[],a=e.attributes.position.array,c=e.attributes.color.array,A=new te;for(let g of["position","normal","color"])A.setAttribute(g,e.getAttribute(g));let l=null,h=1e6,d=1e6;function u(g,p){let f=g*3,C=0,B=0,E=0;for(let b=0;b<24;b++)C+=a[f+3*b],B-=a[f+3*b+2];C/=24,B/=24;let S=a[f+1],I=c[f+72+3],P=c[f+72+4];for(let b=g;b<p;b++)E=Math.max(E,a[3*b+1]-S);let O=I>P*1.29?2:I>P*.94?1:0,w=new fe;w.position.set(C,S+E*.035,-B),w.scale.setScalar(E/10.8),w.rotation.y=(C*177+B*117)%6.28,w.updateMatrix(),o.push([C,B,O,w.matrix,g,p,E])}function m(g,p){if((h-g)**2+(d-p)**2<16)return;h=g,d=p,l||(A.setIndex(new oe(new Uint32Array(o.length*168),1)),l=new ee(A,s),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,n.add(l));let f=A.index.array,C=0;for(let B of r)B.count=0;for(let[B,E,S,I,P,O,w]of o){let b=(g-B)**2+(p-E)**2;if(!(b>1024**2))if(b<Math.min(133,15*w)**2&&r[S].count<130){let F=r[S];F.setMatrixAt(F.count++,I)}else for(let F=P;F<O;F++)f[C++]=F}for(let B of r)B.instanceMatrix.needsUpdate=!0;A.setDrawRange(0,C),A.index.clearUpdateRanges(),A.index.addUpdateRange(0,C),A.index.needsUpdate=!0}return{add:u,refresh:m}}function kf(){let n=[-9130,-8919,-8712,-8508,-8308,-8112,-7919,-7730,-7545,-7363,-7184,-7009,-6837,-6669,-6504,-6342,-6183,-6028,-5875,-5726,-5580,-5437,-5297,-5160,-5026,-4895,-4767,-4641,-4518,-4398,-4281,-4167,-4054,-3945,-3838,-3734,-3632,-3532,-3435,-3340,-3248,-3157,-3069,-2983,-2900,-2818,-2738,-2661,-2585,-2511,-2439,-2369,-2300,-2234,-2169,-2105,-2044,-1983,-1924,-1867,-1811,-1757,-1703,-1651,-1600,-1550,-1502,-1454,-1407,-1361,-1317,-1272,-1229,-1186,-1144,-1102,-1061,-1021,-980,-940,-900,-870,-840,-810,-780,-750,-720,-690,-660,-630,-600,-570,-540,-510,-480,-450,-420,-390,-360,-330,-300,-270,-240,-210,-180,-150,-120,-90,-60,-30,0,30,60,90,120,150,180,210,240,270,300,330,360,390,420,450,480,510,540,570,600,630,660,690,720,750,780,810,840,870,900,940,980,1021,1061,1102,1144,1186,1229,1272,1317,1361,1407,1454,1502,1550,1600,1651,1703,1757,1811,1867,1924,1983,2044,2105,2169,2234,2300,2369,2439,2511,2585,2661,2738,2818,2900,2983,3069,3157,3248,3340,3435,3532,3632,3734,3838,3945,4054,4167,4281,4398,4518,4641,4767,4895,5026,5160,5297,5437,5580,5726,5875,6028,6183,6342,6504,6669,6837,7009,7184,7363,7545,7730,7919,8112,8308,8508,8712,8919,9130],t=[-9320,-8920,-8534,-8163,-7806,-7463,-7134,-6817,-6515,-6224,-5947,-5681,-5428,-5187,-4956,-4737,-4529,-4331,-4144,-3967,-3799,-3641,-3491,-3351,-3218,-3094,-2978,-2869,-2768,-2673,-2584,-2502,-2425,-2354,-2288,-2226,-2169,-2116,-2065,-2018,-1974,-1931,-1890,-1850,-1810,-1780,-1750,-1720,-1690,-1660,-1630,-1600,-1570,-1540,-1510,-1480,-1450,-1420,-1390,-1360,-1330,-1300,-1270,-1240,-1210,-1180,-1150,-1120,-1090,-1060,-1030,-1e3,-970,-940,-910,-880,-850,-820,-790,-760,-730,-700,-670,-640,-610,-580,-550,-520,-490,-460,-430,-400,-370,-340,-310,-280,-250,-220,-190,-160,-130,-100,-70,-40,-10,20,50,80,110,140,170,200,230,260,290,320,350,380,410,440,470,500,530,560,590,620,650,680,710,740,770,800,830,860,890,920,950,980,1010,1040,1070,1100,1130,1160,1190,1220,1250,1280,1300,1340,1380,1420,1461,1501,1542,1583,1625,1667,1709,1752,1795,1839,1883,1928,1974,2020,2067,2114,2163,2212,2261,2312,2363,2416,2469,2523,2578,2634,2691,2749,2808,2868,2930,2992,3055,3120,3186,3253,3321,3391,3462,3534,3608,3683,3759,3837,3916,3996,4079,4162,4247,4334,4422,4512,4603,4696,4791,4887,4985,5085,5187,5290,5395,5502,5611,5721,5834,5948,6064,6182,6302,6424,6548,6674,6802,6933,7065,7199,7335,7474,7615,7758,7903,8050,8199,8351,8505,8661,8820,8981,9144,9310],[e,i,s,r]=[80,140,43,148],o=atob("9wEBBAMBAgACAQQFBAECAAcIAQEAAQkAAAIHBAAAAgECAAABAAABAAMEAAIAAwQCAAMAAgABAAEABgABAQACAAEAAAIAAAQCAQICAAABAAACAAIAAQAAAAEAAgAAAAEAAAMDAQEAAgIDAwEAAgIBAAQAAAAAAQECAgAAAAAAAAACAAEAAAEAAQEBAAAAAQAAAQACBAEEBgMBAAAAAAACAQAAAAECAAABAAAABgAAAAQKDgYAAQABBgAAAAIEAAQAAAgBBgYEAgoLAggEBAAAAgIBBgQWMEAkVU4oCggSAgIBAQoHAgEBAwYBAAMCBAMCAgMCAgIDAwoDAwQBAgMCAAIDAAQEAAMCBQQGCQIAAAQAAwACAgQHAwECBAMBAgACAQAAAQICAwMCAQACAQECAAEBAQAABAQAAQEDAgIABAQEAgEDAQQEAgABAwIAAAAAAQAAAgABAAECAgAAAQEBAgEAAgICAAAAAAAAAQACAQIABgMDBAAAAQACAAMCAgAAAgMAAAACAQIHBAAAAwsACAAEAAYHBAIEBAIDBwgBAwYACAcIBQoJAwQCBioYCDoaBhVHIS9qdQ4EBAkCAgMGCQEGAAoFAgUGAQMGAwIFCAcCAQgFAAICAQEGBAEBBAECAwUDAgIKBQMCBwIGAAEGAQABAQQAAQMBAAQBAAABAgMBBQIGAgMCAgAAAgEBAAQCAgEBAwEGBAIDAQACAAUBBAYCAQEAAgICAQEHAAIGAQIAAAAABAMFAQICAAIAAgACAAEAAAAAAAIBAAEAAQYBAAECAAECAgMBBAAAAAAABAADAgABAgADAQECCgINBgIBAAQCFAILAQwDAwwADQQVEgcNBggCGDgGSRQHDQ0DDhQXGBMsMwMDAw8BBgUGBAMCAQwDARMSCgIBBwEHCggDAgQAAQADAgcDCAIBBAMAAQgBAAUDBAQEAAAHAAMEAAAAAwIKBAUAAwgABwIABgIEAwcABAIBAQEBBAIEAQEDAAICAAUABAYBAAMBAgIBAwECBAABAQACAgQCAAUBAAAAAgEBAgYCAwAAAAIBAAEBAAQCAQEAAQQAAgQEBwEDAgEAAAABBAIBAgMCAwECAAQAAQQDAAAEBAwAFQQHAwwIGAEVBQoFBw4HBQEMBwIPCBIPChAsJwYwJwgjAwYHBgIJBgEGHQcDBgcBBgMGAwUFAQIIDAsLAwYIAgQCBQQHBgQDAAACAAQHAwACAgAEAAAFAggBAgMAAQIAAQIBBAUCAAABBgQEBQACAAECAwUABAIDAQYEAAMFAQEEAgACAAMABAIAAQQBAQEEAAICAAADAAIAAAAAAAMABAIAAQMAAgABAAEAAAIAAwQAAQECAwEABAACAgAIAQUAAwQAAAAEAAIDAQIDAAAIAAsCAQIGAAECAAIIBwkIAQYEBAwXCwYCAwgBAwYAAwEBEAQFAjpHHB4JDwcCAAEJCw0HBQIFAAEWCAwHCAMMAAELDAMBAQAAAAgDAAcGAwAIAgQLCQ4CAQMBAgQEBQAAAgMEAAIFAAIDBAMAAgMIAQIDBAAAAwQBAwEAAAQCAAUCBAIAAAQBBQcGBgYBAAABAgEABAEFAwAAAAACBAAAAwMAAgQAAQAAAQACAgEDAAUAAgMBAAQBAgIAAQICAAIEAgIABAQAAAAAAQsCAgMCAQECBAMAAQICAAEAAAEEBgIBAAIICAEAAwUHAwAAAgQGDwIMBQAEBQQGBwMMAAQFCB5IMS8zIwwHHB0MBQYIDhABAwIHAgMGAQUGBgkEBQwFAQYFAQIDBAQHCgMEAwMFAggKDwAEAgIDAQAEAQEABgUAAQQAAgEBAgQABgMAAwIBAQIEAwAEAAEAAAEBAgIAAQIBAQICBAABAwIBAwICAgEBAQQAAQEBBAIBAQIAAAADAQEBAAAEAAMAAgQCBgQAAgQCAAABAQAAAwAAAAEBBQQAAQEAAgAABAMBBAYAAQEDAgIAAAEABAACBQACAgYABQMBBgMBAQYIBQAGBgUJAAQAAAEGBgEYGAI8CgMHI08bHAAQDxJzJjYKAAEAFwUHJTwBAgkDAgsCBAUOAAkIBwYAAgEBAAQDBAAAAQIHBgMGAQIBAgIFAAAEAgIDAAIAAgUDBgIEBwIBAgMBAgQCAAMBAgEBBAAAAAQBAQEGAQMAAgABBQAABAICAAEAAAECAwICAgAAAwAFAgIAAgQABAQCAAAABAMBAQAAAQIEAQMDAgQEAQEEAQUBAAACAQAAAQEAAwYCAwQABwYABQIIAwQCAgAIBgIGBQIJAQYBBQMFBgACAwAYDgUNDQQBAwwGBgYCNgYdCT0HBgMABAQAFgsSC1AjiwFAAj8VFBAGbj8fMAEGBAQHAQYFBQYEAQQDAAQDBAAHBAYHAgQEBQEBAAABBAMIAAMBAgMABgUEBQoCAQMDAAkAAAQCAQEAAAAEAQACAQAEAAEAAgQBAQgAAwMABgYCBQAAAwAAAAAABAMAAQIBBgYMAAAAAQAEAAADAQMCAAgAAQECAgABAAIGAAEDAgIDAAQAAQIBAQEBAgYCBAcDCAMFBAMECAIJAAMDBAYFBQ0EBAIEAAMAAAAEABQEAQARCQUBBggECgIMCgoCMxUMAwQGBwAEACcsAAMCAAAaPJUBLj4XKgMnUy42IwoJAAACDQQABgIEBQQIAAMFAwMKAwUGAAIBAQACBAIDAwQDAAYBAQAEAQADAAUDAQoBCAwDAAIABAEAAQABAwgCAwABAQEABQECAgUDAQoCAgACBgEDBggCAwAEAAIDAgIEAAMFBQECAAEDAAAGBAIDAAUDBAQEAQUFAAQBAAACAAACAAACBAACAgAEAAMFAQYBAQEEAAEAAwEGAgAEAgUIAAwLCQACBggCAgIAAw8JBgABAQEMAhouBAEPERsNAAkBAgILDAAAAUgLUT0mKgYLARAOBRofBSoKLT8gDAYCAgUODwMACAIEAwkAAQwAAAEBAAYCBwAEAgEDAwgBAwACAQYAAwcBBAYEAgIGBwgLAwYCAwIDAQIIBAIEAwAEAAEEBAAAAwEEAQQGAwAFBQMFBAgACQUEAgAAAgQABQABAgACAgADAQAAAQEAAgIBBAYBAQMABAQCAwEBAAICAQMCAgAAAgQAAQMBAQIAAgYAAAAEBgQCAAECBAQLAQsCBQgKAAAFCwECAQMIAgQBAgEEHCIWGykRCQUCBAAFCgMCBQEBAgYAATA4VUkkBhAMJE8iEgsDDAYFAA0EBgUCCgUEAgUHAQIGAggEEQYEAQEBAQECAAQAAwAABAQAAgcHAwAICAICAgMAAgUAAQYGAQICAgQCAQUDAgIFAQAEAwEDAAQIAQUCAQEBAAYBAAIBAwACBgEAAQIDAQICAQIDAQECAggCAAECAQAAAgEBAAABAwAAAgACAAAAAAACBAQAAAADAwABAgAGBAABAgIGCAUDAwMBAQEDBQYCAAACAwIAAQAAAAEEBAEAAQgCGgEjHxQMAwEEAAEGBAUBAAAGBgMABQQHBApARUUyDgEcBx8WAQYLAQ4BBwECBAMABAEABgUNDgcGBQAIBQACBAEBAQQGBQEGAAUJAQQBEAoAAgMABQINEgEAAQIBAgUCAQICBQYAAAABAAIDAAMCAQAEAAMCAgICAgIBBwQAAQECAAIAAAMAAAQCAQEBAAQAAgABAwABAAECAwEAAgIBAgQAAgABAQADAgIAAQIAAwABAAQCAgQEBgMBBgEDAQUFAgADBgQAAQEABAACAAEAAwAEAAEBBAACAgICACIBEBIJMyUjBAAEIAoGAgAIBQEABAIBAwgBAAIADRcUDAESIwwIAAIDChQjDQMCAAEDCAcCCAUBAAABBgEBAAQBBAABAAkKBwIEAxACAwAHAQQHBAAKBQoNAgECAgIHBgEBCAUCBQADAQQBAgIBAgIEBAACAQECAAMDAQQEAQECAgAAAAAABAAAAQEBAgIBAgQAAQAAAggGBAIEAAEAAAMHBwABAAABAwYEAgEAAAQEAAIDAQEDAAEDAAMFBAACBAABAgQBBwEEAAIBAQEGBAICAwMDBAIBAQACGCQQJw0RBQEAFiIABQEbFwICAgsMAAUCAgIBAwIEEBQvCQMIEgQiNQwAAgYBCAoFGQAAAAMECgcDDhUIAQQBAAQBAAEAAwYDBQUKAAQMCwQCAwIAAAQAAwMCAQAABgABAwoDAQEFAgEAAgYGAQIDAQQBBAUAAwUCAgACAgAEAQQAAgIAAwEBAAYAAAAAAAAAAQQBAQIGCgIABwUDAQABAQQABAQEAAAAAAIEAAMDAgIBAwMDAQIABAQBAwIBAgQDAwMBAgQBAQIGAgUEAAEBAgEBBAEBAgYDAgQOEAwRFwkIBQEFBAgHAwIGAwEGCQYCBAcGBgcDBAAIAAsANDETHSQOBgMICQQHBAEKBAEDBwgBCg0EAgQFCg8IAwMIAQQDAwECAQIQAAgFBQIECQICAwwJAQACAAEABAADAAAEAwMGAAECAgQBAwEBAQIGAQEABAEABAAAAAUCBAACAQIAAQICAQEDAQICAAABAAIAAQAEAAEHAQMEBAIBAwIEAQEBAgIGAAQCAgAFAwEBAAAAAgQAAAABAAIAAQQCAwEEAgEDAQEBAgQABAMBAAEBAAYBAgQBBAgMDg8PBAQADwMFAAYEAwgDCQIEBQoCBQEGAgUGAgMFAgUACAAIVFkQCQUFBgYLAQgAAwEIAxAKBwMBCAUGBQYBCBEEBgMBAwEKBAQCAAACDwoAAwEIBQQIDQYBAQADBAEBAAECAgECCAcEAQMCAgEGBQIABAEEAAcCAQQCAAEACAEAAQMFAwICAQIGBAABAAIBAQAGAAEAAgABAwECBAADAAACAgEBAgIAAAMBAwEDAwQICAIFAgICAAEBAAABAQAAAQEBAgAAAgAAAgoABQABAAIBBAQHAQAABgAFAQAHDBIDAw0CAAQAAQcABAICAAABAgIAAQACBAsCBAEDCAIABwQSCxEHEgECAAQDAgcCDAUBAwACBwQABAcGAQQBCAcBAwICBgYIAwcGCQAAAwAAAAAGAQcCAAwFAAQFBAABAAAAAQADBgECBAAFBAAGAwIFAAUGBgMEAwEEAgcJBAIAAgYCAQEAAAEABAIAAwIEBAAAAAMDAAABAgIEAQMBAAABAgABAwAGAgIBAAQCAgMHAwYAAwMABgQBAQICAgECAgABAgEAAAABBwMGAgQCAgABAAIFBBgYDAQMDQsHExsVAg4CBgAAAQAFBAwJAQQBAAEIAwEBBAECBgAJBAcKARMSBgkACAQBAwYCBQEFAAgMAAEGAwABBAEAAAAGBAMCAgAEAQkFBgUCAgIDAgIBAAECAQIAAQYDAAIFAAACAAICAAIABgMBBAYEAAEBBQIBAAEABAABAAEABAYBBwQIAwEBAAACAgIAAQEBAAAABQcABgQFAQQCAAMABAEAAQAAAgECBAEBAgIAAQIAAQICAAECAgABAAICAwEAAAMAAgYBAgMAAAQAAAABAAIBAAIIDg4SCRsLAA0CBAADDAwDEwUEAgAAAgMACQgIAgMFCAEDAgACBQAABAIDDAMHBw4ABgMBAAYJBA8MAAIBAQMGAgAAAwECAQECAgcBAggKAQUBBwgFBgIHAAYFAgIAAgACAgQPCAABAAIABAAAAwIEAwYHAQQMAAEFBQQAAwIGAQEAAwQEAQEBAQAIBQUGCAIDAQIBAQEBAQIFAwACCAQFBQIEAAEDAAQBAQEEBAABBgQAAwQEAQMBAQMCAgABAAACAAIBAAEEBAQCAgUBBQEECgABAwEAAQgEBA4MBgMHBxcLAwYBBAQBAQABAgQCAQkAAAYDAQgBAAECBgQBCQICAwQCBAMDAQIBAgEPGAECAgUFAAwJDAcCAwIBAgoDAgQCDQUGAgcIAAgMBQkFAwACAgYBBQYCAwIDBAMABgQFAw4DBAQDFgERCgICAQMDCQEIAA0AAwACAAYCAwUCBgACAgEAAQYGAAEABQAHAAICAQABAQQCAQIBAQAAAQIEAgAAAQIDAwAGAgIBAQMDAAAEAwcABAICBAEBAgACBAICAQAABAAAAwEAAgIEBggEAAIDBwIIAQIICQ0DBAEFBQEGAwYFAwEBBgIFAQgCAAMCAQAGBwgFAgAFAgAIAQUCAAAEAAQFAgMAEQQQDAAPAQgDAAYFBAABAgEACRAJCAMKBAMEBAsCAAEFAQQCAwYDBQEIAwAAAgAABgMEAQQCAQUIAgAPBgYHAAQBAAQCAgUBBQABAgQCAQAAAAQBAgECAQEAAgMDAQIGAwYEAAMDAAIGAQMAAAQEBAABAwEBAQMAAAIAAgICAQMABAABAwECBAQCAAAABgYEAgICAQABAAIBAQICAgMFBwMHBwASEgwICw8BAQsNBwAFBgQEAgMFBQQEAAQDBAEGAAYCAAACAgAEBQQABwQJBgEEBAACAgUGAgAJAAcBAxIoCRkABQIEBQIDAQoHBgEKBwYHAggJBAUDAggHCQ4DAgQEAwAEAQADAgMIAAUFDAUBAgIBCAEDBgAHCgUAAwEDAAgBAgACAwQCAAUDCAYAAQEDAwMCAgQDAgYAAgAAAwMCBAABAwMACAIAAAEDAQIGAAABBAABAQQCAQEFAAIEBAIAAAICBAwOAgUFAAEAAQUHCQMCAwQEAAACBAIAAQEFBw0FBggQCAIHAwQMAQcDBAoBBQIGAwcABQQHAgUFAQYFBAMAAQYEAAAIAQQHAgMEAAcGAAADCAUACQISARUAFAECAAUGAAEKBQAFBgEABgUODwYCBQQCCwQGBwQGAQUCAgAAAQIIAAkEAQoFAwYEBwIFAwICBQAEBAADAAoACQQBAAYDAwAGBAIDAAEDAAECAAQCAwIBAAYDAQICAgACAQACAAABAQABAQAAAAACBAADAQIEAQAAAgQCAAYGBgICAAAACQsACAIDAwEDAAQGBAMCAQABAAUFBAIDAAUBAAcFAAAAAwgEAgIACAcDAwgGBAUEAgIIAwAABAMACQoDAAECCwQAAAIBAQcECAACAAcCAAABCAELABIAKQAYCgICAQIBAAUEAgIDAgkGAQcIBgEAAwQEAwECAgECAQIAAgABAwAWDAgFEwQFAgAHBAIEBwkCAAACAwQCAQUGAgQBAQAAAQMAAgMCCAMBAgAABwIGAwQAAwACAAEBAAIEAgEAAAECAgQCAgAAAwABBgIAAQEDAQYMCgYCBQcFAgABAwUBAgEFAQECAgIAAQACBgIDAQMBAggCBAgGAQcHCwcDAwAAAQQGBAQDBAEEAAAAAwEIAQMEAAYBCgcEAQECAQACAwEABQACDAEFBwYAAgADAAEKDyAECQgJDwMJCAYGBwIGAwUCBgMBBgMABQoFAAAIAwAAAAEGAwUGAgECAQAIFAUPCQoEAAIADQYFBAcGBAICBQUEAgUFBgYCAwEDCAIDAwIGBAUDAgQABgAEAwEEAQEDAAEAAAIEBQECBAEAAAAAAQACAgQCAAQCBgYGBgYABQkFBQUDAAABAwEBAgABAQAAAgMBAAIEAwEAAgQBAgICAwAAAAAMBgQBAwQACwkBAwAAAwIIAgkBAQQABAAEAAIBBQEADgABAQQBAQECAAECAAIFBgIAAQQABwAEBAsIAgIKCQURJwoOEAISAQEEBAIJBAIBAQIEAQMDCAEDAgACAAEGAAIDAAAABgABBwYHBAYAAQUACAIJBgEEAAMBAAIFAw4ECwUCBAQBAgQEAAkCAgQEBQQAAwMCAAABAwQCAgICBAECAgUAAgIAAwMAAQEAAQQICAoBAQcFAQIDAwMBAgIAAQEAAQIAAAICAAEDBAIAAQEEAgMBAQICAQACAAAEAgcDBgwGCQEKBAUAAAkAAwUACAACAAIFAQEBAwgEAAMJBAIIAAEABAMCAQAABAIFAAYDAwIABAMEDwIVDhQJEAEBBR0EKA0GBAUAAwYBBgAAAQAHBgIAAQABBAMEAwAGAwAABgMGAQkEBwwDAgkGAAIDBAIDAgIDAgIEBQQGAwkBCgADAgAABAUAAgICBQEGAwUIBgEAAAIGAQMBAgQDAAgCBgICAQAEAwUDBwkBAAMFAQYCAAUDAQQCAwACAgIEBAACAAQCAwMCBAIBAAAAAgEBAAAAAgAAAQABAgADCAgHBQIGAQICBgMFAgAAAAMHBQADAgYAAgAAAQQCAQAACAkHDAIBBgUGBQYBAAUEAAECAgABBwQMEggJIRwLBQwJBikYDgMCAgMGAwECCAcAAQEEAAUEAgEAAgMCAAEEAAIECgUADQQGAwUBCAMBBAIDBAABAQACAAEBBAIFBgAFCAADAQAACgIECwEEAgUCDAEFAAAAAgIABAoKBQEBBQEDAwAAAAMEAAAEBAEFCQkNCQMEBgQCAgMGBgAFAgEDAQAEAAQECAICBAIBAQIBBAICAQIFAwEAAQACAQAEAAACAQEEBAIFAgQAAAIBAAAEAwMDCQAEBAQCAAQHAAEDAgQAAgADBgUGAwEECAcEAQEEAQUKDxQJBg4aFx0gBwcAAQsEAgUEBAMCBgIDBAcQAwEHBAUACAECAAUGAAIAAgADBAADBQQBBgIJCAIBAAAAAwIBAwIEAQgHAQAACAMFBgAKAgUHAwQMAgEDBgAABAYBAwcFAAAIBAsCAAAAAwECAAQBAgIGAgICAQUBAwEBAgAEAAACBgEBAgwAAwUJBQIAAQMDAAIBAQMGBAYAAQEAAQQCBAQAAwUCBAUBBAIAAAAFAgQCAwYAAwICAwcGBAACAwAFAAIBBQoCAgkGAQECAQIAAgABAgABCgUAAQMEBAkOCQQDCAcMAQcAKB0JLzIBAAADAgQFAQAMCQYDAwIEAQEAAAEABAgEDQQFBgAAAAQJBAECAQQFAAYFAAQBAAICAAkMCwYABgEBAAQDCAECBgEBBQUCAgADAgACAgICAgMFBAUHAQIGAgIEAAMBAQIEBAAAAQUBBgQEAAEBAQACAgEBAgIAAQECBAoCCQkFAwMABQACBAAAAQICBAYCAQEBAQIGAgMBAAABAgEAAQQAAAEGAwACAwQGAAMDBgAHAQoDAQkGAQICAgACAQMGAwQCAgIAAQEDAgAEBQYLAAoGBwIFCAMoMSIHCgcbBAwABwAAAQgFAgEODQQCAgMEAQAAAQgIBwIFAAIHBgMEAQQJBgEAAgECAwgCBwIAAgADCgsKAAgFCAQACQYBBAUPAAYMBAcBAgQIAwcBAAEAAAEDAQMCAQMBAQIGBAICAAADAAIEBAIAAgEAAgEAAAABAwECBgIHAQIEAgAAAgMEAAUBAwMBAAIEAgEDAQEAAgAAAgQEAQACAgEAAgICBwMGAQEAAAIEBQIGAwQBAQIDAwoBAgkIAAUGAgIBAwMGBQYAAwQCBQAEAAEEBQAOCQMKAQEDAQoABg8BAworFBIIBQAAAQQBBQAKAQQDAQIBAQgIAAERAgYABgUDAAIDAAYDAgAAAAEEAQACAgUEAAAABAQHBBICAAgDDwADAQwGAwkBBQcCCAUBBAEBAgACAgAAAQUAAQIAAQACAQECAAICAgEABAIHBQIEBAIBAAIGAgAHBQABAgAABAABAAEEAgABAAADAwMBAgQAAgACAAACAwECAgAEBgAAAQUABAUAAQQCAQAEBQEEBAMEAgUIAQEAAgUCAAAEBQIEAwEEAQAAAQECAgMKAQAAAwEGAwEDAAQIAwgBAAEJAhkBIAACAQIBAgECCA8IAgIHAAgYBQ8FAQABAgIBBAMFBgACAQYFAgEABAcMAwIBAQMGAgMEAQICAAgFBwYGBQAAAAADAAUCBgIFBAIBAwAABAYCAQEAAQMAAQADAQMCAAACBAACAgQCAwIEAwUAAAIAAAEBAwAEAAABBAQAAQECAAECAgIAAgAFAwMAAAABAAECAgECAAIAAQECAgQBAAQBAAECAAMCAgABAAQABgMDBgkBAAQCAAMCAgUCAAACAgMABgIHAAYCAAcCAAIEBAUDAQgBAAQDBgkABAQFARUQBgIFCgEKDQgHAgEGAgYCEBEBBwICAQIAAQAAAwMGAAABAQQAAgIHCAUGAQABAgIDBAAEDgcFBQECBAQBBwIBAAIDAQgKAQEHAQADBgQCAQAAAgEAAQEAAQIBAAACAAMBAgIAAgAEBgIFBwkACAIAAwAAAQACAgIBAAAGBgADAQIDAgICAAEDAAMDAQACAAAAAAEEBgIAAQMAAgQAAwEABgMFBgQAAwAEBAMDBAIFAQMEAggBBQIBAwACAgECBAUABAAAAQIBAgMGBQoBAgMBAAACAAAAAwINLA8TAwsSAgQBAQMMCQAEAgACAgYBCwEGAAMEBQgHCAUGAwUEAQQFBAEABAEEAQEAAAIEAQQCAQEBDAkLBgEABAIFBAEBBAUECAECBQMCAgQFAAACBAQFAgABAgAAAAEBAQECAgEDAQQCAgICBgQCBAAHBwUBAgICAQIAAAEBAAEDAAYCAAAAAgAAAAIBAQAAAAACAQEDAgIBBgABAgEBAwICAQICAAACAwMEBAAAAAIBAQACBQEGBgADAQUEAgABCAEDAQMABAgFAQIABgUBCgUFBgIBAAIHAgQDAgUOFAMZGxgCBgcGAAgHBAADAgAGAgcDAQgDAQYAAgEBAQIAAQQAAwIBBAAFCAUCAAEBCAUCCAUFAgABBgMAAQQHBAYDBAABAAYDAAEBAgEEAQABAAEBAgQCAAIAAgIDAQMAAQICAQIAAQEAAAABBAgEAQACAwMBAgIAAwADAAIAAAIAAAABBAIBAAACAgICAQECBQEAAAIDAwABBAIBAgEAAQEEAQIABAABAQAGAQUABAIDAAQCAwQHBgIDAgMEBAIHAgIDAAIGAwAAAQAAAgIBAAAFAgIEAQEABQoHBgEUEB8ZAgIGAxIDCAIDAwgHAAgDAQEBBAYABQAAAwACAgYHBAAAAQACAQIAAgUBAgQCAwIBBAEAAgMBAgEEAwQAAQEGAwEGAwEAAQQCAQMBAAYAAgIDAAEAAgQAAAIAAgAABQEEAAEAAAMAAgIAAAEAAQAEAgABAwABAQIAAgQAAAAAAgAAAQAAAAAAAgIBAAMCAAAAAAAAAAMBAAABAQICBAICBQAAAAQAAQABAgADAgYAAQIBAAMBAgAABAEAAAQDAgACAQIDAgAAAQABBgMGAwECAgEAAgEGBwICBQQGAAcbAgIAFAMEAAEECAcAAgUGBQECBAIDBAcEAAACAgEBAwQAAAMEBAMBAgABBgEEAQQDAgMCAAcCAQQAAQIDBgEAAQQCAAAAAQADAQQCAQECAAECAAACAAIBAAICAAEAAwABAQECAgACAgAAAAEBAQAABAIAAwAAAAACAQICAAIAAgABAQEAAgADAwIAAgAAAAAAAgIDAAIABQACAAIAAAAAAAIBAAQCAwABBgUBAgQBAQACAgECAQAEAwEEAgABAgIDAQQDAgQHBAEABAADCAMBAgMCAQIAAgMGAAUQDQkACQYABg0MAgUEAwYHBAEKAwUBAAABAAYAAgEBBAEBAgQBAgIFBAMAAQICAAABBQoIBQMFBAIBBQICAwYDAQICAAIAAwICAwQAAgIBAgMFAAIEBAIBAQEBAAAAAgECAAABAQEBAgEAAgQCAAECAAIDAQICAAAABAUAAAICAQEAAAAAAAAAAAACAAIAAQAEAAAAAwEBAAQEAAEBAAICAwEAAgIABAADAwAAAAECAAIDBAEAAAACAgMGAwICBQACAQIAAQIAAQIAAAAAAQICAQMGAAQDAQIDAQYCAwwLDAYJBwcEBQAIAgMAAAMAAAIGAQUBAgEABAABBAAAAwACAAQDAgMCAQMIAQABBAEABAACAwEBAQQAAwQDAgEBBAABAgABAAMEBAECAgADAAACAgMEAAABAQACBAACAAEBAAAAAAABAAACAQEAAgACAAIAAAIAAQABAQECAQIAAAAAAAACAQABAgYCAQEBAAACAQECAgEBAAQAAQIDAgABBAIDAQIBAQICAgUAAgMEAgECAwEBAAEIAAABAAIEBwQFCAMCBAEBAAIBAgADBgAAAAIEBwAEBQIDCAEABgkSBRYVFQMKBQEEAgUCAgUGAwQBAAACBQYAAAMBBAABBgEBBAMAAAMIBQQAAQQBAwAGAwIAAgEAAgADAAECAgACAAEBAAIBAgABAgABAQQAAAIBAAACAQECAgIDAgAAAgEAAAACAAIBAQEDAAICAAACAAIAAQICAQMAAgEAAQAAAAACAgECAQIAAQIBAAQAAQAAAgABAAABAAIAAAAAAAEABAEBAQECAAgDAQIDAAIDBAEBAgMCBQQEAQYFAAICAAIDAAQBAAICAwIDAgIAAQICAQEEAQACAwQDBAQFAA4LCAwXAgIFBAAECwgBAAACAwIBAAYFBgADAgUGAQIAAwEGAAEEAAUGBQYDAgMEAQEEAgEAAAIBAgADBAEBAgMEAgUCAAIEAQECAQECAQAEAAECAQAAAgACAwIBAAIBAAACAgMCAQABAAAAAgACAgIAAQEAAAAAAgABAAEAAgIBAQEAAAICAgADAQICAgEBAAICAAAAAQEAAAIAAgEBAgEAAAABAAIAAQQAAQIBAwAGAQEAAgEEAQEDBgEBAgQBAAECAwQAAAIFBAAAAgECAwIAAwQAAgAAAAIFBAEOCwYHCgMCAQIBAwQEBwgCBQYDCAUBAAIDBAMBAAQBAgIBAQMGAwQBAAACAgEFAggDAgEEBwQDBAICAwAAAQIBAwgCAwEAAAIAAAEAAAACAAAAAgAAAQECAgAAAAABAgIAAAAAAAABAAABBAIAAAABAAEBAgEAAAIAAgEAAAABAQACBAACAAABAQABBAAAAgADAgECAQEEAQEBAAICAQACAAEAAQEEAQAAAAABAgQAAQIAAAMCAAQHAgACAgEABAECBQACAAIDAAYFCAcABAABAAUGAQYBAQYEBQUEAhYZBAMEBwIBAgEAAQgBAAMAAgACAQADBgEBAAAAAAAAAAACAwQDAgECAAIAAgUCAgEEAQMABAABAgAAAAMAAgAEAwAEAQABAgAAAQACAQAAAAIAAgABAAAAAAACAAAAAAIBAAAAAAABAgIBAgABAQIBAAAAAgEAAAABAgAAAAIAAAAAAAABAgABAAIAAAAAAAABAgECAAEBAgAAAQAAAAECAAACAgAAAAEAAQECAgAAAQECAAEGAQMEAQEEAQACAAABAgMCAAAAAAIAAgEAAAIDAAIAAgMCAAgDAwAEBg0EAAQABAAAAQMCBgEDAgMAAgMEAgAAAAECAAAAAwQDBAADBAIDAQAEAgEBAAADCAECAwAAAgIDAAIBAgABAgEBAAQAAAEAAgIBAwICAQIAAAAAAAACAQIAAgEAAgEAAAIAAQABAAIAAAIBAQIAAQACAAAAAAABAAACAQIAAAAAAAEAAAIBAAIAAAECAAAAAAAAAAABAQIBAgEAAQIAAgEAAAICAQIAAQAAAAMCAAIBAAMGAQQBAgMAAAAAAAIAAAIBAQEAAgIAAgMEAAEBAAIBBAIHCAEFEAUFAAICBwYBAgAEAQEEAQMIBQACAQEAAAACAAAAAAIBAgUGAQAAAAQDBAUCAAIAAAEABgUIBwQBAAMGAQEAAgAAAQIBAAEAAAIAAAMEAAIAAQAEAQAAAAEAAgIAAQIAAAADAgAAAgAAAgEAAAECAAAAAQACAAECAQACAQAAAAACAQIAAAAAAAABAAAAAgIAAQAAAAAAAAABAAAAAgEDAgAAAAIBAAACAQIBAAICAwEEAAEBAgACAAEBAgQCBQIBAAQDAQIEAAMAAAEGAAMAAAACAQIBAAYDAgcIAwAIBQABBAEDBAICCwIBAQIEBwYDAAECAgABAQQAAgABAQICAwIAAAECAgADAgQDAgIAAwYBAQIBAAIBAQIBAgEABAABAAECAwAAAgAAAQACAQIAAAAAAAAAAAIAAAAAAAAAAAIBAAIBAgABAgABAAECAAIAAAEAAgECAQACAAAAAQACAAEAAAAAAgABAAIAAAECAQACAAAAAQABAgAAAQABAAQAAQABAgAAAQAAAgECAAABAgAAAAAAAAAAAgIFBAADBAEBAgIAAAAAAQIAAgEAAwIAAgIABAMBAQEEAAABAgEKCQICAAIPAgUEAAIDAgIDAAACAgECAwIBAgQDAgMCAQQCAwICAwEEAgECAwQABAEFAgAAAAEAAAQBAAECAQABBAAAAQAAAgAEAwMCAgEBAgIAAQAAAAIAAgEAAAAAAAACAQIBAAAAAAAAAgECAQAAAAIBAAAAAAACAQIAAAABAgAAAAABAAIAAQAAAgECAAEAAgAAAQAAAQEAAAAAAgABAgIBAQABAgIAAAACAAEAAQACAAIDBgEEAwABAAIDBgEBAAIAAAIBAQACAQIAAQIAAgABAAIABQACBAMEAQYJBAICAQQAAwgBAwABBgAAAQAEAwIBAAABBAAAAwQBAgEAAgMCAQIEAQABAgIAAwYABQAAAAACAAIBAQIBAAAEAQABAAAAAgIAAQAAAQEAAgAAAAAAAAIAAgEAAgAAAAAAAQAAAAACAAABAgEAAAIAAQIAAQIAAAECAQAAAAAAAAAAAAACAQACAAAAAAEAAAAAAAEAAgABAQIAAQEAAgACAQIBAAECAAAEAQAAAgEEAwAEAAUCAgAAAgMBAgAEAwAAAgAAAAEAAgIFAgICAQACAgMEAQMEAQACAwQBAAEABAMGCgACAgUABAECAAIDAAACAgUCBAUCAAQDAgEBAgQDAAEAAgACAwICAgEBBgQFAQECAQACAAMCAAAAAgEEAQEAAAIAAQACAAEBAAIAAAAAAgAAAQACAgABAgAAAAAAAAAAAAEAAgABAgAAAQACAQAAAAACAAEAAgABAgEAAgAAAAEAAgEAAAAAAAACAAEAAAAAAAAAAAECAQAAAAACAQIDBAEBAgACAwQAAgIDAgEEAAUBAgIBAgEBBgMEAAMCAgECAQAAAAECAAIAAQIAAAIDAQQCAQMCAAIHBgECAAYGAAACAQEGAgcAAgABAAQGBwAAAgMAAgIAAwMECAMAAwICAQQBAAAAAAEGAQADAQYBAQAAAQYFAgACAQICAAMCAAAAAQQBAAAAAwIAAAAAAgEAAAACAAIBAgABAAAAAgAAAAABAAAAAAAAAgEAAAIAAAEAAAIBAAIBAAIBAAAAAAIBAAAAAAACAAEBAgECAAABAAACAQIAAQIAAAABAAAEBQACAQACAAQBAAAAAAACAQABAAAAAAEEAwIBAgEEAQACAQIBAAACAwQAAAICAQADAAYDAAIDAgEAAAYBBgoBBAAAAAUKBwAGBQECAgIAAQEEAQAAAgEAAQACAgABBAEBAgIAAwABAAQBAgIDAAIFAgEEAgEAAgABAgECAgABAAAAAQACAAEAAgACAQABAAIAAAECAAIBAAAAAgABAAAAAAAAAgEAAAIBAAAAAAAAAAACAQAAAAACAQAAAAIAAQAAAAIAAAEAAQIBAAAAAAAAAgECAQIAAQAAAgAAAgEAAQIDAQQABAEDBAEAAAAGBQABBAIFBAAAAwIAAgIDAAIAAAECAQECAgEAAgIBAgMEAAEBAgEEAgUAAgIGAgIDAAQAAwAEAQAEAwEAAgAABAEBBAMEBwYAAQECAAACAAECAgADAAMEBAEAAAEAAgEBAQYAAgEAAAAFBAIAAwAAAQQAAAAAAAIAAAAAAQACAQAAAgAAAQIAAAAAAAAAAAAAAgABAAAAAAAAAAIBAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAECAQACAQIBAgABAQICAAABAQIBAgAAAAAAAgEBAgEAAAECAAIAAgQDAQACAQIBAAIBAAACAQQFBAABBAIDAQIBBAUCAAAAAQ4LAgECAgACBwICAgoFAAMEAQAEAwIEBQYFAAQFCAMCAAEAAAEABgEBAAAAAgABAQICAgABAQEBBAEEAQICAAUCAQAEAgAAAwACAAABAQAEAAEBAQYCAAMCAAEAAAACAAABAAACAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgECAAEAAAIAAgEAAQICAwECAgMAAgAAAgAAAAEAAAEAAAICAQIAAAQBBQICAQQFAgAAAAQFBAEEAQECBgEBBQQCAAEBAAEACgcCAAIBAAIDAAYBCgECAQEBAAAGAQIBAAAAAgEEAQMABAEDAgYDBAADBAUGAwAAAAAEBQICAQAEAwECBAAABQQAAwACAgMEAgECAQEAAAAAAAEAAgQAAwABAgIAAAAAAQIAAAABAgAAAQIAAAAAAAAAAAAAAQIAAAABAgAAAAABAgAAAAECAAAAAAECAAAAAAABAAIAAAECAAAAAQIAAAEEAAMAAwQAAgEAAgMCAAMEAAECAAQAAAEAAQIAAgEDAgIAAgMBBAECAQACAgMAAQQCAgEBBAMCAAMCAQEABAAAAgMCBAUCAgQABAACAQECAQIAAAIFBAYFAAAEAQAABAcCAgEEBQAEAwQBAAIAAQMAAgYBAAEAAQAEAAMEAQIDAgAAAAACAAAAAAECAQEBBAIBAgMCAQIAAgAAAAECAQIAAQIBAgAAAQACAAAAAQACAAAAAQIAAAABAAIAAAABAgAAAAEAAgAAAAECAAAAAQIAAAECAgEAAAEAAAAAAgAAAAEAAAECAAAAAgEAAQICAwIAAgQFAAQDAgEAAQQAAQQDAQIAAgIDAgEEAwICAQMABgEBAgIBAAECAAMEAgEBAgAAAgMEBAQDAQYBAAIABQIBAgEEBAECAQEBAgECAQIABAUBAAACAAIBAgMAAQEGAAQFAAQDBAEDAgQBAQIDBAIAAQAAAAIAAgIDAQEEAAEAAAICAQIBAAABAgAAAQACAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgABAgAAAAADAAQCAAMCAgEAAAABAgEABAMCAQIBAAECAgEBBgMBBgEBAgEAAgMAAgIBAgECAAABAgQDAAMCAgMABAEEAQAAAgEAAQAEAQAGBwQGAAIDCAUEAgEDAgABBgEDBgEEBQQBAQEIAwAAAwIAAQIAAAIBAAICAwACBAUFCAEEAwMEAQABBAABBgEAAAIBAgIBAAMBBAEBBAAAAgEAAAABAAIAAAAAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAIAAQIBAgAAAAACAAEAAAECAgABAAEAAgIBAAMAAAIAAAEBBAQBAAECAQAEAAEBAAABAgQFAgAEAQABAgABAAACAAAAAAABBAAFBAIBAgEBBAIDAAoDBAACAAMIAwMEAQMGAgUEAAEAAAACAwQBAAAAAAQDAAAAAAEGAAAAAAEBAAIDBAEBBAIDAQICAAABAAIBBAACAwIBAAAAAgECAAEBAAAAAQQAAQACAAABAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAAAAAAAAAABAgAAAAEAAgAEAQEBAgAAAgEAAAEABAMCAQAEAQECAQAAAQIAAQABAgQAAgMAAAAAAgEAAAAAAgACAAIAAwACBAEHAgIABAUABAEECgkEAgMBBAIBAAIDAgIBAQEGAQIDAgIBAgEAAgAAAAABAgABAQYBAAQDAAMCAgEAAgACAQECAAABAgEAAgIAAQAAAAACAAABBAIFAQAAAAACAQACAAEAAAIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAAAAQIAAAECAAACAQAAAAECAAECAgACAQEBAAIAAQICAwIBAgABAQYBBQQBAgACAAECAAIBAwQBAAIAAAMCAAYBAAEAAAIBAgEGAQcCAAQBAgEBAAQIBQQEAwEEBQYBAgACAwEGAwAAAgABAgABAgECAAIFAgICAwIAAAACAAMCAQACAQIAAAABAgECAQEAAgACAQECAAIBAAIEAwEEAgMBAQICAAACAQABAAIAAQACAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQAAAAACAAECAAAAAAEAAAIBAAAAAAACAgABAQMCAgACAAIBAAACAQADAAIDAAQCAwIEAAUCBAMCAAAAAAEAAgEEAAEBAAQDAgACAQYFAQQAAAICAwMCBAoJAgQBAAADAgEABAAFBgECAQIEAwAFBgAAAQIBAAADBAAAAgAAAAACAQADAgUEAAACAQICAQIDBAABAAICAwAAAgABAgACAQIDAgAAAAAAAAAAAAAAAQACAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAAAAAABAgAAAAEAAAAAAAACAAEEAQEBAgIAAQIBAQQAAQIBBAABAQEBBAMABgECAwQAAAEDAgIBBAABAgAAAAACAQIBAgEBBAEAAgACAwQAAgYFCwQMCAsCAQQBBAUCAQEGAwQAAQQDAAgHAgMEAQACAAABAAEEAwQAAAACAwQDAAADAQIBBAABBAIDAAIAAgEAAgAAAAECAQAAAAECAAEABAAAAgEAAQIAAAAAAAAAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAAAAAAACAAABAAAAAAECAgABAAIDBAAAAAIDAAECAAEEAQQDAQQCBQMEAAAEAQMEAAAAAgABAAIAAgUIAwACAQQDAgAGAgkHBA4EBwMBBAECAQIDAQICAgEABAEBAAABBAEABAMAAgEDBgABAgMEAgABAQACAAMCAwEEAAACAAABBAIBAAABAAIAAQAAAAAAAAIAAwICAgAAAAEAAQACAQAAAAACAQIAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAABAgAAAAAAAAEBAgACAQAAAgAAAAECAQIBAQICAgEBAAACAwICAAADAgIBAgADAQAAAQQAAgECAQACAgAAAAAAAAIBAQIAAAEEAQIBAgUEDAIJAAIDAgMIAQEBAAIAAAEAAgADBAIBAQIEAQABAgECAgMCAQQCAwABAgMCAAADAgAAAAIBAAICAAIBAAMAAgIAAQIAAAAAAgMBAAICAgMAAgECAQIAAAAAAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAABAAIBAgECAgABAAACAQIBAAACAQACAAABAAABAAICAwAAAgAAAQIAAAECAAAAAQEBAgACAwIAAAIAAgABBgEBAAEAAQYDAwYAAgECAAAABwwGAgcBBAEAAwQBAgABAQAEAQEAAgEEAAABAAACAQACAQIBAAEEAgEAAQIAAQACAQAAAQAAAAAEAgEAAAAEAQEBAAACAAABAAQBAwIAAAIDAAIAAgECAQIAAAABAgECAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAAIBAAIAAQIBAgAAAAAAAgIBAQIBAgECAQAEAwABAAACAQACAAMEAwIABAEBAgECAAMABAEBAgIBAQIAAAAABAAAAgEAAQAAAAAHCAEEAgECAgMFBgYEBQAAAgAAAAEEAAMAAAQBAAEBAAQBAgECAQECAAAEAQMAAAQBAQQDAgIAAAADAAIAAQAAAgACAwQBAgIAAwEAAgACAAAAAgEAAAABAAEAAgAAAAAAAgAAAQIAAAECAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAQIAAAECAQIAAAIBAAAAAAIBAAIBAQACAAADAgIBBAEAAwQBAAAAAQQCAQEEBQQAAQAAAgEABAUCAAIAAgEAAgMCAAACAgMCAwcMAwQAAgICBQMACgEAAQECBAADAQIAAQACAAICAQMCBAEAAgMBBAECAAABAQACAAABAgAABAECAwMCAAIDAAQBAgIAAAMCAAAAAAACAAAAAAECAAIAAQABAAACAAAAAAABAAACAAECAAECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAABAgECAAAAAQIAAQIAAAEAAgADAAQBAAEEAAABAQIBBAEAAgABAAACAAEAAAIBAAACAgECBQIAAAICAQEAAAIAAQICAQIACwoAAQICCAMBBQMOBAUBAQAEAgUCAQICAQAAAgIDAAAEAAECAQUIAQIBAQECAAACAAEAAAAAAgABBQQBBAABAQYABQgDAQAAAAIAAAAAAgAAAAEEAAEBAgECAgMAAgABAAACAAEAAgECAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAAAAAAIBAgAAAQAAAAACAQAAAAIAAQIAAAABAQAEAAABAQIAAgABAgABAAQBAAECAQIBAgACBQIAAQQDAgIBAAIAAAECAAIAAQIJCgEBAAQEAQAFAQwCAQMCAQMEAAABCAMBAgMCAQIAAAAEAwECAQAEAQIDBAECAQACAQECAQIEAQMCAAEABAEBAgIFBAECAwACAgAAAQIAAgEBAAIAAAICAQAAAAAAAAAAAAEAAgABAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAABAAACAAAAAAEAAQICAgEAAgEBBAEAAQQBAAABAgEAAgABAgABAgEAAAAAAAAAAAIBAgEBAgAAAAIDAgQBAgEAAgEBBAMEAQACAgADBAADCgEFBAMEAQEEAgEGBQACAwIDBAIAAQACAwIAAwYBAAAAAAICAQADAQQAAAACAAIBAAMCAgADBAAAAQIBAwIABAEAAAAAAAAAAAIBAgAAAAAAAAAAAAECAAAAAAAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAABAgAAAQIAAgEAAAABAAIAAQQCAwICAQEAAAAAAAAAAQIAAQICAwAAAgABAgMEAAACBQIAAAEABAMCAgAAAAECAgEEAQAABAUCAQQBAgEEBQIGAQUEAQAGAwIBAAIBBAMAAgEAAAAAAAIAAAABAAQDAgEAAAIBAQQBAgEEAwICAQIAAwACAQICAAEBAgABAAEAAgIBAAABAAAAAgIAAQICAQABAAIBAgEAAgABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAAAAAIBAAACAAAAAAACAQECAgMEAgEAAQAAAgADAgECAAIBAAIBAgEAAQMGAAEAAAAABAAFAgACAQEEAwICAgMCAAMGAAEEAwAEAwIBBgMGAwIHAAwHBAUAAQYBAQACBQQCAQIAAAMCAAIBAgIBAgAFBAMGAQIDAgEBAgABBAEDAgQCAAABAQICAQACAwAAAgIDAAECAAEAAAIAAgMBAgQAAAAAAQAAAAIAAAABAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAAAAAAAAAAAAAABAgECAAABAAIBAgEAAgECAQIAAAAAAAAAAAABAAACAQIAAQAAAgAABQYBAgIBAQACAQAEAQAAAAAAAQIAAgQAAQAAAQcGDAcEBQAAAgAAAwgJBAIBAgECAgMEAQECAAMGAAUCAgQBAQEAAAEAAgABAAIABAABAAAAAAECAQIDBAECAgMAAgEAAwIAAAIAAAECAAAAAAABAgAAAAIAAAAAAQIBAgEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAQAAAgAAAAECAQIAAQAAAgACAQEAAgABAgECAQIAAgEAAQAAAgAAAAIBAQEGAAEAAAABBAAFBAABBAABAQEAAAQAAAABAgAAAQAEBgECBQIFAwgEAwQBBAMDBgAAAQACAAEAAAAEAwIAAQIEBQQABQEIAgMCAAUEAAAAAQAAAAQABAUAAQABAAIAAgECAQIAAQIBAQACAAECAAAAAAAAAgEAAAIAAQIAAQACAAECAAAAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAACAAAAAAABAgAAAQAAAgAAAAABAgAAAgEAAgMCAAICAQMAAgEAAAACAAAAAQIAAAAAAAEEAgUCAQIAAgABAQAAAgABBAECAQEEAQIEAgEAAAUBAAEKAQICAAMCAAIBAAAAAgMGBQIEAQECAgIDAAEAAQYBAwQAAQQBAwQAAQIAAgIBAQECAAEAAgECAQIDAgACAAEAAQQBAAAAAAACAQACAAEAAgACAwIAAAEAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAAAAAQACAQIAAQIAAQAEAgEDAAAAAAQCBQICAQIBAAEGAwIDAgECAAABAgAAAAECAQQAAQAAAAECAAECAAEABAMBBAECAAAAAQQAAgQDAAQABQEBBQoAAAQBAAABAAEAAgECAgAFAgQAAwYBAQYDAwIABAMAAAAAAAIBAgABAgECBAMAAAABAgEAAgECAQIBAgIDAAIBAgABAAIDAgICAAMAAgAAAgEAAAAAAAAAAQIBAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAAAAAAECAAEAAgICAQEBAQIEAAADAgACAAADAAIAAQACAgEAAQIEAQABAwAEAAAAAAACAwIBAgEAAgACAwAEAQACAwQABwgBBAQDBAMBAAEBAgYDAAICAQEAAgEAAwYBAAEABAECAgEDBgEBAAACAwYDAgECAAEAAAIBAgIDAAACAQACAAEAAQYBAgAAAQMCBAAAAwICAQIDAgAAAQECAgABAAIBAAACAAECAAABAgAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAgABAAIAAAABAgACAQAAAAAAAgIBAQIABQIGAQADAgABAAIAAgEAAgABAAAAAgEAAQQBAgEAAgUCAgAAAAECAwYBAAQFBAAJCAQBAgMEAAcEAwIEBAUAAAIDAgAEAQAAAQIBAQQAAQIAAQABBAABBAEBAgEAAgEAAgUCAgEEAQABAgQBAQACAQECAgACAAABAgIDAgEBAgAAAAQDAAEAAgECAAAAAAAAAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAQIAAAECAQIAAgEAAwIAAgQBAAADCAMFAgICAQABAQIAAgACAAABAQAAAAACAgEDBAAABAAAAQMAAQQAAwQBAgACAQAAAAECAgIAAQABAQAFBQoIAAIAAQIBAAICAAADAAACAAECAQICAwECAgECAQABAgABAgAAAQAAAAQBAQACAAACAQIBAAIAAAAAAAICAQADAQQBAgECAAAAAAAAAAAAAQAAAgAAAAAAAQIBAgABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAACAAABAgAAAQQAAQECAAACAgEBAAICAAADAQQAAQAAAgADAgABAgABAAAABAAAAQAAAAACAAECAQMAAAQAAgECAQABAAICBAUEAgMCAgcCAgcTEgoGAAIAAQEEAQACBAEDAAQBAwACAAIBAAIDBAEBAgAAAAIDBAABAQIAAAEAAgAAAgAAAQIAAQIBAAEAAgICAQADAgIBAAIAAQAABAEAAQACAAABAgAAAAECAQIBAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAAIAAQICAAABAgAAAAAAAQACAAACAgEDAQIAAQQBBAMAAwIAAAQDAAICAQAAAAABAgIEAwIDAQAAAgAAAAECAAABAgIIBwACAAIDAQIECRcUCgQABAUABAAAAAEEAAMABAEFBAQBAQAEAwACAQEEAwIABAUEAQAAAAAAAgEAAgMEAgMCAQIBAgABAAAAAAACAQACAwACAQACAAIBAAAAAgABAAIBAAAAAgAAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAECAgABAAIAAAEAAgAAAAEAAAQEAAUBAAIBAgAAAQABAgACAQACAgMAAQICAQACAQYDAwACAAECAAACAwIBAgIBAAgDAQAAAgICBQoREQgSAAEAAAIEAQMEAwICAQAAAwYBAgMCAgABAgAAAQIAAQACAwIAAgMCBAEAAAEAAgECAgIABQAAAAIBAQIEAwAAAgAAAAEDAgICAQAAAAAAAAIBAAAAAgABAAIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAAIAAAABAgAAAQIAAgABAQIAAQACAAAAAAQBAAAAAAABAQIBAAQBAAAAAgAAAQEAAgYDAAACBQIEBQIAAAECAAIBAQIAAgAAAAACAAECAQYDDBUDAxACAAEEAQAAAQICBAUEAwEBBgEAAQAAAgEGAQAAAQACAQAAAAIAAAABAAQDAAAEAwAEBAMDAAMEAAIAAQIBAQQCAwICAwABBAABAQIAAgEAAAAAAAIBAAIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAAAAAAAAAAECAQAEAAEAAgAAAQABAAAAAAACAAIBAAEAAQQAAAAAAQICAAEBAAACAAEEAAEBBgEBAgEBAgEABAMAAgACAAABAAYAAQABAgQGExAJAAIAAAABBAECAQYDBwoFAgICAAMFAgYBAgECAQACAQICAwQBAQEGAAMAAQQAAQQAAQQDAQIDAAAEAQACAQAAAgABBAEAAAABAgEAAgAAAgEBAgAAAQIAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAAAAQAAAgABAgAAAAACAAABAQICAQAAAQEAAgIBAgAAAwQCAAABAAABAgABAgEBBAIAAAAAAQIAAQIBAQABAgAAAgAAAAAAAQQBBgEEBQAACgAPBgoJAQECBAMAAgAAAAEDBgIAAAEAAQMACAMCAwIAAAACAQAABAECBQIGAQMBBAIDBgEBAAMCAgEAAQACAAEAAgECBAABAQQAAAEBBAABAAABAgIBAAAAAQIBAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAAACAAABAAIBAAIAAAAAAAEAAgABAgEAAAQAAAEBAAICAAAAAQEAAQACBAADAgAAAAIEAQADBAADAAABAAAAAAIBAgIBAgMCAgACAAIEBQEKCQELEAEDAAABBAABAgECAwICBgcCAQICAQMEAQIAAQAAAAIBAQYDAQQCAwIBBAMCAQIBAgIFAQQCAAEAAgEAAAAEAwAAAgAAAQIAAQAEAAEAAAAAAAIBAAAAAQIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAAABAAIAAAABAAICAwACAAACAQABAAECAAIBAgABAAQAAwIAAAABAgEEAAMEAAABAAIEBQACAgEFBAAAAQACAgADAgAEAwIGAwAEAwQBBgQVChcOCAQEAwEGAwABAgIBBgUEAwIDBAECBgcAAgADBAECAQABBAMAAAICAwACAgMCBAECAQMCBAABAQAAAgEAAAACAAABAQICAQAAAQIAAAACAAAAAAAAAQIAAAECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQAAAgABAAIAAAABAAIAAQAAAgACAQAAAAIDAgIBAAAAAwQBBAEBAQICAAIAAAABAgABBAMBBgADAgMCAgEAAgADAAQBBAcEAgAAAgAAAAgFAAIAAREOFwEUDAACAQEAAAIAAQACAQAEAQIABQwBBwQBAAECAgMGAAMBAAIDBgAHBAAGAwAEBQQDAgYBAAMDBgEAAAAAAQQAAQAAAgAAAAAAAQIAAQACAAEAAAACAQAAAgECAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAABAAIAAAEAAAACAAAAAQIAAAEEAwACAAACBQACAAIBAAIAAAEAAQQABAEBAgMEAAIDAAAABAEAAQEEAAEAAgEBBAMEBQIEAgAAAAACAgADBgIVCgEXDR4MAAAEAAUEAQABAAACAwQAAgMACAMDBAMCAgABAQQAAAEEAwIBAgUEAgMCAQIBAgAGBQAAAAECAQICAgMAAgABAgIBAgECAAABAQQAAQECAAAAAAAAAAAAAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAAAAAAAAAAAAAECAAABAgAAAAECAAABAgAAAQABAgICAAEAAAECAgACAAEDAgAABAMCAAMBBAAAAAIEAQMAAQIAAQAEAQECAAAMCQgDBgUGAiEgCREREhAAAwQICQQDBAMCAgEAAQIGBwICAQMEAAQCBQMCBgEAAgEEAQEBAAAEBQICAAEBAAQFAAAGAQABAAQAAQACAAACAAMEAAEBAAACAgIBAAMAAAIAAAAAAQACAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAECAAAAAAECAAABAgACAwECAAAABAIGAgUHAgACBQICAgABAgECAQMIBQIEAAABAQUGAgIDAAYDAAEAAAAAAAIFBAMEAAYDBAQGCQgPERoACxMCGgACAAIBAAMABAEEAQMCAAABAgIBAgIBBAEFAAQABQgDAgIAAAEEAQECAQIDAAIAAQEAAgIEBQACAQAAAgACAAADAQAEAQIAAAABAgABAgAAAQIAAAECAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAAAAQAAAgAAAAABAAACAQAAAgEAAQICAAABBgQDAgUBAAACAQICAAMCAgEBAAQAAgIDAgECBQIBCAUEAwIAAAEAAwICAAMCBAAABwwDDAQFAx0GEgAHFwAeAAQBAwYJCAEAAQIAAgIBAwQGBwQBAgADAgACAAEBBAEBBAIHAgICAwACAQIBAAQFBAEBAgQBAAEBAgYDAAECAAACAQABAgAAAQAAAAAAAgECAQAAAgAAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAAAAAABAgAAAQIAAgEBAgAEBQIBAAACAAECAAECAAIAAAIDAAEEAAMEAAIBAAAAAAAEBQAAAAYAAwEAAgMBBAAAAwIEAwQHDgAEAgAFIRIIAg0HAhACAQECAgAAAAEAAgUEAAABBgEDBAIDBAMCAAABAQAEAgEAAAEAAgECAAECAgMDCAEBAAACAAAAAQICAQAAAQECBAABAAQBAQAAAQABAgAAAgAAAAAAAQACAQIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAABAAIAAAECAAIBAAIBAgABAQQAAQMBAAIEAAACAAQFAAICAAMAAAIBBAcBCAIDAQIAAgUGAAIDAQIBBAAAAwQBAQICAAUKAgYBAAUZEgMEBwEFCgIBAQIBBgADAwYDAgICAwIEBwAEAgEAAQICAwECAAICAAADAgEEAQAAAQICAQADBAECAAECAgIFAAAAAAABAgACAgEAAgEAAAAAAQACAAAAAAAAAQACAAECAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQAAAAIAAAECAAAAAAEDBgICAQABAgIBAwMCAQQEAQIAAQACAQQBAwMIAAEBAAAEAAABAAACAQQDAgABAQICAQACAgEDAAgBBwgACgMECwsMBQIHAgMEAAABBAEABAEBAgMEAAECAAIDAgEEAwIBAAIBAAACAAQDAAEAAgAABAMAAQAGAAMCAAECAQEAAAAAAAICAQACAQMCAgEAAAQDAAIBAgABAAAAAAACAAABAgECAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAgECAQACAAAAAgABAAAAAAEAAAEAAgQBAQQDBAEAAAEAAQQAAQQCAQIDBAMCAAADBAIBAgEAAgEDAgICAwAFCAIAAwQIAAQPAQABBgkAAQIAAQACBAUEAQECAAACAwICBQgABQQAAAUEAgECAAABAgABAQIAAAYFAQgDAAEIAwAAAQIBAAEBBAAAAgEABAEDAgEBAgAAAAQBAAAAAAAAAAAAAQAAAAIAAAECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAACAAAAAQIAAAEAAAACBAUCAQAEAQEAAgMCBAECAgMAAAACAAADAgMCBgUCAgQDAgIAAwABAAEGAQAAAQQAAQMCAgMEAwMGAgQDAQwBBA0BAwMKAwYLAwAEAAUEAAABAgMIAwMCAQQFCgMAAQQFAAECBAABBAEDAgEAAgEEAgUEAAABAQQAAwQAAQIAAQAEAwQBAAAAAwQAAQAAAgIBAAIBBAEDAgAAAQACAAAAAAECAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAEAAgACAQAAAgEBAAQAAQECAAIAAQICAQECAAAAAgMCAAABAgEAAAAEAQEABAADBgEBAAEBBgECAwAGAwIFAgAAAAIAAAMECA8GCgAEEQYJAQgBCAsFAgACBwAEAgMEAQICBQQCAQMGAAEBAQMIAAECAgUCAQIBAAQAAAIBAAABBAMCAwICAQIDBAAAAAECAwICAAEAAQIAAgACAAAAAAIBAAEAAQIAAAAAAAABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgACAQAAAAAAAAAAAAIAAAABAgMEAgABAgMEBQAEAgEAAAAEAgMBAQIBBAEBAAoJAgECBAMCAQgFAQEAAAIAAAAAAwQGCwoCAgENBgkCAgIIAwcEBwYBAAADBAICAwIDBgMAAAQBAAIFAAgBAwIDAgAAAAIDBgEAAAIBAAEAAQQHCAECAwACAgABAAEAAAQAAAABAAIAAAECAgAAAQAAAAECAQIAAQAAAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAECAAABAgACAwICAQAAAAIAAAECAQACAQAEAAABAgQBAQABAwQCAQEAAgAEAQAEBwoHAQICAwIBAAIEAwADBgIHDAEDAgkCBQAABAEMDQYHBgEAAQMGAAACAwQFAgAEAwICAQEEAgEDAgMCBAMAAgMCBAAFAgIBAAIBAgMCAgABAgECAgEBAgAAAgMCAgEAAgEAAAAAAAACAwAAAgECAQACAAAAAAAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAAEAAAAAAgEAAAACAgEAAAECAgMCBAADCAMBAQICAwIAAAIAAAADBAEBBAIDAAIDBAACAAMEAQADAAYFAgECAAABAgEIAQcIAwICDwYDBgUGDQgCAgABAQAEAgAAAwQFAgQBAAIDAgIAAQACAwEGAQICAwECAQAAAgEAAAABBAAAAAACAQIAAQEAAgAAAAABAQIAAAACAQQAAQEAAgAAAQAAAgECAAAAAAEAAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAQACAAABAgAAAAABAAAAAAICAwAAAAQAAAEEAQIAAQAAAQIAAAABAgMEBgUCAQEEAgcEAgACBQIEAAMEAAEDAQIEAwQBAQwDBwIDCAYVCAAAAQYRAA4DDgsEAQAEAQABAgAAAgABAgMCAQQAAwAAAAICAAMCAwIAAQIAAAEEAwYBAQAGAQABAgIBAQEAAgAAAQMCAAACAgECAAECAAECAQAAAgAAAAEAAAAAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQIAAAEAAAIBAAICAAEAAQAAAgECAAECAAQBAAABAAIAAQAAAQYBAQAGBQEKAwEFBgAAAwQCAAAAAQQAAwIAAgEFAAgFBgMCCgMDAQUIBA0AAgYBBA0ABAEIBwICAAMABAABAgADAgEEAwQBAAQDAgIFAAYBAQIBAAABAgAAAQIABgcEAQQBAAIBAAIBAQIAAAADAAAABAEBAgABAAAAAgAAAAIAAQAAAgAAAAAAAAABAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAgAAAQIAAAAAAAIAAAABAgECAAEBAAIBAQQCAQIAAwEEAAAAAgACAQABAAIBAAIEAQMCAAACAQQBAwIAAgIBAAACBAkABAIEBQYABAkBAQgBBQEACAUGBQkGAAEAAgIAAwAEAAMCBAEAAQQDBAMBAgIDAgABBAEAAAEABAECAQACAQIBAAIAAAEAAAIAAAAAAAICAwEBAgEEAAABAAEBAgAABAEBAgIAAAABAgAAAAEAAgABAgAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAABAAIAAQIAAAAAAAIAAQIBAgABAgEAAgECAQIBAQQAAgMAAgECAgABAQICAwICAwQDBgECAwgFAQAFBgIBBAIDBgEBAgMCDAIHAwECAAkACgMBAwAKCQQIGQ4AAQYBAQEAAgACAQACAgMEBQQBAAABBgMDCgcCAAACAAAAAAACAwQDBAcEAAQDAAIBAAAAAgIBAgAAAwIAAQAEAQAAAAABAQIBAAIAAgAAAAIBAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIAAAAAAAIAAAAAAQIAAQAAAgACAQMCAgAEAAEBAQQAAAEBBgABAAIFAAEGAgECAgEBAwECBAEABgEDBgEIAwEIAgcDAAACCwIIAAcAAgYDARAdDAACBgUAAwQBBQYAAAACAQIDBAAAAQIAAwEIAAEAAAEEAQABAgIBAAAAAQIAAQACAAAAAAABAgECAgAAAwIAAQAAAgIAAQAAAQECAgIBAgEAAQIBAgAAAQIBAgABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAQIAAAACAQAAAgABAAAAAgABBAEDAAACAgAEAwIAAwIAAAEEAAACAQMBAgYABQYDBAMAAQYAAwYEAwcIAgYABwQEAwcCAgEFAAQBAQAABgAHDhEIAAIBBAABAAEDBAMGAwQAAQACAAABBAEBAAACAAEAAAACAQQBAQQDAAQBAAAAAAABAAAAAgABAAIAAAIBAgABAQEEAgEAAAIBAwIEAQAAAQACAQIAAAECAAABAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIAAAAAAgEAAgACAQEAAAIBAAIBAAMGAAEAAAIAAgABAQACAQICAQIAAAUEAAACAgMEAQAAAgAACAcEAwIEBAQNCgcEBQQDAAMBBAMEAwAGAQUOBQABAAICAgEAAgEBAQQBAQQAAAABAgECAAEEAwIDBAEAAQICAAACAAMABAAAAQECAAECAAIDAAACAQIAAAIBAgEBAgEEAQAAAQAAAgAAAAECAAAAAAEAAgABAgABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIBAAAAAgAABAEBAAEABAIDAAEABgABAAMAAgQBAAIBAAAAAwQCAgABAwIBAgQBAAIBAQQDCAQBCQYABAQAChUIAQIAAAUEAQ0MAwMCCgMHAggEBQAAAAIAAAACAQEAAgIFBAACAwADBAEAAAYBAQACAAMEAwYAAQACAQEBBAECAAAAAAAAAAEBAgIBAAIAAAAAAAAAAQABAAIAAAIAAAEAAAICAQABAgAAAQIBAgAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQIAAQIAAAAAAAAAAAIBAAAAAgEBAgAAAAICAwIAAAIBAAQBAgMABAEDAgAEAQIBAwEEAgACAwIBAAIGAAMEAAAEBgEMFwQIAA0GAAMGDwYECQYSAxcQAwoRBAMAAgECAQIAAAAAAgMCAAADAAECBQgCAAIDBAEAAAEEAQACBQQBAgMCAAICAAECAQAAAQEEAgEDAAYBAQIAAgMAAAACAwQAAAABAgECAAAAAAAAAAECAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIBAgAAAAIBAQIBAAQAAQEAAAICAAEAAgACAAECAgAAAQAABAUBAAQAAAIDBQYCAAIAAAEEAwAAAA4DAwgCAgYRAAgFDwYMDw4JAgAHDgoFDxQLChMEAQAAAAEAAAIDBAEBAgACAwIBAAECCAIJAgACAQEGAQQBAQABAAAEAwQDBAQFAQIBAAACAgABAQECAgEAAAIAAgABAgABAQIBAAIAAAACAQIBAgEAAAAAAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAAABAgACAQAAAQIAAAACAQECAgABAAAABgMEAwIAAQIDBgEAAAMCAQIAAgADAgIAAgQBAAADBQQCFgEJBgMOBQsEAgsJBgwPDAUEBQAMAQsGAQoBDwIDAgECAgECAQECAAACAwAABgMDBgYBAgUDAgECAAIAAAAAAQIAAwQAAAIBAAEAAQIBAgICAQABAQIAAgIBAQAEBAMCAwAAAAAAAAAAAAAAAQIAAAECAQIBAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIBAgABAgABAAIAAAAAAAAAAAACAAEAAgIAAgMAAQACAAECAwQAAAgHAAIAAAMCAAIABgcGAAMBAggOBQAFAAwDCw4DCQ0ADAEABQQDBggAFxYZIgkLAgMAAAACAAIAAwYBBgEFAAAAAQIKAAkEAAMEAwIAAAABAQQDAgABAgQBAgADAQIBBAAAAgADAAECAAACAAABAgQBAAABAAIAAAAAAQIBAAAAAAECAAAAAQIBAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIAAAAAAQIAAQAAAgABAAICAQACAAAAAgECAwIBAAQBAAMAAgACBAEAAAABAQQAAAQBAwYCAgEDDAYFCAsCAgAHDAAFEREYDA0BAwoEAwYPHicgBQ0AAAABAgECAAAEAQEIBQECAgUBDAIFAwAGBQQDAAAAAgEDBgABAQIBBAIAAwEEAgMEAAABAAABAgEBAgIAAgEAAQAAAgIAAQAEAQECAQIBAAAAAAAAAQIAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAQIAAAECAAAAAAIAAQIBAAEGAgMAAAAAAAACAwIAAgECAgMAAQEEAAEEAAAAAQIBAgABCAMBBgQKAAsMAwYBAwQFAAkBDAsLDSACDwYJDAwREAEIGQ4ECwAAAAECAAIBAgQFAQIABAEECQYGBwAAAQYAAAEBAgACAQEABAEBAgUGAgEBAAIAAAMEAAEBAgIAAAAAAAACAQEAAwACBAAAAAAAAAAAAAABAgECAQIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAECAQIBAgAAAAECAAAAAAIBBAAAAwIAAAEAAgADAgIABAEAAwYFBAABAgMGAQECBAALBgQCAQIEAAoIEwgCCAcAAAIACQkMDQILHgMTCgsKCgMKDBkAAQgJAgABAQQBAQIAAgADAwQGAQEBCAEHAgQDAAgHBgEAAQEGAAMCAgMCAAIDAgAAAAACAwIAAAIBAAIBAAECAgEAAQAAAQACAgIAAQECAAEAAAIBAgECAQIAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAAAAAAAAQIAAAECAQIBAgICAQMCBAEBAAACAQIAAAIBAAEABgMEAQIBAwYAAwEEAgsECAABAggHDg4PCRIFAgMDCAcABwAJDhMiDQ0KBwgAEAIQKQ4DAAMAAgAABwQBBAAAAAAFBgIAAwYAAAMEAwABCgUAAgEAAQAEAQAAAQQAAQEBBgMAAAQBAQACAgABAAAAAAEGAQEAAAACAwACAAAAAAEBBAAAAAABAgECAQIAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAECAQIBAgAAAAACAAEAAAIAAgEDAgQBAQABBAIDAgIAAQIDAAQBAgACAAEDBAIBBQIGAwcGBgABBgIKAAAHBAIDBgsKBQADCQIIExoNBAAHAAEaAAYlCA4FAAIBAgAHBgIBAAIAAQMGAAMCBgEBAQICAgcGAQACAAEBAAIAAAIDAgIBAQACAQQBAAACAwQBAAAAAAAABAMBBAAAAQIBAwQBAAIAAQAAAAAAAAIBAgECAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAECAQIAAQIAAAAAAAQAAQAAAQACAgEDBAEEAwACAAACBAUCAgMEAQACAQMCBAAFAQgABQAABgIBDAYJCgcBDg8OCQQBBQMDBgkJGAUICQcFChQEDx8GEggAAQIAAAEGAAUAAgIAAQAAAQgBAQECAgICAwMEAQACAAEAAQIAAAAABAUCAgEAAAABBAEBCAcAAgIBAAIAAwACAQECAgIDAAIAAQIAAAAAAAAAAQIBAgECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAAECAAAAAAACAAACAAMEAAABAQQBAAEBAgIBBAABAAIAAQACAAECAwACAgIDBAABAQICAQQUABMKBw4FAwwBAwEDAQACDQEIDAQPAgsUBgIRHxYJGgIDAgICAAIAAwYFAQQBAQQABgMFBgECAQIABQIEAwIAAgMAAAIBBAECAQACAwIDAgAEAwIAAAAAAAIBAQQAAQAAAQIAAAQBAQECAAIBAAAAAQACAAAAAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAQIBAgAAAAABAgAAAAQAAgABAQIAAgABAQECAAEGAQEAAwICAAQDAAMKCwQKAQIAAQAFAgQHChQBDwUKDAsCCAAAFxAGAhMBAwYGBA0ODRQCABMNDBskBAMCBAACAwIAAAECAQQFAgICAAMABAEDAQYBAQoHAQIEAwAEAwACAgEBAgEAAgECAAACAAMEAQACAAEBAgIBAAAAAQIEAQEAAAAAAgQDAQECAAABAgAAAQIAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAECAQIAAAAAAAIAAQAAAQYAAQIAAAQDAQIFBgABAQICAQIFBgAAAQECAQYFAgQEAQMEAQEAAgcGFgQVCAEBFAcIAwElHA4EGQILCgEMDxgTDAIBEQAEFSAEAgADAgYDBwgDBAQDBAUBBgEBBAMCAwABCAMGBAkAAQQBAAIAAQICAQAAAQAEAAECAQACAwAEAAMEAgEFAAQAAgEAAQACAQAEAgABAAABAAECAQIAAAAAAQIAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAECAAAAAAABAgAAAgECAAECAAQFBAIAAgMDAgEAAgIBAQICAAECAAABAAADAAoDAAYJBAIDBgABAgUiBxcKBAcaBwgACSEUDAYRAwUDCgwJGhcKAwkPCAIFDgwEAAcCBgAHBgAAAgEBAQICAAECAwQCAQAAAQYFAAQFAAICBQQEAQIBBAUCBAMCAQAAAAECAAIBAgABBAUAAAICAQAAAQQAAgABAAEAAAAAAAECAAABAgAAAQIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAECAQIBAAIBAAIAAgEAAgABAgICBAMBAwEEAAQBAwIBAgIAAgEAAAECAwAEBgkGBg0GAgMBBAAWEQoOFwoKFxIMBAcBExAFAwQNCBUKFA0eCQkFBw8WERwNDAgFAwAGAQECAAEAAAAAAgIAAQEBBAQBAgUBBgUIAwAFBAIDAgQAAQACAQEEAQIBAQAAAgIBAAAAAQACAAACAAEAAAECBAAAAwABAAACAAEAAgAAAAABAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAECAQIAAAAAAQIAAAICAAEBBgABAQMCCAABAwEAAgAABAECBQAABAAAAAQBAAMIDQIGAgUCBCAZABITChIjJAkBBgQLAwMLDBUOHRgOBwYYEQ0PCSwfJA0CAAEIBQIBAAACAQAAAQICBAMAAAACAAECAwACAwQBBAMCAQACAwQBAgECAQIBAgIBAgAABQIEAQAAAAEEAwICAQAAAAIBAAAAAgABAQACAAAAAQIBAgABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgECAAAAAAAAAAACAgAAAgMEAQUAAAYGAwEDAAIBAAIGAQADBAECAAMBAgQCBQYBDQwCAAUODgkJCgAHFCk0BwkQAyccCRESEQMRKAQDDSYdCQkDGAcUAQEBAAACAQAGBwQCAAABBAMCAwQEAQECAQECAgABAAEIBQQFAAAAAQQBAQIEAQIDAQICBAADAAECAAAAAAAAAQACAAACAQMCAQIEAQAAAAACAQAAAQIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAEAAgIBAAIBAgIDAgEBAgAAAgAAAQACAQIBBAEEAwQGBQMEAgcCAAYHCBAXAgQAAgIECBMMAg8eGwYgERwTJzQhFQAEAQIUCAARDhcBBwYSAgYAAAMCAQICAAIDBAIBAAEGAwAAAAEABAMEAQQBAAEBAgEGAwQDAQAEAwABAAYDAgMCBAAAAAAAAwAAAAAAAAQDAAAEAQABAAMACAEBAgIBAAAAAAAAAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgECAAEAAgIBAAAAAAIBAQQAAAADAAIGAwABBAIAAQMAAAQEAAEAAwIEBwQDBgMCCgcAAQIUDwoJEQoKCxoLDxoCEhkHHh0hBAwBAhgAEh8EEQEEEAILCgUEAAACAwYDAgQFAgMCBAIDAQIEAwMEAwICAgIFAgEEBQQAAAEBBgEAAgAFBAAAAAAAAgEABAIFAAMCAgAAAAADCAAAAQEAAQAEAwQAAQAAAAIDAgECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAgAAAAAAAQIAAAIBAgQCAQMHCgYFAgQFAAIAAAUBBAIAAQQABQAIBwQCAQQABAEDAhgTCwgNDA4bGggpMA0YHQQGER0GGAEFCAwQHwAJAQAqFQ8BAAIAAgABAAAEAQEABQgAAQIBAAQCAwADAgIAAgMCAgEBAgEAAAACAAECAgEAAgEEAQEAAAMCAgACAgACAQEDAgIAAAABAgABBgUBAgAAAAAAAAABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQIAAAAAAAAAAAAAAAICAAABAQQAAQQCAAMBAAICAQMAAAQCAAMDBgoPBAEEAQgAAwQBBg4dCAcUBB0QFiEuBwAnGAETAQsqEwsIBBgdAgUHBywPBBsMCQIBAAIBAgABAAEAAgQDAgABAgIGCQICAQIBAQACAAEEAwEEAQECAAEEAAEEAQACAQECAAECBAIBAwIAAAEEAwAAAAIAAAIAAwECAQAAAgAAAAABAAIBAAACAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAgECAAAAAAAAAQQAAAAAAAAAAwECBAAAAgIBAQABCAUCAwAGAAAAAAAAAwMEAQgBAQAHDgIMBh0KAw4IFRU2JRgIDSEmCwcAAzArAw4HEh0GAwELDgIEJxAKAQQBBAMCAAIAAQEAAgACAwIAAAABCgcAAQQBAAECAgcCBgADAQQBAAEEAAEAAAIAAQIAAAACAAECAQECAgEAAAQAAQEABAMBAgECAQIBAgAAAAAAAQACAAECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAABAgABAAIAAAAAAAABAgICAQADAQIGAgEBAgAAAQACAAEAAgIAAwIAAAUDCgIABgcBCAsMBAEIDw4PCAQCDxwRBhofFzIbCQQIAAUSCQ8OEQQCAwsACgILBwwBBgEAAAMGAAEAAAAAAgABAQQFAAYAAwIBAQYBAQAIDQQEAAEAAAAAAQQAAQAEAQIAAAABAQACAgABAAACAwACAAAAAQICAAAAAQECAgABAQIAAAECAAECAAEAAgAAAAEAAgAAAQACAAAAAQIAAAABAAIAAAABAgAAAAABAgAAAAECAAABAAIAAQIAAAAAAQQBAAIAAwEAAgoAAQEBAgAAAgUGAAAAAQADBgMAAAUKAQEIBwYIBwIGBQgPHBsNHAAEDBUMGi0TOCMDAhQdDgwDFRAFAQUACwMMBAENBgQBAAADAAQCAQIDBgUEAQEEBQEKAQMAAgIDAgACAAIFAAICAgMAAgEBBAADBgADAAAAAAACAAEAAQACAAAAAgAAAAECAAEAAgADAgIBAQACAAEAAgECAAECAAABAAIAAAABAgAAAAECAAAAAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAACAAIBAAEBAwYKAgEDAwEEAAQEBQEDAAIAAgAEAwECBgALBAgDAAwDDgYPAQUKDQcMAAoMAQ0cLQAgGQMCDB0MChYlDggRAwMJCRgECBEFAgMEAQACAQIABAUIBQYHAgIDAgIBAwQCAQABAAIAAAECAgMCAAAAAQAAAAIEAQECAQAAAQQBAAAAAAIAAAIAAQEAAAACAAEAAAAAAAABAgABAgAAAAECAAEAAgAAAQIAAAAAAAAAAAAAAAAAAAAAAAIBAAACAAEAAAIAAQAAAgAAAQAAAgEAAAAAAQICAQICAQADAgUACggDAwACBQQEAwIABQACAwQBAgIAAwQEAQMCAwgDBAwUAh0EAxQlChALDBAEGwwlHAgXBQQKGRYBDhEGCg8AAwMPIAMBBwkCAwACAQQDAgIBBgUCBAUCAQICAQEAAgACAQMEAwABCAAHBAIAAQACAAAAAgEAAgAAAAECAwICAAAAAAEAAgADAAIABAMAAAABAgAAAAIBAAAAAAEAAgEAAgABAgAAAQIAAAAAAAACAQAAAgEAAgAAAQACAAEAAgAAAQIAAAABAAIAAAABAgEAAAAAAAAAAAAAAAADAgIGAAEAAAEAAgIBAQAAAgEBAAACAQICAQgDCgsBAAQCFgIFDQYJBBMAEgUEFAQDGw8sEw8FCAMHEgMCAgIGDwgBBBEcFwUECQAABAEHCAEABAEBAQQAAwQAAQAAAgMGBQIAAQIAAAMIAQMEAQIBAgECAAEAAAICAQABAgIAAQACAAABAAABAgEAAgACAgEBAAAAAAAAAgEBAgAAAAABAgABAgABAgAAAAACAQACAAEAAgABAAIBAgAAAAECAAAAAAAAAQIAAAAAAAAAAAAAAAEAAQIAAAIBAQICAQMCBgMCAAIBAgIAAQMCAQAEAAADBAIDAgQFCAMKAQUFDggCBxANCA8HCA8MCA8aDgUjAh4dBwUADwoMCgMABAQNBAgIBwEPCwQBAAIFBAECBAMEAwICAgcGAAEBAgAAAQIFBAIAAQIBAQYDAAIAAAECAAQBAQMCAgQFAgEABAEAAAAAAQIAAgABAQAABAAAAQICAAEAAQAAAAAAAAAAAAABAAIAAAAAAAAAAAAAAgEAAAIBAgAAAAABAgAAAgEAAgEAAgAAAQAAAAIBAAACAAEAAgEBAAAAAQIAAAADAgYCAQMCAAIAAAQBAQEAAgACAgADAgAEAQECDAUBAQAQDhEPFgcBBQIMIRgDCRgKBxEIBBsCCQENCg4BBgQBBgcACAoKGQMdCgIABAABAgMEAAMCBAAABwYCAwECAAEAAAECBAEDAgIAAgECAQECAwIEAAIBBQYBAAIBBAMABAEBAAACAQABAgAAAAICAwAAAAAAAgEAAAAAAAECAAAAAAAAAAECAAECAAACAQIBAgAAAAAAAAAAAAAAAgABAAIBAAIBAgAAAAAAAAAAAAAAAAABAAIDAQACAQIAAwAEBgQFAwECBAIBAQYBAwAEAwIGAAEFAgIIBQIWDQEDCBYBGQMSCQcCBAAXFgAPEBIDFRIJGwoLBQEQBhEIDgAEAgICDAQXAxcBAAACBAMAAQIAAwQGBQAAAgEAAAIBAAABAgECAgUCAgEBBAIBAAABAQIABAIBAQABCAMAAgEAAQECAAIBAgEBBAIDAAIAAQAAAQACAgAAAQIBAAECAAAAAAIBAAAAAgECAQACAQIAAAAAAAAAAAAAAgABAgAAAAAAAQIAAAAAAAABAgACAQAAAAACAQABAQACAQEBAgQCAgEHAgYAAgEABAQJAgAAAgMIAwUEBAoHBhADBwEECAETAxQEDwEGDB8OAgMCGAURDBkRBAwTBCAFGQgSBQgEDgcEAxEOEREFAAIAAAACAwIBBAIDAQQAAwYHBAAAAgEGBwIBAAAAAAEEAAECAQIDAgQDAgIBAAIBAgAAAAABAQACAgABAgECAgMBAgIBAgABAAIAAAECAQIAAQAAAAAAAAACAQIBAgEAAAACAAAAAAECAQIAAAIBAgAAAAAAAgAAAQAAAgABAgABAgEAAAAAAAAAAAAAAwIAAwEGBAECAQMABAABAgACAgACBQAAAQAEAAMKDgEBAAICChUKBhEHChQHCw8cCwQDAwIWCQ8IGwELGhcGJAElBhgHBgESBQERABQOIQEAAAECBAEBAAICAAIFBAAAAAMCAAIBAgEDBAEAAgECAAEEAwIAAAAAAAMCAAACAgECAAEBAgIBAQACAgAAAAEAAAECAQAEAAAAAAABAgEAAAACAQAAAAAAAgEAAAIBAgABAAACAQAAAgACAQIBAAIBAgECAgECAAAAAQIBAAIBAAIBAAIAAAECAQIBAAAABQAABAQAAAEAAQADAgICAQYBAgIBBQIBAgYAAw4ABgsGBgwCHQoAAQUHIhEHDxQBDAgZCAwDFwUFAw0aCQgaAiMFHgcACRADBBMFIBIFBwACBQIGBQIABAECAwACAgEAAAIBAQAEAQEAAgIBAQICAwIAAQEEAAAAAQEEAAAAAQQBAAAAAgECAQEEAgMCAQACAAEAAAICAQIDAAIAAAEAAgABAAAAAgABAgAAAAAAAAABAAACAAAAAgEAAAIAAAAAAgAAAgEAAAECAQIAAAACAQAAAQIBAgECAQIBAAABAwICAgIBAQEBBAMCBAIDBAIBAQIBAgYCBAAFBAAEAQIOCg8JCQIABAsWAwUNIhkKCgcCBAsREwgPAg4EHAADDRUgBQANCgcGCQMkDAIAAQQABQYBAAIBAAEBDAcCAQEIAQEAAAIBAgMCAAIBAQIBAgIBAwQAAwIAAAQBAAAAAAAEAwEEAgAAAQACAAEAAgIABQICAAEAAQIAAAABAgABAAIAAQAAAAIBAgEAAgAAAAAAAAECAAIDAgAAAgAAAAAAAgAAAAAAAgEAAAAAAAACAQECAQIAAAAAAQIAAAMBAgQBAQAAAQQBAAIAAQAABAIDAgIIAgIIBgsJBAQHAxoDCQEPEA8SExwDBwUWHwYQAgABDwMRBQEBAw4oDQsAFxgGAxEMBQAEBSQEAQoAAgABAAIBAAAAAAEKBQAAAQQBAgECAgEAAwIAAgIFAgAABAEBAQQFAgIBBAEBAgACAQICAwICAAIFAAACAQACAgIAAAEBAAAAAQACAAIBAQIBAgAAAAABAQIBAgIAAAACAgEBAgEAAQAAAgAAAgACAAAAAAAAAAAAAgEAAgEAAAACAAECAAEAAAECAAABAAAAAAEBAgAEAAMAAgECAAEEBAECDAEACgwFDw0OBhMBDg4HEQUYAQMHDAADAQ4dChYJAwkRDAMLEhELDCALDQIJDAIAEQYBAggFJAQJCgABAgQHCAEBAgAAAgADAgAEAQMCBAMAAQQAAQAEBQAGAQMCAAAAAAECAAAEAQEAAAIBAgMCBAABBAMBAAIAAQAEAAEAAgMAAAACAgAAAwIAAAABAgAAAQAAAQIAAgABAgIAAgEBAAABAAIAAgEAAAACAAAAAAAAAgQBAAAAAAABAAIEAQEAAAABAAEAAAIAAAIDAwIAAAICAQADAAYABwQCBgwGCwgMBAsJBRIBDwMAIBUJCQwSFRAFAgkKCg8DEAcIHwUOBgQOGw0MFAMJBwAEBAIPBQQBCAQaBAsEBAMAAgMGAwAEBQQAAQICAQIBAQIAAAMCAgICAwEBAgICAQAAAAABAgUEAgIAAAMEAQIBAQQCAAEDBAMAAgIDAgAAAQICAAECAAAAAgEAAAIBAAAAAgABAAEAAAIBAgIAAgABAAIAAQAAAAABAAEEAQACAQIAAAIAAgACAQEAAAIAAQACAQIAAAEAAAAAAQIAAAABAwACAgMEAQMCBAQFBQQMEAEBBgwLDQAFCgQHBwISDwUBAgoPEAsIAQQGAwUICQYfBAgUBAAPDRIIAAEVBgICAQkJAAAGChgJBAQGAwECAQQDBAADBAADAAIAAAQDAQAEBQQBAgQDAQEEAwQAAgIABQACAwQAAgACAwIDAgABCAUCAQEEAAECAAABAAECAgIAAQAAAAIBAAIAAQAAAAECAAIAAAICAQEAAAIAAQAAAAACAAABAQECAgECAQACAQIBAgIAAgEAAQACAgAAAQAAAAIAAAABAAEAAgABAgAFAAIAAAAAAAAABAQHAg4MCAABCA8RBwMEEAYNCAAACwEOAwkDBAQICwoACQwDCw8ADAoFBAUBFAMCABUEAQYFCQMJBAoGHBcUBgIAAAMGAAABAQAEAgMDBAIDAAACAAIDAgIBAQQBAwQBAgAABgMBAAIAAQIBAgIDAgMAAgICAQEBAAQCAAEAAAIBAQACAAACAwICAwAEAgEAAQIBAAACAAECAgAAAAEAAAEAAgIAAAAAAgMDBAIAAQAAAQACAQIAAgABAAACAAACAAEBAAIBAgEAAAIAAAIAAAEAAQADBAABAAAAAAQEAgADAgwOAwUBDAkXBQEWCBEIAgQFDQwIDwsWBAQNCgIVHgsXCwIUBQcGBgciDwYDEwQHBgAPAAcIAA4GCRQOAAIBAgoLBAMACAEBAQQAAQMAAAQBAgADBAUBDgcFCAADAQQCAgEABAEAAQEGAQEBBgEBBgUBAgMGAAEAAAACAwACAgEAAAACAQICAwQAAAACAQEAAgAAAAADAAIAAQAAAAIAAgACAAEAAgAAAAEBAAIBAAIAAAEAAAICAAIEAAMBAAIAAQABAAAAAgAAAgIBAAADAQIBAgIDAgICBAAACgcTDBYIBxUgHCcZCSgDHQYKEgEhDiwpExYkGwUAJCUmFykJBSAVCgIQFzYVAgUXCAICAhUHAQUKKD0gHgMAAAEECAcEAwAEBQIEAAUCAQIAAgECAAABBAUCAwYFAgIEAwAIAQEAAAEBBAEBBAMGAAACBwACAgAAAwIAAgQHAQICAwMIBAEAAgACAwAAAAABAgAAAAAAAwAAAgECBAEBAAIAAAIAAgACBAMDAQABAAIAAQYAAgMBAgIBAQQCAAEAAAACAQMCAgAAAgIDAAACBQIAAAIDAgMCBgYGBhADBw0PCiYEDQABFwIFEAYRIQQoAgcRKAQrAQ4HBhASHRwHIwQbAQsoCxgLIAkJEQQABAQFBwsODRQWSzoKHQAFBgoHBAEGBwABBgAAAQIDAQgJBgMBBgMEAgUACgUCAgMBAgEGAwAEAAABAQEGAwEAAgAAAQAGAQAEAQEBAgABAQICAAABBAEBAAIBAgQBAQACAAEBAgACAAEBAAABAgACAAIAAQIAAAABAAEAAAEAAgACAwIAAgABBAIBAQIAAAABBAAAAAEAAAEAAAIABAEDAgIDAQgIDwcSEAQGCgkHExUDFhwiKRUKCQsEKgAjAwgYCRk8Ai0JAygRFAgJCBAnKwEHBxwHDBYMAhEAAQcFBwAUDSABBB8FCgENAAAEAAADBAQHAgYABwEGAgUCAgAABQIEAAABAAAEAQUAAgIBBAACAAQDAAMAAAEGAAQBBQAEAAMEAAIDBAIFAgAAAQACAAIAAAMCAQIAAgIDBAAAAwEABAIBAQEAAAABAgQAAQQAAQIBAwIAAQAAAAEBBAIDAQACAAYAAgADAwACAAIABAECAAECAAMAAgADAwQCAAIFAgwBCxYSBgIPAwkNCwMJEhwEERgfExdCFAkdFAobDAwSGQMIBAARLAEJAhEzAQIFBgEEFhoCGQQHABEBEhYPFgQRFTI9BgECBgEAAwIEAQEBBwwBBAMBAgMACAAFAQICAQYFAAECAwIABAAAAQYAAQABBQYCAAABAgUGAQIBAgIFBAQDBAMCAAMAAwYBAQICAAMCAAIDBAIBAAIAAAMAAAABAgIAAgADAAQAAQIAAQEAAAECAAIAAQIAAwAAAAEGBAADAQAAAQAEAgAFAgEAAAICAAMCAQEEAAIAAgQGAgQCBwAWBgEJBhMNAgkDEAMQIB8pCRRABwkGAw8VFBQFFyAFExgOEwcRBwUfFhIXAgoIHgcdBgIHFwoaBA4ECB8TRlcKCgICAgIHCAEJCgcBBgYAAQEABAEAAwACAgEABAMDAgEEAwACAgAEAQcCBAIDAQIOAA8ABgAEAQEEBQQAAAADBgEDAgEEAQEAAAIDBAIAAwEABgAAAQIAAAMAAgIFAgYAAQEBAQACAAIAAgABAAEAAQACAAMBAAICAgEDAAAEBAIAAAABAwEBAAAEAAIAAAAABAICAQIICBADCxkbGAwCIA0JCRAFCAEVBAgKHhkzABwgBQAMADsGOgIdCAgNGAgEIS0LBgkWGhUMEAIJBBUCFBUbDB4IFAUXAQMmNwUYAQYEAAEAAQMEAwYEBgcFAQQCAwIFBgYDAwIAAAECAAABAAYBAQQDAQAABAEBBgEAAgEEAAUAAAIEAQMCAgICAwEBAAIBAQIEAAIAAAUABAAAAgEAAgIAAAECAQEBAQACAgEAAAABAAIBAgAAAAECAAABAAAAAQMAAgABAgQCBAIBAAMDAQAEBAACAQICAwACBAIEBgYGBQAIDwkRCxgECgMABAIEBBkYCg4GCycdBCYIDgkKNxNOEgcZBRoMERgpKxkaABEsCQYODBMVAAYMDiMIEgQWCyEGCCAtDxQEAAIFBAEAAgIABw4HAAECBAcBAAQCBgsABgUIAgADAQIDAAgAAwAGCQQAAgEDBgEEAAMAAAIAAgECAQEBBAADAgAAAAECAAIAAAEBBAICAAMCAAABAQACAAAAAgEAAQACAgECAQACAQQBAgEEAgMBAQADAQAABgIAAQEEAgIBAQABAQECBAQAAAMBAQQGAAYIAAMEAgwBBAoJHRkBDg8QBRAOARAHAAQKBBAZCysCEjATGgsXJSIqFQcFGg0WDx0PKyAJCyoABAckGR0EBhgUEQEHGAANEwQEHhEfAwIBAgIAAQEACAIDBQEEBAUCAgEAAgIFBAEAAAQGAQUAAAABAAQBAAIAAgMCAQAAAQICAgECAQABAgECAQIFAAQEAwIBAAQAAwACAgMGAgMBAQEAAQECAAAEAQAAAgACAAEAAgEAAgAEAAQFAAMDAAQCAQAEBAEDAAAAAwQAAwAAAgEABAYEAwEAAgABBwQODgMCBgUHCAQFAQEJBwgRCgQNCAMaFAAGBQYPAhIbKwcQARQQDBgvBSwFGw4HJyoHDQAhAg4VARoMDxoLGwwAJBQVCA0YCw0DBgkQBBsJBAIDAgACBQQBBAEFAgQCAAAAAgMAAAUGAgEEBQQBBAMFCgABAgMEAwAAAAAEAgUBAgACAQIBAgIBAAIAAQIAAAAGAwcEAQIAAgABAgAAAQACAgIBAAABAQABAAACAgEAAAMBAAIEAgECAwIAAAIBAAAEBAUAAAEBAgIEBwICAQADAAYGBAEBAgQAAgUHCRIIBAYEAQENAgoPCgABAAkIFAsTAwEFBAYSEgEEERQdIREHKi4MAy8DOAQvJAI/CgAOARMPJB8fIAIGKBcJCAUYFhUKDxQHBwYJExYWIQQEAQADBAEGAQEEAAMAAgACAQAAAQQAAAMABgABAQMCAAABBgYABQIEBQEAAAAGBQQDAgADAQgBAgACAwYCAwECAwABAQEEAAAAAgEGAQMAAgYAAgIAAwAAAwAAAgEBAQIEAQABAAEBBAABAgQEAAIDBgADAAUIBAIAAAIABQMDBQECBgQKAgICAQIACAALEQIKFAgLBQcAAwkEBgQCBQIHEA8FExsEABQiJhEIAxcxBAcOHjIHFSkeGAcIIkcPBBYECQIiJR8BDCwGFQoXEAgMCQoVCAUEDBcHHgEKDQIBBAAABQIEAQIKCQEEAwQFAQYGBQIFAQoBAAEAAQMGBAQACQIGAwACAAUCAgAEAQABAAIDAQACAgACAgEBAQQAAAACAQECAQQDAAIAAgIAAQABAAEAAgIBAgAAAAEAAgEEAAIFBQEABAgEBAMAAAIFAAQCAgUGDA4CAQcHBwkDCAYACAwIAQkABgIJAAENAgYICgYLBQMJBQUECQUSAAEKBRMfAhAFBxIuEgIhABkZDhsDNiwCMwUeFAcmA0sLGAAKIAMHIwcoDCUPDhMQJAMHBBcGBwYGDQwEBgUCAQQCAwQBAQYFBAEBBgEBBAUABgQFAwIEAAIBAgIHAgAIBgcHBgMIBwQAAQAABAUCAAEAAAABCgUBAgQDAQoAAwADAAABAAEEAAYBAwQEAQECAQECAAIBAQQBAgAAAQIBAgAAAAEAAAEABgABBAABAgQCAgYEAAEEABACAgcPCwUEBgoIAwMGCAICAwUJAw8DFAMOAAMFBQMNBQwCIQQSIBMWFR8XBA4LATQWABEHGisZDQMOPB4lDwQqBQICJx0aDiYAEQMSCQgnCxkFIh4EAgQRIxQJBwgRLAMiMRQCBAUDAAoBAwQAAAcGAAIAAgAEBwQBBAMHBgYCBAINBAoICQECAwECAgUCAgAHAgIDBgACAAMCAQEEBwQIAwADAgQBAQECAQUBBggBAAACAAMCBAEEAQECAQMBAgECAAACAgABBgQEAgMHAAAGDgYABAYEAAcCAQcAAwgFCQEAAAkEDggBBgICAAMFAAELAQENAAImCgcPGQMKDgYLERcQNiYRETcTAAQMDBQBCQI6JzkHIAsBQAIhBgYcIQgbGwYkIgcHECAVJSEHEwwuHCUSFC8hGgcLGA9MKyQZBgIAAAQDAgMCBAcIAwIBAgAIAA0GBAQFAgUBBAQMBA0CDgUFDgkBBwoBAwEFBAABAgMGAQQDAQMEAAEGAgADAAECAgMCAQEEAwcECAQDAAAABAQABQECAgEAAgIAAAMBAAQAAAEACAoEAgMHAwQKFAwIBAULDwkCAwcICw0HAAYIDg4EBgQBAQgGDQMBBQsDFQYABhQiBQklBQYOGgItDQwuGAMPC0EGCAoBEgsWDxwYLQ8YBg0CNh0CBxApAg8NFSQuAhMEESQrHwUPEjYSFwkiKTUgCAsSAUQjCA4RAgIEAQAFAgYFAQICAgMCAwAIAwECBAEBCgEHCggUAgkFAQABBwEDBgMCAwYBAAUHBgECAwgAAwIAAgQBAQQBAAAAAwECBAQCAwsDAgACBAYBAwAGAgABAAAAAAQCAgAGAwACAAIEBAQCAAkJCQAKFAwAAAcDAQcBAg8TAwoEAg4YAgIGAwMEAgAQExsPBgEEAgwAAAgOHwQHAQkYJAknDRoeJAkhFTcQEAQKAQQWERwFFhcICwYBICErGiUDGhUpHhwECxkBFAULBAoEGi4BOxwlEwQmFwABQBkUARcEAQYFAAYDBAcEAQUGBgEBAAAAAAYJBAQGBQAIChISBREFAQULAQQEAQUEBgcBBAMDCQoCAAADAAYCAQECAQIEAwMIBQIBAgQDAwMAAgEEBAIDAAYABQACBgICAQQCAQEEAgABBgQAAQgGAQcNDQEMDhICBQYDBQYEFwUCBQkDAgsCBAIMDgwQABEIAw8FCQMICAAVAAwKCgIRAw0MKAgdCxYQDgMhLxMABhYkAwAEBgYbLgwoLxsMGy0BBwUoDSMcDwoEGxAdHhoEIhEMHAwfCzcSACQXFxQkGxAQFQABAAIGAQgLAgMIAwIGBQACBAYBBwAMAAICDxIIBBgUHQAEEw0TFAECAgULBAgHBAMFBAACAwIABAMABgEAAAIEAQAGBQMBAAYBAQADAgQCAQMAAAAGCAIECAAAAQAICAQFCwEAAAIMBw8LAAgKAwUIBAAGAQEEAgsGBAcXAwIJDwsBAQoQCgIKCgQKGBEFGRsAAwYAChQSEwALAwocEBcHBAwGCgERMRMAFCgKAAwIDDkQFhoRBR8VEREAASYQFQUXDwUWGRoGSiAjCAoZJiMFKwsEEiIXCC8KECwGAgoPBAYFBgUGAwEBBAECAgAACAMHEAwHBgUPFgoJMAkNFAcjDwoBBwwCCAcLAAQFBgUHAgIAAgEAAgIDAgACCAMAAgAGAgcFBAAFAwQCAQECBgACAAoICAMAAAEAAQAHCQAGDAAEBgkJCwICBgYFAAkHCggKCgQFCAoHBQgFDRcFDRcRAQAAEBYSDBwEAwEJGQUKBQkSEAMSDRMCBRgeAxkPGAASGgMnTQAYNAIAGyQaDScGEhAdFR8ADwcGIhoRMQIVDgEYFBY8NxdACBMICxURDQMPSgUPLwckJhQGAAIDCQgBAQoDAwACAgAAAAUMCQgQAwQEDQMODAMcBAEDCQ0ZCgMKAwAKCQkCBAUCAwMEAgEFAgEEAQICBgAGAwMGBAgABwECBAUFAAACAgEAAgEMCAMDAgQGAAECCAMNAwoEAgULAQcGAAUECQQBAQYOFAgGBggPGQUKCAQBBQ0PFRUZARgGCA4QBhAWCRkNFRIIBAQKAAwCBx8GCgwiCRUGCAYIHgU5NwtOBQERJgAELwkINhUbHQoNAwEGJghLBQ8UHlQROkszBlYVBQIHKQIPEhUiBx4ZJRooEgACAgIFAgAEAwgJGiUQBAEABgEADgICCwYACwoYCSQYCDEbEhkMAgEEAgMDAAUHAAICDQgCAwEBAAMECAEABgICAgAGAAUBAAYABAECCAQHBwMDDAoABgQGBAIDAAIBDAwBDwcPBQEADAYTBQcAChIDAQEGDAMHDQcHAgQCDBAGBRELBQ8bCiAHBRQIBgwAChMfGwgFAxQUBhQAIQMTAiQQDA0mCwgGAh0VAhMUCiMALhwCQxEMIgcLAAARHwEgHA9BBhYoKiEeMwkaKAMhGhExAAoPEyIOGBhNBRgwAgIDBAEDBAIFCAAADwwKAwEKBQkUBAIDBAcRKAAHACIdCw4IAAoTAwcACAYLBwMCAAALAAQEAwEBAAYAAgEAAwoGAgQGAgcEBwoKBAMBDAMNAwMLBwIIEBgGBAgDAQQEAgsFDQoBAAgHEQQCAQkBBQkBBAgcAgMZEQEGCA4QBgYBCw0VBwMNCwgKFiQACQwAABszAxQHAhYgBgkHMRUGEgoIGBQgAwgdEjMsHQIKHxU4KAQTLQYiEQIHHA0fMRIWDj9CAh4LFxsSEhEUAQIHESUCIBUHDhQYFi0zEDQCAgMCAAIFDAIAAwUMGQ4ECAMCDxYBBggFBQsKGAQVAiQbECciCAcFCwEGFA0LAwAAAwMNBggIBQcIAwIMAQkDBAAECggMCAUBAwQEBwMIBgUBCQ8JCAoDBxQOCAgCBQMBAAMCAAYACwkDDgIJAA0VCAgCAAcQAQIDBAYFAQMDAgAMAQkFBgkLCwcFCComDAEFCSEpBwgKMBIHCAEXLSUPGgoFFjoWCQ0BGxEQOhcZCwYqAyANDQENBw4KCjUvGgMGFEwNBEkeGSgBFQoQDzMICxIDFxgPKA4EDEcaCgIJCAQAAQIBCgADAxAfDgIDFAMJEAIFDAUHAAUIHBUOGhEAERYUCikKAgUBABUIAQUDDBUECAUGAgEABAIAAAkBAQAEEg4UAgkLAwYCCAcBAAsHAwUDBAQGDQkKHhQCCwsFAAgKCgMTDwEEBQUICAEBAQEEAwQKBgUBAgAJEQsBCAQIDgQLGR8EBgkFCCogGgoHAh0jDwEGJCICBhUVJR8HAAIKHjILAAIDLygOIB0AHSASFg8pGwYEGRYiORUKFRBKGgQDSzgRHAcTBBIPLwQFEgY1LBUWCigDKw4MBAcKAQQBAwIIDBECARQtFhAEBBMBCBAECQMIARMiEQYUFAkcDwMcDxcEAw8EBRILCwIRBAACAgQAAQwDCQIBAAMUBQkOCggQBgkFDwQICQcGAwkFBAIDBgEECAQADAQLBwIBAwIBAwICAw8DCAQICgEFBwkKAAALBAoNBwYEBgoICggBFR0ZDwkCAAcLCCwsGhQAFSUJAwsILhYDEBMPKxEPFwoGHBAeARIhDzYCAS82EQQvEwcRCBIRIA4ZEQkJFlIECA0hHg0PEA0PHCUNARINDBUcDwAcLhcKRSoMAAUDAAEGAwIIBgMFEisaEAYLCQcUBAkEEgcRDxIGBwwQBBoVHAckCTUDBgwGBwsFBwEHAwYOAwYCAAUDBAMDEBALCwUICAAIGgMAAxMHBA0AAwsVDxAMAQIGCAIOEAICAAQACwUFCwQCBQQIAQMACAMHAw0ABwMGAAIIDBQUCAEFBAcHBREPFQsPCwoMASA0DAcBBB0RCwAsGAABFAEhDAsjKQkUIhYgGQ0VLgISQwMFIxgHExsWEAENGkQpQzAeCBwEHxQPAw8OBiUSFwkEAgIADhEEEToEDhxZBwQIDQIGAwEACgAKAg4DFxIBAhEBHAsDDgcACRcABQQFCjAQBwAEFBIIESECDxoUHQkLAw0IBgYBDAoBAAgACwcCCB4LLQAaEgQFBAQQAgsZEQcFAgEFDwgMAwICBAcDFAYEBAgECQkFCwMMCAcFAwIDAQoQAg8HAwcADB4MBAgEBwAFAwgBDQcFDQ0DAQgFAQYgDA4FDRkVAgs6LAYDBwg1Ig8tHwo+EiUQJQMeQB8lMwcQGAkdCQMPDgUJQg0QMAolARw3KBEUGwUaAB8DCwEEAQQKEwUiHB0gFD8bBAACBQEEBgEKBQYGCgwLBQsIEwwMBwIQDREMFQkRAQYUMBoUEQcBGgIIBBsRBwgSDwMZDwoIAggDBgIGBhMPBg4KGAEZEQMMFhAEAAIFCwcCCAMPAwcRCQIOBgUJARQQDAoGCw8NBwkEBgYGAgkJBQQEBgQBBgQKCgQUAQYGAhMNCwcIAAQdBgcLCAoCEQ4IAxoQDA4BHRUdCQAQGhwSBhUhEhQpJQgmGBMACisiCSYpLQ4CAhUHIQAcEwAITDwRBS8RFh80GygFOS4SNQ0EGxwCDBMaCQskERoDBTMGCwoEBQMGAQIBDAgEAB0EHAkCDgsFARYJGSIlDwIKAAweEggOTSQUJAwDDx0EDBAjAAsVAAoICAkAAQgLCwQKCggJGAodGwkeHgYCFQAKAQIEEgYTHQ0LBwcKCAoBEQcWHg4CBxEPBAIIDAwIARURBwgKAwgEAQEMDAgECAYPHQ0EBAMAABwhEwMBCgAAAA0BFigQFAQAGw0BIwMWGBoNAgIUDR8dDwgiEhcbCiU+AxYZARUAAgIjHhQfCwxEDAY3Bh8WDTIJAy0LNAsVBQUNDRYIJkoVWzIPBAUQNwAGAwMIAwEICQoMCwIMABUUAQUJEgYHBgwRFBUKAwcBBSAsDQkpIyY+AQwdHBcCBQARHRgAGhMQCQUGBAkVBxAFDQYGDgcCARUCHCAAAwsCBA0JCAYEExsHBAsJDQMKDggOFgwGAgIJAwYUDgEJCBkFAAEFAwwSBgMKCgALDRsLAgMJBwcDCAQCCBIDBQITDQcfBBwUHBQaDAsJDQMEDhIEDQIBKD8lKgICBScDLgYJBg4dDAMEBBITHAoXGwYYAC8QCwUiHAULKRUYEBMHCxMNDBx4FT8VGyYQCRI3BgcIBQAIBwgAAgUMAQ0UAgoTBh8aBggPEAIACQEYBRUeAgEiKw41DBRCEQYhIAEDAz8VOjAVAA4GFQYNBwMJCwIDBhAADgsBDwMKAhQGDREHAhQCAAUHEQUDBQUACgUBAxMDIBIODg4ICAYECg4ACSsTCwYKAAAeEgMNCxEVBRAFBwIHGwQOFhIADwEGCwcNEQ8JBwMKKBoMCwQMCgoBFgYMEQYbFAkKGw8QFC0iFgQTDAcOAhMBBAQAExcOAxofBzAKNzgMBUMBDAoACwsBExEQRhI3GSQnCioAHiUKAQMACQoAAgAFCAACAAoZFgEEEQIECAkOHgcbDwwsGx8HDjIsHTcMABYeBxwLCVkaFwo0EhwQIwQTBwILCgohERIEBQ4MCAUFFwMEEgEJCggSAg8JAg4EExkJEA4RCAMLBwcJFhwSCAQIBwECBQcIDBMABgcJFAoAAQ8XEwsIDAEJCwIQCRAQCAARCwALCwYNBQ8DBwsHGBACBQ4AAwYGGgYmJAgPACkBCRQOHx4ACBcJHBUOHgkTCi0NCUAGFzc0EgEdNBUQPSAJAQARBgoBEQZGQR8ODhhRNiYIDQACAQgFAAgABwAEAgcEDgMEBA8DBBUaCRwGAwQPBRAkRyMHKkI5DAUEFhQaBwQ9Ii8YOCENHiQACRENAg0CCQUPBwcMCgYAAwIFAQwGCwwIBgUNEhYGFxUTAg4KAwIJAAgKAQcHBgwWDAECAQMACQQDBgsPAAgHCQsfIwQEAAADEAAGBgoYEgoGDBkTEwkBBwQHBQAGCAAPAQIIAgMDDQYMBAIePCwlIQUGBBYENzIuJREPOQo6BAYbKQMuHgpDBUAEDQQGKQggHQUKFQUGBwEwHAY9NRQoLmcEMhACBQoBBAoLAQIDBAECChYZCQwHHB0jAgkaDhQWDwMEAxQQMRsCGhIHAgoYAgoBByMvDiFQEAYNHA4HBhEJBwkEBhcrBAEGCgYKCgkLAgQwCAAJDRUHAgAKCAQFCwkDAAAEEhYIBwIAAhASCAAFBAAVAwYCBQcPFSEVBQAMBwEABAoHAgQAHiIKEAoHEyEZDRAJBBocEAUUGyMRCQAAEQsBBgYKDAQYLg47Bgg0CQQ9BhgKKyEFDyI+GSUQLB4VASkSJBAbAAkdAAkMHAsJCxANDiRISyUBBBAuG184EhAJDAIEAwABAwwFBAYFEQwDGAYBCUEWCQIFOAYOJwIELCQCESkXBSoWFQMWAhxJBBgfGi0eBQcWMAQCAgsEAQYHBycnBwANBhAOCA8BFAgOBAAHFgYFEBIKCxMdDwoCCSQWFQQSCQ0ICBAIBAIJAAYKCRMTEREZEQ0HDAwHBQIABQMOFCYmJBANJScQBA0WFAwFBAgCABUBAQkZJScSDBAKBxMLCRQQEAUCJhALFzcLAxQPAgUNKA4AFCwYExEEFwIwDR8CHQYJFygoDw0LEwwKMgRhDRwOKAEsaRoULAECCAMAAQAQBwEDBgALExYKEgALLQgNBgQSACwPFzAAEhMMFxMKBgcJGx4+J1EcNA4yRwADCwgYHgYGAg0DBBYFARk/HwoCAQAKEAEZBSYkEgYBCggBCAoKCw8fJQk6ExsQBgkAAAACAAgGBAYFAgsHEQ8LBQgCBQcLDQQKBAAKGhYeIg4XGSEJBAgFEgQTAAwEAQAgCgAIFAwXIxMKCBgYBSUbEwkoDgUsAiMxCzMJAB4KBQocGAMuGAAtHAAKAyUZDwsRDAkWJDYbEwQlBjIWIzcbBCgeHVwdSxQiAgMEAgAEAgMABQwDBAIMHwQQGhZFHQ4KCxEQLBYxBRAaGhEKBwgzOQoWBxgwBxEPEBEyCgEKQQM6NAUXBQgGEQIGBgQREwQAFQkBBQ4KBg4UEAYLCwUCFBICDw8RDy0HAwkLCAoKAwcBAQAKCgIBDQEGAQUDAwYCBQ0OHBISDgEEEgoFEw8XBQIEAAoFCwcACgIEEBYMIBATBAAFIwQQAh4UFS0PGAUMAQcMIQcDKS8DCBgIGAkGUBQBEwkWKxAWNSUAEx0IGhMCdhxBBws6Kg1hDhsYBgIEKihPAgYIDQYBAgYCAgUCAAABCBw/ACQOGB8jCxEAAxoYOClHACYWAyYCCgdBEwoXIhA2OyoJFwYOJgoOPRUeJgwAAQAGBwMQChEdHRMUFgoAEQUQBwUEAQQOCgcFBhAQBg8fJRUFBAYAAgQKBAkCAgUNAQQEBAgGAQcACAYADBoOAgcJBwoQBAEDBxEJBQMIFAoFDAMjGwYKDwQaGhQgAg0PIQQEBAwBBBobBQwUFR8LBg0EJyEMBxAeAR8YRAwHGi8XCAoRFxcLHh8AGkgqIyUnThAaRR0ENAcxOBsTOhMAFQEHFgUEAAAJCAIDAAUCKDkGEgUuDA81HQMIGAIiLm8NFQwiDjQQFh9JJygGNiQTAyEIEREUFhAkIw8MJAgQCQcIFBULCAATJRkBChoaBA0NBQ0MCgYEAhELEBgMFAgbJxcHAQMDAgACCgACAgADBgICBAQBBgELAxAUBwsDAQQCDgQOAhUTAAsDECAiHBgJCRMhMxsDBxkEICIqCAgRKQIBFDgYJQMvFQ4EAxACDhACMzUBARQFGQYiAhgLEQQSEh4LCwo0EUU2LDMdBw9cGD0rDAdINQASDxESLikFAggNDgECAAMKBQkKBAkUGyUIGEQMIRgjMwgWARBENYEBFgAeJT5QDAwvKQwUCQgKOxYoBzUjBBYGIAEFBjQSDgkCDAQDChMHDgsfFxUCDg4YDQgJBwIIBAEBAAwOBAcBCQkPEQcCAQEBAAQKBgYIBAMFDQcGCAAABggACQ0NAwoyFAYNFQsTAhQQDgQEDhIQAQUPCQAKJS0zDgUwLgEDHAsZFyoiFTEdAwsBBhAwFg0GCBNjEBAfASQRCSYmTwlQEgcKHCALDQAsB1kVByBMGR0hEBQOBxEZIBcdFhQsBA4fEgIABAEHEAAHAAIIEFkINhAmGQwNCj8ECEIaIFNRBysUHEY2FARZIQ4qAgENQgQFRx8NAxkNBwwBEhgqPBoHBhwRBAIFAhARIRUjAR4mAAMACQkABAgCBwkLBwIGAgMDBgADCQUDAgEGEAQBBgoABQELBggDCwcHAw4ODAMMDgcJARELARYaEAgLHQQKFggNIQAqBxM7BAUeJAEJAwwSLSMVCQASEh8RBRY0JgMEDB1FKQ8gKB0HBSoLHRwmAxwGFSEeVAEvJQUXSgAZBwwBPicENQAEDwIIGAoCDhUJFAYFBAYJAgcAAxQkYRQQFBQAAAYeLQ0IIwNuHkM9BycbND4iEAxhMRRaHAIVDgYDZR0dAAoKFQIQGAYQHiAaFBwSBxEFAgYTDwoPDwsDDBIOBAEIBwkBAgIAAgYEAgkNFQkCAAgEAwkDCAoAAQgQBAMFAQIFAAECAQUCEAQXEQMGBgMKCAAaEggEFwIGCgURNRAmAiMlDhoiHh0BExspFwUFAAUoBjUCEgQeGB0QFAVTDSoGAwQXJgoZAxEwCAQVFQgYBhICBww0NycCTg0ONRoPEjEEFAEcCwoHHBkCAgAGCQoHAQEEAQIREQ4UDiYTAw8KHyMxGBh0HgkSE1tBCCRMBA9PGzxMLiEFFAhJWxUTAgoHLgAJBgUDGBQONjAKBgUCBRATCgwnHQQEAAYGBgAHARMRDRokKBYAABMVFREHCwIWDgEIDyANBAUGAg8PAhAKABs1BBgGEwMUAQsSAAEFBxkTCQgmJh4QCQARISQGAQ0DDA4mAzk5MQUDBQIBDwYyAhsHCxAiGh8gFiEGCxkPBxABODEPCxwFJBonKwsuEA4ELAghPQAmCCcHFiATFRoKBgoCAgAADRYDBAEECQYFCgEGAhEoUygiDAEHAR4BPUkjBCROTgYCFFsVAyQmBB03C0AWHgsHBR4RJRknGQ07BBQIBAgACBIRCCAQFAoODiAXKQgmFgYGAgICAQoFDQkKAAoIBAICDwAIAgkJBxkFDBAwGwQDAA8HBQMLBwsFBiAUBgQADR0DJxkoGgIDDxEHEwkLJjI0ERcZCjIUASMNASENGRkHDAIDBw4FGwocDy0EDgIoJgYGBSMFGQIMFQ9aCSkJDBcwICRRJQIgEAMKChQRLQcWExwPNAkEDAQJCwMACgYGFwwICQYFAgUAAgYkBwkNIyYYBgolIgwwV2kCHRIOJAQiXh0jACwdGglTA1YoAg8lGBUyNA87CSc5IxkDEgkVCCQMAQYBBQEFBAECCiAaIBoaDgAAAQsICggGDxkLBAEUAgQCAgUHCQkJDRECBREOCQkEBgYACwkeKhwGBwsHFRMiFCcBDBQYARUJHwcNFCAOEBITCB4TDTUvGQAGCAUNAAsBDwwDEQoIAQAJFBgABgUoJRUJGCcXJCIDBA0jJBQEIjBbIQwBFAkFRBALTxoPGA8sFgUEEBMNBQ4PCBIZDAcOCQQBBAEEBQglFiYvDDYNAAsEDDQwW48BHRQYTyZGLDIOOxI6BgkOSwFAEAEUHRAvBCQ2FQcAABczSREJDyMJGgYUCggMCQYGBggCAgoIEBwcFBAICAAFBQEDAwMEAAkDAQABCxsjHRUFAggHGhgCAQUDHCocGAQDCx8fDwUGAA4WIAoPDBIPDSUdAhYuHgsRDwcOJTEjEQUMDgYACQADEgIFCwkOCAIbBAAQGA0WARsRIywUBRkSEgMfBxQLCDwkTx8sCAEbEj4IDzckBzQdDgsSAA8TAgEGAgglIAMKCQIECAMBBgEEGx8sFwQoHBMGBQtYDAR1YQgcNiURKAo9BDIOLhwGPw9IDg0ZIxAcRBUhCBAECRwiGyE5KxsZDggJAgYAEhgEBQIIAAEBAwUADAgAAAQFBQsFDAogIhYCByMZGQkLBQIUFAYNCQYKChIcEAIAAR81GQUIBAIUJAUPCQwGECgMCgAEHQAEDSMlFRMMDg0VAQgGBAoUHgASFgATAQYBCw8xCwoSDh4iDj9TChoPCgoKBjEWCQMBBGI/AgcSARkHIAwgAAQFIB0LGhUPCAkiDg0GChUMCAEBBwgEAgMBCA8lJRIQBQcmMgcNGxZMLgV3cVQCMyIRNRYIFwgWHjwiEQkCCRQMDxoIHAETHAMNAxgHEQwiCyEtNRMUIBABCQMNBwsJEQ8HAQYEBgABBwABBAIKFAgCBh4iGhgUDQAABxERDQkFBgISFgQGCBs5IwkGAhYcGg4ADRMHBQcJAyIsEh8ADxkDEw8NAwUODiAgHBALDQMLBAEODjAiFw8LAxkbJwAmHAgNHSwtPS8AOjFIJw8BDQEeBkw/AAoCAS1EBgoSBw4XCQUIAR0GNBEKBQIAEBEICQgAAQQABA8SAl0wCw8FGgpEBREVC1g0CR9fRxUoDxsQAhkEBh4dGDIgCBgBFh4RKxMeODIXNwEUEQkIChYMEAkjIysTAQ0JBAQBAQMAAgEBAwAFAgIHAggMFA4CAggMAwUEBgYGCwMCAQMJABIcIg4BDwsbGwkFARwoJCISAS0VCQkADgQDEQkFDxEXCw0MDgMCDAwYEggaAggPGQYcBgEAKAUCEAEdBSsJIBwVKSUYMgkZOTUMAhcyBEcGHBcCXisSCRAeKSoACggQExcSARkRDCACGwACBAAoKRAHCQwABgMBCSIqUR0hDgkeBgg4BQQGAAg4Axt7NygxExIQBgEWMxAiBgUuTjgRIhM7IxJIATcOKgYjBx4KCQ4PFQIbHw0NAxIMCAILFQUIBgcVFwUJBhoiFhIGAAoECR8bGwsCEhYGAxIIBxYaGAEBAwsHHx0BBhwwGBQGAgUAGgcbCxEPBhAFERUZGQcBDCQYIgAPDAYVCw0YGAMNEhASDxUlFBYBHQkRCz4oHysBDRQCF0IKMQ0dKxoLHQYFAgkIBiIAEg4KCywRDiMGAggjAhcWKgsnCxwFABJNNBUAHAAHBAUICiodCRsrEg8OAxpAAgYYCQgKEhFJawApCh4IAA0MKAQpKA8WRlYHAQwVLS0GMCQOFwcBBhITJR8KBQYDFwQSBxUPBQMAAwsFCRMCHiwoFgQGCxUXHRcTDQMKCgoFCiQkFhgcAAgFBAAFFS8CDhIYCggACQMBCBIGAAETBQAEAwIbKRUJChQsHBYfFQYRDwoADhAJBy4UBwMBAQMNGyUbEB8WZBQAKyEEPikMCiEZDEQZJyk4MAMtA4MBVhcIDAYJCAkaCQ4pGgIBExIaDw8JAxMUCAQJPwkPLgcMJgoEBhAcCw0NKQYSFjURJiAjDFYSJywiK08XBwkAFhstAxEcAxULGCo6JiknIwsKJkwYDg0KCR0PCw4DGBQGHzslCwkDCwAEBgAFCCIeBgEXDwUNCwEFBwMEAgoMAAsDCAoOAAMEDAUACgYQIjIUEhQYEg0PBQcJBQcBCggCAAANDSEbBg4KBQIHEwcgHgQVBwgABQUaGgADCA4KAxUpFwQEJxNkCAwMCB0RJQk2ORURUhAbGwAsAzc8MxRNAiIHBxUoAgkFGBEhRg0VJB0EGQwQAx0JGEJTJhh5JgsiFAYGIiolBgIMFzUSCBABQwwUAjgGJhYJGEcWSgkEDz1pLQYfAwkAAxYEAQMkLh4iLQ0AIiIWBAAEBhIEDQcHAxMDAQIBEQsPDQUHCQsNDwEACQMAAwAIBgUGBAUBBgYCAwcBDAoACAIDAQIKGBoaBBcNBAEAAQUADBgSEhQMBAMHDQQEDxkHAwkCDAwEAigMGwgWCQUKGQcKDAMnIRMBGQQFPCIpG0oOFSAfEyMFJAMoChkZFgMSDwoYHRkzHgcDBxccAxwnHg1GHEcBARcADgASEgMhHjgjBAFrCQAyFgAeFg8PFAoNCEkNNiAOJSEDTjIfGAsTDUs2ThIpGjdLLwYLIw8UBwYaFiQDDRUAERMMChgqDiAiEA8BCgESCAkCAwAQBgIBBwkHFxkTEQsNAwQEAQcBBgQDAwgEAQMFCQEDAwIGAQUBBQULAwUADAIEDgQDAQsDBg4MCgADBAEeGAYDBgoUABcNEA4UAA8JEg4UKS8MKgsdNRMdCRQIAChmKj9bB0geTCsrNQQDKhAFCgMKAgsMAhUHCj8TDgUCCQISBhwlHhIUAk8WEwNaEBMFDgoHDhYSFBcIhwEGPg4DHgsACAofEjI3Vx0RGhYTMnACDTQpGycnAi5CCQsePAMjFUFjESBELDkZBB0hBAAUFgsTAggYHi4YEiAGAAIDBQwOAA0VFwcABQcAAgEGCgoABQMCBA4CAQcBBAkJAgAEDgILAwcJBw8RGREHAQQECgEHBQAAAgABCQUHCwwUFh4mGBYKAAITHwoSEQMACwMRDQogFRYpBwYEGBcbJDAiESg3ExUkDhALIyMHSAwrJQBKDAgUDyMRFBJrAAQILQQqFBEoABYYDCZTASoxEgoFDwYABxAPGCoUD1sSACYDAQwIExEUDRwDXRsjBzIkRjATDh8iHS8BDRwBIB0EHhwCCwBHGxYdAwgJFwkOLgQLCRMGBgUJFRABABQSAQ4QBAcGDAoMCAMQDgIIBAEDCwcDAgIECBQKCREXCQICBBAIDBAGAAADBwICAQEHExcTAAwBDREXEQECAQQOAAMKECIoEAMKBgIAExMHARQJFwsJIA0LJzMCIB4PBzA+BUUgJiQZNRYJHxUqQgESLyMCNAMNEAgNFQYSHyEZBRg1HBQEEwUsHCNQQGEcHnUCCgUCBQEICQEEOhcofSoUASwsMQkIDkE2DgUWCBF5A0pVBWYiChMCNxAgHBgIJS0OECkYOBNHTQoKCwE2JgUfGxkDIhoECgcVHwEeBg8DAwAFBQEECgwOGBIOCAMEAAUCCA4DCwkFBhIOAAIABwMGBAYIBgwUAgAEBQEKBgAHBwsNBwADDwcNFQkBCwsNBwIBCQgCFwQaDgEFAiYuGgUhDUIECzc9ESYACxE4Ph4TLykuSjcDJFcbJIgBCTEXBi8kIi8tGx4RDGQ1FAhTAAADABAJBAVgMwEoAA4pZkkKCQYGAAILBgUCAgAiJ0MCPAg+EQkHGgtLXBgBCxozTzMLQARCFgNAI3EGOgwAGiMLBwoeCxYAMS8BEhIHCwEJBw4qESsJBAENAg4DBQEWAg8NAQYEBgwOAAcDBg4GAgMDBBAYEggBCQMKDhIQFAQVGw8PERUPDBIIAAQBAQQWFA4ADxMJDhQaGAYHDQ8VHR8fFxcFGAgABAIGBAEMAwMCBhAWFhoCLh0bG0AaIwsAAjUDOiQFMzM2ai1BRh9ZACoVGSsbNiBIFw8cVBuHAQ0cBiEKBzgQJBsXGDBJAEoIAAMDAgAIBQgHBgEBTJsBKAEQFBQMCQIYJwMOJgUYHkeTATomGQBgGg4OFWcnNEIgAUEwIAkREhwhGw8vLwcOFgoDDB8RBREjATAaABEIHAEFCQACAwMEAgMDAgoQBAEAAAEDCwsLAgAFAgoMFAoECAoDExkVAwADAwAMDAoMDAYKDhQSEhgKAQQGCAMNDQ0IEhEfBxAaAQEFAQ8dGRUBBgQKCQIOICgdKQNEPAAiOxEXDUsONCoKACwjS0YDU1kkFCITFREQBQ8HBAYqSBJfBgkXIzpILRgkDxdGHT+UAQwLCAIDBQYECAcCAQY0JUMTGTI4BAkEFAYhIhIMGywQF1kXEAg2SgURIhFzCyAUEAwROAQkFUUECg4yHVUvCQwBIxMCCAIEFBgQCQcTEQkIEgIBAggEAwEDAgEDBQcABAIFBQIKBgEAAQEABwACAAcDAAQMAgwCDQIKDgwBBQECBQASHhQcGggDCwkDABgIEw0HAgEDHAENHwAABBIOEREYAgsBEzEHKEAGBEonOzNCLDdhDVwoFgJDEhMfOSoJAwQGCxEhBBQhNiEFDBhINxsMGBgqBjUUIg8OBR8UAAoNBAYQEwQLFgkQAxIGIy0HEygQKgcCAg0LEjYOBBAaFaEBEhoLDBBIBhoBKQ0MJh4JBxRFMxYIEQIBEAgFJRMiHgcHDggOBAcCBA0RBRwSDBIAAgcJBRMJDwkLBwABAQ8LAgIFDw0BCQsAAAMFBwYKDBogHggOGhIKAwUDBAMFCAQHDQUPGRsdDQoqKhIQBQgOBxEZMx0NBA8IHgwSKhgvDQELAggqNAULDS05EUIwDiUUAxksKjULBycJTB0hNxocHx0NCxIHBSInGmYgCA8CDj0MDSQZAw4WBD8kBAABAAIFEAACAwkEBCAaEzUDGQQCJA4FHBA5BAgQHjwVESNpIxEaPggSDEImBxFBCC4FZw0SHCY2MzEeTiYGCRcbEw8IDAsFEBQCAQcXFQYWBhAEAgMADAUDCQUOFhABBQgCCQ8PDxMHCxsZCwkDARIgFAMTFxEDAQAICAwKDggLCQcFAQMNDQIIFgoBBh0FIigWCS8hCwQMJCYABQcKIxcJIh4iKBYDBgRFVQlOPgAtRiUFE30LXAAXKjgBH1ESHSwYFUUWLQ5OQBICCRViFDFvFhMcDSoXBCgdFB8GBQQEBQYAAwECAgYCEEY/LGkJEgcdLhIwHBM1HwkyIBw3VjV5DzJAOBUPDwYQHBgbLyEYDEACFzMAMgElBjYQGyMHAAUOJA4FBQYBDw8VDwgKAAgWFgYHBA8LDRMJCA4mGA4BBwUKCBERAQwGCAUfKy8jDwAUDAEHCQMJDQ0DBRAAAQACCgcKEhQIAAMPBA8VDBQBDAYHCBocAQoKACsTAigBGQ0AHQ46Ji8VVjAHIzU5Gh8RDjEOSAcPAxAkDQ8hGS4eLS80dgAMGQIBCgcLPRoIMwMJKD4DJ1wOZQYBAAECBQYIBQEKBwIGKiYZBCkhAQkLCBsbFhAQAAMsFiAOCgMrA1sNDBwkLwIUKQ8DJigGAgoPDC4VHB4FKwcCFggBEScTChQMBwkEEgYNOR0JBggGDh4WHhQMAAsRAxERCQ4cHhAFAAIBAQ4GAxAMAxEdGx8TCwcNGw0HBQsACQIAAwADFhAEAAsXEwIUIhIHFQIUGC4oFAYJGyErDRIgBQsIABEVBQMsUhgOCxVDKycRCDJFNCFMXhIfFxcKKRIvFxYcUBwZDQEyAwURJxMPBjI8dwMvEAsRjgENEwIAAgQDBwYBAgAIAAcGBUoBEwgHBgsdFiQnCgkLAxYlLzoUFB0ABSJLFAILHQsOAD0cFxUuKiAsPgoCHwsBHg4YAQMIERMnHwQBAAYECB4OCgkdGQsBCx8NBBQaIBYSCg4GAAMPExMDChoOARMZCQsFAQIQCAUIEAoICgoGCQcAARMNCxcTBAsTEQUKAgELAwYPABoSJgYLFTEZCwMSFioMAw4SIRUKDxQLCl4RWScNNjhDDBAibQgYBDghBxAgAw0WFwMgHBYACwcGAiwDZRlaJRIMEkk1BQ4KLDM4AgYDAwgIBQMBBAIBChEJBCIgHjswKQsIAQoJGBEKF2EACi4VbipHOy4vIwwmSQswA0cFPjIWGhgbNQsfHiIRBRwWGhweDggPGSUZBAAAAAwKAg4AAwACBAUBAwALDQsLAgELFw0FBQQQDAgGCBAYHAoHBREPDgAIFhwMBgECAwMDAQ0LBhoOFBAFHysHAAYMAhgOJxslHx8NICoWEAQMBAUJCisbHwQBDQEAEwcwKRAbBRISNRhWTTEANBAqRxQoGwAEJkIRLgQHExEUFTkICDUuJggiCmkRESYVIVAEBQgBAAABAwwHCwAVCAIMFzILPDs+Hi9HByYEDQMxHQIcCQQ+BT0VOgMnCyIhCxASIlABHws5FQgFDzYCIR0TAyIgEhQkAwcVDiIQGhoLEQgIBAMFAQMBAgIBCQcPGRUbDwkABwsCBgEJAQIKGBQKFB4GAA4FAxklIQ0BEBwgGBQaEAwGBQUHAQIIGAgLDxMDAw0KFA4GCR0ZAxgYEyMXEwUnBRYgBxQkNT8mAB5uBQcPCYsBNxgwBBEDKUIfVj8OUhYcGAAPCAEHHQIWYQEFEAAMHhYWFw5fH3yRAXArAggEBwMPCQsFHggTHw4UBCsiFxAHIBsvDDQyLycVMDsNUElUJQcIOgE7GQtGcqcBKV4yVQkoCgIRHRgBBx8RHEQoCgETJzMJMDAQAhEEBgoUBwcLBxcXBBoQAhEhFwkHBQEBBAAKEhgQDhoYFAgHCwMBAgweHA4DCAQFAxUZFxMTEQIaGAYPIxkLAAIQFCAIAw8lBRQGDAwcEgcXHyUXHREMIBoTGRgQIhU3HgsNMhIECwoHRhsSHSBJNzUWBBhCchcOFicIGkcCGAoITREMDjUqJAscLktQUT1BFh4MFwYCAwcPHwIPAyoGCg0HERgKCAkBBxcEAiwjCSITEygIPQ5EVxFQNE8FCyYgPTwlDxNMMAZVDQgNBhIMHiICESM1JxkBHjQMCyMbDhwgFgsbDwQEBAoBCQEEBg4KAQMFBQQIEBweEA4IFw8JCQ0PCQUGFhIGBgAPDQAKGBQGBAcREQkFBQkLBxURBAUDCQAOCioWBgYBEx0AFAIXBBYKHwkWAwAGHBUPERINCygWEgEcKzIuLBIUBA8SKU0PNXALHxoBJB0ZFwoeEVUnLAEoESE8JD0UahkMMTFSGj8HERMFBgRAARUvERASAjMQPh8DChQbGSAcLx8bHi8LCkIPUlMTPmRxOxNiPl0ZED5ODhkLZykaAlhEFBEtJR0lHQoADhwUER0PBhowDhMpHwUICAwcEgwICAcHDQ8LCQIODAQEBQ0REREEAAEABAoKDAIHDQUIEh4iFAYDCw8nIQUIBgoGDQgAChQaFgwKDgIDCwcFAx0dFQIYGhsNHgwHERsMAgUQFBEKGwcZNBoHGxsQESQmBS0DGgAGHRKEAREBZgE5DgUHGSMnEQkDGiMDDioSBQILFFwlF0NWNQcQFRYaE1QbEU5PNycOJxwCGDEESBE7ChYVCR4jAwUbTBYPF018GHcJCBQSSQgMSDQZARIXBxUSah5ZLT8NDBwOJBgKDAQXBBABCg0zJR8EEjAmHBgIAw0dMR8RAwMKIiQkKCAWAg0JAwIAAAsLAQUJCwkDDAgCBxkdDwsJBwEWBBcPAwkLCggiLiAQCgYJAwgFBSMxKwMiBAYRJT4iCwcQBy8XIg4ZKDQzBw1EEBs7KBgKPUMRRiULGwYwjAFiTx0qLhcIeQUQBCsVKB4bAiQ3BEYIQwoAEggeJF83ECgyABsQAkVWJikWNQw9CAAWCS1EMQUVLAIeHmcmNTI1ZDMjFUgUZREPEIABFz0dTg4LJRMbBxNwOB1tDRhQOBAgOg4ZIRkAFgQVBQ8EFBAQBwMRDQsHAQ8NEQMDDQ8IJB4YBgcDCQcNDw8RBQMGCAQIDAwIAhUVGRcTCw8FAgYIABAkDAEEFCQkARslIxkNAQ4WKhYMARsbJRoeCjAWAA8BAgUCGyUWBQ87GT40Cxs7GBMePh4tTyEuClxOVB5JLSIgfVsIJAcbAyoNGSgJBBIoGzACFjEVEgAyFgc9SEMaHk8wJBkXAABMFUUUIQsbF1AnBh8YHiAecxUBLCU+Dx8OCApZBhpqQDMEOAgDETEVJzkHSAAXJxhaJhgOCiMTCQ4cBiMdCw05BxYaCSMXCxAMAgMFCggOBgIUEAgIBBUfHR0RCRAOAAUNBQgGAQAFBwACBAICEhYWHgwDChAYIh4MBw0FBgIIBgYIBg0LFwsJIT8BFAMWHAUBCQAGIAoGDhsJPgopKQ4wJzdNKQMVRgIvKhBWM0qAATQXFTkARARtNT8bMgcFBxMCFToJHTwVQBIGCRQZFB4ADBcbEQcWBj5xPCY9BAAERAMrKB1DGQEIEQ0+HBVnABQkJgUQTwRwAGssSEIfCgw7NT5GNAIdBgMLBys1CCQpJRMOFAwpNyMcPAMpGQMWIAQhGQAcJBEZDQcPEwEQFhIQGBQNHQsEAAgSHAgECg4MEgYBAQ0HCQsHCA4eHhQSAgEBCwsDAQMGDAAZHRELAAwECwEPAgIbGwgLCzQyEg4OCxMEBQ4EEhIMEyEFIBw1GQEGLR0HBRw0PlQcHAU1LTtBGwYRGQxgGEkTEB8bEgwHMyYQEA48DRQIAwUUH1AjGj8pBRYJHEsqFAEJDAsWDgEmCgJLASkVEgolKQ4eCBoDFwQwLks3dGgJLRwpHgwTQTUEOhADLhIJBhQvDiQRKSMhCyUbAAAfDBACABYHGQYYGgobAQ4EAAwSCgQOEgYDDQUKCgAGBgEFDhIQCAQFAAoKDAURDRENBQIABgMDAgAFBw0VGRMRFwsTDwEGBgwSAgcAEQMGEBo6HAIJCxMCGzkLBh4MMigOPhoZXxNqOiEIFyINBSIeFx0fGzMZFAoHFhIvXQNsBTEUDAshHRoPNiItNA0MMSYCIhQqA0NSZyANARACDW1AGhYDDgQOLhMWIRQGGUMQJQ0DBgQgDDcaQB9NHjw6WzEKKQoEUEYGJTVJAxgMDhokGkQlXRkqFg0jCQoNHREUNBoaFgEODh4iFgMFCQkNBQIGDgIRExEBDgUAAQEDBw0XExEAEBIKBgcLBQwYGgUHEx8fHR8TAQoKAwMFBA4SDAQHAQUHExUJDgcDAhY6PgglHQ0XBQ8aNigaEAQVBhUpBgEwUhsFIigDGwUKLWMLEzEVBjIZJkYJEigLgwETSgIbBDY7NCYSPhkVFj0rIBYHDQQPGG49KQcNFg8IXHNvDBYqCywKNg0AAQoOHAknDiUxCCQHNwBUUw+AAT4GTSEQJwgSDzUjABoEPjAcAxMLBBhBKzlECE8hASA+SBwMDgweEgUbGwcCCgwSAQcACgIFBQUKDAoIARUFAAgDAQUABQcHFQ8dJTEVDQcGAwYSERMLCQAQBgMECgwEAQUJCAgMEAwIAhAUDgoWDAwYFAIIBg4ACAEJIRsTEgsZAAkTNQFaLD09HQEHOgUeKTcJERQ6FQUTBBcWNiUeXCBTIxgBGxQuOg4UCwFOOUUhAgkwDkMYEyYKDicoBgAEKlBfOzsPJBksQAoIDhw1IhonDBQQSzUNJg43QD4nTSEFDxEsJAAaQEYKAgEtFR8AJAMjJR0DNkk1HjBKLhYGCBMFBwMHFCIKCxkbSzEXEQACAgQKEgAQDAABDBAJFx8TEAYAAxcXDQAGCgQKFgkLDQMQBAoSCgQMDAEACBAcCAUDFhwYEAoIBQcECA8ECAYBDwUIGx8NAhwWHTcnBRMGFhQHGzkLPk4IKysvAQ0kBAIBISIwACUcCh8HBwEFLEIkMScqI04NDgMFIDQASS8LGg4mAHciHgw8MwoADgoBHCYTC2kOACoXGw6AATYATRAVKzQNBB5BGRQTHw0TBwIJACIuFxgAGQUEGh8hFw0EDSAmNxcGMjpMAggLCg4EBAkpJRMGDwIMBA8hAwAVCAoWEggHJQkDFxMFAgkXDwwQDQEGAhAQAQgaJh4SCgABBwIOIBIIDAECAAUNAQgMGBIBGy8jBwgOEgwEDhIAAR0/HwcUFg03GwomEiMPFAgbBDxCACdVKxZWSBoUFUkxBgwLBRsYIBECAwoEFyUJESY4IA4nGA4MBQUHFggETDdlBgkdJTA8CiIsSQkSBQEOCVIaEzFbDQwJJCgNCFIHSUwbER4YLyEIEjQxXRgUHCo2BlELTzUjFSQdJDAaNBIPQVEHUlQuLAU0BC8xP0MrBgwgBA0CDhYOAxcLAwQBAgcLGRUNDxEWJgwLAxweFAIEBBAWHBoQBAsFAAoCGAIDAAQNCwIUIBQQCgEbJRMBCAMFCgIXFxcLAQILAAoNDx8TEAIEBgwXFwEkKik5DjIUDxQaAgUnMwMPFwMeRhwGDjRAD2k3AwMFNQ9CGBoJOQ0ONkAICRQVDQ4cJy8wCA1LAA0OHBc2HA4fIRAABAsMEw4qCQYlNxEyHx0oDkA0MxgjIAEFFCEdAjgTJR4HLgYIEggNNhM7PRlALgMnU1MPRHA4BwwbK0srHwkAMiYwJAALCQUVKSUKKggPCg0ZEwIYHiQgKCASDAIJDwIODg8nHQ0RAQgSHA4QDgYDAgMXBQgGESEZDQESEhISCRsNDA4OCAAHFRsdFw8DGREAKAINAggKBQUWDBIkECcjLyELBSZGIBo7WwceGggABRwHGQIWSgwCGwQFJzMUFBQIJVY6CRlFBjYQBRcIHBkNFxMZEg4ZKAsCAQUjAQULEgsXIAo6DA0AQ0MFTBUXMDwHGRQRKg4JJQoHGg8NJk8dIxBCOlwXCwgvH0kNLgQjHUZEAhU9RzcjIChIMiYGAx0JAg81Lx8MCiUXECJARDIaCAIJAQADBwQKBgwQBQ8JECAMAQYNJysfAAgBCQcCChAJAAQOAQ8ZHx0VAQwMBAUCDAEBCQsAAw8NAAgYBBULJiQECwYTEwkPAR5OGgMdWS8LBQ8eGDQfESASJAQREQgACwoRBhQKEQgiJFkrFjIkLB0kJCUQEAIHFkEnBBAFGkMMGgcKBA0fEk9pIAg7DRwBDBI8Tg4+SxtbBhQKAlogMwEJAAoWAAI1BAMKLFVAMBs1Oy8aKGgiBBEdRTEqJBI9VQtAQjYKCQMCAxtLIwsLCRIEDxUMPDAiJAIBBAoIBAgFFyspIxUBBAYOEhQMAQIEBQEQDgQVJRsPBQMGEhAEBw8HBw0GEBIMBAgSFAINCREPAwAECgoBLSMCIiYsCAsEAy4JUykEBisWMi48Ez8rAQ4MChoXBQ4VDBwFAAEDFAorCwYRCgoschs1LT4mFx4HGFEUci1dPwweEhRHYgc5TidVMBJxLDE5FRwIAgIVShQMEgxuPRktGSsMCiQyFgcVKh4LERkBFiU2AG8bDRkLHiwUEzwSWTkIGDAZWQ5MUgkIHBYIHTUPMwIAFSELBC5SPjQOBgoBGRsbKS8vKRcKGiYoJBoADxETHx0HEQ0BAAgKCAgODhIWGgwJISUTBQMHEhQIEA4EBAkTDQIMFBwUGAoGBxEHLRENAgMNBA0ACyoCFycjHi4MEBw2HAwTNykRGA4hCQEOEh4NGyUZFjg8HScXFQwNECJuDAg+VxsQAx4KGS0MGRQPMiErZARhBUAbDUoGkgECNwwuL3kjHiEDBR86YgUEEQYCFBgHDQIKDwABCB8oBwkBESVDAx4uFg4RBxUzA0MOiAFCEhoRCwQDQWEpEgsRCyokAhsLLEw0DgUpFyEzGQ0PBwgUODIoAgcdISEnEQEFAxYeFiYiIigKAQMNCwACDx0dIQMDGxEaODAQBRsvKyEJEhQIDRMPAhYkIAwXDRISHyUTCycRGBoEJgwACgMNEhAWKCYPACQMGAoKK001JQwMEBQJLFZQRS8FIBMZNwdwDyZBE0AJCwtHDw0MCw4DXgIvJggmYS4XAQoQaUoWFCozGREUV0sJFhY/LlAxBCUgLAUIABc4QiURGBQWAwsbExgNEQEWCT8vDQYUIy6OARoMEx0JCUlJKx4JMQkaGQQkMFIwA0VJLxsLBwgkMjgkEA4BHyMtFwQQBgwiDAoUEAgBCAIFDx8XCxcPAQECCgwFAgoACAgECRsNDw8UIBoWBg8LAA0JDxcPDhgeGAcRBwszD0I8CAYDCwUXGQsaFAgNES5CIw8GCyUJKhwSDAkPAQtIJCdNJyxIOgJZKRgABicRGjBaMQMNVwEXHi4oDC8SGRZmD6kBIAklBjQOCCwnJBgnBDIFkQElABglAiQNBSArAAYUDAsWUBklNkggE1cYEg0NET8tEDoUJ1VMgAEhACUnPQ8ACQwSIRgsPig2KhIMEQ4EAQkRERMAAhkvLxUBDwkKICgeBgQUCgAWCgsHEQkPGx0XExcXAhASFBoSChwEFQEKBSE/KwsYNi4aDg8pGREEHgspBQIZDxMHKAESKCoSLRsOGBYNDwcOFAMbBAgPFwhEGg4KKBARFRIyDSsfACQALQ0oMhZXHyohEAkQCiYjSwKkASArjQEMGhMYGiEEDRAYJBx5HlEfBpYBAgYGAQgWDCQYISY9UyceGQEAKAAjMQcUJBItEQgkFBMKIw4cAQUjAg0qHgYFQSh0CBdbVQwZAx0aQlxWVAUNDwwRFx0VDQQuLhYBCgAFCB8NBQMLARcfCQUACAEEAQUEDAcLBw0PDRUGBgYBCwkBCQAOGDIcDxEZAzIXDTERDREZDQYSFAALFiYfKwsDLCAHASYMBw8CDAABCA4BBgYPBBwEBwsVJwwGDhYUFBYgHjMRCQtGKScaEAkbJwQuEQoOAg8NHQAGAQRuOxEACBIcHScIFAQODyoNNyseKx8HDAQIAiosGi0MOk0SZSEFBxAOIwMCASkaERUUTggOLAkzDxEBGh0NLCIZTz+EAYYBFzVvDxsdbFpaNhUlBU0DBAYfJSsFCggIBBEHFgoEBBg2FAAVBAgYJBICCRcXDw0hKycXDwMSIhgaBwMBCw0PCwwEAgkbDQ4YJAMpEBsBISMHEBQSFA4UGAgXDRAEBBEJDiwUAAMFBQcRBhwiCykVBRAIFxMVCxQUFA4KCiYMDgQJDgceIxwRHR8ADRUJCjg0SxEOIAMLAAkMKCEKBygEEwkDDQUyEQkGSncOCAczAhELIgESbhkQDzsoBwBxDRwUBj0DBAEaMQxqFA8LExsYFQ8RDgsOCQ0nIFpWETtxNxwfhAFiHBknFwAXMR0pFxMAGBwcEAkNDQwUDhAUEAEBEB4eDgADFR0ZFQ8PFQkYGgQLERsZCxIeLi4AFQkNBxsbIyEDHBACDhQYFhYIBwkRFRECAgMEAggoMA8bEQQOAgICEBwUEgMIGx8JHBIhFQ8LCwULCCYDGCIBAy8DCgcwLjoCIj9JCwwbARoGCwgDChIFDwkBGjIFIxMIEgYIKw4CJY4BWzsfYhJNBwMQP2MVNhk0DCQiFlIhESoPFTcVHTUMCVgaDQAUHw0HAw4KJS4vIwUIJlgBF0FHHScdPkBKbg9FQy0bDQo2KCYeAwgLEwwBCQoWEAoBCRElIxcFBwkFCwUABAgODgMLEQ0HBig6FwIrHQUHFQMMDgIKCQsBEhwQBhYUCAQCAgYIAgcTDQsRDwYFAA4IARQRBhIUDgIKBgkHBQQLDQ0BDBwcEzcjCwEsGgkOAC8ZAxYUBgoNBxYcFQQYFwkgFAcCBRUMLDsNFQomDCQYMx8YHhMJCicENCAGIS43BxMeGxgwOQwFDicCACAsFmhCU0gQaw4pJR1GPQUQGAsDBAQCBUktDDgJKyhgBQcrIXwwFQ4pTzMLAiIiIhgIEhMIIhANDwAMAAMQBhUtRy0lEwUYJh4WAgYGDRcjLwMCEAoAAhAQCRE2AyAQJzsdIwImNBgIBggEBAQGAgAPCwMJDwMEBgwNDwAIAgMTDwMGEkQoDgkDAxMNBwsFCBAaBxMPAQMKCxkaIAMHAQkbBgsIBg8ADxQACA4LFQMcAQYQDAwIE0Q0NwEmOy0eGwoWZkVjIAEWGUAAFyo3WTBGDQkMDzY="),a=new Float32Array(n.length*t.length);for(let l=0,h=0;l<a.length;l++){let d=o.charCodeAt(h++);d&128&&(d=(d&127)+(o.charCodeAt(h++)<<7));let u=n.length;a[l]=(d>>1^-(d&1))+(l%u?a[l-1]:0)+(l>=u?a[l-u]:0)-(l>=u&&l%u?a[l-u-1]:0)}let c=[-52.50966,-51.88403,-51.8409,-52.35447,-52.82414,-53.02376,-53.04866,-52.98293,-52.25045,-52.24453,-52.92424,-53.2963,-53.12525,-52.38164,-51.84757,-51.4602,-50.51499,-49.64806,-49.86994,-50.78842,-51.41918,-51.40919,-50.2129,-48.80428,-48.07649,-47.54537,-47.47964,-47.41392,-46.93448,-46.12332,-46.58188,-47.15102,-46.70902,-45.60764,-44.79648,-44.37315,-44.93786,-45.33897,-45.67094,-45.99036,-45.92463,-45.85891,-45.77612,-45.53795,-45.38915,-44.82812,-44.01696,-43.38789,-42.86558,-42.72813,-44.06814,-45.29836,-45.57012,-44.24583,-44.09993,-43.82678,-44.28397,-44.42829,-44.52871,-44.45404,-43.50001,-51.54452,-41.63909,-49.88995,-39.97248,-48.32551,-38.46746,-46.9686,-36.74368,-45.83078,-35.49475,-45.40283,-34.81485,-44.97487,-34.06662,-44.54691,-33.28989,-44.11895,-32.89981,-43.68059,-33.07538,-42.94046,-32.64555,-42.20033,-31.90542,-41.46021,-30.92854,-40.72008,-29.87966,-40.2684,-29.11581,-39.84044,-28.09578,-39.41248,-27.25379,-38.45883,-26.29887,-37.15222,-25.31683,-36.33463,-24.58056,-35.84861,-23.8573,-35.64937,-23.34589,-35.3134,-22.86838,-34.88544,-22.15851,-34.41177,-21.23644,-33.95735,-20.3614,-33.30147,-19.92313,-32.49109,-19.59951,-31.62581,-19.00257,-30.96271,-18.26244,-30.53475,-17.40458,-29.9634,-16.53366,-29.22328,-15.79353,-28.48315,-15.08184,-27.74302,-14.38545,-27.08757,-13.62074,-26.45591,-12.83303,-25.68701,-12.16435,-25.34271,-11.6013,-25.21002,-10.86117,-24.90577,-10.13604,-24.15257,-9.45309,-23.26543,-8.75135,-21.99376,-8.19882,-20.94345,-7.36982,-20.51549,-7.20616,-20.0756,-6.43524,-19.40573,-5.07764,-18.73585,-4.02535,-17.9961,-3.59406,-17.02196,-3.09814,-16.26732,-2.37253,-15.74798,-1.6324,-15.24977,-.6159,-14.75156,.37611,-13.85145,1.67582,-13.31452,2.53873,-12.83204,2.9821,-12.25791,3.21129,-12.00729,3.97151,-11.45821,4.88318,-10.50997,5.99269,-9.45768,7.1069,-8.59643,8.05414,-7.67379,8.71118,-6.6215,9.34422,-5.69742,10.21256,-4.64383,11.10831,-3.49801,12.06708,-2.59287,13.12668,-1.81204,14.10872,-1.09955,15.09076,-.4925,15.98426,.00571,16.8539,.50392,17.95458,1.05088,18.89826,1.65867,19.66629,2.1421,20.79018,2.81198,22.0569,3.50639,22.92527,4.30642,23.71495,5.04655,24.40168,5.78668,25.2634,6.5472,26.62328,7.58111,27.90562,8.15065,28.88434,8.82053,29.55421,9.93553,30.12436,11.22219,31.15537,12.00184,32.14242,12.52392,33.46915,13.17216,34.56078,13.90152,35.87738,14.83985,37.04363,15.68594,37.61606,16.4426,37.85904,17.41289,38.86217,18.58438,41.58917,19.9626,44.62828,21.5229,47.78825,22.91506,51.74041,24.53688,55.55109,26.53696,59.23012,28.67481,62.80455,30.60496,30.1608,30.12219,30.03639,30.83817,31.3556,30.86438,30.75008,29.69172,30.97367,32.50906,33.78131,35.24921,36.7171,38.27472,40.39027,42.58618,43.3322,42.99676,43.47467,44.25618,44.28904,44.07637,44.27227,44.39558,44.8242,44.85013,45.47037,46.94761,49.0999,51.11629,52.92638,54.06003,55.74356,57.69602,59.29603,60.72851,61.42511,63.06155,65.47791,68.39018,68.67854,67.85925,67.78308,66.79912,66.16615,67.32357,69.19734,70.05621,69.6045,69.54406,69.78715,69.48611,69.85802,70.22829,69.63974,68.92665,67.61632,66.44623,65.98662,66.41118],A=0;for(let l=s;l<=r;l++)for(let h=e;h<=i;h++)(h===e||h===i||l===s||l===r)&&(a[l*n.length+h]=c[A++]);return{x:n,z:t,h:a,west:e,east:i,north:s,south:r}}function HE(){let n=13979103,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5,e=512,i=new Float32Array(e*e);for(let o=8,a=.65;o<=e;o*=2,a*=.586){let c=Float32Array.from({length:o*o},t),A=o-1;for(let l=0;l<e;l++){let h=l*o/e,d=h|0,u=h-d,m=u*u*(3-2*u),g=d*o,p=(d+1&A)*o;for(let f=0;f<e;f++){let C=f*o/e,B=C|0,E=B+1&A,S=C-B,I=S*S*(3-2*S),P=c[g+B]*(1-I)+c[g+E]*I,O=c[p+B]*(1-I)+c[p+E]*I;i[l*e+f]+=a*(P+m*(O-P))}}}let s=new Uint8Array(new Uint8ClampedArray(i.map(o=>127.5+255*o))),r=new jn(s,e,e,Cr);return r.wrapS=r.wrapT=cn,r.magFilter=Le,r.minFilter=_n,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Hf=`
uniform sampler2D pattern;
const vec3 lightDir=vec3(.72736,.34454,.59337);
float grain(vec2 q){return texture2D(pattern,q).r;}
float scatter(vec3 d){return clamp(dot(d,lightDir),0.,1.);}
vec3 air(vec3 d){
  float glow=pow(scatter(d),3.8);
  return mix(vec3(.820,.837,.826),vec3(1.,.829,.640),glow);
}
`,zf=`
  gl_FragColor=sRGBTransferEOTF(vec4(clamp(col,0.,1.),1.));
  #include <colorspace_fragment>
`;function zE(n){let t=new ve({uniforms:n,side:Xe,depthWrite:!1,depthFunc:Qi,toneMapped:!1,fog:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
    }`,fragmentShader:Hf+`
    varying vec3 ray;
    void main(){
      vec3 d=normalize(ray);
      float high=max(0.,d.y), sun=scatter(d);
      float haze=exp(-4.15*high);
      vec3 blue=mix(vec3(.474,.644,.751),vec3(.249,.467,.648),smoothstep(.25,1.,high));
      vec3 horizon=air(d)+vec3(.058,.033,.012);
      vec3 sky=mix(blue,horizon,haze);
      // A high veil crosses the lower, broken sheet. Project on a bowed vault
      // so that the strata compress towards the horizon and have no seams.
      vec2 uv=d.xz*(.305/sqrt(high+.118));
      float curl=grain(uv*1.8+vec2(.23,.41))-.5;
      uv+=curl*vec2(.023,-.035);
      float cloud=grain(uv+vec2(.33,.54))*.67+grain(uv*2.61)*.25+grain(uv*8.13)*.08;
      vec2 veil=uv*vec2(1.61,4.33)+vec2(.41,.35);
      float thin=smoothstep(.36,.88,grain(veil))*.29;
      float density=smoothstep(.347,.812,cloud);
      float edge=grain(uv+lightDir.xz*.013+vec2(.33,.54))-cloud;
      vec3 cloudCol=vec3(.938,.918,.885)+vec3(.19,.157,.115)*edge
                   -vec3(.085,.077,.063)*smoothstep(.57,.86,cloud);
      vec3 col=mix(sky,cloudCol,(density*.75+thin*(1.-density))*smoothstep(.003,.158,high));
      float beam=pow(sun,9.);
      col+=vec3(.245,.126,.035)*beam+vec3(.415,.315,.172)*pow(sun,108.);
      float r=length(d-lightDir);
      col=mix(col,vec3(1.,.993,.944),.80*exp(-22.*r));
      col=mix(col,vec3(1.,1.,.994),1.-smoothstep(.005,.008,r));
      col=mix(horizon,col,smoothstep(-.018,.074,d.y));
      `+zf+`
    }`}),e=new ee(new Qe(1,32,16),t);return e.name="\u671D\u971E \xB7 \u5929\u7A79",e.frustumCulled=!1,e.renderOrder=9e3,e}function VE(n){let{x:t,z:e,h:i,west:s,east:r,north:o,south:a}=kf(),c=t.length,A=e.length,l=new te,h=new Float32Array(3*i.length),d=new Float32Array(i.length),u=new Uint16Array(6*((c-1)*(A-1)-(r-s)*(a-o))),m=0;for(let f=0;f<A;f++)for(let C=0;C<c;C++){let B=f*c+C;h[3*B]=t[C],h[3*B+1]=i[B],h[3*B+2]=e[f],!(C+1>=c||f+1>=A)&&(C>=s&&C<r&&f>=o&&f<a||(u[m++]=B,u[m++]=B+c,u[m++]=B+c+1,u[m++]=B,u[m++]=B+c+1,u[m++]=B+1))}for(let f=0;f<A;f++)for(let C=0;C<c;C++){let B=f*c+C,E=C,S=f,I=0;if(e[f]>-1050)for(let P=62;P<2060;P=P*1.15+26){let O=t[C]+.775*P,w=e[f]+.632*P;for(;E<c-1&&t[E+1]<O;)E++;for(;S<A-1&&e[S+1]<w;)S++;if(E>=c-1||S>=A-1)break;let b=(O-t[E])/(t[E+1]-t[E]),F=(w-e[S])/(e[S+1]-e[S]),z=E+S*c,j=(i[z]*(1-b)+i[z+1]*b)*(1-F)+(i[z+c]*(1-b)+i[z+c+1]*b)*F;I=Math.max(I,(j-i[B]-1)/P)}d[B]=1-Math.min(1,Math.max(0,(I-.301)/.109))}l.setAttribute("position",new oe(h,3)),l.setAttribute("sunlit",new oe(d,1)),l.setIndex(new oe(u,1)),l.computeVertexNormals();let g=new ve({uniforms:n,toneMapped:!1,fog:!1,vertexShader:`
      attribute float sunlit;varying vec3 p,n;varying float lit;
      void main(){
        p=position;n=normal;lit=sunlit;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Hf+`
      varying vec3 p,n;varying float lit;
      void main(){
        vec3 d=p-cameraPosition;float range=length(d);d/=range;
        float altitude=max(0.,p.y);
        vec2 plane=p.xz+vec2(.27,-.73)*p.y;
        float broad=grain(plane*.00052);
        float wood=grain(plane*.00257+vec2(.19,.31));
        float leaves=grain(plane*.017);
        float fine=grain(plane*.071);
        float grass=.48*broad+.29*wood+.16*leaves+.07*fine;
        vec3 up=normalize(n);
        float slope=1.-up.y;
        float massif=smoothstep(58.,254.,altitude+310.*slope+78.*(broad-.5));
        vec3 valley=mix(vec3(.411,.416,.259),vec3(.739,.668,.422),smoothstep(.245,.744,grass));
        vec3 forest=mix(vec3(.178,.239,.201),vec3(.440,.412,.273),smoothstep(.2,.8,grass));
        vec3 cover=mix(valley,forest,massif);
        float direct=max(0.,dot(up,lightDir))*lit;
        float moss=(leaves-.5)*.105+(fine-.5)*.113;
        vec3 col=cover*(.63+1.08*direct)+vec3(.092,.067,.026)*direct+vec3(moss);
        col+=vec3(.008,.033,.069)*(1.-direct);
        // Low haze collects beneath the spurs, leaving the nearby crest dark.
        float density=.000171*mix(1.39,.86,smoothstep(30.,475.,altitude));
        float mist=1.-exp(-range*density);
        vec3 atmosphere=air(d)-vec3(.116,.113,.088);
        atmosphere+=vec3(.098,.062,.027)*pow(scatter(d),8.);
        col=mix(col,atmosphere,mist);
        col=mix(col,air(d)+vec3(.058,.033,.012),smoothstep(4950.,8640.,range)*.96);
        `+zf+`
      }`}),p=new ee(l,g);return p.name="\u9A8A\u5C71\u5317\u9E93\u4E0E\u6E2D\u6CB3\u5E73\u539F \xB7 \u5730\u5F62",p.renderOrder=8900,p}function Vf(n){let t={pattern:{value:HE()}},e=new An;return e.name="\u4E34\u6F7C \xB7 \u6653\u8272",e.add(VE(t),zE(t)),n.add(e),e}function YE(){let n=173,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,e=512,i=new Uint8ClampedArray(e*e*4),s=new Float32Array(e*e),r=a=>a*a*(3-2*a);for(let a=8;a<=256;a*=2){let c=Float32Array.from({length:a*a},()=>t()-.5),A=118*(a/8)**-.31;for(let l=0;l<e;l++){let h=l*a/e,d=Math.floor(h),u=r(h-d),m=d*a,g=(d+1)%a*a;for(let p=0;p<e;p++){let f=p*a/e,C=Math.floor(f),B=(C+1)%a,E=r(f-C);s[l*e+p]+=A*((c[m+C]*(1-E)+c[m+B]*E)*(1-u)+(c[g+C]*(1-E)+c[g+B]*E)*u)}}}for(let a=0;a<s.length;a++)i[a*4]=128+s[a],i[a*4+1]=t()*255,i[a*4+2]=t()>.972?255:0,i[a*4+3]=128;for(let a=0;a<1900;a++){let c=t()*e|0,A=t()*e|0,l=1.2+t()**4*5,h=l*(.52+.48*t()),d=t()-.5;for(let u=-Math.ceil(h);u<=h;u++)for(let m=-Math.ceil(l);m<=l;m++){let g=((m+u*d)/l)**2+(u/h)**2+t()*.17;g<1&&(i[4*((u+A+e)%e*e+(c+e+m)%e)+3]=g<.62?250-100*g:46)}}let o=new jn(new Uint8Array(i.buffer),e,e,hn);return o.wrapS=o.wrapT=cn,o.magFilter=Le,o.minFilter=_n,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var WE=`
  vec3 f=abs(vFace);
  bool ground=f.y>.84;
  vec2 p=ground?vPt.xz:vec2(f.x>f.z?vPt.z:vPt.x,vPt.y);
  float grade=vPt.y-dot(vPt.xz,vec2(.006,.021));
  vec3 base=diffuseColor.rgb;
  // The exporter keeps a constant sRGB swatch per triangle. These are its
  // linear 8-bit values, shared by the fine mesh and distant landmarks.
  ivec3 c=ivec3(floor(base*255.+.5));
  bool tile=c.r==22&&c.g==29||c.r==45&&c.g==58;
  bool stone=c.r==119&&c.g==103||c.r==128&&c.g==107||c.r==90&&c.g==72;
  bool wall=c.r==139&&c.g==79||c.r==159&&c.g==93;
  bool whitewash=c.r==218&&c.g==181;
  bool timber=c.r==109&&c.g==13||c.r==46&&c.g==16||c.r==17&&c.g==9||c.r==11&&c.g==43;
  bool track=c.r==90&&c.g==57;
  bool road=c.r==190&&c.g==144||track;
  bool grass=!road&&base.g>base.b*1.59&&base.r<base.g*1.36;

  vec4 grain=texture2D(stipple,p*.52)-.5;
  vec4 small=texture2D(stipple,p*.136+vec2(.28,.51))-.5;
  vec4 patches=texture2D(stipple,mat2(.027,.019,-.019,.027)*p)-.5;
  float pores=grain.b+.47;
  float m=1.+.59*small.r+.49*grain.r+.23*grain.g-.41*pores+.37*patches.r;
  float relief=.004*small.r+.0019*grain.r+.00078*grain.g-.001*pores;
  float gloss=0.;
  float wear=smoothstep(.08,.32,small.r+grain.r*.51+patches.r*.3);

  // Continue the dirt shader across the narrow track mesh. This avoids
  // hard edges while keeping both ruts on the exported cart path.
  if(track)base=vec3(190.,144.,79.)/255.;
  if(timber){
    // Long fibres, intermittent strips of dulled lacquer and exposed wood.
    vec2 uv=ground?p.yx:p;
    uv.x+=.021*small.r+.003*grain.r;
    vec4 fibres=texture2D(stipple,uv*vec2(1.53,.063))-.5;
    float cut=smoothstep(.30,.47,fibres.r+.56*small.r+grain.r*.43);
    base=mix(base*vec3(.70,.82,.85),vec3(.27,.109,.045),cut*.78);
    m=1.+.82*fibres.r+.18*fibres.g+.40*small.r+.29*patches.r+.12*grain.g;
    relief=.0011*fibres.r+.00019*fibres.g+.0004*small.r-.0006*cut;
    gloss=.058*(1.-cut)*(.9+fibres.r);
  }else if(tile){
    vec4 fired=texture2D(stipple,p*vec2(.98,.16))-.5;
    m+=.42*fired.r+.26*wear;
    base*=vec3(.71,.72,.77);
    relief*=.53;
    gloss=.036*(1.-wear);
    // The long gallery roofs outside the main courts are simplified planes.
    // Preserve their cover tile rhythm until the spacing is subpixel.
    if(f.y>.26&&f.y<.996&&vPt.x<260.&&abs(vPt.z+258.)>22.){
      vec2 roof=(f.x>f.z?vPt.zx:vPt.xz)/vec2(.254,.36);
      float visibility=1.-smoothstep(.19,.72,fwidth(roof.x));
      float rib=1.-smoothstep(.02,.28,abs(fract(roof.x)-.5));
      float joint=smoothstep(.90,1.,fract(roof.y));
      m+=((rib-.29)*.42-joint*.21)*visibility;
      relief+=(.025*rib-.008*joint)*visibility;
    }
  }else if(wall||whitewash){
    vec4 runoff=texture2D(stipple,p*vec2(.39,.043)+vec2(.66,.22))-.5;
    float stain=smoothstep(.05,.33,runoff.r+.26*grain.r+.57*patches.r);
    float rising=1.-smoothstep(.08,1.38,grade+.77*small.r+.3*grain.r);
    base*=mix(vec3(.88,.89,.96),vec3(.47,.42,.32),.37*stain+.54*rising);
    if(wall&&!ground){
      float y=p.y+.062*small.r+.015*grain.r+.13*patches.r;
      float seam=abs(fract(y*3.8)-.5)*.263;
      float joint=1.-smoothstep(.0,.012+fwidth(y),seam);
      float crust=texture2D(stipple,vec2(p.x*.072,y*.84)).r-.5;
      m+=.69*crust+.24*small.a-.22*joint-.22*pores;
      relief+=crust*.008-joint*.004+.003*small.a;
    }else{
      m=mix(1.,m,.63)-.063*wear;
      relief*=.72;
    }
  }else if(stone){
    base*=vec3(.79,.80,.86);
    m+=.42*small.a+.30*grain.a-.13*wear;
    relief+=.004*small.a+.002*grain.a;
    // Slightly chipped, dark joints aligned with the existing courtyard blocks.
    if(ground&&abs(vPt.x+128.)<14.92&&vPt.z< -217.7&&vPt.z> -243.73&&grade<.23){
      float row=(-vPt.z-218.)/.635;
      float offset=mod(floor(row+.5),2.)*.5;
      vec2 edge=abs(fract(vec2((vPt.x+128.)/.93-offset,row+.5))-.5);
      edge=(.5-edge)*vec2(.93,.635);
      float d=min(edge.x,edge.y)+grain.r*.012+grain.g*.006;
      float joint=1.-smoothstep(.003,.026,d);
      m-=.51*joint;
      relief-=.007*joint;
    }
  }else if(ground){
    float broad=texture2D(stipple,p*.0048).r-.5;
    m+=.09*patches.r+.38*broad;
    if(grass){
      base*=mix(vec3(.41,.53,.56),vec3(.89,.78,.72),smoothstep(-.28,.28,patches.r+broad));
      m+=.32*grain.r+.16*small.r+.22*small.g;
      relief*=.89;
    }else{
      base*=vec3(.79,.75,.76);
      m=mix(1.,m,.75)+.54*small.a+.43*grain.a+.28*small.g+.13*patches.g;
      relief=relief*.55+.004*small.a+.0016*grain.a+.0016*small.g;
      if(road&&vPt.x>215.&&vPt.x<588.&&abs(vPt.z)<3.){
        float x=vPt.x;
        float z=vPt.z+.13+.19*sin(x*.17)+.055*sin(x*.45);
        float d=abs(abs(z+.12*small.r+.05*grain.r)-.92);
        float rut=1.-smoothstep(.014,.157+.1*patches.r,d);
        float worn=1.-smoothstep(.02,.42,d);
        m-=(.23+.48*small.r)*rut+.093*worn;
        m+=.052*(1.-smoothstep(.0,.11,abs(d-.18)));
        relief-=.013*rut;
      }
      float gateway=min(abs(vPt.x-520.),abs(vPt.x-322.));
      m*=1.-.43*(1.-smoothstep(5.,13.,gateway))*(1.-smoothstep(16.,25.,abs(vPt.z)));
    }
  }else if(c.r==157||c.r==122){
    gloss=.31;
    base*=mix(vec3(.97,.89,.72),vec3(.33,.57,.58),wear);
  }
  // The same contact field extends from pavement up onto the foot of walls.
  if(grade<1.5){
    bool gate=vPt.x>100.;
    vec2 uv=(vPt.xz-(gate?vec2(280.,-80.):vec2(-288.,-365.)))/320.;
    float edge=min(min(uv.x,1.-uv.x),.25-abs(uv.y-.25));
    float contact=texture2D(occlusion,clamp(uv+vec2(0.,gate?0.:.5),0.,1.)).r;
    m*=1.-.67*contact*smoothstep(0.,.026,edge)*(1.-smoothstep(.10,1.5,grade));
  }
  if(!ground){
    m*=.57+.43*smoothstep(.0,.76,grade);
  }
  diffuseColor.rgb=max(vec3(.003),base*clamp(m,.21,1.68));
`;function XE(n){let i=document.createElement("canvas");i.width=i.height=1024;let s=i.getContext("2d"),r=n.attributes.position.array;s.fillStyle=s.strokeStyle="white",s.lineWidth=.84;for(let A=0;A<r.length;A+=9){let l=r[A]>100,h=l?280:-288,d=l?-80:-525;if(r[A]<h||r[A]>h+320||Math.abs(r[A+2]-(l?0:-285))>80)continue;let u=r[A+1]-.006*r[A]-.021*r[A+2],m=r[A+4]-.006*r[A+3]-.021*r[A+5],g=r[A+7]-.006*r[A+6]-.021*r[A+8];if(!(Math.max(u,m,g)<.33||Math.min(u,m,g)>1.35)){s.beginPath();for(let p=A;p<A+9;p+=3)s.lineTo((r[p]-h)*3.2,(r[p+2]-d)*3.2);s.closePath(),s.fill(),s.stroke()}}let o=document.createElement("canvas");o.width=o.height=1024;let a=o.getContext("2d");a.fillRect(0,0,1024,1024);for(let[A,l]of[[5.5,.7],[.85,.82]])a.filter="blur("+A+"px)",a.globalAlpha=l,a.drawImage(i,0,0);let c=new Ai(o);return c.flipY=!1,c}function Yf(n){let t=YE(),e=XE(n),i=new ci({vertexColors:!0,side:ge});return i.onBeforeCompile=s=>{s.uniforms.stipple={value:t},s.uniforms.occlusion={value:e};let r=`varying vec3 vPt; varying vec3 vFace;
`;s.vertexShader=r+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPt=position; vFace=normal;`),s.fragmentShader=r+`uniform sampler2D stipple,occlusion;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+WE).replace("#include <normal_fragment_maps>",`
        // Recover the surface gradient in view space, without stored tangents.
        vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
        vec3 r1=cross(sy,normal),r2=cross(normal,sx);
        float det=dot(sx,r1);
        vec3 grad=dFdx(relief)*r1+dFdy(relief)*r2;
        normal=normalize(normal-sign(det)*grad/max(abs(det),1e-9));
      `).replace("#include <aomap_fragment>",`
        #if NUM_DIR_LIGHTS > 0
          vec3 halfway=normalize(directionalLights[0].direction+normalize(vViewPosition));
          float sheen=pow(max(0.,dot(halfway,normal)),32.);
          reflectedLight.directDiffuse+=gloss*sheen*reflectedLight.directDiffuse/max(.014,diffuseColor.r);
        #endif
      `)},i}function Wf(n,t,e,i){let s=new Mn;s.background=new Gt(15062972),s.fog=new Ti(14207926,46e-5),Vf(s);let r=new Gn(14608895,12164484,1.44),o=new mn(16769982,3.3);s.add(o,r,o.target),o.castShadow=!0;let a=o.shadow;a.mapSize.set(2048,2048),a.bias=-172e-6,a.normalBias=.063,Object.assign(a.camera,{left:-64,right:64,bottom:-64,top:64,near:1,far:310}),a.camera.updateProjectionMatrix();let c=Yf(n),A=[],l=new Map,h=[],[d,u]=e,m=Array.from({length:256},(mt,Mt)=>Math.round(Ae.colorSpaceToWorking(new Gt(Mt/255,0,0),ye).r*255)),g=Gf(s,i,n,m),p=n.attributes.position.array,f=u.filter(mt=>mt[6]);function C(mt){let Mt=new ee(mt,c);return Mt.receiveShadow=!0,Mt.castShadow=!0,s.add(Mt),Mt}function B(mt){let Mt=new te;for(let ot of["position","normal","color"])Mt.setAttribute(ot,n.getAttribute(ot));Mt.setIndex(new oe(new Uint32Array(mt),1));let Z=new qn,K=new X;for(let ot=0;ot<mt.length;ot++)Z.expandByPoint(K.fromArray(p,mt[ot]*3));return Mt.boundingSphere=Z.getBoundingSphere(new Un),Mt.boundingBox=Z,C(Mt)}let E=0;for(let[mt,Mt]of d){let Z=E+Mt*3;if(mt==="\u6811\u6728"){g.add(E,Z),E=Z;continue}if(mt==="\u5E95\u5EA7"){E=Z;continue}let K=f.findIndex(([ot,vt,Bt,k,U,[Y,at]])=>mt===ot&&Math.hypot(p[E*3]-Y,p[E*3+2]+at)<40);if(K>=0){h[K]=B(Array.from({length:Mt*3},(ot,vt)=>E+vt)),E=Z;continue}for(let ot=E;ot<Z;ot+=3){let vt=ot*3,Bt=Math.floor(p[vt]/130)*100+Math.floor(p[vt+2]/130);(mt==="DEM"||mt.startsWith("\u95E8\u9053")||mt==="\u9675\u56ED\u5730\u576A")&&(Bt=1e4);let k=l.get(Bt);k||(k=[],l.set(Bt,k)),k.push(ot,ot+1,ot+2)}E=Z}let S=[...l.values()].map(B);l.clear();let I=u.reduce((mt,Mt)=>mt+Mt[2],0),P=u.reduce((mt,Mt)=>mt+Mt[1],0),O=new Uint32Array(t,0,I*3),w=new Uint16Array(t,I*12,P*3),b=new Uint8Array(t,I*12+P*6),F=0,z=0;for(let[mt,Mt,Z,K,ot,[vt,Bt],k]of u){let U=new Float32Array(Z*9),Y=new Uint8Array(Z*9);for(let ft=0;ft<Z*3;ft++){let $=(O[z*3+ft]+F)*3,T=ft*3,_t=(z+Math.floor(ft/3))*3;U[T]=K[0]+ot[0]*w[$],U[T+1]=K[2]+ot[2]*w[$+2],U[T+2]=-K[1]-ot[1]*w[$+1],Y[T]=m[b[_t]],Y[T+1]=m[b[_t+1]],Y[T+2]=m[b[_t+2]]}let at=new te;at.setAttribute("position",new oe(U,3)),at.setAttribute("color",new oe(Y,3,!0)),at.computeVertexNormals(),at.computeBoundingSphere();let At=C(at);F+=Mt,z+=Z,k&&A.push({ob:At,x:vt,y:Bt,lo:h[A.length]})}let j=document.createElement("canvas");j.width=j.height=96;let G=j.getContext("2d"),N=G.createRadialGradient(48,48,0,48,48,48);N.addColorStop(0,"rgba(19,12,8,.8)"),N.addColorStop(.5,"rgba(19,12,8,.38)"),N.addColorStop(1,"rgba(19,12,8,0)"),G.fillStyle=N,G.fillRect(0,0,96,96);let it=new ee(new Ne(1.14,.86),new nn({map:new Ai(j),depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1}));it.rotation.x=-Math.PI/2,s.add(it);let rt=new X(114,54,93);function q(mt,Mt,Z,K){g.refresh(mt,Mt);for(let{ob:ot,x:vt,y:Bt,lo:k}of A)ot.visible=(mt-vt)**2+(Mt-Bt)**2<82**2,k&&(k.visible=!ot.visible);o.target.position.set(Math.round(mt*8)/8,Z,Math.round(-Mt*8)/8),o.position.copy(o.target.position).add(rt);for(let ot of S){let vt=ot.geometry.boundingSphere.distanceToPoint(o.target.position);ot.castShadow=vt<150,ot.visible=vt<1210}it.position.set(mt,Z+.034,-Mt)}return{scene:s,center:q}}var he=n=>document.getElementById(n),{sin:ko,cos:jl,min:Ho,max:Dr,PI:Kf,hypot:Zl}=Math,tc=(n,t,e)=>Ho(Dr(n,t),e),ec=(n,t,e)=>n+(t-n)*e,Go=(n,t,e)=>n+Math.atan2(ko(t-n),jl(t-n))*e,Xf=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),Jf=n=>String(n).padStart(2,"0");function JE(n){let t=document.createElement("canvas");t.width=2161,t.height=4501;let e=t.getContext("2d"),i=e.createImageData(t.width,t.height),s=new Uint32Array(i.data.buffer);for(let a=0;a<s.length;a++){let c=n.grid[a];s[a]=c===255?3298606276:c>0?1430882464:0}e.putImageData(i,0,0);let r=he("walkRadar").getContext("2d");function o(a,c,A){r.beginPath();for(let[l,h]of a)r.lineTo(l,h);r.lineWidth=A,r.strokeStyle=c,r.lineJoin="round",r.lineCap="round",r.stroke()}return(a,c,A)=>{let[l,h]=a;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,340,340),r.save(),r.translate(170,170),r.scale(1.53,-1.53),r.translate(-l,-h),r.drawImage(t,-500,-830,1080.5,2250.5),r.setLineDash([3,5]),o(n.path,"#ffefbf9c",1.65),r.setLineDash([]),A.length&&o([a,...A],"#f5b964",3);for(let u of Ge)r.fillStyle="#ffdf9e",r.beginPath(),r.arc(...u.at,5,0,2*Kf),r.fill();r.restore(),r.save(),r.translate(170,170),r.rotate(c);let d=r.createRadialGradient(0,0,5,0,0,126);d.addColorStop(0,"#fff6c890"),d.addColorStop(1,"#f8eebe00"),r.fillStyle=d,r.beginPath(),r.moveTo(0,0),r.arc(0,0,126,-2.25,-.89),r.fill(),r.fillStyle="#bd4523",r.strokeStyle="#fff7d8",r.lineWidth=3,r.beginPath(),r.moveTo(0,-23),r.lineTo(-14,15),r.lineTo(0,10),r.lineTo(14,15),r.closePath(),r.fill(),r.stroke(),r.restore(),r.fillStyle="#fff2d6",r.textAlign="center",r.font="bold 25px Georgia",r.fillText("N",170,35)}}function qf({geometry:n,detail:t,parts:e,wood:i,grid:s,renderer:r,host:o,panorama:a,active:c}){let A=Of(s),{scene:l,center:h}=Wf(n,t,e,i),d=Nf();l.add(d.root);let u=new _e(55,1,.08,16e3),m=JE(A),g=new Set,p=[0,0],f=[...Ge[0].at],C=-Kf/2,B=C,E=.028,S=5.3,I=S,P=A.height(...f),O=0,w=0,b=!1,F=!1,z=[],j=-1,G=null,N=0,it,rt="",q=1,mt=-1,Mt=0,Z=null,K=null,ot=()=>c()&&!he("sources").open;function vt(R){clearTimeout(it),he("walkNotice").hidden=!1,he("walkNotice").textContent=R,it=setTimeout(()=>he("walkNotice").hidden=!0,2100)}function Bt(){z=[],j=-1,w=0,Z=null}function k(){g.clear(),p[0]=p[1]=0,K=null,G=null,O=0,he("joystick").firstElementChild.style.transform=""}function U(R){k(),Bt(),f=R===6?[-195,966]:[...Ge[R].at],C=B=R===6?0:Ge[R].angle,E=.028,P=A.height(...f),I=S,rt="",Mt=-1e4,N=-1e4,Qt()}function Y(R){if(ot()){if(Bt(),k(),z=A.plan(f,R),j=R,N=-1e4,!z.length){Bt(),vt("\u524D\u65B9\u6CA1\u6709\u901A\u8DEF\uFF0C\u8BF7\u56DE\u5230\u5F00\u9614\u5904\u518D\u8BD5\u3002");return}Z=null,E=.026,rt="",Qt()}}function at(){z.length?(Bt(),Qt()):Y(q)}function At(){b=!b,he("first").classList.toggle("on",b),he("first").querySelector("span").textContent=b?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0",E=.025}function ft(){F=!F,he("fast").classList.toggle("on",F),he("fast").setAttribute("aria-pressed",F)}function $(){mt<0||(Bt(),k(),a(mt))}he("first").onclick=At,he("fast").onclick=ft,he("stopAction").onclick=at,he("ringPano").onclick=$,he("goStart").onclick=()=>U(0);for(let[R,W]of Ge.entries()){let ht=document.createElement("button");ht.innerHTML="<small>"+Jf(R+1)+"</small>"+W.name,ht.title="\u6B65\u884C\u524D\u5F80"+W.name,ht.onclick=()=>Y(R),he("itinerary").appendChild(ht)}addEventListener("blur",k),document.addEventListener("visibilitychange",k),he("sources").addEventListener("close",k),he("info").addEventListener("click",k);let T=["KeyW","KeyA","KeyS","KeyD","ArrowDown","ArrowUp"];addEventListener("keydown",R=>{if(!ot()||R.metaKey||R.ctrlKey||R.altKey)return;let W=R.code;if([...T,"ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space","KeyV","KeyE"].includes(W)&&(R.preventDefault(),!R.repeat)){if(W==="Space"){at();return}if(W==="KeyV"){At();return}if(W==="KeyE"){he("bNear").hidden?$():he("bNear").click();return}T.includes(W)&&z.length&&Bt(),T.includes(W)&&(Z=null),g.add(W)}}),addEventListener("keyup",R=>g.delete(R.code));let _t=he("joystick");function wt(R){let W=_t.getBoundingClientRect(),ht=R.clientX-W.x-W.width*.5,_=R.clientY-W.y-W.height*.5,st=Dr(W.width*.35,Zl(ht,_));p[0]=ht/st,p[1]=-_/st,_t.firstElementChild.style.transform="translate("+p[0]*W.width*.29+"px,"+-p[1]*W.height*.29+"px)"}_t.onpointerdown=R=>{K===null&&(Bt(),K=R.pointerId,_t.setPointerCapture(R.pointerId),wt(R))},_t.onpointermove=R=>{R.pointerId===K&&wt(R)},_t.onpointerup=_t.onpointercancel=_t.onlostpointercapture=R=>{R.pointerId===K&&(p[0]=p[1]=0,K=null,_t.firstElementChild.style.transform="")},o.addEventListener("pointerdown",R=>{!ot()||G||(G={id:R.pointerId,x:R.clientX,y:R.clientY},o.setPointerCapture(R.pointerId),Z=null,N=performance.now())}),o.addEventListener("pointermove",R=>{if(!ot()||G?.id!==R.pointerId)return;let W=2.9/Dr(440,Ho(innerWidth,innerHeight));C-=(R.clientX-G.x)*W,E=tc(E+(R.clientY-G.y)*W,-.65,.96),G.x=R.clientX,G.y=R.clientY,N=performance.now()});let tt=R=>{R.pointerId===G?.id&&(G=null,N=performance.now())};for(let R of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(R,tt);o.addEventListener("wheel",R=>{ot()&&(R.preventDefault(),S=tc(S+R.deltaY*.004,2.6,7.8))},{passive:!1}),o.addEventListener("dblclick",()=>{ot()&&(E=.028,Z=B)});function lt(){let[R,W]=f;return rn(f,Ge[4].at)<32||R>-159&&R<-97&&W>=218&&W<285?[4,"\u5BDD\u6BBF"]:W>937&&W<1018&&R>-255&&R<-119?[5,"\u5185\u57CE\u5317\u5899\u897F\u95E8"]:W>937&&W<1018&&R>=-49&&R<89?[5,"\u5185\u57CE\u5317\u5899\u4E1C\u95E8"]:W>284&&W<=985&&R>-257&&R<323?[5,"\u5185\u57CE\u5317\u533A"]:W>176&&W<=284&&R<186&&R>-225?[3,"\u5C01\u571F\u5317\u4FA7"]:Math.abs(W)<191&&Math.abs(R)<212?[3,"\u5C01\u571F"]:R>=512&&Math.abs(W)<75?[0,"\u5916\u4E1C\u95E8"]:R>=360&&R<512&&Math.abs(W)<74?[1,"\u4E1C\u95E8\u4E09\u51FA\u9619"]:R>292&&R<360&&Math.abs(W)<55?[2,"\u5185\u4E1C\u95E8"]:R>=210&&R<=292&&Math.abs(W)<24?[2,"\u5185\u57CE\u4E1C\u9053"]:R<-258&&Math.abs(W)<72?[-1,"\u897F\u95E8\u9053"]:R>-258&&R<322&&W>-370&&W<985?[-1,"\u5185\u57CE"]:R<-454||R>520||W<-803||W>1384?[-1,"\u9675\u56ED\u5916"]:[-1,"\u5185\u5916\u57CE\u95F4"]}let Tt=["\u4E00\u95E8\u4E00\u9053","\u4E24\u4FA7\u9619\u53F0\u7531\u9AD8\u5230\u4F4E","\u7A7F\u8FC7\u95E8\u9053\u4FBF\u80FD\u770B\u89C1\u5C01\u571F","\u7ED5\u5C01\u571F\u5317\u884C\u53EF\u8FBE\u5BDD\u6BBF","\u6CBF\u897F\u5899\u7ED5\u884C\u53EF\u8FBE\u5317\u533A","\u5BDD\u6BBF\u4EE5\u5317\u7684\u9662\u843D\u7FA4"];function Qt(){let[R,W]=lt(),ht=0;for(let et=1;et<6;et++)rn(f,Ge[et].at)<rn(f,Ge[ht].at)&&(ht=et);q=R<0?ht:R===5?0:R+1;let _=z.length?"\u524D\u5F80"+Ge[j].name+"\u3000\xB7\u3000\u4F59 "+Math.ceil(Dt())+" \u7C73":R===0?"\u70B9\u5730\u540D\u81EA\u52A8\u524D\u5F80\uFF0C\u6216\u81EA\u7531\u884C\u8D70":W.includes("\u5317\u5899")?W.includes("\u897F\u95E8")?"\u592F\u53F0\u4E24\u4FA7\u5404\u4E00\u9053\uFF0C\u5BBD\u7EA6 4 \u7C73":"\u5355\u4E00\u901A\u9053\u7531\u5357\u5411\u5317\u9010\u6E10\u653E\u5BBD":Tt[R]||"\u53EF\u9009\u62E9\u4E0B\u65B9\u5730\u70B9\u8FD4\u56DE\u6E38\u7EBF";mt=rn(f,Ge[1].at)<46?0:rn(f,Ge[4].at)<14&&f[1]>219&&Math.abs(f[0]+128)<23?1:-1;let st=mt!==-1?"":R===0?"pit":x<-172&&x>-255&&Math.abs(y)<150?"bronze":R===3?"tomb":"",ut=W+mt+_+q+j+st;if(ut===rt)return;rt=ut,he("bNear").hidden=!st,st&&(he("bNear").dataset.room=st,he("bNear").textContent={pit:"\u4E1C\u4FA7 \xB7 \u4E00\u53F7\u4FD1\u5751",bronze:"\u5C01\u571F\u897F\u4FA7 \xB7 \u94DC\u8F66\u9A6C",tomb:"\u5C01\u571F\u4E4B\u4E0B \xB7 \u5730\u5BAB\u63A8\u60F3"}[st]+"\u3000\u2197"),he("walkNumber").textContent=R>=0?Jf(R+1)+"\u3000/\u300006":"LI  SHAN",he("landmark").textContent=W,he("travelStatus").textContent=_,he("ringPano").hidden=mt===-1,mt!==-1&&(he("ringPano").textContent="360\xB0\u3000"+(mt===0?"\u4E1C\u9619\u4E4B\u95F4":"\u5BDD\u6BBF\u524D\u5EAD")+"\u3000\u2197");for(let et=0;et<6;et++){let gt=he("itinerary").children[et];gt.classList.toggle("active",et===R),gt.classList.toggle("goal",et===j)}let ct=z.length?"\u505C\u6B62\u884C\u8D70":"\u8D70\u5230"+Ge[q].name;he("stopAction").dataset.text!==ct&&(he("stopAction").dataset.text=ct,he("stopAction").innerHTML=z.length?"\u2161\u3000\u505C\u6B62\u884C\u8D70":ct+'<svg><use href="#arr"/></svg>')}function Dt(){let R=0,W=f;for(let ht of z)R+=rn(W,ht),W=ht;return R}function Lt(R){let W=f;for(let ht of z){let _=rn(W,ht);if(_>=R)return[W[0]+(ht[0]-W[0])*R/_,W[1]+(ht[1]-W[1])*R/_];W=ht,R-=_}return W}function Pt(R,W,ht){let _=Dt(),st=_<4?Dr(1.1,_*2.15):ht?11:6.55,ut=Lt(4),ct=Xf(f,ut);B=Go(B,ct,1-Math.exp(-R*13)),!G&&W-N>1700&&(C=Go(C,Xf(f,Lt(7)),1-Math.exp(-R*5.8))),w=ec(w,st,1-Math.exp(-R*6));let et=w*R;for(;z.length;){let gt=z[0],yt=rn(f,gt);if(et>=yt)f=gt.slice(),z.shift(),et-=yt;else{f=[f[0]+(gt[0]-f[0])*et/yt,f[1]+(gt[1]-f[1])*et/yt];break}}if(!z.length){let gt=Ge[j];Bt(),Z=gt.angle,E=.028,vt("\u5DF2\u62B5\u8FBE \xB7 "+gt.name)}}function H(R,W){let ht=V=>Number(g.has(V)),_=F||g.has("ShiftLeft")||g.has("ShiftRight"),st=ht("ArrowRight")-ht("ArrowLeft");if(st&&(C+=st*R*1.91,Z=null,N=W),z.length){Pt(R,W,_);return}Z!==null&&(C=Go(C,Z,1-Math.exp(-R*4.2)),B=Go(B,Z,1-Math.exp(-R*8)));let ut=ht("KeyD")-ht("KeyA")+p[0],ct=ht("KeyW")+ht("ArrowUp")-ht("KeyS")-ht("ArrowDown")+p[1],et=Zl(ct,ut),gt=et>.08?Ho(1,et)*(_?10.3:2.85):0;if(!gt){w=0;return}w=ec(w,gt,1-Math.exp(-R*10));let yt=C+Math.atan2(ut,ct);B=Go(B,yt,1-Math.exp(-R*15));let dt=Math.ceil(w*R/.14),v=ko(yt)*w*R/dt,D=jl(yt)*w*R/dt,J=f[0],Q=f[1];for(let V=0;V<dt;V++)A.clear(f[0]+v,f[1])&&(f[0]+=v),A.clear(f[0],f[1]+D)&&(f[1]+=D);Zl(f[0]-J,f[1]-Q)<1e-4&&(w=0)}function M(R){if(!ot()||document.hidden){O=0;return}let ht=O?tc((R-O)*.001,.001,.1):1/60;O=R,H(ht,R);let[_,st]=f,ut=A.height(_,st);P=ec(P,ut,1-Math.exp(-ht*25));let ct=Dr(P,ut-.022);d.animate(ht,w),d.root.position.set(_,ct+.003,-st),d.root.rotation.y=-B,h(_,st,ct,C);let et=ko(C),gt=jl(C),yt=b?0:S;for(let D=.08;D<yt;D+=.085)if(!A.clear(_-et*D,st-gt*D)){yt=Dr(0,D-.12);break}I=Ho(yt,ec(I,yt,1-Math.exp(-ht*9)));let dt=b?1.59:1.47+I*.122,v=tc(-ko(E)*I,-1.3,4.3);u.position.set(_-et*I,ct+dt+v,-st+gt*I),u.rotation.order="YXZ",u.rotation.y=-C,u.rotation.x=b?E:Math.atan2(ko(E)*I+Math.tan(E)*2.7-1.28,I+5.8),u.fov=b?72:innerWidth<700?70:58,u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix(),d.root.visible=!b&&I>.71,b&&(u.position.y+=Math.sin(R*.014)*.016*Ho(1,w)),Qt(),R-Mt>70&&(m(f,C,z),Mt=R),r.shadowMap.needsUpdate=!0,r.render(l,u)}return{draw:M,setStart:U,clearInputs:k,leave(){k(),Bt()},go:Y}}var Zf={type:"change"},th={type:"start"},$f={type:"end"},nc=new ms,jf=new Cn,KE=Math.cos(70*Ro.DEG2RAD),qe=new X,bn=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$l=1e-6,ic=class extends vo{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new ln,this._lastTargetPosition=new X,this._quat=new ln().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mr,this._sphericalDelta=new mr,this._scale=1,this._panOffset=new X,this._rotateStart=new Rt,this._rotateEnd=new Rt,this._rotateDelta=new Rt,this._panStart=new Rt,this._panEnd=new Rt,this._panDelta=new Rt,this._dollyStart=new Rt,this._dollyEnd=new Rt,this._dollyDelta=new Rt,this._dollyDirection=new X,this._mouse=new Rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ZE.bind(this),this._onPointerDown=qE.bind(this),this._onPointerUp=jE.bind(this),this._onContextMenu=rB.bind(this),this._onMouseWheel=eB.bind(this),this._onKeyDown=nB.bind(this),this._onTouchStart=iB.bind(this),this._onTouchMove=sB.bind(this),this._onMouseDown=$E.bind(this),this._onMouseMove=tB.bind(this),this._interceptControlDown=oB.bind(this),this._interceptControlUp=aB.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zf),this.update(),this.state=Ee.NONE}update(t=null){let e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=bn:i>Math.PI&&(i-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=qe.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let A=new X(this._mouse.x,this._mouse.y,0);A.unproject(this.object),this.object.position.sub(A).add(a),this.object.updateMatrixWorld(),o=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<KE?this.object.lookAt(this.target):(jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(jf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$l||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$l||this._lastTargetPosition.distanceToSquared(this.target)>$l?(this.dispatchEvent(Zf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;qe.copy(s).sub(this.target);let r=qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function qE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function ZE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function jE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($f),this.state=Ee.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $E(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ee.DOLLY;break;case qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ee.ROTATE}break;case qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(th)}function tB(n){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function eB(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(n.preventDefault(),this.dispatchEvent(th),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent($f))}function nB(n){this.enabled!==!1&&this._handleKeyDown(n)}function iB(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ee.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ee.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(th)}function sB(n){switch(this._trackPointer(n),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ee.NONE}}function rB(n){this.enabled!==!1&&n.preventDefault()}function oB(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aB(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var td=[["\u300A\u53F2\u8BB0\u300B\u5377\u516D \xB7 \u79E6\u59CB\u7687\u672C\u7EAA\uFF0C\u4E09\u5341\u4E03\u5E74\u4E5D\u6708","https://ancient-china-books.github.io/shiji/OEBPS/Text/006.htm"],["\u9655\u897F\u5E1D\u738B\u9675\u5893\u5FD7 \xB7 \u5893\u5BA4\u5C3A\u5EA6\u7684\u4E24\u79CD\u7269\u63A2\u89E3\u91CA\uFF0C\u7B2C94\u9875","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=106"],["Scientific Reports \xB7 \u79E6\u9675\u5C01\u571F\u4E0A\u65B9\u6C5E\u7684\u6FC0\u5149\u96F7\u8FBE\u6D4B\u91CF","https://www.nature.com/articles/s41598-020-67305-x"],["\u897F\u5317\u5927\u5B66\u5B66\u62A5 \xB7 \u79E6\u59CB\u7687\u9675\u6240\u89C1\u5E1D\u56FD\u6587\u660E\u5B87\u5B99\u89C2","https://html.rhhz.net/XBDXXBZSKXB/file-2018-3-24-2.html"],["\u65B0\u6D6A\u56FE\u96C6 \xB7 \u5730\u5BAB\u60F3\u8C61\u753B\u548C\u6A21\u62DF\u5C55\u9648\uFF0C\u4EC5\u4F5C\u6784\u56FE\u53C2\u8003","https://k.sina.cn/article_7018530786_p1a25647e200100rnnj.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u8896\u624B\u4FD1 K0006","https://bmy.com.cn/impor_collections/426.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u94DC\u9E64 K0007","https://bmy.com.cn/impor_collections/421.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u9752\u94DC\u5929\u9E45 K0007","https://www.bmy.com.cn/impor_collections/422.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u4E00\u53F7\u5751","https://www.bmy.com.cn/pitone.html"],["\u4E2D\u5FB7\u5408\u4F5C\u7814\u7A76 \xB7 \u5175\u9A6C\u4FD1\u5751\u6728\u6784\u548C\u8FC7\u6D1E","https://www.arc.ed.tum.de/fileadmin/w00cgv/rkk/media_rkk/downloads/BLD_AH_83_Teil1.pdf#page=46"],["\u6545\u5BAB\u535A\u7269\u9662 \xB7 \u79E6\u9676\u9A6C","https://www.dpm.org.cn/collection/sculpture/234238.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u771F\u5F69\u79E6\u4FD1","https://bmy.com.cn/news/news/993.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u94DC\u8F66\u9A6C\u53CA\u966A\u846C\u5751","https://www.bmy.com.cn/guide/scenic.html?tid=2"],["\u4E2D\u56FD\u673A\u68B0\u5DE5\u7A0B\u6570\u5B57\u535A\u7269\u9986 \xB7 \u4E8C\u53F7\u94DC\u8F66\u9A6C","https://museum.cmes.org/machinery/mechanism/detail/09a26db461f64e90b45492091e7f32de"],["\u592E\u89C6\u65B0\u95FB \xB7 \u94DC\u8F66\u9A6C\u539F\u5F69\u7814\u7A76","https://www.yangtse.com/news/yw/202508/t20250824_254304.html"],["\u4E2D\u65B0\u793E \xB7 2025 \u5E74\u79E6\u9675\u4E1C\u95E8\u65B0\u53D1\u73B0","https://www.chinanews.com.cn/cul/2026/01-19/10554869.shtml"],["\u300A\u6587\u7269\u300B\u7B80\u62A5 \xB7 \u4E1C\u95E8\u5357\u4FA7\u9644\u5C5E\u5EFA\u7B51","https://www.zgwwcbcm.com/newsinfo/7316015.html"],["\u79E6\u59CB\u7687\u5E1D\u9675\u535A\u7269\u9662 \xB7 \u56DB\u5341\u5E74\u8003\u53E4\u4E0E\u4FDD\u62A4","https://www.bmy.com.cn/news/news/1618.html"],["\u6BB5\u6E05\u6CE2\u3001\u5B59\u4F1F\u521A \xB7 \u79E6\u59CB\u7687\u5E1D\u9675\u8003\u53E4\u4E94\u5E74\u8BB0","https://www.shanghaimuseum.net/resource/museum_files/resource_files/20150521/babd7d63-5244-43c8-9dd2-abba0715256f.pdf#page=47"],["\u9655\u897F\u5730\u65B9\u5FD7 \xB7 \u9675\u56ED\u5E03\u5C40\u53CA\u9057\u5740\u56FE","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=107"],["Antiquity \xB7 2025 \u5E74\u8BBA\u6587\u56FE 2B","https://doi.org/10.15184/aqy.2025.10172"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u5C01\u571F\u5C3A\u5BF8\u4E0E\u9675\u5BDD\u5236\u5EA6","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552689.shtml"],["\u9655\u897F\u5386\u53F2\u535A\u7269\u9986 \xB7 \u9675\u56ED\u8003\u53E4\u52D8\u63A2","https://www.sxhm.com/info/news/detail/12057.html"],["\u5916\u57CE\u4E1C\u95E8\u53D1\u6398 \xB7 \u4E00\u95E8\u4E00\u9053","https://sn.ifeng.com/c/8D4JBVIZ7CI"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u53F2\u6599\u4E0E\u9675\u56ED\u8425\u5EFA","https://www.cssn.cn/skgz/bwyc/202304/t20230426_5624859.shtml"],["\u5730\u5F62\u6570\u636E \xB7 Mapzen Terrain Tiles \u4E0E USGS","https://github.com/tilezen/joerd/blob/master/docs/attribution.md"],["\u5DE5\u4F5C\u65B9\u6CD5\u53C2\u8003 \xB7 w1379 \u7231\u4E01\u5821\u8001\u57CE","https://github.com/w1379/Edinburgh-Through-the-Lens"]];var kt=n=>document.getElementById(n),Xo=n=>[...document.querySelectorAll(n)],Fr=n=>String(n).padStart(2,"0"),nh=document.getElementById("inline-media"),Vo=nh?JSON.parse(nh.textContent):null;nh?.remove();function oh(n,t){if(!Vo)return"media/"+n;let e=atob(Vo[n]),i=new Uint8Array(e.length);for(let r=0;r<e.length;r++)i[r]=e.charCodeAt(r);let s=new Blob([i],{type:t});return delete Vo[n],URL.createObjectURL(s)}var eh=new Map;function hc(n){let t=(typeof n=="number"?Fr(n):n)+".jpg";return eh.has(t)||eh.set(t,oh(t,"image/jpeg")),eh.get(t)}var Ur=["\u5C71\u9675","\u4E09\u51FA\u9619","\u5185\u57CE\u4E1C\u95E8","\u5BDD\u6BBF","\u5468\u57A3","\u9A8A\u5C71\u5317\u9E93","\u5185\u5916\u57CE","\u5916\u57CE\u4E1C\u95E8","\u6BCD\u9619","\u957F\u5ECA","\u6A90\u4E0B","\u9675\u4FA7\u4E4B\u5BDD","\u5317\u671B","\u8986\u6597\u5C01\u571F"],cB=[39,32,27,26,42,32,37,31,29,34,46,58,40,44],ih=[6,2,12,4],de="front",xi=0,oc=0,Pr=0,os=0;function nd(){let n=ih[oc];kt("back").src=hc(n),kt("back").alt=Ur[n-1],kt("heroNum").innerHTML="<em>"+Fr(oc+1)+"</em>"+Ur[n-1]}nd();function ah(n,t){[...kt(n).children].forEach((e,i)=>{e.classList.toggle("sel",t===i),e.setAttribute("aria-pressed",t===i)})}function Ah(n){xi=(n+14)%14,kt("plate").src=hc(xi+1),kt("plate").alt=Ur[xi],kt("cap").textContent=Ur[xi],kt("caption").textContent=Fr(xi+1)+"  /  14\u3000\u3000"+cB[xi]+" mm",ah("thumblist",xi),kt("thumblist").children[xi].scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})}function ch(n){de==="front"?(oc=(oc+n+ih.length)%ih.length,nd()):de==="album"?Ah(xi+n):de==="model"?Ko((Pr+n+6)%6):de==="look"&&uh(1-os)}Xo(".next").forEach(n=>n.onclick=()=>ch(1));Xo(".prev").forEach(n=>n.onclick=()=>ch(-1));for(let n=0;n<14;n++){let t=document.createElement("button");t.title=Ur[n],t.innerHTML='<img loading="lazy" alt="'+Ur[n]+'" src="'+hc("t"+Fr(n+1))+'">',t.onclick=()=>Ah(n),kt("thumblist").append(t)}var ac,sc,id,Yo=null,Jo=!1,Rr,Ac="tomb";function lh(n,t=0){Ac=n,fi("below",t)}function fi(n,t=0){if(de==="below"&&n!=="below"&&Rr?.clear(),n!=="movie"&&location.protocol!=="file:"){let e=n==="below"?Ac:n==="journey"?"walk":n;location.hash.slice(1)!==e&&history.replaceState(null,"",location.pathname+location.search+(n==="front"?"":"#"+e))}if(de==="journey"&&n!=="journey"&&ac?.leave(),n!=="look"&&(Jo=!1),de==="movie"&&kt("film").pause(),de=n,document.body.classList.toggle("sand",n==="model"),Xo("section").forEach(e=>e.hidden=e.id!==n),Xo("nav button").forEach(e=>e.classList.toggle("active",e.dataset.nav===n)),kt("loading").hidden=!0,n==="album"&&Ah(xi),n==="model"||n==="look"||n==="journey"||n==="below"){if(!dn)try{hB()}catch{kt("loading").textContent="\u6B64\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u542F\u52A8 WebGL\uFF0C\u8BF7\u4F7F\u7528\u542F\u7528\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u3002",kt("loading").hidden=!1;return}if(n==="below"){kt("bHost").append(Vn),rh(),Rr??=Lf(Vn,dn,()=>de==="below",lh,oh,Ps),Rr.open(Ac,t);return}kt(n==="model"?"sandHost":n==="journey"?"footHost":"panoHost").append(Vn),rh(),n==="model"?od():n==="journey"?uB():(kt("returnWalk").textContent=Jo?"\u2190\u3000\u7EE7\u7EED\u884C\u8D70":"\u4ECE\u8FD9\u91CC\u8D77\u6B65\u3000\u2197",uh(os))}}Xo("[data-nav]").forEach(n=>n.onclick=()=>{n.dataset.nav==="below"&&(Ac="tomb"),n.id==="returnWalk"&&!Jo&&(Yo=os===0?1:4),fi(n.dataset.nav)});kt("bNear").onclick=()=>lh(kt("bNear").dataset.room);kt("bCompare").onclick=()=>{Rr?.clear(),kt("sources").showModal(),kt("compare").scrollIntoView({block:"start"})};kt("mapEnter").onclick=()=>{Yo=[0,3,1,4,5,6][Pr],fi("journey")};kt("play").onclick=()=>{fi("movie"),kt("film").src||(kt("film").src=oh("lishan.mp4","video/mp4")),kt("film").currentTime=0,kt("film").play().catch(()=>{})};kt("leave").onclick=()=>fi("front");kt("film").onended=()=>fi("front");kt("info").onclick=()=>{Rr?.clear(),kt("sources").showModal(),kt("sources").scrollTop=0};kt("dismiss").onclick=()=>kt("sources").close();kt("sources").onclick=n=>{n.target===kt("sources")&&n.clientX<kt("sources").getBoundingClientRect().left&&kt("sources").close()};for(let[n,t]of td){let e=document.createElement("a");e.href=t,e.target="_blank",e.rel="noopener",e.textContent=n,kt("refs").append(e,document.createElement("br"))}addEventListener("keydown",n=>{kt("sources").open||(n.key==="Escape"&&fi(de==="below"||de==="look"&&Jo?"journey":"front"),(n.key==="ArrowRight"||n.key==="ArrowLeft")&&ch(n.key==="ArrowLeft"?-1:1))});var Vn=document.createElement("div");Vn.id="canvasHost";var dn,Te,Wo,Ci,sh,ss,cc,zn,rc,di=!0,lB=[["\u53CC\u91CD\u57CE\u57A3","\u5916\u57CE\u5357\u5317\u957F\u7EA6 2187 \u7C73\uFF0C\u5185\u57CE\u5357\u5317\u957F\u7EA6 1355 \u7C73\u3002\u56FE\u4E2D\u6807\u51FA\u4E24\u91CD\u57CE\u57A3\u7684\u4E5D\u5904\u95E8\u5740\u30022025 \u5E74\u4E1C\u95E8\u533A\u65B0\u53D1\u73B0\u7684\u53E6\u4E00\u95E8\u9053\u5C1A\u672A\u5EFA\u5165\u3002","\u5916\u57CE  974 \xD7 2187 m",[0,0,258],[2530,2200,-1030]],["\u8986\u6597\u5C01\u571F","\u5C01\u571F\u5728\u5185\u57CE\u5357\u90E8\uFF0C\u8F6E\u5ED3\u8FD1\u65B9\u5F62\u3002\u6B64\u5904\u53D6\u73B0\u5B58\u5C3A\u5EA6\uFF0C\u79E6\u4EE3\u7684\u539F\u9AD8\u5C1A\u6709\u4E89\u8BAE\u3002","\u53C2\u8003\u9AD8\u5EA6  52.5 m",[0,24,0],[454,308,475]],["\u4E1C\u95E8\u4E09\u51FA\u9619","\u4ECE\u5916\u4E1C\u95E8\u8D70\u5411\u5185\u4E1C\u95E8\uFF0C\u9619\u53F0\u6309\u65E9\u671F\u4E09\u51FA\u9619\u8BF4\u63A8\u60F3\u3002\u65B0\u53D1\u6398\u5BF9\u5357\u4FA7\u9644\u5C5E\u5EFA\u7B51\u53E6\u6709\u5ECA\u5E91\u5F0F\u9AD8\u53F0\u7684\u89E3\u91CA\u3002","\u4E1C\u4FA7 \xB7 \u5185\u5916\u57CE\u4E4B\u95F4",[412,8,0],[130,65,-86]],["\u5BDD\u6BBF","\u5C01\u571F\u897F\u5317\u4FA7\u7684\u5BDD\u6BBF\u9057\u5740\u53EF\u89C1\u9AD8\u53F0\u548C\u56DE\u5ECA\u3002\u6728\u6784\u6BBF\u8EAB\u4E0E\u7070\u74E6\u5C4B\u9762\uFF0C\u662F\u5728\u57FA\u5740\u4E0A\u4F5C\u7684\u63A8\u60F3\u3002","\u53C2\u8003\u8303\u56F4  57 \xD7 62 m",[-128,1,251],[59,53,-74]],["\u5185\u57CE\u5317\u533A","\u5185\u57CE\u5317\u5899\u4E24\u95E8\u8DDD\u897F\u5317\u89D2\u7EA6 70 \u7C73\u548C 275 \u7C73\u3002\u897F\u95E8\u4E24\u9053\u5939\u53F0\uFF0C\u4E1C\u95E8\u4E00\u9053\u5317\u5BBD\u5357\u7A84\u3002","\u897F\u4FA7\u9662\u843D \xB7 \u4E1C\u4FA7\u5893\u533A",[12,-11,609],[247,695,-728]],["\u5317\u5899\u53CC\u95E8","\u4E24\u5904\u95E8\u5740\u5747\u6309\u52D8\u63A2\u8D44\u6599\u4FEE\u8BA2\uFF0C\u897F\u95E8\u4E2D\u592E\u592F\u53F0\u4E24\u4FA7\u5404\u6709\u4E00\u9053\u3002\u4E1C\u95E8\u5185\u7A84\u5916\u5BBD\u3002\u4E0A\u90E8\u5EFA\u7B51\u4ECD\u5C5E\u63A8\u60F3\u3002","\u4ECE\u897F\u5317\u89D2\u5411\u4E1C\u7EA6 70 m \u4E0E 275 m",[-96,-20,985],[9,226,-346]]],ed=n=>new X(n[0],n[1],-n[2]);function hB(){dn=new YA({antialias:!0,alpha:!0,powerPreference:"high-performance"}),dn.setPixelRatio(Math.min(devicePixelRatio,1.7)),dn.shadowMap.enabled=!0,dn.shadowMap.type=Wa,dn.shadowMap.autoUpdate=!1,Vn.append(dn.domElement),Wo=new Mn,Ci=new _e(36,1,1,18e3),Te=new ic(Ci,dn.domElement),Te.enableDamping=!0,Te.dampingFactor=.16,Te.rotateSpeed=.64,Te.maxPolarAngle=1.42,Te.minPolarAngle=.03,Te.minDistance=30,Te.maxDistance=9500,Te.screenSpacePanning=!1,Te.addEventListener("change",()=>{di=!0});let n=new Gn(16774629,15196117,1.48);Wo.add(n),zn=new mn(16773850,2.28),zn.castShadow=!0,Wo.add(zn,zn.target),zn.shadow.mapSize.set(4096,4096),zn.shadow.bias=-45e-6,zn.shadow.normalBias=.35,zn.shadow.camera.near=15,zn.shadow.camera.far=7200,sh=new Mn,ss=new _e(70,1,.05,10),cc=new ee(new Qe(2,96,64).scale(-1,1,1),new nn({color:16777215})),sh.add(cc),fB(),sd()}function rh(){if(!dn)return;let n=innerWidth,t=innerHeight;dn.setPixelRatio(Math.min(devicePixelRatio,de==="journey"||de==="below"?1.32:1.7)),dn.setSize(n,t,!1);for(let e of[ss,Ci])e.aspect=n/t,e.updateProjectionMatrix();Ci.setViewOffset(n,t,n<=850?0:-.091*n,n<=850?-.078*t:0,n,t),Te.enabled=de==="model",di=!0}addEventListener("resize",rh);function sd(){if(requestAnimationFrame(sd),de==="below"){Rr?.draw(performance.now());return}if(de==="journey"){ac?.draw(performance.now());return}if(de==="model"){if(Te.update(),!di)return;Ci.near=Math.max(.25,Te.getDistance()*.008),Ci.updateProjectionMatrix(),kt("north").style.transform="rotate("+Te.getAzimuthalAngle()+"rad)",dn.render(Wo,Ci)}else if(de==="look"&&di)ss.rotation.order="YXZ",ss.rotation.y=hh,ss.rotation.x=lc,ss.fov=rs,ss.updateProjectionMatrix(),dn.render(sh,ss);else return;di=!1}async function rd(n){if(Vo){let e=atob(Vo[n]),i=new Uint8Array(e.length);for(let s=0;s<e.length;s++)i[s]=e.charCodeAt(s);return new Response(i)}let t=await fetch("media/"+n);if(!t.ok)throw new Error(n+" HTTP "+t.status);return t}async function Ps(n){let t=await rd(n+".bin");return new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}async function uB(){kt("loading").textContent="\u6B63\u5728\u51C6\u5907\u6B65\u884C\u8DEF\u7EBF\u2026",kt("loading").hidden=!1,sc||(sc=(async()=>{let[,n,t,e,...i]=await Promise.all([od(),rd("parts.json").then(s=>s.json()),Ps("detail"),Ps("walk"),Ps("pine"),Ps("elm"),Ps("red")]);return qf({geometry:id,detail:t,parts:n,wood:i,grid:new Uint8Array(e),renderer:dn,host:Vn,active:()=>de==="journey",panorama:s=>{os=s,Jo=!0,fi("look")}})})());try{ac=await sc,de==="journey"&&(Yo!==null&&(ac.setStart(Yo),Yo=null),kt("loading").hidden=!0)}catch(n){sc=null,console.error(n),de==="journey"&&(kt("loading").hidden=!1,kt("loading").textContent="\u6B65\u884C\u573A\u666F\u672A\u80FD\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u6B65\u884C\u6E38\u89C8\u300D\u3002")}}async function od(){rc||(rc=(async()=>{let n=await Ps("mesh"),t=new Float32Array(n),e=new Uint8Array(n),i=t.length/4,s=new Float32Array(i*3),r=new Uint8Array(i*3),o=Array.from({length:256},(A,l)=>Math.round(Ae.colorSpaceToWorking(new Gt(l/255,0,0),ye).r*255));for(let A=0;A<i;A++){let l=A*3,h=A*4;s[l]=t[h],s[l+1]=t[h+2],s[l+2]=-t[h+1];let d=h*4+12;r[l]=o[e[d]],r[l+1]=o[e[d+1]],r[l+2]=o[e[d+2]]}let a=new te;a.setAttribute("position",new oe(s,3)),a.setAttribute("color",new oe(r,3,!0)),a.computeVertexNormals(),a.computeBoundingSphere(),id=a;let c=new ee(a,new ci({vertexColors:!0,side:ge}));c.castShadow=c.receiveShadow=!0,Wo.add(c)})()),de==="model"&&(kt("loading").textContent="\u6B63\u5728\u5C55\u5F00\u573A\u666F\u2026",kt("loading").hidden=!1);try{await rc,de==="model"&&(Ko(Pr),kt("loading").hidden=!0)}catch(n){if(rc=null,de!=="model")throw n;console.error(n),kt("loading").textContent="\u6A21\u578B\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u4E09\u7EF4\u6C99\u76D8\u300D\u3002"}}function Ko(n){Pr=n,ah("places",n);let[t,e,i,s,r]=lB[n];kt("chapter").textContent=Fr(n+1)+"\u3000/\u300006",kt("focus").textContent=t,kt("story").textContent=e,kt("measure").textContent=i,Te.reset(),Te.target.copy(ed(s)),Ci.position.copy(Te.target).addScaledVector(ed(r),Math.max(1,(n===0?1.35:1.05)/Ci.aspect)),Te.update();let o=[1820,510,206,155,626,200][n],a=zn.shadow.camera;zn.target.position.copy(Te.target),zn.position.copy(Te.target).add(new X(2110,2150,1850)),a.left=a.bottom=-o,a.right=a.top=o,a.updateProjectionMatrix(),zn.shadow.needsUpdate=!0,dn.shadowMap.needsUpdate=!0,di=!0}function ad(n){Ci.position.sub(Te.target).multiplyScalar(n).add(Te.target),Te.update(),di=!0}kt("plus").onclick=()=>ad(.74);kt("minus").onclick=()=>ad(1.36);kt("reset").onclick=()=>Ko(Pr);[...kt("places").children].forEach((n,t)=>n.onclick=()=>Ko(t));var lc=.11,hh=0,rs=72,zo=[];function Ad(){lc=.105,hh=Math.PI/2,rs=innerWidth<780?87:69,di=!0}function uh(n){if(os=n,ah("panos",os),kt("pName").textContent=n?"\u5BDD\u6BBF\u524D\u5EAD":"\u4E1C\u9619\u4E4B\u95F4",Ad(),zo[n])kt("loading").hidden=!!zo[n].image;else{kt("loading").textContent="\u6B63\u5728\u52A0\u8F7D\u5168\u666F\u2026",kt("loading").hidden=!1;let t=new Mo().load(hc("P"+Fr(n+1)),()=>{de==="look"&&os===n&&(di=!0,kt("loading").hidden=!0)},void 0,()=>{zo[n]=null,de==="look"&&os===n&&(kt("loading").textContent="\u5168\u666F\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u673A\u4F4D\u3002")});t.colorSpace=ye,t.anisotropy=6,zo[n]=t}cc.material.map=zo[n],cc.material.needsUpdate=!0}[...kt("panos").children].forEach((n,t)=>n.onclick=()=>uh(t));function fB(){let n=new Map,t=(s,r,o)=>Math.min(o,Math.max(r,s)),e,i=()=>{let[s,r]=n.values();return Math.hypot(s[0]-r[0],s[1]-r[1])};Vn.onpointerdown=s=>{de==="look"&&(Vn.setPointerCapture(s.pointerId),n.set(s.pointerId,[s.clientX,s.clientY]),n.size===2&&(e=i()))},Vn.onpointermove=s=>{if(!n.has(s.pointerId)||de!=="look")return;let[r,o]=n.get(s.pointerId);if(n.set(s.pointerId,[s.clientX,s.clientY]),n.size===2){let a=i();rs=t(rs*e/Math.max(1,a),33,100),e=a}else hh+=(s.clientX-r)*rs*.017/innerHeight,lc=t(lc+(s.clientY-o)*rs*.017/innerHeight,-1.53,1.53);di=!0},Vn.onpointercancel=Vn.onpointerup=s=>n.delete(s.pointerId),Vn.onwheel=s=>{de==="look"&&(s.preventDefault(),rs=t(rs+s.deltaY*.055,33,100),di=!0)},Vn.ondblclick=()=>{de==="model"&&Ko(Pr),de==="look"&&Ad()}}function cd(){let[n,t]=location.hash.slice(1).split("/");["tomb","pit","bronze"].includes(n)?lh(n,t==="overview"?1:t==="cutaway"?4:parseInt(t||"1")-1):n==="walk"?fi("journey"):["model","look","album","front"].includes(n)?fi(n):fi("front")}cd();addEventListener("hashchange",cd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
