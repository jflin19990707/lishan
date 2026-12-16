(()=>{var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ul=0,ic=1,Fl=2;var sc=1,ca=2,ti=3,ui=0,Re=1,fe=2,gi=0,Ki=1,Nr=2,rc=3,oc=4,Pl=5,Si=100,Ll=101,Nl=102,Ol=103,Gl=104,kl=200,Hl=201,zl=202,Vl=203,Uo=204,Fo=205,Yl=206,Wl=207,Xl=208,Jl=209,Kl=210,ql=211,Zl=212,jl=213,$l=214,la=0,ha=1,ua=2,fi=3,fa=4,da=5,pa=6,ga=7,Or=0,th=1,eh=2,mi=0,nh=1,ih=2,sh=3,rh=4,oh=5,ah=6,Ah=7;var ac=300,is=301,ss=302,ma=303,Ea=304,Gr=306,Rn=1e3,Qi=1001,Po=1002,on=1003,ch=1004;var kr=1005;var Oe=1006,Ba=1007;var ei=1008,Hr=1008,Yn=1009,Ac=1010,cc=1011,Hs=1012,Ca=1013,Pi=1014,Wn=1015,zs=1016,xa=1017,_a=1018,Vs=1020,lc=35902,hc=35899,uc=1021,fc=1022,qe=1023,bs=1026,Ys=1027,Ws=1028,Ma=1029,dc=1030,wa=1031;var Ia=1033,zr=33776,Vr=33777,Yr=33778,Wr=33779,ya=35840,va=35841,Qa=35842,Sa=35843,ba=36196,Ta=37492,Da=37496,Ra=37808,Ua=37809,Fa=37810,Pa=37811,La=37812,Na=37813,Oa=37814,Ga=37815,ka=37816,Ha=37817,za=37818,Va=37819,Ya=37820,Wa=37821,Xa=36492,Ja=36494,Ka=36495,qa=36283,Za=36284,ja=36285,$a=36286;var Br=2300,Lo=2301,Do=2302,JA=2400,KA=2401,qA=2402;var lh=3200,hh=3201;var Xr=0,uh=1,Ei="",Ie="srgb",qi="srgb-linear",Cr="linear",le="srgb";var Ji=7680;var ZA=519,fh=512,dh=513,ph=514,pc=515,gh=516,mh=517,Eh=518,Bh=519,jA=35044,gc=35048;var mc="300 es",zn=2e3,xr=2001;var Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=1234567,pr=Math.PI/180,Ts=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Ec(i,t){return(i%t+t)%t}function Yu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wu(i,t,e){return i!==t?(e-i)/(t-i):0}function gr(i,t,e){return(1-e)*i+e*t}function Xu(i,t,e,n){return gr(i,t,1-Math.exp(-e*n))}function Ju(i,t=1){return t-Math.abs(Ec(i,t*2)-t)}function Ku(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ju(i,t){return i+Math.random()*(t-i)}function $u(i){return i*(.5-Math.random())}function tf(i){i!==void 0&&(Al=i);let t=Al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ef(i){return i*pr}function nf(i){return i*Ts}function sf(i){return(i&i-1)===0&&i!==0}function rf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function af(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),A=r((t+n)/2),c=o((t+n)/2),h=r((t-n)/2),p=o((t-n)/2),f=r((n-t)/2),C=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*h,l*p,a*A);break;case"YZY":i.set(l*p,a*c,l*h,a*A);break;case"ZXZ":i.set(l*h,l*p,a*c,a*A);break;case"XZX":i.set(a*c,l*C,l*f,a*A);break;case"YXY":i.set(l*f,a*c,l*C,a*A);break;case"ZYZ":i.set(l*C,l*f,a*c,a*A);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bi={DEG2RAD:pr,RAD2DEG:Ts,generateUUID:Xs,clamp:$t,euclideanModulo:Ec,mapLinear:Yu,inverseLerp:Wu,lerp:gr,damp:Xu,pingpong:Ju,smoothstep:Ku,smootherstep:qu,randInt:Zu,randFloat:ju,randFloatSpread:$u,seededRandom:tf,degToRad:ef,radToDeg:nf,isPowerOfTwo:sf,ceilPowerOfTwo:rf,floorPowerOfTwo:of,setQuaternionFromProperEuler:af,normalize:tn,denormalize:Qs},Ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],A=n[s+1],c=n[s+2],h=n[s+3],p=r[o+0],f=r[o+1],C=r[o+2],E=r[o+3];if(a===0){t[e+0]=l,t[e+1]=A,t[e+2]=c,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=C,t[e+3]=E;return}if(h!==E||l!==p||A!==f||c!==C){let g=1-a,d=l*p+A*f+c*C+h*E,Q=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let D=Math.sqrt(v),T=Math.atan2(D,d*Q);g=Math.sin(g*T)/D,a=Math.sin(a*T)/D}let I=a*Q;if(l=l*g+p*I,A=A*g+f*I,c=c*g+C*I,h=h*g+E*I,g===1-a){let D=1/Math.sqrt(l*l+A*A+c*c+h*h);l*=D,A*=D,c*=D,h*=D}}t[e]=l,t[e+1]=A,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],A=n[s+2],c=n[s+3],h=r[o],p=r[o+1],f=r[o+2],C=r[o+3];return t[e]=a*C+c*h+l*f-A*p,t[e+1]=l*C+c*p+A*h-a*f,t[e+2]=A*C+c*f+a*p-l*h,t[e+3]=c*C-a*h-l*p-A*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,A=a(n/2),c=a(s/2),h=a(r/2),p=l(n/2),f=l(s/2),C=l(r/2);switch(o){case"XYZ":this._x=p*c*h+A*f*C,this._y=A*f*h-p*c*C,this._z=A*c*C+p*f*h,this._w=A*c*h-p*f*C;break;case"YXZ":this._x=p*c*h+A*f*C,this._y=A*f*h-p*c*C,this._z=A*c*C-p*f*h,this._w=A*c*h+p*f*C;break;case"ZXY":this._x=p*c*h-A*f*C,this._y=A*f*h+p*c*C,this._z=A*c*C+p*f*h,this._w=A*c*h-p*f*C;break;case"ZYX":this._x=p*c*h-A*f*C,this._y=A*f*h+p*c*C,this._z=A*c*C-p*f*h,this._w=A*c*h+p*f*C;break;case"YZX":this._x=p*c*h+A*f*C,this._y=A*f*h+p*c*C,this._z=A*c*C-p*f*h,this._w=A*c*h-p*f*C;break;case"XZY":this._x=p*c*h-A*f*C,this._y=A*f*h-p*c*C,this._z=A*c*C+p*f*h,this._w=A*c*h+p*f*C;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],A=e[2],c=e[6],h=e[10],p=n+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-A)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+A)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-A)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+A)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,A=e._z,c=e._w;return this._x=n*c+o*a+s*A-r*l,this._y=s*c+o*l+r*a-n*A,this._z=r*c+o*A+n*l-s*a,this._w=o*c-n*a-s*l-r*A,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let A=Math.sqrt(l),c=Math.atan2(A,a),h=Math.sin((1-e)*c)/A,p=Math.sin(e*c)/A;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,A=2*(o*s-a*n),c=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*A+o*h-a*c,this.y=n+l*c+a*A-r*h,this.z=s+l*h+r*c-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _A.copy(this).projectOnVector(t),this.sub(_A)}reflect(t){return this.sub(_A.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_A=new W,cl=new Je,qt=class i{constructor(t,e,n,s,r,o,a,l,A){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A)}set(t,e,n,s,r,o,a,l,A){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],A=n[1],c=n[4],h=n[7],p=n[2],f=n[5],C=n[8],E=s[0],g=s[3],d=s[6],Q=s[1],v=s[4],I=s[7],D=s[2],T=s[5],G=s[8];return r[0]=o*E+a*Q+l*D,r[3]=o*g+a*v+l*T,r[6]=o*d+a*I+l*G,r[1]=A*E+c*Q+h*D,r[4]=A*g+c*v+h*T,r[7]=A*d+c*I+h*G,r[2]=p*E+f*Q+C*D,r[5]=p*g+f*v+C*T,r[8]=p*d+f*I+C*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8];return e*o*c-e*a*A-n*r*c+n*a*l+s*r*A-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],h=c*o-a*A,p=a*l-c*r,f=A*r-o*l,C=e*h+n*p+s*f;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/C;return t[0]=h*E,t[1]=(s*A-c*n)*E,t[2]=(a*n-s*o)*E,t[3]=p*E,t[4]=(c*e-s*l)*E,t[5]=(s*r-a*e)*E,t[6]=f*E,t[7]=(n*l-A*e)*E,t[8]=(o*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),A=Math.sin(r);return this.set(n*l,n*A,-n*(l*o+A*a)+o+t,-s*A,s*l,-s*(-A*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(MA.makeScale(t,e)),this}rotate(t){return this.premultiply(MA.makeRotation(-t)),this}translate(t,e){return this.premultiply(MA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},MA=new qt;function Bc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ch(){let i=Ds("canvas");return i.style.display="block",i}var ll={};function Rs(i){i in ll||(ll[i]=!0,console.warn(i))}function xh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){let i={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qi]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:le,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var ne=Af();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,No=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=Ds("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cf=0,Us=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wA(s[o].image)):r.push(wA(s[o]))}else r=wA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lf=0,IA=new W,Ke=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=Oe,o=ei,a=qe,l=Yn,A=i.DEFAULT_ANISOTROPY,c=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Xs(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(IA).x}get height(){return this.source.getSize(IA).y}get depth(){return this.source.getSize(IA).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=ac;Ke.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,A=l[0],c=l[4],h=l[8],p=l[1],f=l[5],C=l[9],E=l[2],g=l[6],d=l[10];if(Math.abs(c-p)<.01&&Math.abs(h-E)<.01&&Math.abs(C-g)<.01){if(Math.abs(c+p)<.1&&Math.abs(h+E)<.1&&Math.abs(C+g)<.1&&Math.abs(A+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(A+1)/2,I=(f+1)/2,D=(d+1)/2,T=(c+p)/4,G=(h+E)/4,X=(C+g)/4;return v>I&&v>D?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=G/n):I>D?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=T/s,r=X/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=G/r,s=X/r),this.set(n,s,r,e),this}let Q=Math.sqrt((g-C)*(g-C)+(h-E)*(h-E)+(p-c)*(p-c));return Math.abs(Q)<.001&&(Q=1),this.x=(g-C)/Q,this.y=(h-E)/Q,this.z=(p-c)/Q,this.w=Math.acos((A+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ke(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_r=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),lo.subVectors(this.max,Ar),ps.subVectors(t.a,Ar),gs.subVectors(t.b,Ar),ms.subVectors(t.c,Ar),xi.subVectors(gs,ps),_i.subVectors(ms,gs),Vi.subVectors(ps,ms);let e=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Vi.z,Vi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Vi.z,0,-Vi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Vi.y,Vi.x,0];return!yA(e,ps,gs,ms,lo)||(e=[1,0,0,0,1,0,0,0,1],!yA(e,ps,gs,ms,lo))?!1:(ho.crossVectors(xi,_i),e=[ho.x,ho.y,ho.z],yA(e,ps,gs,ms,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new W,new W,new W,new W,new W,new W,new W,new W],Gn=new W,co=new Un,ps=new W,gs=new W,ms=new W,xi=new W,_i=new W,Vi=new W,Ar=new W,lo=new W,ho=new W,Yi=new W;function yA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),A=e.dot(Yi),c=n.dot(Yi);if(Math.max(-Math.max(l,A,c),Math.min(l,A,c))>a)return!1}return!0}var hf=new Un,cr=new W,vA=new W,gn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(vA)),this.expandByPoint(cr.copy(t.center).sub(vA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ai=new W,QA=new W,uo=new W,Mi=new W,SA=new W,fo=new W,bA=new W,Zi=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){QA.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(QA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(uo),a=Mi.dot(this.direction),l=-Mi.dot(uo),A=Mi.lengthSq(),c=Math.abs(1-o*o),h,p,f,C;if(c>0)if(h=o*l-a,p=o*a-l,C=r*c,h>=0)if(p>=-C)if(p<=C){let E=1/c;h*=E,p*=E,f=h*(h+o*p+2*a)+p*(o*h+p+2*l)+A}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*l)+A;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*l)+A;else p<=-C?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+p*(p+2*l)+A):p<=C?(h=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+A):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+p*(p+2*l)+A);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*l)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(QA).addScaledVector(uo,p),f}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,A=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,p=this.origin;return A>=0?(n=(t.min.x-p.x)*A,s=(t.max.x-p.x)*A):(n=(t.max.x-p.x)*A,s=(t.min.x-p.x)*A),c>=0?(r=(t.min.y-p.y)*c,o=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,o=(t.min.y-p.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){SA.subVectors(e,t),fo.subVectors(n,t),bA.crossVectors(SA,fo);let o=this.direction.dot(bA),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);let l=a*this.direction.dot(fo.crossVectors(Mi,fo));if(l<0)return null;let A=a*this.direction.dot(SA.cross(Mi));if(A<0||l+A>o)return null;let c=-a*Mi.dot(bA);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,l,A,c,h,p,f,C,E,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A,c,h,p,f,C,E,g)}set(t,e,n,s,r,o,a,l,A,c,h,p,f,C,E,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=A,d[6]=c,d[10]=h,d[14]=p,d[3]=f,d[7]=C,d[11]=E,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),A=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let p=o*c,f=o*h,C=a*c,E=a*h;e[0]=l*c,e[4]=-l*h,e[8]=A,e[1]=f+C*A,e[5]=p-E*A,e[9]=-a*l,e[2]=E-p*A,e[6]=C+f*A,e[10]=o*l}else if(t.order==="YXZ"){let p=l*c,f=l*h,C=A*c,E=A*h;e[0]=p+E*a,e[4]=C*a-f,e[8]=o*A,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=f*a-C,e[6]=E+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*c,f=l*h,C=A*c,E=A*h;e[0]=p-E*a,e[4]=-o*h,e[8]=C+f*a,e[1]=f+C*a,e[5]=o*c,e[9]=E-p*a,e[2]=-o*A,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*c,f=o*h,C=a*c,E=a*h;e[0]=l*c,e[4]=C*A-f,e[8]=p*A+E,e[1]=l*h,e[5]=E*A+p,e[9]=f*A-C,e[2]=-A,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*A,C=a*l,E=a*A;e[0]=l*c,e[4]=E-p*h,e[8]=C*h+f,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-A*c,e[6]=f*h+C,e[10]=p-E*h}else if(t.order==="XZY"){let p=o*l,f=o*A,C=a*l,E=a*A;e[0]=l*c,e[4]=-h,e[8]=A*c,e[1]=p*h+E,e[5]=o*c,e[9]=f*h-C,e[2]=C*h-f,e[6]=a*c,e[10]=E*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,ff)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),wi.crossVectors(n,fn),wi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),wi.crossVectors(n,fn)),wi.normalize(),po.crossVectors(fn,wi),s[0]=wi.x,s[4]=po.x,s[8]=fn.x,s[1]=wi.y,s[5]=po.y,s[9]=fn.y,s[2]=wi.z,s[6]=po.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],A=n[12],c=n[1],h=n[5],p=n[9],f=n[13],C=n[2],E=n[6],g=n[10],d=n[14],Q=n[3],v=n[7],I=n[11],D=n[15],T=s[0],G=s[4],X=s[8],M=s[12],w=s[1],b=s[5],U=s[9],Y=s[13],N=s[2],V=s[6],K=s[10],nt=s[14],Z=s[3],J=s[7],ot=s[11],ft=s[15];return r[0]=o*T+a*w+l*N+A*Z,r[4]=o*G+a*b+l*V+A*J,r[8]=o*X+a*U+l*K+A*ot,r[12]=o*M+a*Y+l*nt+A*ft,r[1]=c*T+h*w+p*N+f*Z,r[5]=c*G+h*b+p*V+f*J,r[9]=c*X+h*U+p*K+f*ot,r[13]=c*M+h*Y+p*nt+f*ft,r[2]=C*T+E*w+g*N+d*Z,r[6]=C*G+E*b+g*V+d*J,r[10]=C*X+E*U+g*K+d*ot,r[14]=C*M+E*Y+g*nt+d*ft,r[3]=Q*T+v*w+I*N+D*Z,r[7]=Q*G+v*b+I*V+D*J,r[11]=Q*X+v*U+I*K+D*ot,r[15]=Q*M+v*Y+I*nt+D*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],A=t[13],c=t[2],h=t[6],p=t[10],f=t[14],C=t[3],E=t[7],g=t[11],d=t[15];return C*(+r*l*h-s*A*h-r*a*p+n*A*p+s*a*f-n*l*f)+E*(+e*l*f-e*A*p+r*o*p-s*o*f+s*A*c-r*l*c)+g*(+e*A*h-e*a*f-r*o*h+n*o*f+r*a*c-n*A*c)+d*(-s*a*c-e*l*h+e*a*p+s*o*h-n*o*p+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],h=t[9],p=t[10],f=t[11],C=t[12],E=t[13],g=t[14],d=t[15],Q=h*g*A-E*p*A+E*l*f-a*g*f-h*l*d+a*p*d,v=C*p*A-c*g*A-C*l*f+o*g*f+c*l*d-o*p*d,I=c*E*A-C*h*A+C*a*f-o*E*f-c*a*d+o*h*d,D=C*h*l-c*E*l-C*a*p+o*E*p+c*a*g-o*h*g,T=e*Q+n*v+s*I+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/T;return t[0]=Q*G,t[1]=(E*p*r-h*g*r-E*s*f+n*g*f+h*s*d-n*p*d)*G,t[2]=(a*g*r-E*l*r+E*s*A-n*g*A-a*s*d+n*l*d)*G,t[3]=(h*l*r-a*p*r-h*s*A+n*p*A+a*s*f-n*l*f)*G,t[4]=v*G,t[5]=(c*g*r-C*p*r+C*s*f-e*g*f-c*s*d+e*p*d)*G,t[6]=(C*l*r-o*g*r-C*s*A+e*g*A+o*s*d-e*l*d)*G,t[7]=(o*p*r-c*l*r+c*s*A-e*p*A-o*s*f+e*l*f)*G,t[8]=I*G,t[9]=(C*h*r-c*E*r-C*n*f+e*E*f+c*n*d-e*h*d)*G,t[10]=(o*E*r-C*a*r+C*n*A-e*E*A-o*n*d+e*a*d)*G,t[11]=(c*a*r-o*h*r-c*n*A+e*h*A+o*n*f-e*a*f)*G,t[12]=D*G,t[13]=(c*E*s-C*h*s+C*n*p-e*E*p-c*n*g+e*h*g)*G,t[14]=(C*a*s-o*E*s-C*n*l+e*E*l+o*n*g-e*a*g)*G,t[15]=(o*h*s-c*a*s+c*n*l-e*h*l-o*n*p+e*a*p)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,A=r*o,c=r*a;return this.set(A*o+n,A*a-s*l,A*l+s*a,0,A*a+s*l,c*a+n,c*l-s*o,0,A*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,A=r+r,c=o+o,h=a+a,p=r*A,f=r*c,C=r*h,E=o*c,g=o*h,d=a*h,Q=l*A,v=l*c,I=l*h,D=n.x,T=n.y,G=n.z;return s[0]=(1-(E+d))*D,s[1]=(f+I)*D,s[2]=(C-v)*D,s[3]=0,s[4]=(f-I)*T,s[5]=(1-(p+d))*T,s[6]=(g+Q)*T,s[7]=0,s[8]=(C+v)*G,s[9]=(g-Q)*G,s[10]=(1-(p+E))*G,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),a=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let A=1/r,c=1/o,h=1/a;return kn.elements[0]*=A,kn.elements[1]*=A,kn.elements[2]*=A,kn.elements[4]*=c,kn.elements[5]*=c,kn.elements[6]*=c,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zn,l=!1){let A=this.elements,c=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),C,E;if(l)C=r/(o-r),E=o*r/(o-r);else if(a===zn)C=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===xr)C=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=p,A[12]=0,A[1]=0,A[5]=h,A[9]=f,A[13]=0,A[2]=0,A[6]=0,A[10]=C,A[14]=E,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn,l=!1){let A=this.elements,c=2/(e-t),h=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),C,E;if(l)C=1/(o-r),E=o/(o-r);else if(a===zn)C=-2/(o-r),E=-(o+r)/(o-r);else if(a===xr)C=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=0,A[12]=p,A[1]=0,A[5]=h,A[9]=0,A[13]=f,A[2]=0,A[6]=0,A[10]=C,A[14]=E,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new W,kn=new he,uf=new W(0,0,0),ff=new W(1,1,1),wi=new W,po=new W,fn=new W,fl=new he,dl=new Je,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],A=s[5],c=s[9],h=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,A),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,A)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,A),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dl.setFromEuler(this),this.setFromQuaternion(dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},df=0,pl=new W,Bs=new Je,Ai=new he,go=new W,lr=new W,pf=new W,gf=new Je,gl=new W(1,0,0),ml=new W(0,1,0),El=new W(0,0,1),Bl={type:"added"},mf={type:"removed"},Cs={type:"childadded",child:null},TA={type:"childremoved",child:null},_e=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new mn,n=new Je,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new qt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(gl,t)}rotateY(t){return this.rotateOnAxis(ml,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,e){return pl.copy(t).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gl,t)}translateY(t){return this.translateOnAxis(ml,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(lr,go,this.up):Ai.lookAt(go,lr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bl),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),TA.child=t,this.dispatchEvent(TA),TA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bl),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let A=0,c=l.length;A<c;A++){let h=l[A];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,A=this.material.length;l<A;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),A=o(t.textures),c=o(t.images),h=o(t.shapes),p=o(t.skeletons),f=o(t.animations),C=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),A.length>0&&(n.textures=A),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),C.length>0&&(n.nodes=C)}return n.object=s,n;function o(a){let l=[];for(let A in a){let c=a[A];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_e.DEFAULT_UP=new W(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new W,ci=new W,DA=new W,li=new W,xs=new W,_s=new W,Cl=new W,RA=new W,UA=new W,FA=new W,PA=new ce,LA=new ce,NA=new ce,vi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),ci.subVectors(n,e),DA.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(ci),l=Hn.dot(DA),A=ci.dot(ci),c=ci.dot(DA),h=o*A-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,f=(A*l-a*c)*p,C=(o*c-a*l)*p;return r.set(1-f-C,C,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return PA.setScalar(0),LA.setScalar(0),NA.setScalar(0),PA.fromBufferAttribute(t,e),LA.fromBufferAttribute(t,n),NA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(PA,r.x),o.addScaledVector(LA,r.y),o.addScaledVector(NA,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),ci.subVectors(t,e),Hn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Hn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,n),_s.subVectors(r,n),RA.subVectors(t,n);let l=xs.dot(RA),A=_s.dot(RA);if(l<=0&&A<=0)return e.copy(n);UA.subVectors(t,s);let c=xs.dot(UA),h=_s.dot(UA);if(c>=0&&h<=c)return e.copy(s);let p=l*h-c*A;if(p<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(xs,o);FA.subVectors(t,r);let f=xs.dot(FA),C=_s.dot(FA);if(C>=0&&f<=C)return e.copy(r);let E=f*A-l*C;if(E<=0&&A>=0&&C<=0)return a=A/(A-C),e.copy(n).addScaledVector(_s,a);let g=c*C-f*h;if(g<=0&&h-c>=0&&f-C>=0)return Cl.subVectors(r,s),a=(h-c)/(h-c+(f-C)),e.copy(s).addScaledVector(Cl,a);let d=1/(g+E+p);return o=E*d,a=p*d,e.copy(n).addScaledVector(xs,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},mo={h:0,s:0,l:0};function OA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Ec(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=OA(o,r,t+1/3),this.g=OA(o,r,t),this.b=OA(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=_h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ne.workingToColorSpace(Xe.copy(this),t),Math.round($t(Xe.r*255,0,255))*65536+Math.round($t(Xe.g*255,0,255))*256+Math.round($t(Xe.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,A,c=(a+o)/2;if(a===o)l=0,A=0;else{let h=o-a;switch(A=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=A,t.l=c,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ie){ne.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(mo);let n=gr(Ii.h,mo.h,e),s=gr(Ii.s,mo.s,e),r=gr(Ii.l,mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Ot;Ot.NAMES=_h;var Ef=0,Vn=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Ki,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=Fo,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ZA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ZA&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ge=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new W,Eo=new Ut,Bf=0,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jA,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jA&&(t.usage=this.usage),t}};var wr=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ir=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cf=0,Tn=new he,GA=new _e,Ms=new W,dn=new Un,hr=new Un,Le=new W,ie=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bc(t)?Ir:wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return GA.lookAt(t),GA.updateMatrix(),this.applyMatrix4(GA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(dn.min,hr.min),dn.expandByPoint(Le),Le.addVectors(dn.max,hr.max),dn.expandByPoint(Le)):(dn.expandByPoint(hr.min),dn.expandByPoint(hr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let A=0,c=a.count;A<c;A++)Le.fromBufferAttribute(a,A),l&&(Ms.fromBufferAttribute(t,A),Le.add(Ms)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let X=0;X<n.count;X++)a[X]=new W,l[X]=new W;let A=new W,c=new W,h=new W,p=new Ut,f=new Ut,C=new Ut,E=new W,g=new W;function d(X,M,w){A.fromBufferAttribute(n,X),c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,w),p.fromBufferAttribute(r,X),f.fromBufferAttribute(r,M),C.fromBufferAttribute(r,w),c.sub(A),h.sub(A),f.sub(p),C.sub(p);let b=1/(f.x*C.y-C.x*f.y);isFinite(b)&&(E.copy(c).multiplyScalar(C.y).addScaledVector(h,-f.y).multiplyScalar(b),g.copy(h).multiplyScalar(f.x).addScaledVector(c,-C.x).multiplyScalar(b),a[X].add(E),a[M].add(E),a[w].add(E),l[X].add(g),l[M].add(g),l[w].add(g))}let Q=this.groups;Q.length===0&&(Q=[{start:0,count:t.count}]);for(let X=0,M=Q.length;X<M;++X){let w=Q[X],b=w.start,U=w.count;for(let Y=b,N=b+U;Y<N;Y+=3)d(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let v=new W,I=new W,D=new W,T=new W;function G(X){D.fromBufferAttribute(s,X),T.copy(D);let M=a[X];v.copy(M),v.sub(D.multiplyScalar(D.dot(M))).normalize(),I.crossVectors(T,M);let b=I.dot(l[X])<0?-1:1;o.setXYZW(X,v.x,v.y,v.z,b)}for(let X=0,M=Q.length;X<M;++X){let w=Q[X],b=w.start,U=w.count;for(let Y=b,N=b+U;Y<N;Y+=3)G(t.getX(Y+0)),G(t.getX(Y+1)),G(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,A=new W,c=new W,h=new W;if(t)for(let p=0,f=t.count;p<f;p+=3){let C=t.getX(p+0),E=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,C),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,g),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(n,C),l.fromBufferAttribute(n,E),A.fromBufferAttribute(n,g),a.add(c),l.add(c),A.add(c),n.setXYZ(C,a.x,a.y,a.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(g,A.x,A.y,A.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let A=a.array,c=a.itemSize,h=a.normalized,p=new A.constructor(l.length*c),f=0,C=0;for(let E=0,g=l.length;E<g;E++){a.isInterleavedBufferAttribute?f=l[E]*a.data.stride+a.offset:f=l[E]*c;for(let d=0;d<c;d++)p[C++]=A[f++]}return new re(p,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],A=t(l,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let l=[],A=r[a];for(let c=0,h=A.length;c<h;c++){let p=A[c],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let A in l)l[A]!==void 0&&(t[A]=l[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let A=n[l];t.data.attributes[l]=A.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let A=this.morphAttributes[l],c=[];for(let h=0,p=A.length;h<p;h++){let f=A[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let c=s[A];this.setAttribute(A,c.clone(e))}let r=t.morphAttributes;for(let A in r){let c=[],h=r[A];for(let p=0,f=h.length;p<f;p++)c.push(h[p].clone(e));this.morphAttributes[A]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,c=o.length;A<c;A++){let h=o[A];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=new he,Wi=new Zi,Bo=new gn,_l=new W,Co=new W,xo=new W,_o=new W,kA=new W,Mo=new W,Ml=new W,wo=new W,Zt=class extends _e{constructor(t=new ie,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,A=r.length;l<A;l++){let c=a[l],h=r[l];c!==0&&(kA.fromBufferAttribute(h,t),o?Mo.addScaledVector(kA,c):Mo.addScaledVector(kA.sub(e),c))}e.add(Mo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Bo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Bo,_l)===null||Wi.origin.distanceToSquared(_l)>(t.far-t.near)**2))&&(xl.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(xl),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,A=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let C=0,E=p.length;C<E;C++){let g=p[C],d=o[g.materialIndex],Q=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let I=Q,D=v;I<D;I+=3){let T=a.getX(I),G=a.getX(I+1),X=a.getX(I+2);s=Io(this,d,t,n,A,c,h,T,G,X),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let C=Math.max(0,f.start),E=Math.min(a.count,f.start+f.count);for(let g=C,d=E;g<d;g+=3){let Q=a.getX(g),v=a.getX(g+1),I=a.getX(g+2);s=Io(this,o,t,n,A,c,h,Q,v,I),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let C=0,E=p.length;C<E;C++){let g=p[C],d=o[g.materialIndex],Q=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let I=Q,D=v;I<D;I+=3){let T=I,G=I+1,X=I+2;s=Io(this,d,t,n,A,c,h,T,G,X),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let C=Math.max(0,f.start),E=Math.min(l.count,f.start+f.count);for(let g=C,d=E;g<d;g+=3){let Q=g,v=g+1,I=g+2;s=Io(this,o,t,n,A,c,h,Q,v,I),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xf(i,t,e,n,s,r,o,a){let l;if(t.side===Re?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ui,a),l===null)return null;wo.copy(a),wo.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(wo);return A<e.near||A>e.far?null:{distance:A,point:wo.clone(),object:i}}function Io(i,t,e,n,s,r,o,a,l,A){i.getVertexPosition(a,Co),i.getVertexPosition(l,xo),i.getVertexPosition(A,_o);let c=xf(i,t,e,n,Co,xo,_o,Ml);if(c){let h=new W;vi.getBarycoord(Ml,Co,xo,_o,h),s&&(c.uv=vi.getInterpolatedAttribute(s,a,l,A,h,new Ut)),r&&(c.uv1=vi.getInterpolatedAttribute(r,a,l,A,h,new Ut)),o&&(c.normal=vi.getInterpolatedAttribute(o,a,l,A,h,new W),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a,b:l,c:A,normal:new W,materialIndex:0};vi.getNormal(Co,xo,_o,p.normal),c.face=p,c.barycoord=h}return c}var Fn=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],A=[],c=[],h=[],p=0,f=0;C("z","y","x",-1,-1,n,e,t,o,r,0),C("z","y","x",1,-1,n,e,-t,o,r,1),C("x","z","y",1,1,t,n,e,s,o,2),C("x","z","y",1,-1,t,n,-e,s,o,3),C("x","y","z",1,-1,t,e,n,s,r,4),C("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(A,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2));function C(E,g,d,Q,v,I,D,T,G,X,M){let w=I/G,b=D/X,U=I/2,Y=D/2,N=T/2,V=G+1,K=X+1,nt=0,Z=0,J=new W;for(let ot=0;ot<K;ot++){let ft=ot*b-Y;for(let xt=0;xt<V;xt++){let Bt=xt*w-U;J[E]=Bt*Q,J[g]=ft*v,J[d]=N,A.push(J.x,J.y,J.z),J[E]=0,J[g]=0,J[d]=T>0?1:-1,c.push(J.x,J.y,J.z),h.push(xt/G),h.push(1-ot/X),nt+=1}}for(let ot=0;ot<X;ot++)for(let ft=0;ft<G;ft++){let xt=p+ft+V*ot,Bt=p+ft+V*(ot+1),bt=p+(ft+1)+V*(ot+1),Tt=p+(ft+1)+V*ot;l.push(xt,Bt,Tt),l.push(Bt,bt,Tt),Z+=6}a.addGroup(f,Z,M),f+=Z,p+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function _f(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Mh={clone:rs,merge:Ze},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=_f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},yr=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new W,wl=new Ut,Il=new Ut,ye=class extends yr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,wl,Il),e.subVectors(Il,wl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/A,s*=o.width/l,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ws=-90,Is=1,ko=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(ws,Is,t,e);s.layers=this.layers,this.add(s);let r=new ye(ws,Is,t,e);r.layers=this.layers,this.add(r);let o=new ye(ws,Is,t,e);o.layers=this.layers,this.add(o);let a=new ye(ws,Is,t,e);a.layers=this.layers,this.add(a);let l=new ye(ws,Is,t,e);l.layers=this.layers,this.add(l);let A=new ye(ws,Is,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let A of e)this.remove(A);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,A,c]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),C=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,A),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(h,p,f),t.xr.enabled=C,n.texture.needsPMREMUpdate=!0}},vr=class extends Ke{constructor(t=[],e=is,n,s,r,o,a,l,A,c){super(t,e,n,s,r,o,a,l,A,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ho=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:gi});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=Oe),new ko(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pn=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},If={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let E of t.hand.values()){let g=e.getJointPose(E,n),d=this._getHandJoint(A,E);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=A.joints["index-finger-tip"],h=A.joints["thumb-tip"],p=c.position.distanceTo(h.position),f=.02,C=.005;A.inputState.pinching&&p>f+C?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&p<=f-C&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(If)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},di=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var an=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $n=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,A=on,c=on,h,p){super(null,o,a,l,A,c,s,r,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new he,yl=new he,yo=[],vl=new Un,yf=new he,ur=new Zt,fr=new gn,An=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),vl.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(vl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),fr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),yl.multiplyMatrices(n,ys),ur.matrixWorld=yl,ur.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){let l=yo[o];l.instanceId=r,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $n(new Float32Array(s*this.count),s,this.count,Ws,Wn));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},HA=new W,vf=new W,Qf=new qt,Dn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=HA.subVectors(n,e).cross(vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(HA),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qf.getNormalMatrix(t),s=this.coplanarPoint(HA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new gn,Sf=new Ut(.5,.5),vo=new W,Ls=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],A=r[3],c=r[4],h=r[5],p=r[6],f=r[7],C=r[8],E=r[9],g=r[10],d=r[11],Q=r[12],v=r[13],I=r[14],D=r[15];if(s[0].setComponents(A-o,f-c,d-C,D-Q).normalize(),s[1].setComponents(A+o,f+c,d+C,D+Q).normalize(),s[2].setComponents(A+a,f+h,d+E,D+v).normalize(),s[3].setComponents(A-a,f-h,d-E,D-v).normalize(),n)s[4].setComponents(l,p,g,I).normalize(),s[5].setComponents(A-l,f-p,d-g,D-I).normalize();else if(s[4].setComponents(A-l,f-p,d-g,D-I).normalize(),e===zn)s[5].setComponents(A+l,f+p,d+g,D+I).normalize();else if(e===xr)s[5].setComponents(l,p,g,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=Sf.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ql=new he,$A=new Zi,Qo=new gn,So=new W,Qr=class extends _e{constructor(t=new ie,e=new Ns){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Ql.copy(s).invert(),$A.copy(t.ray).applyMatrix4(Ql);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,A=n.index,h=n.attributes.position;if(A!==null){let p=Math.max(0,o.start),f=Math.min(A.count,o.start+o.count);for(let C=p,E=f;C<E;C++){let g=A.getX(C);So.fromBufferAttribute(h,g),Sl(So,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let C=p,E=f;C<E;C++)So.fromBufferAttribute(h,C),Sl(So,C,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sl(i,t,e,n,s,r,o){let a=$A.distanceSqToPoint(i);if(a<e){let l=new W;$A.closestPointToPoint(i,l),l.applyMatrix4(n);let A=s.ray.origin.distanceTo(l);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pi=class extends Ke{constructor(t,e,n,s,r,o,a,l,A){super(t,e,n,s,r,o,a,l,A),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends Ke{constructor(t,e,n=Pi,s,r,o,a=on,l=on,A,c=bs,h=1){if(c!==bs&&c!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:h};super(p,s,r,o,a,l,c,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},br=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ji=class i extends ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let A=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],p=[],f=[],C=0,E=[],g=n/2,d=0;Q(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(p,3)),this.setAttribute("uv",new te(f,2));function Q(){let I=new W,D=new W,T=0,G=(e-t)/n;for(let X=0;X<=r;X++){let M=[],w=X/r,b=w*(e-t)+t;for(let U=0;U<=s;U++){let Y=U/s,N=Y*l+a,V=Math.sin(N),K=Math.cos(N);D.x=b*V,D.y=-w*n+g,D.z=b*K,h.push(D.x,D.y,D.z),I.set(V,G,K).normalize(),p.push(I.x,I.y,I.z),f.push(Y,1-w),M.push(C++)}E.push(M)}for(let X=0;X<s;X++)for(let M=0;M<r;M++){let w=E[M][X],b=E[M+1][X],U=E[M+1][X+1],Y=E[M][X+1];(t>0||M!==0)&&(c.push(w,b,Y),T+=3),(e>0||M!==r-1)&&(c.push(b,U,Y),T+=3)}A.addGroup(d,T,0),d+=T}function v(I){let D=C,T=new Ut,G=new W,X=0,M=I===!0?t:e,w=I===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*w,0),p.push(0,w,0),f.push(.5,.5),C++;let b=C;for(let U=0;U<=s;U++){let N=U/s*l+a,V=Math.cos(N),K=Math.sin(N);G.x=M*K,G.y=g*w,G.z=M*V,h.push(G.x,G.y,G.z),p.push(0,w,0),T.x=V*.5+.5,T.y=K*.5*w+.5,f.push(T.x,T.y),C++}for(let U=0;U<s;U++){let Y=D+U,N=b+U;I===!0?c.push(N,N+1,Y):c.push(N+1,N,Y),X+=3}A.addGroup(d,X,I===!0?1:2),d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,A;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],p=n[s+1]-c,f=(o-c)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new he;for(let f=0;f<=t;f++){let C=f/t;s[f]=this.getTangentAt(C,new W)}r[0]=new W,o[0]=new W;let A=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=A&&(A=c,n.set(1,0,0)),h<=A&&(A=h,n.set(0,1,0)),p<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let C=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,C))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($t(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let C=1;C<=t;C++)r[C].applyMatrix4(l.makeRotationAxis(s[C],f*C)),o[C].crossVectors(s[C],r[C])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,f=A-this.aY;l=p*c-f*h+this.aX,A=p*h+f*c+this.aY}return n.set(l,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zo=class extends Tr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,A){s(o,a,A*(a-r),A*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,A,c,h){let p=(o-r)/A-(a-r)/(A+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+h)+(l-a)/h;p*=c,f*=c,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bo=new W,zA=new xc,VA=new xc,YA=new xc,En=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let A,c;this.closed||a>0?A=s[(a-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),A=bo);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,C=Math.pow(A.distanceToSquared(h),f),E=Math.pow(h.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(c),f);E<1e-4&&(E=1),C<1e-4&&(C=E),g<1e-4&&(g=E),zA.initNonuniformCatmullRom(A.x,h.x,p.x,c.x,C,E,g),VA.initNonuniformCatmullRom(A.y,h.y,p.y,c.y,C,E,g),YA.initNonuniformCatmullRom(A.z,h.z,p.z,c.z,C,E,g)}else this.curveType==="catmullrom"&&(zA.initCatmullRom(A.x,h.x,p.x,c.x,this.tension),VA.initCatmullRom(A.y,h.y,p.y,c.y,this.tension),YA.initCatmullRom(A.z,h.z,p.z,c.z,this.tension));return n.set(zA.calc(l),VA.calc(l),YA.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function bf(i,t){let e=1-i;return e*e*t}function Tf(i,t){return 2*(1-i)*i*t}function Df(i,t){return i*i*t}function mr(i,t,e,n){return bf(i,t)+Tf(i,e)+Df(i,n)}function Rf(i,t){let e=1-i;return e*e*e*t}function Uf(i,t){let e=1-i;return 3*e*e*i*t}function Ff(i,t){return 3*(1-i)*i*i*t}function Pf(i,t){return i*i*i*t}function Er(i,t,e,n,s){return Rf(i,t)+Uf(i,e)+Ff(i,n)+Pf(i,s)}var Vo=class extends Pn{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yo=class extends Pn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y),Er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Pn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Pn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Pn{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Pn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],A=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(bl(a,l.x,A.x,c.x,h.x),bl(a,l.y,A.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},Lf=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:En,CubicBezierCurve:Vo,CubicBezierCurve3:Yo,EllipseCurve:Tr,LineCurve:Wo,LineCurve3:Xo,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Dr,SplineCurve:Ko});var Rr=class i extends ie{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],A=[],c=1/e,h=new W,p=new Ut,f=new W,C=new W,E=new W,g=0,d=0;for(let Q=0;Q<=t.length-1;Q++)switch(Q){case 0:g=t[Q+1].x-t[Q].x,d=t[Q+1].y-t[Q].y,f.x=d*1,f.y=-g,f.z=d*0,E.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(E.x,E.y,E.z);break;default:g=t[Q+1].x-t[Q].x,d=t[Q+1].y-t[Q].y,f.x=d*1,f.y=-g,f.z=d*0,C.copy(f),f.x+=E.x,f.y+=E.y,f.z+=E.z,f.normalize(),l.push(f.x,f.y,f.z),E.copy(C)}for(let Q=0;Q<=e;Q++){let v=n+Q*c*s,I=Math.sin(v),D=Math.cos(v);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*I,h.y=t[T].y,h.z=t[T].x*D,o.push(h.x,h.y,h.z),p.x=Q/e,p.y=T/(t.length-1),a.push(p.x,p.y);let G=l[3*T+0]*I,X=l[3*T+1],M=l[3*T+0]*D;A.push(G,X,M)}}for(let Q=0;Q<e;Q++)for(let v=0;v<t.length-1;v++){let I=v+Q*t.length,D=I,T=I+t.length,G=I+t.length+1,X=I+1;r.push(D,T,X),r.push(G,X,T)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ke=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),A=a+1,c=l+1,h=t/a,p=e/l,f=[],C=[],E=[],g=[];for(let d=0;d<c;d++){let Q=d*p-o;for(let v=0;v<A;v++){let I=v*h-r;C.push(I,-Q,0),E.push(0,0,1),g.push(v/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let Q=0;Q<a;Q++){let v=Q+A*d,I=Q+A*(d+1),D=Q+1+A*(d+1),T=Q+1+A*d;f.push(v,I,T),f.push(I,D,T)}this.setIndex(f),this.setAttribute("position",new te(C,3)),this.setAttribute("normal",new te(E,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var en=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),A=0,c=[],h=new W,p=new W,f=[],C=[],E=[],g=[];for(let d=0;d<=n;d++){let Q=[],v=d/n,I=0;d===0&&o===0?I=.5/e:d===n&&l===Math.PI&&(I=-.5/e);for(let D=0;D<=e;D++){let T=D/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),C.push(h.x,h.y,h.z),p.copy(h).normalize(),E.push(p.x,p.y,p.z),g.push(T+I,1-v),Q.push(A++)}c.push(Q)}for(let d=0;d<n;d++)for(let Q=0;Q<e;Q++){let v=c[d][Q+1],I=c[d][Q],D=c[d+1][Q],T=c[d+1][Q+1];(d!==0||o>0)&&f.push(v,I,T),(d!==n-1||l<Math.PI)&&f.push(I,D,T)}this.setIndex(f),this.setAttribute("position",new te(C,3)),this.setAttribute("normal",new te(E,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $i=class i extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],A=[],c=new W,h=new W,p=new W;for(let f=0;f<=n;f++)for(let C=0;C<=s;C++){let E=C/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(E),h.y=(t+e*Math.cos(g))*Math.sin(E),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),c.x=t*Math.cos(E),c.y=t*Math.sin(E),p.subVectors(h,c).normalize(),l.push(p.x,p.y,p.z),A.push(C/s),A.push(f/n)}for(let f=1;f<=n;f++)for(let C=1;C<=s;C++){let E=(s+1)*f+C-1,g=(s+1)*(f-1)+C-1,d=(s+1)*(f-1)+C,Q=(s+1)*f+C;o.push(E,g,Q),o.push(g,d,Q)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ts=class i extends ie{constructor(t=new Dr(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,A=new Ut,c=new W,h=[],p=[],f=[],C=[];E(),this.setIndex(C),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(p,3)),this.setAttribute("uv",new te(f,2));function E(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),Q(),d()}function g(v){c=t.getPointAt(v/e,c);let I=o.normals[v],D=o.binormals[v];for(let T=0;T<=s;T++){let G=T/s*Math.PI*2,X=Math.sin(G),M=-Math.cos(G);l.x=M*I.x+X*D.x,l.y=M*I.y+X*D.y,l.z=M*I.z+X*D.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=e;v++)for(let I=1;I<=s;I++){let D=(s+1)*(v-1)+(I-1),T=(s+1)*v+(I-1),G=(s+1)*v+I,X=(s+1)*(v-1)+I;C.push(D,T,X),C.push(T,G,X)}}function Q(){for(let v=0;v<=e;v++)for(let I=0;I<=s;I++)A.x=v/e,A.y=I/s,f.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Lf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var bi=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var es=class extends Vn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bn=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qo=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function To(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Nf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jo=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:JA,endingEnd:JA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case KA:r=t,a=2*e-n;break;case qA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case KA:o=t,l=2*n-e;break;case qA:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let A=(n-e)*.5,c=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,C=(n-e)/(s-e),E=C*C,g=E*C,d=-p*g+2*p*E-p*C,Q=(1+p)*g+(-1.5-2*p)*E+(-.5+p)*C+1,v=(-1-f)*g+(1.5+f)*E+.5*C,I=f*g-f*E;for(let D=0;D!==a;++D)r[D]=d*o[c+D]+Q*o[A+D]+v*o[l+D]+I*o[h+D];return r}},$o=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=(n-e)/(s-e),h=1-c;for(let p=0;p!==a;++p)r[p]=o[A+p]*h+o[l+p]*c;return r}},ta=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Do}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Nf(s))for(let a=0,l=s.length;a!==l;++a){let A=s[a];if(isNaN(A)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,A=t[a],c=t[a+1];if(A!==c&&(a!==1||A!==t[0]))if(s)l=!0;else{let h=a*n,p=h-n,f=h+n;for(let C=0;C!==n;++C){let E=e[h+C];if(E!==e[p+C]||E!==e[f+C]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,A=0;A!==n;++A)e[l+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Lo;var Ti=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Br;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ea.prototype.ValueTypeName="color";var na=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};na.prototype.ValueTypeName="number";var ia=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),A=t*a;for(let c=A+a;A!==c;A+=4)Je.slerpFlat(r,0,o,A-a,o,A,l);return r}},Ur=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Cn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Br;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="vector";var Ro={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ra=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return A.push(c,h),this},this.removeHandler=function(c){let h=A.indexOf(c);return h!==-1&&A.splice(h,2),this},this.getHandler=function(c){for(let h=0,p=A.length;h<p;h+=2){let f=A[h],C=A[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return C}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wh=new ra,Os=class{constructor(t){this.manager=t!==void 0?t:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,oa=class extends Os{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ro.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=vs.get(o);h===void 0&&(h=[],vs.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Ds("img");function l(){c(),e&&e(this);let h=vs.get(this)||[];for(let p=0;p<h.length;p++){let f=h[p];f.onLoad&&f.onLoad(this)}vs.delete(this),r.manager.itemEnd(t)}function A(h){c(),s&&s(h),Ro.remove(`image:${t}`);let p=vs.get(this)||[];for(let f=0;f<p.length;f++){let C=p[f];C.onError&&C.onError(h)}vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ro.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Fr=class extends Os{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,o=new oa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Gs=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xn=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},WA=new he,Tl=new W,Dl=new W,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tl),Dl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dl),e.updateMatrixWorld(),WA.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(WA,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(WA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rl=new he,dr=new W,XA=new W,tc=class extends aa{constructor(){super(new ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),dr.setFromMatrixPosition(t.matrixWorld),n.position.copy(dr),XA.copy(n.position),XA.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(XA),n.updateMatrixWorld(),s.makeTranslation(-dr.x,-dr.y,-dr.z),Rl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl,n.coordinateSystem,n.reversedDepth)}},Ri=class extends Gs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Pr=class extends yr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ec=class extends aa{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nn=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new ec}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Aa=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _c="\\[\\]\\.:\\/",Of=new RegExp("["+_c+"]","g"),Mc="[^"+_c+"]",Gf="[^"+_c.replace("\\.","")+"]",kf=/((?:WC+[\/:])*)/.source.replace("WC",Mc),Hf=/(WCOD+)?/.source.replace("WCOD",Gf),zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),Vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),Yf=new RegExp("^"+kf+Hf+zf+Vf+"$"),Wf=["material","materials","bones","map"],nc=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(t){let e=Yf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===A){A=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=nc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rE=new Float32Array(1);var ks=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos($t(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lr=class extends Zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wc(i,t,e,n){let s=Xf(n);switch(e){case uc:return i*t;case Ws:return i*t/s.components*s.byteLength;case Ma:return i*t/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case wa:return i*t*2/s.components*s.byteLength;case fc:return i*t*3/s.components*s.byteLength;case qe:return i*t*4/s.components*s.byteLength;case Ia:return i*t*4/s.components*s.byteLength;case zr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:case Sa:return Math.max(i,16)*Math.max(t,8)/4;case ya:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ba:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qa:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xf(i){switch(i){case Yn:case Ac:return{byteLength:1,components:1};case Hs:case cc:case zs:return{byteLength:2,components:1};case xa:case _a:return{byteLength:2,components:4};case Pi:case Ca:case Wn:return{byteLength:4,components:1};case lc:case hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function td(i){let t=new WeakMap;function e(a,l){let A=a.array,c=a.usage,h=A.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,A,c),a.onUploadCallback();let f;if(A instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)f=i.HALF_FLOAT;else if(A instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)f=i.SHORT;else if(A instanceof Uint32Array)f=i.UNSIGNED_INT;else if(A instanceof Int32Array)f=i.INT;else if(A instanceof Int8Array)f=i.BYTE;else if(A instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:p,type:f,bytesPerElement:A.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,A){let c=l.array,h=l.updateRanges;if(i.bindBuffer(A,a),h.length===0)i.bufferSubData(A,0,c);else{h.sort((f,C)=>f.start-C.start);let p=0;for(let f=1;f<h.length;f++){let C=h[p],E=h[f];E.start<=C.start+C.count+1?C.count=Math.max(C.count,E.start+E.count-C.start):(++p,h[p]=E)}h.length=p+1;for(let f=0,C=h.length;f<C;f++){let E=h[f];i.bufferSubData(A,E.start*c.BYTES_PER_ELEMENT,c,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let A=t.get(a);if(A===void 0)t.set(a,e(a,l));else if(A.version<a.version){if(A.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,a,l),A.version=a.version}}return{get:s,remove:r,update:o}}var ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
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
#endif`,Ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cd=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,pd=`#ifdef USE_BUMPMAP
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yd=`vec3 transformedNormal = objectNormal;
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
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Td="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hd=`#ifdef USE_GRADIENTMAP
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
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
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
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qd=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jd=`PhysicalMaterial material;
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
#endif`,$d=`struct PhysicalMaterial {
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
}`,tp=`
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Op=`float getShadowMask() {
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
}`,Gp=`#ifdef USE_SKINNING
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
#endif`,Hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SPECULARMAP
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,vg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:ed,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:sd,alphatest_fragment:rd,alphatest_pars_fragment:od,aomap_fragment:ad,aomap_pars_fragment:Ad,batching_pars_vertex:cd,batching_vertex:ld,begin_vertex:hd,beginnormal_vertex:ud,bsdfs:fd,iridescence_fragment:dd,bumpmap_pars_fragment:pd,clipping_planes_fragment:gd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Bd,color_fragment:Cd,color_pars_fragment:xd,color_pars_vertex:_d,color_vertex:Md,common:wd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:yd,displacementmap_pars_vertex:vd,displacementmap_vertex:Qd,emissivemap_fragment:Sd,emissivemap_pars_fragment:bd,colorspace_fragment:Td,colorspace_pars_fragment:Dd,envmap_fragment:Rd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Fd,envmap_pars_vertex:Pd,envmap_physical_pars_fragment:Xd,envmap_vertex:Ld,fog_vertex:Nd,fog_pars_vertex:Od,fog_fragment:Gd,fog_pars_fragment:kd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:zd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Yd,lights_pars_begin:Wd,lights_toon_fragment:Jd,lights_toon_pars_fragment:Kd,lights_phong_fragment:qd,lights_phong_pars_fragment:Zd,lights_physical_fragment:jd,lights_physical_pars_fragment:$d,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:op,map_fragment:ap,map_pars_fragment:Ap,map_particle_fragment:cp,map_particle_pars_fragment:lp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:fp,morphcolor_vertex:dp,morphnormal_vertex:pp,morphtarget_pars_vertex:gp,morphtarget_vertex:mp,normal_fragment_begin:Ep,normal_fragment_maps:Bp,normal_pars_fragment:Cp,normal_pars_vertex:xp,normal_vertex:_p,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:yp,iridescence_pars_fragment:vp,opaque_fragment:Qp,packing:Sp,premultiplied_alpha_fragment:bp,project_vertex:Tp,dithering_fragment:Dp,dithering_pars_fragment:Rp,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Np,shadowmask_pars_fragment:Op,skinbase_vertex:Gp,skinning_pars_vertex:kp,skinning_vertex:Hp,skinnormal_vertex:zp,specularmap_fragment:Vp,specularmap_pars_fragment:Yp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:Jp,transmission_pars_fragment:Kp,uv_pars_fragment:qp,uv_pars_vertex:Zp,uv_vertex:jp,worldpos_vertex:$p,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:og,depth_frag:ag,distanceRGBA_vert:Ag,distanceRGBA_frag:cg,equirect_vert:lg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:fg,meshbasic_vert:dg,meshbasic_frag:pg,meshlambert_vert:gg,meshlambert_frag:mg,meshmatcap_vert:Eg,meshmatcap_frag:Bg,meshnormal_vert:Cg,meshnormal_frag:xg,meshphong_vert:_g,meshphong_frag:Mg,meshphysical_vert:wg,meshphysical_frag:Ig,meshtoon_vert:yg,meshtoon_frag:vg,points_vert:Qg,points_frag:Sg,shadow_vert:bg,shadow_frag:Tg,sprite_vert:Dg,sprite_frag:Rg},Dt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},ni={basic:{uniforms:Ze([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ze([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ze([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ze([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ze([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ze([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ze([Dt.points,Dt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ze([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ze([Dt.common,Dt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ze([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ze([Dt.sprite,Dt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Ze([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Ze([Dt.lights,Dt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ni.physical={uniforms:Ze([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var tA={r:0,b:0,g:0},os=new mn,Ug=new he;function Fg(i,t,e,n,s,r,o){let a=new Ot(0),l=r===!0?0:1,A,c,h=null,p=0,f=null;function C(v){let I=v.isScene===!0?v.background:null;return I&&I.isTexture&&(I=(v.backgroundBlurriness>0?e:t).get(I)),I}function E(v){let I=!1,D=C(v);D===null?d(a,l):D&&D.isColor&&(d(D,1),I=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||I)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,I){let D=C(I);D&&(D.isCubeTexture||D.mapping===Gr)?(c===void 0&&(c=new Zt(new Fn(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:rs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,G,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),os.copy(I.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),c.material.uniforms.envMap.value=D,c.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(os)),c.material.toneMapped=ne.getTransfer(D.colorSpace)!==le,(h!==D||p!==D.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=D,p=D.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):D&&D.isTexture&&(A===void 0&&(A=new Zt(new ke(2,2),new De({name:"BackgroundMaterial",uniforms:rs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(A)),A.material.uniforms.t2D.value=D,A.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,A.material.toneMapped=ne.getTransfer(D.colorSpace)!==le,D.matrixAutoUpdate===!0&&D.updateMatrix(),A.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||p!==D.version||f!==i.toneMapping)&&(A.material.needsUpdate=!0,h=D,p=D.version,f=i.toneMapping),A.layers.enableAll(),v.unshift(A,A.geometry,A.material,0,0,null))}function d(v,I){v.getRGB(tA,Cc(i)),n.buffers.color.setClear(tA.r,tA.g,tA.b,I,o)}function Q(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,I=1){a.set(v),l=I,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:E,addToRenderList:g,dispose:Q}}function Pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(w,b,U,Y,N){let V=!1,K=h(Y,U,b);r!==K&&(r=K,A(r.object)),V=f(w,Y,U,N),V&&C(w,Y,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,I(w,b,U,Y),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function A(w){return i.bindVertexArray(w)}function c(w){return i.deleteVertexArray(w)}function h(w,b,U){let Y=U.wireframe===!0,N=n[w.id];N===void 0&&(N={},n[w.id]=N);let V=N[b.id];V===void 0&&(V={},N[b.id]=V);let K=V[Y];return K===void 0&&(K=p(l()),V[Y]=K),K}function p(w){let b=[],U=[],Y=[];for(let N=0;N<e;N++)b[N]=0,U[N]=0,Y[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:U,attributeDivisors:Y,object:w,attributes:{},index:null}}function f(w,b,U,Y){let N=r.attributes,V=b.attributes,K=0,nt=U.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let ot=N[Z],ft=V[Z];if(ft===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor)),ot===void 0||ot.attribute!==ft||ft&&ot.data!==ft.data)return!0;K++}return r.attributesNum!==K||r.index!==Y}function C(w,b,U,Y){let N={},V=b.attributes,K=0,nt=U.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let ot=V[Z];ot===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor));let ft={};ft.attribute=ot,ot&&ot.data&&(ft.data=ot.data),N[Z]=ft,K++}r.attributes=N,r.attributesNum=K,r.index=Y}function E(){let w=r.newAttributes;for(let b=0,U=w.length;b<U;b++)w[b]=0}function g(w){d(w,0)}function d(w,b){let U=r.newAttributes,Y=r.enabledAttributes,N=r.attributeDivisors;U[w]=1,Y[w]===0&&(i.enableVertexAttribArray(w),Y[w]=1),N[w]!==b&&(i.vertexAttribDivisor(w,b),N[w]=b)}function Q(){let w=r.newAttributes,b=r.enabledAttributes;for(let U=0,Y=b.length;U<Y;U++)b[U]!==w[U]&&(i.disableVertexAttribArray(U),b[U]=0)}function v(w,b,U,Y,N,V,K){K===!0?i.vertexAttribIPointer(w,b,U,N,V):i.vertexAttribPointer(w,b,U,Y,N,V)}function I(w,b,U,Y){E();let N=Y.attributes,V=U.getAttributes(),K=b.defaultAttributeValues;for(let nt in V){let Z=V[nt];if(Z.location>=0){let J=N[nt];if(J===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),J!==void 0){let ot=J.normalized,ft=J.itemSize,xt=t.get(J);if(xt===void 0)continue;let Bt=xt.buffer,bt=xt.type,Tt=xt.bytesPerElement,ct=bt===i.INT||bt===i.UNSIGNED_INT||J.gpuType===Ca;if(J.isInterleavedBufferAttribute){let st=J.data,wt=st.stride,Qt=J.offset;if(st.isInstancedInterleavedBuffer){for(let vt=0;vt<Z.locationSize;vt++)d(Z.location+vt,st.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let vt=0;vt<Z.locationSize;vt++)g(Z.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let vt=0;vt<Z.locationSize;vt++)v(Z.location+vt,ft/Z.locationSize,bt,ot,wt*Tt,(Qt+ft/Z.locationSize*vt)*Tt,ct)}else{if(J.isInstancedBufferAttribute){for(let st=0;st<Z.locationSize;st++)d(Z.location+st,J.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let st=0;st<Z.locationSize;st++)g(Z.location+st);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let st=0;st<Z.locationSize;st++)v(Z.location+st,ft/Z.locationSize,bt,ot,ft*Tt,ft/Z.locationSize*st*Tt,ct)}}else if(K!==void 0){let ot=K[nt];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(Z.location,ot);break;case 3:i.vertexAttrib3fv(Z.location,ot);break;case 4:i.vertexAttrib4fv(Z.location,ot);break;default:i.vertexAttrib1fv(Z.location,ot)}}}}Q()}function D(){X();for(let w in n){let b=n[w];for(let U in b){let Y=b[U];for(let N in Y)c(Y[N].object),delete Y[N];delete b[U]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let b=n[w.id];for(let U in b){let Y=b[U];for(let N in Y)c(Y[N].object),delete Y[N];delete b[U]}delete n[w.id]}function G(w){for(let b in n){let U=n[b];if(U[w.id]===void 0)continue;let Y=U[w.id];for(let N in Y)c(Y[N].object),delete Y[N];delete U[w.id]}}function X(){M(),o=!0,r!==s&&(r=s,A(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:X,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:G,initAttributes:E,enableAttribute:g,disableUnusedAttributes:Q}}function Lg(i,t,e){let n;function s(A){n=A}function r(A,c){i.drawArrays(n,A,c),e.update(c,n,1)}function o(A,c,h){h!==0&&(i.drawArraysInstanced(n,A,c,h),e.update(c,n,h))}function a(A,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,c,0,h);let f=0;for(let C=0;C<h;C++)f+=c[C];e.update(f,n,1)}function l(A,c,h,p){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let C=0;C<A.length;C++)o(A[C],c[C],p[C]);else{f.multiDrawArraysInstancedWEBGL(n,A,0,c,0,p,0,h);let C=0;for(let E=0;E<h;E++)C+=c[E]*p[E];e.update(C,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let G=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(G){return!(G!==qe&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(G){let X=G===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(G!==Yn&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==Wn&&!X)}function l(G){if(G==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",c=l(A);c!==A&&(console.warn("THREE.WebGLRenderer:",A,"not supported, using",c,"instead."),A=c);let h=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),Q=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=C>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:C,maxTextureSize:E,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:Q,maxVaryings:v,maxFragmentUniforms:I,vertexTextures:D,maxSamples:T}}function Og(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Dn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let f=h.length!==0||p||n!==0||s;return s=p,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=c(h,p,0)},this.setState=function(h,p,f){let C=h.clippingPlanes,E=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||C===null||C.length===0||r&&!g)r?c(null):A();else{let Q=r?0:n,v=Q*4,I=d.clippingState||null;l.value=I,I=c(C,p,v,f);for(let D=0;D!==v;++D)I[D]=e[D];d.clippingState=I,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=Q}};function A(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(h,p,f,C){let E=h!==null?h.length:0,g=null;if(E!==0){if(g=l.value,C!==!0||g===null){let d=f+E*4,Q=p.matrixWorldInverse;a.getNormalMatrix(Q),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,I=f;v!==E;++v,I+=4)o.copy(h[v]).applyMatrix4(Q,a),o.normal.toArray(g,I),g[I+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,g}}function Gg(i){let t=new WeakMap;function e(o,a){return a===ma?o.mapping=is:a===Ea&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ma||a===Ea)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let A=new Ho(l.height);return A.fromEquirectangularTexture(i,o),t.set(o,A),o.addEventListener("dispose",s),e(A.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ks=4,Ih=[.125,.215,.35,.446,.526,.582],cs=20,Ic=new Pr,yh=new Ot,yc=null,vc=0,Qc=0,Sc=!1,As=(1+Math.sqrt(5))/2,Js=1/As,vh=[new W(-As,Js,0),new W(As,Js,0),new W(-Js,0,As),new W(Js,0,As),new W(0,As,-Js),new W(0,As,Js),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],kg=new W,iA=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=kg}=r;yc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,vc,Qc),this._renderer.xr.enabled=Sc,t.scissorTest=!1,eA(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:zs,format:qe,colorSpace:qi,depthBuffer:!1},s=Qh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(r)),this._blurMaterial=zg(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Ic)}_sceneToCubeUV(t,e,n,s,r){let l=new ye(90,1,e,n),A=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(yh),h.toneMapping=mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let E=new Ge({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),g=new Zt(new Fn,E),d=!1,Q=t.background;Q?Q.isColor&&(E.color.copy(Q),t.background=null,d=!0):(E.color.copy(yh),d=!0);for(let v=0;v<6;v++){let I=v%3;I===0?(l.up.set(0,A[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[v],r.y,r.z)):I===1?(l.up.set(0,0,A[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[v],r.z)):(l.up.set(0,A[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[v]));let D=this._cubeSize;eA(s,I*D,v>2?D:0,D,D),h.setRenderTarget(s),d&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=p,t.background=Q}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;eA(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ic)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vh[(s-r-1)%vh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,A=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Zt(this._lodPlanes[s],A),p=A.uniforms,f=this._sizeLods[n]-1,C=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),E=r/C,g=isFinite(r)?1+Math.floor(c*E):cs;g>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cs}`);let d=[],Q=0;for(let G=0;G<cs;++G){let X=G/E,M=Math.exp(-X*X/2);d.push(M),G===0?Q+=M:G<g&&(Q+=2*M)}for(let G=0;G<d.length;G++)d[G]=d[G]/Q;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=C,p.mipInt.value=v-n;let I=this._sizeLods[s],D=3*I*(s>v-Ks?s-v+Ks:0),T=4*(this._cubeSize-I);eA(e,D,T,3*I,2*I),l.setRenderTarget(e),l.render(h,Ic)}};function Hg(i){let t=[],e=[],n=[],s=i,r=i-Ks+1+Ih.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ks?l=Ih[o-i+Ks-1]:o===0&&(l=0),n.push(l);let A=1/(a-2),c=-A,h=1+A,p=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,C=6,E=3,g=2,d=1,Q=new Float32Array(E*C*f),v=new Float32Array(g*C*f),I=new Float32Array(d*C*f);for(let T=0;T<f;T++){let G=T%3*2/3-1,X=T>2?0:-1,M=[G,X,0,G+2/3,X,0,G+2/3,X+1,0,G,X,0,G+2/3,X+1,0,G,X+1,0];Q.set(M,E*C*T),v.set(p,g*C*T);let w=[T,T,T,T,T,T];I.set(w,d*C*T)}let D=new ie;D.setAttribute("position",new re(Q,E)),D.setAttribute("uv",new re(v,g)),D.setAttribute("faceIndex",new re(I,d)),t.push(D),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qh(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eA(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zg(i,t,e){let n=new Float32Array(cs),s=new W(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Sh(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function bh(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function Vg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,A=l===ma||l===Ea,c=l===is||l===ss;if(A||c){let h=t.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new iA(i)),h=A?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return A&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new iA(i)),h=A?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,A=6;for(let c=0;c<A;c++)a[c]!==void 0&&l++;return l===A}function r(a){let l=a.target;l.removeEventListener("dispose",r);let A=t.get(l);A!==void 0&&(t.delete(l),A.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&t.remove(p.index);for(let C in p.attributes)t.remove(p.attributes[C]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(h){let p=h.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function A(h){let p=[],f=h.index,C=h.attributes.position,E=0;if(f!==null){let Q=f.array;E=f.version;for(let v=0,I=Q.length;v<I;v+=3){let D=Q[v+0],T=Q[v+1],G=Q[v+2];p.push(D,T,T,G,G,D)}}else if(C!==void 0){let Q=C.array;E=C.version;for(let v=0,I=Q.length/3-1;v<I;v+=3){let D=v+0,T=v+1,G=v+2;p.push(D,T,T,G,G,D)}}else return;let g=new(Bc(p)?Ir:wr)(p,1);g.version=E;let d=r.get(h);d&&t.remove(d),r.set(h,g)}function c(h){let p=r.get(h);if(p){let f=h.index;f!==null&&p.version<f.version&&A(h)}else A(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function Xg(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function A(p,f,C){C!==0&&(i.drawElementsInstanced(n,f,r,p*o,C),e.update(f,n,C))}function c(p,f,C){if(C===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,C);let g=0;for(let d=0;d<C;d++)g+=f[d];e.update(g,n,1)}function h(p,f,C,E){if(C===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)A(p[d]/o,f[d],E[d]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,E,0,C);let d=0;for(let Q=0;Q<C;Q++)d+=f[Q]*E[Q];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=A,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kg(i,t,e){let n=new WeakMap,s=new ce;function r(o,a,l){let A=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,p=n.get(a);if(p===void 0||p.count!==h){let M=function(){G.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,C=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],Q=a.morphAttributes.color||[],v=0;f===!0&&(v=1),C===!0&&(v=2),E===!0&&(v=3);let I=a.attributes.position.count*v,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let T=new Float32Array(I*D*4*h),G=new _r(T,I,D,h);G.type=Wn,G.needsUpdate=!0;let X=v*4;for(let w=0;w<h;w++){let b=g[w],U=d[w],Y=Q[w],N=I*D*4*w;for(let V=0;V<b.count;V++){let K=V*X;f===!0&&(s.fromBufferAttribute(b,V),T[N+K+0]=s.x,T[N+K+1]=s.y,T[N+K+2]=s.z,T[N+K+3]=0),C===!0&&(s.fromBufferAttribute(U,V),T[N+K+4]=s.x,T[N+K+5]=s.y,T[N+K+6]=s.z,T[N+K+7]=0),E===!0&&(s.fromBufferAttribute(Y,V),T[N+K+8]=s.x,T[N+K+9]=s.y,T[N+K+10]=s.z,T[N+K+11]=Y.itemSize===4?s.w:1)}}p={count:h,texture:G,size:new Ut(I,D)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let E=0;E<A.length;E++)f+=A[E];let C=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",C),l.getUniforms().setValue(i,"morphTargetInfluences",A)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function qg(i,t,e,n){let s=new WeakMap;function r(l){let A=n.render.frame,c=l.geometry,h=t.get(l,c);if(s.get(h)!==A&&(t.update(h),s.set(h,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,A))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==A&&(p.update(),s.set(p,A))}return h}function o(){s=new WeakMap}function a(l){let A=l.target;A.removeEventListener("dispose",a),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:r,dispose:o}}var Kh=new Ke,Th=new Sr(1,1),qh=new _r,Zh=new Go,jh=new vr,Dh=[],Rh=[],Uh=new Float32Array(16),Fh=new Float32Array(9),Ph=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dh[s];if(r===void 0&&(r=new Float32Array(s),Dh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rA(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function e0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Fe(e,n)}}function n0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),Fe(e,n)}}function i0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Uh.set(n),i.uniformMatrix4fv(this.addr,!1,Uh),Fe(e,n)}}function s0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function A0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function u0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Th.compareFunction=pc,r=Th):r=Kh,e.setTexture2D(t||r,s)}function f0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zh,s)}function d0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jh,s)}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qh,s)}function g0(i){switch(i){case 5126:return Zg;case 35664:return jg;case 35665:return $g;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return A0;case 36294:return c0;case 36295:return l0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return p0}}function m0(i,t){i.uniform1fv(this.addr,t)}function E0(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function B0(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function C0(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function x0(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _0(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M0(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w0(i,t){i.uniform1iv(this.addr,t)}function I0(i,t){i.uniform2iv(this.addr,t)}function y0(i,t){i.uniform3iv(this.addr,t)}function v0(i,t){i.uniform4iv(this.addr,t)}function Q0(i,t){i.uniform1uiv(this.addr,t)}function S0(i,t){i.uniform2uiv(this.addr,t)}function b0(i,t){i.uniform3uiv(this.addr,t)}function T0(i,t){i.uniform4uiv(this.addr,t)}function D0(i,t,e){let n=this.cache,s=t.length,r=rA(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kh,r[o])}function R0(i,t,e){let n=this.cache,s=t.length,r=rA(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zh,r[o])}function U0(i,t,e){let n=this.cache,s=t.length,r=rA(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jh,r[o])}function F0(i,t,e){let n=this.cache,s=t.length,r=rA(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qh,r[o])}function P0(i){switch(i){case 5126:return m0;case 35664:return E0;case 35665:return B0;case 35666:return C0;case 35674:return x0;case 35675:return _0;case 35676:return M0;case 5124:case 35670:return w0;case 35667:case 35671:return I0;case 35668:case 35672:return y0;case 35669:case 35673:return v0;case 5125:return Q0;case 36294:return S0;case 36295:return b0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return F0}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g0(e.type)}},Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P0(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Lh(i,t){i.seq.push(t),i.map[t.id]=t}function L0(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),o=bc.lastIndex,a=r[1],l=r[2]==="]",A=r[3];if(l&&(a=a|0),A===void 0||A==="["&&o+2===s){Lh(e,A===void 0?new Tc(a,i,t):new Dc(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Rc(a),Lh(e,h)),e=h}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);L0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N0=37297,O0=0;function G0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Oh=new qt;function k0(i){ne._getMatrix(Oh,ne.workingColorSpace,i);let t=`mat3( ${Oh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+G0(i.getShaderSource(t),a)}else return r}function H0(i,t){let e=k0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z0(i,t){let e;switch(t){case nh:e="Linear";break;case ih:e="Reinhard";break;case sh:e="Cineon";break;case rh:e="ACESFilmic";break;case ah:e="AgX";break;case Ah:e="Neutral";break;case oh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nA=new W;function V0(){ne.getLuminanceCoefficients(nA);let i=nA.x.toFixed(4),t=nA.y.toFixed(4),e=nA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function W0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Jr(i){return i!==""}function kh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(J0,q0)}var K0=new Map;function q0(i,t){let e=ee[t];if(e===void 0){let n=K0.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uc(e)}var Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(Z0,j0)}function j0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ca?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function tm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function em(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ss&&(t="ENVMAP_MODE_REFRACTION"),t}function nm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Or:t="ENVMAP_BLENDING_MULTIPLY";break;case th:t="ENVMAP_BLENDING_MIX";break;case eh:t="ENVMAP_BLENDING_ADD";break}return t}function im(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$0(e),A=tm(e),c=em(e),h=nm(e),p=im(e),f=Y0(e),C=W0(r),E=s.createProgram(),g,d,Q=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,C].filter(Jr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,C].filter(Jr).join(`
`),d.length>0&&(d+=`
`)):(g=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,C,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),d=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,C,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ee.tonemapping_pars_fragment:"",e.toneMapping!==mi?z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,H0("linearToOutputTexel",e.outputColorSpace),V0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),o=Uc(o),o=kh(o,e),o=Hh(o,e),a=Uc(a),a=kh(a,e),a=Hh(a,e),o=zh(o),a=zh(a),e.isRawShaderMaterial!==!0&&(Q=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=Q+g+o,I=Q+d+a,D=Nh(s,s.VERTEX_SHADER,v),T=Nh(s,s.FRAGMENT_SHADER,I);s.attachShader(E,D),s.attachShader(E,T),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function G(b){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(E)||"",Y=s.getShaderInfoLog(D)||"",N=s.getShaderInfoLog(T)||"",V=U.trim(),K=Y.trim(),nt=N.trim(),Z=!0,J=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,D,T);else{let ot=Gh(s,D,"vertex"),ft=Gh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+V+`
`+ot+`
`+ft)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(K===""||nt==="")&&(J=!1);J&&(b.diagnostics={runnable:Z,programLog:V,vertexShader:{log:K,prefix:g},fragmentShader:{log:nt,prefix:d}})}s.deleteShader(D),s.deleteShader(T),X=new qs(s,E),M=X0(s,E)}let X;this.getUniforms=function(){return X===void 0&&G(this),X};let M;this.getAttributes=function(){return M===void 0&&G(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(E,N0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O0++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=T,this}var rm=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=rm++,this.code=t,this.usedTimes=0}};function om(i,t,e,n,s,r,o){let a=new Mr,l=new Fc,A=new Set,c=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,C={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return A.add(M),M===0?"uv":`uv${M}`}function g(M,w,b,U,Y){let N=U.fog,V=Y.geometry,K=M.isMeshStandardMaterial?U.environment:null,nt=(M.isMeshStandardMaterial?e:t).get(M.envMap||K),Z=nt&&nt.mapping===Gr?nt.image.height:null,J=C[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=ot!==void 0?ot.length:0,xt=0;V.morphAttributes.position!==void 0&&(xt=1),V.morphAttributes.normal!==void 0&&(xt=2),V.morphAttributes.color!==void 0&&(xt=3);let Bt,bt,Tt,ct;if(J){let Yt=ni[J];Bt=Yt.vertexShader,bt=Yt.fragmentShader}else Bt=M.vertexShader,bt=M.fragmentShader,l.update(M),Tt=l.getVertexShaderID(M),ct=l.getFragmentShaderID(M);let st=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Qt=Y.isInstancedMesh===!0,vt=Y.isBatchedMesh===!0,St=!!M.map,jt=!!M.matcap,k=!!nt,zt=!!M.aoMap,kt=!!M.lightMap,j=!!M.bumpMap,at=!!M.normalMap,Mt=!!M.displacementMap,mt=!!M.emissiveMap,_t=!!M.metalnessMap,Lt=!!M.roughnessMap,Nt=M.anisotropy>0,m=M.clearcoat>0,u=M.dispersion>0,_=M.iridescence>0,S=M.sheen>0,R=M.transmission>0,B=Nt&&!!M.anisotropyMap,F=m&&!!M.clearcoatMap,O=m&&!!M.clearcoatNormalMap,H=m&&!!M.clearcoatRoughnessMap,z=_&&!!M.iridescenceMap,tt=_&&!!M.iridescenceThicknessMap,lt=S&&!!M.sheenColorMap,q=S&&!!M.sheenRoughnessMap,rt=!!M.specularMap,$=!!M.specularColorMap,pt=!!M.specularIntensityMap,L=R&&!!M.transmissionMap,At=R&&!!M.thicknessMap,dt=!!M.gradientMap,Et=!!M.alphaMap,Ct=M.alphaTest>0,gt=!!M.alphaHash,yt=!!M.extensions,Ht=mi;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let Kt={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Bt,fragmentShader:bt,defines:M.defines,customVertexShaderID:Tt,customFragmentShaderID:ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:vt,batchingColor:vt&&Y._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&Y.instanceColor!==null,instancingMorph:Qt&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:qi,alphaToCoverage:!!M.alphaToCoverage,map:St,matcap:jt,envMap:k,envMapMode:k&&nt.mapping,envMapCubeUVHeight:Z,aoMap:zt,lightMap:kt,bumpMap:j,normalMap:at,displacementMap:p&&Mt,emissiveMap:mt,normalMapObjectSpace:at&&M.normalMapType===uh,normalMapTangentSpace:at&&M.normalMapType===Xr,metalnessMap:_t,roughnessMap:Lt,anisotropy:Nt,anisotropyMap:B,clearcoat:m,clearcoatMap:F,clearcoatNormalMap:O,clearcoatRoughnessMap:H,dispersion:u,iridescence:_,iridescenceMap:z,iridescenceThicknessMap:tt,sheen:S,sheenColorMap:lt,sheenRoughnessMap:q,specularMap:rt,specularColorMap:$,specularIntensityMap:pt,transmission:R,transmissionMap:L,thicknessMap:At,gradientMap:dt,opaque:M.transparent===!1&&M.blending===Ki&&M.alphaToCoverage===!1,alphaMap:Et,alphaTest:Ct,alphaHash:gt,combine:M.combine,mapUv:St&&E(M.map.channel),aoMapUv:zt&&E(M.aoMap.channel),lightMapUv:kt&&E(M.lightMap.channel),bumpMapUv:j&&E(M.bumpMap.channel),normalMapUv:at&&E(M.normalMap.channel),displacementMapUv:Mt&&E(M.displacementMap.channel),emissiveMapUv:mt&&E(M.emissiveMap.channel),metalnessMapUv:_t&&E(M.metalnessMap.channel),roughnessMapUv:Lt&&E(M.roughnessMap.channel),anisotropyMapUv:B&&E(M.anisotropyMap.channel),clearcoatMapUv:F&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:O&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&E(M.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:q&&E(M.sheenRoughnessMap.channel),specularMapUv:rt&&E(M.specularMap.channel),specularColorMapUv:$&&E(M.specularColorMap.channel),specularIntensityMapUv:pt&&E(M.specularIntensityMap.channel),transmissionMapUv:L&&E(M.transmissionMap.channel),thicknessMapUv:At&&E(M.thicknessMap.channel),alphaMapUv:Et&&E(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(at||Nt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!V.attributes.uv&&(St||Et),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:wt,skinning:Y.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:St&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:mt&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fe,flipSided:M.side===Re,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:yt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&M.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Kt.vertexUv1s=A.has(1),Kt.vertexUv2s=A.has(2),Kt.vertexUv3s=A.has(3),A.clear(),Kt}function d(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let b in M.defines)w.push(b),w.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(Q(w,M),v(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function Q(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function I(M){let w=C[M.type],b;if(w){let U=ni[w];b=Mh.clone(U.uniforms)}else b=M.uniforms;return b}function D(M,w){let b;for(let U=0,Y=c.length;U<Y;U++){let N=c[U];if(N.cacheKey===w){b=N,++b.usedTimes;break}}return b===void 0&&(b=new sm(i,w,M,r),c.push(b)),b}function T(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),M.destroy()}}function G(M){l.remove(M)}function X(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:I,acquireProgram:D,releaseProgram:T,releaseShaderCache:G,programs:c,dispose:X}}function am(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,p,f,C,E,g){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:C,renderOrder:h.renderOrder,z:E,group:g},i[t]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=C,d.renderOrder=h.renderOrder,d.z=E,d.group=g),t++,d}function a(h,p,f,C,E,g){let d=o(h,p,f,C,E,g);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(h,p,f,C,E,g){let d=o(h,p,f,C,E,g);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function A(h,p){e.length>1&&e.sort(h||Am),n.length>1&&n.sort(p||Yh),s.length>1&&s.sort(p||Yh)}function c(){for(let h=t,p=i.length;h<p;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:A}}function cm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wh,i.set(n,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function lm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Ot};break;case"SpotLight":e={position:new W,direction:new W,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function hm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var um=0;function fm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dm(i){let t=new lm,e=hm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let A=0;A<9;A++)n.probe.push(new W);let s=new W,r=new he,o=new he;function a(A){let c=0,h=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,C=0,E=0,g=0,d=0,Q=0,v=0,I=0,D=0,T=0,G=0;A.sort(fm);for(let M=0,w=A.length;M<w;M++){let b=A[M],U=b.color,Y=b.intensity,N=b.distance,V=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)c+=U.r*Y,h+=U.g*Y,p+=U.b*Y;else if(b.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(b.sh.coefficients[K],Y);G++}else if(b.isDirectionalLight){let K=t.get(b);if(K.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let nt=b.shadow,Z=e.get(b);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=b.shadow.matrix,Q++}n.directional[f]=K,f++}else if(b.isSpotLight){let K=t.get(b);K.position.setFromMatrixPosition(b.matrixWorld),K.color.copy(U).multiplyScalar(Y),K.distance=N,K.coneCos=Math.cos(b.angle),K.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),K.decay=b.decay,n.spot[E]=K;let nt=b.shadow;if(b.map&&(n.spotLightMap[D]=b.map,D++,nt.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[E]=nt.matrix,b.castShadow){let Z=e.get(b);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,n.spotShadow[E]=Z,n.spotShadowMap[E]=V,I++}E++}else if(b.isRectAreaLight){let K=t.get(b);K.color.copy(U).multiplyScalar(Y),K.halfWidth.set(b.width*.5,0,0),K.halfHeight.set(0,b.height*.5,0),n.rectArea[g]=K,g++}else if(b.isPointLight){let K=t.get(b);if(K.color.copy(b.color).multiplyScalar(b.intensity),K.distance=b.distance,K.decay=b.decay,b.castShadow){let nt=b.shadow,Z=e.get(b);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,Z.shadowCameraNear=nt.camera.near,Z.shadowCameraFar=nt.camera.far,n.pointShadow[C]=Z,n.pointShadowMap[C]=V,n.pointShadowMatrix[C]=b.shadow.matrix,v++}n.point[C]=K,C++}else if(b.isHemisphereLight){let K=t.get(b);K.skyColor.copy(b.color).multiplyScalar(Y),K.groundColor.copy(b.groundColor).multiplyScalar(Y),n.hemi[d]=K,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=p;let X=n.hash;(X.directionalLength!==f||X.pointLength!==C||X.spotLength!==E||X.rectAreaLength!==g||X.hemiLength!==d||X.numDirectionalShadows!==Q||X.numPointShadows!==v||X.numSpotShadows!==I||X.numSpotMaps!==D||X.numLightProbes!==G)&&(n.directional.length=f,n.spot.length=E,n.rectArea.length=g,n.point.length=C,n.hemi.length=d,n.directionalShadow.length=Q,n.directionalShadowMap.length=Q,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=I,n.spotShadowMap.length=I,n.directionalShadowMatrix.length=Q,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=I+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=G,X.directionalLength=f,X.pointLength=C,X.spotLength=E,X.rectAreaLength=g,X.hemiLength=d,X.numDirectionalShadows=Q,X.numPointShadows=v,X.numSpotShadows=I,X.numSpotMaps=D,X.numLightProbes=G,n.version=um++)}function l(A,c){let h=0,p=0,f=0,C=0,E=0,g=c.matrixWorldInverse;for(let d=0,Q=A.length;d<Q;d++){let v=A[d];if(v.isDirectionalLight){let I=n.directional[h];I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),h++}else if(v.isSpotLight){let I=n.spot[f];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let I=n.rectArea[C];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),C++}else if(v.isPointLight){let I=n.point[p];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let I=n.hemi[E];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(g),E++}}}return{setup:a,setupView:l,state:n}}function Xh(i){let t=new dm(i),e=[],n=[];function s(c){A.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let A={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:A,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function pm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xh(i),t.set(s,[a])):r>=o.length?(a=new Xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mm=`uniform sampler2D shadow_pass;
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
}`;function Em(i,t,e){let n=new Ls,s=new Ut,r=new Ut,o=new ce,a=new qo({depthPacking:hh}),l=new Zo,A={},c=e.maxTextureSize,h={[ui]:Re,[Re]:ui,[fe]:fe},p=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:gm,fragmentShader:mm}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let C=new ie;C.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Zt(C,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let d=this.type;this.render=function(T,G,X){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),U=i.state;U.setBlending(gi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let Y=d!==ti&&this.type===ti,N=d===ti&&this.type!==ti;for(let V=0,K=T.length;V<K;V++){let nt=T[V],Z=nt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let J=Z.getFrameExtents();if(s.multiply(J),r.copy(Z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,Z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,Z.mapSize.y=r.y)),Z.map===null||Y===!0||N===!0){let ft=this.type!==ti?{minFilter:on,magFilter:on}:{};Z.map!==null&&Z.map.dispose(),Z.map=new jn(s.x,s.y,ft),Z.map.texture.name=nt.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let ot=Z.getViewportCount();for(let ft=0;ft<ot;ft++){let xt=Z.getViewport(ft);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),U.viewport(o),Z.updateMatrices(nt,ft),n=Z.getFrustum(),I(G,X,Z.camera,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===ti&&Q(Z,X),Z.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(M,w,b)};function Q(T,G){let X=t.update(E);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new jn(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(G,null,X,p,E,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(G,null,X,f,E,null)}function v(T,G,X,M){let w=null,b=X.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)w=b;else if(w=X.isPointLight===!0?l:a,i.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let U=w.uuid,Y=G.uuid,N=A[U];N===void 0&&(N={},A[U]=N);let V=N[Y];V===void 0&&(V=w.clone(),N[Y]=V,G.addEventListener("dispose",D)),w=V}if(w.visible=G.visible,w.wireframe=G.wireframe,M===ti?w.side=G.shadowSide!==null?G.shadowSide:G.side:w.side=G.shadowSide!==null?G.shadowSide:h[G.side],w.alphaMap=G.alphaMap,w.alphaTest=G.alphaToCoverage===!0?.5:G.alphaTest,w.map=G.map,w.clipShadows=G.clipShadows,w.clippingPlanes=G.clippingPlanes,w.clipIntersection=G.clipIntersection,w.displacementMap=G.displacementMap,w.displacementScale=G.displacementScale,w.displacementBias=G.displacementBias,w.wireframeLinewidth=G.wireframeLinewidth,w.linewidth=G.linewidth,X.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=i.properties.get(w);U.light=X}return w}function I(T,G,X,M,w){if(T.visible===!1)return;if(T.layers.test(G.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===ti)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld);let Y=t.update(T),N=T.material;if(Array.isArray(N)){let V=Y.groups;for(let K=0,nt=V.length;K<nt;K++){let Z=V[K],J=N[Z.materialIndex];if(J&&J.visible){let ot=v(T,J,M,w);T.onBeforeShadow(i,T,G,X,Y,ot,Z),i.renderBufferDirect(X,null,Y,ot,T,Z),T.onAfterShadow(i,T,G,X,Y,ot,Z)}}}else if(N.visible){let V=v(T,N,M,w);T.onBeforeShadow(i,T,G,X,Y,V,null),i.renderBufferDirect(X,null,Y,V,T,null),T.onAfterShadow(i,T,G,X,Y,V,null)}}let U=T.children;for(let Y=0,N=U.length;Y<N;Y++)I(U[Y],G,X,M,w)}function D(T){T.target.removeEventListener("dispose",D);for(let X in A){let M=A[X],w=T.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var Bm={[la]:ha,[ua]:pa,[fa]:ga,[fi]:da,[ha]:la,[pa]:ua,[ga]:fa,[da]:fi};function Cm(i,t){function e(){let L=!1,At=new ce,dt=null,Et=new ce(0,0,0,0);return{setMask:function(Ct){dt!==Ct&&!L&&(i.colorMask(Ct,Ct,Ct,Ct),dt=Ct)},setLocked:function(Ct){L=Ct},setClear:function(Ct,gt,yt,Ht,Kt){Kt===!0&&(Ct*=Ht,gt*=Ht,yt*=Ht),At.set(Ct,gt,yt,Ht),Et.equals(At)===!1&&(i.clearColor(Ct,gt,yt,Ht),Et.copy(At))},reset:function(){L=!1,dt=null,Et.set(-1,0,0,0)}}}function n(){let L=!1,At=!1,dt=null,Et=null,Ct=null;return{setReversed:function(gt){if(At!==gt){let yt=t.get("EXT_clip_control");gt?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),At=gt;let Ht=Ct;Ct=null,this.setClear(Ht)}},getReversed:function(){return At},setTest:function(gt){gt?st(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(gt){dt!==gt&&!L&&(i.depthMask(gt),dt=gt)},setFunc:function(gt){if(At&&(gt=Bm[gt]),Et!==gt){switch(gt){case la:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case fi:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=gt}},setLocked:function(gt){L=gt},setClear:function(gt){Ct!==gt&&(At&&(gt=1-gt),i.clearDepth(gt),Ct=gt)},reset:function(){L=!1,dt=null,Et=null,Ct=null,At=!1}}}function s(){let L=!1,At=null,dt=null,Et=null,Ct=null,gt=null,yt=null,Ht=null,Kt=null;return{setTest:function(Yt){L||(Yt?st(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Yt){At!==Yt&&!L&&(i.stencilMask(Yt),At=Yt)},setFunc:function(Yt,Ye,Be){(dt!==Yt||Et!==Ye||Ct!==Be)&&(i.stencilFunc(Yt,Ye,Be),dt=Yt,Et=Ye,Ct=Be)},setOp:function(Yt,Ye,Be){(gt!==Yt||yt!==Ye||Ht!==Be)&&(i.stencilOp(Yt,Ye,Be),gt=Yt,yt=Ye,Ht=Be)},setLocked:function(Yt){L=Yt},setClear:function(Yt){Kt!==Yt&&(i.clearStencil(Yt),Kt=Yt)},reset:function(){L=!1,At=null,dt=null,Et=null,Ct=null,gt=null,yt=null,Ht=null,Kt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,A=new WeakMap,c={},h={},p=new WeakMap,f=[],C=null,E=!1,g=null,d=null,Q=null,v=null,I=null,D=null,T=null,G=new Ot(0,0,0),X=0,M=!1,w=null,b=null,U=null,Y=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,nt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=nt>=1):Z.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=nt>=2);let J=null,ot={},ft=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Bt=new ce().fromArray(ft),bt=new ce().fromArray(xt);function Tt(L,At,dt,Et){let Ct=new Uint8Array(4),gt=i.createTexture();i.bindTexture(L,gt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<dt;yt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(At+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return gt}let ct={};ct[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(fi),j(!1),at(ic),st(i.CULL_FACE),zt(gi);function st(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function wt(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function Qt(L,At){return h[L]!==At?(i.bindFramebuffer(L,At),h[L]=At,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function vt(L,At){let dt=f,Et=!1;if(L){dt=p.get(At),dt===void 0&&(dt=[],p.set(At,dt));let Ct=L.textures;if(dt.length!==Ct.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,yt=Ct.length;gt<yt;gt++)dt[gt]=i.COLOR_ATTACHMENT0+gt;dt.length=Ct.length,Et=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(dt)}function St(L){return C!==L?(i.useProgram(L),C=L,!0):!1}let jt={[Si]:i.FUNC_ADD,[Ll]:i.FUNC_SUBTRACT,[Nl]:i.FUNC_REVERSE_SUBTRACT};jt[Ol]=i.MIN,jt[Gl]=i.MAX;let k={[kl]:i.ZERO,[Hl]:i.ONE,[zl]:i.SRC_COLOR,[Uo]:i.SRC_ALPHA,[Kl]:i.SRC_ALPHA_SATURATE,[Xl]:i.DST_COLOR,[Yl]:i.DST_ALPHA,[Vl]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[Jl]:i.ONE_MINUS_DST_COLOR,[Wl]:i.ONE_MINUS_DST_ALPHA,[ql]:i.CONSTANT_COLOR,[Zl]:i.ONE_MINUS_CONSTANT_COLOR,[jl]:i.CONSTANT_ALPHA,[$l]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(L,At,dt,Et,Ct,gt,yt,Ht,Kt,Yt){if(L===gi){E===!0&&(wt(i.BLEND),E=!1);return}if(E===!1&&(st(i.BLEND),E=!0),L!==Pl){if(L!==g||Yt!==M){if((d!==Si||I!==Si)&&(i.blendEquation(i.FUNC_ADD),d=Si,I=Si),Yt)switch(L){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}Q=null,v=null,D=null,T=null,G.set(0,0,0),X=0,g=L,M=Yt}return}Ct=Ct||At,gt=gt||dt,yt=yt||Et,(At!==d||Ct!==I)&&(i.blendEquationSeparate(jt[At],jt[Ct]),d=At,I=Ct),(dt!==Q||Et!==v||gt!==D||yt!==T)&&(i.blendFuncSeparate(k[dt],k[Et],k[gt],k[yt]),Q=dt,v=Et,D=gt,T=yt),(Ht.equals(G)===!1||Kt!==X)&&(i.blendColor(Ht.r,Ht.g,Ht.b,Kt),G.copy(Ht),X=Kt),g=L,M=!1}function kt(L,At){L.side===fe?wt(i.CULL_FACE):st(i.CULL_FACE);let dt=L.side===Re;At&&(dt=!dt),j(dt),L.blending===Ki&&L.transparent===!1?zt(gi):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Et=L.stencilWrite;a.setTest(Et),Et&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),mt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(L){w!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),w=L)}function at(L){L!==Ul?(st(i.CULL_FACE),L!==b&&(L===ic?i.cullFace(i.BACK):L===Fl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),b=L}function Mt(L){L!==U&&(K&&i.lineWidth(L),U=L)}function mt(L,At,dt){L?(st(i.POLYGON_OFFSET_FILL),(Y!==At||N!==dt)&&(i.polygonOffset(At,dt),Y=At,N=dt)):wt(i.POLYGON_OFFSET_FILL)}function _t(L){L?st(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function Lt(L){L===void 0&&(L=i.TEXTURE0+V-1),J!==L&&(i.activeTexture(L),J=L)}function Nt(L,At,dt){dt===void 0&&(J===null?dt=i.TEXTURE0+V-1:dt=J);let Et=ot[dt];Et===void 0&&(Et={type:void 0,texture:void 0},ot[dt]=Et),(Et.type!==L||Et.texture!==At)&&(J!==dt&&(i.activeTexture(dt),J=dt),i.bindTexture(L,At||ct[L]),Et.type=L,Et.texture=At)}function m(){let L=ot[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function u(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function S(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function R(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function F(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(L){Bt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Bt.copy(L))}function q(L){bt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),bt.copy(L))}function rt(L,At){let dt=A.get(At);dt===void 0&&(dt=new WeakMap,A.set(At,dt));let Et=dt.get(L);Et===void 0&&(Et=i.getUniformBlockIndex(At,L.name),dt.set(L,Et))}function $(L,At){let Et=A.get(At).get(L);l.get(At)!==Et&&(i.uniformBlockBinding(At,Et,L.__bindingPointIndex),l.set(At,Et))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},J=null,ot={},h={},p=new WeakMap,f=[],C=null,E=!1,g=null,d=null,Q=null,v=null,I=null,D=null,T=null,G=new Ot(0,0,0),X=0,M=!1,w=null,b=null,U=null,Y=null,N=null,Bt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:wt,bindFramebuffer:Qt,drawBuffers:vt,useProgram:St,setBlending:zt,setMaterial:kt,setFlipSided:j,setCullFace:at,setLineWidth:Mt,setPolygonOffset:mt,setScissorTest:_t,activeTexture:Lt,bindTexture:Nt,unbindTexture:m,compressedTexImage2D:u,compressedTexImage3D:_,texImage2D:z,texImage3D:tt,updateUBOMapping:rt,uniformBlockBinding:$,texStorage2D:O,texStorage3D:H,texSubImage2D:S,texSubImage3D:R,compressedTexSubImage2D:B,compressedTexSubImage3D:F,scissor:lt,viewport:q,reset:pt}}function xm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new Ut,c=new WeakMap,h,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(m,u){return f?new OffscreenCanvas(m,u):Ds("canvas")}function E(m,u,_){let S=1,R=Nt(m);if((R.width>_||R.height>_)&&(S=_/Math.max(R.width,R.height)),S<1)if(typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&m instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&m instanceof ImageBitmap||typeof VideoFrame<"u"&&m instanceof VideoFrame){let B=Math.floor(S*R.width),F=Math.floor(S*R.height);h===void 0&&(h=C(B,F));let O=u?C(B,F):h;return O.width=B,O.height=F,O.getContext("2d").drawImage(m,0,0,B,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+B+"x"+F+")."),O}else return"data"in m&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),m;return m}function g(m){return m.generateMipmaps}function d(m){i.generateMipmap(m)}function Q(m){return m.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:m.isWebGL3DRenderTarget?i.TEXTURE_3D:m.isWebGLArrayRenderTarget||m.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(m,u,_,S,R=!1){if(m!==null){if(i[m]!==void 0)return i[m];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+m+"'")}let B=u;if(u===i.RED&&(_===i.FLOAT&&(B=i.R32F),_===i.HALF_FLOAT&&(B=i.R16F),_===i.UNSIGNED_BYTE&&(B=i.R8)),u===i.RED_INTEGER&&(_===i.UNSIGNED_BYTE&&(B=i.R8UI),_===i.UNSIGNED_SHORT&&(B=i.R16UI),_===i.UNSIGNED_INT&&(B=i.R32UI),_===i.BYTE&&(B=i.R8I),_===i.SHORT&&(B=i.R16I),_===i.INT&&(B=i.R32I)),u===i.RG&&(_===i.FLOAT&&(B=i.RG32F),_===i.HALF_FLOAT&&(B=i.RG16F),_===i.UNSIGNED_BYTE&&(B=i.RG8)),u===i.RG_INTEGER&&(_===i.UNSIGNED_BYTE&&(B=i.RG8UI),_===i.UNSIGNED_SHORT&&(B=i.RG16UI),_===i.UNSIGNED_INT&&(B=i.RG32UI),_===i.BYTE&&(B=i.RG8I),_===i.SHORT&&(B=i.RG16I),_===i.INT&&(B=i.RG32I)),u===i.RGB_INTEGER&&(_===i.UNSIGNED_BYTE&&(B=i.RGB8UI),_===i.UNSIGNED_SHORT&&(B=i.RGB16UI),_===i.UNSIGNED_INT&&(B=i.RGB32UI),_===i.BYTE&&(B=i.RGB8I),_===i.SHORT&&(B=i.RGB16I),_===i.INT&&(B=i.RGB32I)),u===i.RGBA_INTEGER&&(_===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),_===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),_===i.UNSIGNED_INT&&(B=i.RGBA32UI),_===i.BYTE&&(B=i.RGBA8I),_===i.SHORT&&(B=i.RGBA16I),_===i.INT&&(B=i.RGBA32I)),u===i.RGB&&(_===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),_===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),u===i.RGBA){let F=R?Cr:ne.getTransfer(S);_===i.FLOAT&&(B=i.RGBA32F),_===i.HALF_FLOAT&&(B=i.RGBA16F),_===i.UNSIGNED_BYTE&&(B=F===le?i.SRGB8_ALPHA8:i.RGBA8),_===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),_===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function I(m,u){let _;return m?u===null||u===Pi||u===Vs?_=i.DEPTH24_STENCIL8:u===Wn?_=i.DEPTH32F_STENCIL8:u===Hs&&(_=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):u===null||u===Pi||u===Vs?_=i.DEPTH_COMPONENT24:u===Wn?_=i.DEPTH_COMPONENT32F:u===Hs&&(_=i.DEPTH_COMPONENT16),_}function D(m,u){return g(m)===!0||m.isFramebufferTexture&&m.minFilter!==on&&m.minFilter!==Oe?Math.log2(Math.max(u.width,u.height))+1:m.mipmaps!==void 0&&m.mipmaps.length>0?m.mipmaps.length:m.isCompressedTexture&&Array.isArray(m.image)?u.mipmaps.length:1}function T(m){let u=m.target;u.removeEventListener("dispose",T),X(u),u.isVideoTexture&&c.delete(u)}function G(m){let u=m.target;u.removeEventListener("dispose",G),w(u)}function X(m){let u=n.get(m);if(u.__webglInit===void 0)return;let _=m.source,S=p.get(_);if(S){let R=S[u.__cacheKey];R.usedTimes--,R.usedTimes===0&&M(m),Object.keys(S).length===0&&p.delete(_)}n.remove(m)}function M(m){let u=n.get(m);i.deleteTexture(u.__webglTexture);let _=m.source,S=p.get(_);delete S[u.__cacheKey],o.memory.textures--}function w(m){let u=n.get(m);if(m.depthTexture&&(m.depthTexture.dispose(),n.remove(m.depthTexture)),m.isWebGLCubeRenderTarget)for(let S=0;S<6;S++){if(Array.isArray(u.__webglFramebuffer[S]))for(let R=0;R<u.__webglFramebuffer[S].length;R++)i.deleteFramebuffer(u.__webglFramebuffer[S][R]);else i.deleteFramebuffer(u.__webglFramebuffer[S]);u.__webglDepthbuffer&&i.deleteRenderbuffer(u.__webglDepthbuffer[S])}else{if(Array.isArray(u.__webglFramebuffer))for(let S=0;S<u.__webglFramebuffer.length;S++)i.deleteFramebuffer(u.__webglFramebuffer[S]);else i.deleteFramebuffer(u.__webglFramebuffer);if(u.__webglDepthbuffer&&i.deleteRenderbuffer(u.__webglDepthbuffer),u.__webglMultisampledFramebuffer&&i.deleteFramebuffer(u.__webglMultisampledFramebuffer),u.__webglColorRenderbuffer)for(let S=0;S<u.__webglColorRenderbuffer.length;S++)u.__webglColorRenderbuffer[S]&&i.deleteRenderbuffer(u.__webglColorRenderbuffer[S]);u.__webglDepthRenderbuffer&&i.deleteRenderbuffer(u.__webglDepthRenderbuffer)}let _=m.textures;for(let S=0,R=_.length;S<R;S++){let B=n.get(_[S]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),o.memory.textures--),n.remove(_[S])}n.remove(m)}let b=0;function U(){b=0}function Y(){let m=b;return m>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+m+" texture units while this GPU supports only "+s.maxTextures),b+=1,m}function N(m){let u=[];return u.push(m.wrapS),u.push(m.wrapT),u.push(m.wrapR||0),u.push(m.magFilter),u.push(m.minFilter),u.push(m.anisotropy),u.push(m.internalFormat),u.push(m.format),u.push(m.type),u.push(m.generateMipmaps),u.push(m.premultiplyAlpha),u.push(m.flipY),u.push(m.unpackAlignment),u.push(m.colorSpace),u.join()}function V(m,u){let _=n.get(m);if(m.isVideoTexture&&_t(m),m.isRenderTargetTexture===!1&&m.isExternalTexture!==!0&&m.version>0&&_.__version!==m.version){let S=m.image;if(S===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(S.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(_,m,u);return}}else m.isExternalTexture&&(_.__webglTexture=m.sourceTexture?m.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,_.__webglTexture,i.TEXTURE0+u)}function K(m,u){let _=n.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&_.__version!==m.version){ct(_,m,u);return}e.bindTexture(i.TEXTURE_2D_ARRAY,_.__webglTexture,i.TEXTURE0+u)}function nt(m,u){let _=n.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&_.__version!==m.version){ct(_,m,u);return}e.bindTexture(i.TEXTURE_3D,_.__webglTexture,i.TEXTURE0+u)}function Z(m,u){let _=n.get(m);if(m.version>0&&_.__version!==m.version){st(_,m,u);return}e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+u)}let J={[Rn]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},ot={[on]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},ft={[fh]:i.NEVER,[Bh]:i.ALWAYS,[dh]:i.LESS,[pc]:i.LEQUAL,[ph]:i.EQUAL,[Eh]:i.GEQUAL,[gh]:i.GREATER,[mh]:i.NOTEQUAL};function xt(m,u){if(u.type===Wn&&t.has("OES_texture_float_linear")===!1&&(u.magFilter===Oe||u.magFilter===Ba||u.magFilter===kr||u.magFilter===ei||u.minFilter===Oe||u.minFilter===Ba||u.minFilter===kr||u.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(m,i.TEXTURE_WRAP_S,J[u.wrapS]),i.texParameteri(m,i.TEXTURE_WRAP_T,J[u.wrapT]),(m===i.TEXTURE_3D||m===i.TEXTURE_2D_ARRAY)&&i.texParameteri(m,i.TEXTURE_WRAP_R,J[u.wrapR]),i.texParameteri(m,i.TEXTURE_MAG_FILTER,ot[u.magFilter]),i.texParameteri(m,i.TEXTURE_MIN_FILTER,ot[u.minFilter]),u.compareFunction&&(i.texParameteri(m,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(m,i.TEXTURE_COMPARE_FUNC,ft[u.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(u.magFilter===on||u.minFilter!==kr&&u.minFilter!==ei||u.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(u.anisotropy>1||n.get(u).__currentAnisotropy){let _=t.get("EXT_texture_filter_anisotropic");i.texParameterf(m,_.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(u.anisotropy,s.getMaxAnisotropy())),n.get(u).__currentAnisotropy=u.anisotropy}}}function Bt(m,u){let _=!1;m.__webglInit===void 0&&(m.__webglInit=!0,u.addEventListener("dispose",T));let S=u.source,R=p.get(S);R===void 0&&(R={},p.set(S,R));let B=N(u);if(B!==m.__cacheKey){R[B]===void 0&&(R[B]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,_=!0),R[B].usedTimes++;let F=R[m.__cacheKey];F!==void 0&&(R[m.__cacheKey].usedTimes--,F.usedTimes===0&&M(u)),m.__cacheKey=B,m.__webglTexture=R[B].texture}return _}function bt(m,u,_){return Math.floor(Math.floor(m/_)/u)}function Tt(m,u,_,S){let B=m.updateRanges;if(B.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,u.width,u.height,_,S,u.data);else{B.sort((tt,lt)=>tt.start-lt.start);let F=0;for(let tt=1;tt<B.length;tt++){let lt=B[F],q=B[tt],rt=lt.start+lt.count,$=bt(q.start,u.width,4),pt=bt(lt.start,u.width,4);q.start<=rt+1&&$===pt&&bt(q.start+q.count-1,u.width,4)===$?lt.count=Math.max(lt.count,q.start+q.count-lt.start):(++F,B[F]=q)}B.length=F+1;let O=i.getParameter(i.UNPACK_ROW_LENGTH),H=i.getParameter(i.UNPACK_SKIP_PIXELS),z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,u.width);for(let tt=0,lt=B.length;tt<lt;tt++){let q=B[tt],rt=Math.floor(q.start/4),$=Math.ceil(q.count/4),pt=rt%u.width,L=Math.floor(rt/u.width),At=$,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,pt,L,At,dt,_,S,u.data)}m.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,O),i.pixelStorei(i.UNPACK_SKIP_PIXELS,H),i.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function ct(m,u,_){let S=i.TEXTURE_2D;(u.isDataArrayTexture||u.isCompressedArrayTexture)&&(S=i.TEXTURE_2D_ARRAY),u.isData3DTexture&&(S=i.TEXTURE_3D);let R=Bt(m,u),B=u.source;e.bindTexture(S,m.__webglTexture,i.TEXTURE0+_);let F=n.get(B);if(B.version!==F.__version||R===!0){e.activeTexture(i.TEXTURE0+_);let O=ne.getPrimaries(ne.workingColorSpace),H=u.colorSpace===Ei?null:ne.getPrimaries(u.colorSpace),z=u.colorSpace===Ei||O===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,u.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,u.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let tt=E(u.image,!1,s.maxTextureSize);tt=Lt(u,tt);let lt=r.convert(u.format,u.colorSpace),q=r.convert(u.type),rt=v(u.internalFormat,lt,q,u.colorSpace,u.isVideoTexture);xt(S,u);let $,pt=u.mipmaps,L=u.isVideoTexture!==!0,At=F.__version===void 0||R===!0,dt=B.dataReady,Et=D(u,tt);if(u.isDepthTexture)rt=I(u.format===Ys,u.type),At&&(L?e.texStorage2D(i.TEXTURE_2D,1,rt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,rt,tt.width,tt.height,0,lt,q,null));else if(u.isDataTexture)if(pt.length>0){L&&At&&e.texStorage2D(i.TEXTURE_2D,Et,rt,pt[0].width,pt[0].height);for(let Ct=0,gt=pt.length;Ct<gt;Ct++)$=pt[Ct],L?dt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,$.width,$.height,lt,q,$.data):e.texImage2D(i.TEXTURE_2D,Ct,rt,$.width,$.height,0,lt,q,$.data);u.generateMipmaps=!1}else L?(At&&e.texStorage2D(i.TEXTURE_2D,Et,rt,tt.width,tt.height),dt&&Tt(u,tt,lt,q)):e.texImage2D(i.TEXTURE_2D,0,rt,tt.width,tt.height,0,lt,q,tt.data);else if(u.isCompressedTexture)if(u.isCompressedArrayTexture){L&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,rt,pt[0].width,pt[0].height,tt.depth);for(let Ct=0,gt=pt.length;Ct<gt;Ct++)if($=pt[Ct],u.format!==qe)if(lt!==null)if(L){if(dt)if(u.layerUpdates.size>0){let yt=wc($.width,$.height,u.format,u.type);for(let Ht of u.layerUpdates){let Kt=$.data.subarray(Ht*yt/$.data.BYTES_PER_ELEMENT,(Ht+1)*yt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Ht,$.width,$.height,1,lt,Kt)}u.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,$.width,$.height,tt.depth,lt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,rt,$.width,$.height,tt.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,$.width,$.height,tt.depth,lt,q,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,rt,$.width,$.height,tt.depth,0,lt,q,$.data)}else{L&&At&&e.texStorage2D(i.TEXTURE_2D,Et,rt,pt[0].width,pt[0].height);for(let Ct=0,gt=pt.length;Ct<gt;Ct++)$=pt[Ct],u.format!==qe?lt!==null?L?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,rt,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?dt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,$.width,$.height,lt,q,$.data):e.texImage2D(i.TEXTURE_2D,Ct,rt,$.width,$.height,0,lt,q,$.data)}else if(u.isDataArrayTexture)if(L){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,rt,tt.width,tt.height,tt.depth),dt)if(u.layerUpdates.size>0){let Ct=wc(tt.width,tt.height,u.format,u.type);for(let gt of u.layerUpdates){let yt=tt.data.subarray(gt*Ct/tt.data.BYTES_PER_ELEMENT,(gt+1)*Ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,tt.width,tt.height,1,lt,q,yt)}u.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,lt,q,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,tt.width,tt.height,tt.depth,0,lt,q,tt.data);else if(u.isData3DTexture)L?(At&&e.texStorage3D(i.TEXTURE_3D,Et,rt,tt.width,tt.height,tt.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,lt,q,tt.data)):e.texImage3D(i.TEXTURE_3D,0,rt,tt.width,tt.height,tt.depth,0,lt,q,tt.data);else if(u.isFramebufferTexture){if(At)if(L)e.texStorage2D(i.TEXTURE_2D,Et,rt,tt.width,tt.height);else{let Ct=tt.width,gt=tt.height;for(let yt=0;yt<Et;yt++)e.texImage2D(i.TEXTURE_2D,yt,rt,Ct,gt,0,lt,q,null),Ct>>=1,gt>>=1}}else if(pt.length>0){if(L&&At){let Ct=Nt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Et,rt,Ct.width,Ct.height)}for(let Ct=0,gt=pt.length;Ct<gt;Ct++)$=pt[Ct],L?dt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,lt,q,$):e.texImage2D(i.TEXTURE_2D,Ct,rt,lt,q,$);u.generateMipmaps=!1}else if(L){if(At){let Ct=Nt(tt);e.texStorage2D(i.TEXTURE_2D,Et,rt,Ct.width,Ct.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,q,tt)}else e.texImage2D(i.TEXTURE_2D,0,rt,lt,q,tt);g(u)&&d(S),F.__version=B.version,u.onUpdate&&u.onUpdate(u)}m.__version=u.version}function st(m,u,_){if(u.image.length!==6)return;let S=Bt(m,u),R=u.source;e.bindTexture(i.TEXTURE_CUBE_MAP,m.__webglTexture,i.TEXTURE0+_);let B=n.get(R);if(R.version!==B.__version||S===!0){e.activeTexture(i.TEXTURE0+_);let F=ne.getPrimaries(ne.workingColorSpace),O=u.colorSpace===Ei?null:ne.getPrimaries(u.colorSpace),H=u.colorSpace===Ei||F===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,u.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,u.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let z=u.isCompressedTexture||u.image[0].isCompressedTexture,tt=u.image[0]&&u.image[0].isDataTexture,lt=[];for(let gt=0;gt<6;gt++)!z&&!tt?lt[gt]=E(u.image[gt],!0,s.maxCubemapSize):lt[gt]=tt?u.image[gt].image:u.image[gt],lt[gt]=Lt(u,lt[gt]);let q=lt[0],rt=r.convert(u.format,u.colorSpace),$=r.convert(u.type),pt=v(u.internalFormat,rt,$,u.colorSpace),L=u.isVideoTexture!==!0,At=B.__version===void 0||S===!0,dt=R.dataReady,Et=D(u,q);xt(i.TEXTURE_CUBE_MAP,u);let Ct;if(z){L&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,pt,q.width,q.height);for(let gt=0;gt<6;gt++){Ct=lt[gt].mipmaps;for(let yt=0;yt<Ct.length;yt++){let Ht=Ct[yt];u.format!==qe?rt!==null?L?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt,0,0,Ht.width,Ht.height,rt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt,pt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt,0,0,Ht.width,Ht.height,rt,$,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt,pt,Ht.width,Ht.height,0,rt,$,Ht.data)}}}else{if(Ct=u.mipmaps,L&&At){Ct.length>0&&Et++;let gt=Nt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(tt){L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,lt[gt].width,lt[gt].height,rt,$,lt[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,lt[gt].width,lt[gt].height,0,rt,$,lt[gt].data);for(let yt=0;yt<Ct.length;yt++){let Kt=Ct[yt].image[gt].image;L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt+1,0,0,Kt.width,Kt.height,rt,$,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt+1,pt,Kt.width,Kt.height,0,rt,$,Kt.data)}}else{L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,rt,$,lt[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,rt,$,lt[gt]);for(let yt=0;yt<Ct.length;yt++){let Ht=Ct[yt];L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt+1,0,0,rt,$,Ht.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt+1,pt,rt,$,Ht.image[gt])}}}g(u)&&d(i.TEXTURE_CUBE_MAP),B.__version=R.version,u.onUpdate&&u.onUpdate(u)}m.__version=u.version}function wt(m,u,_,S,R,B){let F=r.convert(_.format,_.colorSpace),O=r.convert(_.type),H=v(_.internalFormat,F,O,_.colorSpace),z=n.get(u),tt=n.get(_);if(tt.__renderTarget=u,!z.__hasExternalTextures){let lt=Math.max(1,u.width>>B),q=Math.max(1,u.height>>B);R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?e.texImage3D(R,B,H,lt,q,u.depth,0,F,O,null):e.texImage2D(R,B,H,lt,q,0,F,O,null)}e.bindFramebuffer(i.FRAMEBUFFER,m),mt(u)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,S,R,tt.__webglTexture,0,Mt(u)):(R===i.TEXTURE_2D||R>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,S,R,tt.__webglTexture,B),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(m,u,_){if(i.bindRenderbuffer(i.RENDERBUFFER,m),u.depthBuffer){let S=u.depthTexture,R=S&&S.isDepthTexture?S.type:null,B=I(u.stencilBuffer,R),F=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=Mt(u);mt(u)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,B,u.width,u.height):_?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,B,u.width,u.height):i.renderbufferStorage(i.RENDERBUFFER,B,u.width,u.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,m)}else{let S=u.textures;for(let R=0;R<S.length;R++){let B=S[R],F=r.convert(B.format,B.colorSpace),O=r.convert(B.type),H=v(B.internalFormat,F,O,B.colorSpace),z=Mt(u);_&&mt(u)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,H,u.width,u.height):mt(u)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,H,u.width,u.height):i.renderbufferStorage(i.RENDERBUFFER,H,u.width,u.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(m,u){if(u&&u.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,m),!(u.depthTexture&&u.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let S=n.get(u.depthTexture);S.__renderTarget=u,(!S.__webglTexture||u.depthTexture.image.width!==u.width||u.depthTexture.image.height!==u.height)&&(u.depthTexture.image.width=u.width,u.depthTexture.image.height=u.height,u.depthTexture.needsUpdate=!0),V(u.depthTexture,0);let R=S.__webglTexture,B=Mt(u);if(u.depthTexture.format===bs)mt(u)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,R,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,R,0);else if(u.depthTexture.format===Ys)mt(u)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,R,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,R,0);else throw new Error("Unknown depthTexture format")}function St(m){let u=n.get(m),_=m.isWebGLCubeRenderTarget===!0;if(u.__boundDepthTexture!==m.depthTexture){let S=m.depthTexture;if(u.__depthDisposeCallback&&u.__depthDisposeCallback(),S){let R=()=>{delete u.__boundDepthTexture,delete u.__depthDisposeCallback,S.removeEventListener("dispose",R)};S.addEventListener("dispose",R),u.__depthDisposeCallback=R}u.__boundDepthTexture=S}if(m.depthTexture&&!u.__autoAllocateDepthBuffer){if(_)throw new Error("target.depthTexture not supported in Cube render targets");let S=m.texture.mipmaps;S&&S.length>0?vt(u.__webglFramebuffer[0],m):vt(u.__webglFramebuffer,m)}else if(_){u.__webglDepthbuffer=[];for(let S=0;S<6;S++)if(e.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer[S]),u.__webglDepthbuffer[S]===void 0)u.__webglDepthbuffer[S]=i.createRenderbuffer(),Qt(u.__webglDepthbuffer[S],m,!1);else{let R=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=u.__webglDepthbuffer[S];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,B)}}else{let S=m.texture.mipmaps;if(S&&S.length>0?e.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer),u.__webglDepthbuffer===void 0)u.__webglDepthbuffer=i.createRenderbuffer(),Qt(u.__webglDepthbuffer,m,!1);else{let R=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=u.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,B)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(m,u,_){let S=n.get(m);u!==void 0&&wt(S.__webglFramebuffer,m,m.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),_!==void 0&&St(m)}function k(m){let u=m.texture,_=n.get(m),S=n.get(u);m.addEventListener("dispose",G);let R=m.textures,B=m.isWebGLCubeRenderTarget===!0,F=R.length>1;if(F||(S.__webglTexture===void 0&&(S.__webglTexture=i.createTexture()),S.__version=u.version,o.memory.textures++),B){_.__webglFramebuffer=[];for(let O=0;O<6;O++)if(u.mipmaps&&u.mipmaps.length>0){_.__webglFramebuffer[O]=[];for(let H=0;H<u.mipmaps.length;H++)_.__webglFramebuffer[O][H]=i.createFramebuffer()}else _.__webglFramebuffer[O]=i.createFramebuffer()}else{if(u.mipmaps&&u.mipmaps.length>0){_.__webglFramebuffer=[];for(let O=0;O<u.mipmaps.length;O++)_.__webglFramebuffer[O]=i.createFramebuffer()}else _.__webglFramebuffer=i.createFramebuffer();if(F)for(let O=0,H=R.length;O<H;O++){let z=n.get(R[O]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),o.memory.textures++)}if(m.samples>0&&mt(m)===!1){_.__webglMultisampledFramebuffer=i.createFramebuffer(),_.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,_.__webglMultisampledFramebuffer);for(let O=0;O<R.length;O++){let H=R[O];_.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,_.__webglColorRenderbuffer[O]);let z=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),lt=v(H.internalFormat,z,tt,H.colorSpace,m.isXRRenderTarget===!0),q=Mt(m);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,lt,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,_.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),m.depthBuffer&&(_.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(_.__webglDepthRenderbuffer,m,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture),xt(i.TEXTURE_CUBE_MAP,u);for(let O=0;O<6;O++)if(u.mipmaps&&u.mipmaps.length>0)for(let H=0;H<u.mipmaps.length;H++)wt(_.__webglFramebuffer[O][H],m,u,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,H);else wt(_.__webglFramebuffer[O],m,u,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);g(u)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(F){for(let O=0,H=R.length;O<H;O++){let z=R[O],tt=n.get(z),lt=i.TEXTURE_2D;(m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(lt=m.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,tt.__webglTexture),xt(lt,z),wt(_.__webglFramebuffer,m,z,i.COLOR_ATTACHMENT0+O,lt,0),g(z)&&d(lt)}e.unbindTexture()}else{let O=i.TEXTURE_2D;if((m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(O=m.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,S.__webglTexture),xt(O,u),u.mipmaps&&u.mipmaps.length>0)for(let H=0;H<u.mipmaps.length;H++)wt(_.__webglFramebuffer[H],m,u,i.COLOR_ATTACHMENT0,O,H);else wt(_.__webglFramebuffer,m,u,i.COLOR_ATTACHMENT0,O,0);g(u)&&d(O),e.unbindTexture()}m.depthBuffer&&St(m)}function zt(m){let u=m.textures;for(let _=0,S=u.length;_<S;_++){let R=u[_];if(g(R)){let B=Q(m),F=n.get(R).__webglTexture;e.bindTexture(B,F),d(B),e.unbindTexture()}}}let kt=[],j=[];function at(m){if(m.samples>0){if(mt(m)===!1){let u=m.textures,_=m.width,S=m.height,R=i.COLOR_BUFFER_BIT,B=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(m),O=u.length>1;if(O)for(let z=0;z<u.length;z++)e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer);let H=m.texture.mipmaps;H&&H.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let z=0;z<u.length;z++){if(m.resolveDepthBuffer&&(m.depthBuffer&&(R|=i.DEPTH_BUFFER_BIT),m.stencilBuffer&&m.resolveStencilBuffer&&(R|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[z]);let tt=n.get(u[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,_,S,0,0,_,S,R,i.NEAREST),l===!0&&(kt.length=0,j.length=0,kt.push(i.COLOR_ATTACHMENT0+z),m.depthBuffer&&m.resolveDepthBuffer===!1&&(kt.push(B),j.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let z=0;z<u.length;z++){e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,F.__webglColorRenderbuffer[z]);let tt=n.get(u[z]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(m.depthBuffer&&m.resolveDepthBuffer===!1&&l){let u=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[u])}}}function Mt(m){return Math.min(s.maxSamples,m.samples)}function mt(m){let u=n.get(m);return m.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&u.__useRenderToTexture!==!1}function _t(m){let u=o.render.frame;c.get(m)!==u&&(c.set(m,u),m.update())}function Lt(m,u){let _=m.colorSpace,S=m.format,R=m.type;return m.isCompressedTexture===!0||m.isVideoTexture===!0||_!==qi&&_!==Ei&&(ne.getTransfer(_)===le?(S!==qe||R!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",_)),u}function Nt(m){return typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement?(A.width=m.naturalWidth||m.width,A.height=m.naturalHeight||m.height):typeof VideoFrame<"u"&&m instanceof VideoFrame?(A.width=m.displayWidth,A.height=m.displayHeight):(A.width=m.width,A.height=m.height),A}this.allocateTextureUnit=Y,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=K,this.setTexture3D=nt,this.setTextureCube=Z,this.rebindTextures=jt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=mt}function _m(i,t){function e(n,s=Ei){let r,o=ne.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===cc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===zs)return i.HALF_FLOAT;if(n===uc)return i.ALPHA;if(n===fc)return i.RGB;if(n===qe)return i.RGBA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===Ws)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===dc)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===zr||n===Vr||n===Yr||n===Wr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===va||n===Qa||n===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Ta||n===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===Ta)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Ua||n===Fa||n===Pa||n===La||n===Na||n===Oa||n===Ga||n===ka||n===Ha||n===za||n===Va||n===Ya||n===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===Ja||n===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===Za||n===ja||n===$a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wm=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:Mm,fragmentShader:wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,A=null,c=null,h=null,p=null,f=null,C=null,E=typeof XRWebGLBinding<"u",g=new Lc,d={},Q=e.getContextAttributes(),v=null,I=null,D=[],T=[],G=new Ut,X=null,M=new ye;M.viewport=new ce;let w=new ye;w.viewport=new ce;let b=[M,w],U=new Aa,Y=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let st=D[ct];return st===void 0&&(st=new Fs,D[ct]=st),st.getTargetRaySpace()},this.getControllerGrip=function(ct){let st=D[ct];return st===void 0&&(st=new Fs,D[ct]=st),st.getGripSpace()},this.getHand=function(ct){let st=D[ct];return st===void 0&&(st=new Fs,D[ct]=st),st.getHandSpace()};function V(ct){let st=T.indexOf(ct.inputSource);if(st===-1)return;let wt=D[st];wt!==void 0&&(wt.update(ct.inputSource,ct.frame,A||o),wt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",nt);for(let ct=0;ct<D.length;ct++){let st=T[ct];st!==null&&(T[ct]=null,D[ct].disconnect(st))}Y=null,N=null,g.reset();for(let ct in d)delete d[ct];t.setRenderTarget(v),f=null,p=null,h=null,s=null,I=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(X),t.setSize(G.width,G.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(ct){A=ct},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&E&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return C},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",nt),Q.xrCompatible!==!0&&await e.makeXRCompatible(),X=t.getPixelRatio(),t.getSize(G),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Qt=null,vt=null;Q.depth&&(vt=Q.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=Q.stencil?Ys:bs,Qt=Q.stencil?Vs:Pi);let St={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(St),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),I=new jn(p.textureWidth,p.textureHeight,{format:qe,type:Yn,depthTexture:new Sr(p.textureWidth,p.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:Q.stencil,colorSpace:t.outputColorSpace,samples:Q.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let wt={antialias:Q.antialias,alpha:!0,depth:Q.depth,stencil:Q.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),I=new jn(f.framebufferWidth,f.framebufferHeight,{format:qe,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:Q.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),A=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(ct){for(let st=0;st<ct.removed.length;st++){let wt=ct.removed[st],Qt=T.indexOf(wt);Qt>=0&&(T[Qt]=null,D[Qt].disconnect(wt))}for(let st=0;st<ct.added.length;st++){let wt=ct.added[st],Qt=T.indexOf(wt);if(Qt===-1){for(let St=0;St<D.length;St++)if(St>=T.length){T.push(wt),Qt=St;break}else if(T[St]===null){T[St]=wt,Qt=St;break}if(Qt===-1)break}let vt=D[Qt];vt&&vt.connect(wt)}}let Z=new W,J=new W;function ot(ct,st,wt){Z.setFromMatrixPosition(st.matrixWorld),J.setFromMatrixPosition(wt.matrixWorld);let Qt=Z.distanceTo(J),vt=st.projectionMatrix.elements,St=wt.projectionMatrix.elements,jt=vt[14]/(vt[10]-1),k=vt[14]/(vt[10]+1),zt=(vt[9]+1)/vt[5],kt=(vt[9]-1)/vt[5],j=(vt[8]-1)/vt[0],at=(St[8]+1)/St[0],Mt=jt*j,mt=jt*at,_t=Qt/(-j+at),Lt=_t*-j;if(st.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Lt),ct.translateZ(_t),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),vt[10]===-1)ct.projectionMatrix.copy(st.projectionMatrix),ct.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Nt=jt+_t,m=k+_t,u=Mt-Lt,_=mt+(Qt-Lt),S=zt*k/m*Nt,R=kt*k/m*Nt;ct.projectionMatrix.makePerspective(u,_,S,R,Nt,m),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function ft(ct,st){st===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(st.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let st=ct.near,wt=ct.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),U.near=w.near=M.near=st,U.far=w.far=M.far=wt,(Y!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),Y=U.near,N=U.far),U.layers.mask=ct.layers.mask|6,M.layers.mask=U.layers.mask&3,w.layers.mask=U.layers.mask&5;let Qt=ct.parent,vt=U.cameras;ft(U,Qt);for(let St=0;St<vt.length;St++)ft(vt[St],Qt);vt.length===2?ot(U,M,w):U.projectionMatrix.copy(M.projectionMatrix),xt(ct,U,Qt)};function xt(ct,st,wt){wt===null?ct.matrix.copy(st.matrixWorld):(ct.matrix.copy(wt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(st.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(st.projectionMatrix),ct.projectionMatrixInverse.copy(st.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Ts*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(ct){l=ct,p!==null&&(p.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(ct){return d[ct]};let Bt=null;function bt(ct,st){if(c=st.getViewerPose(A||o),C=st,c!==null){let wt=c.views;f!==null&&(t.setRenderTargetFramebuffer(I,f.framebuffer),t.setRenderTarget(I));let Qt=!1;wt.length!==U.cameras.length&&(U.cameras.length=0,Qt=!0);for(let k=0;k<wt.length;k++){let zt=wt[k],kt=null;if(f!==null)kt=f.getViewport(zt);else{let at=h.getViewSubImage(p,zt);kt=at.viewport,k===0&&(t.setRenderTargetTextures(I,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(I))}let j=b[k];j===void 0&&(j=new ye,j.layers.enable(k),j.viewport=new ce,b[k]=j),j.matrix.fromArray(zt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(zt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(kt.x,kt.y,kt.width,kt.height),k===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Qt===!0&&U.cameras.push(j)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){h=n.getBinding();let k=h.getDepthInformation(wt[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(vt&&vt.includes("camera-access")&&E){t.state.unbindTexture(),h=n.getBinding();for(let k=0;k<wt.length;k++){let zt=wt[k].camera;if(zt){let kt=d[zt];kt||(kt=new br,d[zt]=kt);let j=h.getCameraImage(zt);kt.sourceTexture=j}}}}for(let wt=0;wt<D.length;wt++){let Qt=T[wt],vt=D[wt];Qt!==null&&vt!==void 0&&vt.update(Qt,st,A||o)}Bt&&Bt(ct,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),C=null}let Tt=new Jh;Tt.setAnimationLoop(bt),this.setAnimationLoop=function(ct){Bt=ct},this.dispose=function(){}}},as=new mn,Im=new he;function ym(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Cc(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,Q,v,I){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),c(g,d)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&f(g,d,I)):d.isMeshMatcapMaterial?(r(g,d),C(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),E(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,Q,v):d.isSpriteMaterial?A(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Re&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Re&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let Q=t.get(d),v=Q.envMap,I=Q.envMapRotation;v&&(g.envMap.value=v,as.copy(I),as.x*=-1,as.y*=-1,as.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(as)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,Q,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*Q,g.scale.value=v*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function A(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,Q){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Re&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=Q.texture,g.transmissionSamplerSize.value.set(Q.width,Q.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function C(g,d){d.matcap&&(g.matcap.value=d.matcap)}function E(g,d){let Q=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(Q.matrixWorld),g.nearDistance.value=Q.shadow.camera.near,g.farDistance.value=Q.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vm(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(Q,v){let I=v.program;n.uniformBlockBinding(Q,I)}function A(Q,v){let I=s[Q.id];I===void 0&&(C(Q),I=c(Q),s[Q.id]=I,Q.addEventListener("dispose",g));let D=v.program;n.updateUBOMapping(Q,D);let T=t.render.frame;r[Q.id]!==T&&(p(Q),r[Q.id]=T)}function c(Q){let v=h();Q.__bindingPointIndex=v;let I=i.createBuffer(),D=Q.__size,T=Q.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,I),I}function h(){for(let Q=0;Q<a;Q++)if(o.indexOf(Q)===-1)return o.push(Q),Q;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(Q){let v=s[Q.id],I=Q.uniforms,D=Q.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,G=I.length;T<G;T++){let X=Array.isArray(I[T])?I[T]:[I[T]];for(let M=0,w=X.length;M<w;M++){let b=X[M];if(f(b,T,M,D)===!0){let U=b.__offset,Y=Array.isArray(b.value)?b.value:[b.value],N=0;for(let V=0;V<Y.length;V++){let K=Y[V],nt=E(K);typeof K=="number"||typeof K=="boolean"?(b.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,U+N,b.__data)):K.isMatrix3?(b.__data[0]=K.elements[0],b.__data[1]=K.elements[1],b.__data[2]=K.elements[2],b.__data[3]=0,b.__data[4]=K.elements[3],b.__data[5]=K.elements[4],b.__data[6]=K.elements[5],b.__data[7]=0,b.__data[8]=K.elements[6],b.__data[9]=K.elements[7],b.__data[10]=K.elements[8],b.__data[11]=0):(K.toArray(b.__data,N),N+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(Q,v,I,D){let T=Q.value,G=v+"_"+I;if(D[G]===void 0)return typeof T=="number"||typeof T=="boolean"?D[G]=T:D[G]=T.clone(),!0;{let X=D[G];if(typeof T=="number"||typeof T=="boolean"){if(X!==T)return D[G]=T,!0}else if(X.equals(T)===!1)return X.copy(T),!0}return!1}function C(Q){let v=Q.uniforms,I=0,D=16;for(let G=0,X=v.length;G<X;G++){let M=Array.isArray(v[G])?v[G]:[v[G]];for(let w=0,b=M.length;w<b;w++){let U=M[w],Y=Array.isArray(U.value)?U.value:[U.value];for(let N=0,V=Y.length;N<V;N++){let K=Y[N],nt=E(K),Z=I%D,J=Z%nt.boundary,ot=Z+J;I+=J,ot!==0&&D-ot<nt.storage&&(I+=D-ot),U.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=I,I+=nt.storage}}}let T=I%D;return T>0&&(I+=D-T),Q.__size=I,Q.__cache={},this}function E(Q){let v={boundary:0,storage:0};return typeof Q=="number"||typeof Q=="boolean"?(v.boundary=4,v.storage=4):Q.isVector2?(v.boundary=8,v.storage=8):Q.isVector3||Q.isColor?(v.boundary=16,v.storage=12):Q.isVector4?(v.boundary=16,v.storage=16):Q.isMatrix3?(v.boundary=48,v.storage=48):Q.isMatrix4?(v.boundary=64,v.storage=64):Q.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Q),v}function g(Q){let v=Q.target;v.removeEventListener("dispose",g);let I=o.indexOf(v.__bindingPointIndex);o.splice(I,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let Q in s)i.deleteBuffer(s[Q]);o=[],s={},r={}}return{bind:l,update:A,dispose:d}}var sA=class{constructor(t={}){let{canvas:e=Ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:A=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let C=new Uint32Array(4),E=new Int32Array(4),g=null,d=null,Q=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1;this._outputColorSpace=Ie;let T=0,G=0,X=null,M=-1,w=null,b=new ce,U=new ce,Y=null,N=new Ot(0),V=0,K=e.width,nt=e.height,Z=1,J=null,ot=null,ft=new ce(0,0,K,nt),xt=new ce(0,0,K,nt),Bt=!1,bt=new Ls,Tt=!1,ct=!1,st=new he,wt=new W,Qt=new ce,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function jt(){return X===null?Z:1}let k=n;function zt(P,et){return e.getContext(P,et)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:A,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),k===null){let et="webgl2";if(k=zt(et,P),k===null)throw zt(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let kt,j,at,Mt,mt,_t,Lt,Nt,m,u,_,S,R,B,F,O,H,z,tt,lt,q,rt,$,pt;function L(){kt=new Yg(k),kt.init(),rt=new _m(k,kt),j=new Ng(k,kt,t,rt),at=new Cm(k,kt),j.reversedDepthBuffer&&p&&at.buffers.depth.setReversed(!0),Mt=new Jg(k),mt=new am,_t=new xm(k,kt,at,mt,j,rt,Mt),Lt=new Gg(I),Nt=new Vg(I),m=new td(k),$=new Pg(k,m),u=new Wg(k,m,Mt,$),_=new qg(k,u,m,Mt),tt=new Kg(k,j,_t),O=new Og(mt),S=new om(I,Lt,Nt,kt,j,$,O),R=new ym(I,mt),B=new cm,F=new pm(kt),z=new Fg(I,Lt,Nt,at,_,f,l),H=new Em(I,_,j),pt=new vm(k,Mt,j,at),lt=new Lg(k,kt,Mt),q=new Xg(k,kt,Mt),Mt.programs=S.programs,I.capabilities=j,I.extensions=kt,I.properties=mt,I.renderLists=B,I.shadowMap=H,I.state=at,I.info=Mt}L();let At=new Nc(I,k);this.xr=At,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=kt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=kt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(K,nt,!1))},this.getSize=function(P){return P.set(K,nt)},this.setSize=function(P,et,ht=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=P,nt=et,e.width=Math.floor(P*Z),e.height=Math.floor(et*Z),ht===!0&&(e.style.width=P+"px",e.style.height=et+"px"),this.setViewport(0,0,P,et)},this.getDrawingBufferSize=function(P){return P.set(K*Z,nt*Z).floor()},this.setDrawingBufferSize=function(P,et,ht){K=P,nt=et,Z=ht,e.width=Math.floor(P*ht),e.height=Math.floor(et*ht),this.setViewport(0,0,P,et)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(ft)},this.setViewport=function(P,et,ht,ut){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,et,ht,ut),at.viewport(b.copy(ft).multiplyScalar(Z).round())},this.getScissor=function(P){return P.copy(xt)},this.setScissor=function(P,et,ht,ut){P.isVector4?xt.set(P.x,P.y,P.z,P.w):xt.set(P,et,ht,ut),at.scissor(U.copy(xt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(P){at.setScissorTest(Bt=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){ot=P},this.getClearColor=function(P){return P.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(P=!0,et=!0,ht=!0){let ut=0;if(P){let it=!1;if(X!==null){let It=X.texture.format;it=It===Ia||It===wa||It===Ma}if(it){let It=X.texture.type,Rt=It===Yn||It===Pi||It===Hs||It===Vs||It===xa||It===_a,Gt=z.getClearColor(),Pt=z.getClearAlpha(),Xt=Gt.r,Jt=Gt.g,Vt=Gt.b;Rt?(C[0]=Xt,C[1]=Jt,C[2]=Vt,C[3]=Pt,k.clearBufferuiv(k.COLOR,0,C)):(E[0]=Xt,E[1]=Jt,E[2]=Vt,E[3]=Pt,k.clearBufferiv(k.COLOR,0,E))}else ut|=k.COLOR_BUFFER_BIT}et&&(ut|=k.DEPTH_BUFFER_BIT),ht&&(ut|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),z.dispose(),B.dispose(),F.dispose(),mt.dispose(),Lt.dispose(),Nt.dispose(),_.dispose(),$.dispose(),pt.dispose(),S.dispose(),At.dispose(),At.removeEventListener("sessionstart",Be),At.removeEventListener("sessionend",vn),Se.stop()};function dt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let P=Mt.autoReset,et=H.enabled,ht=H.autoUpdate,ut=H.needsUpdate,it=H.type;L(),Mt.autoReset=P,H.enabled=et,H.autoUpdate=ht,H.needsUpdate=ut,H.type=it}function Ct(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function gt(P){let et=P.target;et.removeEventListener("dispose",gt),yt(et)}function yt(P){Ht(P),mt.remove(P)}function Ht(P){let et=mt.get(P).programs;et!==void 0&&(et.forEach(function(ht){S.releaseProgram(ht)}),P.isShaderMaterial&&S.releaseShaderCache(P))}this.renderBufferDirect=function(P,et,ht,ut,it,It){et===null&&(et=vt);let Rt=it.isMesh&&it.matrixWorld.determinant()<0,Gt=Ou(P,et,ht,ut,it);at.setMaterial(ut,Rt);let Pt=ht.index,Xt=1;if(ut.wireframe===!0){if(Pt=u.getWireframeAttribute(ht),Pt===void 0)return;Xt=2}let Jt=ht.drawRange,Vt=ht.attributes.position,se=Jt.start*Xt,ue=(Jt.start+Jt.count)*Xt;It!==null&&(se=Math.max(se,It.start*Xt),ue=Math.min(ue,(It.start+It.count)*Xt)),Pt!==null?(se=Math.max(se,0),ue=Math.min(ue,Pt.count)):Vt!=null&&(se=Math.max(se,0),ue=Math.min(ue,Vt.count));let we=ue-se;if(we<0||we===1/0)return;$.setup(it,ut,Gt,ht,Pt);let ge,pe=lt;if(Pt!==null&&(ge=m.get(Pt),pe=q,pe.setIndex(ge)),it.isMesh)ut.wireframe===!0?(at.setLineWidth(ut.wireframeLinewidth*jt()),pe.setMode(k.LINES)):pe.setMode(k.TRIANGLES);else if(it.isLine){let Wt=ut.linewidth;Wt===void 0&&(Wt=1),at.setLineWidth(Wt*jt()),it.isLineSegments?pe.setMode(k.LINES):it.isLineLoop?pe.setMode(k.LINE_LOOP):pe.setMode(k.LINE_STRIP)}else it.isPoints?pe.setMode(k.POINTS):it.isSprite&&pe.setMode(k.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)Rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))pe.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Wt=it._multiDrawStarts,Ce=it._multiDrawCounts,ae=it._multiDrawCount,hn=Pt?m.get(Pt).bytesPerElement:1,fs=mt.get(ut).currentProgram.getUniforms();for(let un=0;un<ae;un++)fs.setValue(k,"_gl_DrawID",un),pe.render(Wt[un]/hn,Ce[un])}else if(it.isInstancedMesh)pe.renderInstances(se,we,it.count);else if(ht.isInstancedBufferGeometry){let Wt=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Ce=Math.min(ht.instanceCount,Wt);pe.renderInstances(se,we,Ce)}else pe.render(se,we)};function Kt(P,et,ht){P.transparent===!0&&P.side===fe&&P.forceSinglePass===!1?(P.side=Re,P.needsUpdate=!0,us(P,et,ht),P.side=ui,P.needsUpdate=!0,us(P,et,ht),P.side=fe):us(P,et,ht)}this.compile=function(P,et,ht=null){ht===null&&(ht=P),d=F.get(ht),d.init(et),v.push(d),ht.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(d.pushLight(it),it.castShadow&&d.pushShadow(it))}),P!==ht&&P.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(d.pushLight(it),it.castShadow&&d.pushShadow(it))}),d.setupLights();let ut=new Set;return P.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let It=it.material;if(It)if(Array.isArray(It))for(let Rt=0;Rt<It.length;Rt++){let Gt=It[Rt];Kt(Gt,ht,it),ut.add(Gt)}else Kt(It,ht,it),ut.add(It)}),d=v.pop(),ut},this.compileAsync=function(P,et,ht=null){let ut=this.compile(P,et,ht);return new Promise(it=>{function It(){if(ut.forEach(function(Rt){mt.get(Rt).currentProgram.isReady()&&ut.delete(Rt)}),ut.size===0){it(P);return}setTimeout(It,10)}kt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Yt=null;function Ye(P){Yt&&Yt(P)}function Be(){Se.stop()}function vn(){Se.start()}let Se=new Jh;Se.setAnimationLoop(Ye),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(P){Yt=P,At.setAnimationLoop(P),P===null?Se.stop():Se.start()},At.addEventListener("sessionstart",Be),At.addEventListener("sessionend",vn),this.render=function(P,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(et),et=At.getCamera()),P.isScene===!0&&P.onBeforeRender(I,P,et,X),d=F.get(P,v.length),d.init(et),v.push(d),st.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),bt.setFromProjectionMatrix(st,zn,et.reversedDepth),ct=this.localClippingEnabled,Tt=O.init(this.clippingPlanes,ct),g=B.get(P,Q.length),g.init(),Q.push(g),At.enabled===!0&&At.isPresenting===!0){let It=I.xr.getDepthSensingMesh();It!==null&&Qn(It,et,-1/0,I.sortObjects)}Qn(P,et,0,I.sortObjects),g.finish(),I.sortObjects===!0&&g.sort(J,ot),St=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,St&&z.addToRenderList(g,P),this.info.render.frame++,Tt===!0&&O.beginShadows();let ht=d.state.shadowsArray;H.render(ht,P,et),Tt===!0&&O.endShadows(),this.info.autoReset===!0&&this.info.reset();let ut=g.opaque,it=g.transmissive;if(d.setupLights(),et.isArrayCamera){let It=et.cameras;if(it.length>0)for(let Rt=0,Gt=It.length;Rt<Gt;Rt++){let Pt=It[Rt];ri(ut,it,P,Pt)}St&&z.render(P);for(let Rt=0,Gt=It.length;Rt<Gt;Rt++){let Pt=It[Rt];ln(g,P,Pt,Pt.viewport)}}else it.length>0&&ri(ut,it,P,et),St&&z.render(P),ln(g,P,et);X!==null&&G===0&&(_t.updateMultisampleRenderTarget(X),_t.updateRenderTargetMipmap(X)),P.isScene===!0&&P.onAfterRender(I,P,et),$.resetDefaultState(),M=-1,w=null,v.pop(),v.length>0?(d=v[v.length-1],Tt===!0&&O.setGlobalState(I.clippingPlanes,d.state.camera)):d=null,Q.pop(),Q.length>0?g=Q[Q.length-1]:g=null};function Qn(P,et,ht,ut){if(P.visible===!1)return;if(P.layers.test(et.layers)){if(P.isGroup)ht=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(et);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||bt.intersectsSprite(P)){ut&&Qt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(st);let Rt=_.update(P),Gt=P.material;Gt.visible&&g.push(P,Rt,Gt,ht,Qt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||bt.intersectsObject(P))){let Rt=_.update(P),Gt=P.material;if(ut&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Qt.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Qt.copy(Rt.boundingSphere.center)),Qt.applyMatrix4(P.matrixWorld).applyMatrix4(st)),Array.isArray(Gt)){let Pt=Rt.groups;for(let Xt=0,Jt=Pt.length;Xt<Jt;Xt++){let Vt=Pt[Xt],se=Gt[Vt.materialIndex];se&&se.visible&&g.push(P,Rt,se,ht,Qt.z,Vt)}}else Gt.visible&&g.push(P,Rt,Gt,ht,Qt.z,null)}}let It=P.children;for(let Rt=0,Gt=It.length;Rt<Gt;Rt++)Qn(It[Rt],et,ht,ut)}function ln(P,et,ht,ut){let it=P.opaque,It=P.transmissive,Rt=P.transparent;d.setupLightsView(ht),Tt===!0&&O.setGlobalState(I.clippingPlanes,ht),ut&&at.viewport(b.copy(ut)),it.length>0&&hs(it,et,ht),It.length>0&&hs(It,et,ht),Rt.length>0&&hs(Rt,et,ht),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function ri(P,et,ht,ut){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ut.id]===void 0&&(d.state.transmissionRenderTarget[ut.id]=new jn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?zs:Yn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let It=d.state.transmissionRenderTarget[ut.id],Rt=ut.viewport||b;It.setSize(Rt.z*I.transmissionResolutionScale,Rt.w*I.transmissionResolutionScale);let Gt=I.getRenderTarget(),Pt=I.getActiveCubeFace(),Xt=I.getActiveMipmapLevel();I.setRenderTarget(It),I.getClearColor(N),V=I.getClearAlpha(),V<1&&I.setClearColor(16777215,.5),I.clear(),St&&z.render(ht);let Jt=I.toneMapping;I.toneMapping=mi;let Vt=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),d.setupLightsView(ut),Tt===!0&&O.setGlobalState(I.clippingPlanes,ut),hs(P,ht,ut),_t.updateMultisampleRenderTarget(It),_t.updateRenderTargetMipmap(It),kt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let ue=0,we=et.length;ue<we;ue++){let ge=et[ue],pe=ge.object,Wt=ge.geometry,Ce=ge.material,ae=ge.group;if(Ce.side===fe&&pe.layers.test(ut.layers)){let hn=Ce.side;Ce.side=Re,Ce.needsUpdate=!0,or(pe,ht,ut,Wt,Ce,ae),Ce.side=hn,Ce.needsUpdate=!0,se=!0}}se===!0&&(_t.updateMultisampleRenderTarget(It),_t.updateRenderTargetMipmap(It))}I.setRenderTarget(Gt,Pt,Xt),I.setClearColor(N,V),Vt!==void 0&&(ut.viewport=Vt),I.toneMapping=Jt}function hs(P,et,ht){let ut=et.isScene===!0?et.overrideMaterial:null;for(let it=0,It=P.length;it<It;it++){let Rt=P[it],Gt=Rt.object,Pt=Rt.geometry,Xt=Rt.group,Jt=Rt.material;Jt.allowOverride===!0&&ut!==null&&(Jt=ut),Gt.layers.test(ht.layers)&&or(Gt,et,ht,Pt,Jt,Xt)}}function or(P,et,ht,ut,it,It){P.onBeforeRender(I,et,ht,ut,it,It),P.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),it.onBeforeRender(I,et,ht,ut,P,It),it.transparent===!0&&it.side===fe&&it.forceSinglePass===!1?(it.side=Re,it.needsUpdate=!0,I.renderBufferDirect(ht,et,ut,it,P,It),it.side=ui,it.needsUpdate=!0,I.renderBufferDirect(ht,et,ut,it,P,It),it.side=fe):I.renderBufferDirect(ht,et,ut,it,P,It),P.onAfterRender(I,et,ht,ut,it,It)}function us(P,et,ht){et.isScene!==!0&&(et=vt);let ut=mt.get(P),it=d.state.lights,It=d.state.shadowsArray,Rt=it.state.version,Gt=S.getParameters(P,it.state,It,et,ht),Pt=S.getProgramCacheKey(Gt),Xt=ut.programs;ut.environment=P.isMeshStandardMaterial?et.environment:null,ut.fog=et.fog,ut.envMap=(P.isMeshStandardMaterial?Nt:Lt).get(P.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&P.envMap===null?et.environmentRotation:P.envMapRotation,Xt===void 0&&(P.addEventListener("dispose",gt),Xt=new Map,ut.programs=Xt);let Jt=Xt.get(Pt);if(Jt!==void 0){if(ut.currentProgram===Jt&&ut.lightsStateVersion===Rt)return Ao(P,Gt),Jt}else Gt.uniforms=S.getUniforms(P),P.onBeforeCompile(Gt,I),Jt=S.acquireProgram(Gt,Pt),Xt.set(Pt,Jt),ut.uniforms=Gt.uniforms;let Vt=ut.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Vt.clippingPlanes=O.uniform),Ao(P,Gt),ut.needsLights=ku(P),ut.lightsStateVersion=Rt,ut.needsLights&&(Vt.ambientLightColor.value=it.state.ambient,Vt.lightProbe.value=it.state.probe,Vt.directionalLights.value=it.state.directional,Vt.directionalLightShadows.value=it.state.directionalShadow,Vt.spotLights.value=it.state.spot,Vt.spotLightShadows.value=it.state.spotShadow,Vt.rectAreaLights.value=it.state.rectArea,Vt.ltc_1.value=it.state.rectAreaLTC1,Vt.ltc_2.value=it.state.rectAreaLTC2,Vt.pointLights.value=it.state.point,Vt.pointLightShadows.value=it.state.pointShadow,Vt.hemisphereLights.value=it.state.hemi,Vt.directionalShadowMap.value=it.state.directionalShadowMap,Vt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Vt.spotShadowMap.value=it.state.spotShadowMap,Vt.spotLightMatrix.value=it.state.spotLightMatrix,Vt.spotLightMap.value=it.state.spotLightMap,Vt.pointShadowMap.value=it.state.pointShadowMap,Vt.pointShadowMatrix.value=it.state.pointShadowMatrix),ut.currentProgram=Jt,ut.uniformsList=null,Jt}function ao(P){if(P.uniformsList===null){let et=P.currentProgram.getUniforms();P.uniformsList=qs.seqWithValue(et.seq,P.uniforms)}return P.uniformsList}function Ao(P,et){let ht=mt.get(P);ht.outputColorSpace=et.outputColorSpace,ht.batching=et.batching,ht.batchingColor=et.batchingColor,ht.instancing=et.instancing,ht.instancingColor=et.instancingColor,ht.instancingMorph=et.instancingMorph,ht.skinning=et.skinning,ht.morphTargets=et.morphTargets,ht.morphNormals=et.morphNormals,ht.morphColors=et.morphColors,ht.morphTargetsCount=et.morphTargetsCount,ht.numClippingPlanes=et.numClippingPlanes,ht.numIntersection=et.numClipIntersection,ht.vertexAlphas=et.vertexAlphas,ht.vertexTangents=et.vertexTangents,ht.toneMapping=et.toneMapping}function Ou(P,et,ht,ut,it){et.isScene!==!0&&(et=vt),_t.resetTextureUnits();let It=et.fog,Rt=ut.isMeshStandardMaterial?et.environment:null,Gt=X===null?I.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:qi,Pt=(ut.isMeshStandardMaterial?Nt:Lt).get(ut.envMap||Rt),Xt=ut.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Jt=!!ht.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Vt=!!ht.morphAttributes.position,se=!!ht.morphAttributes.normal,ue=!!ht.morphAttributes.color,we=mi;ut.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(we=I.toneMapping);let ge=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,pe=ge!==void 0?ge.length:0,Wt=mt.get(ut),Ce=d.state.lights;if(Tt===!0&&(ct===!0||P!==w)){let $e=P===w&&ut.id===M;O.setState(ut,P,$e)}let ae=!1;ut.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ce.state.version||Wt.outputColorSpace!==Gt||it.isBatchedMesh&&Wt.batching===!1||!it.isBatchedMesh&&Wt.batching===!0||it.isBatchedMesh&&Wt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Wt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Wt.instancing===!1||!it.isInstancedMesh&&Wt.instancing===!0||it.isSkinnedMesh&&Wt.skinning===!1||!it.isSkinnedMesh&&Wt.skinning===!0||it.isInstancedMesh&&Wt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Wt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Wt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Wt.instancingMorph===!1&&it.morphTexture!==null||Wt.envMap!==Pt||ut.fog===!0&&Wt.fog!==It||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==O.numPlanes||Wt.numIntersection!==O.numIntersection)||Wt.vertexAlphas!==Xt||Wt.vertexTangents!==Jt||Wt.morphTargets!==Vt||Wt.morphNormals!==se||Wt.morphColors!==ue||Wt.toneMapping!==we||Wt.morphTargetsCount!==pe)&&(ae=!0):(ae=!0,Wt.__version=ut.version);let hn=Wt.currentProgram;ae===!0&&(hn=us(ut,et,it));let fs=!1,un=!1,ar=!1,xe=hn.getUniforms(),Sn=Wt.uniforms;if(at.useProgram(hn.program)&&(fs=!0,un=!0,ar=!0),ut.id!==M&&(M=ut.id,un=!0),fs||w!==P){at.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xe.setValue(k,"projectionMatrix",P.projectionMatrix),xe.setValue(k,"viewMatrix",P.matrixWorldInverse);let rn=xe.map.cameraPosition;rn!==void 0&&rn.setValue(k,wt.setFromMatrixPosition(P.matrixWorld)),j.logarithmicDepthBuffer&&xe.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&xe.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,un=!0,ar=!0)}if(it.isSkinnedMesh){xe.setOptional(k,it,"bindMatrix"),xe.setOptional(k,it,"bindMatrixInverse");let $e=it.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),xe.setValue(k,"boneTexture",$e.boneTexture,_t))}it.isBatchedMesh&&(xe.setOptional(k,it,"batchingTexture"),xe.setValue(k,"batchingTexture",it._matricesTexture,_t),xe.setOptional(k,it,"batchingIdTexture"),xe.setValue(k,"batchingIdTexture",it._indirectTexture,_t),xe.setOptional(k,it,"batchingColorTexture"),it._colorsTexture!==null&&xe.setValue(k,"batchingColorTexture",it._colorsTexture,_t));let bn=ht.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&tt.update(it,ht,hn),(un||Wt.receiveShadow!==it.receiveShadow)&&(Wt.receiveShadow=it.receiveShadow,xe.setValue(k,"receiveShadow",it.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Sn.envMap.value=Pt,Sn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&et.environment!==null&&(Sn.envMapIntensity.value=et.environmentIntensity),un&&(xe.setValue(k,"toneMappingExposure",I.toneMappingExposure),Wt.needsLights&&Gu(Sn,ar),It&&ut.fog===!0&&R.refreshFogUniforms(Sn,It),R.refreshMaterialUniforms(Sn,ut,Z,nt,d.state.transmissionRenderTarget[P.id]),qs.upload(k,ao(Wt),Sn,_t)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(qs.upload(k,ao(Wt),Sn,_t),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&xe.setValue(k,"center",it.center),xe.setValue(k,"modelViewMatrix",it.modelViewMatrix),xe.setValue(k,"normalMatrix",it.normalMatrix),xe.setValue(k,"modelMatrix",it.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){let $e=ut.uniformsGroups;for(let rn=0,xA=$e.length;rn<xA;rn++){let zi=$e[rn];pt.update(zi,hn),pt.bind(zi,hn)}}return hn}function Gu(P,et){P.ambientLightColor.needsUpdate=et,P.lightProbe.needsUpdate=et,P.directionalLights.needsUpdate=et,P.directionalLightShadows.needsUpdate=et,P.pointLights.needsUpdate=et,P.pointLightShadows.needsUpdate=et,P.spotLights.needsUpdate=et,P.spotLightShadows.needsUpdate=et,P.rectAreaLights.needsUpdate=et,P.hemisphereLights.needsUpdate=et}function ku(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(P,et,ht){let ut=mt.get(P);ut.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),mt.get(P.texture).__webglTexture=et,mt.get(P.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ht,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,et){let ht=mt.get(P);ht.__webglFramebuffer=et,ht.__useDefaultFramebuffer=et===void 0};let Hu=k.createFramebuffer();this.setRenderTarget=function(P,et=0,ht=0){X=P,T=et,G=ht;let ut=!0,it=null,It=!1,Rt=!1;if(P){let Pt=mt.get(P);if(Pt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(k.FRAMEBUFFER,null),ut=!1;else if(Pt.__webglFramebuffer===void 0)_t.setupRenderTarget(P);else if(Pt.__hasExternalTextures)_t.rebindTextures(P,mt.get(P.texture).__webglTexture,mt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Vt=P.depthTexture;if(Pt.__boundDepthTexture!==Vt){if(Vt!==null&&mt.has(Vt)&&(P.width!==Vt.image.width||P.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(P)}}let Xt=P.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Rt=!0);let Jt=mt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Jt[et])?it=Jt[et][ht]:it=Jt[et],It=!0):P.samples>0&&_t.useMultisampledRTT(P)===!1?it=mt.get(P).__webglMultisampledFramebuffer:Array.isArray(Jt)?it=Jt[ht]:it=Jt,b.copy(P.viewport),U.copy(P.scissor),Y=P.scissorTest}else b.copy(ft).multiplyScalar(Z).floor(),U.copy(xt).multiplyScalar(Z).floor(),Y=Bt;if(ht!==0&&(it=Hu),at.bindFramebuffer(k.FRAMEBUFFER,it)&&ut&&at.drawBuffers(P,it),at.viewport(b),at.scissor(U),at.setScissorTest(Y),It){let Pt=mt.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt.__webglTexture,ht)}else if(Rt){let Pt=et;for(let Xt=0;Xt<P.textures.length;Xt++){let Jt=mt.get(P.textures[Xt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Xt,Jt.__webglTexture,ht,Pt)}}else if(P!==null&&ht!==0){let Pt=mt.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pt.__webglTexture,ht)}M=-1},this.readRenderTargetPixels=function(P,et,ht,ut,it,It,Rt,Gt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=mt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt){at.bindFramebuffer(k.FRAMEBUFFER,Pt);try{let Xt=P.textures[Gt],Jt=Xt.format,Vt=Xt.type;if(!j.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=P.width-ut&&ht>=0&&ht<=P.height-it&&(P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Gt),k.readPixels(et,ht,ut,it,rt.convert(Jt),rt.convert(Vt),It))}finally{let Xt=X!==null?mt.get(X).__webglFramebuffer:null;at.bindFramebuffer(k.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(P,et,ht,ut,it,It,Rt,Gt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=mt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt)if(et>=0&&et<=P.width-ut&&ht>=0&&ht<=P.height-it){at.bindFramebuffer(k.FRAMEBUFFER,Pt);let Xt=P.textures[Gt],Jt=Xt.format,Vt=Xt.type;if(!j.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,se),k.bufferData(k.PIXEL_PACK_BUFFER,It.byteLength,k.STREAM_READ),P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Gt),k.readPixels(et,ht,ut,it,rt.convert(Jt),rt.convert(Vt),0);let ue=X!==null?mt.get(X).__webglFramebuffer:null;at.bindFramebuffer(k.FRAMEBUFFER,ue);let we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await xh(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,se),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,It),k.deleteBuffer(se),k.deleteSync(we),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,et=null,ht=0){let ut=Math.pow(2,-ht),it=Math.floor(P.image.width*ut),It=Math.floor(P.image.height*ut),Rt=et!==null?et.x:0,Gt=et!==null?et.y:0;_t.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,ht,0,0,Rt,Gt,it,It),at.unbindTexture()};let zu=k.createFramebuffer(),Vu=k.createFramebuffer();this.copyTextureToTexture=function(P,et,ht=null,ut=null,it=0,It=null){It===null&&(it!==0?(Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),It=it,it=0):It=0);let Rt,Gt,Pt,Xt,Jt,Vt,se,ue,we,ge=P.isCompressedTexture?P.mipmaps[It]:P.image;if(ht!==null)Rt=ht.max.x-ht.min.x,Gt=ht.max.y-ht.min.y,Pt=ht.isBox3?ht.max.z-ht.min.z:1,Xt=ht.min.x,Jt=ht.min.y,Vt=ht.isBox3?ht.min.z:0;else{let bn=Math.pow(2,-it);Rt=Math.floor(ge.width*bn),Gt=Math.floor(ge.height*bn),P.isDataArrayTexture?Pt=ge.depth:P.isData3DTexture?Pt=Math.floor(ge.depth*bn):Pt=1,Xt=0,Jt=0,Vt=0}ut!==null?(se=ut.x,ue=ut.y,we=ut.z):(se=0,ue=0,we=0);let pe=rt.convert(et.format),Wt=rt.convert(et.type),Ce;et.isData3DTexture?(_t.setTexture3D(et,0),Ce=k.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(_t.setTexture2DArray(et,0),Ce=k.TEXTURE_2D_ARRAY):(_t.setTexture2D(et,0),Ce=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,et.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,et.unpackAlignment);let ae=k.getParameter(k.UNPACK_ROW_LENGTH),hn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),fs=k.getParameter(k.UNPACK_SKIP_PIXELS),un=k.getParameter(k.UNPACK_SKIP_ROWS),ar=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ge.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ge.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Vt);let xe=P.isDataArrayTexture||P.isData3DTexture,Sn=et.isDataArrayTexture||et.isData3DTexture;if(P.isDepthTexture){let bn=mt.get(P),$e=mt.get(et),rn=mt.get(bn.__renderTarget),xA=mt.get($e.__renderTarget);at.bindFramebuffer(k.READ_FRAMEBUFFER,rn.__webglFramebuffer),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,xA.__webglFramebuffer);for(let zi=0;zi<Pt;zi++)xe&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mt.get(P).__webglTexture,it,Vt+zi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mt.get(et).__webglTexture,It,we+zi)),k.blitFramebuffer(Xt,Jt,Rt,Gt,se,ue,Rt,Gt,k.DEPTH_BUFFER_BIT,k.NEAREST);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(it!==0||P.isRenderTargetTexture||mt.has(P)){let bn=mt.get(P),$e=mt.get(et);at.bindFramebuffer(k.READ_FRAMEBUFFER,zu),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,Vu);for(let rn=0;rn<Pt;rn++)xe?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bn.__webglTexture,it,Vt+rn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bn.__webglTexture,it),Sn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.__webglTexture,It,we+rn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$e.__webglTexture,It),it!==0?k.blitFramebuffer(Xt,Jt,Rt,Gt,se,ue,Rt,Gt,k.COLOR_BUFFER_BIT,k.NEAREST):Sn?k.copyTexSubImage3D(Ce,It,se,ue,we+rn,Xt,Jt,Rt,Gt):k.copyTexSubImage2D(Ce,It,se,ue,Xt,Jt,Rt,Gt);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Sn?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(Ce,It,se,ue,we,Rt,Gt,Pt,pe,Wt,ge.data):et.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,It,se,ue,we,Rt,Gt,Pt,pe,ge.data):k.texSubImage3D(Ce,It,se,ue,we,Rt,Gt,Pt,pe,Wt,ge):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,It,se,ue,Rt,Gt,pe,Wt,ge.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,It,se,ue,ge.width,ge.height,pe,ge.data):k.texSubImage2D(k.TEXTURE_2D,It,se,ue,Rt,Gt,pe,Wt,ge);k.pixelStorei(k.UNPACK_ROW_LENGTH,ae),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,hn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,fs),k.pixelStorei(k.UNPACK_SKIP_ROWS,un),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ar),It===0&&et.generateMipmaps&&k.generateMipmap(Ce),at.unbindTexture()},this.initRenderTarget=function(P){mt.get(P).__webglFramebuffer===void 0&&_t.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?_t.setTextureCube(P,0):P.isData3DTexture?_t.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?_t.setTexture2DArray(P,0):_t.setTexture2D(P,0),at.unbindTexture()},this.resetState=function(){T=0,G=0,X=null,at.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var{sin:ve,cos:Qe,PI:kc,abs:Kr,pow:Gc}=Math,Ne=kc*2,Li=(i,t)=>Math.sign(i)*Gc(Kr(i),t);function Ln(){let i=[],t=[],e=[];function n(A,c,h,p,f=!1){let C=i.length/3,E=A+(f?0:1);for(let g=0;g<=c;g++)for(let d=0;d<E;d++){let Q=h(d/A,g/c,g,d),v=typeof p=="function"?p(d/A,g/c,g,d):p,I=i.length/3,D=I+1===C+(g+1)*E?I+1-E:I+1;i.push(...Q),t.push(...typeof v=="number"?[v,v,v]:v),g<c&&(f||d<A)&&e.push(I,D,I+E,D,D+E,I+E)}}function s(A,c,h=12,p=1,f,C=!0){if(n(h,A.length-1,(E,g,d)=>{let[Q,v,I,D=0,T=0]=A[d],G=[D+v*Li(ve(E*Ne),p),Q,T+I*Li(Qe(E*Ne),p)];return f?f(G,E*Ne,d):G},(E,g,d)=>{let Q=A[d][5]??1;return typeof c=="number"?Q*c:c.map(v=>v*Q)},!0),C)for(let E of[0,A.length-1]){let[g,d,Q,v=0,I=0]=A[E];n(h,1,(D,T)=>[v+T*d*Li(ve(D*Ne),p)*(E?-1:1),g,I+T*Q*Li(Qe(D*Ne),p)],c,!0)}}function r(A,c,h,p,f,C,E,g=10,d=6,Q=0){n(g,d,(v,I)=>{let D=(I-.5)*kc,T=p*Qe(D)*ve(v*Ne),G=f*ve(D);return[A+T*Qe(Q)-G*ve(Q),c+G*Qe(Q)+T*ve(Q),h+C*Qe(D)*Qe(v*Ne)]},E,!0)}function o(A,c,h,p=6){let f=A.map(g=>new W(...g)),C=new W(0,0,1),E=f.map((g,d)=>{let Q=f[Math.min(d+1,f.length-1)].clone().sub(f[Math.max(d-1,0)]).normalize();Kr(C.dot(Q))>.98&&C.set(0,1,0);let v=new W().crossVectors(Q,C).normalize(),I=C=new W().crossVectors(v,Q).normalize();return[v,I]});n(p,f.length-1,(g,d,Q)=>{let v=A[Q][3]??c;return f[Q].clone().addScaledVector(E[Q][0],v*ve(g*Ne)).addScaledVector(E[Q][1],v*Qe(g*Ne)).toArray()},h,!0)}function a(A,c,h,p,f,C,E){let g=[[0,1,2],[1,2,0],[2,0,1]];for(let d=0;d<3;d++)for(let Q of[-1,1])n(1,1,(v,I)=>{let D=[A,c,h],T=[p,f,C],[G,X,M]=g[d];return D[M]+=Q*T[M]/2,D[G]+=(v-.5)*Q*T[G],D[X]+=(I-.5)*T[X],D},E)}function l(){let A=new ie;return A.setAttribute("position",new te(i,3)),A.setAttribute("color",new te(t,3)),A.setIndex(e),A.computeVertexNormals(),A}return{patch:n,oval:r,loft:s,cord:o,block:a,done:l}}var Xn=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i));function Qm({loft:i,oval:t,cord:e,patch:n,block:s},r,o){let a=[.96,1.06,1,.99,1.04,.97,1.023,.997][r],l=[0,1,2,0,1,2,2,2][r];if(i([[1.37,.078,.074],[1.585,.07,.075]],.8,9),i([[1.433,.095,.093],[1.467,.091,.09],[1.481,.09,.091],[1.485,.086,.089],[1.502,.091,.088],[1.515,.082,.081]],.51,12),o){i([[1.537,.031,.044,.051,.73],[1.545,.045,.058,.05,.88],[1.556,.059,.073,.041,1],[1.565,.065,.077,.033,1],[1.582,.074,.093,.018,.94],[1.602,.082,.099,.011,.96],[1.624,.088,.098,.009,1.04],[1.637,.091,.1,.006,.92],[1.651,.091,.102,0,.76],[1.66,.09,.104,0,.9],[1.67,.089,.106,0,1.03],[1.686,.089,.105],[1.706,.09,.104],[1.73,.086,.1],[1.76,.071,.079],[1.78,.032,.042]].map(([h,p,f,C,E])=>[h,p*a,f,0,C,E]),1,40,.86,([h,p,f],C,E)=>{if(Qe(C)>0){let g=Kr(h);f+=Math.exp(-(((g-.046)/.024)**2))*([0,0,0,0,0,0,.006,.002,-.005,-.004,.002][E]||0),f+=Math.exp(-((h/.03)**2))*([0,0,.001,.001,.003,.003][E]||0)}return[h,p,f]}),i([[1.601,.006,.007,0,.118,.44],[1.607,.015,.014,0,.118],[1.613,.014,.019,0,.119],[1.628,.011,.015,0,.113],[1.65,.009,.01,0,.105],[1.673,.012,.007,0,.1]],1,12);for(let h of[-1,1]){let p=(g,d,Q=.101)=>[h*g*a,d,Q];t(...p(.09,1.624,.002),.014,.031,.021,.92,10,7,-h*.21),t(...p(.097,1.626,.013),.008,.019,.011,.48,8,6),t(...p(.097,1.62,.018),.007,.01,.008,.92,8,5),e([[h*.093*a,1.602,.012,.0035],[h*.102*a,1.623,.021,.003],[h*.104*a,1.644,.016,.004],[h*.097*a,1.651,.006,.003],[h*.091*a,1.65,-.004,.002]],.004,1.02),t(h*.012,1.609,.119,.008,.008,.009,.89),t(h*.009,1.604,.124,.004,.0024,.004,.24,8,5);let f=(.035+.0014*ve(r*1.74))*a,C=1.649+(r%2?0:.002),E=(g,d,Q,v=0)=>[h*(f+g*.02),C+d+Q*(1-g*g)+g*(r%3===1?.001:.003),.098-.0085*g+.0015*(1-g*g)+v];n(10,4,(g,d)=>E(2*g-1,0,.0054*(d*2-1),.0015*ve(d*kc)),.88),t(h*f,C,.101,.0047,.0049,.0019,.3,12,6),e(Xn(10,g=>E(2*g-1,0,.0053,7e-4)),.00165,.22),e(Xn(10,g=>E(2*g-1,.0017,.006,5e-4)),.0024,.98),e(Xn(10,g=>E(2*g-1,-5e-4,-.005,-1e-4)),.0017,.73),e(Xn(10,g=>E(2*g-1,.0045,.007,0)),.001,.48),e(Xn(9,g=>[h*(.012+.055*g)*a,1.665+(.005+.003*Qe(r*4))*ve(g*2.75)+(r%2?.001:-.002),.107-.026*Gc(g,1.65),.0045-.004*g*g]),.003,.32),l!==2&&e(Xn(10,g=>[h*(.002+.04*g),1.598-(l===1?.013:.006)*Gc(g,1.5),.117-.012*g,.002+.004*ve(g*3.6)]),.003,.3)}for(let h of[-1,1])e(Xn(12,p=>{let f=p*2-1;return[f*.026,1.583+h*.0026*(1-f*f)+.002*f*f,.116-.005*f*f,.001+.0027*(1-f*f)]}),.002,.83);e(Xn(12,h=>[.052*(h-.5),1.583+.006*(h-.5)**2,.117-.021*(h-.5)**2]),9e-4,.27),l===1&&e([[0,1.568,.112,.006],[0,1.547,.11,.011],[0,1.521,.096,.001]],.004,.33)}else{i([[1.54,.053,.064,0,.029],[1.59,.085,.095,0,.011],[1.698,.093,.103],[1.765,.069,.079]],.98,8,.8),t(0,1.642,.108,.012,.03,.021,.93,5,3);for(let c of[-1,1])t(.037*c,1.648,.099,.024,.005,.007,.36,6,3,c*.07),t(.034*c,1.661,.103,.026,.004,.006,.26,6,3,c*.06),t(.089*c,1.626,.001,.017,.029,.019,.92,6,4),l!==2&&t(.019*c,1.591,.111,.021,.004,.005,.24,6,3,-.19*c);t(0,1.578,.119,.019,.003,.005,.32,5,3)}let A=(c,h)=>[.102*a*Li(ve(c),.84)*Qe(h*1.55),1.668+.129*ve(h*1.57)+(.067*Qe(c)-.01)*(1-h),.117*Li(Qe(c),.84)*Qe(h*1.55)-.006];if(r!==4&&n(o?36:8,o?9:3,(c,h)=>A(c*Ne,h),.46,!0),o&&r!==4)for(let c=0;c<32;c++)e(Xn(8,h=>A(c*Ne/32+h*.4,h)),.00265,.71,4);if(r===4){i([[1.687,.1,.115],[1.714,.101,.117],[1.724,.103,.118],[1.78,.088,.105,0,-.015],[1.805,.078,.092,0,-.039]],.41,14,.63),i([[1.692,.101,.117],[1.7,.105,.12],[1.706,.101,.119]],.57,14,.63,null,!1),s(0,1.825,-.088,.12,.078,.06,.43);for(let c of[-1,1])e([[c*.08,1.72,.035],[c*.092,1.63,.045],[c*.071,1.558,.039],[0,1.53,.079]],.005,.53)}else{let c=r===3||r===7?0:r===6?.039:-.045,h=r===3||r===7?-.084:-.013;if(t(c,1.782,h,.039,.047,.045,.5,o?14:7,o?9:4,.25),t(c-.009,1.815,h-.002,.033,.03,.035,.46),o)for(let p=-3;p<=3;p++)e(Xn(14,f=>[c-.006+.037*Qe(f*Ne),1.813+.028*ve(f*Ne),h+p*.008]),.0036,.56,4),Kr(p)<2&&e(Xn(14,f=>[c+.039*Qe(f*Ne),1.793+p*.005,h+.044*ve(f*Ne)]),.003,.7,4)}}function Hc(i,t){let e=Ln(),{loft:n,oval:s,block:r,cord:o,patch:a}=e,l=i>1&&i<6,A=i%3,c=t?16:7;r(0,.026,0,.42,.052,.382,.48);for(let f of[-1,1]){let C=f*.115,E=.027*f*(i%2?1:-1);if(n([[.053,.057,.148,C,E+.036],[.083,.059,.147,C,E+.04],[.11,.05,.134,C,E+.042],[.157,.054,.082,C,E]],.69,c,.68,([g,d,Q])=>[g+f*.12*(Q-E),d+.034*Math.max(0,(Q-E-.14)/.045)**2,Q]),n([[.111,.052,.065,C,E],[.243,.068,.074,C,E],[.393,.072,.078,C,E],[.5,.064,.067,C,E],[.533,.089,.087,C,E],[.641,.09,.093,C,E]],.68,c),t)for(let g=0;g<6;g++){let d=.168+g*.054,Q=.064+.01*ve(g*.6);n([[d,Q,Q+.004,C,E],[d+.009,Q+.001,Q+.006,C,E]],.88,c,1,([v,I,D])=>[v,I+.11*(v-C),D],!1)}}if(n([[.574,.237,.17,0,0,.62],[.593,.235,.17],[.722,.209,.153],[.88,.205,.14],[1.085,.18,.12],[1.32,.216,.142],[1.398,.218,.116],[1.422,.204,.112],[1.481,.092,.086]],.82,c*2,.83,([f,C,E],g)=>[f,C+.013*Qe(g),E+ve(g*14)*.005*Math.max(0,1.2-C)]),t){o([[-.213,.586,.068],[-.149,.687,.141],[-.102,.821,.143],[-.097,.984,.131],[-.117,1.13,.118]],.009,.63);for(let f=0;f<5;f++)o([[.14,.789-f*.04,.111,.002],[.047,.832-f*.02,.151,.007],[0,.854-f*.02,.145,.001]],.007,.94)}if(o([[.085,1.456,-.011],[.082,1.444,.079],[.01,1.384,.137],[-.106,1.3,.137],[-.173,1.239,.104],[-.198,1.204,.061]],.028,.63,8),o([[-.092,1.453,-.01],[-.069,1.448,.087],[.006,1.378,.15],[.038,1.348,.136,.013],[.051,1.33,.108,.001]],.025,.88,8),!l)n([[.993,.196,.138],[1.061,.194,.135]],.46,c,.8),r(.055,1.023,.137,.074,.061,.021,.86);else if(n([[.83,.235,.169],[.985,.213,.15],[1.15,.212,.147],[1.325,.236,.166],[1.398,.198,.123],[1.414,.111,.107]],.52,c,.78),t){let C=(E,g,d=0)=>{let Q=(E-.5)*Ne/24,v=.826+.077*g,I=Kr(g-3.5)/3.5;return[(.209+.025*I+d)*Li(ve(Q),.78),v+.019*Qe(Q*2)*g/7,(.15+.018*I+d)*Li(Qe(Q),.8)]};for(let E=0;E<7;E++)for(let g=0;g<24;g++){let d=(v,I)=>C(g+v*.951,E+I*.95,.004+.007*I),Q=.83+.065*ve(g*57+E*33);a(2,2,d,(v,I)=>Q*(.81+.28*I));for(let v of[0,1])a(2,1,(I,D)=>C(g+I*.951,E+v*.95,(.004+.007*v)*D),.69);if(g<=4||g>=20)for(let v of[.2,.77])s(...d(v,.72),.0037,.0048,.0037,1.02,4,3)}for(let E of[-1,1]){o([[E*.126,1.315,.134],[E*.127,1.385,.12],[E*.126,1.427,.073],[E*.14,1.427,-.04],[E*.14,1.364,-.118]],.017,.86);for(let g=0;g<3;g++)n([[1.214+.064*g,.091,.115,E*.222,0],[1.267+.064*g,.08,.111,E*.214,0],[1.292+.064*g,.06,.09,E*.201,0],[1.301+.064*g,.04,.071,E*.189,0]],.77+.12*(g%2),12,.91)}}for(let f of[-1,1]){let C=A===0?f<0?.04:.336:A===1?f>0?.05:.362:.253,E=C<.1?.775:A===1?1.161:1.016;i===6&&(C=f>0?.264:.279,E=f>0?.919:1.085),i===7&&(C=f<0?.072:.29,E=f<0?.758:1.233);let g=f*(C<.1?.262:A===2?.058:i===6?.074:.167),d=f*.219,Q=f*.26;if(o([[f*.16,1.384,-.011,.07],[d,1.339,0,.092],[Q,1.11,.01,.077],[Q,1.041,.043,.083],[(g+Q)/2,(1.011+E)/2,C*.433,.079],[g,E,C*.82,.077]],.08,.83,c),t){for(let T=0;T<3;T++)o([[d,1.178-.044*T,.033,.004],[f*.324,1.209-.044*T,.023,.012],[f*.29,1.134-.04*T,-.041,.003]],.009,.92);let D=[g,E,C*.82];o([[(g+Q)*.5,(1.011+E)/2,C*.433,.081],D],.08,.71,c),o([D,[g,C<.1?E-.016:E,C*.89,.07],[g,C<.1?E-.019:E,C*.886,.043]],.079,.45,c)}let v=E-(C<.1?.079:0),I=C<.1?C:C+.018;if(o([[g,E,C*.72,.056],[g,C<.1?E-.045:E,C*.934,.045],[g,v,I,.042]],.045,.91,t?10:5),s(g,v,I,.046,.062,.057,.98,c,t?7:4),t){for(let D=0;D<4;D++)s(g-f*.011,v-.031+D*.021,I+.032,.034,.012,.028,.89,9,5);s(g-f*.038,v+.025,I+.017,.018,.033,.021,.91,9,5,f*.32)}}Qm(e,i,t);let h=e.done(),p=h.attributes.position;for(let f=0;f<p.count;f++){let C=p.getX(f),E=p.getY(f),g=p.getZ(f);if(E<1.48)continue;let d=Math.min(1,(E-1.48)/.061);p.setXYZ(f,C*(1+d*(.046*ve(i*1.9)+.044*Qe(i*1.4)*Math.max(0,(1.68-E)/.14))),E+d*((E-1.67)*.058*ve(i*2.91)-.006),g+d*Math.max(0,(1.636-E)/.086)*.007*Qe(i*2.734))}return h}function $h(){let i=Ln(),{loft:t,patch:e,cord:n,oval:s}=i;function r(a,l){e(22,a.length-1,(A,c,h)=>{let[p,f,C,E]=a[h];return[C*ve(A*Ne),f-E*Qe(A*Ne),p]},l,!0)}r([[-.89,1.116,.01,.033],[-.853,1.09,.132,.152],[-.782,1.085,.197,.206],[-.66,1.078,.226,.242],[-.55,1.064,.231,.243],[-.416,1.045,.232,.24],[-.265,1.018,.25,.267],[-.113,1.012,.274,.292],[.075,1.015,.271,.286],[.225,1.025,.241,.274],[.379,1.035,.224,.26],[.46,1.035,.186,.208],[.513,1.045,.11,.134],[.535,1.069,.01,.01]],.93),t([[1.044,.189,.23,0,.293],[1.168,.201,.302,0,.29],[1.234,.182,.298,0,.31],[1.334,.15,.257,0,.376],[1.451,.119,.198,0,.465],[1.54,.102,.157,0,.56],[1.619,.084,.117,0,.628],[1.657,.05,.06,0,.646]],.97,20);let o=[[0,1.286,.01,.044],[0,1.36,.116,.044],[0,1.458,.217,.041],[0,1.558,.344,.038],[0,1.64,.458,.037],[0,1.66,.604,.042],[0,1.655,.728,.031],[0,1.605,.796,.016]];n(o,.04,.55,12);for(let a=0;a<o.length-1;a++)for(let l=0;l<8;l++){let[A,c,h,p]=o[a],f=o[a+1],C=c+(f[1]-c)*l/8,E=h+(f[2]-h)*l/8;for(let g of[-1,1])n([[g*p,C-.026,E+.036,.005],[g*(p+.002),C,E,.004],[g*p*.6,C+.035,E-.016,.002]],.003,.64,4)}for(let a of[-1,1]){let l=a*.151;for(let A of[!0,!1]){let c=A?.314:-.65;t((A?[[.003,.056,.072,.024],[.043,.049,.056,.018],[.066,.041,.048,.006],[.128,.038,.04,-.018],[.16,.043,.047,-.02],[.195,.031,.036,-.016],[.39,.031,.043,-.025],[.439,.046,.054,-.021],[.49,.046,.049,-.024],[.531,.04,.046,-.032],[.671,.057,.067,-.055],[.771,.075,.084,-.065],[.864,.091,.114,-.037],[.968,.096,.14,-.006],[1.061,.089,.12,-.008],[1.16,.048,.064,-.078]]:[[.003,.056,.071,.005],[.054,.048,.06,-.003],[.123,.036,.048,-.034],[.161,.043,.049,-.044],[.225,.032,.039,-.037],[.376,.035,.045,-.039],[.463,.045,.06,-.058],[.514,.053,.074,-.053],[.619,.067,.086,-.012],[.724,.075,.123,.075],[.827,.082,.145,.074],[.924,.097,.176,.008],[1.044,.097,.193,-.015],[1.184,.076,.147,-.026],[1.254,.045,.091,-.042]]).map(([p,f,C,E])=>[p,f,C,l,c+E,p<.06?.47:.84]),1,14)}}r([[.491,1.491,.01,.03],[.554,1.486,.088,.098],[.652,1.5,.126,.139],[.736,1.501,.119,.132],[.791,1.486,.104,.117],[.847,1.451,.092,.103],[.954,1.39,.071,.086],[1.016,1.363,.078,.087],[1.067,1.345,.081,.078],[1.108,1.332,.061,.054],[1.12,1.332,.005,.014]],.99),s(0,1.289,1.02,.076,.048,.091,.88,15,10);for(let a of[-1,1])s(a*.079,1.468,.681,.059,.093,.106,.96,15,9),s(a*.096,1.531,.777,.026,.024,.034,.52,14,8),s(a*.107,1.534,.782,.018,.017,.019,.87,12,8),n([[a*.117,1.519,.734],[a*.126,1.553,.766],[a*.112,1.553,.803],[a*.085,1.536,.855]],.009,1,8),t([[1.58,.039,.048,a*.062,.65],[1.629,.041,.043,a*.078,.646],[1.687,.024,.03,a*.094,.66],[1.732,.003,.005,a*.099,.681]],.88,12),s(a*.087,1.666,.691,.016,.042,.008,.36,12,6,-a*.2),s(a*.063,1.363,1.072,.027,.032,.028,.94),s(a*.073,1.363,1.088,.013,.021,.013,.31),n([[a*.064,1.313,.995],[a*.079,1.309,1.053],[a*.057,1.302,1.099],[0,1.303,1.117]],.005,.26);n([[0,1.232,-.773,.062],[0,1.177,-.902,.065],[0,1.109,-.934,.049],[0,1.059,-.942,.061],[0,.931,-.951,.053],[0,.813,-.958,.027],[0,.796,-.96,.001]],.04,.65,14);for(let a=-3;a<=3;a++)n([[a*.011,1.051,-.991,.006],[a*.014,.959,-.991,.005],[a*.007,.838,-.979,.004]],.006,.72);return i.done()}function tu(i){let t=Ln(),{loft:e,block:n,oval:s,cord:r}=t,o=i<2||i>=6;for(let a of[-1,1]){e([[.051,.063,.128,a*.116,.035],[.14,.055,.068,a*.114],[.604,.078,.083,a*.115]],.61,5);let l=i%3===0?a>0:i%3===1?a<0:!0;r([[a*.173,1.378,0],[a*.245,1.268,0],[a*.271,1.008,.032],[a*.178,l?1.076:.714,l?.365:.022,.045]],.083,.76,5)}return e([[.574,.237,.167,0,0,.62],[.841,.213,.162],[1.01,.193,.14],[1.342,.217,.152],[1.447,.118,.096]],o?.84:.77,7,.76),o&&e([[.994,.198,.146],[1.061,.193,.141]],.43,7,.75,null,!1),e([[1.429,.077,.072],[1.525,.076,.071],[1.561,.069,.09,0,.022,1.9],[1.68,.096,.113,0,.006,2.2],[1.764,.078,.092]],.49,7,.75),s(-.038,1.789,-.008,.044,.051,.044,.52,5,3),i===4&&n(0,1.773,-.038,.18,.133,.207,.5),t.done()}var{sin:Ee,cos:He,PI:js,abs:Sm,pow:eu}=Math,Mn=(i,t=1)=>new Ot(i).multiplyScalar(t).toArray(),qr=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i));function bm(i){let{loft:t,patch:e,cord:n,oval:s,block:r,done:o}=Ln(),a=Mn([4675412,8863021,4473926,6898488][i]),l=Mn([3359810,6896176,4013120,5584171][i]),A=Mn(8679778),c=Mn(2959657),h=Mn(10700335),p=Mn(13142616),f=Mn([12159345,12096640,12488059,11241331][i]),C=Mn(8476997),E=Mn(4470319);t([[.001,.194,.16,0,.014],[.022,.194,.16,0,.014],[.029,.188,.151,0,.014]],A,16,.23);for(let M of[-1,1]){let w=M*.088,b=([U,Y,N])=>[U+M*.101*N,Y,N];t([[.03,.066,.143,w,.028],[.048,.065,.141,w,.028],[.051,.062,.139,w,.028]],c,12,.33,b),t([[.05,.062,.139,w,.029],[.083,.064,.138,w,.028],[.101,.064,.098,w,-.009],[.122,.057,.08,w,-.014]],A,12,.5,b);for(let U=0;U<4;U++)n([[w-.046,.093,.077+U*.017],[w,.101-U*.003,.087+U*.017],[w+.05,.094,.077+U*.017]],.0025,c,5);t([[.092,.071,.077,w,-.015,.69],[.12,.071,.077,w,-.015],[.243,.083,.092,w,-.025],[.383,.087,.097,w,-.022],[.47,.084,.09,w,-.012],[.669,.082,.099,w,0,.65]],Mn(4408386),14,.69,([U,Y,N],V)=>[U,Y+.009*Ee(V+1),N-.004*He(5*V+Y*4)])}let g=([M,w,b],U)=>{let Y=Math.max(0,1-w);return[M,w+Y*(.1*He(U)+.018*Ee(3*U)),b+.012*Ee(14*U+2*w)*Y+.008*Y*He(8*U)]};t([[.444,.214,.18,0,-.013,.43],[.45,.217,.184,0,-.015,.84],[.625,.202,.172,0,0,.9],[.786,.177,.153],[.943,.153,.137,0,.01,.76],[1.014,.157,.138,0,.015],[1.128,.163,.14,0,.019],[1.285,.184,.134,0,.015],[1.397,.183,.111,0,.008],[1.44,.156,.092],[1.485,.079,.079]],a,42,.8,g);for(let[M,w,b]of[[.431,.017,c],[.449,.012,h],[.484,.004,p]])t([[M,.219,.188,0,-.014],[M+w,.219,.188,0,-.014]],b,42,.8,g,!1);for(let M of[-1,1])for(let w=0;w<4;w++)n([[M*(.079+w*.026),.462,.174-w*.012,.001],[M*(.053+w*.031),.632,.174-w*.012,.007],[M*(.043+w*.027),.844,.156-w*.015,.002]],.005,l,5);t([[.9,.168,.148,0,.011],[.941,.167,.146,0,.011]],c,22,.75);for(let M of[-.017,.027])n([[-.168,.927,M],[-.192,.848,M],[-.198,.784,M]],.006,c);t([[.676,.015,.031,-.211],[.69,.022,.045,-.21],[.789,.019,.038,-.199],[.797,.018,.038,-.194]],Mn(6108711),10,.49);for(let M of[-1,1]){t([[.916,.044,.053,.165,.138],[.936,.073,.071,.178,.107],[.963,.088,.089,.183,.092],[1.047,.081,.092,.188,.061],[1.081,.088,.087,.187,.042],[1.139,.074,.081,.185,.023],[1.257,.074,.073,.179,.007],[1.361,.061,.078,.167,-.001],[1.419,.056,.072,.149,.001],[1.449,.032,.059,.119,.004]].map(([U,Y,N,V,K])=>[U,Y,N,M*V,K]),a,18,.95,([U,Y,N],V)=>[U+.003*Ee(V*4+Y*14),Y+.012*He(V),N]);let b=(U,Y,N=0)=>{let V=U*2*js,K=.079+.022*Y+.0033*He(29*Y+3*Ee(V))+N,nt=.187*(1-Y)+.015*M*Y,Z=.117+.109*Ee(Y*js/2),J=.992-.079*Ee(2.25*Y)+.009*Ee(2.3*i),ot=.84*(1-Y);return[M*(nt+Ee(ot)*K*He(V)),J+Ee(V)*K*(1.16+.048*He(5*V+Y*11)),Z+He(ot)*K*He(V)]};e(24,22,(U,Y)=>b(U,Y),(U,Y)=>a.map(N=>N*(.91+.14*He(29*Y+3*Ee(U*2*js)))),!0);for(let[U,Y,N]of[[.739,.994,l],[.755,.778,h],[.894,.913,p],[.96,1,h]])e(24,5,(V,K)=>b(V,U+(Y-U)*K,N===l?.002:.004),N,!0);for(let U=0;U<3;U++)n([[M*.239,1.073+U*.062,.017,.002],[M*.211,1.031+U*.056,.115,.008],[M*.161,1.01+U*.055,.128,.002]],.005,l)}function d(M,w,b){e(2,M.length-1,(U,Y,N)=>{let[V,K,nt]=M[N];return[V+(U-.5)*w,K,nt+.003*Ee(U*js)]},b)}t([[1.423,.083,.08],[1.581,.064,.073,0,.024]],f,18);let Q=[[.058,1.461,.041],[.065,1.446,.08],[.046,1.407,.121],[.007,1.353,.151],[-.069,1.248,.16],[-.111,1.157,.145],[-.133,1.099,.121],[-.14,1.055,.078]],v=[[-.058,1.461,.046],[-.071,1.436,.096],[-.048,1.396,.122],[-.01,1.349,.149],[.004,1.33,.145]];for(let M of[v,Q])d(M,.057,c),d(M.map(([w,b,U])=>[w,b,U+.005]),.035,h),d(M.map(([w,b,U])=>[w+.015,b,U+.008]),.005,p);for(let M=0;M<3;M++)n([[.107-M*.02,1.363-M*.067,.13,.002],[.006-M*.018,1.222-M*.075,.169,.007],[-.082-M*.031,1.107-M*.063,.154,.002]],.008,l,6);t([[1.432,.096,.089,0,.007],[1.461,.107,.108,0,.019],[1.503,.104,.103,0,.023],[1.528,.077,.078,0,.024]],l,22,.89,([M,w,b],U)=>[M,w-.018*He(U),b+.008*Ee(U*4)]),t([[1.466,.111,.106,0,.021],[1.481,.111,.11,0,.021]],h,22,.89,([M,w,b],U)=>[M,w-.021*He(U),b+.008*Ee(U*4)]);let I=[1.004,.962,1.032,.992][i],D=[[1.514,.038,.051,.053,.71],[1.523,.052,.066,.047,.9],[1.541,.064,.079,.035],[1.561,.073,.094,.017],[1.582,.081,.098,.01],[1.6,.084,.101,.005],[1.618,.086,.101,.003,.88],[1.63,.087,.103,.002,.91],[1.64,.086,.105,0,1.03],[1.679,.086,.103],[1.71,.084,.094],[1.734,.059,.079],[1.749,.024,.042]],T=.028;t(D.map(([M,w,b,U=0,Y])=>[M,w*I,b,0,U+T,Y]),f,32,.85,([M,w,b],U,Y)=>[M,w,b+Math.exp(-(((Sm(M)-.039)/.023)**2))*([0,0,0,0,.005,.006,-.005,-.003][Y]||0)]),t([[1.577,.006,.006,0,.146],[1.581,.013,.012,0,.148],[1.591,.011,.016,0,.147],[1.616,.01,.012,0,.134],[1.641,.011,.009,0,.126]],f,10);for(let M of[-1,1]){s(M*.087,1.595,.03,.014,.032,.018,f,10,7,-M*.22),s(M*.095,1.598,.038,.008,.019,.01,C),s(M*.011,1.583,.148,.0082,.006,.009,f);let w=(b,U,Y=0)=>[M*(.035+.021*b)*I,1.619+U*(1-b*b)+.002*b,.128-.0085*b+Y];e(8,3,(b,U)=>w(2*b-1,.0045*(U*2-1),Ee(U*js)*.0015),Mn(12887435)),s(M*.035*I,1.618,.13,.0046,.0045,.002,E,8,5),n(qr(9,b=>w(2*b-1,.0045,.001)),.0015,c,4),n(qr(9,b=>w(2*b-1,-.0046,0)),.0012,C,4),n(qr(9,b=>[M*(.014+.047*b)*I,1.633+.006*Ee(b*2.8)-.003*He(i),.135-.02*eu(b,1.61),.0041-.0038*b*b]),.004,E,5),i!==2&&n(qr(9,b=>[M*(.002+.039*b),1.572-(i===2?.006:.012)*eu(b,1.53),.146-.015*b,.002+.0035*Ee(b*3.6)]),.004,E,5)}for(let M of[-1,1])n(qr(8,w=>[w*.046-.023,1.556+M*.0023,.144-.019*(w-.5)**2,.001+.0024*Ee(w*js)]),.003,Mn(10770754),5);(i===3||i===0)&&n([[0,1.541,.142,.006],[0,1.528,.141,.008],[0,1.49,.124,.001]],.004,E),t([[1.55,.072,.048,0,-.019],[1.645,.096,.082,0,-.002],[1.707,.095,.109,0,.02],[1.749,.064,.091,0,.02]],E,18,.84),t([[1.682,.092,.114,0,.023],[1.7,.095,.119,0,.021],[1.71,.092,.117,0,.021],[1.749,.08,.103,0,.009],[1.762,.062,.099,0,.004]],c,20,.79);for(let M of[-1,1])t([[1.736,.024,.1,.026*M,.009],[1.78,.023,.124,.028*M,-.023],[1.789,.023,.126,.028*M,-.025]],E,12,.41,([w,b,U])=>[w,b+Math.max(0,.05-U)*.242,U]),n([[M*.092,1.699,.04],[M*.092,1.603,.057],[M*.068,1.535,.082],[0,1.5,.117]],.006,c,6);let G=o(),X=G.attributes.position;for(let M=0;M<X.count;M++){let w=X.getY(M),b=X.getX(M),U=X.getZ(M);if(w<1.5)continue;let Y=.067+.019*i,N=(i-1.5)*.036,V=w-1.51;X.setXYZ(M,b*He(N)+U*Ee(N),1.51+V*He(Y)-U*Ee(Y),U*He(Y)+V*Ee(Y)-b*Ee(N))}return G.computeVertexNormals(),G}function nu(i,t){let e=new Bn({vertexColors:!0,side:fe,emissive:591621});e.onBeforeCompile=s=>{s.vertexShader=`varying vec3 fired;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fired=position;`),s.fragmentShader=`varying vec3 fired;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cell=fract(floor(fired*492.)*vec3(.1031,.103,.0973));
    cell+=dot(cell,cell.yxz+33.33);
    float speck=fract((cell.x+cell.y)*cell.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.21,.138,.087),.086+smoothstep(.975,1.,speck)*.22);
    diffuseColor.rgb*=.918+.157*speck;
   `)};let n=new _e;for(let s=0;s<4;s++){let r=t.filter((a,l)=>l%4===s);if(!r.length)continue;let o=new An(bm(s),e,r.length);o.name="\u957F\u51A0\u8896\u624B\u4FD1 "+(s+1),o.castShadow=o.receiveShadow=!0,r.forEach(([a,l,A=0,c=0],h)=>{n.position.set(a,c,l),n.rotation.y=A,n.scale.set(1+.032*Ee(h*2+s),.982+.017*Ee(9*h+4*s),1),n.updateMatrix(),o.setMatrixAt(h,n.matrix),o.setColorAt(h,new Ot().setScalar(.93+.09*He(h*1.22+s*5)))}),i.add(o)}}function oA(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ie,A=0;for(let c=0;c<i.length;++c){let h=i[c],p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(A,f,c),A+=f}}if(e){let c=0,h=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let C=0;C<f.count;++C)h.push(f.getX(C)+c);c+=i[p].attributes.position.count}l.setIndex(h)}for(let c in r){let h=iu(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<h;++p){let f=[];for(let E=0;E<o[c].length;++E)f.push(o[c][E][p]);let C=iu(f);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(C)}}return l}function iu(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let c=i[A];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new re(o,e,n),l=0;for(let A=0;A<i.length;++A){let c=i[A];if(c.isInterleavedBufferAttribute){let h=l/e;for(let p=0,f=c.count;p<f;p++)for(let C=0;C<e;C++){let E=c.getComponent(p,C);a.setComponent(p+h,C,E)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var zc=new Map,su=new es({vertexColors:!0,side:fe,shininess:30,specular:11969145,emissive:1117446});su.onBeforeCompile=i=>{i.vertexShader=`varying vec3 metalPoint;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
metalPoint=position;`),i.fragmentShader=`varying vec3 metalPoint;
`+i.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 k=metalPoint*55.;
 float p=sin(k.x+sin(k.z*2.))+cos(k.y*1.4+k.z)+.7*sin(3.*k.y+2.*k.x);
 float f=fract(sin(dot(floor(metalPoint*950.),vec3(117.,331.,257.)))*246.7);
 diffuseColor.rgb*=.83+.23*f+.055*p;
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.36,1.2,1.5),.82*smoothstep(.95,2.6,p+f*.38));
 `)};function Tm(i){let t=i!=="swan",e=i==="craneUp",{sin:n,cos:s,PI:r}=Math,o=[],a=11639141,l=6721920,A=4478030,c=13805655,h=12236695,p=2895661;function f(b,U){b.deleteAttribute("uv");let Y=new Ot(U),N=b.attributes.position.count,V=new Float32Array(N*3);for(let K=0;K<N;K++)Y.toArray(V,K*3);b.setAttribute("color",new re(V,3)),o.push(b)}function C(b,U,Y,N,V,K,nt,Z=0,J=0){f(new en(1,12,8).scale(V,K,nt).rotateX(Z).rotateY(J).translate(U,Y,N),b)}function E(b,U,Y=.004,N=10){let V=new En(U.map(K=>new W(...K)));f(new ts(V,N,Y,6,!1),b)}function g(b,U,Y=16,N=(U.length-1)*3){let V=new En(U.map(([ot,ft,xt,Bt,bt])=>new W(bt||0,ft,ot))),K=new En(U.map(([ot,ft,xt,Bt],bt)=>new W(xt,Bt,bt*.1))),nt=[],Z=[];for(let ot=0;ot<=N;ot++){let ft=ot/N,xt=V.getPoint(ft),Bt=K.getPoint(ft),bt=V.getTangent(ft),Tt=bt.clone().cross(new W(1,0,0)).normalize(),ct=Tt.clone().cross(bt);for(let st=0;st<Y;st++){let wt=2*r*st/Y;if(nt.push(...xt.clone().addScaledVector(ct,s(wt)*Bt.x).addScaledVector(Tt,n(wt)*Bt.y).toArray()),ot){let Qt=(ot-1)*Y+st,vt=(ot-1)*Y+(st+1)%Y;Z.push(Qt,vt,vt+Y,Qt,vt+Y,Qt+Y)}}}let J=new ie;J.setAttribute("position",new te(nt,3)),J.setIndex(Z),J.computeVertexNormals(),f(J,b)}let d=t?.62:.234;g(h,[[-.347,d+.046,.004,.002],[-.294,d+.049,.084,.032],[-.212,d+.028,.117,.083],[-.108,d+.01,.133,.121],[.028,d,.146,.135],[.162,d-.01,.13,.126],[.222,d-.012,.102,.089],[.265,d,.035,.05],[.274,d,.004,.005]],22);for(let b of[-1,1]){C(a,b*.102,d+.025,-.031,.057,.098,.211,.09,-b*.106);for(let N=0;N<7;N++){let V=N/6,K=t?.156*V:.045*V,nt=-.373+.112*V,Z=d+.047-.073*V;g(N%2?A:l,[[.074-.065*V,Z+.019,.012,.009,.137*b],[-.095,Z+.021,.022,.033,.14*b],[-.228,Z+.017,.019,.031,(.106+V*.023)*b],[nt+.017,Z-.74*K,.012,.021,(.04+.057*V)*b],[nt,Z-K,.002,.002,(.04+.057*V)*b]],8,11),E(N%2?a:h,[[b*.153,Z+.018,.042],[b*.161,Z+.019,-.08],[(.126+.022*V)*b,Z+.015,-.22],[(.053+.057*V)*b,Z-.695*K,nt+.025]],.0026,8)}for(let N=0;N<4;N++)for(let V=0;V<6;V++){let K=.127-.062*N+.016*(V%2),nt=.077-.025*V,Z=b*(.166-.035*(K/.175)**2-.024*(nt/.081)**2);C(V%2?a:h,Z,d+nt,K,.011,.018,.044,.11-.084*V,-b*K*.92)}let U=b*.066,Y=.018*b;C(l,U,d-.103,Y,.039,.066,.048),g(A,[[Y+.015,d-.1,.016,.016,U],[Y-.028,d*.51,.012,.013,U],[Y-.03,d*.46,.015,.014,U],[Y+.012,.046,.009,.009,U],[Y+.018,.022,.014,.012,U]],10,14),C(a,U,d*.48,Y-.03,.014,.018,.015);for(let N of[-1,0,1])E(a,[[U,.023,Y+.016],[U+.024*N,.019,Y+.06],[U+.05*N,.013,Y+.127-.031*Math.abs(N)]],.006,6);t||C(l,U,.015,Y+.067,.053,.005,.07),E(a,[[U,.023,Y+.019],[U,.02,Y-.018],[U+.018*b,.017,Y-.046]],.005);for(let N=0;N<2;N++)f(new Fn(.295,.014,.018).translate(0,.007,b*.142).rotateY(r/4+N*r/2).translate(0,0,.05),A);E(l,[[b*.185,.009,.05],[b*.107,.008,.05],[b*.046,.009,.049],[.001*b,.009,.05]],.009),E(l,[[0,.01,.05+b*.194],[0,.009,.05+b*.083],[0,.009,.05]],.009);for(let N=0;N<2;N++){let V=Array.from({length:16},(K,nt)=>{let Z=nt*.51,J=.059-nt*.0031;return[b*(.056+s(Z)*J),.009,.043+(N-.5)*.095+J*n(Z)]});E(l,V,.008,18)}}g(h,t?e?[[.13,.61,.094,.078],[.255,.649,.058,.06],[.316,.746,.042,.041],[.277,.882,.036,.032],[.24,1.025,.032,.029],[.287,1.153,.025,.029],[.323,1.195,.029,.032]]:[[.116,.621,.089,.084],[.259,.646,.06,.064],[.369,.675,.046,.047],[.465,.62,.037,.04],[.508,.481,.03,.034],[.502,.338,.027,.032],[.479,.224,.025,.027],[.497,.166,.025,.03]]:[[.151,.205,.086,.079],[.269,.271,.046,.049],[.335,.353,.034,.037],[.396,.337,.029,.032],[.438,.248,.029,.026],[.448,.134,.024,.027],[.455,.083,.027,.025]],18,32);let v=e?1.218:t?.158:.095,I=e?.334:t?.5:.459,D=e?.2:t?-.89:-.696,T=(b,U=0,Y=0)=>[Y,v+n(D)*b+s(D)*U,I+s(D)*b-n(D)*U];C(t?A:h,...T(0),.04,.042,.067,-D),t&&C(10045748,...T(.006,.033),.025,.011,.036,-D);for(let b of[-1,1])C(c,...T(.019,.011,b*.036),.006,.011,.012,-D),C(1250834,...T(.019,.011,b*.041),.004,.0075,.0075),C(h,...T(.021,.014,b*.045),.0015,.0015,.0015),E(a,[T(-.038,.003,.031*b),T(.005,.022,.033*b),T(.036,.022,.028*b)],.003);let G=t?.187:.132,X=(b,U,Y,N)=>{let[V,K,nt]=T(b,U);return[nt,K,Y,N,V]};g(t?c:a,[X(.028,0,.029,.022),X(.057,0,.024,.018),X(G-.018,-.005,t?.006:.017,.008),X(G,-.006,.002,.002)],12);for(let b of[-1,1])E(p,[T(.045,-.005,b*.027),T(.085,-.004,b*(t?.019:.021)),T(G-.013,-.006,b*(t?.006:.015))],.0018,6);t&&!e&&E(a,[T(.176,.03),T(.183,.005),T(.18,-.018),T(.163,-.028)],.004);let M=oA(o);M.computeBoundingBox();let w=M.boundingBox;return e||M.scale(1,(t?.775:.395)/(w.max.y-w.min.y),(t?1.01:.915)/(w.max.z-w.min.z)),M.computeBoundingBox(),M.translate(0,-M.boundingBox.min.y,0),M}function ru(i,t,e,n,s,r,o=1){zc.has(t)||zc.set(t,Tm(t));let a=new Zt(zc.get(t),su);return a.position.set(e,n,s),a.rotation.y=r,a.scale.setScalar(o),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function ou(){let i=new an,t=Math.PI,{sin:e,cos:n,abs:s,pow:r,max:o,min:a}=Math,l=212,A=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;i.background=new Ot(1055527),i.fog=new di(1055790,.019);let c=new Map,h=new Map,p=new _e;function f(m,u,_,S,R,B=1,F=1,O=1,H=0,z=0,tt=0){c.has(u)||c.set(u,new Map);let lt=c.get(u);lt.has(m)||lt.set(m,[]),p.position.set(_,S,R),p.rotation.set(tt,H,z,"YXZ"),p.scale.set(B,F,O),p.updateMatrix(),lt.get(m).push(p.matrix.clone())}let C=new Fn;function E(m,u,_,S,R,B,F,O=0){f(C,m,u,_,S,R,B,F,O)}function g(m,u,_,S,R,B,F,O=24){let H="c"+(R/B).toFixed(3)+"_"+O;h.has(H)||h.set(H,new ji(R/B,1,1,O)),f(h.get(H),m,u,_,S,B,F,B)}let d=new en(1,16,12),Q=(m,u,_,S,R)=>f(d,m,u,_,S,R,R,R);function v(m,u={}){let _=new es({color:m,specular:4207917,shininess:27,...u});return _.onBeforeCompile=S=>{S.vertexShader=`varying vec3 site;
`+S.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
     vec4 wp=vec4(transformed,1.);
     #ifdef USE_INSTANCING
       wp=instanceMatrix*wp;
     #endif
     site=(modelMatrix*wp).xyz;`),S.fragmentShader=`varying vec3 site;
`+S.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 q=abs(site);
      vec2 d=vec2(q.x-2.46,mod(q.z+2.,4.)-2.);
      vec2 f=vec2(q.x-13.95,mod(q.z+4.,8.)-4.);
      float lamp=1./(1.+.92*dot(d,d)+1.1*pow(abs(q.y-1.),2.));
      float hall=1./(1.+.25*dot(f,f)+.34*pow(abs(q.y-2.),2.));

      float hot=lamp*1.54+hall*2.13;
      outgoingLight*=.5+min(1.,q.y*2.)*.35;
      outgoingLight+=hot*vec3(1.,.47,.115)*(diffuseColor.rgb+vec3(.035,.019,.01));
      outgoingLight+=vec3(.035,.058,.09)*diffuseColor.rgb*min(q.y*.3,1.);
      #include <opaque_fragment>`)},_}function I(m,u,_){let S=document.createElement("canvas");S.width=m,S.height=u;let R=S.getContext("2d");_(R,m,u);let B=new pi(S);return B.colorSpace=Ie,B.wrapS=B.wrapT=Rn,B.anisotropy=8,B}let D=I(1024,128,(m,u,_)=>{m.fillStyle="#591911",m.fillRect(0,0,u,_),m.fillStyle="#180e0d",m.fillRect(0,12,u,_-24),m.strokeStyle="#edbc63",m.lineWidth=4;for(let S of[4,15,113,124])m.beginPath(),m.moveTo(0,S),m.lineTo(1024,S),m.stroke();for(let S=0;S<8;S++){m.save(),m.translate(128*S,0);for(let R=0;R<2;R++)m.save(),R&&(m.translate(128,128),m.rotate(t)),m.strokeStyle="#e0a04b",m.lineWidth=5,m.beginPath(),m.moveTo(0,25),m.lineTo(82,25),m.lineTo(82,39),m.lineTo(18,39),m.lineTo(18,88),m.lineTo(49,88),m.lineTo(49,54),m.lineTo(34,54),m.lineTo(34,71),m.stroke(),m.restore();m.fillStyle="#96a986",m.beginPath(),m.moveTo(64,45),m.lineTo(72,64),m.lineTo(64,83),m.lineTo(56,64),m.fill(),m.restore()}}),T=I(512,512,(m,u,_)=>{m.fillStyle="#c9b99e",m.fillRect(0,0,u,_);for(let S=0;S<55e3;S++)m.fillStyle=A()<.5?"#47261729":"#fffdf52e",m.fillRect(A()*u,A()*_,A()*5,A()*2)}),G=I(1024,1024,(m,u,_)=>{m.fillStyle="#0c1013",m.fillRect(0,0,u,_);for(let S=0;S<8;S++)for(let R=0;R<16;R++){let B=S*128-R%2*64,F=R*64;for(let O of[B,B+1024])m.fillStyle="#60554a",m.fillRect(O,F,127,63),m.fillStyle="hsl("+(180+A()*30)+",13%,"+(17+A()*9)+"%)",m.fillRect(O+1,F+1,125,61)}for(let S=0;S<8e4;S++)m.fillStyle=A()<.5?"#00000016":"#ffe6c212",m.fillRect(A()*u,A()*_,A()*6,A()*2)});G.repeat.set(7,11);let X=v(13022625,{map:G,specular:5457461}),M=v(2628635,{map:T}),w=v(11415835,{map:T}),b=v(5456699,{map:T}),U=v(16170598,{specular:16768128,shininess:32,emissive:3216129}),Y=v(9094319,{specular:10409171}),N=v(6719355,{map:T,specular:9459756}),V=v(1577765,{specular:7693401}),K=v(16772552,{map:D,emissive:2363911,emissiveMap:D}),nt=v(1117971),Z=[-1,1],J=new Ge({color:16768644}),ot=new nn(16766868,1.64);ot.position.set(6,18,8),i.add(ot),i.add(new xn(16772042,9794933,1.07));function ft(m,u,_,S,R,B){let F=new Ri(S,R,B,1.72);F.position.set(m,u,_),i.add(F)}ft(0,7,3,16759656,170,20),ft(0,7,-4,16757331,140,20),ft(0,11,18,8109567,120,28),ft(0,11,-18,8109567,120,28),E(X,0,-.19,0,50,.36,80);let xt=[-36,-28,-20,-12,-4,4,12,20,28,36];for(let m of Z){E(b,m*25.35,7.4,0,.75,15,80),E(b,0,7.4,40.3*m,50,15,.65);for(let u of xt){E(M,m*24.8,5,u,.22,8.6,7.8);for(let _=0;_<18;_++)E(w,m*24.65,5,u-3.6+_*.423,.19,8.6,.085);for(let _ of[1,3,7,9])E(U,m*24.54,_,u,.09,.068,7.9);E(w,m*24.51,6,u+3.91,.5,12,.5)}for(let u=-22;u<=22;u+=4){E(M,u,6,m*39.9,3.98,12,.38),E(w,u+1.94,6,m*39.65,.22,12,.33);for(let _=0;_<9;_++)E(N,u-1.62+.405*_,7,m*39.68,.12,8,.1);for(let _ of[1.1,3.1,7,10.9])E(U,u,_,m*39.52,4,.09,.16)}for(let u of[-32,-24,-16,-8,0,8,16,24,32]){let _=13.95*m;g(b,_,.27,u,1.14,1.31,.56,8),g(M,_,.84,u,.94,1.03,.69,12),g(w,_,6.05,u,.61,.79,9.99,24);for(let S of[1.12,1.38,2.7,8.8,9.86,10.54])g(U,_,S,u,.885-S*.017,.885-S*.017,.09);for(let S of[2,9.42])g(K,_,S,u,.854-S*.017,.854-S*.017,1.04);for(let S=0;S<4;S++){let R=2.3+S*1.4;E(S%2?M:w,_,10.77+S*.65,u,R,.54,1.34),E(S%2?w:M,_,11+S*.65,u,1.34,.53,R);for(let B of Z)E(K,_+B*(R*.5-.38),11.1+S*.65,u,.78,.3,1.42),E(U,_,11.32+S*.65,u+B*(R*.5-.37),1.4,.08,.84)}E(M,19.8*m,11.78,u,11,.62,.61)}for(let u of xt)E(K,13.82*m,13.28,u,.45,.62,8);E(w,14.02*m,14.15,0,1.35,.84,80),E(M,19.15*m,13.91,0,11.75,1.6,80);for(let u of[13.65,14.55])E(U,13.31*m,u,0,.12,.105,80);for(let u=-39;u<40;u+=2)E(b,19.3*m,12.94,u,11.1,.35,.38);for(let u of[2.1,2.33,2.64])E(u===2.33?w:U,m*u,.008,0,u===2.33?.33:.04,.025,79)}let Bt=I(1536,4096,(m,u,_)=>{m.fillStyle="#071024",m.fillRect(0,0,u,_);function S(R,B,F,O){m.fillStyle=O,m.beginPath(),m.arc(R,B,F,0,2*t),m.fill()}for(let R=0;R<520;R++){let B=A()*_,F=u/2+370*e(B*.003)+A()*420-210,O=40+180*A(),H=m.createRadialGradient(F,B,0,F,B,O);H.addColorStop(0,"#4e92af11"),H.addColorStop(1,"#2c648500"),S(F,B,O,H)}m.strokeStyle="#c5964e",m.lineWidth=2.8;for(let R of[0,_*.5,_]){for(let B of[126,147,416,432,661,692,700])m.beginPath(),m.arc(u*.5,R,B,0,2*t),m.stroke();for(let B=0;B<360;B+=2){let F=n(B*t/180),O=e(B*t/180),H=B%10?677:653;m.beginPath(),m.moveTo(u*.5+F*H,R+O*H),m.lineTo(u*.5+F*691,R+O*691),m.stroke()}}for(let R=0;R<11200;R++)S(A()*u,A()*_,.38+r(A(),5)*2.3,A()<.7?"#b8cfda":"#ffeab3");for(let[R,B,F]of[[255,2e3,!0],[1277,2060,!1]])if(S(R,B,83,"#ab7739"),S(R,B,78,"#18283b"),S(R,B,61,F?"#f5ad4b":"#c0e0ec"),!F)S(R-23,B-9,52,"#13223d");else for(let O=0;O<18;O++){let H=O*t/9;S(R+n(H)*70,B+e(H)*70,4,"#feeabc")}m.strokeStyle="#ffee99",m.lineWidth=3,m.beginPath();for(let[R,B]of[[515,1838],[589,1934],[720,1984],[826,2061],[763,2189],[910,2264],[966,2130],[826,2061]])m.lineTo(R,B);m.stroke();for(let[R,B]of[[515,1838],[589,1934],[720,1984],[826,2061],[763,2189],[910,2264],[966,2130]])S(R,B,11,"#ffda89");for(let R=0;R<115;R++){let B=A()*u,F=A()*_;m.strokeStyle="#d5bf89bc";for(let O=0;O<3+R%4;O++){let H=B+A()*105-52,z=F+A()*125-53;m.beginPath(),m.moveTo(B,F),m.lineTo(H,z),m.stroke(),S(B,F,5.7,"#ffe59c"),B=H,F=z}S(B,F,5.7,"#ffe59c")}}),bt=new Zt(new ke(27.1,80),new Ge({map:Bt}));bt.rotation.x=t/2,bt.position.y=14.96,i.add(bt);let Tt=I(128,128,m=>{let u=m.createRadialGradient(64,64,0,64,64,64);for(let[_,S]of[[0,"#ffefba"],[.04,"#ffce6eeb"],[.17,"#ff981150"],[.48,"#ed65061c"],[1,"#fe620000"]])u.addColorStop(_,S);m.fillStyle=u,m.fillRect(0,0,128,128)}),ct=[];function st(m,u,_=0,S=1){g(M,m,_+S*.1,u,.14*S,.26*S,.2*S),g(U,m,_+S*.49,u,.038*S,.077*S,S*.72);for(let R of[.21,.54,.85])g(N,m,_+S*R,u,.135*S,.135*S,S*.06);g(U,m,_+S*.902,u,.27*S,.089*S,.11*S),g(N,m,_+S*.99,u,.295*S,.24*S,.095*S),f(d,J,m,_+1.115*S,u,.049*S,.164*S,.049*S),ct.push([m,_+1.13*S,u,S*2.2])}for(let m of Z){for(let u=-36;u<=36;u+=4)s(u)>=12&&st(2.46*m,u);for(let u=-32;u<=32;u+=8)st(m*12.58,u,0,1.96);for(let u=-36;u<=36;u+=8)st(m*22.9,u,0,1.76)}for(let m=0;m<4;m++)E(m%2?M:b,0,.19+m*.4,0,11.6-.66*m,.4,14.4-.6*m),E(m%2?K:U,0,.342+m*.4,0,11.71-.66*m,m%2?.132:.056,14.52-.6*m);for(let m of Z)for(let u=0;u<10;u++)E(M,0,.08+u*.16,m*(10.13-u*.428),4.42,.16,.46),E(U,0,.151+u*.16,m*(10.333-u*.428),4.45,.021,.042);for(let m of Z){for(let u of[-5.72,-3.42,0,3.42,5.72])st(4.02*m,u,1.6,1.19);for(let u=0;u<4;u++)E(u%2?w:M,0,1.662+u*.145,0,5.17-.32*u,.15,8.64-.35*u);for(let u of[-3.28,-1.65,0,1.65,3.28])E(U,m*1.94,3.13,u,.123,1.89,.14)}let wt=new $i(.257,.057,10,36),Qt=I(1536,448,(m,u,_)=>{m.fillStyle="#1b1619",m.fillRect(0,0,u,_);let S=["#743320","#a34828","#c9924e","#d6ac63","#5a7965"];for(let R=0;R<132;R++){let B=A()*u,F=32+A()*(_-55);m.strokeStyle=S[R%5],m.lineWidth=1+A()*3,m.beginPath(),m.moveTo(B-36,F),m.bezierCurveTo(B+34,F,B+38,F-42,B+5,F-35),m.bezierCurveTo(B-15,F-30,B+4,F-8,B+11,F-27),m.stroke()}for(let R=0;R<3;R++){m.beginPath(),m.moveTo(0,_);for(let B=0;B<=u;B+=6)m.lineTo(B,_-112+R*37+Math.sin(B*.019+R)*46+Math.sin(B*.031)*17+A()*11);m.lineTo(u,_),m.fillStyle=["#80663a","#672311","#171a15"][R],m.fill(),m.strokeStyle="#f6cf79",m.lineWidth=3,m.stroke()}for(let R of[0,1,2]){m.save(),m.translate(238+R*516,205+18*e(R)),R===1&&m.scale(-1,1),m.lineWidth=7,m.fillStyle=["#923218","#30625b","#923218"][R],m.strokeStyle="#ddad61",m.beginPath(),m.moveTo(46,-30),m.bezierCurveTo(29,-56,87,-133,71,-141),m.bezierCurveTo(82,-163,117,-148,146,-132),m.lineTo(98,-127),m.bezierCurveTo(60,-88,123,-66,94,-17),m.bezierCurveTo(52,43,11,42,-43,6),m.bezierCurveTo(-129,-57,-185,88,-227,66),m.bezierCurveTo(-125,34,-152,-76,-17,-32),m.closePath(),m.fill(),m.stroke();for(let B=0;B<5;B++){let F=function(O){return 85-O*30};m.beginPath(),m.moveTo(40-B*9,4),m.quadraticCurveTo(-F(B),-43-B*21,-122+B*6,-70-B*23),m.quadraticCurveTo(-51,-56-B*26,40-B*9,4),m.fill(),m.stroke()}m.fillStyle="#f4d58b",m.beginPath(),m.arc(94,-140,4,0,2*t),m.fill(),m.restore()}}),vt=v(16773598,{map:Qt,emissiveMap:Qt,emissive:7552034});for(let m of Z){for(let u of[-32,-16,0,16,32]){E(M,m*24.32,4.9,u,.32,4.66,15.63),E(vt,m*24.08,4.9,u,.18,4.38,15.45);for(let _ of Z)E(U,m*24,4.9+_*2.2,u,.26,.086,15.64)}E(vt,m*9,8.02,-39.29,16,4.63,.16);for(let u of[4.97,11.7]){let _=u*m;for(let S=0;S<18;S++)E(S===0?M:b,_,.127+S*.24,-36.5,4.9-S*.073,.246,4.4-S*.069);E(K,_,4.32,-36.5,4.38,.34,3.87);for(let S=0;S<2;S++){let R=4.45+S*2.13;E(M,_,R+.65,-36.5,3.65,1.34,2.8);for(let B=-3;B<=3;B++){E(w,_+.56*B,R+.63,-34.98,.11,1.45,.16);for(let F=1;F<=3&&B<3;F++)E(N,_+.56*B+.14*F,R+.72,-35.05,.035,.94,.055);E(U,_+.56*B,R+.26,-34.824,.069,.49,.061)}E(w,_,R+.51,-34.77,3.86,.09,.09),E(K,_,R+1.28,-36.5,4.12,.24,3.76);for(let B=0;B<8;B++)E(B===0?N:V,_,R+1.45+.096*B,-36.5,5.25-.49*B,.115,4.35-.568*B);E(U,_,R+2.23,-36.5,2.09,.103,.152);for(let B=-10;B<=10;B++)Q(N,_+.249*B,R+1.44,-34.291,.078)}}E(w,1.495*m,2.62,-36.17,2.935,5.25,.32);for(let u=0;u<10;u++)E(M,m*(.126+u*.297),2.62,-35.997,.019,5.19,.042);for(let u of[0,1,2,3])E(V,1.5*m,.32+u*1.52,-35.89,3,.26,.154);for(let u=0;u<6;u++)for(let _=0;_<4;_++)Q(U,m*(.23+.48*u),.32+_*1.52,-35.785,.063);Q(N,m*.48,2.89,-35.85,.206),f(wt,U,m*.48,2.59,-35.68);for(let u of[3,7.5,9,13.7])st(m*u,-33.27,0,1.5)}E(K,0,5.38,-36.24,6.41,.57,1.84),E(M,0,5.85,-36.22,7.15,.51,2.14);let St=new pn;i.add(St);function jt(m,u,_,S,R){let B=new Zt(C,m);B.scale.set(_,S,R),B.position.y=u,St.add(B)}function k(m,u,_,S,R,B){for(let F of Z)E(m,F*(_-B)/2,u,0,B,S,R),E(m,0,u,F*(R-B)/2,_-2*B,S,B)}k(w,3.054,3.87,1.871,6.87,.151);for(let m of[2.22,2.4,2.925,3.47,3.94])k(U,m,4.033,.079,7.052,.213),(m===2.4||m===3.47)&&k(K,m+.236,4.01,.406,7.04,.207);k(V,3.204,3.91,.46,6.936,.178),jt(M,4.08,4.26,.255,7.27),jt(U,4.201,4.255,.06,7.27);for(let m=0;m<10;m++)jt(m===1?K:w,4.24+m*.048,4.22*Math.sqrt(1-m*m*.0097),.065,7.19-m*.012);jt(K,4.724,1.67,.045,6.92),E(M,0,2.33,0,3.63,.23,6.65),k(K,2.98,2.76,1,5.57,.157),k(U,3.493,2.785,.058,5.59,.17),E(V,0,2.98,0,1.51,1.1,4.1),E(U,0,3.54,0,1.59,.053,4.16),E(w,0,3.645,0,1.64,.189,4.21),E(K,0,3.75,0,.445,.022,4.18);for(let m of[-1.75,0,1.75])E(M,0,3.752,m,1.66,.046,.174),f(wt,Y,0,3.811,m,.71,.71,.71,0,0,t/2);for(let m of Z)for(let u=0;u<9;u++)f(wt,u%3===0?Y:U,m*1.58,2.52,u*.68-2.72,.55,.55,.55,0,0,t/2),Q(U,m*1.58,2.55,u*.68-2.72,.054);for(let m of Z){for(let u=-2;u<=2;u++)f(wt,Y,u*.712,3.19,3.53*m,.689,.689,.689),Q(U,u*.712,3.19,3.53*m,.056);for(let u=-4;u<5;u++)f(wt,Y,m*2,3.188,u*.73,.67,.67,.67,t/2),Q(U,m*2,3.188,u*.73,.058)}let zt=new De({uniforms:{tm:{value:0}},vertexShader:`
 varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 p; uniform float tm;
 void main(){vec3 e=normalize(cameraPosition-p);float v=sin(p.x*10.+p.z*2.+tm)*.03+sin(p.z*17.+tm*.8+p.x*6.)*.017;
 float t=e.y+v; float glow=pow(abs(cos(4.*e.x+2.*e.z+t*8.)),5.);
 vec3 c=mix(vec3(.02,.056,.092),vec3(.91,1.,1.),.12+.83*glow+.09*sin(t*65.));
 c+=vec3(1.,.5,.18)*pow(abs(sin(e.x*7.+v*4.)),32.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}),kt=v(16777215,{vertexColors:!0,flatShading:!0});function j(m){let u=new ke(1,1,94,320);u.rotateX(-t/2);let _=u.attributes.position,S=[];for(let B=0;B<_.count;B++){let F=_.getX(B)+.5,O=_.getZ(B)*42,H=2.94+3.31*(1-Bi.smoothstep(s(O),7,10)),z=H+F*(11.65-H),tt=a(1,(21-s(O))*2.9,F*24,(1-F)*24),lt=s(F-.505-.194*e(.503*O+m*3.2)-.099*n(.85*O+.014*O*O)),q=s(.79*e(z*1.5+m)+O-14*m)/7,rt=s(.85*n(z*1.2)+O+5.6*m)/9,$=o(0,a(lt,q,rt)-.024-.12*o(0,e(O*.288-m*5)-.37)),pt=.81+.24*e(O*1.52+z)+.28*n(z*2.64-O)+.13*e(z*3+O*1.75),L=.22+a(1,$*12)*.34+o(0,$-.109)*(2.04*pt)+A()*.051;L=.49+(L-.49)*tt,L=.38+(L-.38)*Bi.smoothstep(s(s(O)-8.76),1.08,1.79);let At=a(...[-17.7,-14.6,13.41,18.15].map(Et=>Math.hypot(z-3.54,O-Et)));L=.47+(L-.47)*Bi.smoothstep(At,.69,1.86),_.setXYZ(B,m*z,L,O);let dt=new Ot(L<.48?12491098:L<.66?6781267:L<1.05?3431504:L<1.35?4742734:9143904).multiplyScalar(.62+A()*.38);S.push(...dt.toArray())}if(u.setAttribute("color",new te(S,3)),m<0){let B=u.index.array;for(let F=0;F<B.length;F+=3){let O=B[F];B[F]=B[F+2],B[F+2]=O}}u.computeVertexNormals();let R=new Zt(u,kt);i.add(R);for(let B of Z){E(M,m*7.29,.18,B*15.38,8.88,.36,11.57),E(U,m*7.29,.401,B*15.38,8.93,.049,11.62),E(M,m*7.29,.24,B*20.95,8.87,.54,.22),E(M,m*9,.176,B*8.76,5.8,.352,2.82),E(M,m*4.54,.166,B*9.56,3.32,.332,2.87);for(let F=0;F<26;F++){let O=2.334+F*.383,H=at(O);E(F%2?M:b,m*O,H-.104,B*8.76,.376,.21,1.89);for(let z of Z)E(U,m*O,H+.012,B*8.76+z*.86,.38,.024,.037)}}E(M,m*9.04,.167,0,5.48,.34,15.46);for(let[B,F,O,H]of[[9.05,0,5.24,41.9],[4.707,15.27,3.451,11.34],[4.707,-15.27,3.451,11.34]]){let z=new Zt(new ke(O,H),zt);z.rotation.x=-t/2,z.position.set(m*B,.454,F),i.add(z)}}function at(m){return .155+a(.52,o(0,a(m-2.24,12.07-m)*.307))}for(let m of Z)j(m);for(let m of Z)for(let u of[-30,-24,24,30]){let _=m*8.5;E(b,_,.46,u,8.44,.92,5.34),E(K,_,.91,u,8.51,.28,5.4);for(let S of[-1,0,1]){let R=_+S*2.76;for(let B=0;B<(S?1:2);B++){let F=1.15+B*1.25;E(M,R,F,u,2.5,.18,3.66),E(w,R,F+.36,u,1.68,.76,2.66);for(let O of Z){for(let H=-2;H<=2;H++){E(M,R+O*.85,F+.42,u+H*.47,.055,.53,.42);for(let z=-2;z<=2;z++)E(N,R+O*.89,F+.49,u+H*.47+z*.074,.028,.39,.023)}E(K,R+O*1.07,F+.73,u,.085,.145,3.51);for(let H=-4;H<=4;H++)E(w,R+O*1.255,F+.041,u+H*.39,.08,.215,.082);E(U,R+O*1.255,F+.164,u,.08,.056,3.46)}for(let O of Z)for(let H=-2;H<=2;H++)g(U,R+O*1.05,F+.39,u+H*.78,.056,.056,.89,8);for(let O=0;O<7;O++)E(O===0?N:nt,R,F+.8+O*.085,u,2.68-O*.41,.095,3.89-O*.31);E(U,R,F+1.386,u,.14,.12,2.29)}}}let Mt=new Rr([[.001,.07],[.22,.082],[.363,.13],[.47,.285],[.49,.52],[.525,.57],[.535,.64],[.47,.64],[.442,.53],[.41,.29],[.29,.185],[.001,.15]].map(m=>new Ut(...m)),40);ft(17,4,0,16770228,26,9),ft(-17,4,0,16770228,26,9);for(let m of Z)for(let u of[-30,-20,-10,0,10,20,30]){let _=m*19.11;E(M,_,.31,u,2.32,.62,7.1),E(K,_,.63,u,2.4,.17,7.22),E(w,_,.746,u,2.44,.072,7.32);for(let S=-2;S<=2;S++){let R=1.12-.13*s(S),B=u+S*1.39;if(s(u)%20===10){for(let F=0;F<3;F++)E(F%2?w:M,_,.89+.249*F,B,1.47,.245,1.13),E(U,_,.991+.249*F,B,1.48,.022,1.14);f(wt,Y,_,1.55,B,1.54,1.54,1.54,0,0,t/2);continue}f(Mt,N,_,.76+R*.25,B,R,R,R);for(let F=0;F<3;F++)g(N,_+e(F*t*2/3)*.29*R,.78+R*.19,B+n(F*t*2/3)*.29*R,.088*R,.062*R,.38*R);for(let F of[.43,.54,.609]){let O=F>.58?.55:F>.5?.528:.494;g(U,_,.76+R*(F+.25),B,O*R,O*R,.012*R,40)}g(K,_,.76+R*.737,B,.515*R,.491*R,.098*R,40);for(let F of Z){for(let O of Z)E(N,_+O*.112*R,.76+1.002*R,B+F*.46*R,.055*R,.28*R,.052*R);E(N,_,.76+1.128*R,B+F*.46*R,.278*R,.055*R,.05*R)}}}let mt=[];for(let m of Z){for(let u=0;u<8;u++){let _=m*3.28,S=21.91+u*1.61;for(let R of Z)E(M,_,.11,S*R,.88,.22,.83),E(K,_,.212,S*R,.89,.113,.84),mt.push([_,S*R,-m*1.24,.273])}for(let u of[-17.7,-14.6,13.41,18.15]){let _=3.54*m;g(b,_,.488,u,.65,.725,.59,10),g(N,_,.791,u,.661,.66,.054,10),ru(i,u===-14.6?"crane":u===18.15?"craneUp":"swan",_,.821,u,m*(u<0?-.23:-1.7),1)}}nu(i,mt),ft(0,4.3,25,16770224,21,10),ft(0,4.8,-32,16759674,80,14);let _t=new An(new ke,new Ge({map:Tt,blending:Nr,transparent:!0,depthWrite:!1,fog:!1}),ct.length);_t.frustumCulled=!1,i.add(_t);for(let[m,u]of c)for(let[_,S]of u){let R=new An(_,m,S.length);S.forEach((B,F)=>R.setMatrixAt(F,B)),i.add(R)}let Lt=[{name:"\u5165\u5BA4",at:[0,25.5,0,.126],quote:"\u7A7F\u4E09\u6CC9",note:"\u4E3B\u5893\u5BA4\u4ECD\u672A\u53D1\u6398\u3002\u6CBF\u7740\u706F\u706B\u8D70\u5230\u4E2D\u592E\uFF0C\u62AC\u5934\u662F\u661F\u8C61\uFF0C\u811A\u4E0B\u662F\u8C61\u5F81\u5C71\u6CB3\u7684\u5730\u5F62\u3002\u623F\u95F4\u91C7\u7528\u4E00\u79CD\u7269\u63A2\u89E3\u91CA\u7684\u4F30\u8BA1\u5C3A\u5EA6\u3002"},{name:"\u4FEF\u77B0",at:[.2,18.7,0,-.475],eye:12.06,quote:"\u4E0B\u5177\u5730\u7406",note:"\u4ECE\u865A\u62DF\u9AD8\u5904\u770B\u4E24\u9053\u94F6\u8272\u6C34\u7CFB\u7ED5\u8FC7\u4E2D\u592E\u6901\u53F0\uFF0C\u8FDC\u7AEF\u662F\u5BAB\u9619\u3002\u5730\u8C8C\u53D6\u610F\u4E8E\u516C\u5F00\u7684\u590D\u539F\u56FE\uFF0C\u6C34\u7CFB\u8D70\u5411\u548C\u9AD8\u53F0\u4F4D\u7F6E\u5747\u4E3A\u63A8\u60F3\u3002"},{name:"\u6C34\u94F6\u6C5F\u6D77",at:[6.58,8.75,-2.95,-.293],quote:"\u4EE5\u6C34\u94F6\u4E3A\u767E\u5DDD\u6C5F\u6CB3\u5927\u6D77",note:"\u7814\u7A76\u4EBA\u5458\u66FE\u6D4B\u5F97\u5C01\u571F\u4E0A\u65B9\u7684\u6C5E\u5F02\u5E38\u3002\u8FD9\u91CC\u7528\u6D41\u52A8\u7684\u94F6\u5149\u8868\u73B0\u53E4\u4E66\u8BB0\u8FF0\uFF0C\u5B9E\u9645\u6C5E\u91CF\u3001\u6CB3\u9053\u8F6E\u5ED3\u53CA\u6D41\u52A8\u72B6\u6001\u4ECD\u672A\u77E5\u3002"},{name:"\u5916\u6901",at:[-1.9,6.87,-.44,.095],quote:"\u4E0B\u94DC\u800C\u81F4\u6901",note:"\u6901\u662F\u68FA\u5916\u7684\u56F4\u62A4\u7ED3\u6784\u3002\u201C\u4E0B\u94DC\u201D\u6709\u4E0D\u540C\u89E3\u91CA\u3002\u8FD9\u91CC\u7528\u6F06\u6728\u3001\u91D1\u8272\u8FB9\u9970\u548C\u7389\u73AF\u793A\u610F\uFF0C\u539F\u6587\u672A\u8BF4\u6574\u4E2A\u5916\u6901\u7531\u94DC\u94F8\u6210\u3002"},{name:"\u68FA\u6901\u5256\u89C6",at:[2.85,4.92,.54,-.82],eye:9.24,cut:!0,quote:"\u81F4\u6901",note:"\u79FB\u53BB\u4E0A\u76D6\uFF0C\u5206\u8FA8\u5916\u6901\u3001\u5185\u5C42\u4E0E\u6F06\u68FA\u3002\u5C42\u6570\u3001\u6750\u8D28\u548C\u968F\u846C\u7389\u5668\u5747\u4E3A\u793A\u610F\u3002\u8D70\u52A8\u5373\u53EF\u8FD4\u56DE\u5730\u9762\u89C6\u89D2\u5E76\u5408\u4E0A\u6901\u76D6\u3002"},{name:"\u661F\u8C61",at:[.05,5.76,0,1.117],quote:"\u4E0A\u5177\u5929\u6587",note:"\u4EE5\u5317\u6597\u3001\u65E5\u6708\u548C\u661F\u7FA4\u8868\u73B0\u5929\u6587\u3002\u53E4\u4E66\u6CA1\u6709\u7559\u4E0B\u661F\u56FE\uFF0C\u5177\u4F53\u661F\u4F4D\u3001\u5706\u73AF\u3001\u8272\u5F69\u548C\u9876\u9762\u6784\u9020\u5747\u4E3A\u521B\u4F5C\u3002"},{name:"\u767E\u5B98",at:[1.27,26.87,-1.114,-.207],quote:"\u5BAB\u89C2\u767E\u5B98",note:"\u51A0\u3001\u4EA4\u9886\u957F\u8966\u548C\u8896\u624B\u59FF\u6001\u53D6\u81EA\u5C01\u571F\u897F\u5357 K0006 \u5751\u7684\u9676\u4FD1\u3002\u8FD9\u91CC\u501F\u5B83\u4EEC\u8868\u73B0\u201C\u767E\u5B98\u201D\uFF0C\u4E3B\u5893\u5BA4\u5185\u662F\u5426\u6709\u540C\u7C7B\u4EBA\u4FD1\u5C1A\u672A\u77E5\u3002"},{name:"\u6C34\u79BD",at:[1.91,-14.1,-1.34,-.229],quote:"\u5947\u5668\u73CD\u602A",note:"\u89C5\u98DF\u7684\u94DC\u9E64\u548C\u5929\u9E45\u53D6\u6750\u4E8E K0007 \u966A\u846C\u5751\u3002\u5C06\u5B83\u4EEC\u7F6E\u4E8E\u6C5F\u6D77\u65C1\u662F\u8054\u60F3\uFF0C\u53E4\u4E66\u672A\u5217\u51FA\u5177\u4F53\u5668\u7269\u6216\u9648\u653E\u5730\u70B9\u3002"},{name:"\u5BAB\u89C2",at:[-.63,-21.55,-1.25,-.162],eye:3.41,quote:"\u5BAB\u89C2",note:"\u5C0F\u578B\u6BBF\u9601\u501F\u9274\u5730\u9762\u5EFA\u7B51\u7684\u7070\u74E6\u4E0E\u6731\u67F1\u3002\u4E3A\u5448\u73B0\u53E4\u4E66\u4E2D\u7684\u5BAB\u89C2\u800C\u91C7\u7528\u7F29\u666F\uFF0C\u539F\u6709\u5EFA\u7B51\u7684\u5F62\u5236\u3001\u5C3A\u5EA6\u548C\u6570\u91CF\u672A\u77E5\u3002"},{name:"\u7FA1\u95E8",at:[0,-23.28,0,.162],quote:"\u95ED\u4E2D\u7FA1\uFF0C\u4E0B\u5916\u7FA1\u95E8",note:"\u7FA1\u662F\u901A\u5411\u5893\u5BA4\u7684\u901A\u9053\u3002\u6587\u732E\u63D0\u53CA\u5C01\u95ED\u5893\u9053\uFF0C\u773C\u524D\u7684\u95E8\u6247\u3001\u56DB\u5EA7\u9619\u53F0\u548C\u58C1\u753B\u662F\u53C2\u7167\u590D\u539F\u56FE\u6240\u4F5C\u7684\u8BBE\u8BA1\u3002"},{name:"\u793C\u5668",at:[16.03,2.29,-1.2,-.13],quote:"\u5947\u5668\u73CD\u602A",note:"\u6CBF\u4FA7\u5ECA\u53EF\u89C1\u9F0E\u3001\u7389\u74A7\u4E0E\u6F06\u5323\u3002\u8FD9\u91CC\u501F\u540C\u65F6\u671F\u5668\u7269\u7C7B\u578B\u8868\u73B0\u968F\u846C\u9648\u8BBE\uFF0C\u6570\u91CF\u548C\u7EC4\u5408\u5C1A\u65E0\u53D1\u6398\u8BC1\u636E\u3002"},{name:"\u706F\u70DB",at:[.58,17.46,-.86,-.155],quote:"\u4EBA\u9C7C\u818F\u4E3A\u70DB",note:"\u53F8\u9A6C\u8FC1\u5199\u5230\u5E0C\u671B\u706F\u706B\u957F\u4E45\u4E0D\u706D\u3002\u201C\u4EBA\u9C7C\u201D\u6240\u6307\u4ECD\u6709\u4E89\u8BAE\uFF0C\u94DC\u706F\u9020\u578B\u3001\u6570\u91CF\u3001\u5149\u8272\u548C\u4ECA\u5929\u7684\u72B6\u6001\u90FD\u65E0\u6CD5\u7531\u6587\u5B57\u786E\u5B9A\u3002"}];function Nt(m,u){return u<-35.3||u<-33.92&&s(m)>2.35&&s(m)<14.52||u<-32.6&&u>-34&&[3,7.5,9,13.7].some(_=>s(_-s(m))<.68)||(m=s(m),u=s(u),m>2.54&&m<4.05&&u>21.18&&u<33.95)?!1:m>=1.93&&m<=12.19&&s(u-8.76)<.691?!0:m>=23.7||u>=39.05||m<2.45&&u<4.76||m>2.53&&m<11.96&&u>9.44&&u<21.6||m>5.86&&m<11.86&&u<8.08||m>3.95&&m<13.06&&u>20.99&&u<33.08||m>17.56&&m<20.66&&u<34&&s((u+5)%10-5)<3.96||(m<6.07&&u<7.42||m<2.58&&u<10.55)&&!(m<=2.03&&u>=5.1||m<=3.57&&u<=5.98)||Math.hypot(m-13.95,(u+4)%8-4)<1.47&&u<35||Math.hypot(m-12.58,(u+4)%8-4)<.79&&u<35||u>10&&Math.hypot(m-2.46,(u+2)%4-2)<.33?!1:!(u>2&&Math.hypot(m-22.9,u%8-4)<.69)}return{scene:i,stops:Lt,spawn:Lt[0].at,walkable:Nt,cutaway(m){St.visible=!m},height(m,u){return s(m)>=2.06&&s(m)<12.19&&s(s(u)-8.76)<.691?at(s(m)):s(m)<=2.08||s(m)<3.72&&s(u)<6.01?a(1.6,o(0,(10.42-s(u))*.373)):0},update(m,u){zt.uniforms.tm.value=m,ct.forEach(([_,S,R,B],F)=>{p.position.set(_,S,R),p.quaternion.copy(u.quaternion),p.scale.setScalar(B*(1+.11*e(m*7+F*3)+.04*n(m*11+F))),p.updateMatrix(),_t.setMatrixAt(F,p.matrix)}),_t.instanceMatrix.needsUpdate=!0}}}var{abs:Jn,min:aC,max:AC,sin:$s,cos:cC,PI:Vc,floor:aA,hypot:Dm}=Math,au=(i,t=0,e=1)=>Math.min(Math.max(i,t),e);function Rm(i){let e=new Uint8Array(262144);for(let r=0;r<e.length;r++)e[r]=i()*255;let n=new $n(e,256,256,qe);n.wrapS=n.wrapT=Rn,n.magFilter=Oe,n.minFilter=Hr,n.generateMipmaps=!0,n.needsUpdate=!0;let s=new Bn({vertexColors:!0,side:fe});return s.onBeforeCompile=r=>{r.uniforms.grit={value:n},r.vertexShader=`varying vec3 clayPt;varying vec3 clayObj;varying vec3 clayN;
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
    diffuseColor.rgb=c*clamp(m,.18,2.)*shelter*ao*shafts;`)},s}function Au(){let i=new an,t=2038809;i.background=new Ot(t),i.fog=new di(t,.048);let e=new Zt(new en(68,32,18),new De({side:Re,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){
    vec3 d=normalize(dir);
    float t=smoothstep(-.3,.64,d.y);
    vec3 a=mix(vec3(.056,.038,.026),vec3(.0025,.0035,.004),t);
    a+=vec3(.094,.067,.04)*pow(max(0.,dot(d,normalize(vec3(-.59,.53,-1.)))),14.);
    gl_FragColor=vec4(a,1.);
    #include <colorspace_fragment>
   }`}));e.renderOrder=-2,i.add(e);let n=20260302,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=(j=1)=>(s()-.5)*2*j,o=Rm(s),a=new W,l=new Je,A=new W,c=new W(0,1,0),h=(j,at,Mt,mt=0,_t=1,Lt=_t,Nt=_t)=>new he().compose(a.set(j,at,Mt),l.setFromAxisAngle(c,mt),A.set(_t,Lt,Nt)),p=(j,at=1)=>new Ot(j).multiplyScalar(at),f=p(10057822),C=p(9603454),E=p(5717289);function g(j,at=!0){return j.castShadow=at,j.receiveShadow=!0,i.add(j),j}function d(j,at,Mt=!0){let mt=g(new An(j,o,at.length),Mt);return at.forEach(([_t,Lt],Nt)=>{mt.setMatrixAt(Nt,_t),mt.setColorAt(Nt,Lt)}),mt}function Q(j,at,Mt=!0){let mt=j.done(),_t=mt.attributes.color;for(let Lt=0;Lt<_t.count;Lt++)_t.setXYZ(Lt,_t.getX(Lt)*at.r,_t.getY(Lt)*at.g,_t.getZ(Lt)*at.b);g(new Zt(mt,o),Mt)}let v=Array.from({length:8},()=>[]),I=[],D=[],T=[];function G(j,at,Mt,mt=0){let _t=.99+r(.033),Lt=1+r(.04);v[Mt].push([h(j,0,at,mt+r(.08),Lt,_t,1+r(.03)),p([12169638,12102300,12098949,11904662,11049613,11774362][aA(s()*6)],.97+r(.12)),j,at]),D.push([j,at,.41,.39]),T.push([j,at,.56,.53])}function X(j,at){for(let Mt=-1.5;Mt<2;Mt++){let mt=j+Mt*.708,_t=at+r(.09);M(mt,_t,Mt*.039)}}function M(j,at,Mt){I.push([h(j,0,at,Mt,.989+r(.011)),p(12164742,.98+r(.1))]),D.push([j,at,.39,1.27]),T.push([j,at,.55,1.23])}for(let j=0;j<3;j++)for(let at=-34;at<34;at++){let Mt=(at+.5)*.835;Jn(Mt)<.65||Jn(Jn(Mt)-5.2)<.59||Jn(Jn(Mt)-10.4)<.57||G(Mt+r(.035),.53+j*1.06+r(.05),at===-34||at===33?4:[0,1,6,7][aA(s()*4)])}let w=Ln(),b=Ln(),U=Ln(),Y=[];for(let j=-5;j<=5;j++){let at=Jn(j)===5,Mt=at?Math.sign(j)*25.23:j*5.2,mt=j===1?-2.96:j===-2?-4.46:j===3?-7.12:j===-4?-9.2:null;mt!==null&&X(Mt,mt);for(let _t=0;_t<15;_t++){let Lt=-1.14-1.13*_t;if(!(mt!==null&&(j===1||Lt<mt+2.05)&&Lt>mt-3.2))if(at)G(Mt,Lt,2+_t%4,Math.sign(j)*Vc/2);else{let m=(j===0||j===-1||j===2)&&_t<11?[-1.026,1.026]:[-1.012,-.338,.338,1.012];for(let u of m){let _=_t===0&&j===0?u<0?4:3:2+aA(s()*4);G(Mt+u+r(.016),Lt+r(.042),_)}}}}let N=v.map((j,at)=>{let Mt=[Hc(at,!0),Hc(at,!1),tu(at)].map(mt=>{let _t=g(new An(mt,o,j.length));return _t.frustumCulled=!1,_t.count=0,_t});return{people:j,layers:Mt}});d($h(),I);let V=1e5,K=1e5;function nt(j,at){let{x:Mt,z:mt}=at.position;if(e.position.copy(at.position),!(Dm(V-Mt,K-mt)<.2)){V=Mt,K=mt;for(let{people:_t,layers:Lt}of N){for(let Nt of Lt)Nt.count=0;for(let[Nt,m,u,_]of _t){let S=(Mt-u)**2+(mt-_)**2,R=Lt[S<12.4?0:S<113?1:2];R.setMatrixAt(R.count,Nt),R.setColorAt(R.count++,m)}for(let Nt of Lt)Nt.visible=Nt.count>0,Nt.instanceMatrix.needsUpdate=!0,Nt.instanceColor&&(Nt.instanceColor.needsUpdate=!0)}}}function Z(j,at,Mt,mt=0){let _t=at/2,Lt=110,Nt=[[-1,-.04,.54],[-1,.08,.69],[-.975,.55,.92],[-.94,.9,.94],[-.851,.992,1.02],[-.516,1,1.1],[0,.98,1.12],[.54,1,1.12],[.839,.992,1.01],[.94,.906,.93],[.969,.57,.9],[1,.082,.73],[1,-.04,.6]],m=Array.from({length:Lt+1},(u,_)=>{let S=-Mt*_/Lt,R=mt||1.03+.18*$s(S*.76+j)+.096*$s(S*2.57+j*3)+.068*$s(3.9*S)+2.11*au((-S-8.4)/4.4)+r(.082);return Nt.map(([B,F,O])=>[j+B*_t+r(.045),F*R+r(.04),S+r(.048),O*(1+r(.11))])});w.patch(Nt.length-1,Lt,(u,_,S,R)=>m[S][R].slice(0,3),(u,_,S,R)=>m[S][R][3]);for(let u of[0,Lt])w.patch(Nt.length-1,1,(_,S,R,B)=>[j+(m[u][B][0]-j)*S,.47+(m[u][B][1]-.47)*S,m[u][B][2]*S+(1-S)*(u?-Mt:0)],.85)}for(let j=-5;j<=4;j++){let at=(j+.5)*5.2;Y.push(at),Z(at,2,18.5);for(let Mt of[-1,1]){let mt=at+Mt*1.105;b.block(mt,.081,-8.96,.232,.161,17.89,.76);for(let _t=0;_t<11;_t++){let Lt=-.48-1.645*_t,Nt=_t<6?.19+s()*.92:3.09,m=.14+r(.012);b.loft([[.105,m,m,mt,Lt],[Nt,m*.983,m*.992,mt,Lt]],.84+r(.15),10,1,([u,_,S],R,B)=>[u,_+(B&&_t<6?r(.094):0),S])}b.block(mt,3.012,-14.28,.24,.28,8.18,.88)}}for(let j=0;j<34;j++){let at=-10.3-j*.249;b.loft([[-27,.13,.132,0,at],[27,.125,.13,0,at]],1+r(.22),10,1,([Mt,mt,_t])=>[mt,3.296-Mt,_t])}for(let j=-27;j<=27;j++)j%5===0&&b.block(j,3.46,-14.5,.14,.11,8.1,.84);w.block(0,4.01,-14.77,56,1.14,8.48,.62),w.block(0,2,-18.63,56,4,.3,.71);for(let j of[-1,1])w.block(j*27.85,2,-9.5,3.22,4,19,.81),w.block(j*30,2,6.5,2.78,4,13,.81);let J=Ln();for(let j=0;j<4;j++)J.patch(96,1,(at,Mt)=>[(at-.5)*56,3.426+(j+Mt)*.04,-10.463+$s(33*at+j*.8)*.027],.72+r(.7));for(let j=0;j<550;j++)b.block((j-274)*.1,3.439,-10.47+r(.042),.085,.022,.41,1.62+r(.48));for(let j=0;j<4;j++)J.patch(210,1,(at,Mt)=>[(at-.5)*56,3.57+(j+Mt)*.26+.036*$s(at*82+j)+r(.025),-10.463+r(.028)],.67+r(.24));J.patch(126,5,(j,at)=>[(j-.5)*56,4.526+at*.88+($s(j*61+at)*.11+r(.11))*at,-10.482-4*at],.84),Q(J,f),U.block(0,-.125,-7.5,57,.172,22.4,.47);function ot(j,at){return .54*au(at-3.74,0,6.6)}let ft=[];for(let j=0;j<91;j++)for(let at=-66;at<=65;at++){let Mt=.44*at+.218+.217*(j%2),mt=3.64-j*.242;mt<-.5&&Y.some(_t=>Jn(Mt-_t)<.84)||ft.push([h(Mt,-.034+r(.002),mt,r(.007),.429+r(.003),.066,.232+r(.003)),C.clone().multiplyScalar(.92+r(.18))])}let xt=Ln();xt.block(0,0,0,1,1,1,1),d(xt.done(),ft,!1);for(let j=0;j<2;j++){let at=j?10.34:3.714,Mt=j?13:10.34;U.patch(1,1,(mt,_t)=>[(mt-.5)*56,ot(0,Mt+(at-Mt)*_t)-.007,Mt+(at-Mt)*_t],.94)}for(let j=0;j<49;j++){let at=3.78+j*.168;b.block(0,ot(0,at)-.036,at,55,.078,.043,1.56)}w.block(0,4.1,13.66,56,8,1.42,.73);for(let j of[-1,1])for(let at=0;at<21;at++){let Mt=3.93+at*.43;b.block(j*16.22,ot(0,Mt)+.161,Mt,.26,.456,.422,.96)}Q(w,f),Q(b,E),Q(U,C,!1);let Bt=[],bt=Ln();bt.loft([[0,.98,.85],[.62,.76,.884],[1,.41,.49,.27,.1]],1,6,.7,([j,at,Mt])=>[j+r(.14),at+r(.13),Mt+r(.14)]);for(let j=0;j<2500;j++){let at=Y[aA(s()*Y.length)],Mt=-s()*12,mt=.016+s()**2*.078;Bt.push([h(at+(s()<.5?-1:1)*(1+s()*.52),.002,Mt,r(Vc),mt,mt*(.33+s()),mt*(.5+s())),f.clone().multiplyScalar(.86+r(.46))])}d(bt.done(),Bt,!1);let Tt=new De({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.06,.038,.023,.81*pow(max(0.,1.-r*r),2.));}"}),ct=new An(new ke(2,2).rotateX(-Vc/2),Tt,T.length);T.forEach(([j,at,Mt,mt],_t)=>ct.setMatrixAt(_t,h(j,.003,at,0,Mt,1,mt))),i.add(ct);let st=new nn(16769471,4.16),wt=new nn(11390194,.96);wt.position.set(-6,4,-6),st.position.set(-12,17,5),st.target.position.set(0,0,-4.5),st.castShadow=!0;let Qt=st.shadow;Qt.mapSize.set(2048,2048),Qt.bias=-14e-5,Qt.normalBias=.008,Object.assign(Qt.camera,{left:-16,right:16,bottom:-15,top:15,near:.2,far:62}),Qt.camera.updateProjectionMatrix();let vt=new xn(14806271,11504754,1.29);i.add(st,st.target,wt,vt);let St=[];for(let j=0;j<1110;j++)St.push(r(20),s()*6,-2+r(8));let jt=new ie;jt.setAttribute("position",new te(St,3)),i.add(new Qr(jt,new Ns({color:16768679,size:.009,transparent:!0,opacity:.36,depthWrite:!1})));function k(j,at){if(at>11.78||at<-15.9||Jn(j)>15.87||at<.28&&Y.some(Mt=>Jn(j-Mt)<1.46))return!1;if(at>3.4)return!0;for(let[Mt,mt,_t,Lt]of D)if(Jn(Mt-j)<_t&&Jn(mt-at)<Lt)return!1;return!0}let zt=[{name:"\u4E1C\u7AEF\u4FEF\u77B0",at:[.05,9.78,.015,-.292],note:"\u4E00\u53F7\u5751\u5728\u9675\u56ED\u4EE5\u4E1C\uFF0C\u4E0E\u5730\u5BAB\u5206\u5F00\u3002\u5341\u9053\u592F\u571F\u9694\u6881\u5206\u51FA\u5341\u4E00\u6761\u8FC7\u6D1E\u3002\u8FD9\u91CC\u4EC5\u5C55\u793A\u4E1C\u6BB5\uFF0C\u5761\u9762\u548C\u901A\u884C\u7A7A\u9699\u4E3A\u865A\u62DF\u6E38\u89C8\u589E\u8BBE\u3002"},{name:"\u524D\u5217\u9676\u4FD1",at:[.46,4.21,-.51,-.26],note:"\u4E1C\u7AEF\u957F\u5ECA\u5185\u6709\u4E09\u6392\u9762\u4E1C\u7684\u9676\u4FD1\u3002\u53EF\u8FD1\u770B\u53D1\u9AFB\u3001\u8863\u895F\u4E0E\u7ED1\u817F\u3002\u9676\u4FD1\u539F\u65BD\u5F69\u7ED8\uFF0C\u6B64\u5904\u4EE5\u7070\u9676\u4E3A\u4E3B\uFF0C\u8272\u75D5\u4E3A\u793A\u610F\u3002"},{name:"\u8FC7\u6D1E\u7532\u4FD1",at:[-.49,.014,.437,-.14],note:"\u4E2D\u95F4\u4E5D\u6761\u8FC7\u6D1E\u5BBD\u7EA6 3.2 \u7C73\uFF0C\u5730\u9762\u94FA\u9752\u7816\u3002\u8FD9\u91CC\u6309\u51FA\u571F\u4FD1\u7684\u670D\u9970\u7279\u70B9\u5851\u9020\uFF0C\u4EBA\u7269\u3001\u59FF\u6001\u53CA\u6392\u5217\u5747\u4F5C\u6982\u62EC\u3002"},{name:"\u56DB\u9A6C\u4E00\u7EC4",at:[5.25,.054,.045,-.218],note:"\u633D\u8F66\u7684\u9676\u9A6C\u901A\u5E38\u56DB\u5339\u6210\u7EC4\u3002\u53C2\u8003\u6545\u5BAB\u85CF\u54C1\u7684\u4F53\u91CF\uFF0C\u5851\u51FA\u77ED\u9B03\u3001\u7ACB\u8033\u548C\u6536\u675F\u7684\u5C3E\u90E8\u3002\u6B64\u5904\u4EC5\u590D\u539F\u9A6C\u7FA4\u3002"},{name:"\u68DA\u6728\u65AD\u9762",at:[0,-7.5,.05,.04],note:"\u539F\u6765\u7684\u5751\u5185\u51C0\u9AD8\u7EA6 3.2 \u7C73\u3002\u7ACB\u67F1\u6258\u4F4F\u678B\u6728\uFF0C\u4E0A\u9762\u5BC6\u6392\u68DA\u6728\uFF0C\u518D\u94FA\u5E2D\u8986\u571F\u3002\u6B64\u5904\u4EE5\u5C40\u90E8\u63ED\u9876\u7684\u65B9\u5F0F\u5C55\u793A\u7ED3\u6784\u3002"}],kt=zt[0].at;return{scene:i,spawn:kt,stops:zt,walkable:k,update:nt,height:ot}}var{PI:Ni,sin:sn,cos:ze,atan2:cu,hypot:lu}=Math,wn=2*Ni,ls=(i,t,e)=>new W(i,t,e);function Nn(i,t=1){let e=new bi({color:i,roughness:.45,metalness:.27,side:fe}),n={factor:{value:0},color:{value:new Ot(i)}};return e.userData.paint=n,e.onBeforeCompile=s=>{s.uniforms.paintWeight=n.factor,s.uniforms.paintColor=n.color,s.vertexShader=`varying vec3 localPos;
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
   `)},e.customProgramCacheKey=()=>"patina"+t,e}function hu(){let i=new an;i.background=new Ot("#10121a");let t=new xn(16311763,12229253,1.16);i.add(t);let e=new nn(16772309,3.95);e.position.set(-2.8,5.6,3.5),e.target.position.y=1.1,e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:.5,far:12}),e.shadow.bias=-18e-5,e.shadow.normalBias=.002,i.add(e,e.target);let n=new nn(10408937,2.45);n.position.set(1.1,2.25,-3),i.add(n);let s=new Ri(16764819,2.4,4);s.position.set(1.7,2.2,1.2),i.add(s);let r=new Ri(16767664,.75,1.6);r.position.set(-.22,1.615,.52),i.add(r);let o=(B,F=.76,O=.04)=>new bi({color:B,roughness:F,metalness:O,side:fe}),a=Nn(7440248),l=Nn(5726555,.42),A=o(3353892,.56,.2),c=o(16038996,.29,.48),h=o(12829618,.34,.36),p=Nn(9913137,.35),f=o(1183500,.27),C=Nn(13282962,.27),E=Nn(13285778,.36),g=Nn(4083274,.35),d=Nn(3367514,.5),Q=o(11832919,.57,.16),v=Nn(5726555,.42),I=Nn(4083274,.35),D=Nn(9016710,.94),T=Nn(7377302,.35),G=[[v,13616819],[I,12944498],[D,16118248],[a,15260866],[T,8435394],[l,4478557],[E,14603970],[g,2569278],[C,15120289],[p,11154468],[d,2648135]];for(let[B,F]of G)B.userData.paint.color.value.setHex(F);let X=B=>new Ge({color:B,side:fe}),M=.77,w=0,b=new Map;function U(B,F){let O=b.get(B);O||b.set(B,O=[]),F.translate(0,M,w),F.index||F.setIndex(Array.from({length:F.attributes.position.count},(H,z)=>z)),F.deleteAttribute("uv"),O.push(F)}function Y(B=!0){for(let[F,O]of b){let H=new Zt(oA(O),F);H.castShadow=B,H.receiveShadow=!0,i.add(H)}b.clear()}function N(B,F,O,H,z,tt,lt,q=0,rt=0){U(B,new Fn(z,tt,lt).rotateZ(q).rotateY(rt).translate(F,O,H))}function V(B,F,O,H,z,tt,lt,q=0,rt=0,$=14){U(B,new en(1,$,Math.max(6,$/2|0)).scale(z,tt,lt).rotateX(rt).rotateZ(q).translate(F,O,H))}function K(B,F,O,H,z=H,tt=10){let lt=ls(...F),q=ls(...O),rt=q.clone().sub(lt),$=new ji(z,H,rt.length(),tt);$.applyQuaternion(new Je().setFromUnitVectors(ls(0,1,0),rt.normalize())),U(B,$.translate(...lt.lerp(q,.5).toArray()))}function nt(B,F,O=.003,H=0,z=!1,tt=7){let lt=new En(F.map(q=>ls(...q)),z);U(B,new ts(lt,H||Math.max(8,F.length*2),O,tt,z))}function Z(B,F,O,H,z,tt,lt=0,q=0,rt=48){U(B,new $i(z,tt,8,rt).rotateX(q).rotateZ(lt).translate(F,O,H))}function J(B,F,O,H,z,tt,lt=.003,q=64){nt(B,Array.from({length:q},(rt,$)=>[F+z*ze($*wn/q),O,H+tt*sn($*wn/q)]),lt,q,!0)}function ot(B,F,O,H,z=!1){let tt=[],lt=[];for(let rt=0;rt<=F;rt++)for(let $=0;$<=O;$++)if(tt.push(...H(rt/F,$/O)),rt&&$){let pt=rt*(O+1)+$,L=pt-O-1;lt.push(...z?[L-1,pt,L,pt,L-1,pt-1]:[L-1,L,pt,pt,pt-1,L-1])}let q=new ie;q.setAttribute("position",new te(tt,3)),q.setIndex(lt),q.computeVertexNormals(),U(B,q)}function ft(B,F,O=!1,H=22){let z=new En(F.map($=>ls(...$))),tt=new En(F.map(($,pt)=>ls($[3],$[4],pt*.06))),lt=F.length*3,q,rt;ot(B,lt,H,($,pt)=>{pt===0&&(q=z.getPoint($),rt=tt.getPoint($));let L=rt.x*ze(pt*wn),At=q.z+rt.y*sn(pt*wn);return O?[q.x,q.y+L,At]:[q.x+L,q.y,At]},!O)}let xt=[-1,1];function Bt(B){let F=Math.abs(B)>1;w=B*.355;let O=Math.sign(B),H=F?.011:-.004,z=F?-.007:.011;ft(D,[[-1.192,.515,0,.01,.01],[-1.154,.526,0,.106,.094],[-1.08,.532,0,.153,.123],[-.98,.524,0,.16,.128],[-.84,.505,0,.145,.136],[-.71,.511,0,.137,.128],[-.61,.506,0,.122,.108],[-.501,.521,0,.157,.125],[-.392,.5,0,.154,.118],[-.325,.494,0,.121,.091],[-.293,.507,0,.014,.007]],!0,34),ft(D,[[-1.034,.47,0,.127,.106],[-1.054,.552,0,.159,.121],[-1.092,.641,0,.138,.102],[-1.122,.726,0,.109,.072],[-1.18,.823+z,0,.093,.061],[-1.234,.863+z,0,.074,.061],[-1.248,.891+z,0,.016,.026]]),ft(D,[[-1.482,.601+z,0,.005,.003],[-1.47,.611+z,0,.038,.044],[-1.448,.625+z,0,.055,.055],[-1.405,.665+z,0,.062,.05],[-1.345,.754+z,0,.068,.053],[-1.302,.781+z,0,.092,.063],[-1.256,.792+z,0,.104,.072],[-1.199,.792+z,0,.083,.054],[-1.156,.808+z,0,.025,.02]],!0),V(D,-1.464,.608+z,0,.058,.034,.055,.79),V(l,-1.422,.577+z,0,.048,.018,.046,.61),V(D,-1.405,.579+z,0,.05,.018,.04,.63);for(let q of xt){V(D,-1.28,.749+z,q*.047,.068,.079,.031,.43),V(l,-1.323,.8+z,q*.056,.031,.019,.012,.29),V(f,-1.326,.798+z,q*.065,.014,.009,.006,.25),V(h,-1.33,.8+z,q*.071,.003,.002,.001),nt(D,[[-1.348,.803+z,q*.059],[-1.323,.816+z,q*.066],[-1.302,.812+z,q*.065]],.005),V(I,-1.478,.624+z,q*.042,.017,.011,.009,.67),V(f,-1.481,.624+z,q*.049,.011,.006,.005,.67),ft(D,[[-1.245,.859+z,q*.041,.018,.014],[-1.24,.896+z,q*.047,.023,.013],[-1.257,.935+z,q*.056,.015,.009],[-1.268,.964+z,q*.068,.001,.001]],!1,12),V(g,-1.266,.921+z,q*.051,.004,.034,.008,.35);let rt=[[-1.229,.883+z,q*.05],[-1.252,.827+z,q*.072],[-1.279,.778+z,q*.079],[-1.367,.689+z,q*.058],[-1.442,.602+z,q*.056]];nt(A,rt,.008),nt(c,rt.map(([At,dt,Et])=>[At,dt,Et+.005*q]),.0055),nt(c,[[-1.38,.717+z,q*.052],[-1.355,.657+z,q*.047],[-1.326,.635+z,q*.039]],.0055),nt(c,[[-1.248,.819+z,q*.071],[-1.21,.704+z,q*.073],[-1.192,.681+z,q*.04]],.0055),Z(h,-1.427,.595+z,q*.062,.02,.003,0,0,16);for(let[At,dt,Et]of[rt[1],rt[2],rt[3],rt[4]])V(h,At,dt,Et+q*.01,.012,.012,.005),V(c,At,dt,Et+q*.015,.006,.006,.002);nt(c,[[-1.232,.878+z,q*.052],[-1.251,.889+z,q*.043],[-1.265,.887+z,0]],.004);for(let At=1;At<7;At++){let dt=At/7;V(At%2?h:c,-1.279-.088*dt,.778+z-.089*dt,q*(.085-.021*dt),.005,.005,.005,0,0,8)}let $=-1.043+q*H,pt=q*.082;ft(D,[[$+.006,.022,pt,.022,.022],[$-.009,.064,pt,.022,.02],[$+.007,.107,pt,.026,.023],[$+.011,.14,pt,.017,.017],[$+.004,.236,pt,.019,.019],[$-.004,.267,pt,.032,.023],[$,.286,pt,.031,.025],[$+.022,.345,pt,.041,.031],[$+.012,.386,pt,.063,.036],[$,.458,pt,.075,.051],[$-.024,.534,pt,.083,.045],[$-.012,.599,pt,.017,.02]],!1,14);let L=-.375-q*H;ft(D,[[L,.025,pt,.023,.019],[L-.01,.058,pt,.02,.02],[L+.005,.106,pt,.029,.023],[L+.006,.141,pt,.018,.017],[L+.021,.233,pt,.021,.018],[L+.028,.265,pt,.033,.025],[L+.018,.285,pt,.037,.028],[L-.036,.329,pt,.048,.036],[L-.08,.362,pt,.07,.041],[L-.082,.432,pt,.101,.055],[L-.072,.512,pt*.86,.117,.058],[L-.072,.593,pt*.78,.079,.047],[L-.067,.64,pt*.55,.025,.027]],!1,16);for(let At of[$,L])ft(v,[[At-.022,.001,pt,.039,.032],[At-.023,.013,pt,.041,.033],[At-.015,.046,pt,.031,.026],[At-.013,.056,pt,.024,.021]],!1,15);nt(l,[[-1.17,.455,q*.062],[-1.08,.431,q*.124],[-.932,.461,q*.127],[-.78,.481,q*.138],[-.612,.491,q*.111],[-.441,.475,q*.133],[-.32,.447,q*.094]],.009);for(let At=0;At<11;At++){let dt=At/10;V(At%2?c:h,-1.077+dt*.294,.434+.05*dt,q*(.131+.013*dt),.007,.007,.006,0,0,8)}}for(let[q,rt,$]of[[-1.276,.832+z,.074],[-1.394,.672+z,.059]])nt(c,[[q+.005,rt-.056,$],[q-.032,rt-.012,$*.96],[q-.048,rt+.015,0],[q-.032,rt-.012,-$*.96],[q+.005,rt-.056,-$]],.006);let tt=[[-.94,.679,0],[-.988,.712,0],[-1.062,.821+z,0],[-1.152,.892+z,0],[-1.239,.9+z,0]];for(let q=-1;q<=1;q++)nt(v,tt.map(([rt,$])=>[rt,$-.01,q*.011]),.013);let lt=new En(tt.map(q=>ls(...q)));for(let q=1;q<17;q++){let rt=lt.getPoint(q/17);nt(v,[[rt.x-.035,rt.y-.052,0],[rt.x,rt.y-.015,0],[rt.x+.006,rt.y-.004,0]],.011,4)}nt(v,[[-1.232,.887+z,0],[-1.294,.881+z,0],[-1.327,.849+z,0]],.018),ft(v,[[-.265,.275,.075*O,.002,.002],[-.203,.312,.081*O,.026,.022],[-.219,.366,.067*O,.023,.026],[-.221,.471,.032*O,.03,.035],[-.278,.549,.004,.035,.028],[-.363,.597,0,.033,.026]]),K(c,[-.223,.461,.034*O],[-.23,.479,.03*O],.038,.039,13),nt(l,[[-1.146,.467,.091],[-1.191,.48,0],[-1.146,.467,-.091]],.012);for(let q=0;q<7;q++)V(q%2?c:h,-1.205+.003*(q-3)**2,.48,.022*(q-3),.007,.009,.008,0,0,9);for(let q=-1;q<=1;q++)Z(q?l:c,-.864+q*.009,.518,0,.142,.0035,Ni/2,Ni/2);if(F){for(let q=0;q<12;q++){let rt=wn*q/12;V(q%3?Q:c,-1.186+.042*ze(rt),.692+.042*sn(rt),O*.099,.016,.011,.009,rt)}V(l,-1.186,.692,O*.107,.036,.036,.012),V(c,-1.186,.692,O*.118,.018,.018,.008)}}for(let B of[-1.5,-.5,.5,1.5])Bt(B);w=0;let bt=.882,Tt=.318;K(g,[bt,Tt,-.66],[bt,Tt,.66],.03,.03,20),nt(l,[[-1.085,.711,0],[-.873,.664,0],[-.417,.466,0],[.152,.332,0],[.58,.329,0],[1.37,.329,0]],.03,42,!1,16),K(a,[-1.046,.712,-.334],[-1.046,.712,.334],.017);for(let B of xt){K(h,[-1.046,.712,.315*B],[-1.046,.712,.341*B],.02),nt(p,[[-1.11,.484,.057*B],[-1.035,.68,.097*B],[-1.044,.72,.184*B],[-1.053,.673,.27*B],[-1.126,.491,.314*B]],.019);for(let O of[-.134,.134]){let H=(.178+O)*B;K(Q,[-1.13,.482,H],[-1.043,.726,(.18+O*.61)*B],.009),V(h,-1.043,.73,(.18+O*.61)*B,.014,.026,.013)}nt(A,[[-1.134,.442,.404*B],[-.985,.427,.387*B],[-.635,.38,.375*B],[.21,.334,.185*B],[.53,.33,.175*B],[.57,.35,.175*B]],.006);for(let O of[1,2]){let H=(O-.5)*.355*B;for(let z of xt)nt(A,[[-1.437,.592,H+.065*z],[-1.257,.594,H+.122*z],[-1.04,.584,H+.139*z],[-.78,.632,H+.12*z],[-.46,.664,H*.9+.066*z],[-.16,.627,H*.62+.056*z],[.226,.677,.067*B+.004*z]],.0025,26)}N(l,bt,.347,.298*B,.182,.064,.051);let F=.505*B;Z(l,bt,Tt,F,Tt-.019,.019,0,0,96);for(let O of xt)Z(Q,bt,Tt,F+.014*O,Tt-.012,.003,0,0,96),Z(p,bt,Tt,F+.014*O,Tt-.027,.006,0,0,96);for(let O=0;O<30;O++){let H=O*wn/30,z=tt=>[bt+sn(H)*tt,Tt+ze(H)*tt,F+B*(tt-.1)*.027];K(a,z(.046),z(.306),.008,.005,8),K(p,z(.065),z(.081),.0085,.008,8),K(p,z(.275),z(.288),.0059,.0056,8),V(Q,...z(.3),.008,.008,.021,0,0,8)}for(let[O,H,z,tt,lt]of[[.398,.09,.039,.048,a],[.488,.062,.05,.051,g],[.55,.109,.051,.026,a],[.654,.032,.028,.022,h],[.685,.023,.023,.018,c]])K(lt,[bt,Tt,O*B],[bt,Tt,(O+H)*B],z,tt,24);for(let[O,H]of[[.481,.047],[.544,.05],[.564,.048],[.629,.033],[.653,.028]])Z(c,bt,Tt,O*B,H,.003,0,0,30);K(A,[bt,.267,.671*B],[bt,.377,.671*B],.0055,.0074)}function ct(B,F,O,H,z,tt=!1){let lt=(q,rt,$,pt)=>{let L=([At,dt])=>tt?[B,F+dt,O+At]:[B+At,F+dt,O];K(q,L(rt),L($),pt,pt,6)};for(let q of xt){for(let rt=-H-z;rt<=H+z;rt+=.043){let $=Math.max(-H,-z-rt),pt=Math.min(H,z-rt);pt-$<.001||lt(l,[$,q*($+rt)],[pt,q*(pt+rt)],.0037)}lt(Q,[q*H,-z],[q*H,z],.007),lt(Q,[-H,q*z],[H,q*z],.007)}}let st=.963;N(a,st,.38,0,.89,.047,.787),N(p,st,.41,0,.86,.016,.731),N(g,st,.433,0,.77,.022,.652),N(Q,.591,.445,0,.038,.056,.56);for(let B of xt){let F=B*.39;N(a,st,.552,F,.88,.296,.021),N(l,st,.896,F,.88,.082,.021),N(l,st,.592,F,.898,.024,.043),N(Q,st,.6,F,.892,.005,.045);for(let H of[st-.306,st+.306])N(a,H,.771,F,.268,.17,.021);ct(st,.778,.397*B,.175,.083);for(let H of[.528,.776,1.15,1.4])N(l,H,.765,B*.4,.018,.341,.021),N(p,H,.774,B*.413,.005,.334,.003);for(let H of[.431,.562,.625,.677,.878,.9])N(H===.625||H===.9?Q:p,st,H,B*.404,.882,.01,.005);for(let H=0;H<12;H++){let z=.56+H*.073;nt(H%2===0?p:Q,[[z-.03,.652,B*.406],[z,.629,B*.406],[z+.03,.652,B*.406],[z,.673,B*.406]],.0035,8,!0),V(E,z,.652,B*.406,.005,.005,.003,0,0,7)}for(let H=0;H<6;H++){let z=.6+H*.145;for(let tt of xt)nt(H%2===0?p:g,Array.from({length:18},(lt,q)=>{let rt=.051-.0023*q,$=q*.52;return[z+tt*(.024+sn($)*rt),.498+tt*rt*ze($),B*.403]}),.004,22)}for(let H of[.651,1.269])nt(Q,[[H-.086,.776,.405*B],[H,.704,.405*B],[H+.086,.776,.405*B],[H,.849,.405*B]],.004,8,!0),V(p,H,.776,.405*B,.043,.041,.009),Z(Q,H,.776,.413*B,.022,.003);let O=B*.274;N(a,1.405,.663,O,.022,.537,.231),N(l,1.423,.673,B*.157,.028,.54,.026),N(d,1.416,.668,B*.076,.026,.545,.147);for(let H of[.453,.563,.828,.915])N(Q,1.434,H,B*.076,.007,.009,.144),N(g,1.43,H,O,.015,.025,.22);N(p,1.434,.68,B*.015,.008,.535,.02),Z(c,1.455,.648,B*.045,.019,.003,Ni/2,Ni/2),V(Q,1.442,.665,B*.045,.014,.009,.009);for(let H of[.502,.834])N(Q,1.441,H,.158*B,.014,.032,.106);N(a,.526,.756,.275*B,.022,.215,.236),N(p,.511,.756,.275*B,.009,.149,.15),N(Q,.501,.756,.275*B,.009,.103,.103,0);for(let H=0;H<5;H++){let z=.47+H*.086;nt(H%2===0?p:Q,[[1.421,z,.198*B],[1.421,z+.037,.281*B],[1.421,z,.36*B],[1.421,z-.037,.281*B]],.003,8,!0),V(d,1.423,z,.281*B,.008,.012,.032)}for(let H of xt)nt(p,[[1.436,.628+.13*H,.039*B],[1.436,.65+.13*H,.062*B],[1.436,.62+.13*H,.107*B]],.003);for(let H of[.49,.846])for(let z of[.132,.182])V(g,1.45,H,z*B,.005,.005,.005,0,0,8);for(let H of[.63,.842,1.071,1.245])N(Q,H,.406,B*.402,.017,.034,.008),V(g,H,.406,B*.408,.006,.006,.004,0,0,8)}N(a,.526,.531,0,.026,.263,.776),N(a,.526,.911,0,.022,.106,.776),ct(.519,.758,0,.16,.103,!0),N(A,.342,.381,0,.366,.05,.36),N(a,.165,.498,0,.024,.23,.36),N(l,.142,.613,0,.118,.027,.396),N(Q,.083,.613,0,.01,.013,.396);for(let B of xt){N(a,.26,.5,B*.173,.204,.211,.017),N(l,.261,.607,B*.175,.206,.018,.028);for(let F of[.422,.577])N(p,.263,F,B*.186,.203,.015,.009),N(p,.149,F,B*.084,.017,.014,.181);K(l,[.374,.389,B*.17],[.374,.656,B*.17],.01),V(h,.374,.658,B*.17,.016,.018,.016),Z(Q,.257,.5,B*.185,.045,.005,0,0,18),nt(p,Array.from({length:20},(F,O)=>{let H=O*.478,z=.04-.0017*O;return[.257+z*ze(H),.5+z*sn(H),B*.187]}),.003,22);for(let F=0;F<4;F++){let O=(.028+F*.043)*B;nt(Q,[[.149,.446,O],[.149,.498,O+.018],[.149,.555,O],[.149,.498,O-.018]],.003,8,!0)}}N(A,.355,.416,0,.238,.02,.236),ft(T,[[.407,.436,0,.079,.102],[.422,.47,0,.09,.1],[.415,.556,0,.067,.086],[.394,.653,0,.065,.118],[.4,.704,0,.047,.097],[.399,.731,0,.028,.036]]),V(g,.41,.53,0,.078,.026,.095),N(c,.335,.53,0,.013,.036,.05);for(let B of xt){V(T,.343,.464,.061*B,.124,.047,.045,-.095),nt(E,[[.4,.724,.058*B],[.359,.697,.069*B],[.333,.67,.016*B],[.332,.639,-.048*B]],.011),nt(p,[[.4,.73,.052*B],[.358,.704,.063*B],[.329,.678,.016*B],[.327,.647,-.048*B]],.004),V(T,.351,.582,.123*B,.055,.053,.048),V(T,.401,.659,.104*B,.046,.052,.045),nt(g,[[.427,.677,.139*B],[.412,.653,.152*B],[.364,.589,.17*B],[.262,.653,.119*B]],.002),K(T,[.406,.677,.103*B],[.356,.583,.123*B],.042,.05),K(T,[.356,.583,.123*B],[.256,.655,.081*B],.054,.041),K(g,[.26,.652,.08*B],[.24,.664,.075*B],.036,.032),V(C,.224,.676,.071*B,.03,.026,.023,-.28);for(let F=0;F<4;F++)V(C,.202,.661+F*.009,.072*B,.008,.006,.018)}K(C,[.395,.715,0],[.39,.773,0],.028),ft(C,[[.365,.737,0,.027,.025],[.372,.752,0,.041,.041],[.385,.792,0,.058,.052],[.39,.825,0,.054,.051],[.396,.851,0,.027,.031]]),V(A,.411,.816,0,.054,.056,.058),V(A,.394,.835,0,.056,.032,.054),nt(A,[[.378,.817,.049],[.346,.819,.035],[.337,.82,0],[.346,.819,-.035],[.378,.817,-.049]],.005),V(A,.428,.845,0,.031,.038,.033),N(l,.409,.857,0,.105,.022,.098,.09),N(g,.438,.882,0,.061,.043,.081,-.15),N(p,.415,.878,0,.073,.009,.087,.06),V(C,.324,.782,0,.01,.021,.008,-.19),V(C,.321,.773,0,.009,.006,.011),V(C,.333,.748,0,.006,.011,.015),V(p,.327,.759,0,.004,.002,.014),V(A,.336,.74,0,.004,.006,.015);for(let B of xt)nt(A,[[.327,.8,B*.008],[.331,.804,B*.02],[.341,.806,B*.032],[.349,.802,B*.039]],.002,10),nt(A,[[.323,.767,B*.003],[.326,.766,B*.014],[.332,.759,B*.02]],.002,8),V(E,.332,.793,B*.02,.005,.003,.011),V(A,.329,.793,B*.019,.003,.003,.004),nt(A,[[.328,.793,B*.008],[.331,.796,B*.02],[.341,.795,B*.032]],.0015,8),V(C,.395,.788,B*.051,.013,.016,.008),nt(A,[[.368,.832,.044*B],[.377,.804,.055*B],[.376,.781,.052*B],[.366,.747,.035*B],[.346,.737,.012*B]],.0025);let wt=.767,Qt=.89,vt=.6475;function St(B,F,O=0){return[wt+B*Qt*ze(F),1.057-.142*(.72*B*B+.28*B**4)+O,vt*B*sn(F)]}ot(a,32,112,(B,F)=>St(1e-4+.9999*B,F*wn));for(let B=0;B<36;B++){let F=(B+.5)*wn/36;nt(l,Array.from({length:9},(z,tt)=>St(tt/8,F,-.006)),.006,18);let O=St(1,F,-.006);V(Q,...O,.012,.01,.012,0,0,9);let H=(z,tt)=>St(z,F+tt*wn/36,.003);if(nt(B%2?p:Q,[H(.88,0),H(.922,.45),H(.959,0),H(.922,-.45)],.004,8,!0),V(d,...H(.922,0),.017,.004,.017),B%2===0){let z=Array.from({length:22},(tt,lt)=>{let q=lt*wn/22;return H(.458+.195*ze(q),sn(q)*(.48+.252*ze(q)))});nt(p,z,.002,25,!0),nt(d,Array.from({length:19},(tt,lt)=>H(.39+lt*.011,ze(lt*.431)*.292)),.003,24)}nt(Q,Array.from({length:23},(z,tt)=>{let lt=tt/22,q=.066*(1-.86*lt),rt=lt*wn*1.3;return H(.794+q*ze(rt),.07+q*5.6*sn(rt))}),.003,24)}for(let[B,F,O]of[[1,l,.012],[.983,Q,.004],[.973,p,.005],[.869,p,.006],[.859,Q,.004],[.716,d,.007],[.704,Q,.004],[.162,Q,.005],[.135,p,.006]])J(F,wt,St(B,0,.003)[1],0,Qt*B,vt*B,O,98);Y(),M=0;let jt=o(2303017,.61),k=o(4604728,.78),zt=o(1053460,.62),kt=o(11899225,.3,.6),j=X(16766621),at=Nn(8484189,.14);N(jt,0,.323,0,3.46,.64,1.534),N(kt,0,.615,0,3.49,.013,1.56),N(zt,0,.67,0,3.588,.08,1.654),N(j,0,.708,0,3.597,.01,1.663),N(k,0,.728,0,3.678,.032,1.76),N(kt,0,.746,0,3.681,.006,1.762),N(at,0,.757,0,3.686,.018,1.764),N(k,0,.766,0,3.357,.008,1.491);for(let B of xt){N(Q,0,.77,.789*B,3.481,.002,.004),N(Q,1.74*B,.77,0,.004,.002,1.582);for(let F=-16;F<=16;F++)N(kt,.1*F,.771,.796*B,.002,.001,F%5?.011:.025)}let Mt=o(987925),mt=o(1382939,.62,.23);N(zt,0,-.06,0,13,.11,13);for(let B=-6;B<=6;B++)for(let F=-6;F<=6;F++)N(B%2===F%2?mt:zt,B*.867,-.015,F*.867,.863,.03,.863);for(let B=0;B<144;B++){let F=wn*B/144;N(B%3===1?Mt:zt,5.09*sn(F),2.32,5.09*ze(F),.227,4.72,.09,0,F),N(B%9===0?kt:mt,5.006*sn(F),2.32,5.006*ze(F),.021,4.72,.084,0,F)}for(let B of[.108,.19,3.88,3.93,4.13])J(B===.19||B===3.88?j:kt,0,B,0,4.932,4.932,.009,180);for(let B of[2.77,2.83,4.54])J(kt,0,.001,0,B,B,.003,160);N(zt,0,4.53,0,12,.21,12);for(let B of[1.95,2,2.1,2.7,3.76])J(B===2?j:kt,0,4.39,0,B,B,.018,128);for(let B=0;B<9;B++){let F=B*wn/9;K(mt,[2.55*sn(F),4.41,2.55*ze(F)],[2.55*sn(F),4.16,2.55*ze(F)],.078),K(j,[2.55*sn(F),4.17,2.55*ze(F)],[2.55*sn(F),4.149,2.55*ze(F)],.063)}Y(!1);function _t(B,F,O){let H=document.createElement("canvas");H.width=B,H.height=F,O(H.getContext("2d"),B,F);let z=new pi(H);return z.colorSpace=Ie,z.anisotropy=4,z}let Lt=_t(128,128,B=>{let F=B.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"#000"),F.addColorStop(.31,"#0009"),F.addColorStop(.62,"#0004"),F.addColorStop(1,"#0000"),B.fillStyle=F,B.fillRect(0,0,128,128)});function Nt(B,F,O,H,z,tt=.7){let lt=new Zt(new ke(H,z),new Ge({transparent:!0,map:Lt,opacity:tt,depthWrite:!1}));lt.rotation.x=-Ni/2,lt.position.set(B,F,O),i.add(lt)}for(let B of[-1.5,-.5,.5,1.5]){let F=B*.355;Nt(-.786,.772,F,1.57,.52,.47);for(let O of[-1.06,-.395])for(let H of xt)Nt(O,.772,F+.081*H,.221,.16,.87)}Nt(.853,.772,0,2.11,1.58,.76);for(let B of xt)Nt(bt,.772,.505*B,.69,.146,.95);Nt(0,.004,0,7.24,3.84,.85);function m(B,F,O,H,z,tt,lt){let q=_t(1280,256,($,pt)=>{$.fillStyle="#f4d6a6",$.textAlign="center",$.font='100px "Songti SC","Noto Serif CJK SC",serif',$.fillText(B,pt/2,131),$.font="37px Georgia,serif",$.fillStyle="#baa582",$.fillText(F,pt/2,220)}),rt=new Zt(new ke(lt,lt/5),new Ge({map:q,transparent:!0,depthWrite:!1}));rt.position.set(O,H,z),rt.rotation.y=tt,i.add(rt)}for(let B of xt)m(B>0?"\u79E6 \u9675 \u4E8C \u53F7 \u94DC \u8F66 \u9A6C":"\u4E8C \u53F7 \u94DC \u8F66 \u9A6C  \xB7  \u539F \u5F69 \u63A8 \u60F3",B>0?"Q I N   \xB7   B R O N Z E   C A R R I A G E   I I":"C O L O U R    S T U D Y",0,.396,.77*B,B>0?0:Ni,1.42),m("\u9A77 \u9A6C \u5B89 \u8F66","3.17 m    \xD7    1.06 m",1.733*B,.398,0,B*Ni/2,1.17);let u=(B,F,O=0,H=0,z=1.31)=>[B,F,cu(B-O,F-H),cu(z-1.62,lu(B-O,F-H))],_=innerWidth/innerHeight<.82,S=innerWidth/innerHeight<1.14,R=[{name:"\u9A77\u9A6C\u5B89\u8F66",at:_?u(-3.41,3.073,-.442,.137,1.286):S?u(-2.46,3.32,-.21,.13,1.29):u(-1.63,2.46,-.13,.08,1.29),note:"1980 \u5E74\uFF0C\u5C01\u571F\u897F\u4FA7\u51FA\u571F\u4E24\u4E58\u94DC\u8F66\u9A6C\u3002\u8FD9\u91CC\u4EE5\u865A\u62DF\u5C55\u53F0\u5355\u72EC\u5C55\u793A\u4E8C\u53F7\u5B89\u8F66\uFF0C\u901A\u957F\u7EA6 3.17 \u7C73\u3001\u9AD8\u7EA6 1.06 \u7C73\uFF0C\u7EA6\u4E3A\u5B9E\u8F66\u7684\u4E00\u534A\u3002"},{name:"\u4E24\u670D\u4E24\u9A96",at:_?u(-3.695,.33,-1.158,.04,1.336):u(-2.46,.5,-1.22,.04,1.433),note:"\u4E2D\u95F4\u4E3A\u4E24\u5339\u670D\u9A6C\uFF0C\u5916\u4FA7\u4E3A\u4E24\u5339\u9A96\u9A6C\u3002\u53EF\u8FD1\u770B\u91D1\u94F6\u7EDC\u9970\u4E0E\u7F30\u7EF3\uFF0C\u7EC6\u90E8\u8FDE\u63A5\u65B9\u5F0F\u7ECF\u8FC7\u7B80\u5316\u3002"},{name:"\u5FA1\u5B98\u524D\u5BA4",at:_?u(-.37,1.54,.347,0,1.386):u(-.22,1.177,.31,0,1.421),note:"\u524D\u5BA4\u7A84\u5C0F\uFF0C\u5FA1\u5B98\u8DFD\u5750\u6267\u7F30\u3002\u540E\u5BA4\u8F83\u5BBD\uFF0C\u524D\u9762\u548C\u4E24\u4FA7\u6709\u7A97\uFF0C\u540E\u90E8\u5F00\u95E8\u3002\u8F66\u8EAB\u5F69\u7ED8\u6309\u7EB9\u6837\u7C7B\u578B\u4F5C\u793A\u610F\u3002"},{name:"\u8206\u7A97\u4E0E\u8F66\u8F6E",at:_?u(1.189,2.073,.953,.397,1.29):u(1.123,1.58,.953,.397,1.294),note:"\u4E24\u8F6E\u5404\u6709\u4E09\u5341\u8F90\u3002\u900F\u8FC7\u8F6E\u8F90\u53EF\u4EE5\u770B\u5230\u8F66\u8F74\uFF0C\u8F66\u8206\u4E0A\u90E8\u4E3A\u83F1\u683C\u7A97\u3002\u94DC\u9508\u3001\u7EB9\u9970\u548C\u8272\u6CFD\u5747\u4E3A\u89C6\u89C9\u63A8\u60F3\u3002"},{name:"\u8F66\u540E\u4E0E\u7BF7\u76D6",at:_?u(3.668,-.701,1.07,0,1.32):u(2.627,-.715,1.204,0,1.35),note:"\u7A79\u7ABF\u72B6\u8F66\u76D6\u8986\u76D6\u524D\u540E\u4E24\u5BA4\uFF0C\u8FB9\u7F18\u5916\u4F38\u3002\u5B89\u8F66\u53EF\u4F9B\u5750\u4E58\uFF0C\u590D\u539F\u4E2D\u672A\u5047\u8BBE\u4E58\u5BA2\u7684\u8EAB\u4EFD\u3002"},{name:"\u539F\u5F69\u63A8\u60F3",at:_?u(-3.41,-3.073,-.442,-.137,1.286):S?u(-2.46,-3.32,-.21,-.13,1.29):u(-1.72,-2.41,-.17,-.11,1.325),note:"\u8D70\u5230\u5C55\u53F0\u53E6\u4E00\u4FA7\uFF0C\u94DC\u9508\u5916\u89C2\u4F1A\u8FC7\u6E21\u5230\u767D\u9A6C\u4E0E\u767D\u5E95\u5F69\u7ED8\u7684\u63A8\u60F3\u8272\u3002\u989C\u8272\u53D6\u610F\u4E8E\u6B8B\u7559\u989C\u6599\uFF0C\u5177\u4F53\u8272\u76F8\u3001\u7EB9\u6837\u4E0E\u5206\u5E03\u4E3A\u793A\u610F\u3002"}];return{scene:i,spawn:R[0].at,stops:R,walkable:(B,F)=>lu(B,F)<4.69&&(Math.abs(B)>1.986||Math.abs(F)>1.027),height:()=>0,update:(B,F)=>{if(!F)return;let O=Bi.smoothstep(-F.position.z,.75,1.38);for(let[H]of G)H.userData.paint.factor.value=O}}}var On=i=>document.getElementById(i),Yc={tomb:["\u5C01\u571F\u4E0B\u7684\u4E3B\u5893\u5BA4","\u5C1A\u672A\u53D1\u6398\u3000\xB7\u3000\u6587\u732E\u63A8\u60F3",ou],pit:["\u4E00\u53F7\u5175\u9A6C\u4FD1\u5751","\u9675\u56ED\u4E1C\u4FA7\u3000\xB7\u3000\u4E1C\u7AEF\u5C40\u90E8\u590D\u539F",Au],bronze:["\u4E8C\u53F7\u94DC\u8F66\u9A6C","\u5C01\u571F\u897F\u4FA7\u51FA\u571F\u3000\xB7\u3000\u865A\u62DF\u5C55\u53F0",hu]};function uu(i,t,e,n){let s=0,r=!1,o,a,l,A,c=0,h=0,p=0,f=0,C=0,E=0,g=-1,d=!0,Q={},v=new Set,I=[0,0],D=On("bStick"),T=new ye(64,1,.035,185),G=J=>Math.min(1.41,Math.max(-1.42,J)),X=On("below"),M=On("bName");function w(){v.clear(),E=0,l=A=null,I.fill(0),D.firstElementChild.style.transform=""}function b(J){g=J;let ot=o.stops[J];if(location.protocol!=="file:"){let ft=J?a==="tomb"&&J===1?"/overview":a==="tomb"&&J===4?"/cutaway":"/"+(J+1):"";history.replaceState(null,"",location.pathname+location.search+"#"+a+ft)}M.textContent=ot.name+(ot.quote?"  \xB7  \u300C"+ot.quote+"\u300D":""),On("bText").textContent=ot.note,Array.from(On("bStops").children).forEach((ft,xt)=>ft.classList.toggle("sel",J===xt))}function U(J){w(),s=0,[c,h,p,f=-.1]=o.stops[J].at;let ot=o.stops[J];r=!!ot.eye,o.cutaway?.(ot.cut),C=ot.eye??o.height(c,h)+1.62,d=!0,b(J);let ft=On("bStops"),xt=ft.children[J];ft.scrollLeft=xt.offsetLeft-ft.clientWidth*.5+xt.offsetWidth*.5}function Y(J,ot=0){a=J,o=Q[J]??=Yc[J][2](),X.dataset.room=J,On("bTitle").textContent=Yc[J][0],On("bBadge").textContent=Yc[J][1];for(let ft of document.querySelectorAll("#rooms button"))ft.classList.toggle("sel",J===ft.dataset.room);On("bStops").replaceChildren(...o.stops.map((ft,xt)=>{let Bt=document.createElement("button");return Bt.textContent=ft.name,Bt.onclick=()=>U(xt),Bt.title="\u524D\u5F80"+ft.name,Bt})),U(o.stops[ot]?ot:0)}document.querySelectorAll("#rooms button").forEach(J=>J.onclick=()=>n(J.dataset.room));function N(J){document.body.classList.toggle("clean",J),X.classList.toggle("clean",J),On("bHide").textContent=J?"\u663E\u793A\u754C\u9762":"\u51C0\u89C8"}On("bHide").onclick=()=>N(!X.classList.contains("clean")),i.addEventListener("wheel",J=>{V()&&(J.preventDefault(),s=Math.max(-9,Math.min(34,s-J.deltaY*.034)))},{passive:!1});let V=()=>e()&&!document.querySelector("dialog[open]");addEventListener("blur",w),document.addEventListener("visibilitychange",w),addEventListener("keydown",J=>{if(!V()||J.altKey||J.ctrlKey||J.metaKey)return;let ot=J.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","ShiftLeft","ShiftRight"].includes(ot)&&(J.preventDefault(),v.add(ot)),ot==="KeyH"&&!J.repeat&&On("bHide").click(),ot==="Space"&&(J.preventDefault(),J.repeat||U((g+1)%o.stops.length))}),addEventListener("keyup",J=>v.delete(J.code)),i.addEventListener("pointerdown",J=>{!V()||l||(i.setPointerCapture(J.pointerId),l={id:J.pointerId,x:J.clientX,y:J.clientY})}),i.addEventListener("pointermove",J=>{if(!V()||l?.id!==J.pointerId)return;let ot=2.75/Math.max(435,Math.min(innerWidth,innerHeight));p-=(J.clientX-l.x)*ot,f=G(f+(J.clientY-l.y)*ot),l.x=J.clientX,l.y=J.clientY,d=!0});for(let J of["lostpointercapture","pointercancel","pointerup"])i.addEventListener(J,ot=>{ot.pointerId===l?.id&&(l=null)}),D.addEventListener(J,ot=>{ot.pointerId===A&&(I.fill(0),A=null,D.firstElementChild.style.transform="")});function K(J){let ot=D.getBoundingClientRect(),ft=J.clientX-ot.x-ot.width/2,xt=J.clientY-ot.y-ot.height/2,Bt=Math.max(ot.width*.35,Math.hypot(ft,xt));I[0]=ft/Bt,I[1]=-xt/Bt,D.firstElementChild.style.transform="translate("+ft/Bt*24+"px,"+xt/Bt*24+"px)"}D.onpointerdown=J=>{A=J.pointerId,D.setPointerCapture(J.pointerId),K(J)},D.onpointermove=J=>{J.pointerId===A&&K(J)},i.addEventListener("dblclick",()=>{V()&&U(g)});let nt=J=>Number(v.has(J));function Z(J){if(!V()||!o||document.hidden){w();return}let ot=E?Math.min(.075,(J-E)/1e3):1/60;E=J;let ft=nt("ArrowLeft")-nt("ArrowRight");p+=ot*1.96*ft;let xt=nt("KeyD")-nt("KeyA")+I[0],Bt=nt("KeyW")-nt("KeyS")+nt("ArrowUp")-nt("ArrowDown")+I[1],bt=(a==="bronze"?1.43:a==="pit"?2.17:3.1)*ot*(nt("ShiftLeft")||nt("ShiftRight")?1.86:1),Tt=bt/Math.max(1,Math.hypot(xt,Bt));if(xt||Bt){r&&(r=!1,o.cutaway?.(!1),o.stops[g].cut?(c=-1.9,h=6.87,p=-.44,f=.095,b(3)):(f=.08,b(0)),C=o.height(c,h)+1.62);let st=Math.ceil(bt/.05),wt=Tt*(Math.cos(p)*xt-Math.sin(p)*Bt)/st,Qt=Tt*(-Math.sin(p)*xt-Math.cos(p)*Bt)/st;for(let St=0;St<st;St++)o.walkable(c+wt,h)&&(c+=wt),o.walkable(c,h+Qt)&&(h+=Qt);let vt=a==="bronze"?.48:a==="pit"?1.25:1.36;o.stops.forEach((St,jt)=>{let k=Math.hypot(c-St.at[0],h-St.at[1]);!St.eye&&k<vt&&!(a==="tomb"&&Math.hypot(c,h-25.5)<1.44)&&(jt!==g&&b(jt),vt=k)})}let ct=r?o.stops[g].eye:o.height(c,h)+1.62;C+=(ct-C)*(1-Math.exp(-ot*21)),T.position.set(c,C,h),T.rotation.set(f,p,0,"YXZ"),T.aspect=innerWidth/innerHeight,T.fov=(innerWidth<720?78:a==="bronze"?56:64)-s,T.updateProjectionMatrix(),o.update(J*.001,T),d&&(t.shadowMap.needsUpdate=!0),t.render(o.scene,T),d=!1}return{open:Y,draw:Z,clear(){w(),N(!1)},refresh(){d=!0}}}function fu(){let i=Math.PI,t=i*2,{sin:e,cos:n,sqrt:s,abs:r,atan2:o}=Math,a=(u,_=0,S=1)=>Math.max(_,Math.min(u,S)),l=(u,_,S)=>u+(_-u)*S,A=u=>a(u)**2*(3-2*a(u)),c=W,h=(u,_=0,S=0,R=0)=>{let B=new pn;return B.position.set(_,S,R),u?.add(B),B},p=h(null),f=h(p),C=h(f),E=h(C,0,.592,-.014),g=2180934,d=1454387,Q=3234135,v=1123880,I=1055776,D=10302502,T=12799538,G=6563102,X=13084033,M=5518889,w=8999989,b=3417378,U=11635281,Y=13938535,N=2104090,V=3418661,K=13209706,nt=12155220,Z=10574656,J=new bi({vertexColors:!0,roughness:.79,metalness:.014,side:fe}),ot=new Map;function ft(u){return ot.has(u)||ot.set(u,new Ot(u)),ot.get(u)}function xt(u){let _=[],S=[],R=[];function B([rt,$,pt],L,At=1){let dt=ft(L);_.push(rt,$,pt),S.push(dt.r*At,dt.g*At,dt.b*At)}function F(rt,$,pt,L){R.push(rt,$,L,$,pt,L)}function O(rt,$,pt=20,L=0){let At=_.length/3;for(let Et=0;Et<$.length;Et++){let[Ct,gt,yt,Ht=0,Kt=0,Yt=rt,Ye=0]=$[Et];for(let Be=0;Be<pt;Be++){let vn=t*Be/pt+Ye,Se=n(7*vn+.3)+.63*e(11*vn+1.5),Qn=1+L*Se;if(B([Ht+gt*e(vn)*Qn,Ct,Kt+yt*n(vn)*Qn],Yt,1+Se*L*2.2),Et>0){let ln=At+(Et-1)*pt;F(ln+Be,ln+(Be+1)%pt,ln+(Be+1)%pt+pt,ln+Be+pt)}}}let dt=At+pt*($.length-1);for(let Et=1;Et<pt-1;Et++)R.push(At,At+Et+1,At+Et,dt,dt+Et,dt+Et+1)}function H(rt,$,pt,L,At,dt,Et,Ct=14,gt=8){let yt=[];for(let Ht=0;Ht<=gt;Ht++){let Kt=i*(Ht/gt-.5),Yt=Math.max(.001,n(Kt));yt.push([pt+dt*e(Kt),At*Yt,Et*Yt,$,L])}O(rt,yt,Ct)}function z(rt,$,pt,L,At=L,dt=8){let Et=new c(...$),Ct=new c(...pt),gt=Ct.clone().sub(Et).normalize(),yt=new c(r(gt.x)<.81?1:0,r(gt.x)<.81?0:1,0).cross(gt).normalize(),Ht=new c().crossVectors(gt,yt),Kt=_.length/3;for(let Yt=0;Yt<dt;Yt++){let Ye=Yt*t/dt,Be=yt.clone().multiplyScalar(n(Ye)).addScaledVector(Ht,e(Ye));B(Et.clone().addScaledVector(Be,L).toArray(),rt),B(Ct.clone().addScaledVector(Be,At).toArray(),rt);let vn=Kt+2*Yt,Se=Kt+2*((Yt+1)%dt);F(vn,Se,Se+1,vn+1)}for(let Yt=1;Yt<dt-1;Yt++)R.push(Kt,Kt+2*Yt+2,Kt+2*Yt,Kt+1,Kt+2*Yt+1,Kt+2*Yt+3)}function tt(rt,$,pt,L=7){for(let At=1;At<$.length;At++)z(rt,$[At-1],$[At],pt,pt,L)}function lt(rt,$,pt,L){let At=_.length/3;$.forEach(([dt,Et,Ct],gt)=>{for(let yt of[-.5,.5])B([dt+yt*pt[0]*L,Et+yt*pt[1]*L,Ct+yt*pt[2]*L],rt);if(gt){let yt=At+2*gt-2;F(yt,yt+1,yt+3,yt+2)}})}function q(){let rt=new ie;rt.setAttribute("position",new te(_,3)),rt.setAttribute("color",new te(S,3)),rt.setIndex(R),rt.computeVertexNormals(),rt.computeBoundingSphere();let $=new Zt(rt,J);return $.castShadow=!0,$.receiveShadow=!0,u.add($),$}return{loft:O,oval:H,cylinder:z,cord:tt,tape:lt,finish:q}}let Bt=xt(C);Bt.loft(g,[[-.048,.132,.089],[.042,.16,.104],[.104,.168,.12],[.156,.164,.118],[.198,.16,.119],[.225,.178,.134,0,0,d],[.25,.187,.14,0,0,Q],[.326,.181,.141],[.438,.201,.145,0,-.01],[.493,.207,.127,0,-.01],[.534,.179,.107,0,-.012],[.565,.105,.093,0,-.011],[.578,.071,.07,0,-.012]],48,.017),Bt.loft(K,[[.531,.065,.064,0,-.01],[.606,.057,.057,0,-.014],[.67,.064,.068,0,-.014]]),Bt.loft(X,[[.543,.096,.087,0,-.014],[.582,.088,.08,0,-.012],[.599,.07,.069,0,-.014]]),Bt.loft(I,[[.536,.122,.108,0,-.011],[.582,.098,.09,0,-.011],[.593,.083,.081,0,-.012]]),Bt.loft(D,[[.559,.112,.101,0,-.011],[.571,.107,.097,0,-.011]]);for(let u of[-1,1]){let _=[[u*.077,.585,-.08],[u*.078,.553,-.108],[u*.048,.507,-.142],[0,.461,-.165],[-u*.05,.417,-.169],[-u*.103,.365,-.138],[-u*.155,.315,-.092],[-u*.178,.264,-.04]];u<0&&_.splice(4),Bt.tape(v,_,[.76,-.75*u,0],.054),Bt.tape(D,_.map(([S,R,B])=>[S+.006,R,B-.009]),[.76,-.75*u,0],.018),Bt.cord(X,_.map(([S,R,B])=>[S+.016,R,B-.01]),.003,5)}let bt=[[.158,.152,.06],[.133,.224,.109],[.086,.29,.134],[.036,.352,.145],[-.027,.417,.144],[-.093,.479,.122],[-.136,.511,.089],[-.149,.539,.043],[-.149,.55,-.003],[-.148,.536,-.07],[-.115,.491,-.129],[-.062,.432,-.158],[.009,.373,-.161],[.092,.304,-.131],[.154,.247,-.087],[.172,.176,-.038]];Bt.tape(b,bt,[.78,.62,0],.048),Bt.tape(w,bt.map(([u,_,S])=>[u,_,S+(S>0?.001:-.001)]),[.78,.62,0],.031);for(let u of[-1,1])Bt.cord(M,bt.map(([_,S,R])=>[_+u*.015,S+u*.012,R]),.0028,5);for(let[u,_,S]of[[-.078,.468,.128],[.082,.294,.14]])Bt.cylinder(U,[u-.019,_-.015,S+.005],[u+.019,_+.015,S+.005],.005),Bt.oval(Y,u,_,S+.01,.0055,.0055,.004,8,4);Bt.loft(v,[[.102,.182,.136],[.202,.175,.133]],36),Bt.loft(b,[[.109,.187,.142],[.191,.182,.142]],36),Bt.loft(M,[[.119,.188,.143],[.18,.184,.143]],36);for(let u of[.114,.185])Bt.loft(w,[[u,.188,.145],[u+.004,.188,.145]],36);for(let u=0;u<15;u++){let _=u*t/15;Bt.oval(U,.187*e(_),.15,.145*n(_),.006,.007,.006,8,4)}Bt.oval(U,0,.15,-.151,.052,.032,.011),Bt.oval(b,0,.15,-.16,.036,.022,.006),Bt.oval(Y,0,.15,-.166,.012,.012,.005);for(let u of[-.063,.063])Bt.loft(w,[[.108,.014,.012,u,.133],[.193,.014,.012,u,.133]],8);Bt.finish();let Tt=h(C,.134,.158,.116),ct=xt(Tt);ct.loft(M,[[-.188,.042,.036,.026,.02],[-.177,.084,.05,.018,.023],[-.147,.101,.061,.015,.024],[-.05,.104,.064,.012,.021],[-.019,.087,.052,.015,.02],[.004,.06,.023]],18),ct.loft(w,[[-.114,.013,.012,.018,.085],[-.091,.078,.017,.014,.081],[-.062,.099,.03,.012,.067],[-.023,.095,.039,.011,.046],[.003,.069,.043,.005,.023]],20),ct.cord(b,[[-.08,-.069,.077],[-.052,-.095,.088],[.015,-.114,.098],[.084,-.092,.087],[.105,-.063,.072]],.004),ct.cylinder(M,[.016,-.084,.096],[.016,-.152,.087],.012),ct.oval(U,.016,-.106,.103,.015,.016,.007),ct.oval(Y,.016,-.106,.11,.007,.008,.004,8,5),ct.finish();let st=xt(E);st.loft(K,[[.027,.024,.042,0,-.043],[.039,.044,.064,0,-.033],[.072,.065,.074,0,-.022],[.108,.076,.088,0,-.011],[.136,.076,.093,0,-.006],[.172,.075,.089,0,-.004],[.203,.067,.078,0,0],[.222,.051,.063],[.235,.016,.019]],28),st.loft(K,[[.08,.01,.009,0,-.096],[.09,.016,.015,0,-.103],[.103,.01,.011,0,-.102],[.133,.007,.008,0,-.095]],12),st.cord(Z,[[-.022,.065,-.096],[0,.064,-.099],[.022,.065,-.096]],.0026,6),st.cord(N,[[-.022,.049,-.09],[0,.046,-.096],[.022,.049,-.09]],.002,5);for(let u of[-1,1])st.oval(nt,u*.073,.109,.001,.014,.027,.017),st.oval(K,u*.078,.113,-.004,.011,.019,.01),st.oval(nt,u*.031,.12,-.091,.021,.008,.004,12,5),st.oval(13675912,u*.031,.121,-.095,.015,.0045,.003,10,5),st.oval(N,u*.029,.12,-.098,.004,.0045,.0025,8,5),st.cord(N,[[u*.013,.14,-.098],[u*.038,.142,-.089],[u*.054,.137,-.076]],.0038),st.cord(N,[[u*.072,.096,-.036],[u*.074,.138,-.041],[u*.066,.181,-.049]],.007,6);st.loft(N,[[.05,.04,.045,0,.045],[.077,.064,.07,0,.032],[.133,.079,.086,0,.016],[.166,.082,.096,0,.009],[.187,.079,.102,0,.003],[.215,.067,.085,0,.005],[.233,.05,.061,0,.008],[.247,.02,.028,0,.012]],28,.014);for(let u=-5;u<=5;u++){let _=u/5;st.cord(u%2?2827040:V,[[_*.048,.075,.098-.023*_*_],[_*.069,.128,.103-.035*_*_],[_*.071,.178,.103-.041*_*_],[_*.051,.216,.085-.019*_*_],[_*.024,.24,.053]],.0025,5)}st.oval(N,0,.253,.035,.05,.04,.046,22,12),st.loft(G,[[.228,.04,.045,0,.033],[.24,.046,.046,0,.033],[.247,.041,.044,0,.034]]),st.loft(D,[[.234,.047,.047,0,.033],[.241,.048,.047,0,.033]]),st.cylinder(w,[-.069,.257,.025],[.068,.249,.032],.0045,.0038),st.oval(U,-.067,.257,.025,.0075,.008,.0075,10,6),st.oval(D,.004,.232,.081,.015,.014,.013,10,7),st.finish();let wt=[];for(let u of[-1,1]){let _=h(E,.004,.232,.081),S=xt(_),R=[[0,0,0],[u*.014,-.024,.014],[u*.025,-.082,.03],[u*.022,-.143,.036],[u*.008,-.195+(u>0?.049:0),.04]];S.tape(u===1?T:D,R,[1,0,0],.019),S.tape(G,R.map(([B,F,O])=>[B+.008,F,O+.001]),[1,0,0],.003),S.finish(),wt.push(_)}let Qt=[],vt=[];for(let u of[-1,1]){let _=h(C,.188*u,.48,0),S=h(_,0,-.284,0),R=xt(_),B=xt(S);R.loft(g,[[-.341,.061,.081,0,0,d],[-.316,.076,.101,0,.012],[-.274,.083,.113,0,.026],[-.224,.081,.101,0,.018,Q],[-.19,.084,.11,0,.014],[-.086,.08,.091],[-.013,.074,.081],[.029,.066,.074,-.009*u,0],[.057,.046,.05,-.024*u],[.064,.015,.023,-.027*u]],32,.031),R.finish(),B.loft(g,[[-.254,.076,.106,0,.045,d],[-.202,.084,.122,0,.056],[-.172,.085,.12,0,.05,Q],[-.153,.084,.121,0,.045],[-.052,.084,.118,0,.032],[.001,.078,.098,0,.012],[.053,.057,.061]],32,.037),B.loft(v,[[-.259,.078,.109,0,.045],[-.204,.086,.124,0,.056]],26),B.loft(D,[[-.234,.085,.12,0,.051],[-.215,.086,.123,0,.055]],26),B.loft(X,[[-.245,.082,.116,0,.048],[-.24,.083,.117,0,.05]],26),B.loft(1121050,[[-.26,.069,.094,0,.046],[-.256,.07,.094,0,.045]],24),B.loft(K,[[-.359,.017,.026,0,-.009],[-.341,.022,.037],[-.307,.022,.041],[-.278,.024,.033],[-.234,.024,.03]],14);for(let q=0;q<4;q++){let rt=(q-1.5)*.017;B.oval(K,-u*.007,-.356+.004*r(q-1),rt,.013,.031-.004*r(q-1),.009,8,5)}B.oval(nt,-u*.019,-.317,-.03,.013,.029,.014,9,6),B.finish(),Qt.push({upper:_,lower:S,s:u});let F=h(f,.088*u,0,0),O=h(F,0,-.431,0),H=h(O,0,-.431,0),z=xt(F),tt=xt(O),lt=xt(H);z.loft(d,[[-.471,.052,.059],[-.392,.057,.06],[-.345,.056,.058],[-.18,.05,.054],[-.06,.05,.061],[.034,.054,.064]],20,.024),z.finish(),tt.loft(d,[[-.405,.038,.042],[-.327,.039,.043],[-.222,.044,.046],[-.123,.069,.074,0,.012],[-.085,.067,.068],[-.06,.072,.075],[.022,.061,.068],[.046,.042,.052]],20,.026),tt.loft(5326135,[[-.408,.049,.05],[-.282,.054,.061,0,.004],[-.199,.064,.068,0,.008],[-.135,.068,.076,0,.011]],18);for(let q=0;q<7;q++){let rt=q/6,$=.05+.018*rt,pt=-.376+.236*rt;tt.loft(q===6?b:8614490,[[pt,$+.002,$+.009,0,.01*rt],[pt+.011,$+.003,$+.01,0,.01*rt]],16)}tt.loft(b,[[-.431,.055,.064],[-.331,.059,.071],[-.315,.059,.073]],18),tt.finish(),lt.loft(b,[[-.078,.055,.127,0,-.059],[-.06,.057,.131,0,-.06],[-.036,.056,.13,0,-.06],[-.014,.054,.093,0,-.025],[.026,.049,.064]],22),lt.loft(2367003,[[-.08,.054,.126,0,-.06],[-.063,.058,.132,0,-.06]],24),lt.oval(M,0,-.037,-.147,.049,.026,.05,16,8),lt.finish(),vt.push({thigh:F,knee:O,ankle:H,s:u})}let St=80,jt=[[-.408,v],[-.393,I],[-.392,T],[-.379,D],[-.378,v],[-.356,v],[-.355,10122822],[-.351,U],[-.35,d],[-.33,g],[-.248,g],[-.175,g],[-.092,g],[-.036,g],[.038,g],[.086,g],[.125,d]],k=new ie,zt=new re(new Float32Array(St*jt.length*3),3);zt.setUsage(gc);let kt=[],j=[],at=[];for(let u=0;u<St;u++)at.push([e(u*t/St),n(u*t/St),u*t/St]);jt.forEach(([u,_],S)=>{for(let R=0;R<St;R++){let B=at[R][2],F=R+S*St,O=S*St+(R+1)%St;S&&j.push(F-St,O-St,F,O-St,O,F);let H=Math.round((.415-.17*(u+.408))*St),z=S===4&&R%4===0||S===5&&R%4===2,tt=ft(z?9070400:R===H&&u>-.35?I:R===H+1&&u>-.35?Q:_),lt=.94+.077*n(13*B+.36)+.036*n(20*B);kt.push(tt.r*lt,tt.g*lt,tt.b*lt)}}),k.setIndex(j),k.setAttribute("position",zt),k.setAttribute("color",new te(kt,3)),k.boundingSphere=new gn(new c(0,-.17,0),.95);let Mt=new Zt(k,J);Mt.castShadow=!0,Mt.receiveShadow=!0,f.add(Mt);let mt=new c,_t=0,Lt=0,Nt=0;function m(u,_){u=a(u,0,.08),Lt+=u,Nt=l(Nt,a(_,0,11),1-Math.exp(-u*(_>Nt?11:14)));let S=A(Nt/.9),R=A((Nt-2.75)/2.25),B=A((Nt-5.4)/5.5),F=l(.685+.255*Nt,1.42+.074*Nt,R);_t=(_t+u*F*S)%1;let O=.411+.009*R+.023*B,H=Math.min(.583-.139*R,2*F*O/Math.max(Nt,.01)),z=Nt*H/(2*F),tt=(_t+.25-.5*H)*t,lt=e(Lt*2.15),q=.033*S+.142*R+.081*B,rt=e(tt-.09),$=n(2*t*(_t+.036)),pt=.908+lt*.0025+S*(-.043-.028*$)+R*(-.011-.009*$);for(let L of vt){let At=(_t+(L.s===1?.5:0))%1,dt=At<H,Et=dt?At/H:(At-H)/(1-H),Ct=dt?0:e(Et*i),gt=dt?(2*Et-1)*z:z*n(Et*i)+Math.min(.108+R*.042,z*(1-H)/(i*H))*e(2*Et*i)*(1-.68*A(2*Et-1))*S,Ht=(dt?.144*(1-A(Et/.19))-(.28+.28*R)*A((Et-.76)/.24):l(-.28-.28*R,.144,A(1.38*Et))-(.23+.48*R)*Ct*(1+.47*e(Et*t)))*S,Kt=.08+Math.max(.19*-e(Ht),.055*e(Ht))+Ct**1.62*(.062+.059*R+.015*B)*(1+.88*e(Et*t))*S;L.z=gt,L.foot=Ht,L.y=Kt,pt=Math.min(pt,Kt+s(.858**2-gt*gt))}f.position.set(-rt*.023*S,pt,0),C.rotation.set(-q+.005*lt,-n(tt-.22)*S*(.132+.132*R),.029*rt*S+.006*e(Lt*1.42),"YXZ"),E.rotation.set(q*.83+e(tt*2)*.019*S+.012*lt,-C.rotation.y*.77+.043*e(Lt*.87),-C.rotation.z*.75);for(let L of vt){let At=pt-L.y,dt=Math.acos(a(Math.hypot(At,L.z)/.862)),Et=o(-L.z,At)+dt;L.thigh.rotation.x=Et,L.knee.rotation.x=-2*dt,L.ankle.rotation.x=L.foot-Et+2*dt,L.ankle.rotation.y=-L.s*.053,L.kz=-.431*e(Et),L.ky=-.431*n(Et)}for(let{upper:L,lower:At,s:dt}of Qt){let Et=dt*n(tt-.18)*(.365+R*.34+B*.106)*S,Ct=.186+.115*S+.83*R+.16*B;L.rotation.set(Et-.416*Ct+q*.51+.02*lt,.035*dt,dt*(.161+.101*R+.019*r(Et))),At.rotation.set(Ct+Et*.14+.026*e(2*tt)*S,.16*dt,-dt*(.047+.122*R))}Tt.rotation.set(.058-.112*n(tt-.45)*S,.57,.041+.069*e(2*tt-.55)*S);for(let L=0;L<2;L++)wt[L].rotation.x=-.09-.29*S-.4*R-.118*e(tt*2-L*.62)*S,wt[L].rotation.z=.077*e(Lt*2.38+L)+.197*e(tt-.88*L)*S;for(let L=0;L<jt.length;L++){let At=jt[L][0],dt=a((.113-At)/.521),Et=dt**1.62,Ct=Se=>{if(At>=0)return 0;let Qn=At/Math.min(-.22,Se.ky),ln=Math.min(1.09,Qn),ri=l(ln,A(ln*.98),.41);return Se.kz*ri},gt=Ct(vt[0]),yt=Ct(vt[1]),Ht=A((At+.091)/.216),Kt=Math.max(0,-gt,-yt),Yt=Math.max(0,gt,yt),Ye=(Yt-Kt)*.415+.011*Et,Be=.145+.012*dt+.03*Et+(Yt+Kt)*.462,vn=.185+.041*dt+.036*Et+r(gt-yt)*.065;for(let Se=0;Se<St;Se++){let[Qn,ln,ri]=at[Se],hs=e(12*ri+.24*dt)+.48*n(19*ri+dt*.73),or=(.003+.014*Et)*hs,us=.008*n(4*ri)+.016*R+.015*e(tt*2+ri*3-.72)*S,ao=(vn+or)*Qn+.014*Et*S*e(tt-.64),Ao=Ye+(Be+or)*ln+Qn*(yt-gt)*.206+.022*R*Et;mt.set(.176*Qn,At+.024,.131*ln).applyQuaternion(C.quaternion),zt.setXYZ(L*St+Se,l(ao,mt.x,Ht),l(At+Et*us,mt.y,Ht),l(Ao,mt.z,Ht))}}zt.needsUpdate=!0,k.computeVertexNormals()}return m(0,0),{root:p,animate:m}}var be=[{name:"\u5916\u4E1C\u95E8",at:[554,0],angle:-Math.PI/2},{name:"\u4E09\u51FA\u9619",at:[453,0],angle:-Math.PI/2},{name:"\u5185\u4E1C\u95E8",at:[344,0],angle:-Math.PI/2},{name:"\u5C01\u571F",at:[195,0],angle:-Math.PI/2},{name:"\u5BDD\u6BBF",at:[-128,231],angle:0},{name:"\u5317\u533A",at:[-128,358],angle:0}],Ci=2161;var Wc=(i,t)=>Math.round((t+830)*2)*Ci+Math.round((i+500)*2),Ve=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Oi=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],Um=i=>[i%Ci/2-500,Math.floor(i/Ci)/2-830],AA=[be[0].at,be[1].at,be[2].at,be[3].at,[195,193],[-128,193],be[4].at,[-128,201],[-173,201],[-173,288],[-128,288],be[5].at];function du(i){let t=(c,h)=>c<-499||c>579||h<-829||h>1419?255:i[Wc(c,h)],e=(c,h)=>t(c,h)<255,n=(c,h)=>.006*c-.021*h+Math.min(.34,t(c,h)*.01);function s(c,h,p=0){let f=Math.ceil(Ve(c,h)*5);for(let C=0;C<=f;C++){let[E,g]=Oi(c,h,C/(f||1));if(!e(E,g)||p&&(!e(E-p,g)||!e(E+p,g)||!e(E,g+p)||!e(E,g-p)))return!1}return!0}let r=[],o=[];for(let c=0;c<AA.length;c++){let h=AA[c],p=be.findIndex(E=>E.at===h);if(p>=0){o[p]=r.length,r.push(h);continue}let f=AA[c-1],C=AA[c+1];for(let E=10;E>=0;E-=2){let g=Oi(h,f,E/Ve(f,h)),d=Oi(h,C,E/Ve(h,C)),Q=Array.from({length:13},(v,I)=>Oi(Oi(g,h,I/12),Oi(h,d,I/12),I/12));if(Q.every((v,I)=>s(I?Q[I-1]:r.at(-1),v,.15))&&s(d,C)){r.push(...Q);break}}}let a=new Map;for(let c=0;c<r.length-1;c++){let h=Math.ceil(Ve(r[c],r[c+1])*3);for(let p=0;p<=h;p++){let f=Oi(r[c],r[c+1],p/h);a.set(Wc(...f),c)}}function l(c,h){let p=1/0,f;for(let v=0;v<r.length-1;v++){let I=r[v],D=r[v+1],T=D[0]-I[0],G=D[1]-I[1],X=Math.min(1,Math.max(0,((c[0]-I[0])*T+(c[1]-I[1])*G)/(T*T+G*G||1))),M=Oi(I,D,X),w=Ve(c,M)+1e-5*Math.abs(v+X-h);w<p&&s(c,M,.1)&&(p=w,f={path:[M],i:v})}if(f)return f;let C=Wc(...c),E=new Int8Array(i.length),g=new Int32Array(i.length),d=[1,-1,Ci,-Ci,Ci+1,Ci-1,1-Ci,-Ci-1];g[0]=C,E[C]=9;let Q=1;for(let v=0;v<Q;v++){let I=g[v];if(a.has(I)){let D=[];for(let X=I;X!==C;X-=d[E[X]-1])D.push(Um(X));D.reverse();let T=[],G=c;for(let X=0;X<D.length;){let M=Math.min(D.length-1,X+90);for(;M>X&&!s(G,D[M],.14);)M--;G=D[M],T.push(G),X=M+1}return{path:T,i:a.get(I)}}for(let D=0;D<8;D++){let T=I+d[D];E[T]||i[T]===255||D>=4&&(i[I+d[D%2]]===255||i[I+d[D<6?2:3]]===255)||(E[T]=D+1,g[Q++]=T)}}}function A(c,h){let p=o[h],f=r[p];if(Ve(c,f)<40&&s(c,f,.1))return[f];let C=l(c,p);if(!C)return[];let{i:E}=C,g=p>E?r.slice(E+1,p+1):r.slice(p,E+1).reverse(),d=[...C.path,...g],Q=0;for(let I=0;I<d.length&&Ve(c,d[I])<22;I++)s(c,d[I],.45)&&(Q=I);let v=[];for(let I of d.slice(Q))v.length&&Ve(I,v.at(-1))<.001||v.push(I);return v}return{cell:t,clear:e,height:n,line:s,path:r,plan:A,grid:i}}function pu(i,t,e,n){let s=new Bn({vertexColors:!0,side:fe}),r=t.map(E=>{let g=new DataView(E),d=E.byteLength/9,Q=new Float32Array(d*3),v=new Uint8Array(d*3);for(let T=0;T<d;T++)for(let G=0;G<3;G++)Q[T*3+G]=g.getInt16(T*9+2*G,!0)/1024,v[T*3+G]=n[g.getUint8(T*9+6+G)];let I=new ie;I.setAttribute("position",new re(Q,3)),I.setAttribute("color",new re(v,3,!0)),I.computeVertexNormals();let D=new An(I,s,130);return D.frustumCulled=!1,D.castShadow=D.receiveShadow=!0,i.add(D),D}),o=[],a=e.attributes.position.array,l=e.attributes.color.array,A=new ie;for(let E of["position","normal","color"])A.setAttribute(E,e.getAttribute(E));let c=null,h=1e6,p=1e6;function f(E,g){let d=E*3,Q=0,v=0,I=0;for(let w=0;w<24;w++)Q+=a[d+3*w],v-=a[d+3*w+2];Q/=24,v/=24;let D=a[d+1],T=l[d+72+3],G=l[d+72+4];for(let w=E;w<g;w++)I=Math.max(I,a[3*w+1]-D);let X=T>G*1.29?2:T>G*.94?1:0,M=new _e;M.position.set(Q,D+I*.035,-v),M.scale.setScalar(I/10.8),M.rotation.y=(Q*177+v*117)%6.28,M.updateMatrix(),o.push([Q,v,X,M.matrix,E,g,I])}function C(E,g){if((h-E)**2+(p-g)**2<16)return;h=E,p=g,c||(A.setIndex(new re(new Uint32Array(o.length*168),1)),c=new Zt(A,s),c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!0,i.add(c));let d=A.index.array,Q=0;for(let v of r)v.count=0;for(let[v,I,D,T,G,X,M]of o){let w=(E-v)**2+(g-I)**2;if(!(w>1024**2))if(w<Math.min(133,15*M)**2&&r[D].count<130){let b=r[D];b.setMatrixAt(b.count++,T)}else for(let b=G;b<X;b++)d[Q++]=b}for(let v of r)v.instanceMatrix.needsUpdate=!0;A.setDrawRange(0,Q),A.index.clearUpdateRanges(),A.index.addUpdateRange(0,Q),A.index.needsUpdate=!0}return{add:f,refresh:C}}function gu(){let i=[-9130,-8919,-8712,-8508,-8308,-8112,-7919,-7730,-7545,-7363,-7184,-7009,-6837,-6669,-6504,-6342,-6183,-6028,-5875,-5726,-5580,-5437,-5297,-5160,-5026,-4895,-4767,-4641,-4518,-4398,-4281,-4167,-4054,-3945,-3838,-3734,-3632,-3532,-3435,-3340,-3248,-3157,-3069,-2983,-2900,-2818,-2738,-2661,-2585,-2511,-2439,-2369,-2300,-2234,-2169,-2105,-2044,-1983,-1924,-1867,-1811,-1757,-1703,-1651,-1600,-1550,-1502,-1454,-1407,-1361,-1317,-1272,-1229,-1186,-1144,-1102,-1061,-1021,-980,-940,-900,-870,-840,-810,-780,-750,-720,-690,-660,-630,-600,-570,-540,-510,-480,-450,-420,-390,-360,-330,-300,-270,-240,-210,-180,-150,-120,-90,-60,-30,0,30,60,90,120,150,180,210,240,270,300,330,360,390,420,450,480,510,540,570,600,630,660,690,720,750,780,810,840,870,900,940,980,1021,1061,1102,1144,1186,1229,1272,1317,1361,1407,1454,1502,1550,1600,1651,1703,1757,1811,1867,1924,1983,2044,2105,2169,2234,2300,2369,2439,2511,2585,2661,2738,2818,2900,2983,3069,3157,3248,3340,3435,3532,3632,3734,3838,3945,4054,4167,4281,4398,4518,4641,4767,4895,5026,5160,5297,5437,5580,5726,5875,6028,6183,6342,6504,6669,6837,7009,7184,7363,7545,7730,7919,8112,8308,8508,8712,8919,9130],t=[-9320,-8920,-8534,-8163,-7806,-7463,-7134,-6817,-6515,-6224,-5947,-5681,-5428,-5187,-4956,-4737,-4529,-4331,-4144,-3967,-3799,-3641,-3491,-3351,-3218,-3094,-2978,-2869,-2768,-2673,-2584,-2502,-2425,-2354,-2288,-2226,-2169,-2116,-2065,-2018,-1974,-1931,-1890,-1850,-1810,-1780,-1750,-1720,-1690,-1660,-1630,-1600,-1570,-1540,-1510,-1480,-1450,-1420,-1390,-1360,-1330,-1300,-1270,-1240,-1210,-1180,-1150,-1120,-1090,-1060,-1030,-1e3,-970,-940,-910,-880,-850,-820,-790,-760,-730,-700,-670,-640,-610,-580,-550,-520,-490,-460,-430,-400,-370,-340,-310,-280,-250,-220,-190,-160,-130,-100,-70,-40,-10,20,50,80,110,140,170,200,230,260,290,320,350,380,410,440,470,500,530,560,590,620,650,680,710,740,770,800,830,860,890,920,950,980,1010,1040,1070,1100,1130,1160,1190,1220,1250,1280,1300,1340,1380,1420,1461,1501,1542,1583,1625,1667,1709,1752,1795,1839,1883,1928,1974,2020,2067,2114,2163,2212,2261,2312,2363,2416,2469,2523,2578,2634,2691,2749,2808,2868,2930,2992,3055,3120,3186,3253,3321,3391,3462,3534,3608,3683,3759,3837,3916,3996,4079,4162,4247,4334,4422,4512,4603,4696,4791,4887,4985,5085,5187,5290,5395,5502,5611,5721,5834,5948,6064,6182,6302,6424,6548,6674,6802,6933,7065,7199,7335,7474,7615,7758,7903,8050,8199,8351,8505,8661,8820,8981,9144,9310],[e,n,s,r]=[80,140,43,148],o=atob("9wEBBAMBAgACAQQFBAECAAcIAQEAAQkAAAIHBAAAAgECAAABAAABAAMEAAIAAwQCAAMAAgABAAEABgABAQACAAEAAAIAAAQCAQICAAABAAACAAIAAQAAAAEAAgAAAAEAAAMDAQEAAgIDAwEAAgIBAAQAAAAAAQECAgAAAAAAAAACAAEAAAEAAQEBAAAAAQAAAQACBAEEBgMBAAAAAAACAQAAAAECAAABAAAABgAAAAQKDgYAAQABBgAAAAIEAAQAAAgBBgYEAgoLAggEBAAAAgIBBgQWMEAkVU4oCggSAgIBAQoHAgEBAwYBAAMCBAMCAgMCAgIDAwoDAwQBAgMCAAIDAAQEAAMCBQQGCQIAAAQAAwACAgQHAwECBAMBAgACAQAAAQICAwMCAQACAQECAAEBAQAABAQAAQEDAgIABAQEAgEDAQQEAgABAwIAAAAAAQAAAgABAAECAgAAAQEBAgEAAgICAAAAAAAAAQACAQIABgMDBAAAAQACAAMCAgAAAgMAAAACAQIHBAAAAwsACAAEAAYHBAIEBAIDBwgBAwYACAcIBQoJAwQCBioYCDoaBhVHIS9qdQ4EBAkCAgMGCQEGAAoFAgUGAQMGAwIFCAcCAQgFAAICAQEGBAEBBAECAwUDAgIKBQMCBwIGAAEGAQABAQQAAQMBAAQBAAABAgMBBQIGAgMCAgAAAgEBAAQCAgEBAwEGBAIDAQACAAUBBAYCAQEAAgICAQEHAAIGAQIAAAAABAMFAQICAAIAAgACAAEAAAAAAAIBAAEAAQYBAAECAAECAgMBBAAAAAAABAADAgABAgADAQECCgINBgIBAAQCFAILAQwDAwwADQQVEgcNBggCGDgGSRQHDQ0DDhQXGBMsMwMDAw8BBgUGBAMCAQwDARMSCgIBBwEHCggDAgQAAQADAgcDCAIBBAMAAQgBAAUDBAQEAAAHAAMEAAAAAwIKBAUAAwgABwIABgIEAwcABAIBAQEBBAIEAQEDAAICAAUABAYBAAMBAgIBAwECBAABAQACAgQCAAUBAAAAAgEBAgYCAwAAAAIBAAEBAAQCAQEAAQQAAgQEBwEDAgEAAAABBAIBAgMCAwECAAQAAQQDAAAEBAwAFQQHAwwIGAEVBQoFBw4HBQEMBwIPCBIPChAsJwYwJwgjAwYHBgIJBgEGHQcDBgcBBgMGAwUFAQIIDAsLAwYIAgQCBQQHBgQDAAACAAQHAwACAgAEAAAFAggBAgMAAQIAAQIBBAUCAAABBgQEBQACAAECAwUABAIDAQYEAAMFAQEEAgACAAMABAIAAQQBAQEEAAICAAADAAIAAAAAAAMABAIAAQMAAgABAAEAAAIAAwQAAQECAwEABAACAgAIAQUAAwQAAAAEAAIDAQIDAAAIAAsCAQIGAAECAAIIBwkIAQYEBAwXCwYCAwgBAwYAAwEBEAQFAjpHHB4JDwcCAAEJCw0HBQIFAAEWCAwHCAMMAAELDAMBAQAAAAgDAAcGAwAIAgQLCQ4CAQMBAgQEBQAAAgMEAAIFAAIDBAMAAgMIAQIDBAAAAwQBAwEAAAQCAAUCBAIAAAQBBQcGBgYBAAABAgEABAEFAwAAAAACBAAAAwMAAgQAAQAAAQACAgEDAAUAAgMBAAQBAgIAAQICAAIEAgIABAQAAAAAAQsCAgMCAQECBAMAAQICAAEAAAEEBgIBAAIICAEAAwUHAwAAAgQGDwIMBQAEBQQGBwMMAAQFCB5IMS8zIwwHHB0MBQYIDhABAwIHAgMGAQUGBgkEBQwFAQYFAQIDBAQHCgMEAwMFAggKDwAEAgIDAQAEAQEABgUAAQQAAgEBAgQABgMAAwIBAQIEAwAEAAEAAAEBAgIAAQIBAQICBAABAwIBAwICAgEBAQQAAQEBBAIBAQIAAAADAQEBAAAEAAMAAgQCBgQAAgQCAAABAQAAAwAAAAEBBQQAAQEAAgAABAMBBAYAAQEDAgIAAAEABAACBQACAgYABQMBBgMBAQYIBQAGBgUJAAQAAAEGBgEYGAI8CgMHI08bHAAQDxJzJjYKAAEAFwUHJTwBAgkDAgsCBAUOAAkIBwYAAgEBAAQDBAAAAQIHBgMGAQIBAgIFAAAEAgIDAAIAAgUDBgIEBwIBAgMBAgQCAAMBAgEBBAAAAAQBAQEGAQMAAgABBQAABAICAAEAAAECAwICAgAAAwAFAgIAAgQABAQCAAAABAMBAQAAAQIEAQMDAgQEAQEEAQUBAAACAQAAAQEAAwYCAwQABwYABQIIAwQCAgAIBgIGBQIJAQYBBQMFBgACAwAYDgUNDQQBAwwGBgYCNgYdCT0HBgMABAQAFgsSC1AjiwFAAj8VFBAGbj8fMAEGBAQHAQYFBQYEAQQDAAQDBAAHBAYHAgQEBQEBAAABBAMIAAMBAgMABgUEBQoCAQMDAAkAAAQCAQEAAAAEAQACAQAEAAEAAgQBAQgAAwMABgYCBQAAAwAAAAAABAMAAQIBBgYMAAAAAQAEAAADAQMCAAgAAQECAgABAAIGAAEDAgIDAAQAAQIBAQEBAgYCBAcDCAMFBAMECAIJAAMDBAYFBQ0EBAIEAAMAAAAEABQEAQARCQUBBggECgIMCgoCMxUMAwQGBwAEACcsAAMCAAAaPJUBLj4XKgMnUy42IwoJAAACDQQABgIEBQQIAAMFAwMKAwUGAAIBAQACBAIDAwQDAAYBAQAEAQADAAUDAQoBCAwDAAIABAEAAQABAwgCAwABAQEABQECAgUDAQoCAgACBgEDBggCAwAEAAIDAgIEAAMFBQECAAEDAAAGBAIDAAUDBAQEAQUFAAQBAAACAAACAAACBAACAgAEAAMFAQYBAQEEAAEAAwEGAgAEAgUIAAwLCQACBggCAgIAAw8JBgABAQEMAhouBAEPERsNAAkBAgILDAAAAUgLUT0mKgYLARAOBRofBSoKLT8gDAYCAgUODwMACAIEAwkAAQwAAAEBAAYCBwAEAgEDAwgBAwACAQYAAwcBBAYEAgIGBwgLAwYCAwIDAQIIBAIEAwAEAAEEBAAAAwEEAQQGAwAFBQMFBAgACQUEAgAAAgQABQABAgACAgADAQAAAQEAAgIBBAYBAQMABAQCAwEBAAICAQMCAgAAAgQAAQMBAQIAAgYAAAAEBgQCAAECBAQLAQsCBQgKAAAFCwECAQMIAgQBAgEEHCIWGykRCQUCBAAFCgMCBQEBAgYAATA4VUkkBhAMJE8iEgsDDAYFAA0EBgUCCgUEAgUHAQIGAggEEQYEAQEBAQECAAQAAwAABAQAAgcHAwAICAICAgMAAgUAAQYGAQICAgQCAQUDAgIFAQAEAwEDAAQIAQUCAQEBAAYBAAIBAwACBgEAAQIDAQICAQIDAQECAggCAAECAQAAAgEBAAABAwAAAgACAAAAAAACBAQAAAADAwABAgAGBAABAgIGCAUDAwMBAQEDBQYCAAACAwIAAQAAAAEEBAEAAQgCGgEjHxQMAwEEAAEGBAUBAAAGBgMABQQHBApARUUyDgEcBx8WAQYLAQ4BBwECBAMABAEABgUNDgcGBQAIBQACBAEBAQQGBQEGAAUJAQQBEAoAAgMABQINEgEAAQIBAgUCAQICBQYAAAABAAIDAAMCAQAEAAMCAgICAgIBBwQAAQECAAIAAAMAAAQCAQEBAAQAAgABAwABAAECAwEAAgIBAgQAAgABAQADAgIAAQIAAwABAAQCAgQEBgMBBgEDAQUFAgADBgQAAQEABAACAAEAAwAEAAEBBAACAgICACIBEBIJMyUjBAAEIAoGAgAIBQEABAIBAwgBAAIADRcUDAESIwwIAAIDChQjDQMCAAEDCAcCCAUBAAABBgEBAAQBBAABAAkKBwIEAxACAwAHAQQHBAAKBQoNAgECAgIHBgEBCAUCBQADAQQBAgIBAgIEBAACAQECAAMDAQQEAQECAgAAAAAABAAAAQEBAgIBAgQAAQAAAggGBAIEAAEAAAMHBwABAAABAwYEAgEAAAQEAAIDAQEDAAEDAAMFBAACBAABAgQBBwEEAAIBAQEGBAICAwMDBAIBAQACGCQQJw0RBQEAFiIABQEbFwICAgsMAAUCAgIBAwIEEBQvCQMIEgQiNQwAAgYBCAoFGQAAAAMECgcDDhUIAQQBAAQBAAEAAwYDBQUKAAQMCwQCAwIAAAQAAwMCAQAABgABAwoDAQEFAgEAAgYGAQIDAQQBBAUAAwUCAgACAgAEAQQAAgIAAwEBAAYAAAAAAAAAAQQBAQIGCgIABwUDAQABAQQABAQEAAAAAAIEAAMDAgIBAwMDAQIABAQBAwIBAgQDAwMBAgQBAQIGAgUEAAEBAgEBBAEBAgYDAgQOEAwRFwkIBQEFBAgHAwIGAwEGCQYCBAcGBgcDBAAIAAsANDETHSQOBgMICQQHBAEKBAEDBwgBCg0EAgQFCg8IAwMIAQQDAwECAQIQAAgFBQIECQICAwwJAQACAAEABAADAAAEAwMGAAECAgQBAwEBAQIGAQEABAEABAAAAAUCBAACAQIAAQICAQEDAQICAAABAAIAAQAEAAEHAQMEBAIBAwIEAQEBAgIGAAQCAgAFAwEBAAAAAgQAAAABAAIAAQQCAwEEAgEDAQEBAgQABAMBAAEBAAYBAgQBBAgMDg8PBAQADwMFAAYEAwgDCQIEBQoCBQEGAgUGAgMFAgUACAAIVFkQCQUFBgYLAQgAAwEIAxAKBwMBCAUGBQYBCBEEBgMBAwEKBAQCAAACDwoAAwEIBQQIDQYBAQADBAEBAAECAgECCAcEAQMCAgEGBQIABAEEAAcCAQQCAAEACAEAAQMFAwICAQIGBAABAAIBAQAGAAEAAgABAwECBAADAAACAgEBAgIAAAMBAwEDAwQICAIFAgICAAEBAAABAQAAAQEBAgAAAgAAAgoABQABAAIBBAQHAQAABgAFAQAHDBIDAw0CAAQAAQcABAICAAABAgIAAQACBAsCBAEDCAIABwQSCxEHEgECAAQDAgcCDAUBAwACBwQABAcGAQQBCAcBAwICBgYIAwcGCQAAAwAAAAAGAQcCAAwFAAQFBAABAAAAAQADBgECBAAFBAAGAwIFAAUGBgMEAwEEAgcJBAIAAgYCAQEAAAEABAIAAwIEBAAAAAMDAAABAgIEAQMBAAABAgABAwAGAgIBAAQCAgMHAwYAAwMABgQBAQICAgECAgABAgEAAAABBwMGAgQCAgABAAIFBBgYDAQMDQsHExsVAg4CBgAAAQAFBAwJAQQBAAEIAwEBBAECBgAJBAcKARMSBgkACAQBAwYCBQEFAAgMAAEGAwABBAEAAAAGBAMCAgAEAQkFBgUCAgIDAgIBAAECAQIAAQYDAAIFAAACAAICAAIABgMBBAYEAAEBBQIBAAEABAABAAEABAYBBwQIAwEBAAACAgIAAQEBAAAABQcABgQFAQQCAAMABAEAAQAAAgECBAEBAgIAAQIAAQICAAECAgABAAICAwEAAAMAAgYBAgMAAAQAAAABAAIBAAIIDg4SCRsLAA0CBAADDAwDEwUEAgAAAgMACQgIAgMFCAEDAgACBQAABAIDDAMHBw4ABgMBAAYJBA8MAAIBAQMGAgAAAwECAQECAgcBAggKAQUBBwgFBgIHAAYFAgIAAgACAgQPCAABAAIABAAAAwIEAwYHAQQMAAEFBQQAAwIGAQEAAwQEAQEBAQAIBQUGCAIDAQIBAQEBAQIFAwACCAQFBQIEAAEDAAQBAQEEBAABBgQAAwQEAQMBAQMCAgABAAACAAIBAAEEBAQCAgUBBQEECgABAwEAAQgEBA4MBgMHBxcLAwYBBAQBAQABAgQCAQkAAAYDAQgBAAECBgQBCQICAwQCBAMDAQIBAgEPGAECAgUFAAwJDAcCAwIBAgoDAgQCDQUGAgcIAAgMBQkFAwACAgYBBQYCAwIDBAMABgQFAw4DBAQDFgERCgICAQMDCQEIAA0AAwACAAYCAwUCBgACAgEAAQYGAAEABQAHAAICAQABAQQCAQIBAQAAAQIEAgAAAQIDAwAGAgIBAQMDAAAEAwcABAICBAEBAgACBAICAQAABAAAAwEAAgIEBggEAAIDBwIIAQIICQ0DBAEFBQEGAwYFAwEBBgIFAQgCAAMCAQAGBwgFAgAFAgAIAQUCAAAEAAQFAgMAEQQQDAAPAQgDAAYFBAABAgEACRAJCAMKBAMEBAsCAAEFAQQCAwYDBQEIAwAAAgAABgMEAQQCAQUIAgAPBgYHAAQBAAQCAgUBBQABAgQCAQAAAAQBAgECAQEAAgMDAQIGAwYEAAMDAAIGAQMAAAQEBAABAwEBAQMAAAIAAgICAQMABAABAwECBAQCAAAABgYEAgICAQABAAIBAQICAgMFBwMHBwASEgwICw8BAQsNBwAFBgQEAgMFBQQEAAQDBAEGAAYCAAACAgAEBQQABwQJBgEEBAACAgUGAgAJAAcBAxIoCRkABQIEBQIDAQoHBgEKBwYHAggJBAUDAggHCQ4DAgQEAwAEAQADAgMIAAUFDAUBAgIBCAEDBgAHCgUAAwEDAAgBAgACAwQCAAUDCAYAAQEDAwMCAgQDAgYAAgAAAwMCBAABAwMACAIAAAEDAQIGAAABBAABAQQCAQEFAAIEBAIAAAICBAwOAgUFAAEAAQUHCQMCAwQEAAACBAIAAQEFBw0FBggQCAIHAwQMAQcDBAoBBQIGAwcABQQHAgUFAQYFBAMAAQYEAAAIAQQHAgMEAAcGAAADCAUACQISARUAFAECAAUGAAEKBQAFBgEABgUODwYCBQQCCwQGBwQGAQUCAgAAAQIIAAkEAQoFAwYEBwIFAwICBQAEBAADAAoACQQBAAYDAwAGBAIDAAEDAAECAAQCAwIBAAYDAQICAgACAQACAAABAQABAQAAAAACBAADAQIEAQAAAgQCAAYGBgICAAAACQsACAIDAwEDAAQGBAMCAQABAAUFBAIDAAUBAAcFAAAAAwgEAgIACAcDAwgGBAUEAgIIAwAABAMACQoDAAECCwQAAAIBAQcECAACAAcCAAABCAELABIAKQAYCgICAQIBAAUEAgIDAgkGAQcIBgEAAwQEAwECAgECAQIAAgABAwAWDAgFEwQFAgAHBAIEBwkCAAACAwQCAQUGAgQBAQAAAQMAAgMCCAMBAgAABwIGAwQAAwACAAEBAAIEAgEAAAECAgQCAgAAAwABBgIAAQEDAQYMCgYCBQcFAgABAwUBAgEFAQECAgIAAQACBgIDAQMBAggCBAgGAQcHCwcDAwAAAQQGBAQDBAEEAAAAAwEIAQMEAAYBCgcEAQECAQACAwEABQACDAEFBwYAAgADAAEKDyAECQgJDwMJCAYGBwIGAwUCBgMBBgMABQoFAAAIAwAAAAEGAwUGAgECAQAIFAUPCQoEAAIADQYFBAcGBAICBQUEAgUFBgYCAwEDCAIDAwIGBAUDAgQABgAEAwEEAQEDAAEAAAIEBQECBAEAAAAAAQACAgQCAAQCBgYGBgYABQkFBQUDAAABAwEBAgABAQAAAgMBAAIEAwEAAgQBAgICAwAAAAAMBgQBAwQACwkBAwAAAwIIAgkBAQQABAAEAAIBBQEADgABAQQBAQECAAECAAIFBgIAAQQABwAEBAsIAgIKCQURJwoOEAISAQEEBAIJBAIBAQIEAQMDCAEDAgACAAEGAAIDAAAABgABBwYHBAYAAQUACAIJBgEEAAMBAAIFAw4ECwUCBAQBAgQEAAkCAgQEBQQAAwMCAAABAwQCAgICBAECAgUAAgIAAwMAAQEAAQQICAoBAQcFAQIDAwMBAgIAAQEAAQIAAAICAAEDBAIAAQEEAgMBAQICAQACAAAEAgcDBgwGCQEKBAUAAAkAAwUACAACAAIFAQEBAwgEAAMJBAIIAAEABAMCAQAABAIFAAYDAwIABAMEDwIVDhQJEAEBBR0EKA0GBAUAAwYBBgAAAQAHBgIAAQABBAMEAwAGAwAABgMGAQkEBwwDAgkGAAIDBAIDAgIDAgIEBQQGAwkBCgADAgAABAUAAgICBQEGAwUIBgEAAAIGAQMBAgQDAAgCBgICAQAEAwUDBwkBAAMFAQYCAAUDAQQCAwACAgIEBAACAAQCAwMCBAIBAAAAAgEBAAAAAgAAAQABAgADCAgHBQIGAQICBgMFAgAAAAMHBQADAgYAAgAAAQQCAQAACAkHDAIBBgUGBQYBAAUEAAECAgABBwQMEggJIRwLBQwJBikYDgMCAgMGAwECCAcAAQEEAAUEAgEAAgMCAAEEAAIECgUADQQGAwUBCAMBBAIDBAABAQACAAEBBAIFBgAFCAADAQAACgIECwEEAgUCDAEFAAAAAgIABAoKBQEBBQEDAwAAAAMEAAAEBAEFCQkNCQMEBgQCAgMGBgAFAgEDAQAEAAQECAICBAIBAQIBBAICAQIFAwEAAQACAQAEAAACAQEEBAIFAgQAAAIBAAAEAwMDCQAEBAQCAAQHAAEDAgQAAgADBgUGAwEECAcEAQEEAQUKDxQJBg4aFx0gBwcAAQsEAgUEBAMCBgIDBAcQAwEHBAUACAECAAUGAAIAAgADBAADBQQBBgIJCAIBAAAAAwIBAwIEAQgHAQAACAMFBgAKAgUHAwQMAgEDBgAABAYBAwcFAAAIBAsCAAAAAwECAAQBAgIGAgICAQUBAwEBAgAEAAACBgEBAgwAAwUJBQIAAQMDAAIBAQMGBAYAAQEAAQQCBAQAAwUCBAUBBAIAAAAFAgQCAwYAAwICAwcGBAACAwAFAAIBBQoCAgkGAQECAQIAAgABAgABCgUAAQMEBAkOCQQDCAcMAQcAKB0JLzIBAAADAgQFAQAMCQYDAwIEAQEAAAEABAgEDQQFBgAAAAQJBAECAQQFAAYFAAQBAAICAAkMCwYABgEBAAQDCAECBgEBBQUCAgADAgACAgICAgMFBAUHAQIGAgIEAAMBAQIEBAAAAQUBBgQEAAEBAQACAgEBAgIAAQECBAoCCQkFAwMABQACBAAAAQICBAYCAQEBAQIGAgMBAAABAgEAAQQAAAEGAwACAwQGAAMDBgAHAQoDAQkGAQICAgACAQMGAwQCAgIAAQEDAgAEBQYLAAoGBwIFCAMoMSIHCgcbBAwABwAAAQgFAgEODQQCAgMEAQAAAQgIBwIFAAIHBgMEAQQJBgEAAgECAwgCBwIAAgADCgsKAAgFCAQACQYBBAUPAAYMBAcBAgQIAwcBAAEAAAEDAQMCAQMBAQIGBAICAAADAAIEBAIAAgEAAgEAAAABAwECBgIHAQIEAgAAAgMEAAUBAwMBAAIEAgEDAQEAAgAAAgQEAQACAgEAAgICBwMGAQEAAAIEBQIGAwQBAQIDAwoBAgkIAAUGAgIBAwMGBQYAAwQCBQAEAAEEBQAOCQMKAQEDAQoABg8BAworFBIIBQAAAQQBBQAKAQQDAQIBAQgIAAERAgYABgUDAAIDAAYDAgAAAAEEAQACAgUEAAAABAQHBBICAAgDDwADAQwGAwkBBQcCCAUBBAEBAgACAgAAAQUAAQIAAQACAQECAAICAgEABAIHBQIEBAIBAAIGAgAHBQABAgAABAABAAEEAgABAAADAwMBAgQAAgACAAACAwECAgAEBgAAAQUABAUAAQQCAQAEBQEEBAMEAgUIAQEAAgUCAAAEBQIEAwEEAQAAAQECAgMKAQAAAwEGAwEDAAQIAwgBAAEJAhkBIAACAQIBAgECCA8IAgIHAAgYBQ8FAQABAgIBBAMFBgACAQYFAgEABAcMAwIBAQMGAgMEAQICAAgFBwYGBQAAAAADAAUCBgIFBAIBAwAABAYCAQEAAQMAAQADAQMCAAACBAACAgQCAwIEAwUAAAIAAAEBAwAEAAABBAQAAQECAAECAgIAAgAFAwMAAAABAAECAgECAAIAAQECAgQBAAQBAAECAAMCAgABAAQABgMDBgkBAAQCAAMCAgUCAAACAgMABgIHAAYCAAcCAAIEBAUDAQgBAAQDBgkABAQFARUQBgIFCgEKDQgHAgEGAgYCEBEBBwICAQIAAQAAAwMGAAABAQQAAgIHCAUGAQABAgIDBAAEDgcFBQECBAQBBwIBAAIDAQgKAQEHAQADBgQCAQAAAgEAAQEAAQIBAAACAAMBAgIAAgAEBgIFBwkACAIAAwAAAQACAgIBAAAGBgADAQIDAgICAAEDAAMDAQACAAAAAAEEBgIAAQMAAgQAAwEABgMFBgQAAwAEBAMDBAIFAQMEAggBBQIBAwACAgECBAUABAAAAQIBAgMGBQoBAgMBAAACAAAAAwINLA8TAwsSAgQBAQMMCQAEAgACAgYBCwEGAAMEBQgHCAUGAwUEAQQFBAEABAEEAQEAAAIEAQQCAQEBDAkLBgEABAIFBAEBBAUECAECBQMCAgQFAAACBAQFAgABAgAAAAEBAQECAgEDAQQCAgICBgQCBAAHBwUBAgICAQIAAAEBAAEDAAYCAAAAAgAAAAIBAQAAAAACAQEDAgIBBgABAgEBAwICAQICAAACAwMEBAAAAAIBAQACBQEGBgADAQUEAgABCAEDAQMABAgFAQIABgUBCgUFBgIBAAIHAgQDAgUOFAMZGxgCBgcGAAgHBAADAgAGAgcDAQgDAQYAAgEBAQIAAQQAAwIBBAAFCAUCAAEBCAUCCAUFAgABBgMAAQQHBAYDBAABAAYDAAEBAgEEAQABAAEBAgQCAAIAAgIDAQMAAQICAQIAAQEAAAABBAgEAQACAwMBAgIAAwADAAIAAAIAAAABBAIBAAACAgICAQECBQEAAAIDAwABBAIBAgEAAQEEAQIABAABAQAGAQUABAIDAAQCAwQHBgIDAgMEBAIHAgIDAAIGAwAAAQAAAgIBAAAFAgIEAQEABQoHBgEUEB8ZAgIGAxIDCAIDAwgHAAgDAQEBBAYABQAAAwACAgYHBAAAAQACAQIAAgUBAgQCAwIBBAEAAgMBAgEEAwQAAQEGAwEGAwEAAQQCAQMBAAYAAgIDAAEAAgQAAAIAAgAABQEEAAEAAAMAAgIAAAEAAQAEAgABAwABAQIAAgQAAAAAAgAAAQAAAAAAAgIBAAMCAAAAAAAAAAMBAAABAQICBAICBQAAAAQAAQABAgADAgYAAQIBAAMBAgAABAEAAAQDAgACAQIDAgAAAQABBgMGAwECAgEAAgEGBwICBQQGAAcbAgIAFAMEAAEECAcAAgUGBQECBAIDBAcEAAACAgEBAwQAAAMEBAMBAgABBgEEAQQDAgMCAAcCAQQAAQIDBgEAAQQCAAAAAQADAQQCAQECAAECAAACAAIBAAICAAEAAwABAQECAgACAgAAAAEBAQAABAIAAwAAAAACAQICAAIAAgABAQEAAgADAwIAAgAAAAAAAgIDAAIABQACAAIAAAAAAAIBAAQCAwABBgUBAgQBAQACAgECAQAEAwEEAgABAgIDAQQDAgQHBAEABAADCAMBAgMCAQIAAgMGAAUQDQkACQYABg0MAgUEAwYHBAEKAwUBAAABAAYAAgEBBAEBAgQBAgIFBAMAAQICAAABBQoIBQMFBAIBBQICAwYDAQICAAIAAwICAwQAAgIBAgMFAAIEBAIBAQEBAAAAAgECAAABAQEBAgEAAgQCAAECAAIDAQICAAAABAUAAAICAQEAAAAAAAAAAAACAAIAAQAEAAAAAwEBAAQEAAEBAAICAwEAAgIABAADAwAAAAECAAIDBAEAAAACAgMGAwICBQACAQIAAQIAAQIAAAAAAQICAQMGAAQDAQIDAQYCAwwLDAYJBwcEBQAIAgMAAAMAAAIGAQUBAgEABAABBAAAAwACAAQDAgMCAQMIAQABBAEABAACAwEBAQQAAwQDAgEBBAABAgABAAMEBAECAgADAAACAgMEAAABAQACBAACAAEBAAAAAAABAAACAQEAAgACAAIAAAIAAQABAQECAQIAAAAAAAACAQABAgYCAQEBAAACAQECAgEBAAQAAQIDAgABBAIDAQIBAQICAgUAAgMEAgECAwEBAAEIAAABAAIEBwQFCAMCBAEBAAIBAgADBgAAAAIEBwAEBQIDCAEABgkSBRYVFQMKBQEEAgUCAgUGAwQBAAACBQYAAAMBBAABBgEBBAMAAAMIBQQAAQQBAwAGAwIAAgEAAgADAAECAgACAAEBAAIBAgABAgABAQQAAAIBAAACAQECAgIDAgAAAgEAAAACAAIBAQEDAAICAAACAAIAAQICAQMAAgEAAQAAAAACAgECAQIAAQIBAAQAAQAAAgABAAABAAIAAAAAAAEABAEBAQECAAgDAQIDAAIDBAEBAgMCBQQEAQYFAAICAAIDAAQBAAICAwIDAgIAAQICAQEEAQACAwQDBAQFAA4LCAwXAgIFBAAECwgBAAACAwIBAAYFBgADAgUGAQIAAwEGAAEEAAUGBQYDAgMEAQEEAgEAAAIBAgADBAEBAgMEAgUCAAIEAQECAQECAQAEAAECAQAAAgACAwIBAAIBAAACAgMCAQABAAAAAgACAgIAAQEAAAAAAgABAAEAAgIBAQEAAAICAgADAQICAgEBAAICAAAAAQEAAAIAAgEBAgEAAAABAAIAAQQAAQIBAwAGAQEAAgEEAQEDBgEBAgQBAAECAwQAAAIFBAAAAgECAwIAAwQAAgAAAAIFBAEOCwYHCgMCAQIBAwQEBwgCBQYDCAUBAAIDBAMBAAQBAgIBAQMGAwQBAAACAgEFAggDAgEEBwQDBAICAwAAAQIBAwgCAwEAAAIAAAEAAAACAAAAAgAAAQECAgAAAAABAgIAAAAAAAABAAABBAIAAAABAAEBAgEAAAIAAgEAAAABAQACBAACAAABAQABBAAAAgADAgECAQEEAQEBAAICAQACAAEAAQEEAQAAAAABAgQAAQIAAAMCAAQHAgACAgEABAECBQACAAIDAAYFCAcABAABAAUGAQYBAQYEBQUEAhYZBAMEBwIBAgEAAQgBAAMAAgACAQADBgEBAAAAAAAAAAACAwQDAgECAAIAAgUCAgEEAQMABAABAgAAAAMAAgAEAwAEAQABAgAAAQACAQAAAAIAAgABAAAAAAACAAAAAAIBAAAAAAABAgIBAgABAQIBAAAAAgEAAAABAgAAAAIAAAAAAAABAgABAAIAAAAAAAABAgECAAEBAgAAAQAAAAECAAACAgAAAAEAAQECAgAAAQECAAEGAQMEAQEEAQACAAABAgMCAAAAAAIAAgEAAAIDAAIAAgMCAAgDAwAEBg0EAAQABAAAAQMCBgEDAgMAAgMEAgAAAAECAAAAAwQDBAADBAIDAQAEAgEBAAADCAECAwAAAgIDAAIBAgABAgEBAAQAAAEAAgIBAwICAQIAAAAAAAACAQIAAgEAAgEAAAIAAQABAAIAAAIBAQIAAQACAAAAAAABAAACAQIAAAAAAAEAAAIBAAIAAAECAAAAAAAAAAABAQIBAgEAAQIAAgEAAAICAQIAAQAAAAMCAAIBAAMGAQQBAgMAAAAAAAIAAAIBAQEAAgIAAgMEAAEBAAIBBAIHCAEFEAUFAAICBwYBAgAEAQEEAQMIBQACAQEAAAACAAAAAAIBAgUGAQAAAAQDBAUCAAIAAAEABgUIBwQBAAMGAQEAAgAAAQIBAAEAAAIAAAMEAAIAAQAEAQAAAAEAAgIAAQIAAAADAgAAAgAAAgEAAAECAAAAAQACAAECAQACAQAAAAACAQIAAAAAAAABAAAAAgIAAQAAAAAAAAABAAAAAgEDAgAAAAIBAAACAQIBAAICAwEEAAEBAgACAAEBAgQCBQIBAAQDAQIEAAMAAAEGAAMAAAACAQIBAAYDAgcIAwAIBQABBAEDBAICCwIBAQIEBwYDAAECAgABAQQAAgABAQICAwIAAAECAgADAgQDAgIAAwYBAQIBAAIBAQIBAgEABAABAAECAwAAAgAAAQACAQIAAAAAAAAAAAIAAAAAAAAAAAIBAAIBAgABAgABAAECAAIAAAEAAgECAQACAAAAAQACAAEAAAAAAgABAAIAAAECAQACAAAAAQABAgAAAQABAAQAAQABAgAAAQAAAgECAAABAgAAAAAAAAAAAgIFBAADBAEBAgIAAAAAAQIAAgEAAwIAAgIABAMBAQEEAAABAgEKCQICAAIPAgUEAAIDAgIDAAACAgECAwIBAgQDAgMCAQQCAwICAwEEAgECAwQABAEFAgAAAAEAAAQBAAECAQABBAAAAQAAAgAEAwMCAgEBAgIAAQAAAAIAAgEAAAAAAAACAQIBAAAAAAAAAgECAQAAAAIBAAAAAAACAQIAAAABAgAAAAABAAIAAQAAAgECAAEAAgAAAQAAAQEAAAAAAgABAgIBAQABAgIAAAACAAEAAQACAAIDBgEEAwABAAIDBgEBAAIAAAIBAQACAQIAAQIAAgABAAIABQACBAMEAQYJBAICAQQAAwgBAwABBgAAAQAEAwIBAAABBAAAAwQBAgEAAgMCAQIEAQABAgIAAwYABQAAAAACAAIBAQIBAAAEAQABAAAAAgIAAQAAAQEAAgAAAAAAAAIAAgEAAgAAAAAAAQAAAAACAAABAgEAAAIAAQIAAQIAAAECAQAAAAAAAAAAAAACAQACAAAAAAEAAAAAAAEAAgABAQIAAQEAAgACAQIBAAECAAAEAQAAAgEEAwAEAAUCAgAAAgMBAgAEAwAAAgAAAAEAAgIFAgICAQACAgMEAQMEAQACAwQBAAEABAMGCgACAgUABAECAAIDAAACAgUCBAUCAAQDAgEBAgQDAAEAAgACAwICAgEBBgQFAQECAQACAAMCAAAAAgEEAQEAAAIAAQACAAEBAAIAAAAAAgAAAQACAgABAgAAAAAAAAAAAAEAAgABAgAAAQACAQAAAAACAAEAAgABAgEAAgAAAAEAAgEAAAAAAAACAAEAAAAAAAAAAAECAQAAAAACAQIDBAEBAgACAwQAAgIDAgEEAAUBAgIBAgEBBgMEAAMCAgECAQAAAAECAAIAAQIAAAIDAQQCAQMCAAIHBgECAAYGAAACAQEGAgcAAgABAAQGBwAAAgMAAgIAAwMECAMAAwICAQQBAAAAAAEGAQADAQYBAQAAAQYFAgACAQICAAMCAAAAAQQBAAAAAwIAAAAAAgEAAAACAAIBAgABAAAAAgAAAAABAAAAAAAAAgEAAAIAAAEAAAIBAAIBAAIBAAAAAAIBAAAAAAACAAEBAgECAAABAAACAQIAAQIAAAABAAAEBQACAQACAAQBAAAAAAACAQABAAAAAAEEAwIBAgEEAQACAQIBAAACAwQAAAICAQADAAYDAAIDAgEAAAYBBgoBBAAAAAUKBwAGBQECAgIAAQEEAQAAAgEAAQACAgABBAEBAgIAAwABAAQBAgIDAAIFAgEEAgEAAgABAgECAgABAAAAAQACAAEAAgACAQABAAIAAAECAAIBAAAAAgABAAAAAAAAAgEAAAIBAAAAAAAAAAACAQAAAAACAQAAAAIAAQAAAAIAAAEAAQIBAAAAAAAAAgECAQIAAQAAAgAAAgEAAQIDAQQABAEDBAEAAAAGBQABBAIFBAAAAwIAAgIDAAIAAAECAQECAgEAAgIBAgMEAAEBAgEEAgUAAgIGAgIDAAQAAwAEAQAEAwEAAgAABAEBBAMEBwYAAQECAAACAAECAgADAAMEBAEAAAEAAgEBAQYAAgEAAAAFBAIAAwAAAQQAAAAAAAIAAAAAAQACAQAAAgAAAQIAAAAAAAAAAAAAAgABAAAAAAAAAAIBAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAECAQACAQIBAgABAQICAAABAQIBAgAAAAAAAgEBAgEAAAECAAIAAgQDAQACAQIBAAIBAAACAQQFBAABBAIDAQIBBAUCAAAAAQ4LAgECAgACBwICAgoFAAMEAQAEAwIEBQYFAAQFCAMCAAEAAAEABgEBAAAAAgABAQICAgABAQEBBAEEAQICAAUCAQAEAgAAAwACAAABAQAEAAEBAQYCAAMCAAEAAAACAAABAAACAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgECAAEAAAIAAgEAAQICAwECAgMAAgAAAgAAAAEAAAEAAAICAQIAAAQBBQICAQQFAgAAAAQFBAEEAQECBgEBBQQCAAEBAAEACgcCAAIBAAIDAAYBCgECAQEBAAAGAQIBAAAAAgEEAQMABAEDAgYDBAADBAUGAwAAAAAEBQICAQAEAwECBAAABQQAAwACAgMEAgECAQEAAAAAAAEAAgQAAwABAgIAAAAAAQIAAAABAgAAAQIAAAAAAAAAAAAAAQIAAAABAgAAAAABAgAAAAECAAAAAAECAAAAAAABAAIAAAECAAAAAQIAAAEEAAMAAwQAAgEAAgMCAAMEAAECAAQAAAEAAQIAAgEDAgIAAgMBBAECAQACAgMAAQQCAgEBBAMCAAMCAQEABAAAAgMCBAUCAgQABAACAQECAQIAAAIFBAYFAAAEAQAABAcCAgEEBQAEAwQBAAIAAQMAAgYBAAEAAQAEAAMEAQIDAgAAAAACAAAAAAECAQEBBAIBAgMCAQIAAgAAAAECAQIAAQIBAgAAAQACAAAAAQACAAAAAQIAAAABAAIAAAABAgAAAAEAAgAAAAECAAAAAQIAAAECAgEAAAEAAAAAAgAAAAEAAAECAAAAAgEAAQICAwIAAgQFAAQDAgEAAQQAAQQDAQIAAgIDAgEEAwICAQMABgEBAgIBAAECAAMEAgEBAgAAAgMEBAQDAQYBAAIABQIBAgEEBAECAQEBAgECAQIABAUBAAACAAIBAgMAAQEGAAQFAAQDBAEDAgQBAQIDBAIAAQAAAAIAAgIDAQEEAAEAAAICAQIBAAABAgAAAQACAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgABAgAAAAADAAQCAAMCAgEAAAABAgEABAMCAQIBAAECAgEBBgMBBgEBAgEAAgMAAgIBAgECAAABAgQDAAMCAgMABAEEAQAAAgEAAQAEAQAGBwQGAAIDCAUEAgEDAgABBgEDBgEEBQQBAQEIAwAAAwIAAQIAAAIBAAICAwACBAUFCAEEAwMEAQABBAABBgEAAAIBAgIBAAMBBAEBBAAAAgEAAAABAAIAAAAAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAIAAQIBAgAAAAACAAEAAAECAgABAAEAAgIBAAMAAAIAAAEBBAQBAAECAQAEAAEBAAABAgQFAgAEAQABAgABAAACAAAAAAABBAAFBAIBAgEBBAIDAAoDBAACAAMIAwMEAQMGAgUEAAEAAAACAwQBAAAAAAQDAAAAAAEGAAAAAAEBAAIDBAEBBAIDAQICAAABAAIBBAACAwIBAAAAAgECAAEBAAAAAQQAAQACAAABAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAAAAAAAAAABAgAAAAEAAgAEAQEBAgAAAgEAAAEABAMCAQAEAQECAQAAAQIAAQABAgQAAgMAAAAAAgEAAAAAAgACAAIAAwACBAEHAgIABAUABAEECgkEAgMBBAIBAAIDAgIBAQEGAQIDAgIBAgEAAgAAAAABAgABAQYBAAQDAAMCAgEAAgACAQECAAABAgEAAgIAAQAAAAACAAABBAIFAQAAAAACAQACAAEAAAIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAAAAQIAAAECAAACAQAAAAECAAECAgACAQEBAAIAAQICAwIBAgABAQYBBQQBAgACAAECAAIBAwQBAAIAAAMCAAYBAAEAAAIBAgEGAQcCAAQBAgEBAAQIBQQEAwEEBQYBAgACAwEGAwAAAgABAgABAgECAAIFAgICAwIAAAACAAMCAQACAQIAAAABAgECAQEAAgACAQECAAIBAAIEAwEEAgMBAQICAAACAQABAAIAAQACAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQAAAAACAAECAAAAAAEAAAIBAAAAAAACAgABAQMCAgACAAIBAAACAQADAAIDAAQCAwIEAAUCBAMCAAAAAAEAAgEEAAEBAAQDAgACAQYFAQQAAAICAwMCBAoJAgQBAAADAgEABAAFBgECAQIEAwAFBgAAAQIBAAADBAAAAgAAAAACAQADAgUEAAACAQICAQIDBAABAAICAwAAAgABAgACAQIDAgAAAAAAAAAAAAAAAQACAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAAAAAABAgAAAAEAAAAAAAACAAEEAQEBAgIAAQIBAQQAAQIBBAABAQEBBAMABgECAwQAAAEDAgIBBAABAgAAAAACAQIBAgEBBAEAAgACAwQAAgYFCwQMCAsCAQQBBAUCAQEGAwQAAQQDAAgHAgMEAQACAAABAAEEAwQAAAACAwQDAAADAQIBBAABBAIDAAIAAgEAAgAAAAECAQAAAAECAAEABAAAAgEAAQIAAAAAAAAAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAAAAAAACAAABAAAAAAECAgABAAIDBAAAAAIDAAECAAEEAQQDAQQCBQMEAAAEAQMEAAAAAgABAAIAAgUIAwACAQQDAgAGAgkHBA4EBwMBBAECAQIDAQICAgEABAEBAAABBAEABAMAAgEDBgABAgMEAgABAQACAAMCAwEEAAACAAABBAIBAAABAAIAAQAAAAAAAAIAAwICAgAAAAEAAQACAQAAAAACAQIAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAABAgAAAAAAAAEBAgACAQAAAgAAAAECAQIBAQICAgEBAAACAwICAAADAgIBAgADAQAAAQQAAgECAQACAgAAAAAAAAIBAQIAAAEEAQIBAgUEDAIJAAIDAgMIAQEBAAIAAAEAAgADBAIBAQIEAQABAgECAgMCAQQCAwABAgMCAAADAgAAAAIBAAICAAIBAAMAAgIAAQIAAAAAAgMBAAICAgMAAgECAQIAAAAAAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAABAAIBAgECAgABAAACAQIBAAACAQACAAABAAABAAICAwAAAgAAAQIAAAECAAAAAQEBAgACAwIAAAIAAgABBgEBAAEAAQYDAwYAAgECAAAABwwGAgcBBAEAAwQBAgABAQAEAQEAAgEEAAABAAACAQACAQIBAAEEAgEAAQIAAQACAQAAAQAAAAAEAgEAAAAEAQEBAAACAAABAAQBAwIAAAIDAAIAAgECAQIAAAABAgECAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAAIBAAIAAQIBAgAAAAAAAgIBAQIBAgECAQAEAwABAAACAQACAAMEAwIABAEBAgECAAMABAEBAgIBAQIAAAAABAAAAgEAAQAAAAAHCAEEAgECAgMFBgYEBQAAAgAAAAEEAAMAAAQBAAEBAAQBAgECAQECAAAEAQMAAAQBAQQDAgIAAAADAAIAAQAAAgACAwQBAgIAAwEAAgACAAAAAgEAAAABAAEAAgAAAAAAAgAAAQIAAAECAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAQIAAAECAQIAAAIBAAAAAAIBAAIBAQACAAADAgIBBAEAAwQBAAAAAQQCAQEEBQQAAQAAAgEABAUCAAIAAgEAAgMCAAACAgMCAwcMAwQAAgICBQMACgEAAQECBAADAQIAAQACAAICAQMCBAEAAgMBBAECAAABAQACAAABAgAABAECAwMCAAIDAAQBAgIAAAMCAAAAAAACAAAAAAECAAIAAQABAAACAAAAAAABAAACAAECAAECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAABAgECAAAAAQIAAQIAAAEAAgADAAQBAAEEAAABAQIBBAEAAgABAAACAAEAAAIBAAACAgECBQIAAAICAQEAAAIAAQICAQIACwoAAQICCAMBBQMOBAUBAQAEAgUCAQICAQAAAgIDAAAEAAECAQUIAQIBAQECAAACAAEAAAAAAgABBQQBBAABAQYABQgDAQAAAAIAAAAAAgAAAAEEAAEBAgECAgMAAgABAAACAAEAAgECAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAAAAAAIBAgAAAQAAAAACAQAAAAIAAQIAAAABAQAEAAABAQIAAgABAgABAAQBAAECAQIBAgACBQIAAQQDAgIBAAIAAAECAAIAAQIJCgEBAAQEAQAFAQwCAQMCAQMEAAABCAMBAgMCAQIAAAAEAwECAQAEAQIDBAECAQACAQECAQIEAQMCAAEABAEBAgIFBAECAwACAgAAAQIAAgEBAAIAAAICAQAAAAAAAAAAAAEAAgABAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAABAAACAAAAAAEAAQICAgEAAgEBBAEAAQQBAAABAgEAAgABAgABAgEAAAAAAAAAAAIBAgEBAgAAAAIDAgQBAgEAAgEBBAMEAQACAgADBAADCgEFBAMEAQEEAgEGBQACAwIDBAIAAQACAwIAAwYBAAAAAAICAQADAQQAAAACAAIBAAMCAgADBAAAAQIBAwIABAEAAAAAAAAAAAIBAgAAAAAAAAAAAAECAAAAAAAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAABAgAAAQIAAgEAAAABAAIAAQQCAwICAQEAAAAAAAAAAQIAAQICAwAAAgABAgMEAAACBQIAAAEABAMCAgAAAAECAgEEAQAABAUCAQQBAgEEBQIGAQUEAQAGAwIBAAIBBAMAAgEAAAAAAAIAAAABAAQDAgEAAAIBAQQBAgEEAwICAQIAAwACAQICAAEBAgABAAEAAgIBAAABAAAAAgIAAQICAQABAAIBAgEAAgABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAAAAAIBAAACAAAAAAACAQECAgMEAgEAAQAAAgADAgECAAIBAAIBAgEAAQMGAAEAAAAABAAFAgACAQEEAwICAgMCAAMGAAEEAwAEAwIBBgMGAwIHAAwHBAUAAQYBAQACBQQCAQIAAAMCAAIBAgIBAgAFBAMGAQIDAgEBAgABBAEDAgQCAAABAQICAQACAwAAAgIDAAECAAEAAAIAAgMBAgQAAAAAAQAAAAIAAAABAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAAAAAAAAAAAAAABAgECAAABAAIBAgEAAgECAQIAAAAAAAAAAAABAAACAQIAAQAAAgAABQYBAgIBAQACAQAEAQAAAAAAAQIAAgQAAQAAAQcGDAcEBQAAAgAAAwgJBAIBAgECAgMEAQECAAMGAAUCAgQBAQEAAAEAAgABAAIABAABAAAAAAECAQIDBAECAgMAAgEAAwIAAAIAAAECAAAAAAABAgAAAAIAAAAAAQIBAgEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAQAAAgAAAAECAQIAAQAAAgACAQEAAgABAgECAQIAAgEAAQAAAgAAAAIBAQEGAAEAAAABBAAFBAABBAABAQEAAAQAAAABAgAAAQAEBgECBQIFAwgEAwQBBAMDBgAAAQACAAEAAAAEAwIAAQIEBQQABQEIAgMCAAUEAAAAAQAAAAQABAUAAQABAAIAAgECAQIAAQIBAQACAAECAAAAAAAAAgEAAAIAAQIAAQACAAECAAAAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAACAAAAAAABAgAAAQAAAgAAAAABAgAAAgEAAgMCAAICAQMAAgEAAAACAAAAAQIAAAAAAAEEAgUCAQIAAgABAQAAAgABBAECAQEEAQIEAgEAAAUBAAEKAQICAAMCAAIBAAAAAgMGBQIEAQECAgIDAAEAAQYBAwQAAQQBAwQAAQIAAgIBAQECAAEAAgECAQIDAgACAAEAAQQBAAAAAAACAQACAAEAAgACAwIAAAEAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAAAAAQACAQIAAQIAAQAEAgEDAAAAAAQCBQICAQIBAAEGAwIDAgECAAABAgAAAAECAQQAAQAAAAECAAECAAEABAMBBAECAAAAAQQAAgQDAAQABQEBBQoAAAQBAAABAAEAAgECAgAFAgQAAwYBAQYDAwIABAMAAAAAAAIBAgABAgECBAMAAAABAgEAAgECAQIBAgIDAAIBAgABAAIDAgICAAMAAgAAAgEAAAAAAAAAAQIBAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAAAAAAECAAEAAgICAQEBAQIEAAADAgACAAADAAIAAQACAgEAAQIEAQABAwAEAAAAAAACAwIBAgEAAgACAwAEAQACAwQABwgBBAQDBAMBAAEBAgYDAAICAQEAAgEAAwYBAAEABAECAgEDBgEBAAACAwYDAgECAAEAAAIBAgIDAAACAQACAAEAAQYBAgAAAQMCBAAAAwICAQIDAgAAAQECAgABAAIBAAACAAECAAABAgAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAgABAAIAAAABAgACAQAAAAAAAgIBAQIABQIGAQADAgABAAIAAgEAAgABAAAAAgEAAQQBAgEAAgUCAgAAAAECAwYBAAQFBAAJCAQBAgMEAAcEAwIEBAUAAAIDAgAEAQAAAQIBAQQAAQIAAQABBAABBAEBAgEAAgEAAgUCAgEEAQABAgQBAQACAQECAgACAAABAgIDAgEBAgAAAAQDAAEAAgECAAAAAAAAAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAQIAAAECAQIAAgEAAwIAAgQBAAADCAMFAgICAQABAQIAAgACAAABAQAAAAACAgEDBAAABAAAAQMAAQQAAwQBAgACAQAAAAECAgIAAQABAQAFBQoIAAIAAQIBAAICAAADAAACAAECAQICAwECAgECAQABAgABAgAAAQAAAAQBAQACAAACAQIBAAIAAAAAAAICAQADAQQBAgECAAAAAAAAAAAAAQAAAgAAAAAAAQIBAgABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAACAAABAgAAAQQAAQECAAACAgEBAAICAAADAQQAAQAAAgADAgABAgABAAAABAAAAQAAAAACAAECAQMAAAQAAgECAQABAAICBAUEAgMCAgcCAgcTEgoGAAIAAQEEAQACBAEDAAQBAwACAAIBAAIDBAEBAgAAAAIDBAABAQIAAAEAAgAAAgAAAQIAAQIBAAEAAgICAQADAgIBAAIAAQAABAEAAQACAAABAgAAAAECAQIBAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAAIAAQICAAABAgAAAAAAAQACAAACAgEDAQIAAQQBBAMAAwIAAAQDAAICAQAAAAABAgIEAwIDAQAAAgAAAAECAAABAgIIBwACAAIDAQIECRcUCgQABAUABAAAAAEEAAMABAEFBAQBAQAEAwACAQEEAwIABAUEAQAAAAAAAgEAAgMEAgMCAQIBAgABAAAAAAACAQACAwACAQACAAIBAAAAAgABAAIBAAAAAgAAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAECAgABAAIAAAEAAgAAAAEAAAQEAAUBAAIBAgAAAQABAgACAQACAgMAAQICAQACAQYDAwACAAECAAACAwIBAgIBAAgDAQAAAgICBQoREQgSAAEAAAIEAQMEAwICAQAAAwYBAgMCAgABAgAAAQIAAQACAwIAAgMCBAEAAAEAAgECAgIABQAAAAIBAQIEAwAAAgAAAAEDAgICAQAAAAAAAAIBAAAAAgABAAIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAAIAAAABAgAAAQIAAgABAQIAAQACAAAAAAQBAAAAAAABAQIBAAQBAAAAAgAAAQEAAgYDAAACBQIEBQIAAAECAAIBAQIAAgAAAAACAAECAQYDDBUDAxACAAEEAQAAAQICBAUEAwEBBgEAAQAAAgEGAQAAAQACAQAAAAIAAAABAAQDAAAEAwAEBAMDAAMEAAIAAQIBAQQCAwICAwABBAABAQIAAgEAAAAAAAIBAAIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAAAAAAAAAAECAQAEAAEAAgAAAQABAAAAAAACAAIBAAEAAQQAAAAAAQICAAEBAAACAAEEAAEBBgEBAgEBAgEABAMAAgACAAABAAYAAQABAgQGExAJAAIAAAABBAECAQYDBwoFAgICAAMFAgYBAgECAQACAQICAwQBAQEGAAMAAQQAAQQAAQQDAQIDAAAEAQACAQAAAgABBAEAAAABAgEAAgAAAgEBAgAAAQIAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAAAAQAAAgABAgAAAAACAAABAQICAQAAAQEAAgIBAgAAAwQCAAABAAABAgABAgEBBAIAAAAAAQIAAQIBAQABAgAAAgAAAAAAAQQBBgEEBQAACgAPBgoJAQECBAMAAgAAAAEDBgIAAAEAAQMACAMCAwIAAAACAQAABAECBQIGAQMBBAIDBgEBAAMCAgEAAQACAAEAAgECBAABAQQAAAEBBAABAAABAgIBAAAAAQIBAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAAACAAABAAIBAAIAAAAAAAEAAgABAgEAAAQAAAEBAAICAAAAAQEAAQACBAADAgAAAAIEAQADBAADAAABAAAAAAIBAgIBAgMCAgACAAIEBQEKCQELEAEDAAABBAABAgECAwICBgcCAQICAQMEAQIAAQAAAAIBAQYDAQQCAwIBBAMCAQIBAgIFAQQCAAEAAgEAAAAEAwAAAgAAAQIAAQAEAAEAAAAAAAIBAAAAAQIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAAABAAIAAAABAAICAwACAAACAQABAAECAAIBAgABAAQAAwIAAAABAgEEAAMEAAABAAIEBQACAgEFBAAAAQACAgADAgAEAwIGAwAEAwQBBgQVChcOCAQEAwEGAwABAgIBBgUEAwIDBAECBgcAAgADBAECAQABBAMAAAICAwACAgMCBAECAQMCBAABAQAAAgEAAAACAAABAQICAQAAAQIAAAACAAAAAAAAAQIAAAECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQAAAgABAAIAAAABAAIAAQAAAgACAQAAAAIDAgIBAAAAAwQBBAEBAQICAAIAAAABAgABBAMBBgADAgMCAgEAAgADAAQBBAcEAgAAAgAAAAgFAAIAAREOFwEUDAACAQEAAAIAAQACAQAEAQIABQwBBwQBAAECAgMGAAMBAAIDBgAHBAAGAwAEBQQDAgYBAAMDBgEAAAAAAQQAAQAAAgAAAAAAAQIAAQACAAEAAAACAQAAAgECAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAABAAIAAAEAAAACAAAAAQIAAAEEAwACAAACBQACAAIBAAIAAAEAAQQABAEBAgMEAAIDAAAABAEAAQEEAAEAAgEBBAMEBQIEAgAAAAACAgADBgIVCgEXDR4MAAAEAAUEAQABAAACAwQAAgMACAMDBAMCAgABAQQAAAEEAwIBAgUEAgMCAQIBAgAGBQAAAAECAQICAgMAAgABAgIBAgECAAABAQQAAQECAAAAAAAAAAAAAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAAAAAAAAAAAAAECAAABAgAAAAECAAABAgAAAQABAgICAAEAAAECAgACAAEDAgAABAMCAAMBBAAAAAIEAQMAAQIAAQAEAQECAAAMCQgDBgUGAiEgCREREhAAAwQICQQDBAMCAgEAAQIGBwICAQMEAAQCBQMCBgEAAgEEAQEBAAAEBQICAAEBAAQFAAAGAQABAAQAAQACAAACAAMEAAEBAAACAgIBAAMAAAIAAAAAAQACAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAECAAAAAAECAAABAgACAwECAAAABAIGAgUHAgACBQICAgABAgECAQMIBQIEAAABAQUGAgIDAAYDAAEAAAAAAAIFBAMEAAYDBAQGCQgPERoACxMCGgACAAIBAAMABAEEAQMCAAABAgIBAgIBBAEFAAQABQgDAgIAAAEEAQECAQIDAAIAAQEAAgIEBQACAQAAAgACAAADAQAEAQIAAAABAgABAgAAAQIAAAECAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAAAAQAAAgAAAAABAAACAQAAAgEAAQICAAABBgQDAgUBAAACAQICAAMCAgEBAAQAAgIDAgECBQIBCAUEAwIAAAEAAwICAAMCBAAABwwDDAQFAx0GEgAHFwAeAAQBAwYJCAEAAQIAAgIBAwQGBwQBAgADAgACAAEBBAEBBAIHAgICAwACAQIBAAQFBAEBAgQBAAEBAgYDAAECAAACAQABAgAAAQAAAAAAAgECAQAAAgAAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAAAAAABAgAAAQIAAgEBAgAEBQIBAAACAAECAAECAAIAAAIDAAEEAAMEAAIBAAAAAAAEBQAAAAYAAwEAAgMBBAAAAwIEAwQHDgAEAgAFIRIIAg0HAhACAQECAgAAAAEAAgUEAAABBgEDBAIDBAMCAAABAQAEAgEAAAEAAgECAAECAgMDCAEBAAACAAAAAQICAQAAAQECBAABAAQBAQAAAQABAgAAAgAAAAAAAQACAQIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAABAAIAAAECAAIBAAIBAgABAQQAAQMBAAIEAAACAAQFAAICAAMAAAIBBAcBCAIDAQIAAgUGAAIDAQIBBAAAAwQBAQICAAUKAgYBAAUZEgMEBwEFCgIBAQIBBgADAwYDAgICAwIEBwAEAgEAAQICAwECAAICAAADAgEEAQAAAQICAQADBAECAAECAgIFAAAAAAABAgACAgEAAgEAAAAAAQACAAAAAAAAAQACAAECAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQAAAAIAAAECAAAAAAEDBgICAQABAgIBAwMCAQQEAQIAAQACAQQBAwMIAAEBAAAEAAABAAACAQQDAgABAQICAQACAgEDAAgBBwgACgMECwsMBQIHAgMEAAABBAEABAEBAgMEAAECAAIDAgEEAwIBAAIBAAACAAQDAAEAAgAABAMAAQAGAAMCAAECAQEAAAAAAAICAQACAQMCAgEAAAQDAAIBAgABAAAAAAACAAABAgECAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAgECAQACAAAAAgABAAAAAAEAAAEAAgQBAQQDBAEAAAEAAQQAAQQCAQIDBAMCAAADBAIBAgEAAgEDAgICAwAFCAIAAwQIAAQPAQABBgkAAQIAAQACBAUEAQECAAACAwICBQgABQQAAAUEAgECAAABAgABAQIAAAYFAQgDAAEIAwAAAQIBAAEBBAAAAgEABAEDAgEBAgAAAAQBAAAAAAAAAAAAAQAAAAIAAAECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAACAAAAAQIAAAEAAAACBAUCAQAEAQEAAgMCBAECAgMAAAACAAADAgMCBgUCAgQDAgIAAwABAAEGAQAAAQQAAQMCAgMEAwMGAgQDAQwBBA0BAwMKAwYLAwAEAAUEAAABAgMIAwMCAQQFCgMAAQQFAAECBAABBAEDAgEAAgEEAgUEAAABAQQAAwQAAQIAAQAEAwQBAAAAAwQAAQAAAgIBAAIBBAEDAgAAAQACAAAAAAECAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAEAAgACAQAAAgEBAAQAAQECAAIAAQICAQECAAAAAgMCAAABAgEAAAAEAQEABAADBgEBAAEBBgECAwAGAwIFAgAAAAIAAAMECA8GCgAEEQYJAQgBCAsFAgACBwAEAgMEAQICBQQCAQMGAAEBAQMIAAECAgUCAQIBAAQAAAIBAAABBAMCAwICAQIDBAAAAAECAwICAAEAAQIAAgACAAAAAAIBAAEAAQIAAAAAAAABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgACAQAAAAAAAAAAAAIAAAABAgMEAgABAgMEBQAEAgEAAAAEAgMBAQIBBAEBAAoJAgECBAMCAQgFAQEAAAIAAAAAAwQGCwoCAgENBgkCAgIIAwcEBwYBAAADBAICAwIDBgMAAAQBAAIFAAgBAwIDAgAAAAIDBgEAAAIBAAEAAQQHCAECAwACAgABAAEAAAQAAAABAAIAAAECAgAAAQAAAAECAQIAAQAAAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAECAAABAgACAwICAQAAAAIAAAECAQACAQAEAAABAgQBAQABAwQCAQEAAgAEAQAEBwoHAQICAwIBAAIEAwADBgIHDAEDAgkCBQAABAEMDQYHBgEAAQMGAAACAwQFAgAEAwICAQEEAgEDAgMCBAMAAgMCBAAFAgIBAAIBAgMCAgABAgECAgEBAgAAAgMCAgEAAgEAAAAAAAACAwAAAgECAQACAAAAAAAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAAEAAAAAAgEAAAACAgEAAAECAgMCBAADCAMBAQICAwIAAAIAAAADBAEBBAIDAAIDBAACAAMEAQADAAYFAgECAAABAgEIAQcIAwICDwYDBgUGDQgCAgABAQAEAgAAAwQFAgQBAAIDAgIAAQACAwEGAQICAwECAQAAAgEAAAABBAAAAAACAQIAAQEAAgAAAAABAQIAAAACAQQAAQEAAgAAAQAAAgECAAAAAAEAAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAQACAAABAgAAAAABAAAAAAICAwAAAAQAAAEEAQIAAQAAAQIAAAABAgMEBgUCAQEEAgcEAgACBQIEAAMEAAEDAQIEAwQBAQwDBwIDCAYVCAAAAQYRAA4DDgsEAQAEAQABAgAAAgABAgMCAQQAAwAAAAICAAMCAwIAAQIAAAEEAwYBAQAGAQABAgIBAQEAAgAAAQMCAAACAgECAAECAAECAQAAAgAAAAEAAAAAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQIAAAEAAAIBAAICAAEAAQAAAgECAAECAAQBAAABAAIAAQAAAQYBAQAGBQEKAwEFBgAAAwQCAAAAAQQAAwIAAgEFAAgFBgMCCgMDAQUIBA0AAgYBBA0ABAEIBwICAAMABAABAgADAgEEAwQBAAQDAgIFAAYBAQIBAAABAgAAAQIABgcEAQQBAAIBAAIBAQIAAAADAAAABAEBAgABAAAAAgAAAAIAAQAAAgAAAAAAAAABAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAgAAAQIAAAAAAAIAAAABAgECAAEBAAIBAQQCAQIAAwEEAAAAAgACAQABAAIBAAIEAQMCAAACAQQBAwIAAgIBAAACBAkABAIEBQYABAkBAQgBBQEACAUGBQkGAAEAAgIAAwAEAAMCBAEAAQQDBAMBAgIDAgABBAEAAAEABAECAQACAQIBAAIAAAEAAAIAAAAAAAICAwEBAgEEAAABAAEBAgAABAEBAgIAAAABAgAAAAEAAgABAgAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAABAAIAAQIAAAAAAAIAAQIBAgABAgEAAgECAQIBAQQAAgMAAgECAgABAQICAwICAwQDBgECAwgFAQAFBgIBBAIDBgEBAgMCDAIHAwECAAkACgMBAwAKCQQIGQ4AAQYBAQEAAgACAQACAgMEBQQBAAABBgMDCgcCAAACAAAAAAACAwQDBAcEAAQDAAIBAAAAAgIBAgAAAwIAAQAEAQAAAAABAQIBAAIAAgAAAAIBAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIAAAAAAAIAAAAAAQIAAQAAAgACAQMCAgAEAAEBAQQAAAEBBgABAAIFAAEGAgECAgEBAwECBAEABgEDBgEIAwEIAgcDAAACCwIIAAcAAgYDARAdDAACBgUAAwQBBQYAAAACAQIDBAAAAQIAAwEIAAEAAAEEAQABAgIBAAAAAQIAAQACAAAAAAABAgECAgAAAwIAAQAAAgIAAQAAAQECAgIBAgEAAQIBAgAAAQIBAgABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAQIAAAACAQAAAgABAAAAAgABBAEDAAACAgAEAwIAAwIAAAEEAAACAQMBAgYABQYDBAMAAQYAAwYEAwcIAgYABwQEAwcCAgEFAAQBAQAABgAHDhEIAAIBBAABAAEDBAMGAwQAAQACAAABBAEBAAACAAEAAAACAQQBAQQDAAQBAAAAAAABAAAAAgABAAIAAAIBAgABAQEEAgEAAAIBAwIEAQAAAQACAQIAAAECAAABAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIAAAAAAgEAAgACAQEAAAIBAAIBAAMGAAEAAAIAAgABAQACAQICAQIAAAUEAAACAgMEAQAAAgAACAcEAwIEBAQNCgcEBQQDAAMBBAMEAwAGAQUOBQABAAICAgEAAgEBAQQBAQQAAAABAgECAAEEAwIDBAEAAQICAAACAAMABAAAAQECAAECAAIDAAACAQIAAAIBAgEBAgEEAQAAAQAAAgAAAAECAAAAAAEAAgABAgABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIBAAAAAgAABAEBAAEABAIDAAEABgABAAMAAgQBAAIBAAAAAwQCAgABAwIBAgQBAAIBAQQDCAQBCQYABAQAChUIAQIAAAUEAQ0MAwMCCgMHAggEBQAAAAIAAAACAQEAAgIFBAACAwADBAEAAAYBAQACAAMEAwYAAQACAQEBBAECAAAAAAAAAAEBAgIBAAIAAAAAAAAAAQABAAIAAAIAAAEAAAICAQABAgAAAQIBAgAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQIAAQIAAAAAAAAAAAIBAAAAAgEBAgAAAAICAwIAAAIBAAQBAgMABAEDAgAEAQIBAwEEAgACAwIBAAIGAAMEAAAEBgEMFwQIAA0GAAMGDwYECQYSAxcQAwoRBAMAAgECAQIAAAAAAgMCAAADAAECBQgCAAIDBAEAAAEEAQACBQQBAgMCAAICAAECAQAAAQEEAgEDAAYBAQIAAgMAAAACAwQAAAABAgECAAAAAAAAAAECAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIBAgAAAAIBAQIBAAQAAQEAAAICAAEAAgACAAECAgAAAQAABAUBAAQAAAIDBQYCAAIAAAEEAwAAAA4DAwgCAgYRAAgFDwYMDw4JAgAHDgoFDxQLChMEAQAAAAEAAAIDBAEBAgACAwIBAAECCAIJAgACAQEGAQQBAQABAAAEAwQDBAQFAQIBAAACAgABAQECAgEAAAIAAgABAgABAQIBAAIAAAACAQIBAgEAAAAAAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAAABAgACAQAAAQIAAAACAQECAgABAAAABgMEAwIAAQIDBgEAAAMCAQIAAgADAgIAAgQBAAADBQQCFgEJBgMOBQsEAgsJBgwPDAUEBQAMAQsGAQoBDwIDAgECAgECAQECAAACAwAABgMDBgYBAgUDAgECAAIAAAAAAQIAAwQAAAIBAAEAAQIBAgICAQABAQIAAgIBAQAEBAMCAwAAAAAAAAAAAAAAAQIAAAECAQIBAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIBAgABAgABAAIAAAAAAAAAAAACAAEAAgIAAgMAAQACAAECAwQAAAgHAAIAAAMCAAIABgcGAAMBAggOBQAFAAwDCw4DCQ0ADAEABQQDBggAFxYZIgkLAgMAAAACAAIAAwYBBgEFAAAAAQIKAAkEAAMEAwIAAAABAQQDAgABAgQBAgADAQIBBAAAAgADAAECAAACAAABAgQBAAABAAIAAAAAAQIBAAAAAAECAAAAAQIBAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIAAAAAAQIAAQAAAgABAAICAQACAAAAAgECAwIBAAQBAAMAAgACBAEAAAABAQQAAAQBAwYCAgEDDAYFCAsCAgAHDAAFEREYDA0BAwoEAwYPHicgBQ0AAAABAgECAAAEAQEIBQECAgUBDAIFAwAGBQQDAAAAAgEDBgABAQIBBAIAAwEEAgMEAAABAAABAgEBAgIAAgEAAQAAAgIAAQAEAQECAQIBAAAAAAAAAQIAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAQIAAAECAAAAAAIAAQIBAAEGAgMAAAAAAAACAwIAAgECAgMAAQEEAAEEAAAAAQIBAgABCAMBBgQKAAsMAwYBAwQFAAkBDAsLDSACDwYJDAwREAEIGQ4ECwAAAAECAAIBAgQFAQIABAEECQYGBwAAAQYAAAEBAgACAQEABAEBAgUGAgEBAAIAAAMEAAEBAgIAAAAAAAACAQEAAwACBAAAAAAAAAAAAAABAgECAQIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAECAQIBAgAAAAECAAAAAAIBBAAAAwIAAAEAAgADAgIABAEAAwYFBAABAgMGAQECBAALBgQCAQIEAAoIEwgCCAcAAAIACQkMDQILHgMTCgsKCgMKDBkAAQgJAgABAQQBAQIAAgADAwQGAQEBCAEHAgQDAAgHBgEAAQEGAAMCAgMCAAIDAgAAAAACAwIAAAIBAAIBAAECAgEAAQAAAQACAgIAAQECAAEAAAIBAgECAQIAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAAAAAAAAQIAAAECAQIBAgICAQMCBAEBAAACAQIAAAIBAAEABgMEAQIBAwYAAwEEAgsECAABAggHDg4PCRIFAgMDCAcABwAJDhMiDQ0KBwgAEAIQKQ4DAAMAAgAABwQBBAAAAAAFBgIAAwYAAAMEAwABCgUAAgEAAQAEAQAAAQQAAQEBBgMAAAQBAQACAgABAAAAAAEGAQEAAAACAwACAAAAAAEBBAAAAAABAgECAQIAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAECAQIBAgAAAAACAAEAAAIAAgEDAgQBAQABBAIDAgIAAQIDAAQBAgACAAEDBAIBBQIGAwcGBgABBgIKAAAHBAIDBgsKBQADCQIIExoNBAAHAAEaAAYlCA4FAAIBAgAHBgIBAAIAAQMGAAMCBgEBAQICAgcGAQACAAEBAAIAAAIDAgIBAQACAQQBAAACAwQBAAAAAAAABAMBBAAAAQIBAwQBAAIAAQAAAAAAAAIBAgECAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAECAQIAAQIAAAAAAAQAAQAAAQACAgEDBAEEAwACAAACBAUCAgMEAQACAQMCBAAFAQgABQAABgIBDAYJCgcBDg8OCQQBBQMDBgkJGAUICQcFChQEDx8GEggAAQIAAAEGAAUAAgIAAQAAAQgBAQECAgICAwMEAQACAAEAAQIAAAAABAUCAgEAAAABBAEBCAcAAgIBAAIAAwACAQECAgIDAAIAAQIAAAAAAAAAAQIBAgECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAAECAAAAAAACAAACAAMEAAABAQQBAAEBAgIBBAABAAIAAQACAAECAwACAgIDBAABAQICAQQUABMKBw4FAwwBAwEDAQACDQEIDAQPAgsUBgIRHxYJGgIDAgICAAIAAwYFAQQBAQQABgMFBgECAQIABQIEAwIAAgMAAAIBBAECAQACAwIDAgAEAwIAAAAAAAIBAQQAAQAAAQIAAAQBAQECAAIBAAAAAQACAAAAAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAQIBAgAAAAABAgAAAAQAAgABAQIAAgABAQECAAEGAQEAAwICAAQDAAMKCwQKAQIAAQAFAgQHChQBDwUKDAsCCAAAFxAGAhMBAwYGBA0ODRQCABMNDBskBAMCBAACAwIAAAECAQQFAgICAAMABAEDAQYBAQoHAQIEAwAEAwACAgEBAgEAAgECAAACAAMEAQACAAEBAgIBAAAAAQIEAQEAAAAAAgQDAQECAAABAgAAAQIAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAECAQIAAAAAAAIAAQAAAQYAAQIAAAQDAQIFBgABAQICAQIFBgAAAQECAQYFAgQEAQMEAQEAAgcGFgQVCAEBFAcIAwElHA4EGQILCgEMDxgTDAIBEQAEFSAEAgADAgYDBwgDBAQDBAUBBgEBBAMCAwABCAMGBAkAAQQBAAIAAQICAQAAAQAEAAECAQACAwAEAAMEAgEFAAQAAgEAAQACAQAEAgABAAABAAECAQIAAAAAAQIAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAECAAAAAAABAgAAAgECAAECAAQFBAIAAgMDAgEAAgIBAQICAAECAAABAAADAAoDAAYJBAIDBgABAgUiBxcKBAcaBwgACSEUDAYRAwUDCgwJGhcKAwkPCAIFDgwEAAcCBgAHBgAAAgEBAQICAAECAwQCAQAAAQYFAAQFAAICBQQEAQIBBAUCBAMCAQAAAAECAAIBAgABBAUAAAICAQAAAQQAAgABAAEAAAAAAAECAAABAgAAAQIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAECAQIBAAIBAAIAAgEAAgABAgICBAMBAwEEAAQBAwIBAgIAAgEAAAECAwAEBgkGBg0GAgMBBAAWEQoOFwoKFxIMBAcBExAFAwQNCBUKFA0eCQkFBw8WERwNDAgFAwAGAQECAAEAAAAAAgIAAQEBBAQBAgUBBgUIAwAFBAIDAgQAAQACAQEEAQIBAQAAAgIBAAAAAQACAAACAAEAAAECBAAAAwABAAACAAEAAgAAAAABAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAECAQIAAAAAAQIAAAICAAEBBgABAQMCCAABAwEAAgAABAECBQAABAAAAAQBAAMIDQIGAgUCBCAZABITChIjJAkBBgQLAwMLDBUOHRgOBwYYEQ0PCSwfJA0CAAEIBQIBAAACAQAAAQICBAMAAAACAAECAwACAwQBBAMCAQACAwQBAgECAQIBAgIBAgAABQIEAQAAAAEEAwICAQAAAAIBAAAAAgABAQACAAAAAQIBAgABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgECAAAAAAAAAAACAgAAAgMEAQUAAAYGAwEDAAIBAAIGAQADBAECAAMBAgQCBQYBDQwCAAUODgkJCgAHFCk0BwkQAyccCRESEQMRKAQDDSYdCQkDGAcUAQEBAAACAQAGBwQCAAABBAMCAwQEAQECAQECAgABAAEIBQQFAAAAAQQBAQIEAQIDAQICBAADAAECAAAAAAAAAQACAAACAQMCAQIEAQAAAAACAQAAAQIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAEAAgIBAAIBAgIDAgEBAgAAAgAAAQACAQIBBAEEAwQGBQMEAgcCAAYHCBAXAgQAAgIECBMMAg8eGwYgERwTJzQhFQAEAQIUCAARDhcBBwYSAgYAAAMCAQICAAIDBAIBAAEGAwAAAAEABAMEAQQBAAEBAgEGAwQDAQAEAwABAAYDAgMCBAAAAAAAAwAAAAAAAAQDAAAEAQABAAMACAEBAgIBAAAAAAAAAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgECAAEAAgIBAAAAAAIBAQQAAAADAAIGAwABBAIAAQMAAAQEAAEAAwIEBwQDBgMCCgcAAQIUDwoJEQoKCxoLDxoCEhkHHh0hBAwBAhgAEh8EEQEEEAILCgUEAAACAwYDAgQFAgMCBAIDAQIEAwMEAwICAgIFAgEEBQQAAAEBBgEAAgAFBAAAAAAAAgEABAIFAAMCAgAAAAADCAAAAQEAAQAEAwQAAQAAAAIDAgECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAgAAAAAAAQIAAAIBAgQCAQMHCgYFAgQFAAIAAAUBBAIAAQQABQAIBwQCAQQABAEDAhgTCwgNDA4bGggpMA0YHQQGER0GGAEFCAwQHwAJAQAqFQ8BAAIAAgABAAAEAQEABQgAAQIBAAQCAwADAgIAAgMCAgEBAgEAAAACAAECAgEAAgEEAQEAAAMCAgACAgACAQEDAgIAAAABAgABBgUBAgAAAAAAAAABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQIAAAAAAAAAAAAAAAICAAABAQQAAQQCAAMBAAICAQMAAAQCAAMDBgoPBAEEAQgAAwQBBg4dCAcUBB0QFiEuBwAnGAETAQsqEwsIBBgdAgUHBywPBBsMCQIBAAIBAgABAAEAAgQDAgABAgIGCQICAQIBAQACAAEEAwEEAQECAAEEAAEEAQACAQECAAECBAIBAwIAAAEEAwAAAAIAAAIAAwECAQAAAgAAAAABAAIBAAACAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAgECAAAAAAAAAQQAAAAAAAAAAwECBAAAAgIBAQABCAUCAwAGAAAAAAAAAwMEAQgBAQAHDgIMBh0KAw4IFRU2JRgIDSEmCwcAAzArAw4HEh0GAwELDgIEJxAKAQQBBAMCAAIAAQEAAgACAwIAAAABCgcAAQQBAAECAgcCBgADAQQBAAEEAAEAAAIAAQIAAAACAAECAQECAgEAAAQAAQEABAMBAgECAQIBAgAAAAAAAQACAAECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAABAgABAAIAAAAAAAABAgICAQADAQIGAgEBAgAAAQACAAEAAgIAAwIAAAUDCgIABgcBCAsMBAEIDw4PCAQCDxwRBhofFzIbCQQIAAUSCQ8OEQQCAwsACgILBwwBBgEAAAMGAAEAAAAAAgABAQQFAAYAAwIBAQYBAQAIDQQEAAEAAAAAAQQAAQAEAQIAAAABAQACAgABAAACAwACAAAAAQICAAAAAQECAgABAQIAAAECAAECAAEAAgAAAAEAAgAAAQACAAAAAQIAAAABAAIAAAABAgAAAAABAgAAAAECAAABAAIAAQIAAAAAAQQBAAIAAwEAAgoAAQEBAgAAAgUGAAAAAQADBgMAAAUKAQEIBwYIBwIGBQgPHBsNHAAEDBUMGi0TOCMDAhQdDgwDFRAFAQUACwMMBAENBgQBAAADAAQCAQIDBgUEAQEEBQEKAQMAAgIDAgACAAIFAAICAgMAAgEBBAADBgADAAAAAAACAAEAAQACAAAAAgAAAAECAAEAAgADAgIBAQACAAEAAgECAAECAAABAAIAAAABAgAAAAECAAAAAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAACAAIBAAEBAwYKAgEDAwEEAAQEBQEDAAIAAgAEAwECBgALBAgDAAwDDgYPAQUKDQcMAAoMAQ0cLQAgGQMCDB0MChYlDggRAwMJCRgECBEFAgMEAQACAQIABAUIBQYHAgIDAgIBAwQCAQABAAIAAAECAgMCAAAAAQAAAAIEAQECAQAAAQQBAAAAAAIAAAIAAQEAAAACAAEAAAAAAAABAgABAgAAAAECAAEAAgAAAQIAAAAAAAAAAAAAAAAAAAAAAAIBAAACAAEAAAIAAQAAAgAAAQAAAgEAAAAAAQICAQICAQADAgUACggDAwACBQQEAwIABQACAwQBAgIAAwQEAQMCAwgDBAwUAh0EAxQlChALDBAEGwwlHAgXBQQKGRYBDhEGCg8AAwMPIAMBBwkCAwACAQQDAgIBBgUCBAUCAQICAQEAAgACAQMEAwABCAAHBAIAAQACAAAAAgEAAgAAAAECAwICAAAAAAEAAgADAAIABAMAAAABAgAAAAIBAAAAAAEAAgEAAgABAgAAAQIAAAAAAAACAQAAAgEAAgAAAQACAAEAAgAAAQIAAAABAAIAAAABAgEAAAAAAAAAAAAAAAADAgIGAAEAAAEAAgIBAQAAAgEBAAACAQICAQgDCgsBAAQCFgIFDQYJBBMAEgUEFAQDGw8sEw8FCAMHEgMCAgIGDwgBBBEcFwUECQAABAEHCAEABAEBAQQAAwQAAQAAAgMGBQIAAQIAAAMIAQMEAQIBAgECAAEAAAICAQABAgIAAQACAAABAAABAgEAAgACAgEBAAAAAAAAAgEBAgAAAAABAgABAgABAgAAAAACAQACAAEAAgABAAIBAgAAAAECAAAAAAAAAQIAAAAAAAAAAAAAAAEAAQIAAAIBAQICAQMCBgMCAAIBAgIAAQMCAQAEAAADBAIDAgQFCAMKAQUFDggCBxANCA8HCA8MCA8aDgUjAh4dBwUADwoMCgMABAQNBAgIBwEPCwQBAAIFBAECBAMEAwICAgcGAAEBAgAAAQIFBAIAAQIBAQYDAAIAAAECAAQBAQMCAgQFAgEABAEAAAAAAQIAAgABAQAABAAAAQICAAEAAQAAAAAAAAAAAAABAAIAAAAAAAAAAAAAAgEAAAIBAgAAAAABAgAAAgEAAgEAAgAAAQAAAAIBAAACAAEAAgEBAAAAAQIAAAADAgYCAQMCAAIAAAQBAQEAAgACAgADAgAEAQECDAUBAQAQDhEPFgcBBQIMIRgDCRgKBxEIBBsCCQENCg4BBgQBBgcACAoKGQMdCgIABAABAgMEAAMCBAAABwYCAwECAAEAAAECBAEDAgIAAgECAQECAwIEAAIBBQYBAAIBBAMABAEBAAACAQABAgAAAAICAwAAAAAAAgEAAAAAAAECAAAAAAAAAAECAAECAAACAQIBAgAAAAAAAAAAAAAAAgABAAIBAAIBAgAAAAAAAAAAAAAAAAABAAIDAQACAQIAAwAEBgQFAwECBAIBAQYBAwAEAwIGAAEFAgIIBQIWDQEDCBYBGQMSCQcCBAAXFgAPEBIDFRIJGwoLBQEQBhEIDgAEAgICDAQXAxcBAAACBAMAAQIAAwQGBQAAAgEAAAIBAAABAgECAgUCAgEBBAIBAAABAQIABAIBAQABCAMAAgEAAQECAAIBAgEBBAIDAAIAAQAAAQACAgAAAQIBAAECAAAAAAIBAAAAAgECAQACAQIAAAAAAAAAAAAAAgABAgAAAAAAAQIAAAAAAAABAgACAQAAAAACAQABAQACAQEBAgQCAgEHAgYAAgEABAQJAgAAAgMIAwUEBAoHBhADBwEECAETAxQEDwEGDB8OAgMCGAURDBkRBAwTBCAFGQgSBQgEDgcEAxEOEREFAAIAAAACAwIBBAIDAQQAAwYHBAAAAgEGBwIBAAAAAAEEAAECAQIDAgQDAgIBAAIBAgAAAAABAQACAgABAgECAgMBAgIBAgABAAIAAAECAQIAAQAAAAAAAAACAQIBAgEAAAACAAAAAAECAQIAAAIBAgAAAAAAAgAAAQAAAgABAgABAgEAAAAAAAAAAAAAAwIAAwEGBAECAQMABAABAgACAgACBQAAAQAEAAMKDgEBAAICChUKBhEHChQHCw8cCwQDAwIWCQ8IGwELGhcGJAElBhgHBgESBQERABQOIQEAAAECBAEBAAICAAIFBAAAAAMCAAIBAgEDBAEAAgECAAEEAwIAAAAAAAMCAAACAgECAAEBAgIBAQACAgAAAAEAAAECAQAEAAAAAAABAgEAAAACAQAAAAAAAgEAAAIBAgABAAACAQAAAgACAQIBAAIBAgECAgECAAAAAQIBAAIBAAIBAAIAAAECAQIBAAAABQAABAQAAAEAAQADAgICAQYBAgIBBQIBAgYAAw4ABgsGBgwCHQoAAQUHIhEHDxQBDAgZCAwDFwUFAw0aCQgaAiMFHgcACRADBBMFIBIFBwACBQIGBQIABAECAwACAgEAAAIBAQAEAQEAAgIBAQICAwIAAQEEAAAAAQEEAAAAAQQBAAAAAgECAQEEAgMCAQACAAEAAAICAQIDAAIAAAEAAgABAAAAAgABAgAAAAAAAAABAAACAAAAAgEAAAIAAAAAAgAAAgEAAAECAQIAAAACAQAAAQIBAgECAQIBAAABAwICAgIBAQEBBAMCBAIDBAIBAQIBAgYCBAAFBAAEAQIOCg8JCQIABAsWAwUNIhkKCgcCBAsREwgPAg4EHAADDRUgBQANCgcGCQMkDAIAAQQABQYBAAIBAAEBDAcCAQEIAQEAAAIBAgMCAAIBAQIBAgIBAwQAAwIAAAQBAAAAAAAEAwEEAgAAAQACAAEAAgIABQICAAEAAQIAAAABAgABAAIAAQAAAAIBAgEAAgAAAAAAAAECAAIDAgAAAgAAAAAAAgAAAAAAAgEAAAAAAAACAQECAQIAAAAAAQIAAAMBAgQBAQAAAQQBAAIAAQAABAIDAgIIAgIIBgsJBAQHAxoDCQEPEA8SExwDBwUWHwYQAgABDwMRBQEBAw4oDQsAFxgGAxEMBQAEBSQEAQoAAgABAAIBAAAAAAEKBQAAAQQBAgECAgEAAwIAAgIFAgAABAEBAQQFAgIBBAEBAgACAQICAwICAAIFAAACAQACAgIAAAEBAAAAAQACAAIBAQIBAgAAAAABAQIBAgIAAAACAgEBAgEAAQAAAgAAAgACAAAAAAAAAAAAAgEAAgEAAAACAAECAAEAAAECAAABAAAAAAEBAgAEAAMAAgECAAEEBAECDAEACgwFDw0OBhMBDg4HEQUYAQMHDAADAQ4dChYJAwkRDAMLEhELDCALDQIJDAIAEQYBAggFJAQJCgABAgQHCAEBAgAAAgADAgAEAQMCBAMAAQQAAQAEBQAGAQMCAAAAAAECAAAEAQEAAAIBAgMCBAABBAMBAAIAAQAEAAEAAgMAAAACAgAAAwIAAAABAgAAAQAAAQIAAgABAgIAAgEBAAABAAIAAgEAAAACAAAAAAAAAgQBAAAAAAABAAIEAQEAAAABAAEAAAIAAAIDAwIAAAICAQADAAYABwQCBgwGCwgMBAsJBRIBDwMAIBUJCQwSFRAFAgkKCg8DEAcIHwUOBgQOGw0MFAMJBwAEBAIPBQQBCAQaBAsEBAMAAgMGAwAEBQQAAQICAQIBAQIAAAMCAgICAwEBAgICAQAAAAABAgUEAgIAAAMEAQIBAQQCAAEDBAMAAgIDAgAAAQICAAECAAAAAgEAAAIBAAAAAgABAAEAAAIBAgIAAgABAAIAAQAAAAABAAEEAQACAQIAAAIAAgACAQEAAAIAAQACAQIAAAEAAAAAAQIAAAABAwACAgMEAQMCBAQFBQQMEAEBBgwLDQAFCgQHBwISDwUBAgoPEAsIAQQGAwUICQYfBAgUBAAPDRIIAAEVBgICAQkJAAAGChgJBAQGAwECAQQDBAADBAADAAIAAAQDAQAEBQQBAgQDAQEEAwQAAgIABQACAwQAAgACAwIDAgABCAUCAQEEAAECAAABAAECAgIAAQAAAAIBAAIAAQAAAAECAAIAAAICAQEAAAIAAQAAAAACAAABAQECAgECAQACAQIBAgIAAgEAAQACAgAAAQAAAAIAAAABAAEAAgABAgAFAAIAAAAAAAAABAQHAg4MCAABCA8RBwMEEAYNCAAACwEOAwkDBAQICwoACQwDCw8ADAoFBAUBFAMCABUEAQYFCQMJBAoGHBcUBgIAAAMGAAABAQAEAgMDBAIDAAACAAIDAgIBAQQBAwQBAgAABgMBAAIAAQIBAgIDAgMAAgICAQEBAAQCAAEAAAIBAQACAAACAwICAwAEAgEAAQIBAAACAAECAgAAAAEAAAEAAgIAAAAAAgMDBAIAAQAAAQACAQIAAgABAAACAAACAAEBAAIBAgEAAAIAAAIAAAEAAQADBAABAAAAAAQEAgADAgwOAwUBDAkXBQEWCBEIAgQFDQwIDwsWBAQNCgIVHgsXCwIUBQcGBgciDwYDEwQHBgAPAAcIAA4GCRQOAAIBAgoLBAMACAEBAQQAAQMAAAQBAgADBAUBDgcFCAADAQQCAgEABAEAAQEGAQEBBgEBBgUBAgMGAAEAAAACAwACAgEAAAACAQICAwQAAAACAQEAAgAAAAADAAIAAQAAAAIAAgACAAEAAgAAAAEBAAIBAAIAAAEAAAICAAIEAAMBAAIAAQABAAAAAgAAAgIBAAADAQIBAgIDAgICBAAACgcTDBYIBxUgHCcZCSgDHQYKEgEhDiwpExYkGwUAJCUmFykJBSAVCgIQFzYVAgUXCAICAhUHAQUKKD0gHgMAAAEECAcEAwAEBQIEAAUCAQIAAgECAAABBAUCAwYFAgIEAwAIAQEAAAEBBAEBBAMGAAACBwACAgAAAwIAAgQHAQICAwMIBAEAAgACAwAAAAABAgAAAAAAAwAAAgECBAEBAAIAAAIAAgACBAMDAQABAAIAAQYAAgMBAgIBAQQCAAEAAAACAQMCAgAAAgIDAAACBQIAAAIDAgMCBgYGBhADBw0PCiYEDQABFwIFEAYRIQQoAgcRKAQrAQ4HBhASHRwHIwQbAQsoCxgLIAkJEQQABAQFBwsODRQWSzoKHQAFBgoHBAEGBwABBgAAAQIDAQgJBgMBBgMEAgUACgUCAgMBAgEGAwAEAAABAQEGAwEAAgAAAQAGAQAEAQEBAgABAQICAAABBAEBAAIBAgQBAQACAAEBAgACAAEBAAABAgACAAIAAQIAAAABAAEAAAEAAgACAwIAAgABBAIBAQIAAAABBAAAAAEAAAEAAAIABAEDAgIDAQgIDwcSEAQGCgkHExUDFhwiKRUKCQsEKgAjAwgYCRk8Ai0JAygRFAgJCBAnKwEHBxwHDBYMAhEAAQcFBwAUDSABBB8FCgENAAAEAAADBAQHAgYABwEGAgUCAgAABQIEAAABAAAEAQUAAgIBBAACAAQDAAMAAAEGAAQBBQAEAAMEAAIDBAIFAgAAAQACAAIAAAMCAQIAAgIDBAAAAwEABAIBAQEAAAABAgQAAQQAAQIBAwIAAQAAAAEBBAIDAQACAAYAAgADAwACAAIABAECAAECAAMAAgADAwQCAAIFAgwBCxYSBgIPAwkNCwMJEhwEERgfExdCFAkdFAobDAwSGQMIBAARLAEJAhEzAQIFBgEEFhoCGQQHABEBEhYPFgQRFTI9BgECBgEAAwIEAQEBBwwBBAMBAgMACAAFAQICAQYFAAECAwIABAAAAQYAAQABBQYCAAABAgUGAQIBAgIFBAQDBAMCAAMAAwYBAQICAAMCAAIDBAIBAAIAAAMAAAABAgIAAgADAAQAAQIAAQEAAAECAAIAAQIAAwAAAAEGBAADAQAAAQAEAgAFAgEAAAICAAMCAQEEAAIAAgQGAgQCBwAWBgEJBhMNAgkDEAMQIB8pCRRABwkGAw8VFBQFFyAFExgOEwcRBwUfFhIXAgoIHgcdBgIHFwoaBA4ECB8TRlcKCgICAgIHCAEJCgcBBgYAAQEABAEAAwACAgEABAMDAgEEAwACAgAEAQcCBAIDAQIOAA8ABgAEAQEEBQQAAAADBgEDAgEEAQEAAAIDBAIAAwEABgAAAQIAAAMAAgIFAgYAAQEBAQACAAIAAgABAAEAAQACAAMBAAICAgEDAAAEBAIAAAABAwEBAAAEAAIAAAAABAICAQIICBADCxkbGAwCIA0JCRAFCAEVBAgKHhkzABwgBQAMADsGOgIdCAgNGAgEIS0LBgkWGhUMEAIJBBUCFBUbDB4IFAUXAQMmNwUYAQYEAAEAAQMEAwYEBgcFAQQCAwIFBgYDAwIAAAECAAABAAYBAQQDAQAABAEBBgEAAgEEAAUAAAIEAQMCAgICAwEBAAIBAQIEAAIAAAUABAAAAgEAAgIAAAECAQEBAQACAgEAAAABAAIBAgAAAAECAAABAAAAAQMAAgABAgQCBAIBAAMDAQAEBAACAQICAwACBAIEBgYGBQAIDwkRCxgECgMABAIEBBkYCg4GCycdBCYIDgkKNxNOEgcZBRoMERgpKxkaABEsCQYODBMVAAYMDiMIEgQWCyEGCCAtDxQEAAIFBAEAAgIABw4HAAECBAcBAAQCBgsABgUIAgADAQIDAAgAAwAGCQQAAgEDBgEEAAMAAAIAAgECAQEBBAADAgAAAAECAAIAAAEBBAICAAMCAAABAQACAAAAAgEAAQACAgECAQACAQQBAgEEAgMBAQADAQAABgIAAQEEAgIBAQABAQECBAQAAAMBAQQGAAYIAAMEAgwBBAoJHRkBDg8QBRAOARAHAAQKBBAZCysCEjATGgsXJSIqFQcFGg0WDx0PKyAJCyoABAckGR0EBhgUEQEHGAANEwQEHhEfAwIBAgIAAQEACAIDBQEEBAUCAgEAAgIFBAEAAAQGAQUAAAABAAQBAAIAAgMCAQAAAQICAgECAQABAgECAQIFAAQEAwIBAAQAAwACAgMGAgMBAQEAAQECAAAEAQAAAgACAAEAAgEAAgAEAAQFAAMDAAQCAQAEBAEDAAAAAwQAAwAAAgEABAYEAwEAAgABBwQODgMCBgUHCAQFAQEJBwgRCgQNCAMaFAAGBQYPAhIbKwcQARQQDBgvBSwFGw4HJyoHDQAhAg4VARoMDxoLGwwAJBQVCA0YCw0DBgkQBBsJBAIDAgACBQQBBAEFAgQCAAAAAgMAAAUGAgEEBQQBBAMFCgABAgMEAwAAAAAEAgUBAgACAQIBAgIBAAIAAQIAAAAGAwcEAQIAAgABAgAAAQACAgIBAAABAQABAAACAgEAAAMBAAIEAgECAwIAAAIBAAAEBAUAAAEBAgIEBwICAQADAAYGBAEBAgQAAgUHCRIIBAYEAQENAgoPCgABAAkIFAsTAwEFBAYSEgEEERQdIREHKi4MAy8DOAQvJAI/CgAOARMPJB8fIAIGKBcJCAUYFhUKDxQHBwYJExYWIQQEAQADBAEGAQEEAAMAAgACAQAAAQQAAAMABgABAQMCAAABBgYABQIEBQEAAAAGBQQDAgADAQgBAgACAwYCAwECAwABAQEEAAAAAgEGAQMAAgYAAgIAAwAAAwAAAgEBAQIEAQABAAEBBAABAgQEAAIDBgADAAUIBAIAAAIABQMDBQECBgQKAgICAQIACAALEQIKFAgLBQcAAwkEBgQCBQIHEA8FExsEABQiJhEIAxcxBAcOHjIHFSkeGAcIIkcPBBYECQIiJR8BDCwGFQoXEAgMCQoVCAUEDBcHHgEKDQIBBAAABQIEAQIKCQEEAwQFAQYGBQIFAQoBAAEAAQMGBAQACQIGAwACAAUCAgAEAQABAAIDAQACAgACAgEBAQQAAAACAQECAQQDAAIAAgIAAQABAAEAAgIBAgAAAAEAAgEEAAIFBQEABAgEBAMAAAIFAAQCAgUGDA4CAQcHBwkDCAYACAwIAQkABgIJAAENAgYICgYLBQMJBQUECQUSAAEKBRMfAhAFBxIuEgIhABkZDhsDNiwCMwUeFAcmA0sLGAAKIAMHIwcoDCUPDhMQJAMHBBcGBwYGDQwEBgUCAQQCAwQBAQYFBAEBBgEBBAUABgQFAwIEAAIBAgIHAgAIBgcHBgMIBwQAAQAABAUCAAEAAAABCgUBAgQDAQoAAwADAAABAAEEAAYBAwQEAQECAQECAAIBAQQBAgAAAQIBAgAAAAEAAAEABgABBAABAgQCAgYEAAEEABACAgcPCwUEBgoIAwMGCAICAwUJAw8DFAMOAAMFBQMNBQwCIQQSIBMWFR8XBA4LATQWABEHGisZDQMOPB4lDwQqBQICJx0aDiYAEQMSCQgnCxkFIh4EAgQRIxQJBwgRLAMiMRQCBAUDAAoBAwQAAAcGAAIAAgAEBwQBBAMHBgYCBAINBAoICQECAwECAgUCAgAHAgIDBgACAAMCAQEEBwQIAwADAgQBAQECAQUBBggBAAACAAMCBAEEAQECAQMBAgECAAACAgABBgQEAgMHAAAGDgYABAYEAAcCAQcAAwgFCQEAAAkEDggBBgICAAMFAAELAQENAAImCgcPGQMKDgYLERcQNiYRETcTAAQMDBQBCQI6JzkHIAsBQAIhBgYcIQgbGwYkIgcHECAVJSEHEwwuHCUSFC8hGgcLGA9MKyQZBgIAAAQDAgMCBAcIAwIBAgAIAA0GBAQFAgUBBAQMBA0CDgUFDgkBBwoBAwEFBAABAgMGAQQDAQMEAAEGAgADAAECAgMCAQEEAwcECAQDAAAABAQABQECAgEAAgIAAAMBAAQAAAEACAoEAgMHAwQKFAwIBAULDwkCAwcICw0HAAYIDg4EBgQBAQgGDQMBBQsDFQYABhQiBQklBQYOGgItDQwuGAMPC0EGCAoBEgsWDxwYLQ8YBg0CNh0CBxApAg8NFSQuAhMEESQrHwUPEjYSFwkiKTUgCAsSAUQjCA4RAgIEAQAFAgYFAQICAgMCAwAIAwECBAEBCgEHCggUAgkFAQABBwEDBgMCAwYBAAUHBgECAwgAAwIAAgQBAQQBAAAAAwECBAQCAwsDAgACBAYBAwAGAgABAAAAAAQCAgAGAwACAAIEBAQCAAkJCQAKFAwAAAcDAQcBAg8TAwoEAg4YAgIGAwMEAgAQExsPBgEEAgwAAAgOHwQHAQkYJAknDRoeJAkhFTcQEAQKAQQWERwFFhcICwYBICErGiUDGhUpHhwECxkBFAULBAoEGi4BOxwlEwQmFwABQBkUARcEAQYFAAYDBAcEAQUGBgEBAAAAAAYJBAQGBQAIChISBREFAQULAQQEAQUEBgcBBAMDCQoCAAADAAYCAQECAQIEAwMIBQIBAgQDAwMAAgEEBAIDAAYABQACBgICAQQCAQEEAgABBgQAAQgGAQcNDQEMDhICBQYDBQYEFwUCBQkDAgsCBAIMDgwQABEIAw8FCQMICAAVAAwKCgIRAw0MKAgdCxYQDgMhLxMABhYkAwAEBgYbLgwoLxsMGy0BBwUoDSMcDwoEGxAdHhoEIhEMHAwfCzcSACQXFxQkGxAQFQABAAIGAQgLAgMIAwIGBQACBAYBBwAMAAICDxIIBBgUHQAEEw0TFAECAgULBAgHBAMFBAACAwIABAMABgEAAAIEAQAGBQMBAAYBAQADAgQCAQMAAAAGCAIECAAAAQAICAQFCwEAAAIMBw8LAAgKAwUIBAAGAQEEAgsGBAcXAwIJDwsBAQoQCgIKCgQKGBEFGRsAAwYAChQSEwALAwocEBcHBAwGCgERMRMAFCgKAAwIDDkQFhoRBR8VEREAASYQFQUXDwUWGRoGSiAjCAoZJiMFKwsEEiIXCC8KECwGAgoPBAYFBgUGAwEBBAECAgAACAMHEAwHBgUPFgoJMAkNFAcjDwoBBwwCCAcLAAQFBgUHAgIAAgEAAgIDAgACCAMAAgAGAgcFBAAFAwQCAQECBgACAAoICAMAAAEAAQAHCQAGDAAEBgkJCwICBgYFAAkHCggKCgQFCAoHBQgFDRcFDRcRAQAAEBYSDBwEAwEJGQUKBQkSEAMSDRMCBRgeAxkPGAASGgMnTQAYNAIAGyQaDScGEhAdFR8ADwcGIhoRMQIVDgEYFBY8NxdACBMICxURDQMPSgUPLwckJhQGAAIDCQgBAQoDAwACAgAAAAUMCQgQAwQEDQMODAMcBAEDCQ0ZCgMKAwAKCQkCBAUCAwMEAgEFAgEEAQICBgAGAwMGBAgABwECBAUFAAACAgEAAgEMCAMDAgQGAAECCAMNAwoEAgULAQcGAAUECQQBAQYOFAgGBggPGQUKCAQBBQ0PFRUZARgGCA4QBhAWCRkNFRIIBAQKAAwCBx8GCgwiCRUGCAYIHgU5NwtOBQERJgAELwkINhUbHQoNAwEGJghLBQ8UHlQROkszBlYVBQIHKQIPEhUiBx4ZJRooEgACAgIFAgAEAwgJGiUQBAEABgEADgICCwYACwoYCSQYCDEbEhkMAgEEAgMDAAUHAAICDQgCAwEBAAMECAEABgICAgAGAAUBAAYABAECCAQHBwMDDAoABgQGBAIDAAIBDAwBDwcPBQEADAYTBQcAChIDAQEGDAMHDQcHAgQCDBAGBRELBQ8bCiAHBRQIBgwAChMfGwgFAxQUBhQAIQMTAiQQDA0mCwgGAh0VAhMUCiMALhwCQxEMIgcLAAARHwEgHA9BBhYoKiEeMwkaKAMhGhExAAoPEyIOGBhNBRgwAgIDBAEDBAIFCAAADwwKAwEKBQkUBAIDBAcRKAAHACIdCw4IAAoTAwcACAYLBwMCAAALAAQEAwEBAAYAAgEAAwoGAgQGAgcEBwoKBAMBDAMNAwMLBwIIEBgGBAgDAQQEAgsFDQoBAAgHEQQCAQkBBQkBBAgcAgMZEQEGCA4QBgYBCw0VBwMNCwgKFiQACQwAABszAxQHAhYgBgkHMRUGEgoIGBQgAwgdEjMsHQIKHxU4KAQTLQYiEQIHHA0fMRIWDj9CAh4LFxsSEhEUAQIHESUCIBUHDhQYFi0zEDQCAgMCAAIFDAIAAwUMGQ4ECAMCDxYBBggFBQsKGAQVAiQbECciCAcFCwEGFA0LAwAAAwMNBggIBQcIAwIMAQkDBAAECggMCAUBAwQEBwMIBgUBCQ8JCAoDBxQOCAgCBQMBAAMCAAYACwkDDgIJAA0VCAgCAAcQAQIDBAYFAQMDAgAMAQkFBgkLCwcFCComDAEFCSEpBwgKMBIHCAEXLSUPGgoFFjoWCQ0BGxEQOhcZCwYqAyANDQENBw4KCjUvGgMGFEwNBEkeGSgBFQoQDzMICxIDFxgPKA4EDEcaCgIJCAQAAQIBCgADAxAfDgIDFAMJEAIFDAUHAAUIHBUOGhEAERYUCikKAgUBABUIAQUDDBUECAUGAgEABAIAAAkBAQAEEg4UAgkLAwYCCAcBAAsHAwUDBAQGDQkKHhQCCwsFAAgKCgMTDwEEBQUICAEBAQEEAwQKBgUBAgAJEQsBCAQIDgQLGR8EBgkFCCogGgoHAh0jDwEGJCICBhUVJR8HAAIKHjILAAIDLygOIB0AHSASFg8pGwYEGRYiORUKFRBKGgQDSzgRHAcTBBIPLwQFEgY1LBUWCigDKw4MBAcKAQQBAwIIDBECARQtFhAEBBMBCBAECQMIARMiEQYUFAkcDwMcDxcEAw8EBRILCwIRBAACAgQAAQwDCQIBAAMUBQkOCggQBgkFDwQICQcGAwkFBAIDBgEECAQADAQLBwIBAwIBAwICAw8DCAQICgEFBwkKAAALBAoNBwYEBgoICggBFR0ZDwkCAAcLCCwsGhQAFSUJAwsILhYDEBMPKxEPFwoGHBAeARIhDzYCAS82EQQvEwcRCBIRIA4ZEQkJFlIECA0hHg0PEA0PHCUNARINDBUcDwAcLhcKRSoMAAUDAAEGAwIIBgMFEisaEAYLCQcUBAkEEgcRDxIGBwwQBBoVHAckCTUDBgwGBwsFBwEHAwYOAwYCAAUDBAMDEBALCwUICAAIGgMAAxMHBA0AAwsVDxAMAQIGCAIOEAICAAQACwUFCwQCBQQIAQMACAMHAw0ABwMGAAIIDBQUCAEFBAcHBREPFQsPCwoMASA0DAcBBB0RCwAsGAABFAEhDAsjKQkUIhYgGQ0VLgISQwMFIxgHExsWEAENGkQpQzAeCBwEHxQPAw8OBiUSFwkEAgIADhEEEToEDhxZBwQIDQIGAwEACgAKAg4DFxIBAhEBHAsDDgcACRcABQQFCjAQBwAEFBIIESECDxoUHQkLAw0IBgYBDAoBAAgACwcCCB4LLQAaEgQFBAQQAgsZEQcFAgEFDwgMAwICBAcDFAYEBAgECQkFCwMMCAcFAwIDAQoQAg8HAwcADB4MBAgEBwAFAwgBDQcFDQ0DAQgFAQYgDA4FDRkVAgs6LAYDBwg1Ig8tHwo+EiUQJQMeQB8lMwcQGAkdCQMPDgUJQg0QMAolARw3KBEUGwUaAB8DCwEEAQQKEwUiHB0gFD8bBAACBQEEBgEKBQYGCgwLBQsIEwwMBwIQDREMFQkRAQYUMBoUEQcBGgIIBBsRBwgSDwMZDwoIAggDBgIGBhMPBg4KGAEZEQMMFhAEAAIFCwcCCAMPAwcRCQIOBgUJARQQDAoGCw8NBwkEBgYGAgkJBQQEBgQBBgQKCgQUAQYGAhMNCwcIAAQdBgcLCAoCEQ4IAxoQDA4BHRUdCQAQGhwSBhUhEhQpJQgmGBMACisiCSYpLQ4CAhUHIQAcEwAITDwRBS8RFh80GygFOS4SNQ0EGxwCDBMaCQskERoDBTMGCwoEBQMGAQIBDAgEAB0EHAkCDgsFARYJGSIlDwIKAAweEggOTSQUJAwDDx0EDBAjAAsVAAoICAkAAQgLCwQKCggJGAodGwkeHgYCFQAKAQIEEgYTHQ0LBwcKCAoBEQcWHg4CBxEPBAIIDAwIARURBwgKAwgEAQEMDAgECAYPHQ0EBAMAABwhEwMBCgAAAA0BFigQFAQAGw0BIwMWGBoNAgIUDR8dDwgiEhcbCiU+AxYZARUAAgIjHhQfCwxEDAY3Bh8WDTIJAy0LNAsVBQUNDRYIJkoVWzIPBAUQNwAGAwMIAwEICQoMCwIMABUUAQUJEgYHBgwRFBUKAwcBBSAsDQkpIyY+AQwdHBcCBQARHRgAGhMQCQUGBAkVBxAFDQYGDgcCARUCHCAAAwsCBA0JCAYEExsHBAsJDQMKDggOFgwGAgIJAwYUDgEJCBkFAAEFAwwSBgMKCgALDRsLAgMJBwcDCAQCCBIDBQITDQcfBBwUHBQaDAsJDQMEDhIEDQIBKD8lKgICBScDLgYJBg4dDAMEBBITHAoXGwYYAC8QCwUiHAULKRUYEBMHCxMNDBx4FT8VGyYQCRI3BgcIBQAIBwgAAgUMAQ0UAgoTBh8aBggPEAIACQEYBRUeAgEiKw41DBRCEQYhIAEDAz8VOjAVAA4GFQYNBwMJCwIDBhAADgsBDwMKAhQGDREHAhQCAAUHEQUDBQUACgUBAxMDIBIODg4ICAYECg4ACSsTCwYKAAAeEgMNCxEVBRAFBwIHGwQOFhIADwEGCwcNEQ8JBwMKKBoMCwQMCgoBFgYMEQYbFAkKGw8QFC0iFgQTDAcOAhMBBAQAExcOAxofBzAKNzgMBUMBDAoACwsBExEQRhI3GSQnCioAHiUKAQMACQoAAgAFCAACAAoZFgEEEQIECAkOHgcbDwwsGx8HDjIsHTcMABYeBxwLCVkaFwo0EhwQIwQTBwILCgohERIEBQ4MCAUFFwMEEgEJCggSAg8JAg4EExkJEA4RCAMLBwcJFhwSCAQIBwECBQcIDBMABgcJFAoAAQ8XEwsIDAEJCwIQCRAQCAARCwALCwYNBQ8DBwsHGBACBQ4AAwYGGgYmJAgPACkBCRQOHx4ACBcJHBUOHgkTCi0NCUAGFzc0EgEdNBUQPSAJAQARBgoBEQZGQR8ODhhRNiYIDQACAQgFAAgABwAEAgcEDgMEBA8DBBUaCRwGAwQPBRAkRyMHKkI5DAUEFhQaBwQ9Ii8YOCENHiQACRENAg0CCQUPBwcMCgYAAwIFAQwGCwwIBgUNEhYGFxUTAg4KAwIJAAgKAQcHBgwWDAECAQMACQQDBgsPAAgHCQsfIwQEAAADEAAGBgoYEgoGDBkTEwkBBwQHBQAGCAAPAQIIAgMDDQYMBAIePCwlIQUGBBYENzIuJREPOQo6BAYbKQMuHgpDBUAEDQQGKQggHQUKFQUGBwEwHAY9NRQoLmcEMhACBQoBBAoLAQIDBAECChYZCQwHHB0jAgkaDhQWDwMEAxQQMRsCGhIHAgoYAgoBByMvDiFQEAYNHA4HBhEJBwkEBhcrBAEGCgYKCgkLAgQwCAAJDRUHAgAKCAQFCwkDAAAEEhYIBwIAAhASCAAFBAAVAwYCBQcPFSEVBQAMBwEABAoHAgQAHiIKEAoHEyEZDRAJBBocEAUUGyMRCQAAEQsBBgYKDAQYLg47Bgg0CQQ9BhgKKyEFDyI+GSUQLB4VASkSJBAbAAkdAAkMHAsJCxANDiRISyUBBBAuG184EhAJDAIEAwABAwwFBAYFEQwDGAYBCUEWCQIFOAYOJwIELCQCESkXBSoWFQMWAhxJBBgfGi0eBQcWMAQCAgsEAQYHBycnBwANBhAOCA8BFAgOBAAHFgYFEBIKCxMdDwoCCSQWFQQSCQ0ICBAIBAIJAAYKCRMTEREZEQ0HDAwHBQIABQMOFCYmJBANJScQBA0WFAwFBAgCABUBAQkZJScSDBAKBxMLCRQQEAUCJhALFzcLAxQPAgUNKA4AFCwYExEEFwIwDR8CHQYJFygoDw0LEwwKMgRhDRwOKAEsaRoULAECCAMAAQAQBwEDBgALExYKEgALLQgNBgQSACwPFzAAEhMMFxMKBgcJGx4+J1EcNA4yRwADCwgYHgYGAg0DBBYFARk/HwoCAQAKEAEZBSYkEgYBCggBCAoKCw8fJQk6ExsQBgkAAAACAAgGBAYFAgsHEQ8LBQgCBQcLDQQKBAAKGhYeIg4XGSEJBAgFEgQTAAwEAQAgCgAIFAwXIxMKCBgYBSUbEwkoDgUsAiMxCzMJAB4KBQocGAMuGAAtHAAKAyUZDwsRDAkWJDYbEwQlBjIWIzcbBCgeHVwdSxQiAgMEAgAEAgMABQwDBAIMHwQQGhZFHQ4KCxEQLBYxBRAaGhEKBwgzOQoWBxgwBxEPEBEyCgEKQQM6NAUXBQgGEQIGBgQREwQAFQkBBQ4KBg4UEAYLCwUCFBICDw8RDy0HAwkLCAoKAwcBAQAKCgIBDQEGAQUDAwYCBQ0OHBISDgEEEgoFEw8XBQIEAAoFCwcACgIEEBYMIBATBAAFIwQQAh4UFS0PGAUMAQcMIQcDKS8DCBgIGAkGUBQBEwkWKxAWNSUAEx0IGhMCdhxBBws6Kg1hDhsYBgIEKihPAgYIDQYBAgYCAgUCAAABCBw/ACQOGB8jCxEAAxoYOClHACYWAyYCCgdBEwoXIhA2OyoJFwYOJgoOPRUeJgwAAQAGBwMQChEdHRMUFgoAEQUQBwUEAQQOCgcFBhAQBg8fJRUFBAYAAgQKBAkCAgUNAQQEBAgGAQcACAYADBoOAgcJBwoQBAEDBxEJBQMIFAoFDAMjGwYKDwQaGhQgAg0PIQQEBAwBBBobBQwUFR8LBg0EJyEMBxAeAR8YRAwHGi8XCAoRFxcLHh8AGkgqIyUnThAaRR0ENAcxOBsTOhMAFQEHFgUEAAAJCAIDAAUCKDkGEgUuDA81HQMIGAIiLm8NFQwiDjQQFh9JJygGNiQTAyEIEREUFhAkIw8MJAgQCQcIFBULCAATJRkBChoaBA0NBQ0MCgYEAhELEBgMFAgbJxcHAQMDAgACCgACAgADBgICBAQBBgELAxAUBwsDAQQCDgQOAhUTAAsDECAiHBgJCRMhMxsDBxkEICIqCAgRKQIBFDgYJQMvFQ4EAxACDhACMzUBARQFGQYiAhgLEQQSEh4LCwo0EUU2LDMdBw9cGD0rDAdINQASDxESLikFAggNDgECAAMKBQkKBAkUGyUIGEQMIRgjMwgWARBENYEBFgAeJT5QDAwvKQwUCQgKOxYoBzUjBBYGIAEFBjQSDgkCDAQDChMHDgsfFxUCDg4YDQgJBwIIBAEBAAwOBAcBCQkPEQcCAQEBAAQKBgYIBAMFDQcGCAAABggACQ0NAwoyFAYNFQsTAhQQDgQEDhIQAQUPCQAKJS0zDgUwLgEDHAsZFyoiFTEdAwsBBhAwFg0GCBNjEBAfASQRCSYmTwlQEgcKHCALDQAsB1kVByBMGR0hEBQOBxEZIBcdFhQsBA4fEgIABAEHEAAHAAIIEFkINhAmGQwNCj8ECEIaIFNRBysUHEY2FARZIQ4qAgENQgQFRx8NAxkNBwwBEhgqPBoHBhwRBAIFAhARIRUjAR4mAAMACQkABAgCBwkLBwIGAgMDBgADCQUDAgEGEAQBBgoABQELBggDCwcHAw4ODAMMDgcJARELARYaEAgLHQQKFggNIQAqBxM7BAUeJAEJAwwSLSMVCQASEh8RBRY0JgMEDB1FKQ8gKB0HBSoLHRwmAxwGFSEeVAEvJQUXSgAZBwwBPicENQAEDwIIGAoCDhUJFAYFBAYJAgcAAxQkYRQQFBQAAAYeLQ0IIwNuHkM9BycbND4iEAxhMRRaHAIVDgYDZR0dAAoKFQIQGAYQHiAaFBwSBxEFAgYTDwoPDwsDDBIOBAEIBwkBAgIAAgYEAgkNFQkCAAgEAwkDCAoAAQgQBAMFAQIFAAECAQUCEAQXEQMGBgMKCAAaEggEFwIGCgURNRAmAiMlDhoiHh0BExspFwUFAAUoBjUCEgQeGB0QFAVTDSoGAwQXJgoZAxEwCAQVFQgYBhICBww0NycCTg0ONRoPEjEEFAEcCwoHHBkCAgAGCQoHAQEEAQIREQ4UDiYTAw8KHyMxGBh0HgkSE1tBCCRMBA9PGzxMLiEFFAhJWxUTAgoHLgAJBgUDGBQONjAKBgUCBRATCgwnHQQEAAYGBgAHARMRDRokKBYAABMVFREHCwIWDgEIDyANBAUGAg8PAhAKABs1BBgGEwMUAQsSAAEFBxkTCQgmJh4QCQARISQGAQ0DDA4mAzk5MQUDBQIBDwYyAhsHCxAiGh8gFiEGCxkPBxABODEPCxwFJBonKwsuEA4ELAghPQAmCCcHFiATFRoKBgoCAgAADRYDBAEECQYFCgEGAhEoUygiDAEHAR4BPUkjBCROTgYCFFsVAyQmBB03C0AWHgsHBR4RJRknGQ07BBQIBAgACBIRCCAQFAoODiAXKQgmFgYGAgICAQoFDQkKAAoIBAICDwAIAgkJBxkFDBAwGwQDAA8HBQMLBwsFBiAUBgQADR0DJxkoGgIDDxEHEwkLJjI0ERcZCjIUASMNASENGRkHDAIDBw4FGwocDy0EDgIoJgYGBSMFGQIMFQ9aCSkJDBcwICRRJQIgEAMKChQRLQcWExwPNAkEDAQJCwMACgYGFwwICQYFAgUAAgYkBwkNIyYYBgolIgwwV2kCHRIOJAQiXh0jACwdGglTA1YoAg8lGBUyNA87CSc5IxkDEgkVCCQMAQYBBQEFBAECCiAaIBoaDgAAAQsICggGDxkLBAEUAgQCAgUHCQkJDRECBREOCQkEBgYACwkeKhwGBwsHFRMiFCcBDBQYARUJHwcNFCAOEBITCB4TDTUvGQAGCAUNAAsBDwwDEQoIAQAJFBgABgUoJRUJGCcXJCIDBA0jJBQEIjBbIQwBFAkFRBALTxoPGA8sFgUEEBMNBQ4PCBIZDAcOCQQBBAEEBQglFiYvDDYNAAsEDDQwW48BHRQYTyZGLDIOOxI6BgkOSwFAEAEUHRAvBCQ2FQcAABczSREJDyMJGgYUCggMCQYGBggCAgoIEBwcFBAICAAFBQEDAwMEAAkDAQABCxsjHRUFAggHGhgCAQUDHCocGAQDCx8fDwUGAA4WIAoPDBIPDSUdAhYuHgsRDwcOJTEjEQUMDgYACQADEgIFCwkOCAIbBAAQGA0WARsRIywUBRkSEgMfBxQLCDwkTx8sCAEbEj4IDzckBzQdDgsSAA8TAgEGAgglIAMKCQIECAMBBgEEGx8sFwQoHBMGBQtYDAR1YQgcNiURKAo9BDIOLhwGPw9IDg0ZIxAcRBUhCBAECRwiGyE5KxsZDggJAgYAEhgEBQIIAAEBAwUADAgAAAQFBQsFDAogIhYCByMZGQkLBQIUFAYNCQYKChIcEAIAAR81GQUIBAIUJAUPCQwGECgMCgAEHQAEDSMlFRMMDg0VAQgGBAoUHgASFgATAQYBCw8xCwoSDh4iDj9TChoPCgoKBjEWCQMBBGI/AgcSARkHIAwgAAQFIB0LGhUPCAkiDg0GChUMCAEBBwgEAgMBCA8lJRIQBQcmMgcNGxZMLgV3cVQCMyIRNRYIFwgWHjwiEQkCCRQMDxoIHAETHAMNAxgHEQwiCyEtNRMUIBABCQMNBwsJEQ8HAQYEBgABBwABBAIKFAgCBh4iGhgUDQAABxERDQkFBgISFgQGCBs5IwkGAhYcGg4ADRMHBQcJAyIsEh8ADxkDEw8NAwUODiAgHBALDQMLBAEODjAiFw8LAxkbJwAmHAgNHSwtPS8AOjFIJw8BDQEeBkw/AAoCAS1EBgoSBw4XCQUIAR0GNBEKBQIAEBEICQgAAQQABA8SAl0wCw8FGgpEBREVC1g0CR9fRxUoDxsQAhkEBh4dGDIgCBgBFh4RKxMeODIXNwEUEQkIChYMEAkjIysTAQ0JBAQBAQMAAgEBAwAFAgIHAggMFA4CAggMAwUEBgYGCwMCAQMJABIcIg4BDwsbGwkFARwoJCISAS0VCQkADgQDEQkFDxEXCw0MDgMCDAwYEggaAggPGQYcBgEAKAUCEAEdBSsJIBwVKSUYMgkZOTUMAhcyBEcGHBcCXisSCRAeKSoACggQExcSARkRDCACGwACBAAoKRAHCQwABgMBCSIqUR0hDgkeBgg4BQQGAAg4Axt7NygxExIQBgEWMxAiBgUuTjgRIhM7IxJIATcOKgYjBx4KCQ4PFQIbHw0NAxIMCAILFQUIBgcVFwUJBhoiFhIGAAoECR8bGwsCEhYGAxIIBxYaGAEBAwsHHx0BBhwwGBQGAgUAGgcbCxEPBhAFERUZGQcBDCQYIgAPDAYVCw0YGAMNEhASDxUlFBYBHQkRCz4oHysBDRQCF0IKMQ0dKxoLHQYFAgkIBiIAEg4KCywRDiMGAggjAhcWKgsnCxwFABJNNBUAHAAHBAUICiodCRsrEg8OAxpAAgYYCQgKEhFJawApCh4IAA0MKAQpKA8WRlYHAQwVLS0GMCQOFwcBBhITJR8KBQYDFwQSBxUPBQMAAwsFCRMCHiwoFgQGCxUXHRcTDQMKCgoFCiQkFhgcAAgFBAAFFS8CDhIYCggACQMBCBIGAAETBQAEAwIbKRUJChQsHBYfFQYRDwoADhAJBy4UBwMBAQMNGyUbEB8WZBQAKyEEPikMCiEZDEQZJyk4MAMtA4MBVhcIDAYJCAkaCQ4pGgIBExIaDw8JAxMUCAQJPwkPLgcMJgoEBhAcCw0NKQYSFjURJiAjDFYSJywiK08XBwkAFhstAxEcAxULGCo6JiknIwsKJkwYDg0KCR0PCw4DGBQGHzslCwkDCwAEBgAFCCIeBgEXDwUNCwEFBwMEAgoMAAsDCAoOAAMEDAUACgYQIjIUEhQYEg0PBQcJBQcBCggCAAANDSEbBg4KBQIHEwcgHgQVBwgABQUaGgADCA4KAxUpFwQEJxNkCAwMCB0RJQk2ORURUhAbGwAsAzc8MxRNAiIHBxUoAgkFGBEhRg0VJB0EGQwQAx0JGEJTJhh5JgsiFAYGIiolBgIMFzUSCBABQwwUAjgGJhYJGEcWSgkEDz1pLQYfAwkAAxYEAQMkLh4iLQ0AIiIWBAAEBhIEDQcHAxMDAQIBEQsPDQUHCQsNDwEACQMAAwAIBgUGBAUBBgYCAwcBDAoACAIDAQIKGBoaBBcNBAEAAQUADBgSEhQMBAMHDQQEDxkHAwkCDAwEAigMGwgWCQUKGQcKDAMnIRMBGQQFPCIpG0oOFSAfEyMFJAMoChkZFgMSDwoYHRkzHgcDBxccAxwnHg1GHEcBARcADgASEgMhHjgjBAFrCQAyFgAeFg8PFAoNCEkNNiAOJSEDTjIfGAsTDUs2ThIpGjdLLwYLIw8UBwYaFiQDDRUAERMMChgqDiAiEA8BCgESCAkCAwAQBgIBBwkHFxkTEQsNAwQEAQcBBgQDAwgEAQMFCQEDAwIGAQUBBQULAwUADAIEDgQDAQsDBg4MCgADBAEeGAYDBgoUABcNEA4UAA8JEg4UKS8MKgsdNRMdCRQIAChmKj9bB0geTCsrNQQDKhAFCgMKAgsMAhUHCj8TDgUCCQISBhwlHhIUAk8WEwNaEBMFDgoHDhYSFBcIhwEGPg4DHgsACAofEjI3Vx0RGhYTMnACDTQpGycnAi5CCQsePAMjFUFjESBELDkZBB0hBAAUFgsTAggYHi4YEiAGAAIDBQwOAA0VFwcABQcAAgEGCgoABQMCBA4CAQcBBAkJAgAEDgILAwcJBw8RGREHAQQECgEHBQAAAgABCQUHCwwUFh4mGBYKAAITHwoSEQMACwMRDQogFRYpBwYEGBcbJDAiESg3ExUkDhALIyMHSAwrJQBKDAgUDyMRFBJrAAQILQQqFBEoABYYDCZTASoxEgoFDwYABxAPGCoUD1sSACYDAQwIExEUDRwDXRsjBzIkRjATDh8iHS8BDRwBIB0EHhwCCwBHGxYdAwgJFwkOLgQLCRMGBgUJFRABABQSAQ4QBAcGDAoMCAMQDgIIBAEDCwcDAgIECBQKCREXCQICBBAIDBAGAAADBwICAQEHExcTAAwBDREXEQECAQQOAAMKECIoEAMKBgIAExMHARQJFwsJIA0LJzMCIB4PBzA+BUUgJiQZNRYJHxUqQgESLyMCNAMNEAgNFQYSHyEZBRg1HBQEEwUsHCNQQGEcHnUCCgUCBQEICQEEOhcofSoUASwsMQkIDkE2DgUWCBF5A0pVBWYiChMCNxAgHBgIJS0OECkYOBNHTQoKCwE2JgUfGxkDIhoECgcVHwEeBg8DAwAFBQEECgwOGBIOCAMEAAUCCA4DCwkFBhIOAAIABwMGBAYIBgwUAgAEBQEKBgAHBwsNBwADDwcNFQkBCwsNBwIBCQgCFwQaDgEFAiYuGgUhDUIECzc9ESYACxE4Ph4TLykuSjcDJFcbJIgBCTEXBi8kIi8tGx4RDGQ1FAhTAAADABAJBAVgMwEoAA4pZkkKCQYGAAILBgUCAgAiJ0MCPAg+EQkHGgtLXBgBCxozTzMLQARCFgNAI3EGOgwAGiMLBwoeCxYAMS8BEhIHCwEJBw4qESsJBAENAg4DBQEWAg8NAQYEBgwOAAcDBg4GAgMDBBAYEggBCQMKDhIQFAQVGw8PERUPDBIIAAQBAQQWFA4ADxMJDhQaGAYHDQ8VHR8fFxcFGAgABAIGBAEMAwMCBhAWFhoCLh0bG0AaIwsAAjUDOiQFMzM2ai1BRh9ZACoVGSsbNiBIFw8cVBuHAQ0cBiEKBzgQJBsXGDBJAEoIAAMDAgAIBQgHBgEBTJsBKAEQFBQMCQIYJwMOJgUYHkeTATomGQBgGg4OFWcnNEIgAUEwIAkREhwhGw8vLwcOFgoDDB8RBREjATAaABEIHAEFCQACAwMEAgMDAgoQBAEAAAEDCwsLAgAFAgoMFAoECAoDExkVAwADAwAMDAoMDAYKDhQSEhgKAQQGCAMNDQ0IEhEfBxAaAQEFAQ8dGRUBBgQKCQIOICgdKQNEPAAiOxEXDUsONCoKACwjS0YDU1kkFCITFREQBQ8HBAYqSBJfBgkXIzpILRgkDxdGHT+UAQwLCAIDBQYECAcCAQY0JUMTGTI4BAkEFAYhIhIMGywQF1kXEAg2SgURIhFzCyAUEAwROAQkFUUECg4yHVUvCQwBIxMCCAIEFBgQCQcTEQkIEgIBAggEAwEDAgEDBQcABAIFBQIKBgEAAQEABwACAAcDAAQMAgwCDQIKDgwBBQECBQASHhQcGggDCwkDABgIEw0HAgEDHAENHwAABBIOEREYAgsBEzEHKEAGBEonOzNCLDdhDVwoFgJDEhMfOSoJAwQGCxEhBBQhNiEFDBhINxsMGBgqBjUUIg8OBR8UAAoNBAYQEwQLFgkQAxIGIy0HEygQKgcCAg0LEjYOBBAaFaEBEhoLDBBIBhoBKQ0MJh4JBxRFMxYIEQIBEAgFJRMiHgcHDggOBAcCBA0RBRwSDBIAAgcJBRMJDwkLBwABAQ8LAgIFDw0BCQsAAAMFBwYKDBogHggOGhIKAwUDBAMFCAQHDQUPGRsdDQoqKhIQBQgOBxEZMx0NBA8IHgwSKhgvDQELAggqNAULDS05EUIwDiUUAxksKjULBycJTB0hNxocHx0NCxIHBSInGmYgCA8CDj0MDSQZAw4WBD8kBAABAAIFEAACAwkEBCAaEzUDGQQCJA4FHBA5BAgQHjwVESNpIxEaPggSDEImBxFBCC4FZw0SHCY2MzEeTiYGCRcbEw8IDAsFEBQCAQcXFQYWBhAEAgMADAUDCQUOFhABBQgCCQ8PDxMHCxsZCwkDARIgFAMTFxEDAQAICAwKDggLCQcFAQMNDQIIFgoBBh0FIigWCS8hCwQMJCYABQcKIxcJIh4iKBYDBgRFVQlOPgAtRiUFE30LXAAXKjgBH1ESHSwYFUUWLQ5OQBICCRViFDFvFhMcDSoXBCgdFB8GBQQEBQYAAwECAgYCEEY/LGkJEgcdLhIwHBM1HwkyIBw3VjV5DzJAOBUPDwYQHBgbLyEYDEACFzMAMgElBjYQGyMHAAUOJA4FBQYBDw8VDwgKAAgWFgYHBA8LDRMJCA4mGA4BBwUKCBERAQwGCAUfKy8jDwAUDAEHCQMJDQ0DBRAAAQACCgcKEhQIAAMPBA8VDBQBDAYHCBocAQoKACsTAigBGQ0AHQ46Ji8VVjAHIzU5Gh8RDjEOSAcPAxAkDQ8hGS4eLS80dgAMGQIBCgcLPRoIMwMJKD4DJ1wOZQYBAAECBQYIBQEKBwIGKiYZBCkhAQkLCBsbFhAQAAMsFiAOCgMrA1sNDBwkLwIUKQ8DJigGAgoPDC4VHB4FKwcCFggBEScTChQMBwkEEgYNOR0JBggGDh4WHhQMAAsRAxERCQ4cHhAFAAIBAQ4GAxAMAxEdGx8TCwcNGw0HBQsACQIAAwADFhAEAAsXEwIUIhIHFQIUGC4oFAYJGyErDRIgBQsIABEVBQMsUhgOCxVDKycRCDJFNCFMXhIfFxcKKRIvFxYcUBwZDQEyAwURJxMPBjI8dwMvEAsRjgENEwIAAgQDBwYBAgAIAAcGBUoBEwgHBgsdFiQnCgkLAxYlLzoUFB0ABSJLFAILHQsOAD0cFxUuKiAsPgoCHwsBHg4YAQMIERMnHwQBAAYECB4OCgkdGQsBCx8NBBQaIBYSCg4GAAMPExMDChoOARMZCQsFAQIQCAUIEAoICgoGCQcAARMNCxcTBAsTEQUKAgELAwYPABoSJgYLFTEZCwMSFioMAw4SIRUKDxQLCl4RWScNNjhDDBAibQgYBDghBxAgAw0WFwMgHBYACwcGAiwDZRlaJRIMEkk1BQ4KLDM4AgYDAwgIBQMBBAIBChEJBCIgHjswKQsIAQoJGBEKF2EACi4VbipHOy4vIwwmSQswA0cFPjIWGhgbNQsfHiIRBRwWGhweDggPGSUZBAAAAAwKAg4AAwACBAUBAwALDQsLAgELFw0FBQQQDAgGCBAYHAoHBREPDgAIFhwMBgECAwMDAQ0LBhoOFBAFHysHAAYMAhgOJxslHx8NICoWEAQMBAUJCisbHwQBDQEAEwcwKRAbBRISNRhWTTEANBAqRxQoGwAEJkIRLgQHExEUFTkICDUuJggiCmkRESYVIVAEBQgBAAABAwwHCwAVCAIMFzILPDs+Hi9HByYEDQMxHQIcCQQ+BT0VOgMnCyIhCxASIlABHws5FQgFDzYCIR0TAyIgEhQkAwcVDiIQGhoLEQgIBAMFAQMBAgIBCQcPGRUbDwkABwsCBgEJAQIKGBQKFB4GAA4FAxklIQ0BEBwgGBQaEAwGBQUHAQIIGAgLDxMDAw0KFA4GCR0ZAxgYEyMXEwUnBRYgBxQkNT8mAB5uBQcPCYsBNxgwBBEDKUIfVj8OUhYcGAAPCAEHHQIWYQEFEAAMHhYWFw5fH3yRAXArAggEBwMPCQsFHggTHw4UBCsiFxAHIBsvDDQyLycVMDsNUElUJQcIOgE7GQtGcqcBKV4yVQkoCgIRHRgBBx8RHEQoCgETJzMJMDAQAhEEBgoUBwcLBxcXBBoQAhEhFwkHBQEBBAAKEhgQDhoYFAgHCwMBAgweHA4DCAQFAxUZFxMTEQIaGAYPIxkLAAIQFCAIAw8lBRQGDAwcEgcXHyUXHREMIBoTGRgQIhU3HgsNMhIECwoHRhsSHSBJNzUWBBhCchcOFicIGkcCGAoITREMDjUqJAscLktQUT1BFh4MFwYCAwcPHwIPAyoGCg0HERgKCAkBBxcEAiwjCSITEygIPQ5EVxFQNE8FCyYgPTwlDxNMMAZVDQgNBhIMHiICESM1JxkBHjQMCyMbDhwgFgsbDwQEBAoBCQEEBg4KAQMFBQQIEBweEA4IFw8JCQ0PCQUGFhIGBgAPDQAKGBQGBAcREQkFBQkLBxURBAUDCQAOCioWBgYBEx0AFAIXBBYKHwkWAwAGHBUPERINCygWEgEcKzIuLBIUBA8SKU0PNXALHxoBJB0ZFwoeEVUnLAEoESE8JD0UahkMMTFSGj8HERMFBgRAARUvERASAjMQPh8DChQbGSAcLx8bHi8LCkIPUlMTPmRxOxNiPl0ZED5ODhkLZykaAlhEFBEtJR0lHQoADhwUER0PBhowDhMpHwUICAwcEgwICAcHDQ8LCQIODAQEBQ0REREEAAEABAoKDAIHDQUIEh4iFAYDCw8nIQUIBgoGDQgAChQaFgwKDgIDCwcFAx0dFQIYGhsNHgwHERsMAgUQFBEKGwcZNBoHGxsQESQmBS0DGgAGHRKEAREBZgE5DgUHGSMnEQkDGiMDDioSBQILFFwlF0NWNQcQFRYaE1QbEU5PNycOJxwCGDEESBE7ChYVCR4jAwUbTBYPF018GHcJCBQSSQgMSDQZARIXBxUSah5ZLT8NDBwOJBgKDAQXBBABCg0zJR8EEjAmHBgIAw0dMR8RAwMKIiQkKCAWAg0JAwIAAAsLAQUJCwkDDAgCBxkdDwsJBwEWBBcPAwkLCggiLiAQCgYJAwgFBSMxKwMiBAYRJT4iCwcQBy8XIg4ZKDQzBw1EEBs7KBgKPUMRRiULGwYwjAFiTx0qLhcIeQUQBCsVKB4bAiQ3BEYIQwoAEggeJF83ECgyABsQAkVWJikWNQw9CAAWCS1EMQUVLAIeHmcmNTI1ZDMjFUgUZREPEIABFz0dTg4LJRMbBxNwOB1tDRhQOBAgOg4ZIRkAFgQVBQ8EFBAQBwMRDQsHAQ8NEQMDDQ8IJB4YBgcDCQcNDw8RBQMGCAQIDAwIAhUVGRcTCw8FAgYIABAkDAEEFCQkARslIxkNAQ4WKhYMARsbJRoeCjAWAA8BAgUCGyUWBQ87GT40Cxs7GBMePh4tTyEuClxOVB5JLSIgfVsIJAcbAyoNGSgJBBIoGzACFjEVEgAyFgc9SEMaHk8wJBkXAABMFUUUIQsbF1AnBh8YHiAecxUBLCU+Dx8OCApZBhpqQDMEOAgDETEVJzkHSAAXJxhaJhgOCiMTCQ4cBiMdCw05BxYaCSMXCxAMAgMFCggOBgIUEAgIBBUfHR0RCRAOAAUNBQgGAQAFBwACBAICEhYWHgwDChAYIh4MBw0FBgIIBgYIBg0LFwsJIT8BFAMWHAUBCQAGIAoGDhsJPgopKQ4wJzdNKQMVRgIvKhBWM0qAATQXFTkARARtNT8bMgcFBxMCFToJHTwVQBIGCRQZFB4ADBcbEQcWBj5xPCY9BAAERAMrKB1DGQEIEQ0+HBVnABQkJgUQTwRwAGssSEIfCgw7NT5GNAIdBgMLBys1CCQpJRMOFAwpNyMcPAMpGQMWIAQhGQAcJBEZDQcPEwEQFhIQGBQNHQsEAAgSHAgECg4MEgYBAQ0HCQsHCA4eHhQSAgEBCwsDAQMGDAAZHRELAAwECwEPAgIbGwgLCzQyEg4OCxMEBQ4EEhIMEyEFIBw1GQEGLR0HBRw0PlQcHAU1LTtBGwYRGQxgGEkTEB8bEgwHMyYQEA48DRQIAwUUH1AjGj8pBRYJHEsqFAEJDAsWDgEmCgJLASkVEgolKQ4eCBoDFwQwLks3dGgJLRwpHgwTQTUEOhADLhIJBhQvDiQRKSMhCyUbAAAfDBACABYHGQYYGgobAQ4EAAwSCgQOEgYDDQUKCgAGBgEFDhIQCAQFAAoKDAURDRENBQIABgMDAgAFBw0VGRMRFwsTDwEGBgwSAgcAEQMGEBo6HAIJCxMCGzkLBh4MMigOPhoZXxNqOiEIFyINBSIeFx0fGzMZFAoHFhIvXQNsBTEUDAshHRoPNiItNA0MMSYCIhQqA0NSZyANARACDW1AGhYDDgQOLhMWIRQGGUMQJQ0DBgQgDDcaQB9NHjw6WzEKKQoEUEYGJTVJAxgMDhokGkQlXRkqFg0jCQoNHREUNBoaFgEODh4iFgMFCQkNBQIGDgIRExEBDgUAAQEDBw0XExEAEBIKBgcLBQwYGgUHEx8fHR8TAQoKAwMFBA4SDAQHAQUHExUJDgcDAhY6PgglHQ0XBQ8aNigaEAQVBhUpBgEwUhsFIigDGwUKLWMLEzEVBjIZJkYJEigLgwETSgIbBDY7NCYSPhkVFj0rIBYHDQQPGG49KQcNFg8IXHNvDBYqCywKNg0AAQoOHAknDiUxCCQHNwBUUw+AAT4GTSEQJwgSDzUjABoEPjAcAxMLBBhBKzlECE8hASA+SBwMDgweEgUbGwcCCgwSAQcACgIFBQUKDAoIARUFAAgDAQUABQcHFQ8dJTEVDQcGAwYSERMLCQAQBgMECgwEAQUJCAgMEAwIAhAUDgoWDAwYFAIIBg4ACAEJIRsTEgsZAAkTNQFaLD09HQEHOgUeKTcJERQ6FQUTBBcWNiUeXCBTIxgBGxQuOg4UCwFOOUUhAgkwDkMYEyYKDicoBgAEKlBfOzsPJBksQAoIDhw1IhonDBQQSzUNJg43QD4nTSEFDxEsJAAaQEYKAgEtFR8AJAMjJR0DNkk1HjBKLhYGCBMFBwMHFCIKCxkbSzEXEQACAgQKEgAQDAABDBAJFx8TEAYAAxcXDQAGCgQKFgkLDQMQBAoSCgQMDAEACBAcCAUDFhwYEAoIBQcECA8ECAYBDwUIGx8NAhwWHTcnBRMGFhQHGzkLPk4IKysvAQ0kBAIBISIwACUcCh8HBwEFLEIkMScqI04NDgMFIDQASS8LGg4mAHciHgw8MwoADgoBHCYTC2kOACoXGw6AATYATRAVKzQNBB5BGRQTHw0TBwIJACIuFxgAGQUEGh8hFw0EDSAmNxcGMjpMAggLCg4EBAkpJRMGDwIMBA8hAwAVCAoWEggHJQkDFxMFAgkXDwwQDQEGAhAQAQgaJh4SCgABBwIOIBIIDAECAAUNAQgMGBIBGy8jBwgOEgwEDhIAAR0/HwcUFg03GwomEiMPFAgbBDxCACdVKxZWSBoUFUkxBgwLBRsYIBECAwoEFyUJESY4IA4nGA4MBQUHFggETDdlBgkdJTA8CiIsSQkSBQEOCVIaEzFbDQwJJCgNCFIHSUwbER4YLyEIEjQxXRgUHCo2BlELTzUjFSQdJDAaNBIPQVEHUlQuLAU0BC8xP0MrBgwgBA0CDhYOAxcLAwQBAgcLGRUNDxEWJgwLAxweFAIEBBAWHBoQBAsFAAoCGAIDAAQNCwIUIBQQCgEbJRMBCAMFCgIXFxcLAQILAAoNDx8TEAIEBgwXFwEkKik5DjIUDxQaAgUnMwMPFwMeRhwGDjRAD2k3AwMFNQ9CGBoJOQ0ONkAICRQVDQ4cJy8wCA1LAA0OHBc2HA4fIRAABAsMEw4qCQYlNxEyHx0oDkA0MxgjIAEFFCEdAjgTJR4HLgYIEggNNhM7PRlALgMnU1MPRHA4BwwbK0srHwkAMiYwJAALCQUVKSUKKggPCg0ZEwIYHiQgKCASDAIJDwIODg8nHQ0RAQgSHA4QDgYDAgMXBQgGESEZDQESEhISCRsNDA4OCAAHFRsdFw8DGREAKAINAggKBQUWDBIkECcjLyELBSZGIBo7WwceGggABRwHGQIWSgwCGwQFJzMUFBQIJVY6CRlFBjYQBRcIHBkNFxMZEg4ZKAsCAQUjAQULEgsXIAo6DA0AQ0MFTBUXMDwHGRQRKg4JJQoHGg8NJk8dIxBCOlwXCwgvH0kNLgQjHUZEAhU9RzcjIChIMiYGAx0JAg81Lx8MCiUXECJARDIaCAIJAQADBwQKBgwQBQ8JECAMAQYNJysfAAgBCQcCChAJAAQOAQ8ZHx0VAQwMBAUCDAEBCQsAAw8NAAgYBBULJiQECwYTEwkPAR5OGgMdWS8LBQ8eGDQfESASJAQREQgACwoRBhQKEQgiJFkrFjIkLB0kJCUQEAIHFkEnBBAFGkMMGgcKBA0fEk9pIAg7DRwBDBI8Tg4+SxtbBhQKAlogMwEJAAoWAAI1BAMKLFVAMBs1Oy8aKGgiBBEdRTEqJBI9VQtAQjYKCQMCAxtLIwsLCRIEDxUMPDAiJAIBBAoIBAgFFyspIxUBBAYOEhQMAQIEBQEQDgQVJRsPBQMGEhAEBw8HBw0GEBIMBAgSFAINCREPAwAECgoBLSMCIiYsCAsEAy4JUykEBisWMi48Ez8rAQ4MChoXBQ4VDBwFAAEDFAorCwYRCgoschs1LT4mFx4HGFEUci1dPwweEhRHYgc5TidVMBJxLDE5FRwIAgIVShQMEgxuPRktGSsMCiQyFgcVKh4LERkBFiU2AG8bDRkLHiwUEzwSWTkIGDAZWQ5MUgkIHBYIHTUPMwIAFSELBC5SPjQOBgoBGRsbKS8vKRcKGiYoJBoADxETHx0HEQ0BAAgKCAgODhIWGgwJISUTBQMHEhQIEA4EBAkTDQIMFBwUGAoGBxEHLRENAgMNBA0ACyoCFycjHi4MEBw2HAwTNykRGA4hCQEOEh4NGyUZFjg8HScXFQwNECJuDAg+VxsQAx4KGS0MGRQPMiErZARhBUAbDUoGkgECNwwuL3kjHiEDBR86YgUEEQYCFBgHDQIKDwABCB8oBwkBESVDAx4uFg4RBxUzA0MOiAFCEhoRCwQDQWEpEgsRCyokAhsLLEw0DgUpFyEzGQ0PBwgUODIoAgcdISEnEQEFAxYeFiYiIigKAQMNCwACDx0dIQMDGxEaODAQBRsvKyEJEhQIDRMPAhYkIAwXDRISHyUTCycRGBoEJgwACgMNEhAWKCYPACQMGAoKK001JQwMEBQJLFZQRS8FIBMZNwdwDyZBE0AJCwtHDw0MCw4DXgIvJggmYS4XAQoQaUoWFCozGREUV0sJFhY/LlAxBCUgLAUIABc4QiURGBQWAwsbExgNEQEWCT8vDQYUIy6OARoMEx0JCUlJKx4JMQkaGQQkMFIwA0VJLxsLBwgkMjgkEA4BHyMtFwQQBgwiDAoUEAgBCAIFDx8XCxcPAQECCgwFAgoACAgECRsNDw8UIBoWBg8LAA0JDxcPDhgeGAcRBwszD0I8CAYDCwUXGQsaFAgNES5CIw8GCyUJKhwSDAkPAQtIJCdNJyxIOgJZKRgABicRGjBaMQMNVwEXHi4oDC8SGRZmD6kBIAklBjQOCCwnJBgnBDIFkQElABglAiQNBSArAAYUDAsWUBklNkggE1cYEg0NET8tEDoUJ1VMgAEhACUnPQ8ACQwSIRgsPig2KhIMEQ4EAQkRERMAAhkvLxUBDwkKICgeBgQUCgAWCgsHEQkPGx0XExcXAhASFBoSChwEFQEKBSE/KwsYNi4aDg8pGREEHgspBQIZDxMHKAESKCoSLRsOGBYNDwcOFAMbBAgPFwhEGg4KKBARFRIyDSsfACQALQ0oMhZXHyohEAkQCiYjSwKkASArjQEMGhMYGiEEDRAYJBx5HlEfBpYBAgYGAQgWDCQYISY9UyceGQEAKAAjMQcUJBItEQgkFBMKIw4cAQUjAg0qHgYFQSh0CBdbVQwZAx0aQlxWVAUNDwwRFx0VDQQuLhYBCgAFCB8NBQMLARcfCQUACAEEAQUEDAcLBw0PDRUGBgYBCwkBCQAOGDIcDxEZAzIXDTERDREZDQYSFAALFiYfKwsDLCAHASYMBw8CDAABCA4BBgYPBBwEBwsVJwwGDhYUFBYgHjMRCQtGKScaEAkbJwQuEQoOAg8NHQAGAQRuOxEACBIcHScIFAQODyoNNyseKx8HDAQIAiosGi0MOk0SZSEFBxAOIwMCASkaERUUTggOLAkzDxEBGh0NLCIZTz+EAYYBFzVvDxsdbFpaNhUlBU0DBAYfJSsFCggIBBEHFgoEBBg2FAAVBAgYJBICCRcXDw0hKycXDwMSIhgaBwMBCw0PCwwEAgkbDQ4YJAMpEBsBISMHEBQSFA4UGAgXDRAEBBEJDiwUAAMFBQcRBhwiCykVBRAIFxMVCxQUFA4KCiYMDgQJDgceIxwRHR8ADRUJCjg0SxEOIAMLAAkMKCEKBygEEwkDDQUyEQkGSncOCAczAhELIgESbhkQDzsoBwBxDRwUBj0DBAEaMQxqFA8LExsYFQ8RDgsOCQ0nIFpWETtxNxwfhAFiHBknFwAXMR0pFxMAGBwcEAkNDQwUDhAUEAEBEB4eDgADFR0ZFQ8PFQkYGgQLERsZCxIeLi4AFQkNBxsbIyEDHBACDhQYFhYIBwkRFRECAgMEAggoMA8bEQQOAgICEBwUEgMIGx8JHBIhFQ8LCwULCCYDGCIBAy8DCgcwLjoCIj9JCwwbARoGCwgDChIFDwkBGjIFIxMIEgYIKw4CJY4BWzsfYhJNBwMQP2MVNhk0DCQiFlIhESoPFTcVHTUMCVgaDQAUHw0HAw4KJS4vIwUIJlgBF0FHHScdPkBKbg9FQy0bDQo2KCYeAwgLEwwBCQoWEAoBCRElIxcFBwkFCwUABAgODgMLEQ0HBig6FwIrHQUHFQMMDgIKCQsBEhwQBhYUCAQCAgYIAgcTDQsRDwYFAA4IARQRBhIUDgIKBgkHBQQLDQ0BDBwcEzcjCwEsGgkOAC8ZAxYUBgoNBxYcFQQYFwkgFAcCBRUMLDsNFQomDCQYMx8YHhMJCicENCAGIS43BxMeGxgwOQwFDicCACAsFmhCU0gQaw4pJR1GPQUQGAsDBAQCBUktDDgJKyhgBQcrIXwwFQ4pTzMLAiIiIhgIEhMIIhANDwAMAAMQBhUtRy0lEwUYJh4WAgYGDRcjLwMCEAoAAhAQCRE2AyAQJzsdIwImNBgIBggEBAQGAgAPCwMJDwMEBgwNDwAIAgMTDwMGEkQoDgkDAxMNBwsFCBAaBxMPAQMKCxkaIAMHAQkbBgsIBg8ADxQACA4LFQMcAQYQDAwIE0Q0NwEmOy0eGwoWZkVjIAEWGUAAFyo3WTBGDQkMDzY="),a=new Float32Array(i.length*t.length);for(let c=0,h=0;c<a.length;c++){let p=o.charCodeAt(h++);p&128&&(p=(p&127)+(o.charCodeAt(h++)<<7));let f=i.length;a[c]=(p>>1^-(p&1))+(c%f?a[c-1]:0)+(c>=f?a[c-f]:0)-(c>=f&&c%f?a[c-f-1]:0)}let l=[-52.50966,-51.88403,-51.8409,-52.35447,-52.82414,-53.02376,-53.04866,-52.98293,-52.25045,-52.24453,-52.92424,-53.2963,-53.12525,-52.38164,-51.84757,-51.4602,-50.51499,-49.64806,-49.86994,-50.78842,-51.41918,-51.40919,-50.2129,-48.80428,-48.07649,-47.54537,-47.47964,-47.41392,-46.93448,-46.12332,-46.58188,-47.15102,-46.70902,-45.60764,-44.79648,-44.37315,-44.93786,-45.33897,-45.67094,-45.99036,-45.92463,-45.85891,-45.77612,-45.53795,-45.38915,-44.82812,-44.01696,-43.38789,-42.86558,-42.72813,-44.06814,-45.29836,-45.57012,-44.24583,-44.09993,-43.82678,-44.28397,-44.42829,-44.52871,-44.45404,-43.50001,-51.54452,-41.63909,-49.88995,-39.97248,-48.32551,-38.46746,-46.9686,-36.74368,-45.83078,-35.49475,-45.40283,-34.81485,-44.97487,-34.06662,-44.54691,-33.28989,-44.11895,-32.89981,-43.68059,-33.07538,-42.94046,-32.64555,-42.20033,-31.90542,-41.46021,-30.92854,-40.72008,-29.87966,-40.2684,-29.11581,-39.84044,-28.09578,-39.41248,-27.25379,-38.45883,-26.29887,-37.15222,-25.31683,-36.33463,-24.58056,-35.84861,-23.8573,-35.64937,-23.34589,-35.3134,-22.86838,-34.88544,-22.15851,-34.41177,-21.23644,-33.95735,-20.3614,-33.30147,-19.92313,-32.49109,-19.59951,-31.62581,-19.00257,-30.96271,-18.26244,-30.53475,-17.40458,-29.9634,-16.53366,-29.22328,-15.79353,-28.48315,-15.08184,-27.74302,-14.38545,-27.08757,-13.62074,-26.45591,-12.83303,-25.68701,-12.16435,-25.34271,-11.6013,-25.21002,-10.86117,-24.90577,-10.13604,-24.15257,-9.45309,-23.26543,-8.75135,-21.99376,-8.19882,-20.94345,-7.36982,-20.51549,-7.20616,-20.0756,-6.43524,-19.40573,-5.07764,-18.73585,-4.02535,-17.9961,-3.59406,-17.02196,-3.09814,-16.26732,-2.37253,-15.74798,-1.6324,-15.24977,-.6159,-14.75156,.37611,-13.85145,1.67582,-13.31452,2.53873,-12.83204,2.9821,-12.25791,3.21129,-12.00729,3.97151,-11.45821,4.88318,-10.50997,5.99269,-9.45768,7.1069,-8.59643,8.05414,-7.67379,8.71118,-6.6215,9.34422,-5.69742,10.21256,-4.64383,11.10831,-3.49801,12.06708,-2.59287,13.12668,-1.81204,14.10872,-1.09955,15.09076,-.4925,15.98426,.00571,16.8539,.50392,17.95458,1.05088,18.89826,1.65867,19.66629,2.1421,20.79018,2.81198,22.0569,3.50639,22.92527,4.30642,23.71495,5.04655,24.40168,5.78668,25.2634,6.5472,26.62328,7.58111,27.90562,8.15065,28.88434,8.82053,29.55421,9.93553,30.12436,11.22219,31.15537,12.00184,32.14242,12.52392,33.46915,13.17216,34.56078,13.90152,35.87738,14.83985,37.04363,15.68594,37.61606,16.4426,37.85904,17.41289,38.86217,18.58438,41.58917,19.9626,44.62828,21.5229,47.78825,22.91506,51.74041,24.53688,55.55109,26.53696,59.23012,28.67481,62.80455,30.60496,30.1608,30.12219,30.03639,30.83817,31.3556,30.86438,30.75008,29.69172,30.97367,32.50906,33.78131,35.24921,36.7171,38.27472,40.39027,42.58618,43.3322,42.99676,43.47467,44.25618,44.28904,44.07637,44.27227,44.39558,44.8242,44.85013,45.47037,46.94761,49.0999,51.11629,52.92638,54.06003,55.74356,57.69602,59.29603,60.72851,61.42511,63.06155,65.47791,68.39018,68.67854,67.85925,67.78308,66.79912,66.16615,67.32357,69.19734,70.05621,69.6045,69.54406,69.78715,69.48611,69.85802,70.22829,69.63974,68.92665,67.61632,66.44623,65.98662,66.41118],A=0;for(let c=s;c<=r;c++)for(let h=e;h<=n;h++)(h===e||h===n||c===s||c===r)&&(a[c*i.length+h]=l[A++]);return{x:i,z:t,h:a,west:e,east:n,north:s,south:r}}function Fm(){let i=13979103,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,e=512,n=new Float32Array(e*e);for(let o=8,a=.65;o<=e;o*=2,a*=.586){let l=Float32Array.from({length:o*o},t),A=o-1;for(let c=0;c<e;c++){let h=c*o/e,p=h|0,f=h-p,C=f*f*(3-2*f),E=p*o,g=(p+1&A)*o;for(let d=0;d<e;d++){let Q=d*o/e,v=Q|0,I=v+1&A,D=Q-v,T=D*D*(3-2*D),G=l[E+v]*(1-T)+l[E+I]*T,X=l[g+v]*(1-T)+l[g+I]*T;n[c*e+d]+=a*(G+C*(X-G))}}}let s=new Uint8Array(new Uint8ClampedArray(n.map(o=>127.5+255*o))),r=new $n(s,e,e,Ws);return r.wrapS=r.wrapT=Rn,r.magFilter=Oe,r.minFilter=ei,r.generateMipmaps=!0,r.needsUpdate=!0,r}var mu=`
uniform sampler2D pattern;
const vec3 lightDir=vec3(.72736,.34454,.59337);
float grain(vec2 q){return texture2D(pattern,q).r;}
float scatter(vec3 d){return clamp(dot(d,lightDir),0.,1.);}
vec3 air(vec3 d){
  float glow=pow(scatter(d),3.8);
  return mix(vec3(.820,.837,.826),vec3(1.,.829,.640),glow);
}
`,Eu=`
  gl_FragColor=sRGBTransferEOTF(vec4(clamp(col,0.,1.),1.));
  #include <colorspace_fragment>
`;function Pm(i){let t=new De({uniforms:i,side:Re,depthWrite:!1,depthFunc:fi,toneMapped:!1,fog:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
    }`,fragmentShader:mu+`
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
      `+Eu+`
    }`}),e=new Zt(new en(1,32,16),t);return e.name="\u671D\u971E \xB7 \u5929\u7A79",e.frustumCulled=!1,e.renderOrder=9e3,e}function Lm(i){let{x:t,z:e,h:n,west:s,east:r,north:o,south:a}=gu(),l=t.length,A=e.length,c=new ie,h=new Float32Array(3*n.length),p=new Float32Array(n.length),f=new Uint16Array(6*((l-1)*(A-1)-(r-s)*(a-o))),C=0;for(let d=0;d<A;d++)for(let Q=0;Q<l;Q++){let v=d*l+Q;h[3*v]=t[Q],h[3*v+1]=n[v],h[3*v+2]=e[d],!(Q+1>=l||d+1>=A)&&(Q>=s&&Q<r&&d>=o&&d<a||(f[C++]=v,f[C++]=v+l,f[C++]=v+l+1,f[C++]=v,f[C++]=v+l+1,f[C++]=v+1))}for(let d=0;d<A;d++)for(let Q=0;Q<l;Q++){let v=d*l+Q,I=Q,D=d,T=0;if(e[d]>-1050)for(let G=62;G<2060;G=G*1.15+26){let X=t[Q]+.775*G,M=e[d]+.632*G;for(;I<l-1&&t[I+1]<X;)I++;for(;D<A-1&&e[D+1]<M;)D++;if(I>=l-1||D>=A-1)break;let w=(X-t[I])/(t[I+1]-t[I]),b=(M-e[D])/(e[D+1]-e[D]),U=I+D*l,Y=(n[U]*(1-w)+n[U+1]*w)*(1-b)+(n[U+l]*(1-w)+n[U+l+1]*w)*b;T=Math.max(T,(Y-n[v]-1)/G)}p[v]=1-Math.min(1,Math.max(0,(T-.301)/.109))}c.setAttribute("position",new re(h,3)),c.setAttribute("sunlit",new re(p,1)),c.setIndex(new re(f,1)),c.computeVertexNormals();let E=new De({uniforms:i,toneMapped:!1,fog:!1,vertexShader:`
      attribute float sunlit;varying vec3 p,n;varying float lit;
      void main(){
        p=position;n=normal;lit=sunlit;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:mu+`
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
        `+Eu+`
      }`}),g=new Zt(c,E);return g.name="\u9A8A\u5C71\u5317\u9E93\u4E0E\u6E2D\u6CB3\u5E73\u539F \xB7 \u5730\u5F62",g.renderOrder=8900,g}function Bu(i){let t={pattern:{value:Fm()}},e=new pn;return e.name="\u4E34\u6F7C \xB7 \u6653\u8272",e.add(Lm(t),Pm(t)),i.add(e),e}function Nm(){let i=173,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=512,n=new Uint8Array(e*e*4);for(let o=0;o<e*e;o++){let a=t();n.set([255*a,255*t(),255*t(),255],4*o)}let s=new $n(n,e,e,qe);s.wrapS=s.wrapT=Rn,s.magFilter=Oe,s.minFilter=Hr,s.generateMipmaps=!0,s.needsUpdate=!0;let r=new Bn({vertexColors:!0,side:fe});return r.onBeforeCompile=o=>{o.uniforms.stipple={value:s},o.vertexShader=`varying vec3 vPt;varying vec3 vFace;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPt=position;vFace=normal;`),o.fragmentShader=`varying vec3 vPt;varying vec3 vFace; uniform sampler2D stipple;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 f=abs(vFace);
    bool ground=f.y>.84;
    vec2 p=ground?vPt.xz:vec2(f.x>f.z?vPt.z:vPt.x,vPt.y);
    vec3 base=diffuseColor.rgb;
    bool straw=base.g>base.b*1.59 && base.r<base.g*1.36;
    bool red=base.r>base.g*2.4;
    bool eave=base.b>=base.r;
    vec2 grain=ground?p:(red?p*vec2(1.9,.17):p*vec2(1.,3.));
    vec3 a=texture2D(stipple,grain*.162).rgb-.5;
    vec3 b=texture2D(stipple,grain*.018).rgb-.5;
    vec3 c=texture2D(stipple,p*.00145).rgb-.5;
    float m=1.+dot(a,vec3(.26,.15,.09))+b.r*.15+c.g*.095;
    if(ground){
      m+=a.y*.29+b.g*.19+c.b*.12+texture2D(stipple,p*.00026).r*.22-.11;
      if(straw){m+=a.z*.36+b.b*.38+c.r*.30; base*=vec3(.69,.71,.63);}
      else if(!eave)base*=vec3(.89,.81,.73);
      if(!straw&&base.r>.39&&abs(vPt.z)<13.){
        float wav=.30*sin(.056*vPt.x)+.04*sin(.46*vPt.x);
        m-=.125*(1.-smoothstep(.025,.13,abs(abs(vPt.z+wav)-.87)));
      }
    }else if(!eave&&!red){
      m+=smoothstep(.93,.99,fract((p.y+b.r*.023)*6.5))*(-.083);
    }
    if(eave)base*=vec3(.72,.69,.64);
    if(red)base*=vec3(.80,.76,.74);
    diffuseColor.rgb=max(vec3(.005),base*m);
   `)},r}function Cu(i,t,e,n){let s=new an;s.background=new Ot(15062972),s.fog=new di(14207926,46e-5),Bu(s);let r=new xn(16776186,13021591,1.58),o=new nn(16768682,3.07);s.add(o,r,o.target),o.castShadow=!0;let a=o.shadow;a.mapSize.set(2048,2048),a.bias=-95e-6,a.normalBias=.032,Object.assign(a.camera,{left:-64,right:64,bottom:-64,top:64,near:1,far:310}),a.camera.updateProjectionMatrix();let l=Nm(),A=[],c=new Map,h=[],[p,f]=e,C=Array.from({length:256},(J,ot)=>Math.round(ne.colorSpaceToWorking(new Ot(ot/255,0,0),Ie).r*255)),E=pu(s,n,i,C),g=i.attributes.position.array,d=f.filter(J=>J[6]);function Q(J){let ot=new Zt(J,l);return ot.receiveShadow=!0,ot.castShadow=!0,s.add(ot),ot}function v(J){let ot=new ie;for(let Bt of["position","normal","color"])ot.setAttribute(Bt,i.getAttribute(Bt));ot.setIndex(new re(new Uint32Array(J),1));let ft=new Un,xt=new W;for(let Bt=0;Bt<J.length;Bt++)ft.expandByPoint(xt.fromArray(g,J[Bt]*3));return ot.boundingSphere=ft.getBoundingSphere(new gn),ot.boundingBox=ft,Q(ot)}let I=0;for(let[J,ot]of p){let ft=I+ot*3;if(J==="\u6811\u6728"){E.add(I,ft),I=ft;continue}if(J==="\u5E95\u5EA7"){I=ft;continue}let xt=d.findIndex(([Bt,bt,Tt,ct,st,[wt,Qt]])=>J===Bt&&Math.hypot(g[I*3]-wt,g[I*3+2]+Qt)<40);if(xt>=0){h[xt]=v(Array.from({length:ot*3},(Bt,bt)=>I+bt)),I=ft;continue}for(let Bt=I;Bt<ft;Bt+=3){let bt=Bt*3,Tt=Math.floor(g[bt]/130)*100+Math.floor(g[bt+2]/130);(J==="DEM"||J.startsWith("\u95E8\u9053")||J==="\u9675\u56ED\u5730\u576A")&&(Tt=1e4);let ct=c.get(Tt);ct||(ct=[],c.set(Tt,ct)),ct.push(Bt,Bt+1,Bt+2)}I=ft}let D=[...c.values()].map(v);c.clear();let T=f.reduce((J,ot)=>J+ot[2],0),G=f.reduce((J,ot)=>J+ot[1],0),X=new Uint32Array(t,0,T*3),M=new Uint16Array(t,T*12,G*3),w=new Uint8Array(t,T*12+G*6),b=0,U=0;for(let[J,ot,ft,xt,Bt,[bt,Tt],ct]of f){let st=new Float32Array(ft*9),wt=new Uint8Array(ft*9);for(let St=0;St<ft*3;St++){let jt=(X[U*3+St]+b)*3,k=St*3,zt=(U+Math.floor(St/3))*3;st[k]=xt[0]+Bt[0]*M[jt],st[k+1]=xt[2]+Bt[2]*M[jt+2],st[k+2]=-xt[1]-Bt[1]*M[jt+1],wt[k]=C[w[zt]],wt[k+1]=C[w[zt+1]],wt[k+2]=C[w[zt+2]]}let Qt=new ie;Qt.setAttribute("position",new re(st,3)),Qt.setAttribute("color",new re(wt,3,!0)),Qt.computeVertexNormals(),Qt.computeBoundingSphere();let vt=Q(Qt);b+=ot,U+=ft,ct&&A.push({ob:vt,x:bt,y:Tt,lo:h[A.length]})}let Y=document.createElement("canvas");Y.width=Y.height=96;let N=Y.getContext("2d"),V=N.createRadialGradient(48,48,0,48,48,48);V.addColorStop(0,"rgba(34,20,12,.54)"),V.addColorStop(.5,"rgba(34,20,12,.28)"),V.addColorStop(1,"rgba(34,20,12,0)"),N.fillStyle=V,N.fillRect(0,0,96,96);let K=new Zt(new ke(.97,.63),new Ge({map:new pi(Y),depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1}));K.rotation.x=-Math.PI/2,s.add(K);let nt=new W(114,54,93);function Z(J,ot,ft,xt){E.refresh(J,ot);for(let{ob:Bt,x:bt,y:Tt,lo:ct}of A)Bt.visible=(J-bt)**2+(ot-Tt)**2<82**2,ct&&(ct.visible=!Bt.visible);o.target.position.set(Math.round(J*8)/8,ft,Math.round(-ot*8)/8),o.position.copy(o.target.position).add(nt);for(let Bt of D){let bt=Bt.geometry.boundingSphere.distanceToPoint(o.target.position);Bt.castShadow=bt<150,Bt.visible=bt<1210}K.position.set(J,ft+.027,-ot)}return{scene:s,center:Z}}var oe=i=>document.getElementById(i),{sin:jr,cos:Jc,min:$r,max:tr,PI:Mu,hypot:Xc}=Math,cA=(i,t,e)=>$r(tr(i,t),e),lA=(i,t,e)=>i+(t-i)*e,Zr=(i,t,e)=>i+Math.atan2(jr(t-i),Jc(t-i))*e,xu=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),_u=i=>String(i).padStart(2,"0");function Om(i){let t=document.createElement("canvas");t.width=2161,t.height=4501;let e=t.getContext("2d"),n=e.createImageData(t.width,t.height),s=new Uint32Array(n.data.buffer);for(let a=0;a<s.length;a++){let l=i.grid[a];s[a]=l===255?3298606276:l>0?1430882464:0}e.putImageData(n,0,0);let r=oe("walkRadar").getContext("2d");function o(a,l,A){r.beginPath();for(let[c,h]of a)r.lineTo(c,h);r.lineWidth=A,r.strokeStyle=l,r.lineJoin="round",r.lineCap="round",r.stroke()}return(a,l,A)=>{let[c,h]=a;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,340,340),r.save(),r.translate(170,170),r.scale(1.53,-1.53),r.translate(-c,-h),r.drawImage(t,-500,-830,1080.5,2250.5),r.setLineDash([3,5]),o(i.path,"#ffefbf9c",1.65),r.setLineDash([]),A.length&&o([a,...A],"#f5b964",3);for(let f of be)r.fillStyle="#ffdf9e",r.beginPath(),r.arc(...f.at,5,0,2*Mu),r.fill();r.restore(),r.save(),r.translate(170,170),r.rotate(l);let p=r.createRadialGradient(0,0,5,0,0,126);p.addColorStop(0,"#fff6c890"),p.addColorStop(1,"#f8eebe00"),r.fillStyle=p,r.beginPath(),r.moveTo(0,0),r.arc(0,0,126,-2.25,-.89),r.fill(),r.fillStyle="#bd4523",r.strokeStyle="#fff7d8",r.lineWidth=3,r.beginPath(),r.moveTo(0,-23),r.lineTo(-14,15),r.lineTo(0,10),r.lineTo(14,15),r.closePath(),r.fill(),r.stroke(),r.restore(),r.fillStyle="#fff2d6",r.textAlign="center",r.font="bold 25px Georgia",r.fillText("N",170,35)}}function wu({geometry:i,detail:t,parts:e,wood:n,grid:s,renderer:r,host:o,panorama:a,active:l}){let A=du(s),{scene:c,center:h}=Cu(i,t,e,n),p=fu();c.add(p.root);let f=new ye(55,1,.08,16e3),C=Om(A),E=new Set,g=[0,0],d=[...be[0].at],Q=-Mu/2,v=Q,I=.028,D=5.3,T=D,G=A.height(...d),X=0,M=0,w=!1,b=!1,U=[],Y=-1,N=null,V=0,K,nt="",Z=1,J=-1,ot=0,ft=null,xt=null,Bt=()=>l()&&!oe("sources").open;function bt(_){clearTimeout(K),oe("walkNotice").hidden=!1,oe("walkNotice").textContent=_,K=setTimeout(()=>oe("walkNotice").hidden=!0,2100)}function Tt(){U=[],Y=-1,M=0,ft=null}function ct(){E.clear(),g[0]=g[1]=0,xt=null,N=null,X=0,oe("joystick").firstElementChild.style.transform=""}function st(_){ct(),Tt(),d=_===6?[-195,966]:[...be[_].at],Q=v=_===6?0:be[_].angle,I=.028,G=A.height(...d),T=D,nt="",ot=-1e4,V=-1e4,mt()}function wt(_){if(Bt()){if(Tt(),ct(),U=A.plan(d,_),Y=_,V=-1e4,!U.length){Tt(),bt("\u524D\u65B9\u6CA1\u6709\u901A\u8DEF\uFF0C\u8BF7\u56DE\u5230\u5F00\u9614\u5904\u518D\u8BD5\u3002");return}ft=null,I=.026,nt="",mt()}}function Qt(){U.length?(Tt(),mt()):wt(Z)}function vt(){w=!w,oe("first").classList.toggle("on",w),oe("first").querySelector("span").textContent=w?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0",I=.025}function St(){b=!b,oe("fast").classList.toggle("on",b),oe("fast").setAttribute("aria-pressed",b)}function jt(){J<0||(Tt(),ct(),a(J))}oe("first").onclick=vt,oe("fast").onclick=St,oe("stopAction").onclick=Qt,oe("ringPano").onclick=jt,oe("goStart").onclick=()=>st(0);for(let[_,S]of be.entries()){let R=document.createElement("button");R.innerHTML="<small>"+_u(_+1)+"</small>"+S.name,R.title="\u6B65\u884C\u524D\u5F80"+S.name,R.onclick=()=>wt(_),oe("itinerary").appendChild(R)}addEventListener("blur",ct),document.addEventListener("visibilitychange",ct),oe("sources").addEventListener("close",ct),oe("info").addEventListener("click",ct);let k=["KeyW","KeyA","KeyS","KeyD","ArrowDown","ArrowUp"];addEventListener("keydown",_=>{if(!Bt()||_.metaKey||_.ctrlKey||_.altKey)return;let S=_.code;if([...k,"ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space","KeyV","KeyE"].includes(S)&&(_.preventDefault(),!_.repeat)){if(S==="Space"){Qt();return}if(S==="KeyV"){vt();return}if(S==="KeyE"){oe("bNear").hidden?jt():oe("bNear").click();return}k.includes(S)&&U.length&&Tt(),k.includes(S)&&(ft=null),E.add(S)}}),addEventListener("keyup",_=>E.delete(_.code));let zt=oe("joystick");function kt(_){let S=zt.getBoundingClientRect(),R=_.clientX-S.x-S.width*.5,B=_.clientY-S.y-S.height*.5,F=tr(S.width*.35,Xc(R,B));g[0]=R/F,g[1]=-B/F,zt.firstElementChild.style.transform="translate("+g[0]*S.width*.29+"px,"+-g[1]*S.height*.29+"px)"}zt.onpointerdown=_=>{xt===null&&(Tt(),xt=_.pointerId,zt.setPointerCapture(_.pointerId),kt(_))},zt.onpointermove=_=>{_.pointerId===xt&&kt(_)},zt.onpointerup=zt.onpointercancel=zt.onlostpointercapture=_=>{_.pointerId===xt&&(g[0]=g[1]=0,xt=null,zt.firstElementChild.style.transform="")},o.addEventListener("pointerdown",_=>{!Bt()||N||(N={id:_.pointerId,x:_.clientX,y:_.clientY},o.setPointerCapture(_.pointerId),ft=null,V=performance.now())}),o.addEventListener("pointermove",_=>{if(!Bt()||N?.id!==_.pointerId)return;let S=2.9/tr(440,$r(innerWidth,innerHeight));Q-=(_.clientX-N.x)*S,I=cA(I+(_.clientY-N.y)*S,-.65,.96),N.x=_.clientX,N.y=_.clientY,V=performance.now()});let j=_=>{_.pointerId===N?.id&&(N=null,V=performance.now())};for(let _ of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(_,j);o.addEventListener("wheel",_=>{Bt()&&(_.preventDefault(),D=cA(D+_.deltaY*.004,2.6,7.8))},{passive:!1}),o.addEventListener("dblclick",()=>{Bt()&&(I=.028,ft=v)});function at(){let[_,S]=d;return Ve(d,be[4].at)<32||_>-159&&_<-97&&S>=218&&S<285?[4,"\u5BDD\u6BBF"]:S>937&&S<1018&&_>-255&&_<-119?[5,"\u5185\u57CE\u5317\u5899\u897F\u95E8"]:S>937&&S<1018&&_>=-49&&_<89?[5,"\u5185\u57CE\u5317\u5899\u4E1C\u95E8"]:S>284&&S<=985&&_>-257&&_<323?[5,"\u5185\u57CE\u5317\u533A"]:S>176&&S<=284&&_<186&&_>-225?[3,"\u5C01\u571F\u5317\u4FA7"]:Math.abs(S)<191&&Math.abs(_)<212?[3,"\u5C01\u571F"]:_>=512&&Math.abs(S)<75?[0,"\u5916\u4E1C\u95E8"]:_>=360&&_<512&&Math.abs(S)<74?[1,"\u4E1C\u95E8\u4E09\u51FA\u9619"]:_>292&&_<360&&Math.abs(S)<55?[2,"\u5185\u4E1C\u95E8"]:_>=210&&_<=292&&Math.abs(S)<24?[2,"\u5185\u57CE\u4E1C\u9053"]:_<-258&&Math.abs(S)<72?[-1,"\u897F\u95E8\u9053"]:_>-258&&_<322&&S>-370&&S<985?[-1,"\u5185\u57CE"]:_<-454||_>520||S<-803||S>1384?[-1,"\u9675\u56ED\u5916"]:[-1,"\u5185\u5916\u57CE\u95F4"]}let Mt=["\u4E00\u95E8\u4E00\u9053","\u4E24\u4FA7\u9619\u53F0\u7531\u9AD8\u5230\u4F4E","\u7A7F\u8FC7\u95E8\u9053\u4FBF\u80FD\u770B\u89C1\u5C01\u571F","\u7ED5\u5C01\u571F\u5317\u884C\u53EF\u8FBE\u5BDD\u6BBF","\u6CBF\u897F\u5899\u7ED5\u884C\u53EF\u8FBE\u5317\u533A","\u5BDD\u6BBF\u4EE5\u5317\u7684\u9662\u843D\u7FA4"];function mt(){let[_,S]=at(),R=0;for(let z=1;z<6;z++)Ve(d,be[z].at)<Ve(d,be[R].at)&&(R=z);Z=_<0?R:_===5?0:_+1;let B=U.length?"\u524D\u5F80"+be[Y].name+"\u3000\xB7\u3000\u4F59 "+Math.ceil(_t())+" \u7C73":_===0?"\u70B9\u5730\u540D\u81EA\u52A8\u524D\u5F80\uFF0C\u6216\u81EA\u7531\u884C\u8D70":S.includes("\u5317\u5899")?S.includes("\u897F\u95E8")?"\u592F\u53F0\u4E24\u4FA7\u5404\u4E00\u9053\uFF0C\u5BBD\u7EA6 4 \u7C73":"\u5355\u4E00\u901A\u9053\u7531\u5357\u5411\u5317\u9010\u6E10\u653E\u5BBD":Mt[_]||"\u53EF\u9009\u62E9\u4E0B\u65B9\u5730\u70B9\u8FD4\u56DE\u6E38\u7EBF";J=Ve(d,be[1].at)<46?0:Ve(d,be[4].at)<14&&d[1]>219&&Math.abs(d[0]+128)<23?1:-1;let F=J!==-1?"":_===0?"pit":x<-172&&x>-255&&Math.abs(y)<150?"bronze":_===3?"tomb":"",O=S+J+B+Z+Y+F;if(O===nt)return;nt=O,oe("bNear").hidden=!F,F&&(oe("bNear").dataset.room=F,oe("bNear").textContent={pit:"\u4E1C\u4FA7 \xB7 \u4E00\u53F7\u4FD1\u5751",bronze:"\u5C01\u571F\u897F\u4FA7 \xB7 \u94DC\u8F66\u9A6C",tomb:"\u5C01\u571F\u4E4B\u4E0B \xB7 \u5730\u5BAB\u63A8\u60F3"}[F]+"\u3000\u2197"),oe("walkNumber").textContent=_>=0?_u(_+1)+"\u3000/\u300006":"LI  SHAN",oe("landmark").textContent=S,oe("travelStatus").textContent=B,oe("ringPano").hidden=J===-1,J!==-1&&(oe("ringPano").textContent="360\xB0\u3000"+(J===0?"\u4E1C\u9619\u4E4B\u95F4":"\u5BDD\u6BBF\u524D\u5EAD")+"\u3000\u2197");for(let z=0;z<6;z++){let tt=oe("itinerary").children[z];tt.classList.toggle("active",z===_),tt.classList.toggle("goal",z===Y)}let H=U.length?"\u505C\u6B62\u884C\u8D70":"\u8D70\u5230"+be[Z].name;oe("stopAction").dataset.text!==H&&(oe("stopAction").dataset.text=H,oe("stopAction").innerHTML=U.length?"\u2161\u3000\u505C\u6B62\u884C\u8D70":H+'<svg><use href="#arr"/></svg>')}function _t(){let _=0,S=d;for(let R of U)_+=Ve(S,R),S=R;return _}function Lt(_){let S=d;for(let R of U){let B=Ve(S,R);if(B>=_)return[S[0]+(R[0]-S[0])*_/B,S[1]+(R[1]-S[1])*_/B];S=R,_-=B}return S}function Nt(_,S,R){let B=_t(),F=B<4?tr(1.1,B*2.15):R?11:6.55,O=Lt(4),H=xu(d,O);v=Zr(v,H,1-Math.exp(-_*13)),!N&&S-V>1700&&(Q=Zr(Q,xu(d,Lt(7)),1-Math.exp(-_*5.8))),M=lA(M,F,1-Math.exp(-_*6));let z=M*_;for(;U.length;){let tt=U[0],lt=Ve(d,tt);if(z>=lt)d=tt.slice(),U.shift(),z-=lt;else{d=[d[0]+(tt[0]-d[0])*z/lt,d[1]+(tt[1]-d[1])*z/lt];break}}if(!U.length){let tt=be[Y];Tt(),ft=tt.angle,I=.028,bt("\u5DF2\u62B5\u8FBE \xB7 "+tt.name)}}function m(_,S){let R=At=>Number(E.has(At)),B=b||E.has("ShiftLeft")||E.has("ShiftRight"),F=R("ArrowRight")-R("ArrowLeft");if(F&&(Q+=F*_*1.91,ft=null,V=S),U.length){Nt(_,S,B);return}ft!==null&&(Q=Zr(Q,ft,1-Math.exp(-_*4.2)),v=Zr(v,ft,1-Math.exp(-_*8)));let O=R("KeyD")-R("KeyA")+g[0],H=R("KeyW")+R("ArrowUp")-R("KeyS")-R("ArrowDown")+g[1],z=Xc(H,O),tt=z>.08?$r(1,z)*(B?10.3:2.85):0;if(!tt){M=0;return}M=lA(M,tt,1-Math.exp(-_*10));let lt=Q+Math.atan2(O,H);v=Zr(v,lt,1-Math.exp(-_*15));let q=Math.ceil(M*_/.14),rt=jr(lt)*M*_/q,$=Jc(lt)*M*_/q,pt=d[0],L=d[1];for(let At=0;At<q;At++)A.clear(d[0]+rt,d[1])&&(d[0]+=rt),A.clear(d[0],d[1]+$)&&(d[1]+=$);Xc(d[0]-pt,d[1]-L)<1e-4&&(M=0)}function u(_){if(!Bt()||document.hidden){X=0;return}let R=X?cA((_-X)*.001,.001,.1):1/60;X=_,m(R,_);let[B,F]=d,O=A.height(B,F);G=lA(G,O,1-Math.exp(-R*25));let H=tr(G,O-.022);p.animate(R,M),p.root.position.set(B,H+.003,-F),p.root.rotation.y=-v,h(B,F,H,Q);let z=jr(Q),tt=Jc(Q),lt=w?0:D;for(let $=.08;$<lt;$+=.085)if(!A.clear(B-z*$,F-tt*$)){lt=tr(0,$-.12);break}T=$r(lt,lA(T,lt,1-Math.exp(-R*9)));let q=w?1.59:1.47+T*.122,rt=cA(-jr(I)*T,-1.3,4.3);f.position.set(B-z*T,H+q+rt,-F+tt*T),f.rotation.order="YXZ",f.rotation.y=-Q,f.rotation.x=w?I:Math.atan2(jr(I)*T+Math.tan(I)*2.7-1.28,T+5.8),f.fov=w?72:innerWidth<700?70:58,f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix(),p.root.visible=!w&&T>.71,w&&(f.position.y+=Math.sin(_*.014)*.016*$r(1,M)),mt(),_-ot>70&&(C(d,Q,U),ot=_),r.shadowMap.needsUpdate=!0,r.render(c,f)}return{draw:u,setStart:st,clearInputs:ct,leave(){ct(),Tt()},go:wt}}var Iu={type:"change"},qc={type:"start"},vu={type:"end"},hA=new Zi,yu=new Dn,Gm=Math.cos(70*Bi.DEG2RAD),Pe=new W,cn=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kc=1e-6,uA=class extends Lr{constructor(t,e=null){super(t,e),this.state=de.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Je,this._lastTargetPosition=new W,this._quat=new Je().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ks,this._sphericalDelta=new ks,this._scale=1,this._panOffset=new W,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new W,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hm.bind(this),this._onPointerDown=km.bind(this),this._onPointerUp=zm.bind(this),this._onContextMenu=qm.bind(this),this._onMouseWheel=Wm.bind(this),this._onKeyDown=Xm.bind(this),this._onTouchStart=Jm.bind(this),this._onTouchMove=Km.bind(this),this._onMouseDown=Vm.bind(this),this._onMouseMove=Ym.bind(this),this._interceptControlDown=Zm.bind(this),this._interceptControlUp=jm.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Iu),this.update(),this.state=de.NONE}update(t=null){let e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=cn:n>Math.PI&&(n-=cn),s<-Math.PI?s+=cn:s>Math.PI&&(s-=cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Pe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new W(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let A=new W(this._mouse.x,this._mouse.y,0);A.unproject(this.object),this.object.position.sub(A).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(hA.origin.copy(this.object.position),hA.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hA.direction))<Gm?this.object.lookAt(this.target):(yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),hA.intersectPlane(yu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Kc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kc||this._lastTargetPosition.distanceToSquared(this.target)>Kc?(this.dispatchEvent(Iu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?cn/60*this.autoRotateSpeed*t:cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function km(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Hm(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function zm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vu),this.state=de.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Vm(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=de.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(qc)}function Ym(i){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Wm(i){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(i.preventDefault(),this.dispatchEvent(qc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vu))}function Xm(i){this.enabled!==!1&&this._handleKeyDown(i)}function Jm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=de.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=de.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(qc)}function Km(i){switch(this._trackPointer(i),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=de.NONE}}function qm(i){this.enabled!==!1&&i.preventDefault()}function Zm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jm(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qu=[["\u300A\u53F2\u8BB0\u300B\u5377\u516D \xB7 \u79E6\u59CB\u7687\u672C\u7EAA\uFF0C\u4E09\u5341\u4E03\u5E74\u4E5D\u6708","https://ancient-china-books.github.io/shiji/OEBPS/Text/006.htm"],["\u9655\u897F\u5E1D\u738B\u9675\u5893\u5FD7 \xB7 \u5893\u5BA4\u5C3A\u5EA6\u7684\u4E24\u79CD\u7269\u63A2\u89E3\u91CA\uFF0C\u7B2C94\u9875","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=106"],["Scientific Reports \xB7 \u79E6\u9675\u5C01\u571F\u4E0A\u65B9\u6C5E\u7684\u6FC0\u5149\u96F7\u8FBE\u6D4B\u91CF","https://www.nature.com/articles/s41598-020-67305-x"],["\u897F\u5317\u5927\u5B66\u5B66\u62A5 \xB7 \u79E6\u59CB\u7687\u9675\u6240\u89C1\u5E1D\u56FD\u6587\u660E\u5B87\u5B99\u89C2","https://html.rhhz.net/XBDXXBZSKXB/file-2018-3-24-2.html"],["\u65B0\u6D6A\u56FE\u96C6 \xB7 \u5730\u5BAB\u60F3\u8C61\u753B\u548C\u6A21\u62DF\u5C55\u9648\uFF0C\u4EC5\u4F5C\u6784\u56FE\u53C2\u8003","https://k.sina.cn/article_7018530786_p1a25647e200100rnnj.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u8896\u624B\u4FD1 K0006","https://bmy.com.cn/impor_collections/426.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u94DC\u9E64 K0007","https://bmy.com.cn/impor_collections/421.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u9752\u94DC\u5929\u9E45 K0007","https://www.bmy.com.cn/impor_collections/422.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u4E00\u53F7\u5751","https://www.bmy.com.cn/pitone.html"],["\u4E2D\u5FB7\u5408\u4F5C\u7814\u7A76 \xB7 \u5175\u9A6C\u4FD1\u5751\u6728\u6784\u548C\u8FC7\u6D1E","https://www.arc.ed.tum.de/fileadmin/w00cgv/rkk/media_rkk/downloads/BLD_AH_83_Teil1.pdf#page=46"],["\u6545\u5BAB\u535A\u7269\u9662 \xB7 \u79E6\u9676\u9A6C","https://www.dpm.org.cn/collection/sculpture/234238.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u771F\u5F69\u79E6\u4FD1","https://bmy.com.cn/news/news/993.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u94DC\u8F66\u9A6C\u53CA\u966A\u846C\u5751","https://www.bmy.com.cn/guide/scenic.html?tid=2"],["\u4E2D\u56FD\u673A\u68B0\u5DE5\u7A0B\u6570\u5B57\u535A\u7269\u9986 \xB7 \u4E8C\u53F7\u94DC\u8F66\u9A6C","https://museum.cmes.org/machinery/mechanism/detail/09a26db461f64e90b45492091e7f32de"],["\u592E\u89C6\u65B0\u95FB \xB7 \u94DC\u8F66\u9A6C\u539F\u5F69\u7814\u7A76","https://www.yangtse.com/news/yw/202508/t20250824_254304.html"],["\u4E2D\u65B0\u793E \xB7 2025 \u5E74\u79E6\u9675\u4E1C\u95E8\u65B0\u53D1\u73B0","https://www.chinanews.com.cn/cul/2026/01-19/10554869.shtml"],["\u300A\u6587\u7269\u300B\u7B80\u62A5 \xB7 \u4E1C\u95E8\u5357\u4FA7\u9644\u5C5E\u5EFA\u7B51","https://www.zgwwcbcm.com/newsinfo/7316015.html"],["\u79E6\u59CB\u7687\u5E1D\u9675\u535A\u7269\u9662 \xB7 \u56DB\u5341\u5E74\u8003\u53E4\u4E0E\u4FDD\u62A4","https://www.bmy.com.cn/news/news/1618.html"],["\u6BB5\u6E05\u6CE2\u3001\u5B59\u4F1F\u521A \xB7 \u79E6\u59CB\u7687\u5E1D\u9675\u8003\u53E4\u4E94\u5E74\u8BB0","https://www.shanghaimuseum.net/resource/museum_files/resource_files/20150521/babd7d63-5244-43c8-9dd2-abba0715256f.pdf#page=47"],["\u9655\u897F\u5730\u65B9\u5FD7 \xB7 \u9675\u56ED\u5E03\u5C40\u53CA\u9057\u5740\u56FE","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=107"],["Antiquity \xB7 2025 \u5E74\u8BBA\u6587\u56FE 2B","https://doi.org/10.15184/aqy.2025.10172"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u5C01\u571F\u5C3A\u5BF8\u4E0E\u9675\u5BDD\u5236\u5EA6","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552689.shtml"],["\u9655\u897F\u5386\u53F2\u535A\u7269\u9986 \xB7 \u9675\u56ED\u8003\u53E4\u52D8\u63A2","https://www.sxhm.com/info/news/detail/12057.html"],["\u5916\u57CE\u4E1C\u95E8\u53D1\u6398 \xB7 \u4E00\u95E8\u4E00\u9053","https://sn.ifeng.com/c/8D4JBVIZ7CI"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u53F2\u6599\u4E0E\u9675\u56ED\u8425\u5EFA","https://www.cssn.cn/skgz/bwyc/202304/t20230426_5624859.shtml"],["\u5730\u5F62\u6570\u636E \xB7 Mapzen Terrain Tiles \u4E0E USGS","https://github.com/tilezen/joerd/blob/master/docs/attribution.md"],["\u5DE5\u4F5C\u65B9\u6CD5\u53C2\u8003 \xB7 w1379 \u7231\u4E01\u5821\u8001\u57CE","https://github.com/w1379/Edinburgh-Through-the-Lens"]];var Ft=i=>document.getElementById(i),so=i=>[...document.querySelectorAll(i)],sr=i=>String(i).padStart(2,"0"),jc=document.getElementById("inline-media"),eo=jc?JSON.parse(jc.textContent):null;jc?.remove();function bu(i,t){if(!eo)return"media/"+i;let e=atob(eo[i]),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);let s=new Blob([n],{type:t});return delete eo[i],URL.createObjectURL(s)}var Zc=new Map;function CA(i){let t=(typeof i=="number"?sr(i):i)+".jpg";return Zc.has(t)||Zc.set(t,bu(t,"image/jpeg")),Zc.get(t)}var ir=["\u5C71\u9675","\u4E09\u51FA\u9619","\u5185\u57CE\u4E1C\u95E8","\u5BDD\u6BBF","\u5468\u57A3","\u9A8A\u5C71\u5317\u9E93","\u5185\u5916\u57CE","\u5916\u57CE\u4E1C\u95E8","\u6BCD\u9619","\u957F\u5ECA","\u6A90\u4E0B","\u9675\u4FA7\u4E4B\u5BDD","\u5317\u671B","\u8986\u6597\u5C01\u571F"],tE=[39,32,27,26,42,32,37,31,29,34,46,58,40,44],$c=[6,2,12,4],Ae="front",ii=0,pA=0,rr=0,Hi=0;function Tu(){let i=$c[pA];Ft("back").src=CA(i),Ft("back").alt=ir[i-1],Ft("heroNum").innerHTML="<em>"+sr(pA+1)+"</em>"+ir[i-1]}Tu();function nl(i,t){[...Ft(i).children].forEach((e,n)=>{e.classList.toggle("sel",t===n),e.setAttribute("aria-pressed",t===n)})}function il(i){ii=(i+14)%14,Ft("plate").src=CA(ii+1),Ft("plate").alt=ir[ii],Ft("cap").textContent=ir[ii],Ft("caption").textContent=sr(ii+1)+"  /  14\u3000\u3000"+tE[ii]+" mm",nl("thumblist",ii),Ft("thumblist").children[ii].scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})}function sl(i){Ae==="front"?(pA=(pA+i+$c.length)%$c.length,Tu()):Ae==="album"?il(ii+i):Ae==="model"?oo((rr+i+6)%6):Ae==="look"&&al(1-Hi)}so(".next").forEach(i=>i.onclick=()=>sl(1));so(".prev").forEach(i=>i.onclick=()=>sl(-1));for(let i=0;i<14;i++){let t=document.createElement("button");t.title=ir[i],t.innerHTML='<img loading="lazy" alt="'+ir[i]+'" src="'+CA("t"+sr(i+1))+'">',t.onclick=()=>il(i),Ft("thumblist").append(t)}var gA,fA,Du,no=null,ro=!1,nr,mA="tomb";function rl(i,t=0){mA=i,Kn("below",t)}function Kn(i,t=0){if(Ae==="below"&&i!=="below"&&nr?.clear(),i!=="movie"&&location.protocol!=="file:"){let e=i==="below"?mA:i==="journey"?"walk":i;location.hash.slice(1)!==e&&history.replaceState(null,"",location.pathname+location.search+(i==="front"?"":"#"+e))}if(Ae==="journey"&&i!=="journey"&&gA?.leave(),i!=="look"&&(ro=!1),Ae==="movie"&&Ft("film").pause(),Ae=i,document.body.classList.toggle("sand",i==="model"),so("section").forEach(e=>e.hidden=e.id!==i),so("nav button").forEach(e=>e.classList.toggle("active",e.dataset.nav===i)),Ft("loading").hidden=!0,i==="album"&&il(ii),i==="model"||i==="look"||i==="journey"||i==="below"){if(!je)try{nE()}catch{Ft("loading").textContent="\u6B64\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u542F\u52A8 WebGL\uFF0C\u8BF7\u4F7F\u7528\u542F\u7528\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u3002",Ft("loading").hidden=!1;return}if(i==="below"){Ft("bHost").append(yn),el(),nr??=uu(yn,je,()=>Ae==="below",rl),nr.open(mA,t);return}Ft(i==="model"?"sandHost":i==="journey"?"footHost":"panoHost").append(yn),el(),i==="model"?Fu():i==="journey"?iE():(Ft("returnWalk").textContent=ro?"\u2190\u3000\u7EE7\u7EED\u884C\u8D70":"\u4ECE\u8FD9\u91CC\u8D77\u6B65\u3000\u2197",al(Hi))}}so("[data-nav]").forEach(i=>i.onclick=()=>{i.dataset.nav==="below"&&(mA="tomb"),i.id==="returnWalk"&&!ro&&(no=Hi===0?1:4),Kn(i.dataset.nav)});Ft("bNear").onclick=()=>rl(Ft("bNear").dataset.room);Ft("bCompare").onclick=()=>{nr?.clear(),Ft("sources").showModal(),Ft("compare").scrollIntoView({block:"start"})};Ft("mapEnter").onclick=()=>{no=[0,3,1,4,5,6][rr],Kn("journey")};Ft("play").onclick=()=>{Kn("movie"),Ft("film").src||(Ft("film").src=bu("lishan.mp4","video/mp4")),Ft("film").currentTime=0,Ft("film").play().catch(()=>{})};Ft("leave").onclick=()=>Kn("front");Ft("film").onended=()=>Kn("front");Ft("info").onclick=()=>{nr?.clear(),Ft("sources").showModal(),Ft("sources").scrollTop=0};Ft("dismiss").onclick=()=>Ft("sources").close();Ft("sources").onclick=i=>{i.target===Ft("sources")&&i.clientX<Ft("sources").getBoundingClientRect().left&&Ft("sources").close()};for(let[i,t]of Qu){let e=document.createElement("a");e.href=t,e.target="_blank",e.rel="noopener",e.textContent=i,Ft("refs").append(e,document.createElement("br"))}addEventListener("keydown",i=>{Ft("sources").open||(i.key==="Escape"&&Kn(Ae==="below"||Ae==="look"&&ro?"journey":"front"),(i.key==="ArrowRight"||i.key==="ArrowLeft")&&sl(i.key==="ArrowLeft"?-1:1))});var yn=document.createElement("div");yn.id="canvasHost";var je,Me,io,si,tl,Gi,EA,In,dA,qn=!0,eE=[["\u53CC\u91CD\u57CE\u57A3","\u5916\u57CE\u5357\u5317\u957F\u7EA6 2187 \u7C73\uFF0C\u5185\u57CE\u5357\u5317\u957F\u7EA6 1355 \u7C73\u3002\u56FE\u4E2D\u6807\u51FA\u4E24\u91CD\u57CE\u57A3\u7684\u4E5D\u5904\u95E8\u5740\u30022025 \u5E74\u4E1C\u95E8\u533A\u65B0\u53D1\u73B0\u7684\u53E6\u4E00\u95E8\u9053\u5C1A\u672A\u5EFA\u5165\u3002","\u5916\u57CE  974 \xD7 2187 m",[0,0,258],[2530,2200,-1030]],["\u8986\u6597\u5C01\u571F","\u5C01\u571F\u5728\u5185\u57CE\u5357\u90E8\uFF0C\u8F6E\u5ED3\u8FD1\u65B9\u5F62\u3002\u6B64\u5904\u53D6\u73B0\u5B58\u5C3A\u5EA6\uFF0C\u79E6\u4EE3\u7684\u539F\u9AD8\u5C1A\u6709\u4E89\u8BAE\u3002","\u53C2\u8003\u9AD8\u5EA6  52.5 m",[0,24,0],[454,308,475]],["\u4E1C\u95E8\u4E09\u51FA\u9619","\u4ECE\u5916\u4E1C\u95E8\u8D70\u5411\u5185\u4E1C\u95E8\uFF0C\u9619\u53F0\u6309\u65E9\u671F\u4E09\u51FA\u9619\u8BF4\u63A8\u60F3\u3002\u65B0\u53D1\u6398\u5BF9\u5357\u4FA7\u9644\u5C5E\u5EFA\u7B51\u53E6\u6709\u5ECA\u5E91\u5F0F\u9AD8\u53F0\u7684\u89E3\u91CA\u3002","\u4E1C\u4FA7 \xB7 \u5185\u5916\u57CE\u4E4B\u95F4",[412,8,0],[130,65,-86]],["\u5BDD\u6BBF","\u5C01\u571F\u897F\u5317\u4FA7\u7684\u5BDD\u6BBF\u9057\u5740\u53EF\u89C1\u9AD8\u53F0\u548C\u56DE\u5ECA\u3002\u6728\u6784\u6BBF\u8EAB\u4E0E\u7070\u74E6\u5C4B\u9762\uFF0C\u662F\u5728\u57FA\u5740\u4E0A\u4F5C\u7684\u63A8\u60F3\u3002","\u53C2\u8003\u8303\u56F4  57 \xD7 62 m",[-128,1,251],[59,53,-74]],["\u5185\u57CE\u5317\u533A","\u5185\u57CE\u5317\u5899\u4E24\u95E8\u8DDD\u897F\u5317\u89D2\u7EA6 70 \u7C73\u548C 275 \u7C73\u3002\u897F\u95E8\u4E24\u9053\u5939\u53F0\uFF0C\u4E1C\u95E8\u4E00\u9053\u5317\u5BBD\u5357\u7A84\u3002","\u897F\u4FA7\u9662\u843D \xB7 \u4E1C\u4FA7\u5893\u533A",[12,-11,609],[247,695,-728]],["\u5317\u5899\u53CC\u95E8","\u4E24\u5904\u95E8\u5740\u5747\u6309\u52D8\u63A2\u8D44\u6599\u4FEE\u8BA2\uFF0C\u897F\u95E8\u4E2D\u592E\u592F\u53F0\u4E24\u4FA7\u5404\u6709\u4E00\u9053\u3002\u4E1C\u95E8\u5185\u7A84\u5916\u5BBD\u3002\u4E0A\u90E8\u5EFA\u7B51\u4ECD\u5C5E\u63A8\u60F3\u3002","\u4ECE\u897F\u5317\u89D2\u5411\u4E1C\u7EA6 70 m \u4E0E 275 m",[-96,-20,985],[9,226,-346]]],Su=i=>new W(i[0],i[1],-i[2]);function nE(){je=new sA({antialias:!0,alpha:!0,powerPreference:"high-performance"}),je.setPixelRatio(Math.min(devicePixelRatio,1.7)),je.shadowMap.enabled=!0,je.shadowMap.type=ca,je.shadowMap.autoUpdate=!1,yn.append(je.domElement),io=new an,si=new ye(36,1,1,18e3),Me=new uA(si,je.domElement),Me.enableDamping=!0,Me.dampingFactor=.16,Me.rotateSpeed=.64,Me.maxPolarAngle=1.42,Me.minPolarAngle=.03,Me.minDistance=30,Me.maxDistance=9500,Me.screenSpacePanning=!1,Me.addEventListener("change",()=>{qn=!0});let i=new xn(16774629,15196117,1.48);io.add(i),In=new nn(16773850,2.28),In.castShadow=!0,io.add(In,In.target),In.shadow.mapSize.set(4096,4096),In.shadow.bias=-45e-6,In.shadow.normalBias=.35,In.shadow.camera.near=15,In.shadow.camera.far=7200,tl=new an,Gi=new ye(70,1,.05,10),EA=new Zt(new en(2,96,64).scale(-1,1,1),new Ge({color:16777215})),tl.add(EA),sE(),Ru()}function el(){if(!je)return;let i=innerWidth,t=innerHeight;je.setPixelRatio(Math.min(devicePixelRatio,Ae==="journey"||Ae==="below"?1.32:1.7)),je.setSize(i,t,!1);for(let e of[Gi,si])e.aspect=i/t,e.updateProjectionMatrix();si.setViewOffset(i,t,i<=850?0:-.091*i,i<=850?-.078*t:0,i,t),Me.enabled=Ae==="model",qn=!0}addEventListener("resize",el);function Ru(){if(requestAnimationFrame(Ru),Ae==="below"){nr?.draw(performance.now());return}if(Ae==="journey"){gA?.draw(performance.now());return}if(Ae==="model"){if(Me.update(),!qn)return;si.near=Math.max(.25,Me.getDistance()*.008),si.updateProjectionMatrix(),Ft("north").style.transform="rotate("+Me.getAzimuthalAngle()+"rad)",je.render(io,si)}else if(Ae==="look"&&qn)Gi.rotation.order="YXZ",Gi.rotation.y=ol,Gi.rotation.x=BA,Gi.fov=ki,Gi.updateProjectionMatrix(),je.render(tl,Gi);else return;qn=!1}async function Uu(i){if(eo){let e=atob(eo[i]),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new Response(n)}let t=await fetch("media/"+i);if(!t.ok)throw new Error(i+" HTTP "+t.status);return t}async function er(i){let t=await Uu(i+".bin");return new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}async function iE(){Ft("loading").textContent="\u6B63\u5728\u51C6\u5907\u6B65\u884C\u8DEF\u7EBF\u2026",Ft("loading").hidden=!1,fA||(fA=(async()=>{let[,i,t,e,...n]=await Promise.all([Fu(),Uu("parts.json").then(s=>s.json()),er("detail"),er("walk"),er("pine"),er("elm"),er("red")]);return wu({geometry:Du,detail:t,parts:i,wood:n,grid:new Uint8Array(e),renderer:je,host:yn,active:()=>Ae==="journey",panorama:s=>{Hi=s,ro=!0,Kn("look")}})})());try{gA=await fA,Ae==="journey"&&(no!==null&&(gA.setStart(no),no=null),Ft("loading").hidden=!0)}catch(i){fA=null,console.error(i),Ae==="journey"&&(Ft("loading").hidden=!1,Ft("loading").textContent="\u6B65\u884C\u573A\u666F\u672A\u80FD\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u6B65\u884C\u6E38\u89C8\u300D\u3002")}}async function Fu(){dA||(dA=(async()=>{let i=await er("mesh"),t=new Float32Array(i),e=new Uint8Array(i),n=t.length/4,s=new Float32Array(n*3),r=new Uint8Array(n*3),o=Array.from({length:256},(A,c)=>Math.round(ne.colorSpaceToWorking(new Ot(c/255,0,0),Ie).r*255));for(let A=0;A<n;A++){let c=A*3,h=A*4;s[c]=t[h],s[c+1]=t[h+2],s[c+2]=-t[h+1];let p=h*4+12;r[c]=o[e[p]],r[c+1]=o[e[p+1]],r[c+2]=o[e[p+2]]}let a=new ie;a.setAttribute("position",new re(s,3)),a.setAttribute("color",new re(r,3,!0)),a.computeVertexNormals(),a.computeBoundingSphere(),Du=a;let l=new Zt(a,new Bn({vertexColors:!0,side:fe}));l.castShadow=l.receiveShadow=!0,io.add(l)})()),Ae==="model"&&(Ft("loading").textContent="\u6B63\u5728\u5C55\u5F00\u573A\u666F\u2026",Ft("loading").hidden=!1);try{await dA,Ae==="model"&&(oo(rr),Ft("loading").hidden=!0)}catch(i){if(dA=null,Ae!=="model")throw i;console.error(i),Ft("loading").textContent="\u6A21\u578B\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u4E09\u7EF4\u6C99\u76D8\u300D\u3002"}}function oo(i){rr=i,nl("places",i);let[t,e,n,s,r]=eE[i];Ft("chapter").textContent=sr(i+1)+"\u3000/\u300006",Ft("focus").textContent=t,Ft("story").textContent=e,Ft("measure").textContent=n,Me.reset(),Me.target.copy(Su(s)),si.position.copy(Me.target).addScaledVector(Su(r),Math.max(1,(i===0?1.35:1.05)/si.aspect)),Me.update();let o=[1820,510,206,155,626,200][i],a=In.shadow.camera;In.target.position.copy(Me.target),In.position.copy(Me.target).add(new W(2110,2150,1850)),a.left=a.bottom=-o,a.right=a.top=o,a.updateProjectionMatrix(),In.shadow.needsUpdate=!0,je.shadowMap.needsUpdate=!0,qn=!0}function Pu(i){si.position.sub(Me.target).multiplyScalar(i).add(Me.target),Me.update(),qn=!0}Ft("plus").onclick=()=>Pu(.74);Ft("minus").onclick=()=>Pu(1.36);Ft("reset").onclick=()=>oo(rr);[...Ft("places").children].forEach((i,t)=>i.onclick=()=>oo(t));var BA=.11,ol=0,ki=72,to=[];function Lu(){BA=.105,ol=Math.PI/2,ki=innerWidth<780?87:69,qn=!0}function al(i){if(Hi=i,nl("panos",Hi),Ft("pName").textContent=i?"\u5BDD\u6BBF\u524D\u5EAD":"\u4E1C\u9619\u4E4B\u95F4",Lu(),to[i])Ft("loading").hidden=!!to[i].image;else{Ft("loading").textContent="\u6B63\u5728\u52A0\u8F7D\u5168\u666F\u2026",Ft("loading").hidden=!1;let t=new Fr().load(CA("P"+sr(i+1)),()=>{Ae==="look"&&Hi===i&&(qn=!0,Ft("loading").hidden=!0)},void 0,()=>{to[i]=null,Ae==="look"&&Hi===i&&(Ft("loading").textContent="\u5168\u666F\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u673A\u4F4D\u3002")});t.colorSpace=Ie,t.anisotropy=6,to[i]=t}EA.material.map=to[i],EA.material.needsUpdate=!0}[...Ft("panos").children].forEach((i,t)=>i.onclick=()=>al(t));function sE(){let i=new Map,t=(s,r,o)=>Math.min(o,Math.max(r,s)),e,n=()=>{let[s,r]=i.values();return Math.hypot(s[0]-r[0],s[1]-r[1])};yn.onpointerdown=s=>{Ae==="look"&&(yn.setPointerCapture(s.pointerId),i.set(s.pointerId,[s.clientX,s.clientY]),i.size===2&&(e=n()))},yn.onpointermove=s=>{if(!i.has(s.pointerId)||Ae!=="look")return;let[r,o]=i.get(s.pointerId);if(i.set(s.pointerId,[s.clientX,s.clientY]),i.size===2){let a=n();ki=t(ki*e/Math.max(1,a),33,100),e=a}else ol+=(s.clientX-r)*ki*.017/innerHeight,BA=t(BA+(s.clientY-o)*ki*.017/innerHeight,-1.53,1.53);qn=!0},yn.onpointercancel=yn.onpointerup=s=>i.delete(s.pointerId),yn.onwheel=s=>{Ae==="look"&&(s.preventDefault(),ki=t(ki+s.deltaY*.055,33,100),qn=!0)},yn.ondblclick=()=>{Ae==="model"&&oo(rr),Ae==="look"&&Lu()}}function Nu(){let[i,t]=location.hash.slice(1).split("/");["tomb","pit","bronze"].includes(i)?rl(i,t==="overview"?1:t==="cutaway"?4:parseInt(t||"1")-1):i==="walk"?Kn("journey"):["model","look","album","front"].includes(i)?Kn(i):Kn("front")}Nu();addEventListener("hashchange",Nu);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
