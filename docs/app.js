(()=>{var zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ih=0,Ec=1,sh=2;var Bc=1,ma=2,ci=3,xi=0,Pe=1,pe=2,yi=0,is=1,Xr=2,Cc=3,xc=4,rh=5,Li=100,oh=101,ah=102,Ah=103,ch=104,lh=200,hh=201,uh=202,fh=203,Yo=204,Wo=205,dh=206,ph=207,gh=208,mh=209,Eh=210,Bh=211,Ch=212,xh=213,Mh=214,Ea=0,Ba=1,Ca=2,Mi=3,xa=4,Ma=5,_a=6,wa=7,ya=0,_h=1,wh=2,Ii=0,yh=1,Ih=2,vh=3,Ia=4,Sh=5,bh=6,Qh=7;var Mc=300,ls=301,hs=302,va=303,Sa=304,Jr=306,$e=1e3,Pi=1001,Xo=1002,Ve=1003,Th=1004;var Kr=1005;var Ue=1006,ba=1007;var mn=1008,_c=1008,ln=1009,wc=1010,yc=1011,Zs=1012,Qa=1013,li=1014,ei=1015,Sn=1016,Ta=1017,Da=1018,js=1020,Ic=35902,vc=35899,Sc=1021,bc=1022,nn=1023,Ls=1026,$s=1027,tr=1028,Ra=1029,Qc=1030,Ua=1031;var Fa=1033,qr=33776,Zr=33777,jr=33778,$r=33779,Pa=35840,La=35841,Na=35842,Oa=35843,Ga=36196,ka=37492,Ha=37496,za=37808,Va=37809,Ya=37810,Wa=37811,Xa=37812,Ja=37813,Ka=37814,qa=37815,Za=37816,ja=37817,$a=37818,tA=37819,eA=37820,nA=37821,iA=36492,sA=36494,rA=36495,oA=36283,aA=36284,AA=36285,cA=36286;var Tr=2300,Jo=2301,zo=2302,cc=2400,lc=2401,hc=2402;var Dh=3200,Rh=3201;var lA=0,Uh=1,vi="",Be="srgb",ss="srgb-linear",Dr="linear",he="srgb";var ns=7680;var uc=519,Fh=512,Ph=513,Lh=514,Tc=515,Nh=516,Oh=517,Gh=518,kh=519,fc=35044,Dc=35048;var Rc="300 es",Zn=2e3,Rr=2001;var ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tl=1234567,vr=Math.PI/180,Ns=180/Math.PI;function er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Uc(i,t){return(i%t+t)%t}function Bf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cf(i,t,e){return i!==t?(e-i)/(t-i):0}function Sr(i,t,e){return(1-e)*i+e*t}function xf(i,t,e,n){return Sr(i,t,1-Math.exp(-e*n))}function Mf(i,t=1){return t-Math.abs(Uc(i,t*2)-t)}function _f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function If(i,t){return i+Math.random()*(t-i)}function vf(i){return i*(.5-Math.random())}function Sf(i){i!==void 0&&(Tl=i);let t=Tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bf(i){return i*vr}function Qf(i){return i*Ns}function Tf(i){return(i&i-1)===0&&i!==0}function Df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),A=r((t+n)/2),l=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*h,c*d,a*A);break;case"YZY":i.set(c*d,a*l,c*h,a*A);break;case"ZXZ":i.set(c*h,c*d,a*l,a*A);break;case"XZX":i.set(a*l,c*g,c*u,a*A);break;case"YXY":i.set(c*u,a*l,c*g,a*A);break;case"ZYZ":i.set(c*g,c*u,a*l,a*A);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var to={DEG2RAD:vr,RAD2DEG:Ns,generateUUID:er,clamp:ee,euclideanModulo:Uc,mapLinear:Bf,inverseLerp:Cf,lerp:Sr,damp:xf,pingpong:Mf,smoothstep:_f,smootherstep:wf,randInt:yf,randFloat:If,randFloatSpread:vf,seededRandom:Sf,degToRad:bf,radToDeg:Qf,isPowerOfTwo:Tf,ceilPowerOfTwo:Df,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Uf,normalize:An,denormalize:Fs},Ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],A=n[s+1],l=n[s+2],h=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=A,t[e+2]=l,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=m;return}if(h!==m||c!==d||A!==u||l!==g){let f=1-a,p=c*d+A*u+l*g+h*m,I=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),b=Math.atan2(S,p*I);f=Math.sin(f*b)/S,a=Math.sin(a*b)/S}let B=a*I;if(c=c*f+d*B,A=A*f+u*B,l=l*f+g*B,h=h*f+m*B,f===1-a){let S=1/Math.sqrt(c*c+A*A+l*l+h*h);c*=S,A*=S,l*=S,h*=S}}t[e]=c,t[e+1]=A,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],A=n[s+2],l=n[s+3],h=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+l*h+c*u-A*d,t[e+1]=c*g+l*d+A*h-a*u,t[e+2]=A*g+l*u+a*d-c*h,t[e+3]=l*g-a*h-c*d-A*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,A=a(n/2),l=a(s/2),h=a(r/2),d=c(n/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*l*h+A*u*g,this._y=A*u*h-d*l*g,this._z=A*l*g+d*u*h,this._w=A*l*h-d*u*g;break;case"YXZ":this._x=d*l*h+A*u*g,this._y=A*u*h-d*l*g,this._z=A*l*g-d*u*h,this._w=A*l*h+d*u*g;break;case"ZXY":this._x=d*l*h-A*u*g,this._y=A*u*h+d*l*g,this._z=A*l*g+d*u*h,this._w=A*l*h-d*u*g;break;case"ZYX":this._x=d*l*h-A*u*g,this._y=A*u*h+d*l*g,this._z=A*l*g-d*u*h,this._w=A*l*h+d*u*g;break;case"YZX":this._x=d*l*h+A*u*g,this._y=A*u*h+d*l*g,this._z=A*l*g-d*u*h,this._w=A*l*h-d*u*g;break;case"XZY":this._x=d*l*h-A*u*g,this._y=A*u*h-d*l*g,this._z=A*l*g+d*u*h,this._w=A*l*h+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],A=e[2],l=e[6],h=e[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-c)*u,this._y=(r-A)*u,this._z=(o-s)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(l-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+A)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-A)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+l)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+A)/u,this._y=(c+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,A=e._z,l=e._w;return this._x=n*l+o*a+s*A-r*c,this._y=s*l+o*c+r*a-n*A,this._z=r*l+o*A+n*c-s*a,this._w=o*l-n*a-s*c-r*A,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let A=Math.sqrt(c),l=Math.atan2(A,a),h=Math.sin((1-e)*l)/A,d=Math.sin(e*l)/A;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,A=2*(o*s-a*n),l=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*A+o*h-a*l,this.y=n+c*l+a*A-r*h,this.z=s+c*h+r*l-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return LA.copy(this).projectOnVector(t),this.sub(LA)}reflect(t){return this.sub(LA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},LA=new X,Dl=new tn,te=class i{constructor(t,e,n,s,r,o,a,c,A){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,A)}set(t,e,n,s,r,o,a,c,A){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],A=n[1],l=n[4],h=n[7],d=n[2],u=n[5],g=n[8],m=s[0],f=s[3],p=s[6],I=s[1],v=s[4],B=s[7],S=s[2],b=s[5],G=s[8];return r[0]=o*m+a*I+c*S,r[3]=o*f+a*v+c*b,r[6]=o*p+a*B+c*G,r[1]=A*m+l*I+h*S,r[4]=A*f+l*v+h*b,r[7]=A*p+l*B+h*G,r[2]=d*m+u*I+g*S,r[5]=d*f+u*v+g*b,r[8]=d*p+u*B+g*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8];return e*o*l-e*a*A-n*r*l+n*a*c+s*r*A-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],h=l*o-a*A,d=a*c-l*r,u=A*r-o*c,g=e*h+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=h*m,t[1]=(s*A-l*n)*m,t[2]=(a*n-s*o)*m,t[3]=d*m,t[4]=(l*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=u*m,t[7]=(n*c-A*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),A=Math.sin(r);return this.set(n*c,n*A,-n*(c*o+A*a)+o+t,-s*A,s*c,-s*(-A*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(NA.makeScale(t,e)),this}rotate(t){return this.premultiply(NA.makeRotation(-t)),this}translate(t,e){return this.premultiply(NA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},NA=new te;function Fc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hh(){let i=Os("canvas");return i.style.display="block",i}var Rl={};function Gs(i){i in Rl||(Rl[i]=!0,console.warn(i))}function zh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ul=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){let i={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ss]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var se=Ff();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=Os("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pf=0,Ni=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(OA(s[o].image)):r.push(OA(s[o]))}else r=OA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function OA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lf=0,GA=new X,ke=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Ue,o=mn,a=nn,c=ln,A=i.DEFAULT_ANISOTROPY,l=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=er(),this.name="",this.source=new Ni(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(GA).x}get height(){return this.source.getSize(GA).y}get depth(){return this.source.getSize(GA).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $e:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $e:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Mc;ke.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,A=c[0],l=c[4],h=c[8],d=c[1],u=c[5],g=c[9],m=c[2],f=c[6],p=c[10];if(Math.abs(l-d)<.01&&Math.abs(h-m)<.01&&Math.abs(g-f)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+m)<.1&&Math.abs(g+f)<.1&&Math.abs(A+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(A+1)/2,B=(u+1)/2,S=(p+1)/2,b=(l+d)/4,G=(h+m)/4,Y=(g+f)/4;return v>B&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=G/n):B>S?B<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(B),n=b/s,r=Y/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=G/r,s=Y/r),this.set(n,s,r,e),this}let I=Math.sqrt((f-g)*(f-g)+(h-m)*(h-m)+(d-l)*(d-l));return Math.abs(I)<.001&&(I=1),this.x=(f-g)/I,this.y=(h-m)/I,this.z=(d-l)/I,this.w=Math.acos((A+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ke(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ni(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Mo.subVectors(this.max,Cr),Ms.subVectors(t.a,Cr),_s.subVectors(t.b,Cr),ws.subVectors(t.c,Cr),bi.subVectors(_s,Ms),Qi.subVectors(ws,_s),ji.subVectors(Ms,ws);let e=[0,-bi.z,bi.y,0,-Qi.z,Qi.y,0,-ji.z,ji.y,bi.z,0,-bi.x,Qi.z,0,-Qi.x,ji.z,0,-ji.x,-bi.y,bi.x,0,-Qi.y,Qi.x,0,-ji.y,ji.x,0];return!kA(e,Ms,_s,ws,Mo)||(e=[1,0,0,0,1,0,0,0,1],!kA(e,Ms,_s,ws,Mo))?!1:(_o.crossVectors(bi,Qi),e=[_o.x,_o.y,_o.z],kA(e,Ms,_s,ws,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new X,new X,new X,new X,new X,new X,new X,new X],Jn=new X,xo=new On,Ms=new X,_s=new X,ws=new X,bi=new X,Qi=new X,ji=new X,Cr=new X,Mo=new X,_o=new X,$i=new X;function kA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),A=e.dot($i),l=n.dot($i);if(Math.max(-Math.max(c,A,l),Math.min(c,A,l))>a)return!1}return!0}var Nf=new On,xr=new X,HA=new X,wn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(HA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(HA)),this.expandByPoint(xr.copy(t.center).sub(HA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gi=new X,zA=new X,wo=new X,Ti=new X,VA=new X,yo=new X,YA=new X,rs=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zA.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(zA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=Ti.dot(this.direction),c=-Ti.dot(wo),A=Ti.lengthSq(),l=Math.abs(1-o*o),h,d,u,g;if(l>0)if(h=o*c-a,d=o*a-c,g=r*l,h>=0)if(d>=-g)if(d<=g){let m=1/l;h*=m,d*=m,u=h*(h+o*d+2*a)+d*(o*h+d+2*c)+A}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+A;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+A;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+A):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+A):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+A);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zA).addScaledVector(wo,d),u}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,A=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return A>=0?(n=(t.min.x-d.x)*A,s=(t.max.x-d.x)*A):(n=(t.max.x-d.x)*A,s=(t.min.x-d.x)*A),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){VA.subVectors(e,t),yo.subVectors(n,t),YA.crossVectors(VA,yo);let o=this.direction.dot(YA),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);let c=a*this.direction.dot(yo.crossVectors(Ti,yo));if(c<0)return null;let A=a*this.direction.dot(VA.cross(Ti));if(A<0||c+A>o)return null;let l=-a*Ti.dot(YA);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,c,A,l,h,d,u,g,m,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,A,l,h,d,u,g,m,f)}set(t,e,n,s,r,o,a,c,A,l,h,d,u,g,m,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=A,p[6]=l,p[10]=h,p[14]=d,p[3]=u,p[7]=g,p[11]=m,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),A=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*l,u=o*h,g=a*l,m=a*h;e[0]=c*l,e[4]=-c*h,e[8]=A,e[1]=u+g*A,e[5]=d-m*A,e[9]=-a*c,e[2]=m-d*A,e[6]=g+u*A,e[10]=o*c}else if(t.order==="YXZ"){let d=c*l,u=c*h,g=A*l,m=A*h;e[0]=d+m*a,e[4]=g*a-u,e[8]=o*A,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=u*a-g,e[6]=m+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*l,u=c*h,g=A*l,m=A*h;e[0]=d-m*a,e[4]=-o*h,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*l,e[9]=m-d*a,e[2]=-o*A,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*l,u=o*h,g=a*l,m=a*h;e[0]=c*l,e[4]=g*A-u,e[8]=d*A+m,e[1]=c*h,e[5]=m*A+d,e[9]=u*A-g,e[2]=-A,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*A,g=a*c,m=a*A;e[0]=c*l,e[4]=m-d*h,e[8]=g*h+u,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-A*l,e[6]=u*h+g,e[10]=d-m*h}else if(t.order==="XZY"){let d=o*c,u=o*A,g=a*c,m=a*A;e[0]=c*l,e[4]=-h,e[8]=A*l,e[1]=d*h+m,e[5]=o*l,e[9]=u*h-g,e[2]=g*h-u,e[6]=a*l,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Of,t,Gf)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Di.crossVectors(n,Mn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Di.crossVectors(n,Mn)),Di.normalize(),Io.crossVectors(Mn,Di),s[0]=Di.x,s[4]=Io.x,s[8]=Mn.x,s[1]=Di.y,s[5]=Io.y,s[9]=Mn.y,s[2]=Di.z,s[6]=Io.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],A=n[12],l=n[1],h=n[5],d=n[9],u=n[13],g=n[2],m=n[6],f=n[10],p=n[14],I=n[3],v=n[7],B=n[11],S=n[15],b=s[0],G=s[4],Y=s[8],M=s[12],_=s[1],T=s[5],R=s[9],W=s[13],P=s[2],J=s[6],$=s[10],At=s[14],Z=s[3],dt=s[7],et=s[11],st=s[15];return r[0]=o*b+a*_+c*P+A*Z,r[4]=o*G+a*T+c*J+A*dt,r[8]=o*Y+a*R+c*$+A*et,r[12]=o*M+a*W+c*At+A*st,r[1]=l*b+h*_+d*P+u*Z,r[5]=l*G+h*T+d*J+u*dt,r[9]=l*Y+h*R+d*$+u*et,r[13]=l*M+h*W+d*At+u*st,r[2]=g*b+m*_+f*P+p*Z,r[6]=g*G+m*T+f*J+p*dt,r[10]=g*Y+m*R+f*$+p*et,r[14]=g*M+m*W+f*At+p*st,r[3]=I*b+v*_+B*P+S*Z,r[7]=I*G+v*T+B*J+S*dt,r[11]=I*Y+v*R+B*$+S*et,r[15]=I*M+v*W+B*At+S*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],A=t[13],l=t[2],h=t[6],d=t[10],u=t[14],g=t[3],m=t[7],f=t[11],p=t[15];return g*(+r*c*h-s*A*h-r*a*d+n*A*d+s*a*u-n*c*u)+m*(+e*c*u-e*A*d+r*o*d-s*o*u+s*A*l-r*c*l)+f*(+e*A*h-e*a*u-r*o*h+n*o*u+r*a*l-n*A*l)+p*(-s*a*l-e*c*h+e*a*d+s*o*h-n*o*d+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],h=t[9],d=t[10],u=t[11],g=t[12],m=t[13],f=t[14],p=t[15],I=h*f*A-m*d*A+m*c*u-a*f*u-h*c*p+a*d*p,v=g*d*A-l*f*A-g*c*u+o*f*u+l*c*p-o*d*p,B=l*m*A-g*h*A+g*a*u-o*m*u-l*a*p+o*h*p,S=g*h*c-l*m*c-g*a*d+o*m*d+l*a*f-o*h*f,b=e*I+n*v+s*B+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/b;return t[0]=I*G,t[1]=(m*d*r-h*f*r-m*s*u+n*f*u+h*s*p-n*d*p)*G,t[2]=(a*f*r-m*c*r+m*s*A-n*f*A-a*s*p+n*c*p)*G,t[3]=(h*c*r-a*d*r-h*s*A+n*d*A+a*s*u-n*c*u)*G,t[4]=v*G,t[5]=(l*f*r-g*d*r+g*s*u-e*f*u-l*s*p+e*d*p)*G,t[6]=(g*c*r-o*f*r-g*s*A+e*f*A+o*s*p-e*c*p)*G,t[7]=(o*d*r-l*c*r+l*s*A-e*d*A-o*s*u+e*c*u)*G,t[8]=B*G,t[9]=(g*h*r-l*m*r-g*n*u+e*m*u+l*n*p-e*h*p)*G,t[10]=(o*m*r-g*a*r+g*n*A-e*m*A-o*n*p+e*a*p)*G,t[11]=(l*a*r-o*h*r-l*n*A+e*h*A+o*n*u-e*a*u)*G,t[12]=S*G,t[13]=(l*m*s-g*h*s+g*n*d-e*m*d-l*n*f+e*h*f)*G,t[14]=(g*a*s-o*m*s-g*n*c+e*m*c+o*n*f-e*a*f)*G,t[15]=(o*h*s-l*a*s+l*n*c-e*h*c-o*n*d+e*a*d)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,A=r*o,l=r*a;return this.set(A*o+n,A*a-s*c,A*c+s*a,0,A*a+s*c,l*a+n,l*c-s*o,0,A*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,A=r+r,l=o+o,h=a+a,d=r*A,u=r*l,g=r*h,m=o*l,f=o*h,p=a*h,I=c*A,v=c*l,B=c*h,S=n.x,b=n.y,G=n.z;return s[0]=(1-(m+p))*S,s[1]=(u+B)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(u-B)*b,s[5]=(1-(d+p))*b,s[6]=(f+I)*b,s[7]=0,s[8]=(g+v)*G,s[9]=(f-I)*G,s[10]=(1-(d+m))*G,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let A=1/r,l=1/o,h=1/a;return Kn.elements[0]*=A,Kn.elements[1]*=A,Kn.elements[2]*=A,Kn.elements[4]*=l,Kn.elements[5]*=l,Kn.elements[6]*=l,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zn,c=!1){let A=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,m;if(c)g=r/(o-r),m=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Rr)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=d,A[12]=0,A[1]=0,A[5]=h,A[9]=u,A[13]=0,A[2]=0,A[6]=0,A[10]=g,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,c=!1){let A=this.elements,l=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,m;if(c)g=1/(o-r),m=o/(o-r);else if(a===Zn)g=-2/(o-r),m=-(o+r)/(o-r);else if(a===Rr)g=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=0,A[12]=d,A[1]=0,A[5]=h,A[9]=0,A[13]=u,A[2]=0,A[6]=0,A[10]=g,A[14]=m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new X,Kn=new ae,Of=new X(0,0,0),Gf=new X(1,1,1),Di=new X,Io=new X,Mn=new X,Pl=new ae,Ll=new tn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],A=s[5],l=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,A),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,A)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,A),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kf=0,Nl=new X,Is=new tn,mi=new ae,vo=new X,Mr=new X,Hf=new X,zf=new tn,Ol=new X(1,0,0),Gl=new X(0,1,0),kl=new X(0,0,1),Hl={type:"added"},Vf={type:"removed"},vs={type:"childadded",child:null},WA={type:"childremoved",child:null},Ee=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Gn,n=new tn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new te}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Mr,vo,this.up):mi.lookAt(vo,Mr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(mi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vf),WA.child=t,this.dispatchEvent(WA),WA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let A=0,l=c.length;A<l;A++){let h=c[A];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,A=this.material.length;c<A;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),A=o(t.textures),l=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),A.length>0&&(n.textures=A),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let A in a){let l=a[A];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new X(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new X,Ei=new X,XA=new X,Bi=new X,Ss=new X,bs=new X,zl=new X,JA=new X,KA=new X,qA=new X,ZA=new oe,jA=new oe,$A=new oe,Fi=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),Ei.subVectors(n,e),XA.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(Ei),c=qn.dot(XA),A=Ei.dot(Ei),l=Ei.dot(XA),h=o*A-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(A*c-a*l)*d,g=(o*l-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ZA.setScalar(0),jA.setScalar(0),$A.setScalar(0),ZA.fromBufferAttribute(t,e),jA.fromBufferAttribute(t,n),$A.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ZA,r.x),o.addScaledVector(jA,r.y),o.addScaledVector($A,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),Ei.subVectors(t,e),qn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),qn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),bs.subVectors(r,n),JA.subVectors(t,n);let c=Ss.dot(JA),A=bs.dot(JA);if(c<=0&&A<=0)return e.copy(n);KA.subVectors(t,s);let l=Ss.dot(KA),h=bs.dot(KA);if(l>=0&&h<=l)return e.copy(s);let d=c*h-l*A;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(Ss,o);qA.subVectors(t,r);let u=Ss.dot(qA),g=bs.dot(qA);if(g>=0&&u<=g)return e.copy(r);let m=u*A-c*g;if(m<=0&&A>=0&&g<=0)return a=A/(A-g),e.copy(n).addScaledVector(bs,a);let f=l*g-u*h;if(f<=0&&h-l>=0&&u-g>=0)return zl.subVectors(r,s),a=(h-l)/(h-l+(u-g)),e.copy(s).addScaledVector(zl,a);let p=1/(f+m+d);return o=m*p,a=d*p,e.copy(n).addScaledVector(Ss,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},So={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Uc(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tc(o,r,t+1/3),this.g=tc(o,r,t),this.b=tc(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return se.workingToColorSpace(je.copy(this),t),Math.round(ee(je.r*255,0,255))*65536+Math.round(ee(je.g*255,0,255))*256+Math.round(ee(je.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,A,l=(a+o)/2;if(a===o)c=0,A=0;else{let h=o-a;switch(A=l<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=A,t.l=l,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Be){se.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(So);let n=Sr(Ri.h,So.h,e),s=Sr(Ri.s,So.s,e),r=Sr(Ri.l,So.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Gt;Gt.NAMES=Vh;var Yf=0,Ai=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=er(),this.name="",this.type="Material",this.blending=is,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=Wo,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ye=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new X,bo=new Ft,Wf=0,ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),s=An(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),s=An(s,this.array),r=An(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}};var Pr=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xf=0,Nn=new ae,ec=new Ee,Qs=new X,_n=new On,_r=new On,Ge=new X,ne=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fc(t)?Lr:Pr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(_n.min,_r.min),_n.expandByPoint(Ge),Ge.addVectors(_n.max,_r.max),_n.expandByPoint(Ge)):(_n.expandByPoint(_r.min),_n.expandByPoint(_r.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let A=0,l=a.count;A<l;A++)Ge.fromBufferAttribute(a,A),c&&(Qs.fromBufferAttribute(t,A),Ge.add(Qs)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let Y=0;Y<n.count;Y++)a[Y]=new X,c[Y]=new X;let A=new X,l=new X,h=new X,d=new Ft,u=new Ft,g=new Ft,m=new X,f=new X;function p(Y,M,_){A.fromBufferAttribute(n,Y),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),d.fromBufferAttribute(r,Y),u.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),l.sub(A),h.sub(A),u.sub(d),g.sub(d);let T=1/(u.x*g.y-g.x*u.y);isFinite(T)&&(m.copy(l).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(T),f.copy(h).multiplyScalar(u.x).addScaledVector(l,-g.x).multiplyScalar(T),a[Y].add(m),a[M].add(m),a[_].add(m),c[Y].add(f),c[M].add(f),c[_].add(f))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let Y=0,M=I.length;Y<M;++Y){let _=I[Y],T=_.start,R=_.count;for(let W=T,P=T+R;W<P;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let v=new X,B=new X,S=new X,b=new X;function G(Y){S.fromBufferAttribute(s,Y),b.copy(S);let M=a[Y];v.copy(M),v.sub(S.multiplyScalar(S.dot(M))).normalize(),B.crossVectors(b,M);let T=B.dot(c[Y])<0?-1:1;o.setXYZW(Y,v.x,v.y,v.z,T)}for(let Y=0,M=I.length;Y<M;++Y){let _=I[Y],T=_.start,R=_.count;for(let W=T,P=T+R;W<P;W+=3)G(t.getX(W+0)),G(t.getX(W+1)),G(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,A=new X,l=new X,h=new X;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),m=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,f),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),A.fromBufferAttribute(n,f),a.add(l),c.add(l),A.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(f,A.x,A.y,A.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let A=a.array,l=a.itemSize,h=a.normalized,d=new A.constructor(c.length*l),u=0,g=0;for(let m=0,f=c.length;m<f;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*l;for(let p=0;p<l;p++)d[g++]=A[u++]}return new ie(d,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],A=t(c,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let c=[],A=r[a];for(let l=0,h=A.length;l<h;l++){let d=A[l],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let A in c)c[A]!==void 0&&(t[A]=c[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let A=n[c];t.data.attributes[c]=A.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let A=this.morphAttributes[c],l=[];for(let h=0,d=A.length;h<d;h++){let u=A[h];l.push(u.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let l=s[A];this.setAttribute(A,l.clone(e))}let r=t.morphAttributes;for(let A in r){let l=[],h=r[A];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(e));this.morphAttributes[A]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,l=o.length;A<l;A++){let h=o[A];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=new ae,ts=new rs,Qo=new wn,Yl=new X,To=new X,Do=new X,Ro=new X,nc=new X,Uo=new X,Wl=new X,Fo=new X,qt=class extends Ee{constructor(t=new ne,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let c=0,A=r.length;c<A;c++){let l=a[c],h=r[c];l!==0&&(nc.fromBufferAttribute(h,t),o?Uo.addScaledVector(nc,l):Uo.addScaledVector(nc.sub(e),l))}e.add(Uo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Qo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Qo,Yl)===null||ts.origin.distanceToSquared(Yl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,A=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=d.length;g<m;g++){let f=d[g],p=o[f.materialIndex],I=Math.max(f.start,u.start),v=Math.min(a.count,Math.min(f.start+f.count,u.start+u.count));for(let B=I,S=v;B<S;B+=3){let b=a.getX(B),G=a.getX(B+1),Y=a.getX(B+2);s=Po(this,p,t,n,A,l,h,b,G,Y),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let f=g,p=m;f<p;f+=3){let I=a.getX(f),v=a.getX(f+1),B=a.getX(f+2);s=Po(this,o,t,n,A,l,h,I,v,B),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,m=d.length;g<m;g++){let f=d[g],p=o[f.materialIndex],I=Math.max(f.start,u.start),v=Math.min(c.count,Math.min(f.start+f.count,u.start+u.count));for(let B=I,S=v;B<S;B+=3){let b=B,G=B+1,Y=B+2;s=Po(this,p,t,n,A,l,h,b,G,Y),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let f=g,p=m;f<p;f+=3){let I=f,v=f+1,B=f+2;s=Po(this,o,t,n,A,l,h,I,v,B),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Jf(i,t,e,n,s,r,o,a){let c;if(t.side===Pe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===xi,a),c===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(Fo);return A<e.near||A>e.far?null:{distance:A,point:Fo.clone(),object:i}}function Po(i,t,e,n,s,r,o,a,c,A){i.getVertexPosition(a,To),i.getVertexPosition(c,Do),i.getVertexPosition(A,Ro);let l=Jf(i,t,e,n,To,Do,Ro,Wl);if(l){let h=new X;Fi.getBarycoord(Wl,To,Do,Ro,h),s&&(l.uv=Fi.getInterpolatedAttribute(s,a,c,A,h,new Ft)),r&&(l.uv1=Fi.getInterpolatedAttribute(r,a,c,A,h,new Ft)),o&&(l.normal=Fi.getInterpolatedAttribute(o,a,c,A,h,new X),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:A,normal:new X,materialIndex:0};Fi.getNormal(To,Do,Ro,d.normal),l.face=d,l.barycoord=h}return l}var We=class i extends ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],A=[],l=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(A,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(h,2));function g(m,f,p,I,v,B,S,b,G,Y,M){let _=B/G,T=S/Y,R=B/2,W=S/2,P=b/2,J=G+1,$=Y+1,At=0,Z=0,dt=new X;for(let et=0;et<$;et++){let st=et*T-W;for(let ut=0;ut<J;ut++){let mt=ut*_-R;dt[m]=mt*I,dt[f]=st*v,dt[p]=P,A.push(dt.x,dt.y,dt.z),dt[m]=0,dt[f]=0,dt[p]=b>0?1:-1,l.push(dt.x,dt.y,dt.z),h.push(ut/G),h.push(1-et/Y),At+=1}}for(let et=0;et<Y;et++)for(let st=0;st<G;st++){let ut=d+st+J*et,mt=d+st+J*(et+1),It=d+(st+1)+J*(et+1),St=d+(st+1)+J*et;c.push(ut,mt,St),c.push(mt,It,St),Z+=6}a.addGroup(u,Z,M),u+=Z,d+=At}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function Kf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var hA={clone:us,merge:sn},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Nr=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new X,Xl=new Ft,Jl=new Ft,Ce=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Xl,Jl),e.subVectors(Jl,Xl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/A,s*=o.width/c,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,Ds=1,ks=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Ts,Ds,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Ts,Ds,t,e);r.layers=this.layers,this.add(r);let o=new Ce(Ts,Ds,t,e);o.layers=this.layers,this.add(o);let a=new Ce(Ts,Ds,t,e);a.layers=this.layers,this.add(a);let c=new Ce(Ts,Ds,t,e);c.layers=this.layers,this.add(c);let A=new Ce(Ts,Ds,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let A of e)this.remove(A);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,A,l]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,A),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(h,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Or=class extends ke{constructor(t=[],e=ls,n,s,r,o,a,c,A,l){super(t,e,n,s,r,o,a,c,A,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hs=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:yi});r.uniforms.tEquirect.value=e;let o=new qt(s,r),a=e.minFilter;return e.minFilter===mn&&(e.minFilter=Ue),new ks(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dn=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let m of t.hand.values()){let f=e.getJointPose(m,n),p=this._getHandJoint(A,m);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let l=A.joints["index-finger-tip"],h=A.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=.02,g=.005;A.inputState.pinching&&d>u+g?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&d<=u-g&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_i=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pn=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var kn=class extends ke{constructor(t=null,e=1,n=1,s,r,o,a,c,A=Ve,l=Ve,h,d){super(null,o,a,c,A,l,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new ae,Kl=new ae,Lo=[],ql=new On,$f=new ae,wr=new qt,yr=new wn,gn=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$f)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),ql.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(ql)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),yr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Kl.multiplyMatrices(n,Rs),wr.matrixWorld=Kl,wr.raycast(t,Lo);for(let o=0,a=Lo.length;o<a;o++){let c=Lo[o];c.instanceId=r,c.object=this,e.push(c)}Lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(s*this.count),s,this.count,tr,ei));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ic=new X,td=new X,ed=new te,fn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ed.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new wn,nd=new Ft(.5,.5),No=new X,Ys=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],A=r[3],l=r[4],h=r[5],d=r[6],u=r[7],g=r[8],m=r[9],f=r[10],p=r[11],I=r[12],v=r[13],B=r[14],S=r[15];if(s[0].setComponents(A-o,u-l,p-g,S-I).normalize(),s[1].setComponents(A+o,u+l,p+g,S+I).normalize(),s[2].setComponents(A+a,u+h,p+m,S+v).normalize(),s[3].setComponents(A-a,u-h,p-m,S-v).normalize(),n)s[4].setComponents(c,d,f,B).normalize(),s[5].setComponents(A-c,u-d,p-f,S-B).normalize();else if(s[4].setComponents(A-c,u-d,p-f,S-B).normalize(),e===Zn)s[5].setComponents(A+c,u+d,p+f,S+B).normalize();else if(e===Rr)s[5].setComponents(c,d,f,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=nd.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ws=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zl=new ae,dc=new rs,Oo=new wn,Go=new X,Gr=class extends Ee{constructor(t=new ne,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;Zl.copy(s).invert(),dc.copy(t.ray).applyMatrix4(Zl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,A=n.index,h=n.attributes.position;if(A!==null){let d=Math.max(0,o.start),u=Math.min(A.count,o.start+o.count);for(let g=d,m=u;g<m;g++){let f=A.getX(g);Go.fromBufferAttribute(h,f),jl(Go,f,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let g=d,m=u;g<m;g++)Go.fromBufferAttribute(h,g),jl(Go,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jl(i,t,e,n,s,r,o){let a=dc.distanceSqToPoint(i);if(a<e){let c=new X;dc.closestPointToPoint(i,c),c.applyMatrix4(n);let A=s.ray.origin.distanceTo(c);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jn=class extends ke{constructor(t,e,n,s,r,o,a,c,A){super(t,e,n,s,r,o,a,c,A),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends ke{constructor(t,e,n=li,s,r,o,a=Ve,c=Ve,A,l=Ls,h=1){if(l!==Ls&&l!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,c,l,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ni(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kr=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wi=class i extends ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let A=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],d=[],u=[],g=0,m=[],f=n/2,p=0;I(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(u,2));function I(){let B=new X,S=new X,b=0,G=(e-t)/n;for(let Y=0;Y<=r;Y++){let M=[],_=Y/r,T=_*(e-t)+t;for(let R=0;R<=s;R++){let W=R/s,P=W*c+a,J=Math.sin(P),$=Math.cos(P);S.x=T*J,S.y=-_*n+f,S.z=T*$,h.push(S.x,S.y,S.z),B.set(J,G,$).normalize(),d.push(B.x,B.y,B.z),u.push(W,1-_),M.push(g++)}m.push(M)}for(let Y=0;Y<s;Y++)for(let M=0;M<r;M++){let _=m[M][Y],T=m[M+1][Y],R=m[M+1][Y+1],W=m[M][Y+1];(t>0||M!==0)&&(l.push(_,T,W),b+=3),(e>0||M!==r-1)&&(l.push(T,R,W),b+=3)}A.addGroup(p,b,0),p+=b}function v(B){let S=g,b=new Ft,G=new X,Y=0,M=B===!0?t:e,_=B===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,f*_,0),d.push(0,_,0),u.push(.5,.5),g++;let T=g;for(let R=0;R<=s;R++){let P=R/s*c+a,J=Math.cos(P),$=Math.sin(P);G.x=M*$,G.y=f*_,G.z=M*J,h.push(G.x,G.y,G.z),d.push(0,_,0),b.x=J*.5+.5,b.y=$*.5*_+.5,u.push(b.x,b.y),g++}for(let R=0;R<s;R++){let W=S+R,P=T+R;B===!0?l.push(P,P+1,W):l.push(P+1,P,W),Y+=3}A.addGroup(p,Y,B===!0?1:2),p+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,A;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],d=n[s+1]-l,u=(o-l)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ft:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,c=new ae;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let A=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=A&&(A=l,n.set(1,0,0)),h<=A&&(A=h,n.set(0,1,0)),d<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Hr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,u=A-this.aY;c=d*l-u*h+this.aX,A=d*h+u*l+this.aY}return n.set(c,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jo=class extends Hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,A){s(o,a,A*(a-r),A*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,A,l,h){let d=(o-r)/A-(a-r)/(A+l)+(a-o)/l,u=(a-o)/l-(c-o)/(l+h)+(c-a)/h;d*=l,u*=l,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ko=new X,sc=new Lc,rc=new Lc,oc=new Lc,yn=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let A,l;this.closed||a>0?A=s[(a-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),A=ko);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(A.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u),f=Math.pow(d.distanceToSquared(l),u);m<1e-4&&(m=1),g<1e-4&&(g=m),f<1e-4&&(f=m),sc.initNonuniformCatmullRom(A.x,h.x,d.x,l.x,g,m,f),rc.initNonuniformCatmullRom(A.y,h.y,d.y,l.y,g,m,f),oc.initNonuniformCatmullRom(A.z,h.z,d.z,l.z,g,m,f)}else this.curveType==="catmullrom"&&(sc.initCatmullRom(A.x,h.x,d.x,l.x,this.tension),rc.initCatmullRom(A.y,h.y,d.y,l.y,this.tension),oc.initCatmullRom(A.z,h.z,d.z,l.z,this.tension));return n.set(sc.calc(c),rc.calc(c),oc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $l(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function id(i,t){let e=1-i;return e*e*t}function sd(i,t){return 2*(1-i)*i*t}function rd(i,t){return i*i*t}function br(i,t,e,n){return id(i,t)+sd(i,e)+rd(i,n)}function od(i,t){let e=1-i;return e*e*e*t}function ad(i,t){let e=1-i;return 3*e*e*i*t}function Ad(i,t){return 3*(1-i)*i*i*t}function cd(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return od(i,t)+ad(i,e)+Ad(i,n)+cd(i,s)}var $o=class extends Hn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Hn{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y),Qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends Hn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Hn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Hn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Hn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],A=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set($l(a,c.x,A.x,l.x,h.x),$l(a,c.y,A.y,l.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},ld=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:yn,CubicBezierCurve:$o,CubicBezierCurve3:ta,EllipseCurve:Hr,LineCurve:ea,LineCurve3:na,QuadraticBezierCurve:ia,QuadraticBezierCurve3:zr,SplineCurve:sa});var Oi=class i extends ne{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],A=[],l=1/e,h=new X,d=new Ft,u=new X,g=new X,m=new X,f=0,p=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:f=t[I+1].x-t[I].x,p=t[I+1].y-t[I].y,u.x=p*1,u.y=-f,u.z=p*0,m.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:f=t[I+1].x-t[I].x,p=t[I+1].y-t[I].y,u.x=p*1,u.y=-f,u.z=p*0,g.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),c.push(u.x,u.y,u.z),m.copy(g)}for(let I=0;I<=e;I++){let v=n+I*l*s,B=Math.sin(v),S=Math.cos(v);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*B,h.y=t[b].y,h.z=t[b].x*S,o.push(h.x,h.y,h.z),d.x=I/e,d.y=b/(t.length-1),a.push(d.x,d.y);let G=c[3*b+0]*B,Y=c[3*b+1],M=c[3*b+0]*S;A.push(G,Y,M)}}for(let I=0;I<e;I++)for(let v=0;v<t.length-1;v++){let B=v+I*t.length,S=B,b=B+t.length,G=B+t.length+1,Y=B+1;r.push(S,b,Y),r.push(G,Y,b)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Re=class i extends ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),A=a+1,l=c+1,h=t/a,d=e/c,u=[],g=[],m=[],f=[];for(let p=0;p<l;p++){let I=p*d-o;for(let v=0;v<A;v++){let B=v*h-r;g.push(B,-I,0),m.push(0,0,1),f.push(v/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let I=0;I<a;I++){let v=I+A*p,B=I+A*(p+1),S=I+1+A*(p+1),b=I+1+A*p;u.push(v,B,b),u.push(B,S,b)}this.setIndex(u),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fe=class i extends ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),A=0,l=[],h=new X,d=new X,u=[],g=[],m=[],f=[];for(let p=0;p<=n;p++){let I=[],v=p/n,B=0;p===0&&o===0?B=.5/e:p===n&&c===Math.PI&&(B=-.5/e);for(let S=0;S<=e;S++){let b=S/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),f.push(b+B,1-v),I.push(A++)}l.push(I)}for(let p=0;p<n;p++)for(let I=0;I<e;I++){let v=l[p][I+1],B=l[p][I],S=l[p+1][I],b=l[p+1][I+1];(p!==0||o>0)&&u.push(v,B,b),(p!==n-1||c<Math.PI)&&u.push(B,S,b)}this.setIndex(u),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(m,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $n=class i extends ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],A=[],l=new X,h=new X,d=new X;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let m=g/s*r,f=u/n*Math.PI*2;h.x=(t+e*Math.cos(f))*Math.cos(m),h.y=(t+e*Math.cos(f))*Math.sin(m),h.z=e*Math.sin(f),a.push(h.x,h.y,h.z),l.x=t*Math.cos(m),l.y=t*Math.sin(m),d.subVectors(h,l).normalize(),c.push(d.x,d.y,d.z),A.push(g/s),A.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let m=(s+1)*u+g-1,f=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,I=(s+1)*u+g;o.push(m,f,I),o.push(f,p,I)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var as=class i extends ne{constructor(t=new zr(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,c=new X,A=new Ft,l=new X,h=[],d=[],u=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(u,2));function m(){for(let v=0;v<e;v++)f(v);f(r===!1?e:0),I(),p()}function f(v){l=t.getPointAt(v/e,l);let B=o.normals[v],S=o.binormals[v];for(let b=0;b<=s;b++){let G=b/s*Math.PI*2,Y=Math.sin(G),M=-Math.cos(G);c.x=M*B.x+Y*S.x,c.y=M*B.y+Y*S.y,c.z=M*B.z+Y*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let B=1;B<=s;B++){let S=(s+1)*(v-1)+(B-1),b=(s+1)*v+(B-1),G=(s+1)*v+B,Y=(s+1)*(v-1)+B;g.push(S,b,Y),g.push(b,G,Y)}}function I(){for(let v=0;v<=e;v++)for(let B=0;B<=s;B++)A.x=v/e,A.y=B/s,u.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ld[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var zn=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lA,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ti=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lA,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ra=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oa=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ho(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},aa=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lc:r=t,a=2*e-n;break;case hc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lc:o=t,c=2*n-e;break;case hc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let A=(n-e)*.5,l=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),m=g*g,f=m*g,p=-d*f+2*d*m-d*g,I=(1+d)*f+(-1.5-2*d)*m+(-.5+d)*g+1,v=(-1-u)*f+(1.5+u)*m+.5*g,B=u*f-u*m;for(let S=0;S!==a;++S)r[S]=p*o[l+S]+I*o[A+S]+v*o[c+S]+B*o[h+S];return r}},Aa=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=(n-e)/(s-e),h=1-l;for(let d=0;d!==a;++d)r[d]=o[A+d]*h+o[c+d]*l;return r}},ca=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&hd(s))for(let a=0,c=s.length;a!==c;++a){let A=s[a];if(isNaN(A)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,A=t[a],l=t[a+1];if(A!==l&&(a!==1||A!==t[0]))if(s)c=!0;else{let h=a*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let m=e[h+g];if(m!==e[d+g]||m!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,A=0;A!==n;++A)e[c+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Jo;var Gi=class extends In{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Tr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};la.prototype.ValueTypeName="color";var ha=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};ha.prototype.ValueTypeName="number";var ua=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),A=t*a;for(let l=A+a;A!==l;A+=4)tn.slerpFlat(r,0,o,A-a,o,A,c);return r}},Vr=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends In{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Tr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="vector";var Vo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},da=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return A.push(l,h),this},this.removeHandler=function(l){let h=A.indexOf(l);return h!==-1&&A.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=A.length;h<d;h+=2){let u=A[h],g=A[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yh=new da,Xs=class{constructor(t){this.manager=t!==void 0?t:Yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,Js=class extends Xs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Vo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Us.get(o);h===void 0&&(h=[],Us.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Os("img");function c(){l(),e&&e(this);let h=Us.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function A(h){l(),s&&s(h),Vo.remove(`image:${t}`);let d=Us.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(h)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Vo.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Yr=class extends Xs{constructor(t){super(t)}load(t,e,n,s){let r=new ke,o=new Js(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ks=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vn=class extends Ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ac=new ae,th=new X,eh=new X,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nh=new ae,Ir=new X,Ac=new X,pc=class extends pa{constructor(){super(new Ce(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ir),Ac.copy(n.position),Ac.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ac),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,n.coordinateSystem,n.reversedDepth)}},Hi=class extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},cs=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gc=class extends pa{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cn=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ga=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nc="\\[\\]\\.:\\/",ud=new RegExp("["+Nc+"]","g"),Oc="[^"+Nc+"]",fd="[^"+Nc.replace("\\.","")+"]",dd=/((?:WC+[\/:])*)/.source.replace("WC",Oc),pd=/(WCOD+)?/.source.replace("WCOD",fd),gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),md=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),Ed=new RegExp("^"+dd+pd+gd+md+"$"),Bd=["material","materials","bones","map"],mc=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ud,"")}static parseTrackName(t){let e=Ed.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===A){A=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=mc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);var qs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wr=class extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Gc(i,t,e,n){let s=Cd(n);switch(e){case Sc:return i*t;case tr:return i*t/s.components*s.byteLength;case Ra:return i*t/s.components*s.byteLength;case Qc:return i*t*2/s.components*s.byteLength;case Ua:return i*t*2/s.components*s.byteLength;case bc:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case Fa:return i*t*4/s.components*s.byteLength;case qr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:case Oa:return Math.max(i,16)*Math.max(t,8)/4;case Pa:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tA:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case eA:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nA:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case iA:case sA:case rA:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oA:case aA:return Math.ceil(i/4)*Math.ceil(t/4)*8;case AA:case cA:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cd(i){switch(i){case ln:case wc:return{byteLength:1,components:1};case Zs:case yc:case Sn:return{byteLength:2,components:1};case Ta:case Da:return{byteLength:2,components:4};case li:case Qa:case ei:return{byteLength:4,components:1};case Ic:case vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vd(i){let t=new WeakMap;function e(a,c){let A=a.array,l=a.usage,h=A.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,A,l),a.onUploadCallback();let u;if(A instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)u=i.HALF_FLOAT;else if(A instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)u=i.SHORT;else if(A instanceof Uint32Array)u=i.UNSIGNED_INT;else if(A instanceof Int32Array)u=i.INT;else if(A instanceof Int8Array)u=i.BYTE;else if(A instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:d,type:u,bytesPerElement:A.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,A){let l=c.array,h=c.updateRanges;if(i.bindBuffer(A,a),h.length===0)i.bufferSubData(A,0,l);else{h.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<h.length;u++){let g=h[d],m=h[u];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,h[d]=m)}h.length=d+1;for(let u=0,g=h.length;u<g;u++){let m=h[u];i.bufferSubData(A,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let A=t.get(a);if(A===void 0)t.set(a,e(a,c));else if(A.version<a.version){if(A.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,a,c),A.version=a.version}}return{get:s,remove:r,update:o}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ud=`#ifdef USE_AOMAP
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
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Hd=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,Ip=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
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
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,tg=`#define TOON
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
}`,eg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Sd,alphahash_pars_fragment:bd,alphamap_fragment:Qd,alphamap_pars_fragment:Td,alphatest_fragment:Dd,alphatest_pars_fragment:Rd,aomap_fragment:Ud,aomap_pars_fragment:Fd,batching_pars_vertex:Pd,batching_vertex:Ld,begin_vertex:Nd,beginnormal_vertex:Od,bsdfs:Gd,iridescence_fragment:kd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Yd,clipping_planes_vertex:Wd,color_fragment:Xd,color_pars_fragment:Jd,color_pars_vertex:Kd,color_vertex:qd,common:Zd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:$d,displacementmap_pars_vertex:tp,displacementmap_vertex:ep,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:op,envmap_common_pars_fragment:ap,envmap_pars_fragment:Ap,envmap_pars_vertex:cp,envmap_physical_pars_fragment:Cp,envmap_vertex:lp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:fp,fog_pars_fragment:dp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:gp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:Ep,lights_pars_begin:Bp,lights_toon_fragment:xp,lights_toon_pars_fragment:Mp,lights_phong_fragment:_p,lights_phong_pars_fragment:wp,lights_physical_fragment:yp,lights_physical_pars_fragment:Ip,lights_fragment_begin:vp,lights_fragment_maps:Sp,lights_fragment_end:bp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Rp,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Op,morphinstance_vertex:Gp,morphcolor_vertex:kp,morphnormal_vertex:Hp,morphtarget_pars_vertex:zp,morphtarget_vertex:Vp,normal_fragment_begin:Yp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:Jp,normal_vertex:Kp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:t0,opaque_fragment:e0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:o0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:l0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:f0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:g0,specularmap_fragment:m0,specularmap_pars_fragment:E0,tonemapping_fragment:B0,tonemapping_pars_fragment:C0,transmission_fragment:x0,transmission_pars_fragment:M0,uv_pars_fragment:_0,uv_pars_vertex:w0,uv_vertex:y0,worldpos_vertex:I0,background_vert:v0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:Q0,cube_vert:T0,cube_frag:D0,depth_vert:R0,depth_frag:U0,distanceRGBA_vert:F0,distanceRGBA_frag:P0,equirect_vert:L0,equirect_frag:N0,linedashed_vert:O0,linedashed_frag:G0,meshbasic_vert:k0,meshbasic_frag:H0,meshlambert_vert:z0,meshlambert_frag:V0,meshmatcap_vert:Y0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:q0,meshphysical_vert:Z0,meshphysical_frag:j0,meshtoon_vert:$0,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:og},Pt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},hi={basic:{uniforms:sn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:sn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:sn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:sn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:sn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:sn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:sn([Pt.points,Pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:sn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:sn([Pt.common,Pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:sn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:sn([Pt.sprite,Pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:sn([Pt.common,Pt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:sn([Pt.lights,Pt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};hi.physical={uniforms:sn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var uA={r:0,b:0,g:0},fs=new Gn,ag=new ae;function Ag(i,t,e,n,s,r,o){let a=new Gt(0),c=r===!0?0:1,A,l,h=null,d=0,u=null;function g(v){let B=v.isScene===!0?v.background:null;return B&&B.isTexture&&(B=(v.backgroundBlurriness>0?e:t).get(B)),B}function m(v){let B=!1,S=g(v);S===null?p(a,c):S&&S.isColor&&(p(S,1),B=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||B)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(v,B){let S=g(B);S&&(S.isCubeTexture||S.mapping===Jr)?(l===void 0&&(l=new qt(new We(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:us(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,G,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),fs.copy(B.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),l.material.uniforms.envMap.value=S,l.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(fs)),l.material.toneMapped=se.getTransfer(S.colorSpace)!==he,(h!==S||d!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(A===void 0&&(A=new qt(new Re(2,2),new ye({name:"BackgroundMaterial",uniforms:us(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(A)),A.material.uniforms.t2D.value=S,A.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,A.material.toneMapped=se.getTransfer(S.colorSpace)!==he,S.matrixAutoUpdate===!0&&S.updateMatrix(),A.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==i.toneMapping)&&(A.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),A.layers.enableAll(),v.unshift(A,A.geometry,A.material,0,0,null))}function p(v,B){v.getRGB(uA,Pc(i)),n.buffers.color.setClear(uA.r,uA.g,uA.b,B,o)}function I(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,B=1){a.set(v),c=B,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:m,addToRenderList:f,dispose:I}}function cg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,T,R,W,P){let J=!1,$=h(W,R,T);r!==$&&(r=$,A(r.object)),J=u(_,W,R,P),J&&g(_,W,R,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,B(_,T,R,W),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return i.createVertexArray()}function A(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function h(_,T,R){let W=R.wireframe===!0,P=n[_.id];P===void 0&&(P={},n[_.id]=P);let J=P[T.id];J===void 0&&(J={},P[T.id]=J);let $=J[W];return $===void 0&&($=d(c()),J[W]=$),$}function d(_){let T=[],R=[],W=[];for(let P=0;P<e;P++)T[P]=0,R[P]=0,W[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:W,object:_,attributes:{},index:null}}function u(_,T,R,W){let P=r.attributes,J=T.attributes,$=0,At=R.getAttributes();for(let Z in At)if(At[Z].location>=0){let et=P[Z],st=J[Z];if(st===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),et===void 0||et.attribute!==st||st&&et.data!==st.data)return!0;$++}return r.attributesNum!==$||r.index!==W}function g(_,T,R,W){let P={},J=T.attributes,$=0,At=R.getAttributes();for(let Z in At)if(At[Z].location>=0){let et=J[Z];et===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));let st={};st.attribute=et,et&&et.data&&(st.data=et.data),P[Z]=st,$++}r.attributes=P,r.attributesNum=$,r.index=W}function m(){let _=r.newAttributes;for(let T=0,R=_.length;T<R;T++)_[T]=0}function f(_){p(_,0)}function p(_,T){let R=r.newAttributes,W=r.enabledAttributes,P=r.attributeDivisors;R[_]=1,W[_]===0&&(i.enableVertexAttribArray(_),W[_]=1),P[_]!==T&&(i.vertexAttribDivisor(_,T),P[_]=T)}function I(){let _=r.newAttributes,T=r.enabledAttributes;for(let R=0,W=T.length;R<W;R++)T[R]!==_[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function v(_,T,R,W,P,J,$){$===!0?i.vertexAttribIPointer(_,T,R,P,J):i.vertexAttribPointer(_,T,R,W,P,J)}function B(_,T,R,W){m();let P=W.attributes,J=R.getAttributes(),$=T.defaultAttributeValues;for(let At in J){let Z=J[At];if(Z.location>=0){let dt=P[At];if(dt===void 0&&(At==="instanceMatrix"&&_.instanceMatrix&&(dt=_.instanceMatrix),At==="instanceColor"&&_.instanceColor&&(dt=_.instanceColor)),dt!==void 0){let et=dt.normalized,st=dt.itemSize,ut=t.get(dt);if(ut===void 0)continue;let mt=ut.buffer,It=ut.type,St=ut.bytesPerElement,ct=It===i.INT||It===i.UNSIGNED_INT||dt.gpuType===Qa;if(dt.isInterleavedBufferAttribute){let K=dt.data,ft=K.stride,Ct=dt.offset;if(K.isInstancedInterleavedBuffer){for(let Mt=0;Mt<Z.locationSize;Mt++)p(Z.location+Mt,K.meshPerAttribute);_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Mt=0;Mt<Z.locationSize;Mt++)f(Z.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Mt=0;Mt<Z.locationSize;Mt++)v(Z.location+Mt,st/Z.locationSize,It,et,ft*St,(Ct+st/Z.locationSize*Mt)*St,ct)}else{if(dt.isInstancedBufferAttribute){for(let K=0;K<Z.locationSize;K++)p(Z.location+K,dt.meshPerAttribute);_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let K=0;K<Z.locationSize;K++)f(Z.location+K);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let K=0;K<Z.locationSize;K++)v(Z.location+K,st/Z.locationSize,It,et,st*St,st/Z.locationSize*K*St,ct)}}else if($!==void 0){let et=$[At];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(Z.location,et);break;case 3:i.vertexAttrib3fv(Z.location,et);break;case 4:i.vertexAttrib4fv(Z.location,et);break;default:i.vertexAttrib1fv(Z.location,et)}}}}I()}function S(){Y();for(let _ in n){let T=n[_];for(let R in T){let W=T[R];for(let P in W)l(W[P].object),delete W[P];delete T[R]}delete n[_]}}function b(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let R in T){let W=T[R];for(let P in W)l(W[P].object),delete W[P];delete T[R]}delete n[_.id]}function G(_){for(let T in n){let R=n[T];if(R[_.id]===void 0)continue;let W=R[_.id];for(let P in W)l(W[P].object),delete W[P];delete R[_.id]}}function Y(){M(),o=!0,r!==s&&(r=s,A(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Y,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:G,initAttributes:m,enableAttribute:f,disableUnusedAttributes:I}}function lg(i,t,e){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),e.update(l,n,1)}function o(A,l,h){h!==0&&(i.drawArraysInstanced(n,A,l,h),e.update(l,n,h))}function a(A,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,h);let u=0;for(let g=0;g<h;g++)u+=l[g];e.update(u,n,1)}function c(A,l,h,d){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<A.length;g++)o(A[g],l[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,A,0,l,0,d,0,h);let g=0;for(let m=0;m<h;m++)g+=l[m]*d[m];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let G=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(G){return!(G!==nn&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(G){let Y=G===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(G!==ln&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==ei&&!Y)}function c(G){if(G==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",l=c(A);l!==A&&(console.warn("THREE.WebGLRenderer:",A,"not supported, using",l,"instead."),A=l);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),B=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:I,maxVaryings:v,maxFragmentUniforms:B,vertexTextures:S,maxSamples:b}}function ug(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=l(h,d,0)},this.setState=function(h,d,u){let g=h.clippingPlanes,m=h.clipIntersection,f=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!f)r?l(null):A();else{let I=r?0:n,v=I*4,B=p.clippingState||null;c.value=B,B=l(g,d,v,u);for(let S=0;S!==v;++S)B[S]=e[S];p.clippingState=B,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=I}};function A(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(h,d,u,g){let m=h!==null?h.length:0,f=null;if(m!==0){if(f=c.value,g!==!0||f===null){let p=u+m*4,I=d.matrixWorldInverse;a.getNormalMatrix(I),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,B=u;v!==m;++v,B+=4)o.copy(h[v]).applyMatrix4(I,a),o.normal.toArray(f,B),f[B+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,f}}function fg(i){let t=new WeakMap;function e(o,a){return a===va?o.mapping=ls:a===Sa&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===va||a===Sa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let A=new Hs(c.height);return A.fromEquirectangularTexture(i,o),t.set(o,A),o.addEventListener("dispose",s),e(A.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ir=4,Wh=[.125,.215,.35,.446,.526,.582],gs=20,kc=new cs,Xh=new Gt,Hc=null,zc=0,Vc=0,Yc=!1,ps=(1+Math.sqrt(5))/2,nr=1/ps,Jh=[new X(-ps,nr,0),new X(ps,nr,0),new X(-nr,0,ps),new X(nr,0,ps),new X(0,ps,-nr),new X(0,ps,nr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],dg=new X,pA=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=dg}=r;Hc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hc,zc,Vc),this._renderer.xr.enabled=Yc,t.scissorTest=!1,fA(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:Sn,format:nn,colorSpace:ss,depthBuffer:!1},s=Kh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pg(r)),this._blurMaterial=gg(r,t,e)}return s}_compileMaterial(t){let e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,kc)}_sceneToCubeUV(t,e,n,s,r){let c=new Ce(90,1,e,n),A=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Xh),h.toneMapping=Ii,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let m=new Ye({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),f=new qt(new We,m),p=!1,I=t.background;I?I.isColor&&(m.color.copy(I),t.background=null,p=!0):(m.color.copy(Xh),p=!0);for(let v=0;v<6;v++){let B=v%3;B===0?(c.up.set(0,A[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[v],r.y,r.z)):B===1?(c.up.set(0,0,A[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[v],r.z)):(c.up.set(0,A[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[v]));let S=this._cubeSize;fA(s,B*S,v>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(f,c),h.render(t,c)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=I}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ls||t.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;fA(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,kc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(s-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,A=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new qt(this._lodPlanes[s],A),d=A.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*gs-1),m=r/g,f=isFinite(r)?1+Math.floor(l*m):gs;f>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${gs}`);let p=[],I=0;for(let G=0;G<gs;++G){let Y=G/m,M=Math.exp(-Y*Y/2);p.push(M),G===0?I+=M:G<f&&(I+=2*M)}for(let G=0;G<p.length;G++)p[G]=p[G]/I;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let B=this._sizeLods[s],S=3*B*(s>v-ir?s-v+ir:0),b=4*(this._cubeSize-B);fA(e,S,b,3*B,2*B),c.setRenderTarget(e),c.render(h,kc)}};function pg(i){let t=[],e=[],n=[],s=i,r=i-ir+1+Wh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ir?c=Wh[o-i+ir-1]:o===0&&(c=0),n.push(c);let A=1/(a-2),l=-A,h=1+A,d=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,g=6,m=3,f=2,p=1,I=new Float32Array(m*g*u),v=new Float32Array(f*g*u),B=new Float32Array(p*g*u);for(let b=0;b<u;b++){let G=b%3*2/3-1,Y=b>2?0:-1,M=[G,Y,0,G+2/3,Y,0,G+2/3,Y+1,0,G,Y,0,G+2/3,Y+1,0,G,Y+1,0];I.set(M,m*g*b),v.set(d,f*g*b);let _=[b,b,b,b,b,b];B.set(_,p*g*b)}let S=new ne;S.setAttribute("position",new ie(I,m)),S.setAttribute("uv",new ie(v,f)),S.setAttribute("faceIndex",new ie(B,p)),t.push(S),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kh(i,t,e){let n=new en(i,t,e);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fA(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gg(i,t,e){let n=new Float32Array(gs),s=new X(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function qh(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Zh(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function mg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,A=c===va||c===Sa,l=c===ls||c===hs;if(A||l){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new pA(i)),h=A?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let u=a.image;return A&&u&&u.height>0||l&&u&&s(u)?(e===null&&(e=new pA(i)),h=A?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,A=6;for(let l=0;l<A;l++)a[l]!==void 0&&c++;return c===A}function r(a){let c=a.target;c.removeEventListener("dispose",r);let A=t.get(c);A!==void 0&&(t.delete(c),A.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Eg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){let d=h.attributes;for(let u in d)t.update(d[u],i.ARRAY_BUFFER)}function A(h){let d=[],u=h.index,g=h.attributes.position,m=0;if(u!==null){let I=u.array;m=u.version;for(let v=0,B=I.length;v<B;v+=3){let S=I[v+0],b=I[v+1],G=I[v+2];d.push(S,b,b,G,G,S)}}else if(g!==void 0){let I=g.array;m=g.version;for(let v=0,B=I.length/3-1;v<B;v+=3){let S=v+0,b=v+1,G=v+2;d.push(S,b,b,G,G,S)}}else return;let f=new(Fc(d)?Lr:Pr)(d,1);f.version=m;let p=r.get(h);p&&t.remove(p),r.set(h,f)}function l(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&A(h)}else A(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:l}}function Cg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function A(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*o,g),e.update(u,n,g))}function l(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let f=0;for(let p=0;p<g;p++)f+=u[p];e.update(f,n,1)}function h(d,u,g,m){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)A(d[p]/o,u[p],m[p]);else{f.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,m,0,g);let p=0;for(let I=0;I<g;I++)p+=u[I]*m[I];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=A,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function xg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,t,e){let n=new WeakMap,s=new oe;function r(o,a,c){let A=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){G.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],v=0;u===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let B=a.attributes.position.count*v,S=1;B>t.maxTextureSize&&(S=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);let b=new Float32Array(B*S*4*h),G=new Ur(b,B,S,h);G.type=ei,G.needsUpdate=!0;let Y=v*4;for(let _=0;_<h;_++){let T=f[_],R=p[_],W=I[_],P=B*S*4*_;for(let J=0;J<T.count;J++){let $=J*Y;u===!0&&(s.fromBufferAttribute(T,J),b[P+$+0]=s.x,b[P+$+1]=s.y,b[P+$+2]=s.z,b[P+$+3]=0),g===!0&&(s.fromBufferAttribute(R,J),b[P+$+4]=s.x,b[P+$+5]=s.y,b[P+$+6]=s.z,b[P+$+7]=0),m===!0&&(s.fromBufferAttribute(W,J),b[P+$+8]=s.x,b[P+$+9]=s.y,b[P+$+10]=s.z,b[P+$+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:G,size:new Ft(B,S)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let m=0;m<A.length;m++)u+=A[m];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",A)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _g(i,t,e,n){let s=new WeakMap;function r(c){let A=n.render.frame,l=c.geometry,h=t.get(c,l);if(s.get(h)!==A&&(t.update(h),s.set(h,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==A&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,A))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==A&&(d.update(),s.set(d,A))}return h}function o(){s=new WeakMap}function a(c){let A=c.target;A.removeEventListener("dispose",a),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:r,dispose:o}}var gu=new ke,jh=new os(1,1),mu=new Ur,Eu=new Zo,Bu=new Or,$h=[],tu=[],eu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mA(i,t){let e=tu[t];e===void 0&&(e=new Int32Array(t),tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;iu.set(n),i.uniformMatrix2fv(this.addr,!1,iu),Ne(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;nu.set(n),i.uniformMatrix3fv(this.addr,!1,nu),Ne(e,n)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;eu.set(n),i.uniformMatrix4fv(this.addr,!1,eu),Ne(e,n)}}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jh.compareFunction=Tc,r=jh):r=gu,e.setTexture2D(t||r,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eu,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bu,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function zg(i){switch(i){case 5126:return wg;case 35664:return yg;case 35665:return Ig;case 35666:return vg;case 35674:return Sg;case 35675:return bg;case 35676:return Qg;case 5124:case 35670:return Tg;case 35667:case 35671:return Dg;case 35668:case 35672:return Rg;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Pg;case 36295:return Lg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Vg(i,t){i.uniform1fv(this.addr,t)}function Yg(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function Wg(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function Xg(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function Jg(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kg(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qg(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zg(i,t){i.uniform1iv(this.addr,t)}function jg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function tm(i,t){i.uniform4iv(this.addr,t)}function em(i,t){i.uniform1uiv(this.addr,t)}function nm(i,t){i.uniform2uiv(this.addr,t)}function im(i,t){i.uniform3uiv(this.addr,t)}function sm(i,t){i.uniform4uiv(this.addr,t)}function rm(i,t,e){let n=this.cache,s=t.length,r=mA(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gu,r[o])}function om(i,t,e){let n=this.cache,s=t.length,r=mA(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eu,r[o])}function am(i,t,e){let n=this.cache,s=t.length,r=mA(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bu,r[o])}function Am(i,t,e){let n=this.cache,s=t.length,r=mA(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mu,r[o])}function cm(i){switch(i){case 5126:return Vg;case 35664:return Yg;case 35665:return Wg;case 35666:return Xg;case 35674:return Jg;case 35675:return Kg;case 35676:return qg;case 5124:case 35670:return Zg;case 35667:case 35671:return jg;case 35668:case 35672:return $g;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return Am}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zg(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cm(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function su(i,t){i.seq.push(t),i.map[t.id]=t}function lm(i,t,e){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),o=Wc.lastIndex,a=r[1],c=r[2]==="]",A=r[3];if(c&&(a=a|0),A===void 0||A==="["&&o+2===s){su(e,A===void 0?new Xc(a,i,t):new Jc(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Kc(a),su(e,h)),e=h}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hm=37297,um=0;function fm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ou=new te;function dm(i){se._getMatrix(ou,se.workingColorSpace,i);let t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function au(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fm(i.getShaderSource(t),a)}else return r}function pm(i,t){let e=dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gm(i,t){let e;switch(t){case yh:e="Linear";break;case Ih:e="Reinhard";break;case vh:e="Cineon";break;case Ia:e="ACESFilmic";break;case bh:e="AgX";break;case Qh:e="Neutral";break;case Sh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dA=new X;function mm(){se.getLuminanceCoefficients(dA);let i=dA.x.toFixed(4),t=dA.y.toFixed(4),e=dA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Em(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function Bm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function eo(i){return i!==""}function Au(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(xm,_m)}var Mm=new Map;function _m(i,t){let e=$t[t];if(e===void 0){let n=Mm.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}var wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(i){return i.replace(wm,ym)}function ym(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Im(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ma?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function vm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case hs:t="ENVMAP_TYPE_CUBE";break;case Jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hs&&(t="ENVMAP_MODE_REFRACTION"),t}function bm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ya:t="ENVMAP_BLENDING_MULTIPLY";break;case _h:t="ENVMAP_BLENDING_MIX";break;case wh:t="ENVMAP_BLENDING_ADD";break}return t}function Qm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Im(e),A=vm(e),l=Sm(e),h=bm(e),d=Qm(e),u=Em(e),g=Bm(r),m=s.createProgram(),f,p,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(eo).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(eo).join(`
`),p.length>0&&(p+=`
`)):(f=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),p=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ii?gm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,pm("linearToOutputTexel",e.outputColorSpace),mm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),o=qc(o),o=Au(o,e),o=cu(o,e),a=qc(a),a=Au(a,e),a=cu(a,e),o=lu(o),a=lu(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,f=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=I+f+o,B=I+p+a,S=ru(s,s.VERTEX_SHADER,v),b=ru(s,s.FRAGMENT_SHADER,B);s.attachShader(m,S),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function G(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",W=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(b)||"",J=R.trim(),$=W.trim(),At=P.trim(),Z=!0,dt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,b);else{let et=au(s,S,"vertex"),st=au(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+J+`
`+et+`
`+st)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):($===""||At==="")&&(dt=!1);dt&&(T.diagnostics={runnable:Z,programLog:J,vertexShader:{log:$,prefix:f},fragmentShader:{log:At,prefix:p}})}s.deleteShader(S),s.deleteShader(b),Y=new sr(s,m),M=Cm(s,m)}let Y;this.getUniforms=function(){return Y===void 0&&G(this),Y};let M;this.getAttributes=function(){return M===void 0&&G(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(m,hm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=um++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=b,this}var Dm=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jc(t),e.set(t,n)),n}},jc=class{constructor(t){this.id=Dm++,this.code=t,this.usedTimes=0}};function Rm(i,t,e,n,s,r,o){let a=new Fr,c=new Zc,A=new Set,l=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return A.add(M),M===0?"uv":`uv${M}`}function f(M,_,T,R,W){let P=R.fog,J=W.geometry,$=M.isMeshStandardMaterial?R.environment:null,At=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),Z=At&&At.mapping===Jr?At.image.height:null,dt=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let et=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,st=et!==void 0?et.length:0,ut=0;J.morphAttributes.position!==void 0&&(ut=1),J.morphAttributes.normal!==void 0&&(ut=2),J.morphAttributes.color!==void 0&&(ut=3);let mt,It,St,ct;if(dt){let Wt=hi[dt];mt=Wt.vertexShader,It=Wt.fragmentShader}else mt=M.vertexShader,It=M.fragmentShader,c.update(M),St=c.getVertexShaderID(M),ct=c.getFragmentShaderID(M);let K=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Ct=W.isInstancedMesh===!0,Mt=W.isBatchedMesh===!0,wt=!!M.map,Tt=!!M.matcap,H=!!At,Rt=!!M.aoMap,Qt=!!M.lightMap,rt=!!M.bumpMap,lt=!!M.normalMap,bt=!!M.displacementMap,xt=!!M.emissiveMap,vt=!!M.metalnessMap,Nt=!!M.roughnessMap,Ot=M.anisotropy>0,k=M.clearcoat>0,C=M.dispersion>0,D=M.iridescence>0,z=M.sheen>0,nt=M.transmission>0,w=Ot&&!!M.anisotropyMap,q=k&&!!M.clearcoatMap,it=k&&!!M.clearcoatNormalMap,j=k&&!!M.clearcoatRoughnessMap,E=D&&!!M.iridescenceMap,Q=D&&!!M.iridescenceThicknessMap,V=z&&!!M.sheenColorMap,L=z&&!!M.sheenRoughnessMap,N=!!M.specularMap,O=!!M.specularColorMap,tt=!!M.specularIntensityMap,U=nt&&!!M.transmissionMap,ot=nt&&!!M.thicknessMap,pt=!!M.gradientMap,_t=!!M.alphaMap,yt=M.alphaTest>0,Bt=!!M.alphaHash,Ut=!!M.extensions,Vt=Ii;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let Zt={shaderID:dt,shaderType:M.type,shaderName:M.name,vertexShader:mt,fragmentShader:It,defines:M.defines,customVertexShaderID:St,customFragmentShaderID:ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:Mt,batchingColor:Mt&&W._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&W.instanceColor!==null,instancingMorph:Ct&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ss,alphaToCoverage:!!M.alphaToCoverage,map:wt,matcap:Tt,envMap:H,envMapMode:H&&At.mapping,envMapCubeUVHeight:Z,aoMap:Rt,lightMap:Qt,bumpMap:rt,normalMap:lt,displacementMap:d&&bt,emissiveMap:xt,normalMapObjectSpace:lt&&M.normalMapType===Uh,normalMapTangentSpace:lt&&M.normalMapType===lA,metalnessMap:vt,roughnessMap:Nt,anisotropy:Ot,anisotropyMap:w,clearcoat:k,clearcoatMap:q,clearcoatNormalMap:it,clearcoatRoughnessMap:j,dispersion:C,iridescence:D,iridescenceMap:E,iridescenceThicknessMap:Q,sheen:z,sheenColorMap:V,sheenRoughnessMap:L,specularMap:N,specularColorMap:O,specularIntensityMap:tt,transmission:nt,transmissionMap:U,thicknessMap:ot,gradientMap:pt,opaque:M.transparent===!1&&M.blending===is&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:yt,alphaHash:Bt,combine:M.combine,mapUv:wt&&m(M.map.channel),aoMapUv:Rt&&m(M.aoMap.channel),lightMapUv:Qt&&m(M.lightMap.channel),bumpMapUv:rt&&m(M.bumpMap.channel),normalMapUv:lt&&m(M.normalMap.channel),displacementMapUv:bt&&m(M.displacementMap.channel),emissiveMapUv:xt&&m(M.emissiveMap.channel),metalnessMapUv:vt&&m(M.metalnessMap.channel),roughnessMapUv:Nt&&m(M.roughnessMap.channel),anisotropyMapUv:w&&m(M.anisotropyMap.channel),clearcoatMapUv:q&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:it&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:E&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:V&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:L&&m(M.sheenRoughnessMap.channel),specularMapUv:N&&m(M.specularMap.channel),specularColorMapUv:O&&m(M.specularColorMap.channel),specularIntensityMapUv:tt&&m(M.specularIntensityMap.channel),transmissionMapUv:U&&m(M.transmissionMap.channel),thicknessMapUv:ot&&m(M.thicknessMap.channel),alphaMapUv:_t&&m(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(lt||Ot),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!J.attributes.uv&&(wt||_t),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ft,skinning:W.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ut,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:wt&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===he,decodeVideoTextureEmissive:xt&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===he,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pe,flipSided:M.side===Pe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Zt.vertexUv1s=A.has(1),Zt.vertexUv2s=A.has(2),Zt.vertexUv3s=A.has(3),A.clear(),Zt}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(I(_,M),v(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function I(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function v(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function B(M){let _=g[M.type],T;if(_){let R=hi[_];T=hA.clone(R.uniforms)}else T=M.uniforms;return T}function S(M,_){let T;for(let R=0,W=l.length;R<W;R++){let P=l[R];if(P.cacheKey===_){T=P,++T.usedTimes;break}}return T===void 0&&(T=new Tm(i,_,M,r),l.push(T)),T}function b(M){if(--M.usedTimes===0){let _=l.indexOf(M);l[_]=l[l.length-1],l.pop(),M.destroy()}}function G(M){c.remove(M)}function Y(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:B,acquireProgram:S,releaseProgram:b,releaseShaderCache:G,programs:l,dispose:Y}}function Um(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,u,g,m,f){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:u,groupOrder:g,renderOrder:h.renderOrder,z:m,group:f},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=m,p.group=f),t++,p}function a(h,d,u,g,m,f){let p=o(h,d,u,g,m,f);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(h,d,u,g,m,f){let p=o(h,d,u,g,m,f);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function A(h,d){e.length>1&&e.sort(h||Fm),n.length>1&&n.sort(d||uu),s.length>1&&s.sort(d||uu)}function l(){for(let h=t,d=i.length;h<d;h++){let u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:A}}function Pm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new fu,i.set(n,[o])):s>=r.length?(o=new fu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Gt};break;case"SpotLight":e={position:new X,direction:new X,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Nm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Om=0;function Gm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function km(i){let t=new Lm,e=Nm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let A=0;A<9;A++)n.probe.push(new X);let s=new X,r=new ae,o=new ae;function a(A){let l=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let u=0,g=0,m=0,f=0,p=0,I=0,v=0,B=0,S=0,b=0,G=0;A.sort(Gm);for(let M=0,_=A.length;M<_;M++){let T=A[M],R=T.color,W=T.intensity,P=T.distance,J=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)l+=R.r*W,h+=R.g*W,d+=R.b*W;else if(T.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(T.sh.coefficients[$],W);G++}else if(T.isDirectionalLight){let $=t.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let At=T.shadow,Z=e.get(T);Z.shadowIntensity=At.intensity,Z.shadowBias=At.bias,Z.shadowNormalBias=At.normalBias,Z.shadowRadius=At.radius,Z.shadowMapSize=At.mapSize,n.directionalShadow[u]=Z,n.directionalShadowMap[u]=J,n.directionalShadowMatrix[u]=T.shadow.matrix,I++}n.directional[u]=$,u++}else if(T.isSpotLight){let $=t.get(T);$.position.setFromMatrixPosition(T.matrixWorld),$.color.copy(R).multiplyScalar(W),$.distance=P,$.coneCos=Math.cos(T.angle),$.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),$.decay=T.decay,n.spot[m]=$;let At=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,At.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[m]=At.matrix,T.castShadow){let Z=e.get(T);Z.shadowIntensity=At.intensity,Z.shadowBias=At.bias,Z.shadowNormalBias=At.normalBias,Z.shadowRadius=At.radius,Z.shadowMapSize=At.mapSize,n.spotShadow[m]=Z,n.spotShadowMap[m]=J,B++}m++}else if(T.isRectAreaLight){let $=t.get(T);$.color.copy(R).multiplyScalar(W),$.halfWidth.set(T.width*.5,0,0),$.halfHeight.set(0,T.height*.5,0),n.rectArea[f]=$,f++}else if(T.isPointLight){let $=t.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),$.distance=T.distance,$.decay=T.decay,T.castShadow){let At=T.shadow,Z=e.get(T);Z.shadowIntensity=At.intensity,Z.shadowBias=At.bias,Z.shadowNormalBias=At.normalBias,Z.shadowRadius=At.radius,Z.shadowMapSize=At.mapSize,Z.shadowCameraNear=At.camera.near,Z.shadowCameraFar=At.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=T.shadow.matrix,v++}n.point[g]=$,g++}else if(T.isHemisphereLight){let $=t.get(T);$.skyColor.copy(T.color).multiplyScalar(W),$.groundColor.copy(T.groundColor).multiplyScalar(W),n.hemi[p]=$,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=d;let Y=n.hash;(Y.directionalLength!==u||Y.pointLength!==g||Y.spotLength!==m||Y.rectAreaLength!==f||Y.hemiLength!==p||Y.numDirectionalShadows!==I||Y.numPointShadows!==v||Y.numSpotShadows!==B||Y.numSpotMaps!==S||Y.numLightProbes!==G)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=B,n.spotShadowMap.length=B,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=B+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=G,Y.directionalLength=u,Y.pointLength=g,Y.spotLength=m,Y.rectAreaLength=f,Y.hemiLength=p,Y.numDirectionalShadows=I,Y.numPointShadows=v,Y.numSpotShadows=B,Y.numSpotMaps=S,Y.numLightProbes=G,n.version=Om++)}function c(A,l){let h=0,d=0,u=0,g=0,m=0,f=l.matrixWorldInverse;for(let p=0,I=A.length;p<I;p++){let v=A[p];if(v.isDirectionalLight){let B=n.directional[h];B.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(f),h++}else if(v.isSpotLight){let B=n.spot[u];B.position.setFromMatrixPosition(v.matrixWorld),B.position.applyMatrix4(f),B.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let B=n.rectArea[g];B.position.setFromMatrixPosition(v.matrixWorld),B.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),B.halfWidth.set(v.width*.5,0,0),B.halfHeight.set(0,v.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let B=n.point[d];B.position.setFromMatrixPosition(v.matrixWorld),B.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let B=n.hemi[m];B.direction.setFromMatrixPosition(v.matrixWorld),B.direction.transformDirection(f),m++}}}return{setup:a,setupView:c,state:n}}function du(i){let t=new km(i),e=[],n=[];function s(l){A.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let A={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:A,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Hm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new du(i),t.set(s,[a])):r>=o.length?(a=new du(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vm=`uniform sampler2D shadow_pass;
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
}`;function Ym(i,t,e){let n=new Ys,s=new Ft,r=new Ft,o=new oe,a=new ra({depthPacking:Rh}),c=new oa,A={},l=e.maxTextureSize,h={[xi]:Pe,[Pe]:xi,[pe]:pe},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:zm,fragmentShader:Vm}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new ne;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new qt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let p=this.type;this.render=function(b,G,Y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(yi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let W=p!==ci&&this.type===ci,P=p===ci&&this.type!==ci;for(let J=0,$=b.length;J<$;J++){let At=b[J],Z=At.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",At,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let dt=Z.getFrameExtents();if(s.multiply(dt),r.copy(Z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/dt.x),s.x=r.x*dt.x,Z.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/dt.y),s.y=r.y*dt.y,Z.mapSize.y=r.y)),Z.map===null||W===!0||P===!0){let st=this.type!==ci?{minFilter:Ve,magFilter:Ve}:{};Z.map!==null&&Z.map.dispose(),Z.map=new en(s.x,s.y,st),Z.map.texture.name=At.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let et=Z.getViewportCount();for(let st=0;st<et;st++){let ut=Z.getViewport(st);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),R.viewport(o),Z.updateMatrices(At,st),n=Z.getFrustum(),B(G,Y,Z.camera,At,this.type)}Z.isPointLightShadow!==!0&&this.type===ci&&I(Z,Y),Z.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(M,_,T)};function I(b,G){let Y=t.update(m);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new en(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(G,null,Y,d,m,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(G,null,Y,u,m,null)}function v(b,G,Y,M){let _=null,T=Y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)_=T;else if(_=Y.isPointLight===!0?c:a,i.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let R=_.uuid,W=G.uuid,P=A[R];P===void 0&&(P={},A[R]=P);let J=P[W];J===void 0&&(J=_.clone(),P[W]=J,G.addEventListener("dispose",S)),_=J}if(_.visible=G.visible,_.wireframe=G.wireframe,M===ci?_.side=G.shadowSide!==null?G.shadowSide:G.side:_.side=G.shadowSide!==null?G.shadowSide:h[G.side],_.alphaMap=G.alphaMap,_.alphaTest=G.alphaToCoverage===!0?.5:G.alphaTest,_.map=G.map,_.clipShadows=G.clipShadows,_.clippingPlanes=G.clippingPlanes,_.clipIntersection=G.clipIntersection,_.displacementMap=G.displacementMap,_.displacementScale=G.displacementScale,_.displacementBias=G.displacementBias,_.wireframeLinewidth=G.wireframeLinewidth,_.linewidth=G.linewidth,Y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=i.properties.get(_);R.light=Y}return _}function B(b,G,Y,M,_){if(b.visible===!1)return;if(b.layers.test(G.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===ci)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld);let W=t.update(b),P=b.material;if(Array.isArray(P)){let J=W.groups;for(let $=0,At=J.length;$<At;$++){let Z=J[$],dt=P[Z.materialIndex];if(dt&&dt.visible){let et=v(b,dt,M,_);b.onBeforeShadow(i,b,G,Y,W,et,Z),i.renderBufferDirect(Y,null,W,et,b,Z),b.onAfterShadow(i,b,G,Y,W,et,Z)}}}else if(P.visible){let J=v(b,P,M,_);b.onBeforeShadow(i,b,G,Y,W,J,null),i.renderBufferDirect(Y,null,W,J,b,null),b.onAfterShadow(i,b,G,Y,W,J,null)}}let R=b.children;for(let W=0,P=R.length;W<P;W++)B(R[W],G,Y,M,_)}function S(b){b.target.removeEventListener("dispose",S);for(let Y in A){let M=A[Y],_=b.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var Wm={[Ea]:Ba,[Ca]:_a,[xa]:wa,[Mi]:Ma,[Ba]:Ea,[_a]:Ca,[wa]:xa,[Ma]:Mi};function Xm(i,t){function e(){let U=!1,ot=new oe,pt=null,_t=new oe(0,0,0,0);return{setMask:function(yt){pt!==yt&&!U&&(i.colorMask(yt,yt,yt,yt),pt=yt)},setLocked:function(yt){U=yt},setClear:function(yt,Bt,Ut,Vt,Zt){Zt===!0&&(yt*=Vt,Bt*=Vt,Ut*=Vt),ot.set(yt,Bt,Ut,Vt),_t.equals(ot)===!1&&(i.clearColor(yt,Bt,Ut,Vt),_t.copy(ot))},reset:function(){U=!1,pt=null,_t.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,pt=null,_t=null,yt=null;return{setReversed:function(Bt){if(ot!==Bt){let Ut=t.get("EXT_clip_control");Bt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ot=Bt;let Vt=yt;yt=null,this.setClear(Vt)}},getReversed:function(){return ot},setTest:function(Bt){Bt?K(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(Bt){pt!==Bt&&!U&&(i.depthMask(Bt),pt=Bt)},setFunc:function(Bt){if(ot&&(Bt=Wm[Bt]),_t!==Bt){switch(Bt){case Ea:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Mi:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case Ma:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Bt}},setLocked:function(Bt){U=Bt},setClear:function(Bt){yt!==Bt&&(ot&&(Bt=1-Bt),i.clearDepth(Bt),yt=Bt)},reset:function(){U=!1,pt=null,_t=null,yt=null,ot=!1}}}function s(){let U=!1,ot=null,pt=null,_t=null,yt=null,Bt=null,Ut=null,Vt=null,Zt=null;return{setTest:function(Wt){U||(Wt?K(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Wt){ot!==Wt&&!U&&(i.stencilMask(Wt),ot=Wt)},setFunc:function(Wt,qe,Me){(pt!==Wt||_t!==qe||yt!==Me)&&(i.stencilFunc(Wt,qe,Me),pt=Wt,_t=qe,yt=Me)},setOp:function(Wt,qe,Me){(Bt!==Wt||Ut!==qe||Vt!==Me)&&(i.stencilOp(Wt,qe,Me),Bt=Wt,Ut=qe,Vt=Me)},setLocked:function(Wt){U=Wt},setClear:function(Wt){Zt!==Wt&&(i.clearStencil(Wt),Zt=Wt)},reset:function(){U=!1,ot=null,pt=null,_t=null,yt=null,Bt=null,Ut=null,Vt=null,Zt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,A=new WeakMap,l={},h={},d=new WeakMap,u=[],g=null,m=!1,f=null,p=null,I=null,v=null,B=null,S=null,b=null,G=new Gt(0,0,0),Y=0,M=!1,_=null,T=null,R=null,W=null,P=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,At=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(At=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=At>=1):Z.indexOf("OpenGL ES")!==-1&&(At=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=At>=2);let dt=null,et={},st=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),mt=new oe().fromArray(st),It=new oe().fromArray(ut);function St(U,ot,pt,_t){let yt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(U,Bt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<pt;Ut++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(ot+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Bt}let ct={};ct[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Mi),rt(!1),lt(Ec),K(i.CULL_FACE),Rt(yi);function K(U){l[U]!==!0&&(i.enable(U),l[U]=!0)}function ft(U){l[U]!==!1&&(i.disable(U),l[U]=!1)}function Ct(U,ot){return h[U]!==ot?(i.bindFramebuffer(U,ot),h[U]=ot,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Mt(U,ot){let pt=u,_t=!1;if(U){pt=d.get(ot),pt===void 0&&(pt=[],d.set(ot,pt));let yt=U.textures;if(pt.length!==yt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Ut=yt.length;Bt<Ut;Bt++)pt[Bt]=i.COLOR_ATTACHMENT0+Bt;pt.length=yt.length,_t=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(pt)}function wt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Tt={[Li]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[ah]:i.FUNC_REVERSE_SUBTRACT};Tt[Ah]=i.MIN,Tt[ch]=i.MAX;let H={[lh]:i.ZERO,[hh]:i.ONE,[uh]:i.SRC_COLOR,[Yo]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[dh]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[ph]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[Ch]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[Mh]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(U,ot,pt,_t,yt,Bt,Ut,Vt,Zt,Wt){if(U===yi){m===!0&&(ft(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),U!==rh){if(U!==f||Wt!==M){if((p!==Li||B!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,B=Li),Wt)switch(U){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}I=null,v=null,S=null,b=null,G.set(0,0,0),Y=0,f=U,M=Wt}return}yt=yt||ot,Bt=Bt||pt,Ut=Ut||_t,(ot!==p||yt!==B)&&(i.blendEquationSeparate(Tt[ot],Tt[yt]),p=ot,B=yt),(pt!==I||_t!==v||Bt!==S||Ut!==b)&&(i.blendFuncSeparate(H[pt],H[_t],H[Bt],H[Ut]),I=pt,v=_t,S=Bt,b=Ut),(Vt.equals(G)===!1||Zt!==Y)&&(i.blendColor(Vt.r,Vt.g,Vt.b,Zt),G.copy(Vt),Y=Zt),f=U,M=!1}function Qt(U,ot){U.side===pe?ft(i.CULL_FACE):K(i.CULL_FACE);let pt=U.side===Pe;ot&&(pt=!pt),rt(pt),U.blending===is&&U.transparent===!1?Rt(yi):Rt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;a.setTest(_t),_t&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){_!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),_=U)}function lt(U){U!==ih?(K(i.CULL_FACE),U!==T&&(U===Ec?i.cullFace(i.BACK):U===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),T=U}function bt(U){U!==R&&($&&i.lineWidth(U),R=U)}function xt(U,ot,pt){U?(K(i.POLYGON_OFFSET_FILL),(W!==ot||P!==pt)&&(i.polygonOffset(ot,pt),W=ot,P=pt)):ft(i.POLYGON_OFFSET_FILL)}function vt(U){U?K(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function Nt(U){U===void 0&&(U=i.TEXTURE0+J-1),dt!==U&&(i.activeTexture(U),dt=U)}function Ot(U,ot,pt){pt===void 0&&(dt===null?pt=i.TEXTURE0+J-1:pt=dt);let _t=et[pt];_t===void 0&&(_t={type:void 0,texture:void 0},et[pt]=_t),(_t.type!==U||_t.texture!==ot)&&(dt!==pt&&(i.activeTexture(pt),dt=pt),i.bindTexture(U,ot||ct[U]),_t.type=U,_t.texture=ot)}function k(){let U=et[dt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function w(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function E(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(U){mt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function L(U){It.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),It.copy(U))}function N(U,ot){let pt=A.get(ot);pt===void 0&&(pt=new WeakMap,A.set(ot,pt));let _t=pt.get(U);_t===void 0&&(_t=i.getUniformBlockIndex(ot,U.name),pt.set(U,_t))}function O(U,ot){let _t=A.get(ot).get(U);c.get(ot)!==_t&&(i.uniformBlockBinding(ot,_t,U.__bindingPointIndex),c.set(ot,_t))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},dt=null,et={},h={},d=new WeakMap,u=[],g=null,m=!1,f=null,p=null,I=null,v=null,B=null,S=null,b=null,G=new Gt(0,0,0),Y=0,M=!1,_=null,T=null,R=null,W=null,P=null,mt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:Ct,drawBuffers:Mt,useProgram:wt,setBlending:Rt,setMaterial:Qt,setFlipSided:rt,setCullFace:lt,setLineWidth:bt,setPolygonOffset:xt,setScissorTest:vt,activeTexture:Nt,bindTexture:Ot,unbindTexture:k,compressedTexImage2D:C,compressedTexImage3D:D,texImage2D:E,texImage3D:Q,updateUBOMapping:N,uniformBlockBinding:O,texStorage2D:it,texStorage3D:j,texSubImage2D:z,texSubImage3D:nt,compressedTexSubImage2D:w,compressedTexSubImage3D:q,scissor:V,viewport:L,reset:tt}}function Jm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new Ft,l=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,C){return u?new OffscreenCanvas(k,C):Os("canvas")}function m(k,C,D){let z=1,nt=Ot(k);if((nt.width>D||nt.height>D)&&(z=D/Math.max(nt.width,nt.height)),z<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let w=Math.floor(z*nt.width),q=Math.floor(z*nt.height);h===void 0&&(h=g(w,q));let it=C?g(w,q):h;return it.width=w,it.height=q,it.getContext("2d").drawImage(k,0,0,w,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+w+"x"+q+")."),it}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),k;return k}function f(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function I(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(k,C,D,z,nt=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let w=C;if(C===i.RED&&(D===i.FLOAT&&(w=i.R32F),D===i.HALF_FLOAT&&(w=i.R16F),D===i.UNSIGNED_BYTE&&(w=i.R8)),C===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(w=i.R8UI),D===i.UNSIGNED_SHORT&&(w=i.R16UI),D===i.UNSIGNED_INT&&(w=i.R32UI),D===i.BYTE&&(w=i.R8I),D===i.SHORT&&(w=i.R16I),D===i.INT&&(w=i.R32I)),C===i.RG&&(D===i.FLOAT&&(w=i.RG32F),D===i.HALF_FLOAT&&(w=i.RG16F),D===i.UNSIGNED_BYTE&&(w=i.RG8)),C===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(w=i.RG8UI),D===i.UNSIGNED_SHORT&&(w=i.RG16UI),D===i.UNSIGNED_INT&&(w=i.RG32UI),D===i.BYTE&&(w=i.RG8I),D===i.SHORT&&(w=i.RG16I),D===i.INT&&(w=i.RG32I)),C===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(w=i.RGB8UI),D===i.UNSIGNED_SHORT&&(w=i.RGB16UI),D===i.UNSIGNED_INT&&(w=i.RGB32UI),D===i.BYTE&&(w=i.RGB8I),D===i.SHORT&&(w=i.RGB16I),D===i.INT&&(w=i.RGB32I)),C===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),D===i.UNSIGNED_INT&&(w=i.RGBA32UI),D===i.BYTE&&(w=i.RGBA8I),D===i.SHORT&&(w=i.RGBA16I),D===i.INT&&(w=i.RGBA32I)),C===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),C===i.RGBA){let q=nt?Dr:se.getTransfer(z);D===i.FLOAT&&(w=i.RGBA32F),D===i.HALF_FLOAT&&(w=i.RGBA16F),D===i.UNSIGNED_BYTE&&(w=q===he?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&t.get("EXT_color_buffer_float"),w}function B(k,C){let D;return k?C===null||C===li||C===js?D=i.DEPTH24_STENCIL8:C===ei?D=i.DEPTH32F_STENCIL8:C===Zs&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===li||C===js?D=i.DEPTH_COMPONENT24:C===ei?D=i.DEPTH_COMPONENT32F:C===Zs&&(D=i.DEPTH_COMPONENT16),D}function S(k,C){return f(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ve&&k.minFilter!==Ue?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function b(k){let C=k.target;C.removeEventListener("dispose",b),Y(C),C.isVideoTexture&&l.delete(C)}function G(k){let C=k.target;C.removeEventListener("dispose",G),_(C)}function Y(k){let C=n.get(k);if(C.__webglInit===void 0)return;let D=k.source,z=d.get(D);if(z){let nt=z[C.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(k),Object.keys(z).length===0&&d.delete(D)}n.remove(k)}function M(k){let C=n.get(k);i.deleteTexture(C.__webglTexture);let D=k.source,z=d.get(D);delete z[C.__cacheKey],o.memory.textures--}function _(k){let C=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(C.__webglFramebuffer[z]))for(let nt=0;nt<C.__webglFramebuffer[z].length;nt++)i.deleteFramebuffer(C.__webglFramebuffer[z][nt]);else i.deleteFramebuffer(C.__webglFramebuffer[z]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[z])}else{if(Array.isArray(C.__webglFramebuffer))for(let z=0;z<C.__webglFramebuffer.length;z++)i.deleteFramebuffer(C.__webglFramebuffer[z]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let z=0;z<C.__webglColorRenderbuffer.length;z++)C.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[z]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let D=k.textures;for(let z=0,nt=D.length;z<nt;z++){let w=n.get(D[z]);w.__webglTexture&&(i.deleteTexture(w.__webglTexture),o.memory.textures--),n.remove(D[z])}n.remove(k)}let T=0;function R(){T=0}function W(){let k=T;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),T+=1,k}function P(k){let C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function J(k,C){let D=n.get(k);if(k.isVideoTexture&&vt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&D.__version!==k.version){let z=k.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(D,k,C);return}}else k.isExternalTexture&&(D.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+C)}function $(k,C){let D=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&D.__version!==k.version){ct(D,k,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+C)}function At(k,C){let D=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&D.__version!==k.version){ct(D,k,C);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+C)}function Z(k,C){let D=n.get(k);if(k.version>0&&D.__version!==k.version){K(D,k,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+C)}let dt={[$e]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},et={[Ve]:i.NEAREST,[Th]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},st={[Fh]:i.NEVER,[kh]:i.ALWAYS,[Ph]:i.LESS,[Tc]:i.LEQUAL,[Lh]:i.EQUAL,[Gh]:i.GEQUAL,[Nh]:i.GREATER,[Oh]:i.NOTEQUAL};function ut(k,C){if(C.type===ei&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ue||C.magFilter===ba||C.magFilter===Kr||C.magFilter===mn||C.minFilter===Ue||C.minFilter===ba||C.minFilter===Kr||C.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,dt[C.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,dt[C.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,dt[C.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,et[C.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,et[C.minFilter]),C.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,st[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ve||C.minFilter!==Kr&&C.minFilter!==mn||C.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function mt(k,C){let D=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",b));let z=C.source,nt=d.get(z);nt===void 0&&(nt={},d.set(z,nt));let w=P(C);if(w!==k.__cacheKey){nt[w]===void 0&&(nt[w]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),nt[w].usedTimes++;let q=nt[k.__cacheKey];q!==void 0&&(nt[k.__cacheKey].usedTimes--,q.usedTimes===0&&M(C)),k.__cacheKey=w,k.__webglTexture=nt[w].texture}return D}function It(k,C,D){return Math.floor(Math.floor(k/D)/C)}function St(k,C,D,z){let w=k.updateRanges;if(w.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,D,z,C.data);else{w.sort((Q,V)=>Q.start-V.start);let q=0;for(let Q=1;Q<w.length;Q++){let V=w[q],L=w[Q],N=V.start+V.count,O=It(L.start,C.width,4),tt=It(V.start,C.width,4);L.start<=N+1&&O===tt&&It(L.start+L.count-1,C.width,4)===O?V.count=Math.max(V.count,L.start+L.count-V.start):(++q,w[q]=L)}w.length=q+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),j=i.getParameter(i.UNPACK_SKIP_PIXELS),E=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Q=0,V=w.length;Q<V;Q++){let L=w[Q],N=Math.floor(L.start/4),O=Math.ceil(L.count/4),tt=N%C.width,U=Math.floor(N/C.width),ot=O,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,tt,U,ot,pt,D,z,C.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,E)}}function ct(k,C,D){let z=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(z=i.TEXTURE_3D);let nt=mt(k,C),w=C.source;e.bindTexture(z,k.__webglTexture,i.TEXTURE0+D);let q=n.get(w);if(w.version!==q.__version||nt===!0){e.activeTexture(i.TEXTURE0+D);let it=se.getPrimaries(se.workingColorSpace),j=C.colorSpace===vi?null:se.getPrimaries(C.colorSpace),E=C.colorSpace===vi||it===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let Q=m(C.image,!1,s.maxTextureSize);Q=Nt(C,Q);let V=r.convert(C.format,C.colorSpace),L=r.convert(C.type),N=v(C.internalFormat,V,L,C.colorSpace,C.isVideoTexture);ut(z,C);let O,tt=C.mipmaps,U=C.isVideoTexture!==!0,ot=q.__version===void 0||nt===!0,pt=w.dataReady,_t=S(C,Q);if(C.isDepthTexture)N=B(C.format===$s,C.type),ot&&(U?e.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,V,L,null));else if(C.isDataTexture)if(tt.length>0){U&&ot&&e.texStorage2D(i.TEXTURE_2D,_t,N,tt[0].width,tt[0].height);for(let yt=0,Bt=tt.length;yt<Bt;yt++)O=tt[yt],U?pt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,O.width,O.height,V,L,O.data):e.texImage2D(i.TEXTURE_2D,yt,N,O.width,O.height,0,V,L,O.data);C.generateMipmaps=!1}else U?(ot&&e.texStorage2D(i.TEXTURE_2D,_t,N,Q.width,Q.height),pt&&St(C,Q,V,L)):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,V,L,Q.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){U&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,N,tt[0].width,tt[0].height,Q.depth);for(let yt=0,Bt=tt.length;yt<Bt;yt++)if(O=tt[yt],C.format!==nn)if(V!==null)if(U){if(pt)if(C.layerUpdates.size>0){let Ut=Gc(O.width,O.height,C.format,C.type);for(let Vt of C.layerUpdates){let Zt=O.data.subarray(Vt*Ut/O.data.BYTES_PER_ELEMENT,(Vt+1)*Ut/O.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Vt,O.width,O.height,1,V,Zt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,O.width,O.height,Q.depth,V,O.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,N,O.width,O.height,Q.depth,0,O.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,O.width,O.height,Q.depth,V,L,O.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,N,O.width,O.height,Q.depth,0,V,L,O.data)}else{U&&ot&&e.texStorage2D(i.TEXTURE_2D,_t,N,tt[0].width,tt[0].height);for(let yt=0,Bt=tt.length;yt<Bt;yt++)O=tt[yt],C.format!==nn?V!==null?U?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,O.width,O.height,V,O.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,N,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,O.width,O.height,V,L,O.data):e.texImage2D(i.TEXTURE_2D,yt,N,O.width,O.height,0,V,L,O.data)}else if(C.isDataArrayTexture)if(U){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,N,Q.width,Q.height,Q.depth),pt)if(C.layerUpdates.size>0){let yt=Gc(Q.width,Q.height,C.format,C.type);for(let Bt of C.layerUpdates){let Ut=Q.data.subarray(Bt*yt/Q.data.BYTES_PER_ELEMENT,(Bt+1)*yt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,Q.width,Q.height,1,V,L,Ut)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,V,L,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,V,L,Q.data);else if(C.isData3DTexture)U?(ot&&e.texStorage3D(i.TEXTURE_3D,_t,N,Q.width,Q.height,Q.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,V,L,Q.data)):e.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,V,L,Q.data);else if(C.isFramebufferTexture){if(ot)if(U)e.texStorage2D(i.TEXTURE_2D,_t,N,Q.width,Q.height);else{let yt=Q.width,Bt=Q.height;for(let Ut=0;Ut<_t;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,N,yt,Bt,0,V,L,null),yt>>=1,Bt>>=1}}else if(tt.length>0){if(U&&ot){let yt=Ot(tt[0]);e.texStorage2D(i.TEXTURE_2D,_t,N,yt.width,yt.height)}for(let yt=0,Bt=tt.length;yt<Bt;yt++)O=tt[yt],U?pt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,V,L,O):e.texImage2D(i.TEXTURE_2D,yt,N,V,L,O);C.generateMipmaps=!1}else if(U){if(ot){let yt=Ot(Q);e.texStorage2D(i.TEXTURE_2D,_t,N,yt.width,yt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,V,L,Q)}else e.texImage2D(i.TEXTURE_2D,0,N,V,L,Q);f(C)&&p(z),q.__version=w.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function K(k,C,D){if(C.image.length!==6)return;let z=mt(k,C),nt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+D);let w=n.get(nt);if(nt.version!==w.__version||z===!0){e.activeTexture(i.TEXTURE0+D);let q=se.getPrimaries(se.workingColorSpace),it=C.colorSpace===vi?null:se.getPrimaries(C.colorSpace),j=C.colorSpace===vi||q===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let E=C.isCompressedTexture||C.image[0].isCompressedTexture,Q=C.image[0]&&C.image[0].isDataTexture,V=[];for(let Bt=0;Bt<6;Bt++)!E&&!Q?V[Bt]=m(C.image[Bt],!0,s.maxCubemapSize):V[Bt]=Q?C.image[Bt].image:C.image[Bt],V[Bt]=Nt(C,V[Bt]);let L=V[0],N=r.convert(C.format,C.colorSpace),O=r.convert(C.type),tt=v(C.internalFormat,N,O,C.colorSpace),U=C.isVideoTexture!==!0,ot=w.__version===void 0||z===!0,pt=nt.dataReady,_t=S(C,L);ut(i.TEXTURE_CUBE_MAP,C);let yt;if(E){U&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,tt,L.width,L.height);for(let Bt=0;Bt<6;Bt++){yt=V[Bt].mipmaps;for(let Ut=0;Ut<yt.length;Ut++){let Vt=yt[Ut];C.format!==nn?N!==null?U?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ut,0,0,Vt.width,Vt.height,N,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ut,tt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ut,0,0,Vt.width,Vt.height,N,O,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ut,tt,Vt.width,Vt.height,0,N,O,Vt.data)}}}else{if(yt=C.mipmaps,U&&ot){yt.length>0&&_t++;let Bt=Ot(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,tt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Q){U?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,V[Bt].width,V[Bt].height,N,O,V[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,tt,V[Bt].width,V[Bt].height,0,N,O,V[Bt].data);for(let Ut=0;Ut<yt.length;Ut++){let Zt=yt[Ut].image[Bt].image;U?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ut+1,0,0,Zt.width,Zt.height,N,O,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ut+1,tt,Zt.width,Zt.height,0,N,O,Zt.data)}}else{U?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,N,O,V[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,tt,N,O,V[Bt]);for(let Ut=0;Ut<yt.length;Ut++){let Vt=yt[Ut];U?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ut+1,0,0,N,O,Vt.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ut+1,tt,N,O,Vt.image[Bt])}}}f(C)&&p(i.TEXTURE_CUBE_MAP),w.__version=nt.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function ft(k,C,D,z,nt,w){let q=r.convert(D.format,D.colorSpace),it=r.convert(D.type),j=v(D.internalFormat,q,it,D.colorSpace),E=n.get(C),Q=n.get(D);if(Q.__renderTarget=C,!E.__hasExternalTextures){let V=Math.max(1,C.width>>w),L=Math.max(1,C.height>>w);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,w,j,V,L,C.depth,0,q,it,null):e.texImage2D(nt,w,j,V,L,0,q,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,nt,Q.__webglTexture,0,bt(C)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,nt,Q.__webglTexture,w),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(k,C,D){if(i.bindRenderbuffer(i.RENDERBUFFER,k),C.depthBuffer){let z=C.depthTexture,nt=z&&z.isDepthTexture?z.type:null,w=B(C.stencilBuffer,nt),q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=bt(C);xt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,w,C.width,C.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,w,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,w,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,k)}else{let z=C.textures;for(let nt=0;nt<z.length;nt++){let w=z[nt],q=r.convert(w.format,w.colorSpace),it=r.convert(w.type),j=v(w.internalFormat,q,it,w.colorSpace),E=bt(C);D&&xt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,E,j,C.width,C.height):xt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E,j,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,j,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(k,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(C.depthTexture);z.__renderTarget=C,(!z.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),J(C.depthTexture,0);let nt=z.__webglTexture,w=bt(C);if(C.depthTexture.format===Ls)xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(C.depthTexture.format===$s)xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function wt(k){let C=n.get(k),D=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){let z=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),z){let nt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,z.removeEventListener("dispose",nt)};z.addEventListener("dispose",nt),C.__depthDisposeCallback=nt}C.__boundDepthTexture=z}if(k.depthTexture&&!C.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let z=k.texture.mipmaps;z&&z.length>0?Mt(C.__webglFramebuffer[0],k):Mt(C.__webglFramebuffer,k)}else if(D){C.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[z]),C.__webglDepthbuffer[z]===void 0)C.__webglDepthbuffer[z]=i.createRenderbuffer(),Ct(C.__webglDepthbuffer[z],k,!1);else{let nt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=C.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,w)}}else{let z=k.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ct(C.__webglDepthbuffer,k,!1);else{let nt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,w),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,w)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(k,C,D){let z=n.get(k);C!==void 0&&ft(z.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&wt(k)}function H(k){let C=k.texture,D=n.get(k),z=n.get(C);k.addEventListener("dispose",G);let nt=k.textures,w=k.isWebGLCubeRenderTarget===!0,q=nt.length>1;if(q||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=C.version,o.memory.textures++),w){D.__webglFramebuffer=[];for(let it=0;it<6;it++)if(C.mipmaps&&C.mipmaps.length>0){D.__webglFramebuffer[it]=[];for(let j=0;j<C.mipmaps.length;j++)D.__webglFramebuffer[it][j]=i.createFramebuffer()}else D.__webglFramebuffer[it]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){D.__webglFramebuffer=[];for(let it=0;it<C.mipmaps.length;it++)D.__webglFramebuffer[it]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(q)for(let it=0,j=nt.length;it<j;it++){let E=n.get(nt[it]);E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&xt(k)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let it=0;it<nt.length;it++){let j=nt[it];D.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[it]);let E=r.convert(j.format,j.colorSpace),Q=r.convert(j.type),V=v(j.internalFormat,E,Q,j.colorSpace,k.isXRRenderTarget===!0),L=bt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,V,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,D.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(D.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(w){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),ut(i.TEXTURE_CUBE_MAP,C);for(let it=0;it<6;it++)if(C.mipmaps&&C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)ft(D.__webglFramebuffer[it][j],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,j);else ft(D.__webglFramebuffer[it],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);f(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(q){for(let it=0,j=nt.length;it<j;it++){let E=nt[it],Q=n.get(E),V=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(V=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Q.__webglTexture),ut(V,E),ft(D.__webglFramebuffer,k,E,i.COLOR_ATTACHMENT0+it,V,0),f(E)&&p(V)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(it=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,z.__webglTexture),ut(it,C),C.mipmaps&&C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)ft(D.__webglFramebuffer[j],k,C,i.COLOR_ATTACHMENT0,it,j);else ft(D.__webglFramebuffer,k,C,i.COLOR_ATTACHMENT0,it,0);f(C)&&p(it),e.unbindTexture()}k.depthBuffer&&wt(k)}function Rt(k){let C=k.textures;for(let D=0,z=C.length;D<z;D++){let nt=C[D];if(f(nt)){let w=I(k),q=n.get(nt).__webglTexture;e.bindTexture(w,q),p(w),e.unbindTexture()}}}let Qt=[],rt=[];function lt(k){if(k.samples>0){if(xt(k)===!1){let C=k.textures,D=k.width,z=k.height,nt=i.COLOR_BUFFER_BIT,w=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(k),it=C.length>1;if(it)for(let E=0;E<C.length;E++)e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer);let j=k.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let E=0;E<C.length;E++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[E]);let Q=n.get(C[E]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,D,z,0,0,D,z,nt,i.NEAREST),c===!0&&(Qt.length=0,rt.length=0,Qt.push(i.COLOR_ATTACHMENT0+E),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Qt.push(w),rt.push(w),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let E=0;E<C.length;E++){e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,q.__webglColorRenderbuffer[E]);let Q=n.get(C[E]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let C=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function bt(k){return Math.min(s.maxSamples,k.samples)}function xt(k){let C=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function vt(k){let C=o.render.frame;l.get(k)!==C&&(l.set(k,C),k.update())}function Nt(k,C){let D=k.colorSpace,z=k.format,nt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||D!==ss&&D!==vi&&(se.getTransfer(D)===he?(z!==nn||nt!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),C}function Ot(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(A.width=k.naturalWidth||k.width,A.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(A.width=k.displayWidth,A.height=k.displayHeight):(A.width=k.width,A.height=k.height),A}this.allocateTextureUnit=W,this.resetTextureUnits=R,this.setTexture2D=J,this.setTexture2DArray=$,this.setTexture3D=At,this.setTextureCube=Z,this.rebindTextures=Tt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=xt}function Km(i,t){function e(n,s=vi){let r,o=se.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===yc)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===bc)return i.RGB;if(n===nn)return i.RGBA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===tr)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===qr||n===Zr||n===jr||n===$r)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===La||n===Na||n===Oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===ka||n===Ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===ka)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Va||n===Ya||n===Wa||n===Xa||n===Ja||n===Ka||n===qa||n===Za||n===ja||n===$a||n===tA||n===eA||n===nA)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tA)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eA)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nA)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===iA||n===sA||n===rA)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===iA)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oA||n===aA||n===AA||n===cA)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===aA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===AA)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zm=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:qm,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tl=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,A=null,l=null,h=null,d=null,u=null,g=null,m=typeof XRWebGLBinding<"u",f=new $c,p={},I=e.getContextAttributes(),v=null,B=null,S=[],b=[],G=new Ft,Y=null,M=new Ce;M.viewport=new oe;let _=new Ce;_.viewport=new oe;let T=[M,_],R=new ga,W=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let K=S[ct];return K===void 0&&(K=new zs,S[ct]=K),K.getTargetRaySpace()},this.getControllerGrip=function(ct){let K=S[ct];return K===void 0&&(K=new zs,S[ct]=K),K.getGripSpace()},this.getHand=function(ct){let K=S[ct];return K===void 0&&(K=new zs,S[ct]=K),K.getHandSpace()};function J(ct){let K=b.indexOf(ct.inputSource);if(K===-1)return;let ft=S[K];ft!==void 0&&(ft.update(ct.inputSource,ct.frame,A||o),ft.dispatchEvent({type:ct.type,data:ct.inputSource}))}function $(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",At);for(let ct=0;ct<S.length;ct++){let K=b[ct];K!==null&&(b[ct]=null,S[ct].disconnect(K))}W=null,P=null,f.reset();for(let ct in p)delete p[ct];t.setRenderTarget(v),u=null,d=null,h=null,s=null,B=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(Y),t.setSize(G.width,G.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(ct){A=ct},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",$),s.addEventListener("inputsourceschange",At),I.xrCompatible!==!0&&await e.makeXRCompatible(),Y=t.getPixelRatio(),t.getSize(G),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Ct=null,Mt=null;I.depth&&(Mt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=I.stencil?$s:Ls,Ct=I.stencil?js:li);let wt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),B=new en(d.textureWidth,d.textureHeight,{format:nn,type:ln,depthTexture:new os(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),B=new en(u.framebufferWidth,u.framebufferHeight,{format:nn,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(c),A=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function At(ct){for(let K=0;K<ct.removed.length;K++){let ft=ct.removed[K],Ct=b.indexOf(ft);Ct>=0&&(b[Ct]=null,S[Ct].disconnect(ft))}for(let K=0;K<ct.added.length;K++){let ft=ct.added[K],Ct=b.indexOf(ft);if(Ct===-1){for(let wt=0;wt<S.length;wt++)if(wt>=b.length){b.push(ft),Ct=wt;break}else if(b[wt]===null){b[wt]=ft,Ct=wt;break}if(Ct===-1)break}let Mt=S[Ct];Mt&&Mt.connect(ft)}}let Z=new X,dt=new X;function et(ct,K,ft){Z.setFromMatrixPosition(K.matrixWorld),dt.setFromMatrixPosition(ft.matrixWorld);let Ct=Z.distanceTo(dt),Mt=K.projectionMatrix.elements,wt=ft.projectionMatrix.elements,Tt=Mt[14]/(Mt[10]-1),H=Mt[14]/(Mt[10]+1),Rt=(Mt[9]+1)/Mt[5],Qt=(Mt[9]-1)/Mt[5],rt=(Mt[8]-1)/Mt[0],lt=(wt[8]+1)/wt[0],bt=Tt*rt,xt=Tt*lt,vt=Ct/(-rt+lt),Nt=vt*-rt;if(K.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Nt),ct.translateZ(vt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Mt[10]===-1)ct.projectionMatrix.copy(K.projectionMatrix),ct.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ot=Tt+vt,k=H+vt,C=bt-Nt,D=xt+(Ct-Nt),z=Rt*H/k*Ot,nt=Qt*H/k*Ot;ct.projectionMatrix.makePerspective(C,D,z,nt,Ot,k),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function st(ct,K){K===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(K.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let K=ct.near,ft=ct.far;f.texture!==null&&(f.depthNear>0&&(K=f.depthNear),f.depthFar>0&&(ft=f.depthFar)),R.near=_.near=M.near=K,R.far=_.far=M.far=ft,(W!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),W=R.near,P=R.far),R.layers.mask=ct.layers.mask|6,M.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let Ct=ct.parent,Mt=R.cameras;st(R,Ct);for(let wt=0;wt<Mt.length;wt++)st(Mt[wt],Ct);Mt.length===2?et(R,M,_):R.projectionMatrix.copy(M.projectionMatrix),ut(ct,R,Ct)};function ut(ct,K,ft){ft===null?ct.matrix.copy(K.matrixWorld):(ct.matrix.copy(ft.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(K.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(K.projectionMatrix),ct.projectionMatrixInverse.copy(K.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Ns*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(ct){c=ct,d!==null&&(d.fixedFoveation=ct),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ct)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(R)},this.getCameraTexture=function(ct){return p[ct]};let mt=null;function It(ct,K){if(l=K.getViewerPose(A||o),g=K,l!==null){let ft=l.views;u!==null&&(t.setRenderTargetFramebuffer(B,u.framebuffer),t.setRenderTarget(B));let Ct=!1;ft.length!==R.cameras.length&&(R.cameras.length=0,Ct=!0);for(let H=0;H<ft.length;H++){let Rt=ft[H],Qt=null;if(u!==null)Qt=u.getViewport(Rt);else{let lt=h.getViewSubImage(d,Rt);Qt=lt.viewport,H===0&&(t.setRenderTargetTextures(B,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(B))}let rt=T[H];rt===void 0&&(rt=new Ce,rt.layers.enable(H),rt.viewport=new oe,T[H]=rt),rt.matrix.fromArray(Rt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Rt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),H===0&&(R.matrix.copy(rt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ct===!0&&R.cameras.push(rt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let H=h.getDepthInformation(ft[0]);H&&H.isValid&&H.texture&&f.init(H,s.renderState)}if(Mt&&Mt.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let H=0;H<ft.length;H++){let Rt=ft[H].camera;if(Rt){let Qt=p[Rt];Qt||(Qt=new kr,p[Rt]=Qt);let rt=h.getCameraImage(Rt);Qt.sourceTexture=rt}}}}for(let ft=0;ft<S.length;ft++){let Ct=b[ft],Mt=S[ft];Ct!==null&&Mt!==void 0&&Mt.update(Ct,K,A||o)}mt&&mt(ct,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let St=new pu;St.setAnimationLoop(It),this.setAnimationLoop=function(ct){mt=ct},this.dispose=function(){}}},ds=new Gn,jm=new ae;function $m(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Pc(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,I,v,B){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),h(f,p)):p.isMeshPhongMaterial?(r(f,p),l(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&u(f,p,B)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),m(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,I,v):p.isSpriteMaterial?A(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Pe&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Pe&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let I=t.get(p),v=I.envMap,B=I.envMapRotation;v&&(f.envMap.value=v,ds.copy(B),ds.x*=-1,ds.y*=-1,ds.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),f.envMapRotation.value.setFromMatrix4(jm.makeRotationFromEuler(ds)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,I,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*I,f.scale.value=v*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function A(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function u(f,p,I){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=I.texture,f.transmissionSamplerSize.value.set(I.width,I.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function m(f,p){let I=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(I.matrixWorld),f.nearDistance.value=I.shadow.camera.near,f.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,v){let B=v.program;n.uniformBlockBinding(I,B)}function A(I,v){let B=s[I.id];B===void 0&&(g(I),B=l(I),s[I.id]=B,I.addEventListener("dispose",f));let S=v.program;n.updateUBOMapping(I,S);let b=t.render.frame;r[I.id]!==b&&(d(I),r[I.id]=b)}function l(I){let v=h();I.__bindingPointIndex=v;let B=i.createBuffer(),S=I.__size,b=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,B),B}function h(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(I){let v=s[I.id],B=I.uniforms,S=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,G=B.length;b<G;b++){let Y=Array.isArray(B[b])?B[b]:[B[b]];for(let M=0,_=Y.length;M<_;M++){let T=Y[M];if(u(T,b,M,S)===!0){let R=T.__offset,W=Array.isArray(T.value)?T.value:[T.value],P=0;for(let J=0;J<W.length;J++){let $=W[J],At=m($);typeof $=="number"||typeof $=="boolean"?(T.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,R+P,T.__data)):$.isMatrix3?(T.__data[0]=$.elements[0],T.__data[1]=$.elements[1],T.__data[2]=$.elements[2],T.__data[3]=0,T.__data[4]=$.elements[3],T.__data[5]=$.elements[4],T.__data[6]=$.elements[5],T.__data[7]=0,T.__data[8]=$.elements[6],T.__data[9]=$.elements[7],T.__data[10]=$.elements[8],T.__data[11]=0):($.toArray(T.__data,P),P+=At.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(I,v,B,S){let b=I.value,G=v+"_"+B;if(S[G]===void 0)return typeof b=="number"||typeof b=="boolean"?S[G]=b:S[G]=b.clone(),!0;{let Y=S[G];if(typeof b=="number"||typeof b=="boolean"){if(Y!==b)return S[G]=b,!0}else if(Y.equals(b)===!1)return Y.copy(b),!0}return!1}function g(I){let v=I.uniforms,B=0,S=16;for(let G=0,Y=v.length;G<Y;G++){let M=Array.isArray(v[G])?v[G]:[v[G]];for(let _=0,T=M.length;_<T;_++){let R=M[_],W=Array.isArray(R.value)?R.value:[R.value];for(let P=0,J=W.length;P<J;P++){let $=W[P],At=m($),Z=B%S,dt=Z%At.boundary,et=Z+dt;B+=dt,et!==0&&S-et<At.storage&&(B+=S-et),R.__data=new Float32Array(At.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=B,B+=At.storage}}}let b=B%S;return b>0&&(B+=S-b),I.__size=B,I.__cache={},this}function m(I){let v={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(v.boundary=4,v.storage=4):I.isVector2?(v.boundary=8,v.storage=8):I.isVector3||I.isColor?(v.boundary=16,v.storage=12):I.isVector4?(v.boundary=16,v.storage=16):I.isMatrix3?(v.boundary=48,v.storage=48):I.isMatrix4?(v.boundary=64,v.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),v}function f(I){let v=I.target;v.removeEventListener("dispose",f);let B=o.indexOf(v.__bindingPointIndex);o.splice(B,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:A,dispose:p}}var gA=class{constructor(t={}){let{canvas:e=Hh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:A=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),m=new Int32Array(4),f=null,p=null,I=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,S=!1;this._outputColorSpace=Be;let b=0,G=0,Y=null,M=-1,_=null,T=new oe,R=new oe,W=null,P=new Gt(0),J=0,$=e.width,At=e.height,Z=1,dt=null,et=null,st=new oe(0,0,$,At),ut=new oe(0,0,$,At),mt=!1,It=new Ys,St=!1,ct=!1,K=new ae,ft=new X,Ct=new oe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Tt(){return Y===null?Z:1}let H=n;function Rt(F,at){return e.getContext(F,at)}try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:A,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",yt,!1),H===null){let at="webgl2";if(H=Rt(at,F),H===null)throw Rt(at)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Qt,rt,lt,bt,xt,vt,Nt,Ot,k,C,D,z,nt,w,q,it,j,E,Q,V,L,N,O,tt;function U(){Qt=new Eg(H),Qt.init(),N=new Km(H,Qt),rt=new hg(H,Qt,t,N),lt=new Xm(H,Qt),rt.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),bt=new xg(H),xt=new Um,vt=new Jm(H,Qt,lt,xt,rt,N,bt),Nt=new fg(B),Ot=new mg(B),k=new vd(H),O=new cg(H,k),C=new Bg(H,k,bt,O),D=new _g(H,C,k,bt),Q=new Mg(H,rt,vt),it=new ug(xt),z=new Rm(B,Nt,Ot,Qt,rt,O,it),nt=new $m(B,xt),w=new Pm,q=new Hm(Qt),E=new Ag(B,Nt,Ot,lt,D,u,c),j=new Ym(B,D,rt),tt=new t1(H,bt,rt,lt),V=new lg(H,Qt,bt),L=new Cg(H,Qt,bt),bt.programs=z.programs,B.capabilities=rt,B.extensions=Qt,B.properties=xt,B.renderLists=w,B.shadowMap=j,B.state=lt,B.info=bt}U();let ot=new tl(B,H);this.xr=ot,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let F=Qt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Qt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(F){F!==void 0&&(Z=F,this.setSize($,At,!1))},this.getSize=function(F){return F.set($,At)},this.setSize=function(F,at,gt=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=F,At=at,e.width=Math.floor(F*Z),e.height=Math.floor(at*Z),gt===!0&&(e.style.width=F+"px",e.style.height=at+"px"),this.setViewport(0,0,F,at)},this.getDrawingBufferSize=function(F){return F.set($*Z,At*Z).floor()},this.setDrawingBufferSize=function(F,at,gt){$=F,At=at,Z=gt,e.width=Math.floor(F*gt),e.height=Math.floor(at*gt),this.setViewport(0,0,F,at)},this.getCurrentViewport=function(F){return F.copy(T)},this.getViewport=function(F){return F.copy(st)},this.setViewport=function(F,at,gt,Et){F.isVector4?st.set(F.x,F.y,F.z,F.w):st.set(F,at,gt,Et),lt.viewport(T.copy(st).multiplyScalar(Z).round())},this.getScissor=function(F){return F.copy(ut)},this.setScissor=function(F,at,gt,Et){F.isVector4?ut.set(F.x,F.y,F.z,F.w):ut.set(F,at,gt,Et),lt.scissor(R.copy(ut).multiplyScalar(Z).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(F){lt.setScissorTest(mt=F)},this.setOpaqueSort=function(F){dt=F},this.setTransparentSort=function(F){et=F},this.getClearColor=function(F){return F.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(F=!0,at=!0,gt=!0){let Et=0;if(F){let ht=!1;if(Y!==null){let Dt=Y.texture.format;ht=Dt===Fa||Dt===Ua||Dt===Ra}if(ht){let Dt=Y.texture.type,Lt=Dt===ln||Dt===li||Dt===Zs||Dt===js||Dt===Ta||Dt===Da,zt=E.getClearColor(),Ht=E.getClearAlpha(),Jt=zt.r,Kt=zt.g,Yt=zt.b;Lt?(g[0]=Jt,g[1]=Kt,g[2]=Yt,g[3]=Ht,H.clearBufferuiv(H.COLOR,0,g)):(m[0]=Jt,m[1]=Kt,m[2]=Yt,m[3]=Ht,H.clearBufferiv(H.COLOR,0,m))}else Et|=H.COLOR_BUFFER_BIT}at&&(Et|=H.DEPTH_BUFFER_BIT),gt&&(Et|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),E.dispose(),w.dispose(),q.dispose(),xt.dispose(),Nt.dispose(),Ot.dispose(),D.dispose(),O.dispose(),tt.dispose(),z.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Me),ot.removeEventListener("sessionend",Un),Qe.stop()};function pt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let F=bt.autoReset,at=j.enabled,gt=j.autoUpdate,Et=j.needsUpdate,ht=j.type;U(),bt.autoReset=F,j.enabled=at,j.autoUpdate=gt,j.needsUpdate=Et,j.type=ht}function yt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Bt(F){let at=F.target;at.removeEventListener("dispose",Bt),Ut(at)}function Ut(F){Vt(F),xt.remove(F)}function Vt(F){let at=xt.get(F).programs;at!==void 0&&(at.forEach(function(gt){z.releaseProgram(gt)}),F.isShaderMaterial&&z.releaseShaderCache(F))}this.renderBufferDirect=function(F,at,gt,Et,ht,Dt){at===null&&(at=Mt);let Lt=ht.isMesh&&ht.matrixWorld.determinant()<0,zt=ff(F,at,gt,Et,ht);lt.setMaterial(Et,Lt);let Ht=gt.index,Jt=1;if(Et.wireframe===!0){if(Ht=C.getWireframeAttribute(gt),Ht===void 0)return;Jt=2}let Kt=gt.drawRange,Yt=gt.attributes.position,re=Kt.start*Jt,ue=(Kt.start+Kt.count)*Jt;Dt!==null&&(re=Math.max(re,Dt.start*Jt),ue=Math.min(ue,(Dt.start+Dt.count)*Jt)),Ht!==null?(re=Math.max(re,0),ue=Math.min(ue,Ht.count)):Yt!=null&&(re=Math.max(re,0),ue=Math.min(ue,Yt.count));let ve=ue-re;if(ve<0||ve===1/0)return;O.setup(ht,Et,zt,gt,Ht);let ge,de=V;if(Ht!==null&&(ge=k.get(Ht),de=L,de.setIndex(ge)),ht.isMesh)Et.wireframe===!0?(lt.setLineWidth(Et.wireframeLinewidth*Tt()),de.setMode(H.LINES)):de.setMode(H.TRIANGLES);else if(ht.isLine){let Xt=Et.linewidth;Xt===void 0&&(Xt=1),lt.setLineWidth(Xt*Tt()),ht.isLineSegments?de.setMode(H.LINES):ht.isLineLoop?de.setMode(H.LINE_LOOP):de.setMode(H.LINE_STRIP)}else ht.isPoints?de.setMode(H.POINTS):ht.isSprite&&de.setMode(H.TRIANGLES);if(ht.isBatchedMesh)if(ht._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount,ht._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))de.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Xt=ht._multiDrawStarts,_e=ht._multiDrawCounts,ce=ht._multiDrawCount,Cn=Ht?k.get(Ht).bytesPerElement:1,Cs=xt.get(Et).currentProgram.getUniforms();for(let xn=0;xn<ce;xn++)Cs.setValue(H,"_gl_DrawID",xn),de.render(Xt[xn]/Cn,_e[xn])}else if(ht.isInstancedMesh)de.renderInstances(re,ve,ht.count);else if(gt.isInstancedBufferGeometry){let Xt=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,_e=Math.min(gt.instanceCount,Xt);de.renderInstances(re,ve,_e)}else de.render(re,ve)};function Zt(F,at,gt){F.transparent===!0&&F.side===pe&&F.forceSinglePass===!1?(F.side=Pe,F.needsUpdate=!0,Bs(F,at,gt),F.side=xi,F.needsUpdate=!0,Bs(F,at,gt),F.side=pe):Bs(F,at,gt)}this.compile=function(F,at,gt=null){gt===null&&(gt=F),p=q.get(gt),p.init(at),v.push(p),gt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(at.layers)&&(p.pushLight(ht),ht.castShadow&&p.pushShadow(ht))}),F!==gt&&F.traverseVisible(function(ht){ht.isLight&&ht.layers.test(at.layers)&&(p.pushLight(ht),ht.castShadow&&p.pushShadow(ht))}),p.setupLights();let Et=new Set;return F.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Dt=ht.material;if(Dt)if(Array.isArray(Dt))for(let Lt=0;Lt<Dt.length;Lt++){let zt=Dt[Lt];Zt(zt,gt,ht),Et.add(zt)}else Zt(Dt,gt,ht),Et.add(Dt)}),p=v.pop(),Et},this.compileAsync=function(F,at,gt=null){let Et=this.compile(F,at,gt);return new Promise(ht=>{function Dt(){if(Et.forEach(function(Lt){xt.get(Lt).currentProgram.isReady()&&Et.delete(Lt)}),Et.size===0){ht(F);return}setTimeout(Dt,10)}Qt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Wt=null;function qe(F){Wt&&Wt(F)}function Me(){Qe.stop()}function Un(){Qe.start()}let Qe=new pu;Qe.setAnimationLoop(qe),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(F){Wt=F,ot.setAnimationLoop(F),F===null?Qe.stop():Qe.start()},ot.addEventListener("sessionstart",Me),ot.addEventListener("sessionend",Un),this.render=function(F,at){if(at!==void 0&&at.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(at),at=ot.getCamera()),F.isScene===!0&&F.onBeforeRender(B,F,at,Y),p=q.get(F,v.length),p.init(at),v.push(p),K.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),It.setFromProjectionMatrix(K,Zn,at.reversedDepth),ct=this.localClippingEnabled,St=it.init(this.clippingPlanes,ct),f=w.get(F,I.length),f.init(),I.push(f),ot.enabled===!0&&ot.isPresenting===!0){let Dt=B.xr.getDepthSensingMesh();Dt!==null&&Fn(Dt,at,-1/0,B.sortObjects)}Fn(F,at,0,B.sortObjects),f.finish(),B.sortObjects===!0&&f.sort(dt,et),wt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,wt&&E.addToRenderList(f,F),this.info.render.frame++,St===!0&&it.beginShadows();let gt=p.state.shadowsArray;j.render(gt,F,at),St===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let Et=f.opaque,ht=f.transmissive;if(p.setupLights(),at.isArrayCamera){let Dt=at.cameras;if(ht.length>0)for(let Lt=0,zt=Dt.length;Lt<zt;Lt++){let Ht=Dt[Lt];di(Et,ht,F,Ht)}wt&&E.render(F);for(let Lt=0,zt=Dt.length;Lt<zt;Lt++){let Ht=Dt[Lt];Bn(f,F,Ht,Ht.viewport)}}else ht.length>0&&di(Et,ht,F,at),wt&&E.render(F),Bn(f,F,at);Y!==null&&G===0&&(vt.updateMultisampleRenderTarget(Y),vt.updateRenderTargetMipmap(Y)),F.isScene===!0&&F.onAfterRender(B,F,at),O.resetDefaultState(),M=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],St===!0&&it.setGlobalState(B.clippingPlanes,p.state.camera)):p=null,I.pop(),I.length>0?f=I[I.length-1]:f=null};function Fn(F,at,gt,Et){if(F.visible===!1)return;if(F.layers.test(at.layers)){if(F.isGroup)gt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(at);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||It.intersectsSprite(F)){Et&&Ct.setFromMatrixPosition(F.matrixWorld).applyMatrix4(K);let Lt=D.update(F),zt=F.material;zt.visible&&f.push(F,Lt,zt,gt,Ct.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||It.intersectsObject(F))){let Lt=D.update(F),zt=F.material;if(Et&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ct.copy(F.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ct.copy(Lt.boundingSphere.center)),Ct.applyMatrix4(F.matrixWorld).applyMatrix4(K)),Array.isArray(zt)){let Ht=Lt.groups;for(let Jt=0,Kt=Ht.length;Jt<Kt;Jt++){let Yt=Ht[Jt],re=zt[Yt.materialIndex];re&&re.visible&&f.push(F,Lt,re,gt,Ct.z,Yt)}}else zt.visible&&f.push(F,Lt,zt,gt,Ct.z,null)}}let Dt=F.children;for(let Lt=0,zt=Dt.length;Lt<zt;Lt++)Fn(Dt[Lt],at,gt,Et)}function Bn(F,at,gt,Et){let ht=F.opaque,Dt=F.transmissive,Lt=F.transparent;p.setupLightsView(gt),St===!0&&it.setGlobalState(B.clippingPlanes,gt),Et&&lt.viewport(T.copy(Et)),ht.length>0&&Es(ht,at,gt),Dt.length>0&&Es(Dt,at,gt),Lt.length>0&&Es(Lt,at,gt),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function di(F,at,gt,Et){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Et.id]===void 0&&(p.state.transmissionRenderTarget[Et.id]=new en(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Sn:ln,minFilter:mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let Dt=p.state.transmissionRenderTarget[Et.id],Lt=Et.viewport||T;Dt.setSize(Lt.z*B.transmissionResolutionScale,Lt.w*B.transmissionResolutionScale);let zt=B.getRenderTarget(),Ht=B.getActiveCubeFace(),Jt=B.getActiveMipmapLevel();B.setRenderTarget(Dt),B.getClearColor(P),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),wt&&E.render(gt);let Kt=B.toneMapping;B.toneMapping=Ii;let Yt=Et.viewport;if(Et.viewport!==void 0&&(Et.viewport=void 0),p.setupLightsView(Et),St===!0&&it.setGlobalState(B.clippingPlanes,Et),Es(F,gt,Et),vt.updateMultisampleRenderTarget(Dt),vt.updateRenderTargetMipmap(Dt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ue=0,ve=at.length;ue<ve;ue++){let ge=at[ue],de=ge.object,Xt=ge.geometry,_e=ge.material,ce=ge.group;if(_e.side===pe&&de.layers.test(Et.layers)){let Cn=_e.side;_e.side=Pe,_e.needsUpdate=!0,Er(de,gt,Et,Xt,_e,ce),_e.side=Cn,_e.needsUpdate=!0,re=!0}}re===!0&&(vt.updateMultisampleRenderTarget(Dt),vt.updateRenderTargetMipmap(Dt))}B.setRenderTarget(zt,Ht,Jt),B.setClearColor(P,J),Yt!==void 0&&(Et.viewport=Yt),B.toneMapping=Kt}function Es(F,at,gt){let Et=at.isScene===!0?at.overrideMaterial:null;for(let ht=0,Dt=F.length;ht<Dt;ht++){let Lt=F[ht],zt=Lt.object,Ht=Lt.geometry,Jt=Lt.group,Kt=Lt.material;Kt.allowOverride===!0&&Et!==null&&(Kt=Et),zt.layers.test(gt.layers)&&Er(zt,at,gt,Ht,Kt,Jt)}}function Er(F,at,gt,Et,ht,Dt){F.onBeforeRender(B,at,gt,Et,ht,Dt),F.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ht.onBeforeRender(B,at,gt,Et,F,Dt),ht.transparent===!0&&ht.side===pe&&ht.forceSinglePass===!1?(ht.side=Pe,ht.needsUpdate=!0,B.renderBufferDirect(gt,at,Et,ht,F,Dt),ht.side=xi,ht.needsUpdate=!0,B.renderBufferDirect(gt,at,Et,ht,F,Dt),ht.side=pe):B.renderBufferDirect(gt,at,Et,ht,F,Dt),F.onAfterRender(B,at,gt,Et,ht,Dt)}function Bs(F,at,gt){at.isScene!==!0&&(at=Mt);let Et=xt.get(F),ht=p.state.lights,Dt=p.state.shadowsArray,Lt=ht.state.version,zt=z.getParameters(F,ht.state,Dt,at,gt),Ht=z.getProgramCacheKey(zt),Jt=Et.programs;Et.environment=F.isMeshStandardMaterial?at.environment:null,Et.fog=at.fog,Et.envMap=(F.isMeshStandardMaterial?Ot:Nt).get(F.envMap||Et.environment),Et.envMapRotation=Et.environment!==null&&F.envMap===null?at.environmentRotation:F.envMapRotation,Jt===void 0&&(F.addEventListener("dispose",Bt),Jt=new Map,Et.programs=Jt);let Kt=Jt.get(Ht);if(Kt!==void 0){if(Et.currentProgram===Kt&&Et.lightsStateVersion===Lt)return Co(F,zt),Kt}else zt.uniforms=z.getUniforms(F),F.onBeforeCompile(zt,B),Kt=z.acquireProgram(zt,Ht),Jt.set(Ht,Kt),Et.uniforms=zt.uniforms;let Yt=Et.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Yt.clippingPlanes=it.uniform),Co(F,zt),Et.needsLights=pf(F),Et.lightsStateVersion=Lt,Et.needsLights&&(Yt.ambientLightColor.value=ht.state.ambient,Yt.lightProbe.value=ht.state.probe,Yt.directionalLights.value=ht.state.directional,Yt.directionalLightShadows.value=ht.state.directionalShadow,Yt.spotLights.value=ht.state.spot,Yt.spotLightShadows.value=ht.state.spotShadow,Yt.rectAreaLights.value=ht.state.rectArea,Yt.ltc_1.value=ht.state.rectAreaLTC1,Yt.ltc_2.value=ht.state.rectAreaLTC2,Yt.pointLights.value=ht.state.point,Yt.pointLightShadows.value=ht.state.pointShadow,Yt.hemisphereLights.value=ht.state.hemi,Yt.directionalShadowMap.value=ht.state.directionalShadowMap,Yt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Yt.spotShadowMap.value=ht.state.spotShadowMap,Yt.spotLightMatrix.value=ht.state.spotLightMatrix,Yt.spotLightMap.value=ht.state.spotLightMap,Yt.pointShadowMap.value=ht.state.pointShadowMap,Yt.pointShadowMatrix.value=ht.state.pointShadowMatrix),Et.currentProgram=Kt,Et.uniformsList=null,Kt}function Bo(F){if(F.uniformsList===null){let at=F.currentProgram.getUniforms();F.uniformsList=sr.seqWithValue(at.seq,F.uniforms)}return F.uniformsList}function Co(F,at){let gt=xt.get(F);gt.outputColorSpace=at.outputColorSpace,gt.batching=at.batching,gt.batchingColor=at.batchingColor,gt.instancing=at.instancing,gt.instancingColor=at.instancingColor,gt.instancingMorph=at.instancingMorph,gt.skinning=at.skinning,gt.morphTargets=at.morphTargets,gt.morphNormals=at.morphNormals,gt.morphColors=at.morphColors,gt.morphTargetsCount=at.morphTargetsCount,gt.numClippingPlanes=at.numClippingPlanes,gt.numIntersection=at.numClipIntersection,gt.vertexAlphas=at.vertexAlphas,gt.vertexTangents=at.vertexTangents,gt.toneMapping=at.toneMapping}function ff(F,at,gt,Et,ht){at.isScene!==!0&&(at=Mt),vt.resetTextureUnits();let Dt=at.fog,Lt=Et.isMeshStandardMaterial?at.environment:null,zt=Y===null?B.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ss,Ht=(Et.isMeshStandardMaterial?Ot:Nt).get(Et.envMap||Lt),Jt=Et.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Kt=!!gt.attributes.tangent&&(!!Et.normalMap||Et.anisotropy>0),Yt=!!gt.morphAttributes.position,re=!!gt.morphAttributes.normal,ue=!!gt.morphAttributes.color,ve=Ii;Et.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ve=B.toneMapping);let ge=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,de=ge!==void 0?ge.length:0,Xt=xt.get(Et),_e=p.state.lights;if(St===!0&&(ct===!0||F!==_)){let an=F===_&&Et.id===M;it.setState(Et,F,an)}let ce=!1;Et.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==_e.state.version||Xt.outputColorSpace!==zt||ht.isBatchedMesh&&Xt.batching===!1||!ht.isBatchedMesh&&Xt.batching===!0||ht.isBatchedMesh&&Xt.batchingColor===!0&&ht.colorTexture===null||ht.isBatchedMesh&&Xt.batchingColor===!1&&ht.colorTexture!==null||ht.isInstancedMesh&&Xt.instancing===!1||!ht.isInstancedMesh&&Xt.instancing===!0||ht.isSkinnedMesh&&Xt.skinning===!1||!ht.isSkinnedMesh&&Xt.skinning===!0||ht.isInstancedMesh&&Xt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Xt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Xt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Xt.instancingMorph===!1&&ht.morphTexture!==null||Xt.envMap!==Ht||Et.fog===!0&&Xt.fog!==Dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==it.numPlanes||Xt.numIntersection!==it.numIntersection)||Xt.vertexAlphas!==Jt||Xt.vertexTangents!==Kt||Xt.morphTargets!==Yt||Xt.morphNormals!==re||Xt.morphColors!==ue||Xt.toneMapping!==ve||Xt.morphTargetsCount!==de)&&(ce=!0):(ce=!0,Xt.__version=Et.version);let Cn=Xt.currentProgram;ce===!0&&(Cn=Bs(Et,at,ht));let Cs=!1,xn=!1,Br=!1,we=Cn.getUniforms(),Pn=Xt.uniforms;if(lt.useProgram(Cn.program)&&(Cs=!0,xn=!0,Br=!0),Et.id!==M&&(M=Et.id,xn=!0),Cs||_!==F){lt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),we.setValue(H,"projectionMatrix",F.projectionMatrix),we.setValue(H,"viewMatrix",F.matrixWorldInverse);let un=we.map.cameraPosition;un!==void 0&&un.setValue(H,ft.setFromMatrixPosition(F.matrixWorld)),rt.logarithmicDepthBuffer&&we.setValue(H,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Et.isMeshPhongMaterial||Et.isMeshToonMaterial||Et.isMeshLambertMaterial||Et.isMeshBasicMaterial||Et.isMeshStandardMaterial||Et.isShaderMaterial)&&we.setValue(H,"isOrthographic",F.isOrthographicCamera===!0),_!==F&&(_=F,xn=!0,Br=!0)}if(ht.isSkinnedMesh){we.setOptional(H,ht,"bindMatrix"),we.setOptional(H,ht,"bindMatrixInverse");let an=ht.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),we.setValue(H,"boneTexture",an.boneTexture,vt))}ht.isBatchedMesh&&(we.setOptional(H,ht,"batchingTexture"),we.setValue(H,"batchingTexture",ht._matricesTexture,vt),we.setOptional(H,ht,"batchingIdTexture"),we.setValue(H,"batchingIdTexture",ht._indirectTexture,vt),we.setOptional(H,ht,"batchingColorTexture"),ht._colorsTexture!==null&&we.setValue(H,"batchingColorTexture",ht._colorsTexture,vt));let Ln=gt.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Q.update(ht,gt,Cn),(xn||Xt.receiveShadow!==ht.receiveShadow)&&(Xt.receiveShadow=ht.receiveShadow,we.setValue(H,"receiveShadow",ht.receiveShadow)),Et.isMeshGouraudMaterial&&Et.envMap!==null&&(Pn.envMap.value=Ht,Pn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Et.isMeshStandardMaterial&&Et.envMap===null&&at.environment!==null&&(Pn.envMapIntensity.value=at.environmentIntensity),xn&&(we.setValue(H,"toneMappingExposure",B.toneMappingExposure),Xt.needsLights&&df(Pn,Br),Dt&&Et.fog===!0&&nt.refreshFogUniforms(Pn,Dt),nt.refreshMaterialUniforms(Pn,Et,Z,At,p.state.transmissionRenderTarget[F.id]),sr.upload(H,Bo(Xt),Pn,vt)),Et.isShaderMaterial&&Et.uniformsNeedUpdate===!0&&(sr.upload(H,Bo(Xt),Pn,vt),Et.uniformsNeedUpdate=!1),Et.isSpriteMaterial&&we.setValue(H,"center",ht.center),we.setValue(H,"modelViewMatrix",ht.modelViewMatrix),we.setValue(H,"normalMatrix",ht.normalMatrix),we.setValue(H,"modelMatrix",ht.matrixWorld),Et.isShaderMaterial||Et.isRawShaderMaterial){let an=Et.uniformsGroups;for(let un=0,PA=an.length;un<PA;un++){let Zi=an[un];tt.update(Zi,Cn),tt.bind(Zi,Cn)}}return Cn}function df(F,at){F.ambientLightColor.needsUpdate=at,F.lightProbe.needsUpdate=at,F.directionalLights.needsUpdate=at,F.directionalLightShadows.needsUpdate=at,F.pointLights.needsUpdate=at,F.pointLightShadows.needsUpdate=at,F.spotLights.needsUpdate=at,F.spotLightShadows.needsUpdate=at,F.rectAreaLights.needsUpdate=at,F.hemisphereLights.needsUpdate=at}function pf(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(F,at,gt){let Et=xt.get(F);Et.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,Et.__autoAllocateDepthBuffer===!1&&(Et.__useRenderToTexture=!1),xt.get(F.texture).__webglTexture=at,xt.get(F.depthTexture).__webglTexture=Et.__autoAllocateDepthBuffer?void 0:gt,Et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,at){let gt=xt.get(F);gt.__webglFramebuffer=at,gt.__useDefaultFramebuffer=at===void 0};let gf=H.createFramebuffer();this.setRenderTarget=function(F,at=0,gt=0){Y=F,b=at,G=gt;let Et=!0,ht=null,Dt=!1,Lt=!1;if(F){let Ht=xt.get(F);if(Ht.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(H.FRAMEBUFFER,null),Et=!1;else if(Ht.__webglFramebuffer===void 0)vt.setupRenderTarget(F);else if(Ht.__hasExternalTextures)vt.rebindTextures(F,xt.get(F.texture).__webglTexture,xt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Yt=F.depthTexture;if(Ht.__boundDepthTexture!==Yt){if(Yt!==null&&xt.has(Yt)&&(F.width!==Yt.image.width||F.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(F)}}let Jt=F.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Lt=!0);let Kt=xt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Kt[at])?ht=Kt[at][gt]:ht=Kt[at],Dt=!0):F.samples>0&&vt.useMultisampledRTT(F)===!1?ht=xt.get(F).__webglMultisampledFramebuffer:Array.isArray(Kt)?ht=Kt[gt]:ht=Kt,T.copy(F.viewport),R.copy(F.scissor),W=F.scissorTest}else T.copy(st).multiplyScalar(Z).floor(),R.copy(ut).multiplyScalar(Z).floor(),W=mt;if(gt!==0&&(ht=gf),lt.bindFramebuffer(H.FRAMEBUFFER,ht)&&Et&&lt.drawBuffers(F,ht),lt.viewport(T),lt.scissor(R),lt.setScissorTest(W),Dt){let Ht=xt.get(F.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ht.__webglTexture,gt)}else if(Lt){let Ht=at;for(let Jt=0;Jt<F.textures.length;Jt++){let Kt=xt.get(F.textures[Jt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Jt,Kt.__webglTexture,gt,Ht)}}else if(F!==null&&gt!==0){let Ht=xt.get(F.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ht.__webglTexture,gt)}M=-1},this.readRenderTargetPixels=function(F,at,gt,Et,ht,Dt,Lt,zt=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=xt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht){lt.bindFramebuffer(H.FRAMEBUFFER,Ht);try{let Jt=F.textures[zt],Kt=Jt.format,Yt=Jt.type;if(!rt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=F.width-Et&&gt>=0&&gt<=F.height-ht&&(F.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+zt),H.readPixels(at,gt,Et,ht,N.convert(Kt),N.convert(Yt),Dt))}finally{let Jt=Y!==null?xt.get(Y).__webglFramebuffer:null;lt.bindFramebuffer(H.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(F,at,gt,Et,ht,Dt,Lt,zt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=xt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht)if(at>=0&&at<=F.width-Et&&gt>=0&&gt<=F.height-ht){lt.bindFramebuffer(H.FRAMEBUFFER,Ht);let Jt=F.textures[zt],Kt=Jt.format,Yt=Jt.type;if(!rt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,re),H.bufferData(H.PIXEL_PACK_BUFFER,Dt.byteLength,H.STREAM_READ),F.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+zt),H.readPixels(at,gt,Et,ht,N.convert(Kt),N.convert(Yt),0);let ue=Y!==null?xt.get(Y).__webglFramebuffer:null;lt.bindFramebuffer(H.FRAMEBUFFER,ue);let ve=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await zh(H,ve,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,re),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Dt),H.deleteBuffer(re),H.deleteSync(ve),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,at=null,gt=0){let Et=Math.pow(2,-gt),ht=Math.floor(F.image.width*Et),Dt=Math.floor(F.image.height*Et),Lt=at!==null?at.x:0,zt=at!==null?at.y:0;vt.setTexture2D(F,0),H.copyTexSubImage2D(H.TEXTURE_2D,gt,0,0,Lt,zt,ht,Dt),lt.unbindTexture()};let mf=H.createFramebuffer(),Ef=H.createFramebuffer();this.copyTextureToTexture=function(F,at,gt=null,Et=null,ht=0,Dt=null){Dt===null&&(ht!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=ht,ht=0):Dt=0);let Lt,zt,Ht,Jt,Kt,Yt,re,ue,ve,ge=F.isCompressedTexture?F.mipmaps[Dt]:F.image;if(gt!==null)Lt=gt.max.x-gt.min.x,zt=gt.max.y-gt.min.y,Ht=gt.isBox3?gt.max.z-gt.min.z:1,Jt=gt.min.x,Kt=gt.min.y,Yt=gt.isBox3?gt.min.z:0;else{let Ln=Math.pow(2,-ht);Lt=Math.floor(ge.width*Ln),zt=Math.floor(ge.height*Ln),F.isDataArrayTexture?Ht=ge.depth:F.isData3DTexture?Ht=Math.floor(ge.depth*Ln):Ht=1,Jt=0,Kt=0,Yt=0}Et!==null?(re=Et.x,ue=Et.y,ve=Et.z):(re=0,ue=0,ve=0);let de=N.convert(at.format),Xt=N.convert(at.type),_e;at.isData3DTexture?(vt.setTexture3D(at,0),_e=H.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(vt.setTexture2DArray(at,0),_e=H.TEXTURE_2D_ARRAY):(vt.setTexture2D(at,0),_e=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,at.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,at.unpackAlignment);let ce=H.getParameter(H.UNPACK_ROW_LENGTH),Cn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Cs=H.getParameter(H.UNPACK_SKIP_PIXELS),xn=H.getParameter(H.UNPACK_SKIP_ROWS),Br=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ge.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ge.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Jt),H.pixelStorei(H.UNPACK_SKIP_ROWS,Kt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Yt);let we=F.isDataArrayTexture||F.isData3DTexture,Pn=at.isDataArrayTexture||at.isData3DTexture;if(F.isDepthTexture){let Ln=xt.get(F),an=xt.get(at),un=xt.get(Ln.__renderTarget),PA=xt.get(an.__renderTarget);lt.bindFramebuffer(H.READ_FRAMEBUFFER,un.__webglFramebuffer),lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,PA.__webglFramebuffer);for(let Zi=0;Zi<Ht;Zi++)we&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.get(F).__webglTexture,ht,Yt+Zi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.get(at).__webglTexture,Dt,ve+Zi)),H.blitFramebuffer(Jt,Kt,Lt,zt,re,ue,Lt,zt,H.DEPTH_BUFFER_BIT,H.NEAREST);lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ht!==0||F.isRenderTargetTexture||xt.has(F)){let Ln=xt.get(F),an=xt.get(at);lt.bindFramebuffer(H.READ_FRAMEBUFFER,mf),lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ef);for(let un=0;un<Ht;un++)we?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ln.__webglTexture,ht,Yt+un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ln.__webglTexture,ht),Pn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,Dt,ve+un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,Dt),ht!==0?H.blitFramebuffer(Jt,Kt,Lt,zt,re,ue,Lt,zt,H.COLOR_BUFFER_BIT,H.NEAREST):Pn?H.copyTexSubImage3D(_e,Dt,re,ue,ve+un,Jt,Kt,Lt,zt):H.copyTexSubImage2D(_e,Dt,re,ue,Jt,Kt,Lt,zt);lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pn?F.isDataTexture||F.isData3DTexture?H.texSubImage3D(_e,Dt,re,ue,ve,Lt,zt,Ht,de,Xt,ge.data):at.isCompressedArrayTexture?H.compressedTexSubImage3D(_e,Dt,re,ue,ve,Lt,zt,Ht,de,ge.data):H.texSubImage3D(_e,Dt,re,ue,ve,Lt,zt,Ht,de,Xt,ge):F.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Dt,re,ue,Lt,zt,de,Xt,ge.data):F.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Dt,re,ue,ge.width,ge.height,de,ge.data):H.texSubImage2D(H.TEXTURE_2D,Dt,re,ue,Lt,zt,de,Xt,ge);H.pixelStorei(H.UNPACK_ROW_LENGTH,ce),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Cn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Cs),H.pixelStorei(H.UNPACK_SKIP_ROWS,xn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Br),Dt===0&&at.generateMipmaps&&H.generateMipmap(_e),lt.unbindTexture()},this.initRenderTarget=function(F){xt.get(F).__webglFramebuffer===void 0&&vt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?vt.setTextureCube(F,0):F.isData3DTexture?vt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?vt.setTexture2DArray(F,0):vt.setTexture2D(F,0),lt.unbindTexture()},this.resetState=function(){b=0,G=0,Y=null,lt.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var no=class i extends qt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ce;let n=this,s=e.color!==void 0?new Gt(e.color):new Gt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,A=e.multisample!==void 0?e.multisample:4,l=new fn,h=new X,d=new X,u=new X,g=new ae,m=new X(0,0,-1),f=new oe,p=new X,I=new X,v=new oe,B=new ae,S=this.camera,b=new en(r,o,{samples:A,type:Sn}),G=new ye({name:c.name!==void 0?c.name:"unspecified",uniforms:hA.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});G.uniforms.tDiffuse.value=b.texture,G.uniforms.color.value=s,G.uniforms.textureMatrix.value=B,this.material=G,this.onBeforeRender=function(Y,M,_){if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,u),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(_.matrixWorld),m.set(0,0,-1),m.applyMatrix4(g),m.add(u),I.subVectors(d,m),I.reflect(h).negate(),I.add(d),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(g),S.up.reflect(h),S.lookAt(I),S.far=_.far,S.updateMatrixWorld(),S.projectionMatrix.copy(_.projectionMatrix),B.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),B.multiply(S.projectionMatrix),B.multiply(S.matrixWorldInverse),B.multiply(n.matrixWorld),l.setFromNormalAndCoplanarPoint(h,d),l.applyMatrix4(S.matrixWorldInverse),f.set(l.normal.x,l.normal.y,l.normal.z,l.constant);let R=S.projectionMatrix;v.x=(Math.sign(f.x)+R.elements[8])/R.elements[0],v.y=(Math.sign(f.y)+R.elements[9])/R.elements[5],v.z=-1,v.w=(1+R.elements[10])/R.elements[14],f.multiplyScalar(2/f.dot(v)),R.elements[2]=f.x,R.elements[6]=f.y,R.elements[10]=f.z+1-a,R.elements[14]=f.w,n.visible=!1;let W=Y.getRenderTarget(),P=Y.xr.enabled,J=Y.shadowMap.autoUpdate;Y.xr.enabled=!1,Y.shadowMap.autoUpdate=!1,Y.setRenderTarget(b),Y.state.buffers.depth.setMask(!0),Y.autoClear===!1&&Y.clear(),Y.render(M,S),Y.xr.enabled=P,Y.shadowMap.autoUpdate=J,Y.setRenderTarget(W);let $=_.viewport;$!==void 0&&Y.state.viewport($),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};no.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var EA=.454,{abs:rn,cos:Cu,sin:io,floor:il,max:or,min:ni,sqrt:e1}=Math,sl=i=>ni(1,or(0,i)),rl=i=>i*i*(3-2*i),bn=(i,t,e)=>rl(sl((e-i)/(t-i))),ar=(i,t,e)=>i+(t-i)*e,nl=[-1,1];function xu(i){return .155+ni(.52,or(0,ni(i-2.24,12.07-i)*.307))}function n1(){let i=92774,t=Float32Array.from({length:65536},()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1);return function(n,s){let r=il(n),o=il(s),a=rl(n-r),c=rl(s-o),A=r&255,l=r+1&255,h=(o&255)<<8,d=(o+1&255)<<8;return ar(ar(t[A+h],t[l+h],a),ar(t[A+d],t[l+d],a),c)}}function i1(i){let e=new Uint8Array(1048576);for(let s=0;s<512*512;s++){let r=s%512*.5,o=il(s/512)*.5,a=i(r,o),c=i(r*2,o*2),A=i(r*3,o*3),l=i(r*5+2*a,o*6+1.2*c);e[s*4]=127+126*(.52*a+.21*c+.18*A+.09*l),e[s*4+1]=127+127*l,e[s*4+2]=127+127*a,e[s*4+3]=127+127*c}let n=new kn(e,512,512);return n.wrapS=n.wrapT=$e,n.minFilter=mn,n.magFilter=Ue,n.generateMipmaps=!0,n.needsUpdate=!0,n}function s1(i){let t=new zn({vertexColors:!0,roughness:.77,metalness:.13});return t.onBeforeCompile=e=>{e.uniforms.grit={value:i},e.vertexShader=`varying vec3 relPos,relNormal;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
relPos=position;relNormal=normal;`),e.fragmentShader=`uniform sampler2D grit; varying vec3 relPos,relNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
       vec3 weight=pow(abs(relNormal),vec3(4.));
       weight/=max(.001,weight.x+weight.y+weight.z);
       vec4 A=weight.y*texture2D(grit,relPos.xz*.018)+weight.x*texture2D(grit,relPos.yz*.018)+weight.z*texture2D(grit,relPos.xy*.018)-.5;
       vec2 warp=vec2(A.r,A.b)*.002;
       vec4 B=weight.y*texture2D(grit,relPos.xz*.085+warp)+weight.x*texture2D(grit,relPos.yz*.085+warp)+weight.z*texture2D(grit,relPos.xy*.085+warp)-.5;
       vec4 C=weight.y*texture2D(grit,relPos.xz*.282)+weight.x*texture2D(grit,relPos.yz*.282)+weight.z*texture2D(grit,relPos.xy*.282)-.5;
       float vein=abs(sin(41.*(relPos.y+.11*relPos.x-.032*relPos.z+.081*A.r+.016*B.r)));
       float seam=1.-smoothstep(.04,.16+fwidth(vein),vein);
       float goldDust=smoothstep(.30,.45,B.g+.3*C.a);
       float damp=1.-smoothstep(.45,.52,relPos.y+B.r*.017);
       float fray=clamp(1.+.77*A.r+.84*B.r+.47*C.r+.31*C.a-.21*seam,.25,1.75);
       diffuseColor.rgb*=fray;
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.5,1.14,.87),smoothstep(.03,.36,A.b+.33*B.r));
       diffuseColor.rgb+=vec3(.086,.058,.02)*(goldDust+.24*seam);
       diffuseColor.rgb*=1.-.48*damp;
     `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
       roughnessFactor=clamp(.74+.22*B.g-.41*damp-.25*goldDust,.22,.9);
     `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       vec3 perturb=vec3(B.a+C.r,B.g,C.g+B.r);
       normal=normalize(normal+mat3(viewMatrix)*perturb*.29);
     `).replace("#include <opaque_fragment>",`
       vec2 q=vec2(abs(relPos.x),mod(relPos.z+2.,4.)-2.);
       float side=abs(relPos.x)>8.?12.58:2.46;
       q.x-=side;
       outgoingLight+=(diffuseColor.rgb+.005)*vec3(1.9,.82,.22)/(1.+dot(q,q)*.58);
       #include <opaque_fragment>
     `)},t}function r1(){return{name:"Liquid silver",uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},clock:{value:0},micro:{value:null}},vertexShader:`
    uniform mat4 textureMatrix;
    attribute float depthBed;
    varying vec4 projected;
    varying vec3 positionWorld;
    varying float depth;
    void main(){
      projected=textureMatrix*vec4(position,1.);
      positionWorld=(modelMatrix*vec4(position,1.)).xyz;
      depth=depthBed;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse,micro;
    uniform float clock;
    varying vec3 positionWorld;
    varying float depth;
    varying vec4 projected;
    void main(){
      vec2 p=positionWorld.xz;
      if(abs(abs(p.y)-8.76)<1.54 && (abs(p.x)<4.11 || abs(p.x)>10.2)) discard;
      vec3 E=normalize(cameraPosition-positionWorld);
      vec2 uv=projected.xy/projected.w;
      float edge=1.-smoothstep(.0,.014,depth);
      vec2 ripples=texture2D(micro,p*.009+clock*vec2(.00081,-.0012)).ba-.5;
      ripples+=.28*(texture2D(micro,p*.035+clock*vec2(.0017,.0021)).rb-.5);
      vec2 bend=.022*ripples;
      bend+=edge*normalize(vec2(dFdx(depth),dFdy(depth))+.00001)*.037;
      vec2 st=clamp(uv+bend,vec2(.003),vec2(.997));
      vec3 refl=texture2D(tDiffuse,st).rgb;
      vec2 blur=vec2(.0018,.0025);
      refl=.62*refl+.095*(texture2D(tDiffuse,st+blur).rgb+texture2D(tDiffuse,st-blur).rgb+
        texture2D(tDiffuse,st+vec2(blur.x,-blur.y)).rgb+texture2D(tDiffuse,st+vec2(-blur.x,blur.y)).rgb);
      float u=dot(ripples,vec2(.19,.61));
      float streak=pow(max(0.,.5+.5*cos(7.*E.x+3.*E.z+u)),10.);
      vec3 highlight=vec3(.147,.16,.195)*(.23+.32*streak+u*.37);
      float grazing=pow(1.-max(0.,E.y),4.);
      vec3 lit=refl*vec3(.81,.85,.89)+highlight+vec3(.026,.031,.038)*(1.+grazing);
      lit*=1.-.53*edge;
      lit+=vec3(.17,.137,.082)*smoothstep(.36,.83,edge)*(1.-smoothstep(.84,1.,edge));
      gl_FragColor=vec4(lit,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}}function Mu(i,{box:t,ash:e,gold:n,black:s}){let r=innerWidth<840,o=n1(),a=i1(o),c=s1(a),A=[],l=[],h=[];function d(B){let S=r?88:128,b=r?366:536,G=S+1,Y=G*(b+1),M=new Re(1,1,S,b),_=M.attributes.position,T=new Float32Array(Y*3),R=new Float32Array(Y),W=l.length;for(let st=0;st<=b;st++){let ut=42*(st/b-.5),mt=2.94+3.31*(1-bn(7,10,rn(ut))),It=11.65-mt,St=ni(rn(ut+17.7),rn(ut+14.6),rn(ut-13.41),rn(ut-18.15)),ct=.49+.143*io(.53*ut+B*1.4)+.089*Cu(.778*ut+B*.64)+.062*o(ut*.88,23*B),K=bn(-.2,.93,o(ut*.257,12*B));for(let ft=0;ft<=S;ft++){let Ct=ft+st*G,Mt=ft/S,wt=mt+Mt*It,Tt=wt*B,H=o(Tt*.68,ut*.68),Rt=o(Tt*1.78,ut*1.78),Qt=o(Tt*4.81,ut*4.81),rt=o(Tt*10.5,ut*10.5),lt=H*.24+Rt*.13+Qt*.059+rt*.018,bt=rn((Mt-ct)*It+lt)-(.087+K*.088)*It,xt=rn(ut-14.6*B+.96*io(.88*Tt)+.41*io(1.74*Tt)+lt)-.33,vt=rn(ut+4.1*B+io(1.42*wt)+.4*(wt-8)+lt)-.29,Nt=rn(ut+15.6*B+1.32*Cu(1.04*wt)+lt)-.43,Ot=ni(bt,xt,vt,Nt),k=1-rn(o(Tt*1.18+H*.41,ut*.79+.25*Rt)),C=1-rn(o(Tt*3.81-.2,ut*2.82+.22*H)),D=.25+.43*k+.24*C+.16*Rt+.075*Qt+.039*rt,z=.52+.36*io(ut*1.28+Tt*.94)+.29*o(Tt*.5,.45*ut),nt=or(0,Ot),w=.448+.18*ni(.47,Ot)+bn(.01,1.94,nt)*(.54+z*.78)*D;w+=bn(.01,.56,nt)*(.065*H+.081*Rt+.061*Qt+.039*rt);let q=bn(0,.79,ni(Mt*It,(1-Mt)*It,21-rn(ut)));w=ar(.497,w,q);let it=e1((wt-3.54)**2+St**2);w=ar(.472,w,bn(.66,1.72,it));let j=ni(wt-4.1,10.2-wt),E=rn(rn(ut)-8.76);w=or(w,.537-.245*bn(1.55,2.24,E)-.27*bn(-.15,.33,j)),w=ar(.081+.27*bn(-.33,.3,j),w,bn(.974,1.47,E)),_.setXYZ(Ct,Tt,w,ut),R[Ct]=w,A.push(Tt,-ut,0),l.push(EA-w)}}let P=M.index.array;if(B<0)for(let st=0;st<P.length;st+=3){let ut=P[st];P[st]=P[st+2],P[st+2]=ut}for(let st=0;st<P.length;st+=3){let ut=P[st],mt=P[st+1],It=P[st+2];ni(R[ut],R[mt],R[It])<EA&&h.push(ut+W,mt+W,It+W)}M.computeVertexNormals();let J=new Gt,$=new Gt(4484965),At=new Gt(8483926),Z=new Gt(9926995),dt=new Gt(10327931);for(let st=0;st<=b;st++)for(let ut=0;ut<=S;ut++){let mt=ut+st*G,It=_.getX(mt),St=_.getZ(mt),ct=R[mt],K=1-M.attributes.normal.getY(mt),ft=0;for(let Mt of[2,6,15]){let wt=R[mt-ut+or(0,ut-Mt)]+R[mt-ut+ni(S,ut+Mt)]+R[G*ni(b,st+Mt)+ut]+R[G*or(0,st-Mt)+ut]-4*ct;ft+=sl(wt/(Mt*.26))}let Ct=.16*o(It*1.38,St*1.38)+.073*o(It*6,St*6);J.copy($).lerp(At,sl(.16+Ct*2.21+K*.74)).lerp(dt,bn(.94,1.69,ct+Ct)).lerp(Z,1-bn(.44,.604,ct+Ct*.35)),J.multiplyScalar((1-.214*ft)*(.64+.72*Ct)*(.29+.71*bn(.61,1.56,rn(rn(St)-8.76)))),J.toArray(T,3*mt)}M.setAttribute("color",new ie(T,3));let et=new qt(M,c);et.receiveShadow=!0,et.castShadow=!0,et.name="\u5C71\u5DDD\u6D6E\u96D5",i.add(et);for(let st of nl){t(s,B*7.29,.183,st*15.45,8.88,.366,11.1),t(s,B*9.01,.046,st*8.76,5.44,.092,2.82),t(s,B*4.54,.038,st*9.56,3.32,.076,2.87),t(s,B*7.29,.38,st*21,8.9,.32,.17),t(n,B*7.29,.483,st*21.09,8.9,.026,.021),t(s,B*2.937,.345,st*15.47,.16,.357,11.09),t(n,B*2.85,.44,st*15.47,.019,.029,11.11);for(let ut=0;ut<26;ut++){let mt=2.334+ut*.383,It=xu(mt);t(e,B*mt,It-.116,st*8.76,.379,.232,1.905);for(let St of nl)t(s,B*mt,It-.146,st*8.76+St*.951,.384,.275,.086),t(n,B*mt,It-.045,st*8.76+St*.997,.374,.018,.015),t(n,B*mt,It+.002,st*8.76+St*.796,.035,.012,.035,.785)}}t(s,B*9.04,.19,0,5.48,.38,15.46);for(let[st,ut]of[[0,15.46],[15.395,11.21],[-15.395,11.21]])t(s,B*11.65,.266,st,.16,.501,ut),t(n,B*11.738,.448,st,.026,.031,ut);t(s,B*6.25,.338,0,.14,.353,15.47),t(n,B*6.17,.448,0,.028,.031,15.46)}for(let B of nl)d(B);let u=new ne;u.setAttribute("position",new jt(A,3)),u.setAttribute("depthBed",new jt(l,1)),u.setIndex(h);let g=new no(u,{textureWidth:r?400:768,textureHeight:r?448:480,multisample:0,shader:r1()});g.rotation.x=-Math.PI/2,g.position.y=EA,g.name="\u6C5F\u6D77\u955C\u9762";let m=g.material.uniforms;m.micro.value=a;let f=!0,p=g.onBeforeRender,I=new ae,v=new ae;return g.onBeforeRender=function(B,S,b,...G){S.overrideMaterial||!b.isPerspectiveCamera||b.position.y<EA||b.isCubeCamera||!f&&b.matrixWorld.equals(I)&&b.projectionMatrix.equals(v)||(B.extensions.has("EXT_color_buffer_float")||(g.getRenderTarget().texture.type=ln),I.copy(b.matrixWorld),v.copy(b.projectionMatrix),p.call(this,B,S,b,...G),f=!1)},i.add(g),{bridge:xu,update(B){m.clock.value=B},invalidate(){f=!0}}}var so=new X;function Vn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;so.copy(t),so[n]=0,so.normalize();let A=.5*o/(o+a),l=1-so.angleTo(i)/c;return Math.sign(so[e])===1?l*A:a/(o+a)+A+A*(1-l)}var BA=class i extends We{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new X,A=new X,l=new X(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,m=new X,f=.5/o;for(let p=0,I=0;p<h.length;p+=3,I+=2)switch(c.fromArray(h,p),A.copy(c),A.x-=Math.sign(A.x)*f,A.y-=Math.sign(A.y)*f,A.z-=Math.sign(A.z)*f,A.normalize(),h[p+0]=l.x*Math.sign(c.x)+A.x*r,h[p+1]=l.y*Math.sign(c.y)+A.y*r,h[p+2]=l.z*Math.sign(c.z)+A.z*r,d[p+0]=A.x,d[p+1]=A.y,d[p+2]=A.z,Math.floor(p/g)){case 0:m.set(1,0,0),u[I+0]=Vn(m,A,"z","y",r,n),u[I+1]=1-Vn(m,A,"y","z",r,e);break;case 1:m.set(-1,0,0),u[I+0]=1-Vn(m,A,"z","y",r,n),u[I+1]=1-Vn(m,A,"y","z",r,e);break;case 2:m.set(0,1,0),u[I+0]=1-Vn(m,A,"x","z",r,t),u[I+1]=Vn(m,A,"z","x",r,n);break;case 3:m.set(0,-1,0),u[I+0]=1-Vn(m,A,"x","z",r,t),u[I+1]=1-Vn(m,A,"z","x",r,n);break;case 4:m.set(0,0,1),u[I+0]=1-Vn(m,A,"x","y",r,t),u[I+1]=1-Vn(m,A,"y","x",r,e);break;case 5:m.set(0,0,-1),u[I+0]=Vn(m,A,"x","y",r,t),u[I+1]=1-Vn(m,A,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ar(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ne,A=0;for(let l=0;l<i.length;++l){let h=i[l],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(A,u,l),A+=u}}if(e){let l=0,h=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let g=0;g<u.count;++g)h.push(u.getX(g)+l);l+=i[d].attributes.position.count}c.setIndex(h)}for(let l in r){let h=_u(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<h;++d){let u=[];for(let m=0;m<o[l].length;++m)u.push(o[l][m][d]);let g=_u(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function _u(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let l=i[A];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new ie(o,e,n),c=0;for(let A=0;A<i.length;++A){let l=i[A];if(l.isInterleavedBufferAttribute){let h=c/e;for(let d=0,u=l.count;d<u;d++)for(let g=0;g<e;g++){let m=l.getComponent(d,g);a.setComponent(d+h,g,m)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}function CA(i,t,e,n){let s=i.createLinearGradient(0,0,0,e);s.addColorStop(0,"#140d0a"),s.addColorStop(.24,n),s.addColorStop(.78,n),s.addColorStop(1,"#100a08"),i.fillStyle=s,i.fillRect(0,0,t,e)}function xA(i,t,e){let n=76027,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<7800;a++)i.fillStyle=a%2?"rgba(5,2,2,.031)":"rgba(241,185,112,.025)",i.fillRect(s()*t,s()*e,6+s()**4*t*.45,.53+s()**3*2.3);let r=i.getImageData(0,0,t,e),o=r.data;for(let a=0;a<e;a++)for(let c=0;c<t;c++){let A=4*(a*t+c),l=(s()+s()-.92)*13,h=Math.min(c,t-c,a,e-a),d=.63+.37*Math.min(1,h/(e*.115)),u=s()<(h<5?.17:.006)?s()*.77:1;for(let g=A;g<A+3;g++)o[g]=o[g]*d*u+l}i.putImageData(r,0,0)}function o1(i,t,e){CA(i,t,e,"#241719"),i.save(),i.scale(t/1800,e/648);let n="#903825",s="#ba895b",r="#bd4528",o="#617469",a="#211616",c=(h,d,u=0)=>{let g=new Path2D(h);i.fillStyle=d,i.strokeStyle=d,u?(i.lineWidth=u,i.stroke(g)):i.fill(g)};function A(h,d,u){for(let[g,m]of[[a,u+10],[s,u+4],[a,u],[d,u-5],[a,1.5]])c(h,g,m)}function l(h,d,u,g=1){i.save(),i.translate(h,d),i.scale(u*g,u),A("M-94,48 C-29,43 -31,-79 40,-46 C106,-12 16,62 1,3 C-7,-33 42,-24 29,-3 C20,10 15,-1 19,-7",n,15),c("M-99 45 Q-53 47 -35 -41 Q-52 -8 -109 12 Q-35 -6 -99 45",r),c("M-79 31 Q-52 10 -44 -20",s,2),c("M-76 43 Q-24 20 -19 -15 Q-32 51 -76 43",o),i.restore()}for(let h of[1,-1]){i.save(),i.translate(900,324),i.scale(h,1);for(let d=-1;d<=1;d++){i.save(),i.translate(407,d*184),i.scale(1,d===0?1:.7);for(let u=-2;u<=2;u++)i.save(),i.translate(163*u,0),i.scale(1,u%2?-1:1),c("M-81 0 Q-35 -105 0 -3 Q40 97 81 0",n,6),c("M-83 8 Q-35 -95 0 3 Q40 107 84 8","#995a36",2),i.restore();i.restore()}A("M137 69 C267 181 218 -197 421 -151 C599 -108 566 237 738 133 C814 73 728 -14 677 53 C665 130 763 98 714 65",n,37),A("M132 -96 C342 -284 306 242 534 148 C699 78 676 -224 783 -140 C821 -109 755 -62 751 -103",o,26),A("M323 -102 C308 102 526 124 508 -47 C468 -214 305 16 436 -5 C492 -24 425 -90 419 -46",r,24);for(let d=0;d<4;d++){let u=150-21*d,g=334+9*d;c("M"+g+" "+u+" Q"+(g-41)+" "+(u+37)+" 148 211 Q292 161 "+g+" "+(u-16),d%2?n:s)}l(665,-109,1,-1),l(342,164,.67),l(811,20,.76,-1),l(523,-159,.73),l(534,174,.72,-1),l(295,-141,.76,-1);for(let d=0;d<11;d++)for(let u of[1,-1])i.save(),i.translate(36+d*79,260*u),i.scale(1,u),c("M-40 -22 H18 V7 H-4 V-5 H8 M40 22 H-20 V-6 H-11 V13 H14",s,4),c("M-40 -30 H29 V14 H40",r,6),i.restore();i.restore()}for(let h of[16,29,96,105,543,552,619,632])i.fillStyle=h===96||h===552?r:s,i.fillRect(0,h,1800,4);for(let h of[1,-1]){i.save(),i.translate(h>0?51:1749,324),i.scale(h*.47,.48);for(let d of[-318,-106,106,318])l(0,d,.99);i.restore()}i.restore(),xA(i,t,e)}function a1(i,t,e){CA(i,t,e,"#281e1a"),i.save(),i.scale(t/1600,e/884);function n(r,o,a="#cc9e64",c=2){let A=new Path2D(r);o&&(i.fillStyle=o,i.fill(A)),i.strokeStyle=a,i.lineWidth=c,i.stroke(A)}function s(r,o,a,c,A){i.strokeStyle=c,i.lineWidth=A,i.beginPath(),i.arc(r,o,a,0,2*Math.PI),i.stroke()}for(let r of[1,-1]){i.save(),i.translate(800,442),i.scale(r,r);for(let o=0;o<5;o++)for(let a=0;a<7;a++)i.save(),i.translate(77+o*123,a*91-279),i.scale(.67,a%2?-.73:.75),n("M-83 35 C-9 21 -20 -77 41 -46 C119 -10 40 55 6 9 C-8 -12 24 -34 38 -7 C39 7 19 9 20 -3",null,"#6e321d",6),i.restore();for(let o of[350,363,400,417])i.fillStyle=o===400?"#ae4123":"#ac8554",i.fillRect(-787,o,1574,o===400?11:3);for(let o of[708,748])i.fillStyle="#7e5c3e",i.fillRect(o,-360,4,720);for(let o=0;o<33;o++)i.save(),i.translate(-751+47*o,382),i.scale(1,o%2?-1:1),n("M-22 0 L0 -14 L25 0 L0 14Z","#943721"),n("M-8 0 L0 -7 L8 0 L0 7Z","#2c473f"),i.restore();n("M248 86 C476 373 725 167 610 71 C513 -10 480 146 567 138 C621 137 569 63 559 97 Q594 76 586 147 C572 222 447 220 313 18Z","#792519","#bc7849",5),n("M186 124 C372 413 690 321 669 157 Q583 343 285 95Z","#465044","#af7e4f",4),n("M327 189 Q535 351 669 178",null,"#be6942",5),n("M245 41 C350 -70 537 -321 646 -215 C723 -133 616 -79 588 -124 C675 -175 516 -176 390 -20Z","#7a2b1d","#d09558",4),n("M267 -19 Q631 -329 637 -167",null,"#d59852",5);for(let o=0;o<6;o++)i.save(),i.translate(262,57),i.rotate(-.62+o*.174),n("M0 0 C117 -114 259 -40 367 -130 C287 -20 134 -60 0 35Z",o%2?"#922b19":"#526455","#c9965d",3),n("M35 -2 Q205 -57 318 -98",null,"#301512",5),i.restore();n("M114 88 C106 -10 238 -58 174 -153 Q140 -181 39 -133 C86 -190 137 -202 168 -202 C237 -210 265 -164 242 -79 C227 -8 299 15 372 56 C338 117 208 233 114 88Z","#9a301d","#daaa67",5),n("M192 -127 C176 -11 91 15 151 95 C199 157 332 108 280 38 C242 1 188 22 212 56 C227 76 250 65 240 49",null,"#d79650",7);for(let o=0;o<3;o++)i.save(),i.translate(-18*o,-22*o),i.rotate(.025*o),n("M164 -182 Q236 -289 445 -273 C318 -239 281 -174 226 -180 Q286 -209 353 -249 C263 -215 203 -163 164 -182Z",o===1?"#a24320":"#496052","#bf8654",3),i.restore();s(160,-177,12,"#cbb888",10),s(160,-177,4,"#140d0d",7);for(let o=0;o<5;o++)s(121+23*o,218+18*o,7,"#995632",4);i.restore()}for(let[r,o,a]of[[126,"#201515",15],[117,"#9d6538",8],[104,"#633028",10],[89,"#957241",8],[73,"#c3a269",3],[41,"#ac4825",19],[35,"#9b794a",7],[16,"#998a5a",11]])s(800,442,r,o,a);i.restore(),xA(i,t,e)}function A1(i,t,e){CA(i,t,e,"#281514"),i.save(),i.scale(t/2048,e/256);for(let n of[1,-1]){i.save(),i.translate(1024,0),i.scale(n,1);for(let s=0;s<7;s++){i.save();let r=140*s+57,o=r/1024;i.translate(r,150+78*o*o),i.rotate(.177*o),i.scale(.93-.28*o,1-.71*o*o);let a=new Path2D("M-112 35 C-31 61 -65 -60 12 -53 C100 -41 69 74 5 47 C-43 27 -9 -32 19 -12 C39 3 21 30 10 16");for(let[c,A]of[["#b48d5c",22],["#281b13",18],[s%2?"#526257":"#b14123",14],["#8d5028",2]])i.strokeStyle=c,i.lineWidth=A,i.stroke(a);i.restore()}i.restore()}for(let[n,s,r]of[[16,"#a8773e",5],[27,"#83291a",9],[41,"#a8773e",3]])i.strokeStyle=s,i.lineWidth=r,i.beginPath(),i.moveTo(0,n+211),i.quadraticCurveTo(1024,n-211,2048,n+211),i.stroke();for(let n of[228,240])i.fillStyle="#b8824c",i.fillRect(0,n,2048,4);i.restore(),xA(i,t,e)}function c1(i,t,e){CA(i,t,e,"#581d16"),i.save(),i.scale(t/1024,e/128);for(let n=0;n<16;n++){i.save(),i.translate(n*64,64),i.scale(1,n%2?1:-1),i.beginPath(),i.moveTo(0,-41),i.lineTo(56,0),i.lineTo(0,41),i.lineTo(-56,0),i.closePath(),i.fillStyle=n%2?"#281411":"#341512",i.fill();for(let[s,r]of[["#b68b57",5],["#281511",2]])i.strokeStyle=s,i.lineWidth=r,i.stroke();i.beginPath(),i.moveTo(-9,0),i.lineTo(0,18),i.lineTo(23,0),i.lineTo(0,-18),i.closePath(),i.fillStyle=n%2?"#8b6b42":"#99412b",i.fill(),i.restore()}for(let n of[7,15,112,120])i.fillStyle="#b89163",i.fillRect(0,n,1024,4);i.restore(),xA(i,t,e)}function ro(i,t,e,n=!1){let s=new We(i,t,e,56,1,1),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.uv;for(let c=0;c<r.count;c++){let A=r.getX(c),l=r.getZ(c),h=r.getY(c)/t+.5,d=A*2/i;if(r.setY(c,t*h*(1-.82*d*d)),o.getY(c)>.8){let u=3.28*t*d/i,g=1/Math.hypot(u,1);o.setXYZ(c,g*u,g,0),a.setXY(c,.5+l/e,.5+A/i)}Math.abs(o.getZ(c))>.8&&a.setXY(c,.5+A/i,h*(1-.82*d*d))}if(n){let c=s.groups[4].start,A=s.clone();return A.setIndex(new ie(s.index.array.slice(c),1)),s.setIndex(new ie(s.index.array.slice(0,c),1)),[s,A]}return s}function wu(i,{material:t,paint:e}){let{PI:n,sin:s,cos:r}=Math,o=[-1,1],a=e(1536,576,o1),c=e(1536,864,a1),A=e(1024,128,A1),l=e(768,96,c1),h=t(2496792),d=t(7086358),u=t(9909022),g=t(789258,{},"wood"),m=t(8807490,{},"bronze"),f=t(12687708,{},"gilt"),p=t(9349770,{},"jade"),I=t(4150345,{},"bronze"),v=t(16775407,{map:a}),B=t(16775407,{map:c}),S=t(16775407,{map:A}),b=t(16050646,{map:l},"silk"),G=new dn,Y=new dn;G.name="\u6F06\u6901 \xB7 \u53EF\u5206\u79BB\u62F1\u76D6",Y.name="\u6F06\u6901 \xB7 \u5185\u5916\u5C42",i.add(Y,G);let M=new Map,_=new Map,T=new Ee,R=Y;function W(K,ft){return M.has(K)||M.set(K,ft()),M.get(K)}function P(K,ft,Ct,Mt,wt,Tt=0,H=0,Rt=0,Qt=1,rt=1,lt=1){_.has(K)||_.set(K,[]),T.position.set(Ct,Mt,wt),T.rotation.set(H,Tt,Rt,"YXZ"),T.scale.set(Qt,rt,lt),T.updateMatrix(),_.get(K).push({g:ft,t:T.matrix.clone()})}function J(){for(let[K,ft]of _){let Ct=ft.map(({g:Tt,t:H})=>{let Rt=Tt.clone();return Rt.index||Rt.setIndex(Array.from({length:Rt.attributes.position.count},(Qt,rt)=>rt)),Rt.applyMatrix4(H)}),Mt=Ar(Ct),wt=new qt(Mt,K);wt.castShadow=!0,wt.receiveShadow=!0,R.add(wt)}_.clear()}let $=new We,At=new Re;function Z(K,ft,Ct,Mt,wt,Tt,H,Rt=0){if(Rt){let Qt=W(wt+":"+Tt+":"+H+":"+Rt,()=>new BA(wt,Tt,H,1,Rt));P(K,Qt,ft,Ct,Mt)}else P(K,$,ft,Ct,Mt,0,0,0,wt,Tt,H)}function dt(K,ft,Ct,Mt){let[wt,Tt]=ro(K,ft,Ct,!0);P(B,wt,0,Mt,0),P(S,Tt,0,Mt,0)}function et(K,ft,Ct,Mt,wt,Tt,H=0){for(let Rt of o)Z(K,Rt*(Ct-Tt)/2,ft,0,Tt,Mt,wt,H),Z(K,0,ft,Rt*(wt-Tt)/2,Ct-2*Tt,Mt,Tt,H)}let st=new Fe(1,8,5),ut=new wi(1,1,1,64),mt=new Fe(1,20,12),It=new $n(1,.103,10,48),St=new $n(1,.078,6,36);function ct(K,ft,Ct,Mt,wt){let Tt=(Rt,Qt,rt,lt,bt,xt,vt,Nt,Ot=0,k=0)=>P(Rt,Qt,K+wt*(rt*r(Ct)+bt*s(Ct)),Mt+wt*lt,ft+wt*(bt*r(Ct)-rt*s(Ct)),Ct,k,Ot,xt*wt,vt*wt,Nt*wt),H=(Rt,Qt,rt,lt)=>Tt(Rt,ut,0,0,Qt,rt,lt,rt,0,n/2);H(g,.016,.355,.032),H(m,.036,.332,.037),H(h,.057,.278,.012),H(I,.071,.233,.024),Tt(m,St,0,0,.075,.216,.216,.155),Tt(f,St,0,0,.082,.172,.172,.098),Tt(I,St,0,0,.097,.153,.153,.16),Tt(f,St,0,0,.059,.285,.285,.13);for(let Rt=0;Rt<16;Rt++){let Qt=Rt*n/8;Tt(Rt%2?m:f,st,.315*s(Qt),.315*r(Qt),.06,.018,.018,.011),Rt%2?(Tt(m,st,.235*s(Qt),.235*r(Qt),.082,.031,.031,.009),Tt(h,st,.235*s(Qt),.235*r(Qt),.087,.02,.02,.009),Tt(f,st,.235*s(Qt),.235*r(Qt),.092,.009,.009,.009)):(Tt(m,st,.218*s(Qt),.218*r(Qt),.082,.038,.077,.017,-Qt),Tt(f,st,.218*s(Qt),.218*r(Qt),.092,.022,.062,.014,-Qt),Tt(h,st,.218*s(Qt),.218*r(Qt),.103,.009,.041,.006,-Qt))}Tt(m,mt,0,0,.085,.155,.155,.062),Tt(f,St,0,0,.128,.116,.116,.063),Tt(h,St,0,0,.136,.095,.095,.102),Tt(I,mt,0,0,.144,.089,.096,.073),Tt(p,It,0,-.176,.189,.171,.183,.218),Tt(m,St,0,-.176,.187,.148,.159,.188),Tt(f,mt,0,.009,.209,.038,.042,.025)}Z(h,0,2.193,0,4.045,.18,7.12,.042),Z(g,0,2.276,0,3.835,.075,6.856),et(h,3.05,3.88,1.734,6.94,.19,.021);for(let[K,ft,Ct,Mt,wt,Tt,H]of[[m,2.201,4.076,.024,7.152,.145,.009],[d,2.312,4.01,.084,7.045,.19,.013],[g,2.378,3.968,.061,7.025,.153,.009],[f,2.414,3.986,.016,7.042,.158,.006],[u,2.454,3.95,.065,7.006,.139,.014],[d,3.767,3.956,.063,7.018,.123,.014],[f,3.813,3.992,.019,7.052,.145,.007],[g,3.855,4.034,.068,7.122,.218,.015],[h,3.918,4.074,.078,7.154,.366,.023],[m,3.961,4.043,.019,7.123,.051,.008],[d,3.962,3.916,.013,6.988,.094,.004],[f,3.958,3.418,.019,6.49,.037,.005]])et(K,ft,Ct,Mt,wt,Tt,H);for(let K of o){P(v,At,0,3.109,3.472*K,K<0?n:0,0,0,3.82,1.279,1),ct(0,K*3.47,K<0?n:0,3.159,1);for(let ft of o)P(v,At,K*1.942,3.109,ft*1.709,n*K/2,0,0,3.383,1.279,1),ct(K*1.94,ft*1.709,n*K/2,3.159,.85);for(let ft of[-1,0,1]){Z(m,K*1.953,3.085,ft*3.375,.054,1.457,.129,.011),Z(h,K*1.984,3.085,ft*3.375,.014,1.287,.063);for(let Ct=0;Ct<5;Ct++)P(f,st,K*1.998,2.543+Ct*.28,ft*3.375,0,0,0,.013,.019,.019)}for(let ft of o){Z(m,ft*1.831,3.085,K*3.486,.141,1.449,.056,.012),Z(h,ft*1.831,3.085,K*3.517,.066,1.287,.011);for(let Ct=0;Ct<5;Ct++)P(f,st,ft*1.831,2.543+Ct*.28,K*3.524,0,0,0,.021,.021,.015);for(let Ct of o){let Mt=3.116+Ct*.546;Z(m,ft*1.824,Mt,K*3.503,.222,.14,.064,.021),Z(I,ft*1.824,Mt,K*3.539,.192,.113,.012,.006);for(let wt of o)P(f,st,ft*1.824+wt*.063,Mt,K*3.541,0,0,0,.017,.017,.01);P(m,st,ft*1.824,Mt,K*3.544,0,0,0,.027,.027,.016)}}}Z(g,0,2.368,0,3.596,.22,6.59);for(let K of o){Z(b,K*.971,2.485,0,.389,.014,5.101),Z(h,0,2.485,K*2.316,1.483,.019,.597);for(let ft=0;ft<10;ft++){let Ct=(ft-4.5)*.477,Mt=s(ft*8.7+K*5.66);P(ft%3?m:p,st,K*(.97+.021*Mt),2.527,Ct,0,0,0,.083,.052,.081),P(f,St,K*(.97+.021*Mt),2.545,Ct,0,n/2,0,.11,.11,.16)}}et(d,3.011,2.694,1.075,5.544,.134,.022);for(let K of o){P(v,At,0,3.054,K*2.636,K>0?n:0,0,0,2.376,.691,1),P(v,At,0,3.171,K*3.277,K>0?n:0,0,0,3.432,.931,1);for(let ft of o)P(v,At,K*1.209,3.054,ft*1.311,-K*n/2,0,0,2.597,.691,1),P(v,At,K*1.747,3.171,ft*1.636,-K*n/2,0,0,3.21,.931,1)}et(m,3.52,2.773,.095,5.606,.19,.018),et(h,3.586,2.702,.078,5.57,.128,.013),et(f,3.626,2.656,.012,5.524,.036,.004),et(d,2.522,3.067,.152,5.949,.191,.017),Z(h,0,2.881,0,1.46,.911,3.873,.065),Z(b,0,3.227,0,1.491,.179,3.898,.009),Z(f,0,3.347,0,1.506,.026,3.915,.01),dt(1.516,.258,3.922,3.36);for(let K of[-1,1]){P(m,ro(1.543,.271,.135),0,3.359,K*1.385);for(let ft of[-1,1])P(f,ro(1.557,.278,.014),0,3.359,K*1.385+ft*.062);Z(b,K*1.55,2.597,0,.378,.046,5.859,.009);for(let ft=0;ft<10;ft++){let Ct=(ft-4.5)*.577;P(ft%2?p:m,St,K*1.557,2.635,Ct,.12*ft,n/2,.06,.146,.146,.204),P(f,st,K*1.557,2.65,Ct,0,0,0,.052,.041,.052)}}for(let K of[.207,.169,.127,.071])P(K===.169?p:f,St,0,3.627,0,0,n/2,0,K,K,.298);P(f,st,0,3.642,0,0,0,0,.056,.022,.056),J(),R=G,Z(g,0,3.991,0,4.059,.054,7.128,.009),Z(h,0,4.065,0,4.198,.137,7.294,.037),Z(f,0,4.125,0,4.199,.019,7.295,.007),Z(b,0,4.184,0,4.145,.118,7.242,.012),Z(d,0,4.257,0,4.161,.052,7.266,.014),dt(4.105,.491,7.196,4.28);for(let K of[-1,0,1]){let ft=K*3.29,Ct=.14;P(h,ro(4.137,.519,Ct),0,4.28,ft);for(let Mt of o){Z(m,Mt*2.073,4.193,ft,.047,.298,Ct+.015,.018);for(let wt of[-.066,.066])P(f,st,Mt*2.104,4.19+wt,ft,0,0,0,.017,.021,.021)}for(let Mt of o)P(m,ro(4.15,.531,.024),0,4.28,ft+Mt*Ct*.467);for(let Mt=-8;Mt<=8;Mt++){let wt=.237*Mt;P(f,st,wt,4.798-.426*(wt/2.068)**2,ft,0,0,0,.025,.022,.025)}}return J(),G}var yu={paving:["slate_floor",5.25,.48,.04,.62,.82,.024,0],stone:["rust_coarse_01",2.85,.78,.02,1.8,.9,.13,0],lacquer:["dark_wood",1.91,.349,.08,2.4,.58,.118,0],wood:["dark_wood",2.43,.48,.025,4,.89,.118,0],bronze:["rust_coarse_01",.91,.39,.76,.81,.79,.13,1],gilt:["rust_coarse_01",.72,.28,.87,.48,.53,.13,.25],jade:["rust_coarse_01",.88,.24,.04,.27,.38,.13,0],silk:["dark_wood",.55,.73,.02,4.3,.49,.118,0],mural:["rust_coarse_01",3.32,.78,.03,1.19,.76,.13,0],clay:["rust_coarse_01",.82,.77,0,1.82,.82,.13,0]},l1=`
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
 #ifdef USE_COLOR
   // Broken pigment on fired clay, local exposure of the ceramic body.
   if(details.z<.01){
     float loss=.23+.46*smoothstep(1.04,1.71,wear);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.156,.112,.084)*wear,loss);
   }
 #endif
`,h1=`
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
 outgoingLight*=.74+.26*smoothstep(-.02,.52,site.y);
`;function Iu(i){let t=new Js,e=new Map,n=[];function s(o,a,c=!1){let A=document.createElement("canvas");A.width=A.height=1;let l=A.getContext("2d");l.fillStyle=a,l.fillRect(0,0,1,1);let h=new ke(A);c&&(h.colorSpace=Be),h.wrapS=h.wrapT=$e,h.anisotropy=4,h.needsUpdate=!0;let d=i(o+".jpg","image/jpeg");return n.push(new Promise(u=>{t.load(d,g=>{h.dispose(),h.source=new Ni(g),h.needsUpdate=!0,u()},void 0,()=>{console.warn("\u7EB9\u7406\u52A0\u8F7D\u5931\u8D25",o),u()})})),h}for(let o of new Set(Object.values(yu).map(a=>a[0]))){let a=o==="slate_floor"?"#2a2a2a":"#606060";e.set(o,{pigment:s(o+"_Diffuse",a,!0),finish:s(o+"_arm","#f09900"),normal:s(o+"_nor_gl","#8080ff")})}function r(o,a={},c="lacquer"){let[A,l,h,d,u,g,m,f]=yu[c],{pigment:p,finish:I,normal:v}=e.get(A),B=new zn({color:o,roughness:h,metalness:d,normalMap:v,normalScale:new Ft(u,u),...a});return B.customProgramCacheKey=()=>"room-pbr",B.onBeforeCompile=S=>{S.uniforms.pigment={value:p},S.uniforms.finish={value:I},S.uniforms.surf={value:new oe(1/l,1/m,g,c==="stone"?1:0)},S.uniforms.details={value:new oe(A==="slate_floor"?.126:A==="dark_wood"?.627:.777,c==="paving"?1.07:1.36,f,A==="dark_wood"?1:0)},S.vertexShader=`varying vec3 site;varying float vertical;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
       vec4 anchor=vec4(transformed,1.);
       vertical=0.;
       #ifdef USE_INSTANCING
         vertical=step(max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)),length(instanceMatrix[1].xyz));
         anchor=instanceMatrix*anchor;
       #endif
       site=(modelMatrix*anchor).xyz;`),S.fragmentShader=`varying vec3 site;varying float vertical; uniform sampler2D pigment,finish; uniform vec4 surf,details;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+l1).replace("#include <roughnessmap_fragment>",`
          float roughnessFactor=clamp(roughness+details.y*(polish.g-details.x)+.23*oxide+.084*(1.-wear),.17,.97);`).replace("#include <metalnessmap_fragment>","float metalnessFactor=metalness*(1.-.81*oxide);").replace("#include <normal_fragment_begin>",$t.normal_fragment_begin.replaceAll("vNormalMapUv","grain")).replace("#include <normal_fragment_maps>",$t.normal_fragment_maps.replaceAll("vNormalMapUv","grain")).replace("#include <opaque_fragment>",h1+`
#include <opaque_fragment>`)},B}return{material:r,loaded:Promise.all(n)}}var u1=new cs(-1,1,1,-1,0,1),ol=class extends ne{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}},f1=new ol,cr=class{constructor(t){this._mesh=new qt(f1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var al=`
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,d1=`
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
 }`,p1=`
 varying vec2 vUv;
 uniform sampler2D distances;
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
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   gl_FragColor=vec4(occlusion(p,noise),-p.z,0.,1.);
 }`,g1=`
 varying vec2 vUv;
 uniform sampler2D color,distances,glow,glowWide,contacts;
 uniform vec2 clipPlanes;
 void main(){
   float d=texture2D(distances,vUv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   vec2 size=vec2(textureSize(contacts,0));
   vec2 ij=floor(vUv*size);
   float total=.025,weights=.025;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 uv=(ij+vec2(float(x),float(y))+.5)/size;
     vec2 sampleAO=texture2D(contacts,uv).rg;
     vec2 offset=(uv-vUv)*size;
     float dz=(z-sampleAO.g)/(.028+.013*z);
     float w=1./(1.+dot(offset,offset)+dz*dz);
     weights+=w;total+=w*sampleAO.r;
   }
   float ao=total/weights;
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec3 c=texture2D(color,vUv).rgb;
   c*=mix(ao,1.,smoothstep(.84,3.,max(c.r,c.g)));
   c+=.142*texture2D(glow,vUv).rgb+.207*texture2D(glowWide,vUv).rgb;
   // A mild cool toe retains detail in the black lacquer and unlit aisles.
   float energy=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(energy),c,.855);
   c*=mix(vec3(.86,1.0,1.11),vec3(1.,.983,.961),smoothstep(.0,.38,energy));
   vec2 q=2.*vUv-1.;
   c*=1.-.205*smoothstep(.12,1.82,dot(q,q));
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   gl_FragColor.rgb+=(noise-.5)*.013;
 }`;function m1(i){let t=new os(1,1,li),e=new en(1,1,{type:Sn,depthTexture:t,samples:i?0:2}),n=[4,8,16].map(()=>new en(1,1,{type:Sn,depthBuffer:!1})),s={color:{value:null},threshold:{value:!0},stepSize:{value:new Ft}},r=new cr(new ye({vertexShader:al,fragmentShader:d1,uniforms:s,depthTest:!1,depthWrite:!1,toneMapped:!1})),o=new en(1,1,{type:Sn,depthBuffer:!1,minFilter:Ve,magFilter:Ve}),a={contacts:{value:o.texture},color:{value:e.texture},distances:{value:t},glow:{value:n[1].texture},glowWide:{value:n[2].texture},texel:{value:new Ft},clipPlanes:{value:new Ft},projection:{value:new Ft}},c=new cr(new ye({vertexShader:al,fragmentShader:p1,uniforms:a,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{SAMPLES:i?10:16}})),A=new cr(new ye({vertexShader:al,fragmentShader:g1,uniforms:a,depthTest:!1,depthWrite:!1})),l=new Ft;return(h,d,u)=>{h.getDrawingBufferSize(l);let g=Math.min(1,Math.sqrt((i?1024e3:256e4)/(l.x*l.y))),m=Math.ceil(l.x*g),f=Math.ceil(l.y*g);e.setSize(m,f),h.setRenderTarget(e),h.render(u,d);let p=e;for(let[v,B]of n.entries())B.setSize(Math.ceil(m/(4<<v)),Math.ceil(f/(4<<v))),s.threshold.value=v===0,s.color.value=p.texture,s.stepSize.value.set(.48/B.width,.48/B.height),h.setRenderTarget(B),r.render(h),p=B;a.clipPlanes.value.set(d.near,d.far),a.projection.value.set(1/d.projectionMatrix.elements[0],1/d.projectionMatrix.elements[5]),a.texel.value.set(1/m,1/f);let I=i?.5:.72;o.setSize(Math.ceil(m*I),Math.ceil(f*I)),h.setRenderTarget(o),c.render(h),h.setRenderTarget(null),A.render(h)}}function vu(i,t,e){let n=!1,s,r;return t.then(()=>{n=!0,e.invalidate()}),(o,a)=>{let c=o.extensions.has("EXT_color_buffer_float");if(n&&!s){let h=new Hs(128,{type:c?Sn:ln});s=new ks(.08,88,h),s.position.set(0,4.93,5.4);let d=i.getObjectByName("\u6C5F\u6D77\u955C\u9762");d.visible=!1,s.update(o,i),d.visible=!0,i.environment=h.texture,i.environmentIntensity=1.08}let A=o.toneMapping,l=o.toneMappingExposure;o.toneMapping=Ia,o.toneMappingExposure=1.17;try{c?(r??=m1(Math.min(innerWidth,innerHeight)<580||navigator.maxTouchPoints>1),r(o,a,i)):o.render(i,a)}finally{o.setRenderTarget(null),o.toneMapping=A,o.toneMappingExposure=l}}}var{sin:Se,cos:be,PI:cl,abs:oo,pow:Al}=Math,ze=cl*2,Yi=(i,t)=>Math.sign(i)*Al(oo(i),t);function Yn(){let i=[],t=[],e=[];function n(A,l,h,d,u=!1){let g=i.length/3,m=A+(u?0:1);for(let f=0;f<=l;f++)for(let p=0;p<m;p++){let I=h(p/A,f/l,f,p),v=typeof d=="function"?d(p/A,f/l,f,p):d,B=i.length/3,S=B+1===g+(f+1)*m?B+1-m:B+1;i.push(...I),t.push(...typeof v=="number"?[v,v,v]:v),f<l&&(u||p<A)&&e.push(B,S,B+m,S,S+m,B+m)}}function s(A,l,h=12,d=1,u,g=!0){if(n(h,A.length-1,(m,f,p)=>{let[I,v,B,S=0,b=0]=A[p],G=[S+v*Yi(Se(m*ze),d),I,b+B*Yi(be(m*ze),d)];return u?u(G,m*ze,p):G},(m,f,p)=>{let I=A[p][5]??1;return typeof l=="number"?I*l:l.map(v=>v*I)},!0),g)for(let m of[0,A.length-1]){let[f,p,I,v=0,B=0]=A[m];n(h,1,(S,b)=>[v+b*p*Yi(Se(S*ze),d)*(m?-1:1),f,B+b*I*Yi(be(S*ze),d)],l,!0)}}function r(A,l,h,d,u,g,m,f=10,p=6,I=0){n(f,p,(v,B)=>{let S=(B-.5)*cl,b=d*be(S)*Se(v*ze),G=u*Se(S);return[A+b*be(I)-G*Se(I),l+G*be(I)+b*Se(I),h+g*be(S)*be(v*ze)]},m,!0)}function o(A,l,h,d=6){let u=A.map(f=>new X(...f)),g=new X(0,0,1),m=u.map((f,p)=>{let I=u[Math.min(p+1,u.length-1)].clone().sub(u[Math.max(p-1,0)]).normalize();oo(g.dot(I))>.98&&g.set(0,1,0);let v=new X().crossVectors(I,g).normalize(),B=g=new X().crossVectors(v,I).normalize();return[v,B]});n(d,u.length-1,(f,p,I)=>{let v=A[I][3]??l;return u[I].clone().addScaledVector(m[I][0],v*Se(f*ze)).addScaledVector(m[I][1],v*be(f*ze)).toArray()},h,!0)}function a(A,l,h,d,u,g,m){let f=[[0,1,2],[1,2,0],[2,0,1]];for(let p=0;p<3;p++)for(let I of[-1,1])n(1,1,(v,B)=>{let S=[A,l,h],b=[d,u,g],[G,Y,M]=f[p];return S[M]+=I*b[M]/2,S[G]+=(v-.5)*I*b[G],S[Y]+=(B-.5)*b[Y],S},m)}function c(){let A=new ne;return A.setAttribute("position",new jt(i,3)),A.setAttribute("color",new jt(t,3)),A.setIndex(e),A.computeVertexNormals(),A}return{patch:n,oval:r,loft:s,cord:o,block:a,done:c}}var ii=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i));function E1({loft:i,oval:t,cord:e,patch:n,block:s},r,o){let a=[.96,1.06,1,.99,1.04,.97,1.023,.997][r],c=[0,1,2,0,1,2,2,2][r];if(i([[1.37,.078,.074],[1.585,.07,.075]],.8,9),i([[1.433,.095,.093],[1.467,.091,.09],[1.481,.09,.091],[1.485,.086,.089],[1.502,.091,.088],[1.515,.082,.081]],.51,12),o){i([[1.537,.031,.044,.051,.73],[1.545,.045,.058,.05,.88],[1.556,.059,.073,.041,1],[1.565,.065,.077,.033,1],[1.582,.074,.093,.018,.94],[1.602,.082,.099,.011,.96],[1.624,.088,.098,.009,1.04],[1.637,.091,.1,.006,.92],[1.651,.091,.102,0,.76],[1.66,.09,.104,0,.9],[1.67,.089,.106,0,1.03],[1.686,.089,.105],[1.706,.09,.104],[1.73,.086,.1],[1.76,.071,.079],[1.78,.032,.042]].map(([h,d,u,g,m])=>[h,d*a,u,0,g,m]),1,40,.86,([h,d,u],g,m)=>{if(be(g)>0){let f=oo(h);u+=Math.exp(-(((f-.046)/.024)**2))*([0,0,0,0,0,0,.006,.002,-.005,-.004,.002][m]||0),u+=Math.exp(-((h/.03)**2))*([0,0,.001,.001,.003,.003][m]||0)}return[h,d,u]}),i([[1.601,.006,.007,0,.118,.44],[1.607,.015,.014,0,.118],[1.613,.014,.019,0,.119],[1.628,.011,.015,0,.113],[1.65,.009,.01,0,.105],[1.673,.012,.007,0,.1]],1,12);for(let h of[-1,1]){let d=(f,p,I=.101)=>[h*f*a,p,I];t(...d(.09,1.624,.002),.014,.031,.021,.92,10,7,-h*.21),t(...d(.097,1.626,.013),.008,.019,.011,.48,8,6),t(...d(.097,1.62,.018),.007,.01,.008,.92,8,5),e([[h*.093*a,1.602,.012,.0035],[h*.102*a,1.623,.021,.003],[h*.104*a,1.644,.016,.004],[h*.097*a,1.651,.006,.003],[h*.091*a,1.65,-.004,.002]],.004,1.02),t(h*.012,1.609,.119,.008,.008,.009,.89),t(h*.009,1.604,.124,.004,.0024,.004,.24,8,5);let u=(.035+.0014*Se(r*1.74))*a,g=1.649+(r%2?0:.002),m=(f,p,I,v=0)=>[h*(u+f*.02),g+p+I*(1-f*f)+f*(r%3===1?.001:.003),.098-.0085*f+.0015*(1-f*f)+v];n(10,4,(f,p)=>m(2*f-1,0,.0054*(p*2-1),.0015*Se(p*cl)),.88),t(h*u,g,.101,.0047,.0049,.0019,.3,12,6),e(ii(10,f=>m(2*f-1,0,.0053,7e-4)),.00165,.22),e(ii(10,f=>m(2*f-1,.0017,.006,5e-4)),.0024,.98),e(ii(10,f=>m(2*f-1,-5e-4,-.005,-1e-4)),.0017,.73),e(ii(10,f=>m(2*f-1,.0045,.007,0)),.001,.48),e(ii(9,f=>[h*(.012+.055*f)*a,1.665+(.005+.003*be(r*4))*Se(f*2.75)+(r%2?.001:-.002),.107-.026*Al(f,1.65),.0045-.004*f*f]),.003,.32),c!==2&&e(ii(10,f=>[h*(.002+.04*f),1.598-(c===1?.013:.006)*Al(f,1.5),.117-.012*f,.002+.004*Se(f*3.6)]),.003,.3)}for(let h of[-1,1])e(ii(12,d=>{let u=d*2-1;return[u*.026,1.583+h*.0026*(1-u*u)+.002*u*u,.116-.005*u*u,.001+.0027*(1-u*u)]}),.002,.83);e(ii(12,h=>[.052*(h-.5),1.583+.006*(h-.5)**2,.117-.021*(h-.5)**2]),9e-4,.27),c===1&&e([[0,1.568,.112,.006],[0,1.547,.11,.011],[0,1.521,.096,.001]],.004,.33)}else{i([[1.54,.053,.064,0,.029],[1.59,.085,.095,0,.011],[1.698,.093,.103],[1.765,.069,.079]],.98,8,.8),t(0,1.642,.108,.012,.03,.021,.93,5,3);for(let l of[-1,1])t(.037*l,1.648,.099,.024,.005,.007,.36,6,3,l*.07),t(.034*l,1.661,.103,.026,.004,.006,.26,6,3,l*.06),t(.089*l,1.626,.001,.017,.029,.019,.92,6,4),c!==2&&t(.019*l,1.591,.111,.021,.004,.005,.24,6,3,-.19*l);t(0,1.578,.119,.019,.003,.005,.32,5,3)}let A=(l,h)=>[.102*a*Yi(Se(l),.84)*be(h*1.55),1.668+.129*Se(h*1.57)+(.067*be(l)-.01)*(1-h),.117*Yi(be(l),.84)*be(h*1.55)-.006];if(r!==4&&n(o?36:8,o?9:3,(l,h)=>A(l*ze,h),.46,!0),o&&r!==4)for(let l=0;l<32;l++)e(ii(8,h=>A(l*ze/32+h*.4,h)),.00265,.71,4);if(r===4){i([[1.687,.1,.115],[1.714,.101,.117],[1.724,.103,.118],[1.78,.088,.105,0,-.015],[1.805,.078,.092,0,-.039]],.41,14,.63),i([[1.692,.101,.117],[1.7,.105,.12],[1.706,.101,.119]],.57,14,.63,null,!1),s(0,1.825,-.088,.12,.078,.06,.43);for(let l of[-1,1])e([[l*.08,1.72,.035],[l*.092,1.63,.045],[l*.071,1.558,.039],[0,1.53,.079]],.005,.53)}else{let l=r===3||r===7?0:r===6?.039:-.045,h=r===3||r===7?-.084:-.013;if(t(l,1.782,h,.039,.047,.045,.5,o?14:7,o?9:4,.25),t(l-.009,1.815,h-.002,.033,.03,.035,.46),o)for(let d=-3;d<=3;d++)e(ii(14,u=>[l-.006+.037*be(u*ze),1.813+.028*Se(u*ze),h+d*.008]),.0036,.56,4),oo(d)<2&&e(ii(14,u=>[l+.039*be(u*ze),1.793+d*.005,h+.044*Se(u*ze)]),.003,.7,4)}}function ll(i,t){let e=Yn(),{loft:n,oval:s,block:r,cord:o,patch:a}=e,c=i>1&&i<6,A=i%3,l=t?16:7;r(0,.026,0,.42,.052,.382,.48);for(let u of[-1,1]){let g=u*.115,m=.027*u*(i%2?1:-1);if(n([[.053,.057,.148,g,m+.036],[.083,.059,.147,g,m+.04],[.11,.05,.134,g,m+.042],[.157,.054,.082,g,m]],.69,l,.68,([f,p,I])=>[f+u*.12*(I-m),p+.034*Math.max(0,(I-m-.14)/.045)**2,I]),n([[.111,.052,.065,g,m],[.243,.068,.074,g,m],[.393,.072,.078,g,m],[.5,.064,.067,g,m],[.533,.089,.087,g,m],[.641,.09,.093,g,m]],.68,l),t)for(let f=0;f<6;f++){let p=.168+f*.054,I=.064+.01*Se(f*.6);n([[p,I,I+.004,g,m],[p+.009,I+.001,I+.006,g,m]],.88,l,1,([v,B,S])=>[v,B+.11*(v-g),S],!1)}}if(n([[.574,.237,.17,0,0,.62],[.593,.235,.17],[.722,.209,.153],[.88,.205,.14],[1.085,.18,.12],[1.32,.216,.142],[1.398,.218,.116],[1.422,.204,.112],[1.481,.092,.086]],.82,l*2,.83,([u,g,m],f)=>[u,g+.013*be(f),m+Se(f*14)*.005*Math.max(0,1.2-g)]),t){o([[-.213,.586,.068],[-.149,.687,.141],[-.102,.821,.143],[-.097,.984,.131],[-.117,1.13,.118]],.009,.63);for(let u=0;u<5;u++)o([[.14,.789-u*.04,.111,.002],[.047,.832-u*.02,.151,.007],[0,.854-u*.02,.145,.001]],.007,.94)}if(o([[.085,1.456,-.011],[.082,1.444,.079],[.01,1.384,.137],[-.106,1.3,.137],[-.173,1.239,.104],[-.198,1.204,.061]],.028,.63,8),o([[-.092,1.453,-.01],[-.069,1.448,.087],[.006,1.378,.15],[.038,1.348,.136,.013],[.051,1.33,.108,.001]],.025,.88,8),!c)n([[.993,.196,.138],[1.061,.194,.135]],.46,l,.8),r(.055,1.023,.137,.074,.061,.021,.86);else if(n([[.83,.235,.169],[.985,.213,.15],[1.15,.212,.147],[1.325,.236,.166],[1.398,.198,.123],[1.414,.111,.107]],.52,l,.78),t){let g=(m,f,p=0)=>{let I=(m-.5)*ze/24,v=.826+.077*f,B=oo(f-3.5)/3.5;return[(.209+.025*B+p)*Yi(Se(I),.78),v+.019*be(I*2)*f/7,(.15+.018*B+p)*Yi(be(I),.8)]};for(let m=0;m<7;m++)for(let f=0;f<24;f++){let p=(v,B)=>g(f+v*.951,m+B*.95,.004+.007*B),I=.83+.065*Se(f*57+m*33);a(2,2,p,(v,B)=>I*(.81+.28*B));for(let v of[0,1])a(2,1,(B,S)=>g(f+B*.951,m+v*.95,(.004+.007*v)*S),.69);if(f<=4||f>=20)for(let v of[.2,.77])s(...p(v,.72),.0037,.0048,.0037,1.02,4,3)}for(let m of[-1,1]){o([[m*.126,1.315,.134],[m*.127,1.385,.12],[m*.126,1.427,.073],[m*.14,1.427,-.04],[m*.14,1.364,-.118]],.017,.86);for(let f=0;f<3;f++)n([[1.214+.064*f,.091,.115,m*.222,0],[1.267+.064*f,.08,.111,m*.214,0],[1.292+.064*f,.06,.09,m*.201,0],[1.301+.064*f,.04,.071,m*.189,0]],.77+.12*(f%2),12,.91)}}for(let u of[-1,1]){let g=A===0?u<0?.04:.336:A===1?u>0?.05:.362:.253,m=g<.1?.775:A===1?1.161:1.016;i===6&&(g=u>0?.264:.279,m=u>0?.919:1.085),i===7&&(g=u<0?.072:.29,m=u<0?.758:1.233);let f=u*(g<.1?.262:A===2?.058:i===6?.074:.167),p=u*.219,I=u*.26;if(o([[u*.16,1.384,-.011,.07],[p,1.339,0,.092],[I,1.11,.01,.077],[I,1.041,.043,.083],[(f+I)/2,(1.011+m)/2,g*.433,.079],[f,m,g*.82,.077]],.08,.83,l),t){for(let b=0;b<3;b++)o([[p,1.178-.044*b,.033,.004],[u*.324,1.209-.044*b,.023,.012],[u*.29,1.134-.04*b,-.041,.003]],.009,.92);let S=[f,m,g*.82];o([[(f+I)*.5,(1.011+m)/2,g*.433,.081],S],.08,.71,l),o([S,[f,g<.1?m-.016:m,g*.89,.07],[f,g<.1?m-.019:m,g*.886,.043]],.079,.45,l)}let v=m-(g<.1?.079:0),B=g<.1?g:g+.018;if(o([[f,m,g*.72,.056],[f,g<.1?m-.045:m,g*.934,.045],[f,v,B,.042]],.045,.91,t?10:5),s(f,v,B,.046,.062,.057,.98,l,t?7:4),t){for(let S=0;S<4;S++)s(f-u*.011,v-.031+S*.021,B+.032,.034,.012,.028,.89,9,5);s(f-u*.038,v+.025,B+.017,.018,.033,.021,.91,9,5,u*.32)}}E1(e,i,t);let h=e.done(),d=h.attributes.position;for(let u=0;u<d.count;u++){let g=d.getX(u),m=d.getY(u),f=d.getZ(u);if(m<1.48)continue;let p=Math.min(1,(m-1.48)/.061);d.setXYZ(u,g*(1+p*(.046*Se(i*1.9)+.044*be(i*1.4)*Math.max(0,(1.68-m)/.14))),m+p*((m-1.67)*.058*Se(i*2.91)-.006),f+p*Math.max(0,(1.636-m)/.086)*.007*be(i*2.734))}return h}function Su(){let i=Yn(),{loft:t,patch:e,cord:n,oval:s}=i;function r(a,c){e(22,a.length-1,(A,l,h)=>{let[d,u,g,m]=a[h];return[g*Se(A*ze),u-m*be(A*ze),d]},c,!0)}r([[-.89,1.116,.01,.033],[-.853,1.09,.132,.152],[-.782,1.085,.197,.206],[-.66,1.078,.226,.242],[-.55,1.064,.231,.243],[-.416,1.045,.232,.24],[-.265,1.018,.25,.267],[-.113,1.012,.274,.292],[.075,1.015,.271,.286],[.225,1.025,.241,.274],[.379,1.035,.224,.26],[.46,1.035,.186,.208],[.513,1.045,.11,.134],[.535,1.069,.01,.01]],.93),t([[1.044,.189,.23,0,.293],[1.168,.201,.302,0,.29],[1.234,.182,.298,0,.31],[1.334,.15,.257,0,.376],[1.451,.119,.198,0,.465],[1.54,.102,.157,0,.56],[1.619,.084,.117,0,.628],[1.657,.05,.06,0,.646]],.97,20);let o=[[0,1.286,.01,.044],[0,1.36,.116,.044],[0,1.458,.217,.041],[0,1.558,.344,.038],[0,1.64,.458,.037],[0,1.66,.604,.042],[0,1.655,.728,.031],[0,1.605,.796,.016]];n(o,.04,.55,12);for(let a=0;a<o.length-1;a++)for(let c=0;c<8;c++){let[A,l,h,d]=o[a],u=o[a+1],g=l+(u[1]-l)*c/8,m=h+(u[2]-h)*c/8;for(let f of[-1,1])n([[f*d,g-.026,m+.036,.005],[f*(d+.002),g,m,.004],[f*d*.6,g+.035,m-.016,.002]],.003,.64,4)}for(let a of[-1,1]){let c=a*.151;for(let A of[!0,!1]){let l=A?.314:-.65;t((A?[[.003,.056,.072,.024],[.043,.049,.056,.018],[.066,.041,.048,.006],[.128,.038,.04,-.018],[.16,.043,.047,-.02],[.195,.031,.036,-.016],[.39,.031,.043,-.025],[.439,.046,.054,-.021],[.49,.046,.049,-.024],[.531,.04,.046,-.032],[.671,.057,.067,-.055],[.771,.075,.084,-.065],[.864,.091,.114,-.037],[.968,.096,.14,-.006],[1.061,.089,.12,-.008],[1.16,.048,.064,-.078]]:[[.003,.056,.071,.005],[.054,.048,.06,-.003],[.123,.036,.048,-.034],[.161,.043,.049,-.044],[.225,.032,.039,-.037],[.376,.035,.045,-.039],[.463,.045,.06,-.058],[.514,.053,.074,-.053],[.619,.067,.086,-.012],[.724,.075,.123,.075],[.827,.082,.145,.074],[.924,.097,.176,.008],[1.044,.097,.193,-.015],[1.184,.076,.147,-.026],[1.254,.045,.091,-.042]]).map(([d,u,g,m])=>[d,u,g,c,l+m,d<.06?.47:.84]),1,14)}}r([[.491,1.491,.01,.03],[.554,1.486,.088,.098],[.652,1.5,.126,.139],[.736,1.501,.119,.132],[.791,1.486,.104,.117],[.847,1.451,.092,.103],[.954,1.39,.071,.086],[1.016,1.363,.078,.087],[1.067,1.345,.081,.078],[1.108,1.332,.061,.054],[1.12,1.332,.005,.014]],.99),s(0,1.289,1.02,.076,.048,.091,.88,15,10);for(let a of[-1,1])s(a*.079,1.468,.681,.059,.093,.106,.96,15,9),s(a*.096,1.531,.777,.026,.024,.034,.52,14,8),s(a*.107,1.534,.782,.018,.017,.019,.87,12,8),n([[a*.117,1.519,.734],[a*.126,1.553,.766],[a*.112,1.553,.803],[a*.085,1.536,.855]],.009,1,8),t([[1.58,.039,.048,a*.062,.65],[1.629,.041,.043,a*.078,.646],[1.687,.024,.03,a*.094,.66],[1.732,.003,.005,a*.099,.681]],.88,12),s(a*.087,1.666,.691,.016,.042,.008,.36,12,6,-a*.2),s(a*.063,1.363,1.072,.027,.032,.028,.94),s(a*.073,1.363,1.088,.013,.021,.013,.31),n([[a*.064,1.313,.995],[a*.079,1.309,1.053],[a*.057,1.302,1.099],[0,1.303,1.117]],.005,.26);n([[0,1.232,-.773,.062],[0,1.177,-.902,.065],[0,1.109,-.934,.049],[0,1.059,-.942,.061],[0,.931,-.951,.053],[0,.813,-.958,.027],[0,.796,-.96,.001]],.04,.65,14);for(let a=-3;a<=3;a++)n([[a*.011,1.051,-.991,.006],[a*.014,.959,-.991,.005],[a*.007,.838,-.979,.004]],.006,.72);return i.done()}function bu(i){let t=Yn(),{loft:e,block:n,oval:s,cord:r}=t,o=i<2||i>=6;for(let a of[-1,1]){e([[.051,.063,.128,a*.116,.035],[.14,.055,.068,a*.114],[.604,.078,.083,a*.115]],.61,5);let c=i%3===0?a>0:i%3===1?a<0:!0;r([[a*.173,1.378,0],[a*.245,1.268,0],[a*.271,1.008,.032],[a*.178,c?1.076:.714,c?.365:.022,.045]],.083,.76,5)}return e([[.574,.237,.167,0,0,.62],[.841,.213,.162],[1.01,.193,.14],[1.342,.217,.152],[1.447,.118,.096]],o?.84:.77,7,.76),o&&e([[.994,.198,.146],[1.061,.193,.141]],.43,7,.75,null,!1),e([[1.429,.077,.072],[1.525,.076,.071],[1.561,.069,.09,0,.022,1.9],[1.68,.096,.113,0,.006,2.2],[1.764,.078,.092]],.49,7,.75),s(-.038,1.789,-.008,.044,.051,.044,.52,5,3),i===4&&n(0,1.773,-.038,.18,.133,.207,.5),t.done()}var{sin:xe,cos:Xe,PI:lr,abs:B1,pow:Qu}=Math,Qn=(i,t=1)=>new Gt(i).multiplyScalar(t).toArray(),ao=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i));function C1(i){let{loft:t,patch:e,cord:n,oval:s,block:r,done:o}=Yn(),a=Qn([4675412,8863021,4473926,6898488][i]),c=Qn([3359810,6896176,4013120,5584171][i]),A=Qn(8679778),l=Qn(2959657),h=Qn(10700335),d=Qn(13142616),u=Qn([12159345,12096640,12488059,11241331][i]),g=Qn(8476997),m=Qn(4470319);t([[.001,.194,.16,0,.014],[.022,.194,.16,0,.014],[.029,.188,.151,0,.014]],A,16,.23);for(let M of[-1,1]){let _=M*.088,T=([R,W,P])=>[R+M*.101*P,W,P];t([[.03,.066,.143,_,.028],[.048,.065,.141,_,.028],[.051,.062,.139,_,.028]],l,12,.33,T),t([[.05,.062,.139,_,.029],[.083,.064,.138,_,.028],[.101,.064,.098,_,-.009],[.122,.057,.08,_,-.014]],A,12,.5,T);for(let R=0;R<4;R++)n([[_-.046,.093,.077+R*.017],[_,.101-R*.003,.087+R*.017],[_+.05,.094,.077+R*.017]],.0025,l,5);t([[.092,.071,.077,_,-.015,.69],[.12,.071,.077,_,-.015],[.243,.083,.092,_,-.025],[.383,.087,.097,_,-.022],[.47,.084,.09,_,-.012],[.669,.082,.099,_,0,.65]],Qn(4408386),14,.69,([R,W,P],J)=>[R,W+.009*xe(J+1),P-.004*Xe(5*J+W*4)])}let f=([M,_,T],R)=>{let W=Math.max(0,1-_);return[M,_+W*(.1*Xe(R)+.018*xe(3*R)),T+.012*xe(14*R+2*_)*W+.008*W*Xe(8*R)]};t([[.444,.214,.18,0,-.013,.43],[.45,.217,.184,0,-.015,.84],[.625,.202,.172,0,0,.9],[.786,.177,.153],[.943,.153,.137,0,.01,.76],[1.014,.157,.138,0,.015],[1.128,.163,.14,0,.019],[1.285,.184,.134,0,.015],[1.397,.183,.111,0,.008],[1.44,.156,.092],[1.485,.079,.079]],a,42,.8,f);for(let[M,_,T]of[[.431,.017,l],[.449,.012,h],[.484,.004,d]])t([[M,.219,.188,0,-.014],[M+_,.219,.188,0,-.014]],T,42,.8,f,!1);for(let M of[-1,1])for(let _=0;_<4;_++)n([[M*(.079+_*.026),.462,.174-_*.012,.001],[M*(.053+_*.031),.632,.174-_*.012,.007],[M*(.043+_*.027),.844,.156-_*.015,.002]],.005,c,5);t([[.9,.168,.148,0,.011],[.941,.167,.146,0,.011]],l,22,.75);for(let M of[-.017,.027])n([[-.168,.927,M],[-.192,.848,M],[-.198,.784,M]],.006,l);t([[.676,.015,.031,-.211],[.69,.022,.045,-.21],[.789,.019,.038,-.199],[.797,.018,.038,-.194]],Qn(6108711),10,.49);for(let M of[-1,1]){t([[.916,.044,.053,.165,.138],[.936,.073,.071,.178,.107],[.963,.088,.089,.183,.092],[1.047,.081,.092,.188,.061],[1.081,.088,.087,.187,.042],[1.139,.074,.081,.185,.023],[1.257,.074,.073,.179,.007],[1.361,.061,.078,.167,-.001],[1.419,.056,.072,.149,.001],[1.449,.032,.059,.119,.004]].map(([R,W,P,J,$])=>[R,W,P,M*J,$]),a,18,.95,([R,W,P],J)=>[R+.003*xe(J*4+W*14),W+.012*Xe(J),P]);let T=(R,W,P=0)=>{let J=R*2*lr,$=.079+.022*W+.0033*Xe(29*W+3*xe(J))+P,At=.187*(1-W)+.015*M*W,Z=.117+.109*xe(W*lr/2),dt=.992-.079*xe(2.25*W)+.009*xe(2.3*i),et=.84*(1-W);return[M*(At+xe(et)*$*Xe(J)),dt+xe(J)*$*(1.16+.048*Xe(5*J+W*11)),Z+Xe(et)*$*Xe(J)]};e(24,22,(R,W)=>T(R,W),(R,W)=>a.map(P=>P*(.91+.14*Xe(29*W+3*xe(R*2*lr)))),!0);for(let[R,W,P]of[[.739,.994,c],[.755,.778,h],[.894,.913,d],[.96,1,h]])e(24,5,(J,$)=>T(J,R+(W-R)*$,P===c?.002:.004),P,!0);for(let R=0;R<3;R++)n([[M*.239,1.073+R*.062,.017,.002],[M*.211,1.031+R*.056,.115,.008],[M*.161,1.01+R*.055,.128,.002]],.005,c)}function p(M,_,T){e(2,M.length-1,(R,W,P)=>{let[J,$,At]=M[P];return[J+(R-.5)*_,$,At+.003*xe(R*lr)]},T)}t([[1.423,.083,.08],[1.581,.064,.073,0,.024]],u,18);let I=[[.058,1.461,.041],[.065,1.446,.08],[.046,1.407,.121],[.007,1.353,.151],[-.069,1.248,.16],[-.111,1.157,.145],[-.133,1.099,.121],[-.14,1.055,.078]],v=[[-.058,1.461,.046],[-.071,1.436,.096],[-.048,1.396,.122],[-.01,1.349,.149],[.004,1.33,.145]];for(let M of[v,I])p(M,.057,l),p(M.map(([_,T,R])=>[_,T,R+.005]),.035,h),p(M.map(([_,T,R])=>[_+.015,T,R+.008]),.005,d);for(let M=0;M<3;M++)n([[.107-M*.02,1.363-M*.067,.13,.002],[.006-M*.018,1.222-M*.075,.169,.007],[-.082-M*.031,1.107-M*.063,.154,.002]],.008,c,6);t([[1.432,.096,.089,0,.007],[1.461,.107,.108,0,.019],[1.503,.104,.103,0,.023],[1.528,.077,.078,0,.024]],c,22,.89,([M,_,T],R)=>[M,_-.018*Xe(R),T+.008*xe(R*4)]),t([[1.466,.111,.106,0,.021],[1.481,.111,.11,0,.021]],h,22,.89,([M,_,T],R)=>[M,_-.021*Xe(R),T+.008*xe(R*4)]);let B=[1.004,.962,1.032,.992][i],S=[[1.514,.038,.051,.053,.71],[1.523,.052,.066,.047,.9],[1.541,.064,.079,.035],[1.561,.073,.094,.017],[1.582,.081,.098,.01],[1.6,.084,.101,.005],[1.618,.086,.101,.003,.88],[1.63,.087,.103,.002,.91],[1.64,.086,.105,0,1.03],[1.679,.086,.103],[1.71,.084,.094],[1.734,.059,.079],[1.749,.024,.042]],b=.028;t(S.map(([M,_,T,R=0,W])=>[M,_*B,T,0,R+b,W]),u,32,.85,([M,_,T],R,W)=>[M,_,T+Math.exp(-(((B1(M)-.039)/.023)**2))*([0,0,0,0,.005,.006,-.005,-.003][W]||0)]),t([[1.577,.006,.006,0,.146],[1.581,.013,.012,0,.148],[1.591,.011,.016,0,.147],[1.616,.01,.012,0,.134],[1.641,.011,.009,0,.126]],u,10);for(let M of[-1,1]){s(M*.087,1.595,.03,.014,.032,.018,u,10,7,-M*.22),s(M*.095,1.598,.038,.008,.019,.01,g),s(M*.011,1.583,.148,.0082,.006,.009,u);let _=(T,R,W=0)=>[M*(.035+.021*T)*B,1.619+R*(1-T*T)+.002*T,.128-.0085*T+W];e(8,3,(T,R)=>_(2*T-1,.0045*(R*2-1),xe(R*lr)*.0015),Qn(12887435)),s(M*.035*B,1.618,.13,.0046,.0045,.002,m,8,5),n(ao(9,T=>_(2*T-1,.0045,.001)),.0015,l,4),n(ao(9,T=>_(2*T-1,-.0046,0)),.0012,g,4),n(ao(9,T=>[M*(.014+.047*T)*B,1.633+.006*xe(T*2.8)-.003*Xe(i),.135-.02*Qu(T,1.61),.0041-.0038*T*T]),.004,m,5),i!==2&&n(ao(9,T=>[M*(.002+.039*T),1.572-(i===2?.006:.012)*Qu(T,1.53),.146-.015*T,.002+.0035*xe(T*3.6)]),.004,m,5)}for(let M of[-1,1])n(ao(8,_=>[_*.046-.023,1.556+M*.0023,.144-.019*(_-.5)**2,.001+.0024*xe(_*lr)]),.003,Qn(10770754),5);(i===3||i===0)&&n([[0,1.541,.142,.006],[0,1.528,.141,.008],[0,1.49,.124,.001]],.004,m),t([[1.55,.072,.048,0,-.019],[1.645,.096,.082,0,-.002],[1.707,.095,.109,0,.02],[1.749,.064,.091,0,.02]],m,18,.84),t([[1.682,.092,.114,0,.023],[1.7,.095,.119,0,.021],[1.71,.092,.117,0,.021],[1.749,.08,.103,0,.009],[1.762,.062,.099,0,.004]],l,20,.79);for(let M of[-1,1])t([[1.736,.024,.1,.026*M,.009],[1.78,.023,.124,.028*M,-.023],[1.789,.023,.126,.028*M,-.025]],m,12,.41,([_,T,R])=>[_,T+Math.max(0,.05-R)*.242,R]),n([[M*.092,1.699,.04],[M*.092,1.603,.057],[M*.068,1.535,.082],[0,1.5,.117]],.006,l,6);let G=o(),Y=G.attributes.position;for(let M=0;M<Y.count;M++){let _=Y.getY(M),T=Y.getX(M),R=Y.getZ(M);if(_<1.5)continue;let W=.067+.019*i,P=(i-1.5)*.036,J=_-1.51;Y.setXYZ(M,T*Xe(P)+R*xe(P),1.51+J*Xe(W)-R*xe(W),R*Xe(W)+J*xe(W)-T*xe(P))}return G.computeVertexNormals(),G}function Tu(i,t,e){let n=new Ee;for(let s=0;s<4;s++){let r=t.filter((a,c)=>c%4===s);if(!r.length)continue;let o=new gn(C1(s),e,r.length);o.name="\u957F\u51A0\u8896\u624B\u4FD1 "+(s+1),o.castShadow=o.receiveShadow=!0,r.forEach(([a,c,A=0,l=0],h)=>{n.position.set(a,l,c),n.rotation.y=A,n.scale.set(1+.032*xe(h*2+s),.982+.017*xe(9*h+4*s),1),n.updateMatrix(),o.setMatrixAt(h,n.matrix),o.setColorAt(h,new Gt().setScalar(.93+.09*Xe(h*1.22+s*5)))}),i.add(o)}}var hl=new Map;function x1(i){let t=i!=="swan",e=i==="craneUp",{sin:n,cos:s,PI:r}=Math,o=[],a=11639141,c=6721920,A=4478030,l=13805655,h=12236695,d=2895661;function u(T,R){T.deleteAttribute("uv");let W=new Gt(R),P=T.attributes.position.count,J=new Float32Array(P*3);for(let $=0;$<P;$++)W.toArray(J,$*3);T.setAttribute("color",new ie(J,3)),o.push(T)}function g(T,R,W,P,J,$,At,Z=0,dt=0){u(new Fe(1,12,8).scale(J,$,At).rotateX(Z).rotateY(dt).translate(R,W,P),T)}function m(T,R,W=.004,P=10){let J=new yn(R.map($=>new X(...$)));u(new as(J,P,W,6,!1),T)}function f(T,R,W=16,P=(R.length-1)*3){let J=new yn(R.map(([et,st,ut,mt,It])=>new X(It||0,st,et))),$=new yn(R.map(([et,st,ut,mt],It)=>new X(ut,mt,It*.1))),At=[],Z=[];for(let et=0;et<=P;et++){let st=et/P,ut=J.getPoint(st),mt=$.getPoint(st),It=J.getTangent(st),St=It.clone().cross(new X(1,0,0)).normalize(),ct=St.clone().cross(It);for(let K=0;K<W;K++){let ft=2*r*K/W;if(At.push(...ut.clone().addScaledVector(ct,s(ft)*mt.x).addScaledVector(St,n(ft)*mt.y).toArray()),et){let Ct=(et-1)*W+K,Mt=(et-1)*W+(K+1)%W;Z.push(Ct,Mt,Mt+W,Ct,Mt+W,Ct+W)}}}let dt=new ne;dt.setAttribute("position",new jt(At,3)),dt.setIndex(Z),dt.computeVertexNormals(),u(dt,T)}let p=t?.62:.234;f(h,[[-.347,p+.046,.004,.002],[-.294,p+.049,.084,.032],[-.212,p+.028,.117,.083],[-.108,p+.01,.133,.121],[.028,p,.146,.135],[.162,p-.01,.13,.126],[.222,p-.012,.102,.089],[.265,p,.035,.05],[.274,p,.004,.005]],22);for(let T of[-1,1]){g(a,T*.102,p+.025,-.031,.057,.098,.211,.09,-T*.106);for(let P=0;P<7;P++){let J=P/6,$=t?.156*J:.045*J,At=-.373+.112*J,Z=p+.047-.073*J;f(P%2?A:c,[[.074-.065*J,Z+.019,.012,.009,.137*T],[-.095,Z+.021,.022,.033,.14*T],[-.228,Z+.017,.019,.031,(.106+J*.023)*T],[At+.017,Z-.74*$,.012,.021,(.04+.057*J)*T],[At,Z-$,.002,.002,(.04+.057*J)*T]],8,11),m(P%2?a:h,[[T*.153,Z+.018,.042],[T*.161,Z+.019,-.08],[(.126+.022*J)*T,Z+.015,-.22],[(.053+.057*J)*T,Z-.695*$,At+.025]],.0026,8)}for(let P=0;P<4;P++)for(let J=0;J<6;J++){let $=.127-.062*P+.016*(J%2),At=.077-.025*J,Z=T*(.166-.035*($/.175)**2-.024*(At/.081)**2);g(J%2?a:h,Z,p+At,$,.011,.018,.044,.11-.084*J,-T*$*.92)}let R=T*.066,W=.018*T;g(c,R,p-.103,W,.039,.066,.048),f(A,[[W+.015,p-.1,.016,.016,R],[W-.028,p*.51,.012,.013,R],[W-.03,p*.46,.015,.014,R],[W+.012,.046,.009,.009,R],[W+.018,.022,.014,.012,R]],10,14),g(a,R,p*.48,W-.03,.014,.018,.015);for(let P of[-1,0,1])m(a,[[R,.023,W+.016],[R+.024*P,.019,W+.06],[R+.05*P,.013,W+.127-.031*Math.abs(P)]],.006,6);t||g(c,R,.015,W+.067,.053,.005,.07),m(a,[[R,.023,W+.019],[R,.02,W-.018],[R+.018*T,.017,W-.046]],.005);for(let P=0;P<2;P++)u(new We(.295,.014,.018).translate(0,.007,T*.142).rotateY(r/4+P*r/2).translate(0,0,.05),A);m(c,[[T*.185,.009,.05],[T*.107,.008,.05],[T*.046,.009,.049],[.001*T,.009,.05]],.009),m(c,[[0,.01,.05+T*.194],[0,.009,.05+T*.083],[0,.009,.05]],.009);for(let P=0;P<2;P++){let J=Array.from({length:16},($,At)=>{let Z=At*.51,dt=.059-At*.0031;return[T*(.056+s(Z)*dt),.009,.043+(P-.5)*.095+dt*n(Z)]});m(c,J,.008,18)}}f(h,t?e?[[.13,.61,.094,.078],[.255,.649,.058,.06],[.316,.746,.042,.041],[.277,.882,.036,.032],[.24,1.025,.032,.029],[.287,1.153,.025,.029],[.323,1.195,.029,.032]]:[[.116,.621,.089,.084],[.259,.646,.06,.064],[.369,.675,.046,.047],[.465,.62,.037,.04],[.508,.481,.03,.034],[.502,.338,.027,.032],[.479,.224,.025,.027],[.497,.166,.025,.03]]:[[.151,.205,.086,.079],[.269,.271,.046,.049],[.335,.353,.034,.037],[.396,.337,.029,.032],[.438,.248,.029,.026],[.448,.134,.024,.027],[.455,.083,.027,.025]],18,32);let v=e?1.218:t?.158:.095,B=e?.334:t?.5:.459,S=e?.2:t?-.89:-.696,b=(T,R=0,W=0)=>[W,v+n(S)*T+s(S)*R,B+s(S)*T-n(S)*R];g(t?A:h,...b(0),.04,.042,.067,-S),t&&g(10045748,...b(.006,.033),.025,.011,.036,-S);for(let T of[-1,1])g(l,...b(.019,.011,T*.036),.006,.011,.012,-S),g(1250834,...b(.019,.011,T*.041),.004,.0075,.0075),g(h,...b(.021,.014,T*.045),.0015,.0015,.0015),m(a,[b(-.038,.003,.031*T),b(.005,.022,.033*T),b(.036,.022,.028*T)],.003);let G=t?.187:.132,Y=(T,R,W,P)=>{let[J,$,At]=b(T,R);return[At,$,W,P,J]};f(t?l:a,[Y(.028,0,.029,.022),Y(.057,0,.024,.018),Y(G-.018,-.005,t?.006:.017,.008),Y(G,-.006,.002,.002)],12);for(let T of[-1,1])m(d,[b(.045,-.005,T*.027),b(.085,-.004,T*(t?.019:.021)),b(G-.013,-.006,T*(t?.006:.015))],.0018,6);t&&!e&&m(a,[b(.176,.03),b(.183,.005),b(.18,-.018),b(.163,-.028)],.004);let M=Ar(o);M.computeBoundingBox();let _=M.boundingBox;return e||M.scale(1,(t?.775:.395)/(_.max.y-_.min.y),(t?1.01:.915)/(_.max.z-_.min.z)),M.computeBoundingBox(),M.translate(0,-M.boundingBox.min.y,0),M}function Du(i,t,e,n,s,r,o,a){hl.has(t)||hl.set(t,x1(t));let c=new qt(hl.get(t),a);return c.position.set(e,n,s),c.rotation.y=r,c.scale.setScalar(o),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function Ru(i){let t=new pn,e=Math.PI,{sin:n,cos:s,abs:r,pow:o,max:a,min:c}=Math,A=212,l=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;t.background=new Gt(1055527),t.fog=new _i(2503746,.022);let h=new Map,d=new Map,u=new Ee;function g(E,Q,V,L,N,O=1,tt=1,U=1,ot=0,pt=0,_t=0){h.has(Q)||h.set(Q,new Map);let yt=h.get(Q);yt.has(E)||yt.set(E,[]),u.position.set(V,L,N),u.rotation.set(_t,ot,pt,"YXZ"),u.scale.set(O,tt,U),u.updateMatrix(),yt.get(E).push(u.matrix.clone())}let m=new We;function f(E,Q,V,L,N,O,tt,U=0){g(m,E,Q,V,L,N,O,tt,U)}function p(E,Q,V,L,N,O,tt,U=24){let ot="c"+(N/O).toFixed(3)+"_"+U;d.has(ot)||d.set(ot,new wi(N/O,1,1,U)),g(d.get(ot),E,Q,V,L,O,tt,O)}let I=new Fe(1,16,12),v=(E,Q,V,L,N)=>g(I,E,Q,V,L,N,N,N),{material:B,loaded:S}=Iu(i);function b(E,Q,V){let L=document.createElement("canvas");L.width=E,L.height=Q;let N=L.getContext("2d");V(N,E,Q);let O=new jn(L);return O.colorSpace=Be,O.wrapS=O.wrapT=$e,O.anisotropy=8,O}let G=b(1024,128,(E,Q,V)=>{E.fillStyle="#591911",E.fillRect(0,0,Q,V),E.fillStyle="#180e0d",E.fillRect(0,12,Q,V-24),E.strokeStyle="#edbc63",E.lineWidth=4;for(let L of[4,15,113,124])E.beginPath(),E.moveTo(0,L),E.lineTo(1024,L),E.stroke();for(let L=0;L<8;L++){E.save(),E.translate(128*L,0);for(let N=0;N<2;N++)E.save(),N&&(E.translate(128,128),E.rotate(e)),E.strokeStyle="#e0a04b",E.lineWidth=5,E.beginPath(),E.moveTo(0,25),E.lineTo(82,25),E.lineTo(82,39),E.lineTo(18,39),E.lineTo(18,88),E.lineTo(49,88),E.lineTo(49,54),E.lineTo(34,54),E.lineTo(34,71),E.stroke(),E.restore();E.fillStyle="#96a986",E.beginPath(),E.moveTo(64,45),E.lineTo(72,64),E.lineTo(64,83),E.lineTo(56,64),E.fill(),E.restore()}}),Y=B(5461591,{},"paving"),M=B(3154203),_=B(7811362),T=B(7759449,{},"stone"),R=B(14920793,{},"gilt"),W=B(9876897,{},"jade"),P=B(9864292,{},"bronze"),J=B(2170656,{},"wood"),$=B(15258550,{map:G,metalness:.29}),At=B(2368548,{},"stone"),Z=[-1,1],dt=new Ye({color:new Gt(8,3.25,.46)}),et={value:0};dt.onBeforeCompile=E=>{E.uniforms.clock=et,E.vertexShader=`uniform float clock; varying float tip;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     tip=position.y*3.97;
     float phase=dot(instanceMatrix[3].xz,vec2(6.21,15.77));
     transformed.x+=tip*tip*(.027*sin(4.7*clock+phase)+.011*sin(10.6*clock+phase));
     transformed.y*=1.+tip*.078*sin(9.54*clock+phase);
   `),E.fragmentShader=`varying float tip;
`+E.fragmentShader.replace("#include <opaque_fragment>",`
     outgoingLight*=mix(vec3(1.72,2.01,3.3),vec3(.41,.19,.02),tip);
     #include <opaque_fragment>
   `)};let st=b(128,128,E=>{let Q=E.createRadialGradient(64,64,0,64,64,64);for(let[V,L]of[[0,.85],[.28,.71],[.55,.37],[.81,.079],[1,0]])Q.addColorStop(V,"rgba(0,0,0,"+L+")");E.fillStyle=Q,E.fillRect(0,0,128,128)}),ut=new Ye({map:st,transparent:!0,depthWrite:!1,fog:!1,opacity:.78}),mt=new Re(1,1).rotateX(-e/2);function It(E,Q,V,L){g(mt,ut,E,Q,V,L,1,L)}let St=new cn(16771020,1.13);St.position.set(-10,29,14),St.castShadow=!0,St.shadow.mapSize.setScalar(innerWidth<720?1024:2048),Object.assign(St.shadow.camera,{left:-27,right:27,top:38,bottom:-38,near:.5,far:72}),St.shadow.camera.updateProjectionMatrix(),St.shadow.bias=-24e-5,St.shadow.normalBias=.021,t.add(St,new vn(11916786,12814947,.94));function ct(E,Q,V,L,N,O){let tt=new Hi(L,N,O,1.72);tt.position.set(E,Q,V),t.add(tt)}ct(-2.7,8.8,4,16766101,73,20),ct(3.9,7.3,-5.2,16761220,54,20),ct(0,11,18,9483217,81,28),ct(0,11,-18,9483217,81,28),f(Y,0,-.19,0,50,.36,80);let K=[-36,-28,-20,-12,-4,4,12,20,28,36];for(let E of Z){f(T,E*25.35,7.4,0,.75,15,80),f(T,0,7.4,40.3*E,50,15,.65);for(let Q of K){f(M,E*24.8,5,Q,.22,8.6,7.8);for(let V=0;V<18;V++)f(_,E*24.65,5,Q-3.6+V*.423,.19,8.6,.085);for(let V of[1,3,7,9])f(R,E*24.54,V,Q,.09,.068,7.9);f(_,E*24.51,6,Q+3.91,.5,12,.5)}for(let Q=-22;Q<=22;Q+=4){f(M,Q,6,E*39.9,3.98,12,.38),f(_,Q+1.94,6,E*39.65,.22,12,.33);for(let V=0;V<9;V++)f(P,Q-1.62+.405*V,7,E*39.68,.12,8,.1);for(let V of[1.1,3.1,7,10.9])f(R,Q,V,E*39.52,4,.09,.16)}for(let Q of[-32,-24,-16,-8,0,8,16,24,32]){let V=13.95*E;It(V,-.004,Q,5.03),p(T,V,.27,Q,1.14,1.31,.56,8),p(M,V,.84,Q,.94,1.03,.69,12),p(_,V,6.05,Q,.61,.79,9.99,24);for(let L of[1.12,1.38,2.7,8.8,9.86,10.54])p(R,V,L,Q,.885-L*.017,.885-L*.017,.09);for(let L of[2,9.42])p($,V,L,Q,.854-L*.017,.854-L*.017,1.04);for(let L=0;L<4;L++){let N=2.3+L*1.4;f(L%2?M:_,V,10.77+L*.65,Q,N,.54,1.34),f(L%2?_:M,V,11+L*.65,Q,1.34,.53,N);for(let O of Z)f($,V+O*(N*.5-.38),11.1+L*.65,Q,.78,.3,1.42),f(R,V,11.32+L*.65,Q+O*(N*.5-.37),1.4,.08,.84)}f(M,19.8*E,11.78,Q,11,.62,.61)}for(let Q of K)f($,13.82*E,13.28,Q,.45,.62,8);f(_,14.02*E,14.15,0,1.35,.84,80),f(M,19.15*E,13.91,0,11.75,1.6,80);for(let Q of[13.65,14.55])f(R,13.31*E,Q,0,.12,.105,80);for(let Q=-39;Q<40;Q+=2)f(T,19.3*E,12.94,Q,11.1,.35,.38);for(let Q of[2.1,2.33,2.64])f(Q===2.33?_:R,E*Q,.008,0,Q===2.33?.33:.04,.025,79)}let ft=b(1536,4096,(E,Q,V)=>{E.fillStyle="#071024",E.fillRect(0,0,Q,V);function L(N,O,tt,U){E.fillStyle=U,E.beginPath(),E.arc(N,O,tt,0,2*e),E.fill()}for(let N=0;N<520;N++){let O=l()*V,tt=Q/2+370*n(O*.003)+l()*420-210,U=40+180*l(),ot=E.createRadialGradient(tt,O,0,tt,O,U);ot.addColorStop(0,"#4e92af11"),ot.addColorStop(1,"#2c648500"),L(tt,O,U,ot)}E.strokeStyle="#c5964e",E.lineWidth=2.8;for(let N of[0,V*.5,V]){for(let O of[126,147,416,432,661,692,700])E.beginPath(),E.arc(Q*.5,N,O,0,2*e),E.stroke();for(let O=0;O<360;O+=2){let tt=s(O*e/180),U=n(O*e/180),ot=O%10?677:653;E.beginPath(),E.moveTo(Q*.5+tt*ot,N+U*ot),E.lineTo(Q*.5+tt*691,N+U*691),E.stroke()}}for(let N=0;N<11200;N++)L(l()*Q,l()*V,.38+o(l(),5)*2.3,l()<.7?"#b8cfda":"#ffeab3");for(let[N,O,tt]of[[255,2e3,!0],[1277,2060,!1]])if(L(N,O,83,"#ab7739"),L(N,O,78,"#18283b"),L(N,O,61,tt?"#f5ad4b":"#c0e0ec"),!tt)L(N-23,O-9,52,"#13223d");else for(let U=0;U<18;U++){let ot=U*e/9;L(N+s(ot)*70,O+n(ot)*70,4,"#feeabc")}E.strokeStyle="#ffee99",E.lineWidth=3,E.beginPath();for(let[N,O]of[[515,1838],[589,1934],[720,1984],[826,2061],[763,2189],[910,2264],[966,2130],[826,2061]])E.lineTo(N,O);E.stroke();for(let[N,O]of[[515,1838],[589,1934],[720,1984],[826,2061],[763,2189],[910,2264],[966,2130]])L(N,O,11,"#ffda89");for(let N=0;N<115;N++){let O=l()*Q,tt=l()*V;E.strokeStyle="#d5bf89bc";for(let U=0;U<3+N%4;U++){let ot=O+l()*105-52,pt=tt+l()*125-53;E.beginPath(),E.moveTo(O,tt),E.lineTo(ot,pt),E.stroke(),L(O,tt,5.7,"#ffe59c"),O=ot,tt=pt}L(O,tt,5.7,"#ffe59c")}}),Ct=new qt(new Re(27.1,80),B(12045545,{map:ft,emissiveMap:ft,emissive:12111328,emissiveIntensity:.53},"mural"));Ct.rotation.x=e/2,Ct.position.y=14.96,t.add(Ct);let Mt=b(128,128,E=>{let Q=E.createRadialGradient(64,64,0,64,64,64);for(let[V,L]of[[0,"#ffefba"],[.04,"#ffce6eeb"],[.17,"#ff981150"],[.48,"#ed65061c"],[1,"#fe620000"]])Q.addColorStop(V,L);E.fillStyle=Q,E.fillRect(0,0,128,128)}),wt=[],Tt=new Oi([[.002,0],[.258,0],[.266,.025],[.263,.045],[.202,.056],[.198,.08],[.145,.092],[.086,.164],[.056,.196],[.052,.27],[.034,.63],[.052,.735],[.106,.8],[.151,.836],[.235,.865],[.271,.91],[.288,.982],[.303,1.01],[.301,1.033],[.277,1.042],[.245,.953],[.156,.925],[.001,.915]].map(E=>new Ft(...E)),32),H=new $n(1,.033,7,36),Rt=new Oi([[.001,0],[.026,.02],[.041,.054],[.036,.11],[.018,.16],[.011,.194],[.001,.252]].map(E=>new Ft(...E)),12),Qt=Rt.attributes.position;for(let E=0;E<Qt.count;E++)Qt.setX(E,Qt.getX(E)+.027*Math.pow(Qt.getY(E)*4,2));function rt(E,Q,V=0,L=1){g(Tt,P,E,V,Q,L,L,L),It(E,V+.024,Q,1.08*L);for(let[N,O]of[[.256,.046],[.092,.162],[.071,.259],[.066,.686],[.235,.875],[.3,1.028]]){let tt=N*L;g(H,R,E,V+L*O,Q,tt,tt,tt,0,0,e/2)}p(J,E,V+.958*L,Q,.242*L,.23*L,.018*L),p(At,E,V+1.002*L,Q,.014*L,.02*L,.089*L),g(Rt,dt,E,V+1.026*L,Q,L,L,L,E*.6+Q),wt.push([E,V+1.125*L,Q,L*2.75])}for(let E of Z){for(let Q=-36;Q<=36;Q+=4)r(Q)>=12&&rt(2.46*E,Q);for(let Q=-32;Q<=32;Q+=8)rt(E*12.58,Q,0,1.96);for(let Q=-36;Q<=36;Q+=8)rt(E*22.9,Q,0,1.76)}for(let E=0;E<4;E++){f(E%2?M:T,0,.19+E*.4,0,11.6-.66*E,.4,14.4-.6*E);let Q=E%2?$:R,V=11.63-.66*E,L=14.43-.6*E,N=E%2?.087:.027;for(let O of Z)f(Q,O*V/2,.31+E*.4,0,.065,N,L),f(Q,0,.31+E*.4,O*L/2,V,N,.068)}for(let E of Z)for(let Q=0;Q<10;Q++)f(M,0,.08+Q*.16,E*(10.13-Q*.428),4.42,.16,.46),f(R,0,.151+Q*.16,E*(10.333-Q*.428),4.45,.021,.042);for(let E of Z)for(let Q of[-5.72,-3.42,0,3.42,5.72])rt(4.02*E,Q,1.6,1.19);for(let E=0;E<4;E++)f(E%2?_:M,0,1.662+E*.145,0,5.17-.32*E,.15,8.64-.35*E);let lt=new $n(.257,.057,10,36),bt=b(1536,448,(E,Q,V)=>{E.fillStyle="#1b1619",E.fillRect(0,0,Q,V);let L=["#743320","#a34828","#c9924e","#d6ac63","#5a7965"];for(let N=0;N<132;N++){let O=l()*Q,tt=32+l()*(V-55);E.strokeStyle=L[N%5],E.lineWidth=1+l()*3,E.beginPath(),E.moveTo(O-36,tt),E.bezierCurveTo(O+34,tt,O+38,tt-42,O+5,tt-35),E.bezierCurveTo(O-15,tt-30,O+4,tt-8,O+11,tt-27),E.stroke()}for(let N=0;N<3;N++){E.beginPath(),E.moveTo(0,V);for(let O=0;O<=Q;O+=6)E.lineTo(O,V-112+N*37+Math.sin(O*.019+N)*46+Math.sin(O*.031)*17+l()*11);E.lineTo(Q,V),E.fillStyle=["#80663a","#672311","#171a15"][N],E.fill(),E.strokeStyle="#f6cf79",E.lineWidth=3,E.stroke()}for(let N of[0,1,2]){E.save(),E.translate(238+N*516,205+18*n(N)),N===1&&E.scale(-1,1),E.lineWidth=7,E.fillStyle=["#923218","#30625b","#923218"][N],E.strokeStyle="#ddad61",E.beginPath(),E.moveTo(46,-30),E.bezierCurveTo(29,-56,87,-133,71,-141),E.bezierCurveTo(82,-163,117,-148,146,-132),E.lineTo(98,-127),E.bezierCurveTo(60,-88,123,-66,94,-17),E.bezierCurveTo(52,43,11,42,-43,6),E.bezierCurveTo(-129,-57,-185,88,-227,66),E.bezierCurveTo(-125,34,-152,-76,-17,-32),E.closePath(),E.fill(),E.stroke();for(let O=0;O<5;O++){let tt=function(U){return 85-U*30};E.beginPath(),E.moveTo(40-O*9,4),E.quadraticCurveTo(-tt(O),-43-O*21,-122+O*6,-70-O*23),E.quadraticCurveTo(-51,-56-O*26,40-O*9,4),E.fill(),E.stroke()}E.fillStyle="#f4d58b",E.beginPath(),E.arc(94,-140,4,0,2*e),E.fill(),E.restore()}}),xt=B(14601144,{map:bt,emissiveMap:bt,emissive:3744528},"mural");for(let E of Z){for(let Q of[-32,-16,0,16,32]){f(M,E*24.32,4.9,Q,.32,4.66,15.63),f(xt,E*24.08,4.9,Q,.18,4.38,15.45);for(let V of Z)f(R,E*24,4.9+V*2.2,Q,.26,.086,15.64)}f(xt,E*9,8.02,-39.29,16,4.63,.16);for(let Q of[4.97,11.7]){let V=Q*E;for(let L=0;L<18;L++)f(L===0?M:T,V,.127+L*.24,-36.5,4.9-L*.073,.246,4.4-L*.069);f($,V,4.32,-36.5,4.38,.34,3.87);for(let L=0;L<2;L++){let N=4.45+L*2.13;f(M,V,N+.65,-36.5,3.65,1.34,2.8);for(let O=-3;O<=3;O++){f(_,V+.56*O,N+.63,-34.98,.11,1.45,.16);for(let tt=1;tt<=3&&O<3;tt++)f(P,V+.56*O+.14*tt,N+.72,-35.05,.035,.94,.055);f(R,V+.56*O,N+.26,-34.824,.069,.49,.061)}f(_,V,N+.51,-34.77,3.86,.09,.09),f($,V,N+1.28,-36.5,4.12,.24,3.76);for(let O=0;O<8;O++)f(O===0?P:J,V,N+1.45+.096*O,-36.5,5.25-.49*O,.115,4.35-.568*O);f(R,V,N+2.23,-36.5,2.09,.103,.152);for(let O=-10;O<=10;O++)v(P,V+.249*O,N+1.44,-34.291,.078)}}f(_,1.495*E,2.62,-36.17,2.935,5.25,.32);for(let Q=0;Q<10;Q++)f(M,E*(.126+Q*.297),2.62,-35.997,.019,5.19,.042);for(let Q of[0,1,2,3])f(J,1.5*E,.32+Q*1.52,-35.89,3,.26,.154);for(let Q=0;Q<6;Q++)for(let V=0;V<4;V++)v(R,E*(.23+.48*Q),.32+V*1.52,-35.785,.063);v(P,E*.48,2.89,-35.85,.206),g(lt,R,E*.48,2.59,-35.68);for(let Q of[3,7.5,9,13.7])rt(E*Q,-33.27,0,1.5)}f($,0,5.38,-36.24,6.41,.57,1.84),f(M,0,5.85,-36.22,7.15,.51,2.14);let vt=wu(t,{box:f,tube:p,add:g,bead:v,material:B,paint:b,ash:T,trim:$,black:M,red:_,obsidian:J,gold:R,jade:W,copper:P,coal:At}),Nt=Mu(t,{box:f,ash:T,gold:R,black:M}),{bridge:Ot}=Nt;for(let E of Z)for(let Q of[-30,-24,24,30]){let V=E*8.5;f(T,V,.46,Q,8.44,.92,5.34),f($,V,.91,Q,8.51,.28,5.4),f(M,V,1.048,Q,8.55,.063,5.44);for(let L of[-1,0,1]){let N=V+L*2.76;for(let O=0;O<(L?1:2);O++){let tt=1.15+O*1.25;f(M,N,tt,Q,2.5,.18,3.66),f(_,N,tt+.36,Q,1.68,.76,2.66);for(let U of Z){for(let ot=-2;ot<=2;ot++){f(M,N+U*.85,tt+.42,Q+ot*.47,.055,.53,.42);for(let pt=-2;pt<=2;pt++)f(P,N+U*.89,tt+.49,Q+ot*.47+pt*.074,.028,.39,.023)}f($,N+U*1.07,tt+.73,Q,.085,.145,3.51);for(let ot=-4;ot<=4;ot++)f(_,N+U*1.255,tt+.041,Q+ot*.39,.08,.215,.082);f(R,N+U*1.255,tt+.164,Q,.08,.056,3.46)}for(let U of Z)for(let ot=-2;ot<=2;ot++)p(R,N+U*1.05,tt+.39,Q+ot*.78,.056,.056,.89,8);for(let U=0;U<7;U++)f(U===0?P:At,N,tt+.8+U*.085,Q,2.68-U*.41,.095,3.89-U*.31);f(R,N,tt+1.386,Q,.14,.12,2.29)}}}let k=new Fe(1,8,6),C=new Oi([[.001,0],[.062,0],[.067,.016],[.057,.061],[.065,.229],[.078,.26],[.088,.316],[.093,.336],[.094,.383],[.002,.398]].map(E=>new Ft(...E)),14),D=new Oi([[.001,.07],[.22,.082],[.363,.13],[.47,.285],[.49,.52],[.525,.57],[.535,.64],[.47,.64],[.442,.53],[.41,.29],[.29,.185],[.001,.15]].map(E=>new Ft(...E)),40);ct(17,3.8,1.7,16770228,61,9),ct(-17,3.8,1.7,16770228,61,9);for(let E of Z)for(let Q of[-30,-20,-10,0,10,20,30]){let V=E*19.11;f(M,V,.31,Q,2.32,.62,7.1),f($,V,.63,Q,2.4,.17,7.22),f(M,V,.746,Q,2.44,.072,7.32);for(let L=-2;L<=2;L++){let N=1.12-.13*r(L),O=Q+L*1.39;if(r(Q)%20===10){for(let tt=0;tt<3;tt++)f(tt%2?_:M,V,.89+.249*tt,O,1.47,.245,1.13),f(R,V,.991+.249*tt,O,1.48,.022,1.14);g(lt,W,V,1.55,O,1.54,1.54,1.54,0,0,e/2);continue}It(V,.786,O,1.46*N),g(D,P,V,.76+N*.25,O,N,N,N);for(let tt=0;tt<3;tt++){let U=tt*e*2/3-.21,ot=V+n(U)*.29*N,pt=O+s(U)*.29*N;It(ot,.789,pt,.37*N),g(C,P,ot,.78,pt,N,N,N),p(R,ot,.78+.249*N,pt,.073*N,.073*N,.009*N,14)}for(let tt=0;tt<24;tt++){let U=tt*e/12;g(k,P,V+n(U)*.486*N,.76+N*.646,O+s(U)*.486*N,N*.021,N*.026,N*.021)}for(let tt of[.43,.54,.609]){let U=tt>.58?.55:tt>.5?.528:.494;p(R,V,.76+N*(tt+.25),O,U*N,U*N,.012*N,40)}p($,V,.76+N*.737,O,.515*N,.491*N,.098*N,40);for(let tt of Z){for(let U of Z)f(P,V+U*.112*N,.76+1.002*N,O+tt*.46*N,.055*N,.28*N,.052*N);f(P,V,.76+1.128*N,O+tt*.46*N,.278*N,.055*N,.05*N)}}}let z=[],nt=B(15788765,{vertexColors:!0,side:pe},"bronze");for(let E of Z){for(let Q=0;Q<8;Q++){let V=E*3.28,L=21.91+Q*1.61;for(let N of Z)f(M,V,.11,L*N,.88,.22,.83),f($,V,.158,L*N,.89,.061,.84),f(T,V,.241,L*N,.902,.061,.86),It(V,.276,L*N,.76),z.push([V,L*N,-E*1.24,.273])}for(let Q of[-17.7,-14.6,13.41,18.15]){let V=3.54*E;p(T,V,.488,Q,.65,.725,.59,10),p(P,V,.791,Q,.661,.66,.054,10),It(V,.821,Q,.91),Du(t,Q===-14.6?"crane":Q===18.15?"craneUp":"swan",V,.821,Q,E*(Q<0?-.23:-1.7),1,nt)}}Tu(t,z,B(13156791,{vertexColors:!0,side:pe},"clay")),ct(.8,4.3,25,16770224,21,10),ct(-2.35,5.9,-31,16764556,69,15),ct(.76,5.34,7.44,16768417,15,9);let w=new gn(new Re,new Ye({map:Mt,opacity:.52,blending:Xr,transparent:!0,depthWrite:!1,fog:!1}),wt.length);w.frustumCulled=!1,t.add(w);for(let[E,Q]of h)for(let[V,L]of Q){let N=new gn(V,E,L.length);L.forEach((O,tt)=>N.setMatrixAt(tt,O)),N.castShadow=E!==Y&&E!==dt&&E!==ut,N.receiveShadow=E!==dt&&E!==ut,t.add(N)}let q=[{name:"\u5165\u5BA4",at:[0,25.5,0,.126],quote:"\u7A7F\u4E09\u6CC9",note:"\u4E3B\u5893\u5BA4\u4ECD\u672A\u53D1\u6398\u3002\u6CBF\u7740\u706F\u706B\u8D70\u5230\u4E2D\u592E\uFF0C\u62AC\u5934\u662F\u661F\u8C61\uFF0C\u811A\u4E0B\u662F\u8C61\u5F81\u5C71\u6CB3\u7684\u5730\u5F62\u3002\u623F\u95F4\u91C7\u7528\u4E00\u79CD\u7269\u63A2\u89E3\u91CA\u7684\u4F30\u8BA1\u5C3A\u5EA6\u3002"},{name:"\u4FEF\u77B0",at:[.2,18.7,0,-.475],eye:12.06,quote:"\u4E0B\u5177\u5730\u7406",note:"\u4ECE\u865A\u62DF\u9AD8\u5904\u770B\u4E24\u9053\u94F6\u8272\u6C34\u7CFB\u7ED5\u8FC7\u4E2D\u592E\u6901\u53F0\uFF0C\u8FDC\u7AEF\u662F\u5BAB\u9619\u3002\u5730\u8C8C\u53D6\u610F\u4E8E\u516C\u5F00\u7684\u590D\u539F\u56FE\uFF0C\u6C34\u7CFB\u8D70\u5411\u548C\u9AD8\u53F0\u4F4D\u7F6E\u5747\u4E3A\u63A8\u60F3\u3002"},{name:"\u6C34\u94F6\u6C5F\u6D77",at:[6.58,8.75,-2.95,-.293],quote:"\u4EE5\u6C34\u94F6\u4E3A\u767E\u5DDD\u6C5F\u6CB3\u5927\u6D77",note:"\u7814\u7A76\u4EBA\u5458\u66FE\u6D4B\u5F97\u5C01\u571F\u4E0A\u65B9\u7684\u6C5E\u5F02\u5E38\u3002\u8FD9\u91CC\u7528\u6D41\u52A8\u7684\u94F6\u5149\u8868\u73B0\u53E4\u4E66\u8BB0\u8FF0\uFF0C\u5B9E\u9645\u6C5E\u91CF\u3001\u6CB3\u9053\u8F6E\u5ED3\u53CA\u6D41\u52A8\u72B6\u6001\u4ECD\u672A\u77E5\u3002"},{name:"\u5916\u6901",at:[-1.87,7.44,-.399,.166],quote:"\u4E0B\u94DC\u800C\u81F4\u6901",note:"\u6901\u662F\u68FA\u5916\u7684\u56F4\u62A4\u7ED3\u6784\u3002\u201C\u4E0B\u94DC\u201D\u6709\u4E0D\u540C\u89E3\u91CA\u3002\u8FD9\u91CC\u7528\u6F06\u6728\u3001\u91D1\u8272\u8FB9\u9970\u548C\u7389\u73AF\u793A\u610F\uFF0C\u539F\u6587\u672A\u8BF4\u6574\u4E2A\u5916\u6901\u7531\u94DC\u94F8\u6210\u3002"},{name:"\u68FA\u6901\u5256\u89C6",at:[2.85,4.92,.54,-.82],eye:9.24,cut:!0,quote:"\u81F4\u6901",note:"\u79FB\u53BB\u4E0A\u76D6\uFF0C\u5206\u8FA8\u5916\u6901\u3001\u5185\u5C42\u4E0E\u6F06\u68FA\u3002\u5C42\u6570\u3001\u6750\u8D28\u3001\u53CC\u51E4\u7EB9\u6837\u4E0E\u968F\u846C\u7389\u5668\u5747\u4E3A\u793A\u610F\u3002\u8D70\u52A8\u5373\u53EF\u8FD4\u56DE\u5730\u9762\u89C6\u89D2\u5E76\u5408\u4E0A\u6901\u76D6\u3002"},{name:"\u661F\u8C61",at:[.05,5.76,0,1.117],quote:"\u4E0A\u5177\u5929\u6587",note:"\u4EE5\u5317\u6597\u3001\u65E5\u6708\u548C\u661F\u7FA4\u8868\u73B0\u5929\u6587\u3002\u53E4\u4E66\u6CA1\u6709\u7559\u4E0B\u661F\u56FE\uFF0C\u5177\u4F53\u661F\u4F4D\u3001\u5706\u73AF\u3001\u8272\u5F69\u548C\u9876\u9762\u6784\u9020\u5747\u4E3A\u521B\u4F5C\u3002"},{name:"\u767E\u5B98",at:[1.27,26.87,-1.114,-.207],quote:"\u5BAB\u89C2\u767E\u5B98",note:"\u51A0\u3001\u4EA4\u9886\u957F\u8966\u548C\u8896\u624B\u59FF\u6001\u53D6\u81EA\u5C01\u571F\u897F\u5357 K0006 \u5751\u7684\u9676\u4FD1\u3002\u8FD9\u91CC\u501F\u5B83\u4EEC\u8868\u73B0\u201C\u767E\u5B98\u201D\uFF0C\u4E3B\u5893\u5BA4\u5185\u662F\u5426\u6709\u540C\u7C7B\u4EBA\u4FD1\u5C1A\u672A\u77E5\u3002"},{name:"\u6C34\u79BD",at:[1.91,-14.1,-1.34,-.229],quote:"\u5947\u5668\u73CD\u602A",note:"\u89C5\u98DF\u7684\u94DC\u9E64\u548C\u5929\u9E45\u53D6\u6750\u4E8E K0007 \u966A\u846C\u5751\u3002\u5C06\u5B83\u4EEC\u7F6E\u4E8E\u6C5F\u6D77\u65C1\u662F\u8054\u60F3\uFF0C\u53E4\u4E66\u672A\u5217\u51FA\u5177\u4F53\u5668\u7269\u6216\u9648\u653E\u5730\u70B9\u3002"},{name:"\u5BAB\u89C2",at:[-.63,-21.55,-1.25,-.162],eye:3.41,quote:"\u5BAB\u89C2",note:"\u5C0F\u578B\u6BBF\u9601\u501F\u9274\u5730\u9762\u5EFA\u7B51\u7684\u7070\u74E6\u4E0E\u6731\u67F1\u3002\u4E3A\u5448\u73B0\u53E4\u4E66\u4E2D\u7684\u5BAB\u89C2\u800C\u91C7\u7528\u7F29\u666F\uFF0C\u539F\u6709\u5EFA\u7B51\u7684\u5F62\u5236\u3001\u5C3A\u5EA6\u548C\u6570\u91CF\u672A\u77E5\u3002"},{name:"\u7FA1\u95E8",at:[0,-23.28,0,.162],quote:"\u95ED\u4E2D\u7FA1\uFF0C\u4E0B\u5916\u7FA1\u95E8",note:"\u7FA1\u662F\u901A\u5411\u5893\u5BA4\u7684\u901A\u9053\u3002\u6587\u732E\u63D0\u53CA\u5C01\u95ED\u5893\u9053\uFF0C\u773C\u524D\u7684\u95E8\u6247\u3001\u56DB\u5EA7\u9619\u53F0\u548C\u58C1\u753B\u662F\u53C2\u7167\u590D\u539F\u56FE\u6240\u4F5C\u7684\u8BBE\u8BA1\u3002"},{name:"\u793C\u5668",at:[16.03,2.29,-1.2,-.13],quote:"\u5947\u5668\u73CD\u602A",note:"\u6CBF\u4FA7\u5ECA\u53EF\u89C1\u9F0E\u3001\u7389\u74A7\u4E0E\u6F06\u5323\u3002\u8FD9\u91CC\u501F\u540C\u65F6\u671F\u5668\u7269\u7C7B\u578B\u8868\u73B0\u968F\u846C\u9648\u8BBE\uFF0C\u6570\u91CF\u548C\u7EC4\u5408\u5C1A\u65E0\u53D1\u6398\u8BC1\u636E\u3002"},{name:"\u706F\u70DB",at:[.58,17.46,-.86,-.155],quote:"\u4EBA\u9C7C\u818F\u4E3A\u70DB",note:"\u53F8\u9A6C\u8FC1\u5199\u5230\u5E0C\u671B\u706F\u706B\u957F\u4E45\u4E0D\u706D\u3002\u201C\u4EBA\u9C7C\u201D\u6240\u6307\u4ECD\u6709\u4E89\u8BAE\uFF0C\u94DC\u706F\u9020\u578B\u3001\u6570\u91CF\u3001\u5149\u8272\u548C\u4ECA\u5929\u7684\u72B6\u6001\u90FD\u65E0\u6CD5\u7531\u6587\u5B57\u786E\u5B9A\u3002"}];function it(E,Q){return Q<-35.3||Q<-33.92&&r(E)>2.35&&r(E)<14.52||Q<-32.6&&Q>-34&&[3,7.5,9,13.7].some(V=>r(V-r(E))<.68)||(E=r(E),Q=r(Q),E>2.54&&E<4.05&&Q>21.18&&Q<33.95)?!1:E>=1.93&&E<=12.19&&r(Q-8.76)<.691?!0:E>=23.7||Q>=39.05||E<2.45&&Q<4.76||E>2.53&&E<11.96&&Q>9.44&&Q<21.6||E>5.86&&E<11.86&&Q<8.08||E>3.95&&E<13.06&&Q>20.99&&Q<33.08||E>17.56&&E<20.66&&Q<34&&r((Q+5)%10-5)<3.96||(E<6.07&&Q<7.42||E<2.58&&Q<10.55)&&!(E<=2.03&&Q>=5.1||E<=3.57&&Q<=5.98)||Math.hypot(E-13.95,(Q+4)%8-4)<1.47&&Q<35||Math.hypot(E-12.58,(Q+4)%8-4)<.79&&Q<35||Q>10&&Math.hypot(E-2.46,(Q+2)%4-2)<.33?!1:!(Q>2&&Math.hypot(E-22.9,Q%8-4)<.69)}let j=vu(t,S,Nt);return{scene:t,render:j,stops:q,spawn:q[0].at,walkable:it,cutaway(E){vt.visible===!!E&&Nt.invalidate(),vt.visible=!E},height(E,Q){return r(E)>=2.06&&r(E)<12.19&&r(r(Q)-8.76)<.691?Ot(r(E)):r(E)<=2.08||r(E)<3.72&&r(Q)<6.01?c(1.6,a(0,(10.42-r(Q))*.373)):0},update(E,Q){et.value=E,Nt.update(E,Q),wt.forEach(([V,L,N,O],tt)=>{u.position.set(V,L,N),u.quaternion.copy(Q.quaternion),u.scale.setScalar(O*(1+.11*n(E*7+tt*3)+.04*s(E*11+tt))),u.updateMatrix(),w.setMatrixAt(tt,u.matrix)}),w.instanceMatrix.needsUpdate=!0}}}var{abs:si,min:Ex,max:Bx,sin:hr,cos:Cx,PI:ul,floor:MA,hypot:M1}=Math,Uu=(i,t=0,e=1)=>Math.min(Math.max(i,t),e);function _1(i){let e=new Uint8Array(262144);for(let r=0;r<e.length;r++)e[r]=i()*255;let n=new kn(e,256,256,nn);n.wrapS=n.wrapT=$e,n.magFilter=Ue,n.minFilter=_c,n.generateMipmaps=!0,n.needsUpdate=!0;let s=new ti({vertexColors:!0,side:pe});return s.onBeforeCompile=r=>{r.uniforms.grit={value:n},r.vertexShader=`varying vec3 clayPt;varying vec3 clayObj;varying vec3 clayN;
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
    diffuseColor.rgb=c*clamp(m,.18,2.)*shelter*ao*shafts;`)},s}function Fu(){let i=new pn,t=2038809;i.background=new Gt(t),i.fog=new _i(t,.048);let e=new qt(new Fe(68,32,18),new ye({side:Pe,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){
    vec3 d=normalize(dir);
    float t=smoothstep(-.3,.64,d.y);
    vec3 a=mix(vec3(.056,.038,.026),vec3(.0025,.0035,.004),t);
    a+=vec3(.094,.067,.04)*pow(max(0.,dot(d,normalize(vec3(-.59,.53,-1.)))),14.);
    gl_FragColor=vec4(a,1.);
    #include <colorspace_fragment>
   }`}));e.renderOrder=-2,i.add(e);let n=20260302,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=(rt=1)=>(s()-.5)*2*rt,o=_1(s),a=new X,c=new tn,A=new X,l=new X(0,1,0),h=(rt,lt,bt,xt=0,vt=1,Nt=vt,Ot=vt)=>new ae().compose(a.set(rt,lt,bt),c.setFromAxisAngle(l,xt),A.set(vt,Nt,Ot)),d=(rt,lt=1)=>new Gt(rt).multiplyScalar(lt),u=d(10057822),g=d(9603454),m=d(5717289);function f(rt,lt=!0){return rt.castShadow=lt,rt.receiveShadow=!0,i.add(rt),rt}function p(rt,lt,bt=!0){let xt=f(new gn(rt,o,lt.length),bt);return lt.forEach(([vt,Nt],Ot)=>{xt.setMatrixAt(Ot,vt),xt.setColorAt(Ot,Nt)}),xt}function I(rt,lt,bt=!0){let xt=rt.done(),vt=xt.attributes.color;for(let Nt=0;Nt<vt.count;Nt++)vt.setXYZ(Nt,vt.getX(Nt)*lt.r,vt.getY(Nt)*lt.g,vt.getZ(Nt)*lt.b);f(new qt(xt,o),bt)}let v=Array.from({length:8},()=>[]),B=[],S=[],b=[];function G(rt,lt,bt,xt=0){let vt=.99+r(.033),Nt=1+r(.04);v[bt].push([h(rt,0,lt,xt+r(.08),Nt,vt,1+r(.03)),d([12169638,12102300,12098949,11904662,11049613,11774362][MA(s()*6)],.97+r(.12)),rt,lt]),S.push([rt,lt,.41,.39]),b.push([rt,lt,.56,.53])}function Y(rt,lt){for(let bt=-1.5;bt<2;bt++){let xt=rt+bt*.708,vt=lt+r(.09);M(xt,vt,bt*.039)}}function M(rt,lt,bt){B.push([h(rt,0,lt,bt,.989+r(.011)),d(12164742,.98+r(.1))]),S.push([rt,lt,.39,1.27]),b.push([rt,lt,.55,1.23])}for(let rt=0;rt<3;rt++)for(let lt=-34;lt<34;lt++){let bt=(lt+.5)*.835;si(bt)<.65||si(si(bt)-5.2)<.59||si(si(bt)-10.4)<.57||G(bt+r(.035),.53+rt*1.06+r(.05),lt===-34||lt===33?4:[0,1,6,7][MA(s()*4)])}let _=Yn(),T=Yn(),R=Yn(),W=[];for(let rt=-5;rt<=5;rt++){let lt=si(rt)===5,bt=lt?Math.sign(rt)*25.23:rt*5.2,xt=rt===1?-2.96:rt===-2?-4.46:rt===3?-7.12:rt===-4?-9.2:null;xt!==null&&Y(bt,xt);for(let vt=0;vt<15;vt++){let Nt=-1.14-1.13*vt;if(!(xt!==null&&(rt===1||Nt<xt+2.05)&&Nt>xt-3.2))if(lt)G(bt,Nt,2+vt%4,Math.sign(rt)*ul/2);else{let k=(rt===0||rt===-1||rt===2)&&vt<11?[-1.026,1.026]:[-1.012,-.338,.338,1.012];for(let C of k){let D=vt===0&&rt===0?C<0?4:3:2+MA(s()*4);G(bt+C+r(.016),Nt+r(.042),D)}}}}let P=v.map((rt,lt)=>{let bt=[ll(lt,!0),ll(lt,!1),bu(lt)].map(xt=>{let vt=f(new gn(xt,o,rt.length));return vt.frustumCulled=!1,vt.count=0,vt});return{people:rt,layers:bt}});p(Su(),B);let J=1e5,$=1e5;function At(rt,lt){let{x:bt,z:xt}=lt.position;if(e.position.copy(lt.position),!(M1(J-bt,$-xt)<.2)){J=bt,$=xt;for(let{people:vt,layers:Nt}of P){for(let Ot of Nt)Ot.count=0;for(let[Ot,k,C,D]of vt){let z=(bt-C)**2+(xt-D)**2,nt=Nt[z<12.4?0:z<113?1:2];nt.setMatrixAt(nt.count,Ot),nt.setColorAt(nt.count++,k)}for(let Ot of Nt)Ot.visible=Ot.count>0,Ot.instanceMatrix.needsUpdate=!0,Ot.instanceColor&&(Ot.instanceColor.needsUpdate=!0)}}}function Z(rt,lt,bt,xt=0){let vt=lt/2,Nt=110,Ot=[[-1,-.04,.54],[-1,.08,.69],[-.975,.55,.92],[-.94,.9,.94],[-.851,.992,1.02],[-.516,1,1.1],[0,.98,1.12],[.54,1,1.12],[.839,.992,1.01],[.94,.906,.93],[.969,.57,.9],[1,.082,.73],[1,-.04,.6]],k=Array.from({length:Nt+1},(C,D)=>{let z=-bt*D/Nt,nt=xt||1.03+.18*hr(z*.76+rt)+.096*hr(z*2.57+rt*3)+.068*hr(3.9*z)+2.11*Uu((-z-8.4)/4.4)+r(.082);return Ot.map(([w,q,it])=>[rt+w*vt+r(.045),q*nt+r(.04),z+r(.048),it*(1+r(.11))])});_.patch(Ot.length-1,Nt,(C,D,z,nt)=>k[z][nt].slice(0,3),(C,D,z,nt)=>k[z][nt][3]);for(let C of[0,Nt])_.patch(Ot.length-1,1,(D,z,nt,w)=>[rt+(k[C][w][0]-rt)*z,.47+(k[C][w][1]-.47)*z,k[C][w][2]*z+(1-z)*(C?-bt:0)],.85)}for(let rt=-5;rt<=4;rt++){let lt=(rt+.5)*5.2;W.push(lt),Z(lt,2,18.5);for(let bt of[-1,1]){let xt=lt+bt*1.105;T.block(xt,.081,-8.96,.232,.161,17.89,.76);for(let vt=0;vt<11;vt++){let Nt=-.48-1.645*vt,Ot=vt<6?.19+s()*.92:3.09,k=.14+r(.012);T.loft([[.105,k,k,xt,Nt],[Ot,k*.983,k*.992,xt,Nt]],.84+r(.15),10,1,([C,D,z],nt,w)=>[C,D+(w&&vt<6?r(.094):0),z])}T.block(xt,3.012,-14.28,.24,.28,8.18,.88)}}for(let rt=0;rt<34;rt++){let lt=-10.3-rt*.249;T.loft([[-27,.13,.132,0,lt],[27,.125,.13,0,lt]],1+r(.22),10,1,([bt,xt,vt])=>[xt,3.296-bt,vt])}for(let rt=-27;rt<=27;rt++)rt%5===0&&T.block(rt,3.46,-14.5,.14,.11,8.1,.84);_.block(0,4.01,-14.77,56,1.14,8.48,.62),_.block(0,2,-18.63,56,4,.3,.71);for(let rt of[-1,1])_.block(rt*27.85,2,-9.5,3.22,4,19,.81),_.block(rt*30,2,6.5,2.78,4,13,.81);let dt=Yn();for(let rt=0;rt<4;rt++)dt.patch(96,1,(lt,bt)=>[(lt-.5)*56,3.426+(rt+bt)*.04,-10.463+hr(33*lt+rt*.8)*.027],.72+r(.7));for(let rt=0;rt<550;rt++)T.block((rt-274)*.1,3.439,-10.47+r(.042),.085,.022,.41,1.62+r(.48));for(let rt=0;rt<4;rt++)dt.patch(210,1,(lt,bt)=>[(lt-.5)*56,3.57+(rt+bt)*.26+.036*hr(lt*82+rt)+r(.025),-10.463+r(.028)],.67+r(.24));dt.patch(126,5,(rt,lt)=>[(rt-.5)*56,4.526+lt*.88+(hr(rt*61+lt)*.11+r(.11))*lt,-10.482-4*lt],.84),I(dt,u),R.block(0,-.125,-7.5,57,.172,22.4,.47);function et(rt,lt){return .54*Uu(lt-3.74,0,6.6)}let st=[];for(let rt=0;rt<91;rt++)for(let lt=-66;lt<=65;lt++){let bt=.44*lt+.218+.217*(rt%2),xt=3.64-rt*.242;xt<-.5&&W.some(vt=>si(bt-vt)<.84)||st.push([h(bt,-.034+r(.002),xt,r(.007),.429+r(.003),.066,.232+r(.003)),g.clone().multiplyScalar(.92+r(.18))])}let ut=Yn();ut.block(0,0,0,1,1,1,1),p(ut.done(),st,!1);for(let rt=0;rt<2;rt++){let lt=rt?10.34:3.714,bt=rt?13:10.34;R.patch(1,1,(xt,vt)=>[(xt-.5)*56,et(0,bt+(lt-bt)*vt)-.007,bt+(lt-bt)*vt],.94)}for(let rt=0;rt<49;rt++){let lt=3.78+rt*.168;T.block(0,et(0,lt)-.036,lt,55,.078,.043,1.56)}_.block(0,4.1,13.66,56,8,1.42,.73);for(let rt of[-1,1])for(let lt=0;lt<21;lt++){let bt=3.93+lt*.43;T.block(rt*16.22,et(0,bt)+.161,bt,.26,.456,.422,.96)}I(_,u),I(T,m),I(R,g,!1);let mt=[],It=Yn();It.loft([[0,.98,.85],[.62,.76,.884],[1,.41,.49,.27,.1]],1,6,.7,([rt,lt,bt])=>[rt+r(.14),lt+r(.13),bt+r(.14)]);for(let rt=0;rt<2500;rt++){let lt=W[MA(s()*W.length)],bt=-s()*12,xt=.016+s()**2*.078;mt.push([h(lt+(s()<.5?-1:1)*(1+s()*.52),.002,bt,r(ul),xt,xt*(.33+s()),xt*(.5+s())),u.clone().multiplyScalar(.86+r(.46))])}p(It.done(),mt,!1);let St=new ye({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.06,.038,.023,.81*pow(max(0.,1.-r*r),2.));}"}),ct=new gn(new Re(2,2).rotateX(-ul/2),St,b.length);b.forEach(([rt,lt,bt,xt],vt)=>ct.setMatrixAt(vt,h(rt,.003,lt,0,bt,1,xt))),i.add(ct);let K=new cn(16769471,4.16),ft=new cn(11390194,.96);ft.position.set(-6,4,-6),K.position.set(-12,17,5),K.target.position.set(0,0,-4.5),K.castShadow=!0;let Ct=K.shadow;Ct.mapSize.set(2048,2048),Ct.bias=-14e-5,Ct.normalBias=.008,Object.assign(Ct.camera,{left:-16,right:16,bottom:-15,top:15,near:.2,far:62}),Ct.camera.updateProjectionMatrix();let Mt=new vn(14806271,11504754,1.29);i.add(K,K.target,ft,Mt);let wt=[];for(let rt=0;rt<1110;rt++)wt.push(r(20),s()*6,-2+r(8));let Tt=new ne;Tt.setAttribute("position",new jt(wt,3)),i.add(new Gr(Tt,new Ws({color:16768679,size:.009,transparent:!0,opacity:.36,depthWrite:!1})));function H(rt,lt){if(lt>11.78||lt<-15.9||si(rt)>15.87||lt<.28&&W.some(bt=>si(rt-bt)<1.46))return!1;if(lt>3.4)return!0;for(let[bt,xt,vt,Nt]of S)if(si(bt-rt)<vt&&si(xt-lt)<Nt)return!1;return!0}let Rt=[{name:"\u4E1C\u7AEF\u4FEF\u77B0",at:[.05,9.78,.015,-.292],note:"\u4E00\u53F7\u5751\u5728\u9675\u56ED\u4EE5\u4E1C\uFF0C\u4E0E\u5730\u5BAB\u5206\u5F00\u3002\u5341\u9053\u592F\u571F\u9694\u6881\u5206\u51FA\u5341\u4E00\u6761\u8FC7\u6D1E\u3002\u8FD9\u91CC\u4EC5\u5C55\u793A\u4E1C\u6BB5\uFF0C\u5761\u9762\u548C\u901A\u884C\u7A7A\u9699\u4E3A\u865A\u62DF\u6E38\u89C8\u589E\u8BBE\u3002"},{name:"\u524D\u5217\u9676\u4FD1",at:[.46,4.21,-.51,-.26],note:"\u4E1C\u7AEF\u957F\u5ECA\u5185\u6709\u4E09\u6392\u9762\u4E1C\u7684\u9676\u4FD1\u3002\u53EF\u8FD1\u770B\u53D1\u9AFB\u3001\u8863\u895F\u4E0E\u7ED1\u817F\u3002\u9676\u4FD1\u539F\u65BD\u5F69\u7ED8\uFF0C\u6B64\u5904\u4EE5\u7070\u9676\u4E3A\u4E3B\uFF0C\u8272\u75D5\u4E3A\u793A\u610F\u3002"},{name:"\u8FC7\u6D1E\u7532\u4FD1",at:[-.49,.014,.437,-.14],note:"\u4E2D\u95F4\u4E5D\u6761\u8FC7\u6D1E\u5BBD\u7EA6 3.2 \u7C73\uFF0C\u5730\u9762\u94FA\u9752\u7816\u3002\u8FD9\u91CC\u6309\u51FA\u571F\u4FD1\u7684\u670D\u9970\u7279\u70B9\u5851\u9020\uFF0C\u4EBA\u7269\u3001\u59FF\u6001\u53CA\u6392\u5217\u5747\u4F5C\u6982\u62EC\u3002"},{name:"\u56DB\u9A6C\u4E00\u7EC4",at:[5.25,.054,.045,-.218],note:"\u633D\u8F66\u7684\u9676\u9A6C\u901A\u5E38\u56DB\u5339\u6210\u7EC4\u3002\u53C2\u8003\u6545\u5BAB\u85CF\u54C1\u7684\u4F53\u91CF\uFF0C\u5851\u51FA\u77ED\u9B03\u3001\u7ACB\u8033\u548C\u6536\u675F\u7684\u5C3E\u90E8\u3002\u6B64\u5904\u4EC5\u590D\u539F\u9A6C\u7FA4\u3002"},{name:"\u68DA\u6728\u65AD\u9762",at:[0,-7.5,.05,.04],note:"\u539F\u6765\u7684\u5751\u5185\u51C0\u9AD8\u7EA6 3.2 \u7C73\u3002\u7ACB\u67F1\u6258\u4F4F\u678B\u6728\uFF0C\u4E0A\u9762\u5BC6\u6392\u68DA\u6728\uFF0C\u518D\u94FA\u5E2D\u8986\u571F\u3002\u6B64\u5904\u4EE5\u5C40\u90E8\u63ED\u9876\u7684\u65B9\u5F0F\u5C55\u793A\u7ED3\u6784\u3002"}],Qt=Rt[0].at;return{scene:i,spawn:Qt,stops:Rt,walkable:H,update:At,height:et}}var{PI:Wi,sin:hn,cos:Je,atan2:Pu,hypot:Lu}=Math,Tn=2*Wi,ms=(i,t,e)=>new X(i,t,e);function Wn(i,t=1){let e=new zn({color:i,roughness:.45,metalness:.27,side:pe}),n={factor:{value:0},color:{value:new Gt(i)}};return e.userData.paint=n,e.onBeforeCompile=s=>{s.uniforms.paintWeight=n.factor,s.uniforms.paintColor=n.color,s.vertexShader=`varying vec3 localPos;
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
   `)},e.customProgramCacheKey=()=>"patina"+t,e}function Nu(){let i=new pn;i.background=new Gt("#10121a");let t=new vn(16311763,12229253,1.16);i.add(t);let e=new cn(16772309,3.95);e.position.set(-2.8,5.6,3.5),e.target.position.y=1.1,e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:.5,far:12}),e.shadow.bias=-18e-5,e.shadow.normalBias=.002,i.add(e,e.target);let n=new cn(10408937,2.45);n.position.set(1.1,2.25,-3),i.add(n);let s=new Hi(16764819,2.4,4);s.position.set(1.7,2.2,1.2),i.add(s);let r=new Hi(16767664,.75,1.6);r.position.set(-.22,1.615,.52),i.add(r);let o=(w,q=.76,it=.04)=>new zn({color:w,roughness:q,metalness:it,side:pe}),a=Wn(7440248),c=Wn(5726555,.42),A=o(3353892,.56,.2),l=o(16038996,.29,.48),h=o(12829618,.34,.36),d=Wn(9913137,.35),u=o(1183500,.27),g=Wn(13282962,.27),m=Wn(13285778,.36),f=Wn(4083274,.35),p=Wn(3367514,.5),I=o(11832919,.57,.16),v=Wn(5726555,.42),B=Wn(4083274,.35),S=Wn(9016710,.94),b=Wn(7377302,.35),G=[[v,13616819],[B,12944498],[S,16118248],[a,15260866],[b,8435394],[c,4478557],[m,14603970],[f,2569278],[g,15120289],[d,11154468],[p,2648135]];for(let[w,q]of G)w.userData.paint.color.value.setHex(q);let Y=w=>new Ye({color:w,side:pe}),M=.77,_=0,T=new Map;function R(w,q){let it=T.get(w);it||T.set(w,it=[]),q.translate(0,M,_),q.index||q.setIndex(Array.from({length:q.attributes.position.count},(j,E)=>E)),q.deleteAttribute("uv"),it.push(q)}function W(w=!0){for(let[q,it]of T){let j=new qt(Ar(it),q);j.castShadow=w,j.receiveShadow=!0,i.add(j)}T.clear()}function P(w,q,it,j,E,Q,V,L=0,N=0){R(w,new We(E,Q,V).rotateZ(L).rotateY(N).translate(q,it,j))}function J(w,q,it,j,E,Q,V,L=0,N=0,O=14){R(w,new Fe(1,O,Math.max(6,O/2|0)).scale(E,Q,V).rotateX(N).rotateZ(L).translate(q,it,j))}function $(w,q,it,j,E=j,Q=10){let V=ms(...q),L=ms(...it),N=L.clone().sub(V),O=new wi(E,j,N.length(),Q);O.applyQuaternion(new tn().setFromUnitVectors(ms(0,1,0),N.normalize())),R(w,O.translate(...V.lerp(L,.5).toArray()))}function At(w,q,it=.003,j=0,E=!1,Q=7){let V=new yn(q.map(L=>ms(...L)),E);R(w,new as(V,j||Math.max(8,q.length*2),it,Q,E))}function Z(w,q,it,j,E,Q,V=0,L=0,N=48){R(w,new $n(E,Q,8,N).rotateX(L).rotateZ(V).translate(q,it,j))}function dt(w,q,it,j,E,Q,V=.003,L=64){At(w,Array.from({length:L},(N,O)=>[q+E*Je(O*Tn/L),it,j+Q*hn(O*Tn/L)]),V,L,!0)}function et(w,q,it,j,E=!1){let Q=[],V=[];for(let N=0;N<=q;N++)for(let O=0;O<=it;O++)if(Q.push(...j(N/q,O/it)),N&&O){let tt=N*(it+1)+O,U=tt-it-1;V.push(...E?[U-1,tt,U,tt,U-1,tt-1]:[U-1,U,tt,tt,tt-1,U-1])}let L=new ne;L.setAttribute("position",new jt(Q,3)),L.setIndex(V),L.computeVertexNormals(),R(w,L)}function st(w,q,it=!1,j=22){let E=new yn(q.map(O=>ms(...O))),Q=new yn(q.map((O,tt)=>ms(O[3],O[4],tt*.06))),V=q.length*3,L,N;et(w,V,j,(O,tt)=>{tt===0&&(L=E.getPoint(O),N=Q.getPoint(O));let U=N.x*Je(tt*Tn),ot=L.z+N.y*hn(tt*Tn);return it?[L.x,L.y+U,ot]:[L.x+U,L.y,ot]},!it)}let ut=[-1,1];function mt(w){let q=Math.abs(w)>1;_=w*.355;let it=Math.sign(w),j=q?.011:-.004,E=q?-.007:.011;st(S,[[-1.192,.515,0,.01,.01],[-1.154,.526,0,.106,.094],[-1.08,.532,0,.153,.123],[-.98,.524,0,.16,.128],[-.84,.505,0,.145,.136],[-.71,.511,0,.137,.128],[-.61,.506,0,.122,.108],[-.501,.521,0,.157,.125],[-.392,.5,0,.154,.118],[-.325,.494,0,.121,.091],[-.293,.507,0,.014,.007]],!0,34),st(S,[[-1.034,.47,0,.127,.106],[-1.054,.552,0,.159,.121],[-1.092,.641,0,.138,.102],[-1.122,.726,0,.109,.072],[-1.18,.823+E,0,.093,.061],[-1.234,.863+E,0,.074,.061],[-1.248,.891+E,0,.016,.026]]),st(S,[[-1.482,.601+E,0,.005,.003],[-1.47,.611+E,0,.038,.044],[-1.448,.625+E,0,.055,.055],[-1.405,.665+E,0,.062,.05],[-1.345,.754+E,0,.068,.053],[-1.302,.781+E,0,.092,.063],[-1.256,.792+E,0,.104,.072],[-1.199,.792+E,0,.083,.054],[-1.156,.808+E,0,.025,.02]],!0),J(S,-1.464,.608+E,0,.058,.034,.055,.79),J(c,-1.422,.577+E,0,.048,.018,.046,.61),J(S,-1.405,.579+E,0,.05,.018,.04,.63);for(let L of ut){J(S,-1.28,.749+E,L*.047,.068,.079,.031,.43),J(c,-1.323,.8+E,L*.056,.031,.019,.012,.29),J(u,-1.326,.798+E,L*.065,.014,.009,.006,.25),J(h,-1.33,.8+E,L*.071,.003,.002,.001),At(S,[[-1.348,.803+E,L*.059],[-1.323,.816+E,L*.066],[-1.302,.812+E,L*.065]],.005),J(B,-1.478,.624+E,L*.042,.017,.011,.009,.67),J(u,-1.481,.624+E,L*.049,.011,.006,.005,.67),st(S,[[-1.245,.859+E,L*.041,.018,.014],[-1.24,.896+E,L*.047,.023,.013],[-1.257,.935+E,L*.056,.015,.009],[-1.268,.964+E,L*.068,.001,.001]],!1,12),J(f,-1.266,.921+E,L*.051,.004,.034,.008,.35);let N=[[-1.229,.883+E,L*.05],[-1.252,.827+E,L*.072],[-1.279,.778+E,L*.079],[-1.367,.689+E,L*.058],[-1.442,.602+E,L*.056]];At(A,N,.008),At(l,N.map(([ot,pt,_t])=>[ot,pt,_t+.005*L]),.0055),At(l,[[-1.38,.717+E,L*.052],[-1.355,.657+E,L*.047],[-1.326,.635+E,L*.039]],.0055),At(l,[[-1.248,.819+E,L*.071],[-1.21,.704+E,L*.073],[-1.192,.681+E,L*.04]],.0055),Z(h,-1.427,.595+E,L*.062,.02,.003,0,0,16);for(let[ot,pt,_t]of[N[1],N[2],N[3],N[4]])J(h,ot,pt,_t+L*.01,.012,.012,.005),J(l,ot,pt,_t+L*.015,.006,.006,.002);At(l,[[-1.232,.878+E,L*.052],[-1.251,.889+E,L*.043],[-1.265,.887+E,0]],.004);for(let ot=1;ot<7;ot++){let pt=ot/7;J(ot%2?h:l,-1.279-.088*pt,.778+E-.089*pt,L*(.085-.021*pt),.005,.005,.005,0,0,8)}let O=-1.043+L*j,tt=L*.082;st(S,[[O+.006,.022,tt,.022,.022],[O-.009,.064,tt,.022,.02],[O+.007,.107,tt,.026,.023],[O+.011,.14,tt,.017,.017],[O+.004,.236,tt,.019,.019],[O-.004,.267,tt,.032,.023],[O,.286,tt,.031,.025],[O+.022,.345,tt,.041,.031],[O+.012,.386,tt,.063,.036],[O,.458,tt,.075,.051],[O-.024,.534,tt,.083,.045],[O-.012,.599,tt,.017,.02]],!1,14);let U=-.375-L*j;st(S,[[U,.025,tt,.023,.019],[U-.01,.058,tt,.02,.02],[U+.005,.106,tt,.029,.023],[U+.006,.141,tt,.018,.017],[U+.021,.233,tt,.021,.018],[U+.028,.265,tt,.033,.025],[U+.018,.285,tt,.037,.028],[U-.036,.329,tt,.048,.036],[U-.08,.362,tt,.07,.041],[U-.082,.432,tt,.101,.055],[U-.072,.512,tt*.86,.117,.058],[U-.072,.593,tt*.78,.079,.047],[U-.067,.64,tt*.55,.025,.027]],!1,16);for(let ot of[O,U])st(v,[[ot-.022,.001,tt,.039,.032],[ot-.023,.013,tt,.041,.033],[ot-.015,.046,tt,.031,.026],[ot-.013,.056,tt,.024,.021]],!1,15);At(c,[[-1.17,.455,L*.062],[-1.08,.431,L*.124],[-.932,.461,L*.127],[-.78,.481,L*.138],[-.612,.491,L*.111],[-.441,.475,L*.133],[-.32,.447,L*.094]],.009);for(let ot=0;ot<11;ot++){let pt=ot/10;J(ot%2?l:h,-1.077+pt*.294,.434+.05*pt,L*(.131+.013*pt),.007,.007,.006,0,0,8)}}for(let[L,N,O]of[[-1.276,.832+E,.074],[-1.394,.672+E,.059]])At(l,[[L+.005,N-.056,O],[L-.032,N-.012,O*.96],[L-.048,N+.015,0],[L-.032,N-.012,-O*.96],[L+.005,N-.056,-O]],.006);let Q=[[-.94,.679,0],[-.988,.712,0],[-1.062,.821+E,0],[-1.152,.892+E,0],[-1.239,.9+E,0]];for(let L=-1;L<=1;L++)At(v,Q.map(([N,O])=>[N,O-.01,L*.011]),.013);let V=new yn(Q.map(L=>ms(...L)));for(let L=1;L<17;L++){let N=V.getPoint(L/17);At(v,[[N.x-.035,N.y-.052,0],[N.x,N.y-.015,0],[N.x+.006,N.y-.004,0]],.011,4)}At(v,[[-1.232,.887+E,0],[-1.294,.881+E,0],[-1.327,.849+E,0]],.018),st(v,[[-.265,.275,.075*it,.002,.002],[-.203,.312,.081*it,.026,.022],[-.219,.366,.067*it,.023,.026],[-.221,.471,.032*it,.03,.035],[-.278,.549,.004,.035,.028],[-.363,.597,0,.033,.026]]),$(l,[-.223,.461,.034*it],[-.23,.479,.03*it],.038,.039,13),At(c,[[-1.146,.467,.091],[-1.191,.48,0],[-1.146,.467,-.091]],.012);for(let L=0;L<7;L++)J(L%2?l:h,-1.205+.003*(L-3)**2,.48,.022*(L-3),.007,.009,.008,0,0,9);for(let L=-1;L<=1;L++)Z(L?c:l,-.864+L*.009,.518,0,.142,.0035,Wi/2,Wi/2);if(q){for(let L=0;L<12;L++){let N=Tn*L/12;J(L%3?I:l,-1.186+.042*Je(N),.692+.042*hn(N),it*.099,.016,.011,.009,N)}J(c,-1.186,.692,it*.107,.036,.036,.012),J(l,-1.186,.692,it*.118,.018,.018,.008)}}for(let w of[-1.5,-.5,.5,1.5])mt(w);_=0;let It=.882,St=.318;$(f,[It,St,-.66],[It,St,.66],.03,.03,20),At(c,[[-1.085,.711,0],[-.873,.664,0],[-.417,.466,0],[.152,.332,0],[.58,.329,0],[1.37,.329,0]],.03,42,!1,16),$(a,[-1.046,.712,-.334],[-1.046,.712,.334],.017);for(let w of ut){$(h,[-1.046,.712,.315*w],[-1.046,.712,.341*w],.02),At(d,[[-1.11,.484,.057*w],[-1.035,.68,.097*w],[-1.044,.72,.184*w],[-1.053,.673,.27*w],[-1.126,.491,.314*w]],.019);for(let it of[-.134,.134]){let j=(.178+it)*w;$(I,[-1.13,.482,j],[-1.043,.726,(.18+it*.61)*w],.009),J(h,-1.043,.73,(.18+it*.61)*w,.014,.026,.013)}At(A,[[-1.134,.442,.404*w],[-.985,.427,.387*w],[-.635,.38,.375*w],[.21,.334,.185*w],[.53,.33,.175*w],[.57,.35,.175*w]],.006);for(let it of[1,2]){let j=(it-.5)*.355*w;for(let E of ut)At(A,[[-1.437,.592,j+.065*E],[-1.257,.594,j+.122*E],[-1.04,.584,j+.139*E],[-.78,.632,j+.12*E],[-.46,.664,j*.9+.066*E],[-.16,.627,j*.62+.056*E],[.226,.677,.067*w+.004*E]],.0025,26)}P(c,It,.347,.298*w,.182,.064,.051);let q=.505*w;Z(c,It,St,q,St-.019,.019,0,0,96);for(let it of ut)Z(I,It,St,q+.014*it,St-.012,.003,0,0,96),Z(d,It,St,q+.014*it,St-.027,.006,0,0,96);for(let it=0;it<30;it++){let j=it*Tn/30,E=Q=>[It+hn(j)*Q,St+Je(j)*Q,q+w*(Q-.1)*.027];$(a,E(.046),E(.306),.008,.005,8),$(d,E(.065),E(.081),.0085,.008,8),$(d,E(.275),E(.288),.0059,.0056,8),J(I,...E(.3),.008,.008,.021,0,0,8)}for(let[it,j,E,Q,V]of[[.398,.09,.039,.048,a],[.488,.062,.05,.051,f],[.55,.109,.051,.026,a],[.654,.032,.028,.022,h],[.685,.023,.023,.018,l]])$(V,[It,St,it*w],[It,St,(it+j)*w],E,Q,24);for(let[it,j]of[[.481,.047],[.544,.05],[.564,.048],[.629,.033],[.653,.028]])Z(l,It,St,it*w,j,.003,0,0,30);$(A,[It,.267,.671*w],[It,.377,.671*w],.0055,.0074)}function ct(w,q,it,j,E,Q=!1){let V=(L,N,O,tt)=>{let U=([ot,pt])=>Q?[w,q+pt,it+ot]:[w+ot,q+pt,it];$(L,U(N),U(O),tt,tt,6)};for(let L of ut){for(let N=-j-E;N<=j+E;N+=.043){let O=Math.max(-j,-E-N),tt=Math.min(j,E-N);tt-O<.001||V(c,[O,L*(O+N)],[tt,L*(tt+N)],.0037)}V(I,[L*j,-E],[L*j,E],.007),V(I,[-j,L*E],[j,L*E],.007)}}let K=.963;P(a,K,.38,0,.89,.047,.787),P(d,K,.41,0,.86,.016,.731),P(f,K,.433,0,.77,.022,.652),P(I,.591,.445,0,.038,.056,.56);for(let w of ut){let q=w*.39;P(a,K,.552,q,.88,.296,.021),P(c,K,.896,q,.88,.082,.021),P(c,K,.592,q,.898,.024,.043),P(I,K,.6,q,.892,.005,.045);for(let j of[K-.306,K+.306])P(a,j,.771,q,.268,.17,.021);ct(K,.778,.397*w,.175,.083);for(let j of[.528,.776,1.15,1.4])P(c,j,.765,w*.4,.018,.341,.021),P(d,j,.774,w*.413,.005,.334,.003);for(let j of[.431,.562,.625,.677,.878,.9])P(j===.625||j===.9?I:d,K,j,w*.404,.882,.01,.005);for(let j=0;j<12;j++){let E=.56+j*.073;At(j%2===0?d:I,[[E-.03,.652,w*.406],[E,.629,w*.406],[E+.03,.652,w*.406],[E,.673,w*.406]],.0035,8,!0),J(m,E,.652,w*.406,.005,.005,.003,0,0,7)}for(let j=0;j<6;j++){let E=.6+j*.145;for(let Q of ut)At(j%2===0?d:f,Array.from({length:18},(V,L)=>{let N=.051-.0023*L,O=L*.52;return[E+Q*(.024+hn(O)*N),.498+Q*N*Je(O),w*.403]}),.004,22)}for(let j of[.651,1.269])At(I,[[j-.086,.776,.405*w],[j,.704,.405*w],[j+.086,.776,.405*w],[j,.849,.405*w]],.004,8,!0),J(d,j,.776,.405*w,.043,.041,.009),Z(I,j,.776,.413*w,.022,.003);let it=w*.274;P(a,1.405,.663,it,.022,.537,.231),P(c,1.423,.673,w*.157,.028,.54,.026),P(p,1.416,.668,w*.076,.026,.545,.147);for(let j of[.453,.563,.828,.915])P(I,1.434,j,w*.076,.007,.009,.144),P(f,1.43,j,it,.015,.025,.22);P(d,1.434,.68,w*.015,.008,.535,.02),Z(l,1.455,.648,w*.045,.019,.003,Wi/2,Wi/2),J(I,1.442,.665,w*.045,.014,.009,.009);for(let j of[.502,.834])P(I,1.441,j,.158*w,.014,.032,.106);P(a,.526,.756,.275*w,.022,.215,.236),P(d,.511,.756,.275*w,.009,.149,.15),P(I,.501,.756,.275*w,.009,.103,.103,0);for(let j=0;j<5;j++){let E=.47+j*.086;At(j%2===0?d:I,[[1.421,E,.198*w],[1.421,E+.037,.281*w],[1.421,E,.36*w],[1.421,E-.037,.281*w]],.003,8,!0),J(p,1.423,E,.281*w,.008,.012,.032)}for(let j of ut)At(d,[[1.436,.628+.13*j,.039*w],[1.436,.65+.13*j,.062*w],[1.436,.62+.13*j,.107*w]],.003);for(let j of[.49,.846])for(let E of[.132,.182])J(f,1.45,j,E*w,.005,.005,.005,0,0,8);for(let j of[.63,.842,1.071,1.245])P(I,j,.406,w*.402,.017,.034,.008),J(f,j,.406,w*.408,.006,.006,.004,0,0,8)}P(a,.526,.531,0,.026,.263,.776),P(a,.526,.911,0,.022,.106,.776),ct(.519,.758,0,.16,.103,!0),P(A,.342,.381,0,.366,.05,.36),P(a,.165,.498,0,.024,.23,.36),P(c,.142,.613,0,.118,.027,.396),P(I,.083,.613,0,.01,.013,.396);for(let w of ut){P(a,.26,.5,w*.173,.204,.211,.017),P(c,.261,.607,w*.175,.206,.018,.028);for(let q of[.422,.577])P(d,.263,q,w*.186,.203,.015,.009),P(d,.149,q,w*.084,.017,.014,.181);$(c,[.374,.389,w*.17],[.374,.656,w*.17],.01),J(h,.374,.658,w*.17,.016,.018,.016),Z(I,.257,.5,w*.185,.045,.005,0,0,18),At(d,Array.from({length:20},(q,it)=>{let j=it*.478,E=.04-.0017*it;return[.257+E*Je(j),.5+E*hn(j),w*.187]}),.003,22);for(let q=0;q<4;q++){let it=(.028+q*.043)*w;At(I,[[.149,.446,it],[.149,.498,it+.018],[.149,.555,it],[.149,.498,it-.018]],.003,8,!0)}}P(A,.355,.416,0,.238,.02,.236),st(b,[[.407,.436,0,.079,.102],[.422,.47,0,.09,.1],[.415,.556,0,.067,.086],[.394,.653,0,.065,.118],[.4,.704,0,.047,.097],[.399,.731,0,.028,.036]]),J(f,.41,.53,0,.078,.026,.095),P(l,.335,.53,0,.013,.036,.05);for(let w of ut){J(b,.343,.464,.061*w,.124,.047,.045,-.095),At(m,[[.4,.724,.058*w],[.359,.697,.069*w],[.333,.67,.016*w],[.332,.639,-.048*w]],.011),At(d,[[.4,.73,.052*w],[.358,.704,.063*w],[.329,.678,.016*w],[.327,.647,-.048*w]],.004),J(b,.351,.582,.123*w,.055,.053,.048),J(b,.401,.659,.104*w,.046,.052,.045),At(f,[[.427,.677,.139*w],[.412,.653,.152*w],[.364,.589,.17*w],[.262,.653,.119*w]],.002),$(b,[.406,.677,.103*w],[.356,.583,.123*w],.042,.05),$(b,[.356,.583,.123*w],[.256,.655,.081*w],.054,.041),$(f,[.26,.652,.08*w],[.24,.664,.075*w],.036,.032),J(g,.224,.676,.071*w,.03,.026,.023,-.28);for(let q=0;q<4;q++)J(g,.202,.661+q*.009,.072*w,.008,.006,.018)}$(g,[.395,.715,0],[.39,.773,0],.028),st(g,[[.365,.737,0,.027,.025],[.372,.752,0,.041,.041],[.385,.792,0,.058,.052],[.39,.825,0,.054,.051],[.396,.851,0,.027,.031]]),J(A,.411,.816,0,.054,.056,.058),J(A,.394,.835,0,.056,.032,.054),At(A,[[.378,.817,.049],[.346,.819,.035],[.337,.82,0],[.346,.819,-.035],[.378,.817,-.049]],.005),J(A,.428,.845,0,.031,.038,.033),P(c,.409,.857,0,.105,.022,.098,.09),P(f,.438,.882,0,.061,.043,.081,-.15),P(d,.415,.878,0,.073,.009,.087,.06),J(g,.324,.782,0,.01,.021,.008,-.19),J(g,.321,.773,0,.009,.006,.011),J(g,.333,.748,0,.006,.011,.015),J(d,.327,.759,0,.004,.002,.014),J(A,.336,.74,0,.004,.006,.015);for(let w of ut)At(A,[[.327,.8,w*.008],[.331,.804,w*.02],[.341,.806,w*.032],[.349,.802,w*.039]],.002,10),At(A,[[.323,.767,w*.003],[.326,.766,w*.014],[.332,.759,w*.02]],.002,8),J(m,.332,.793,w*.02,.005,.003,.011),J(A,.329,.793,w*.019,.003,.003,.004),At(A,[[.328,.793,w*.008],[.331,.796,w*.02],[.341,.795,w*.032]],.0015,8),J(g,.395,.788,w*.051,.013,.016,.008),At(A,[[.368,.832,.044*w],[.377,.804,.055*w],[.376,.781,.052*w],[.366,.747,.035*w],[.346,.737,.012*w]],.0025);let ft=.767,Ct=.89,Mt=.6475;function wt(w,q,it=0){return[ft+w*Ct*Je(q),1.057-.142*(.72*w*w+.28*w**4)+it,Mt*w*hn(q)]}et(a,32,112,(w,q)=>wt(1e-4+.9999*w,q*Tn));for(let w=0;w<36;w++){let q=(w+.5)*Tn/36;At(c,Array.from({length:9},(E,Q)=>wt(Q/8,q,-.006)),.006,18);let it=wt(1,q,-.006);J(I,...it,.012,.01,.012,0,0,9);let j=(E,Q)=>wt(E,q+Q*Tn/36,.003);if(At(w%2?d:I,[j(.88,0),j(.922,.45),j(.959,0),j(.922,-.45)],.004,8,!0),J(p,...j(.922,0),.017,.004,.017),w%2===0){let E=Array.from({length:22},(Q,V)=>{let L=V*Tn/22;return j(.458+.195*Je(L),hn(L)*(.48+.252*Je(L)))});At(d,E,.002,25,!0),At(p,Array.from({length:19},(Q,V)=>j(.39+V*.011,Je(V*.431)*.292)),.003,24)}At(I,Array.from({length:23},(E,Q)=>{let V=Q/22,L=.066*(1-.86*V),N=V*Tn*1.3;return j(.794+L*Je(N),.07+L*5.6*hn(N))}),.003,24)}for(let[w,q,it]of[[1,c,.012],[.983,I,.004],[.973,d,.005],[.869,d,.006],[.859,I,.004],[.716,p,.007],[.704,I,.004],[.162,I,.005],[.135,d,.006]])dt(q,ft,wt(w,0,.003)[1],0,Ct*w,Mt*w,it,98);W(),M=0;let Tt=o(2303017,.61),H=o(4604728,.78),Rt=o(1053460,.62),Qt=o(11899225,.3,.6),rt=Y(16766621),lt=Wn(8484189,.14);P(Tt,0,.323,0,3.46,.64,1.534),P(Qt,0,.615,0,3.49,.013,1.56),P(Rt,0,.67,0,3.588,.08,1.654),P(rt,0,.708,0,3.597,.01,1.663),P(H,0,.728,0,3.678,.032,1.76),P(Qt,0,.746,0,3.681,.006,1.762),P(lt,0,.757,0,3.686,.018,1.764),P(H,0,.766,0,3.357,.008,1.491);for(let w of ut){P(I,0,.77,.789*w,3.481,.002,.004),P(I,1.74*w,.77,0,.004,.002,1.582);for(let q=-16;q<=16;q++)P(Qt,.1*q,.771,.796*w,.002,.001,q%5?.011:.025)}let bt=o(987925),xt=o(1382939,.62,.23);P(Rt,0,-.06,0,13,.11,13);for(let w=-6;w<=6;w++)for(let q=-6;q<=6;q++)P(w%2===q%2?xt:Rt,w*.867,-.015,q*.867,.863,.03,.863);for(let w=0;w<144;w++){let q=Tn*w/144;P(w%3===1?bt:Rt,5.09*hn(q),2.32,5.09*Je(q),.227,4.72,.09,0,q),P(w%9===0?Qt:xt,5.006*hn(q),2.32,5.006*Je(q),.021,4.72,.084,0,q)}for(let w of[.108,.19,3.88,3.93,4.13])dt(w===.19||w===3.88?rt:Qt,0,w,0,4.932,4.932,.009,180);for(let w of[2.77,2.83,4.54])dt(Qt,0,.001,0,w,w,.003,160);P(Rt,0,4.53,0,12,.21,12);for(let w of[1.95,2,2.1,2.7,3.76])dt(w===2?rt:Qt,0,4.39,0,w,w,.018,128);for(let w=0;w<9;w++){let q=w*Tn/9;$(xt,[2.55*hn(q),4.41,2.55*Je(q)],[2.55*hn(q),4.16,2.55*Je(q)],.078),$(rt,[2.55*hn(q),4.17,2.55*Je(q)],[2.55*hn(q),4.149,2.55*Je(q)],.063)}W(!1);function vt(w,q,it){let j=document.createElement("canvas");j.width=w,j.height=q,it(j.getContext("2d"),w,q);let E=new jn(j);return E.colorSpace=Be,E.anisotropy=4,E}let Nt=vt(128,128,w=>{let q=w.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,"#000"),q.addColorStop(.31,"#0009"),q.addColorStop(.62,"#0004"),q.addColorStop(1,"#0000"),w.fillStyle=q,w.fillRect(0,0,128,128)});function Ot(w,q,it,j,E,Q=.7){let V=new qt(new Re(j,E),new Ye({transparent:!0,map:Nt,opacity:Q,depthWrite:!1}));V.rotation.x=-Wi/2,V.position.set(w,q,it),i.add(V)}for(let w of[-1.5,-.5,.5,1.5]){let q=w*.355;Ot(-.786,.772,q,1.57,.52,.47);for(let it of[-1.06,-.395])for(let j of ut)Ot(it,.772,q+.081*j,.221,.16,.87)}Ot(.853,.772,0,2.11,1.58,.76);for(let w of ut)Ot(It,.772,.505*w,.69,.146,.95);Ot(0,.004,0,7.24,3.84,.85);function k(w,q,it,j,E,Q,V){let L=vt(1280,256,(O,tt)=>{O.fillStyle="#f4d6a6",O.textAlign="center",O.font='100px "Songti SC","Noto Serif CJK SC",serif',O.fillText(w,tt/2,131),O.font="37px Georgia,serif",O.fillStyle="#baa582",O.fillText(q,tt/2,220)}),N=new qt(new Re(V,V/5),new Ye({map:L,transparent:!0,depthWrite:!1}));N.position.set(it,j,E),N.rotation.y=Q,i.add(N)}for(let w of ut)k(w>0?"\u79E6 \u9675 \u4E8C \u53F7 \u94DC \u8F66 \u9A6C":"\u4E8C \u53F7 \u94DC \u8F66 \u9A6C  \xB7  \u539F \u5F69 \u63A8 \u60F3",w>0?"Q I N   \xB7   B R O N Z E   C A R R I A G E   I I":"C O L O U R    S T U D Y",0,.396,.77*w,w>0?0:Wi,1.42),k("\u9A77 \u9A6C \u5B89 \u8F66","3.17 m    \xD7    1.06 m",1.733*w,.398,0,w*Wi/2,1.17);let C=(w,q,it=0,j=0,E=1.31)=>[w,q,Pu(w-it,q-j),Pu(E-1.62,Lu(w-it,q-j))],D=innerWidth/innerHeight<.82,z=innerWidth/innerHeight<1.14,nt=[{name:"\u9A77\u9A6C\u5B89\u8F66",at:D?C(-3.41,3.073,-.442,.137,1.286):z?C(-2.46,3.32,-.21,.13,1.29):C(-1.63,2.46,-.13,.08,1.29),note:"1980 \u5E74\uFF0C\u5C01\u571F\u897F\u4FA7\u51FA\u571F\u4E24\u4E58\u94DC\u8F66\u9A6C\u3002\u8FD9\u91CC\u4EE5\u865A\u62DF\u5C55\u53F0\u5355\u72EC\u5C55\u793A\u4E8C\u53F7\u5B89\u8F66\uFF0C\u901A\u957F\u7EA6 3.17 \u7C73\u3001\u9AD8\u7EA6 1.06 \u7C73\uFF0C\u7EA6\u4E3A\u5B9E\u8F66\u7684\u4E00\u534A\u3002"},{name:"\u4E24\u670D\u4E24\u9A96",at:D?C(-3.695,.33,-1.158,.04,1.336):C(-2.46,.5,-1.22,.04,1.433),note:"\u4E2D\u95F4\u4E3A\u4E24\u5339\u670D\u9A6C\uFF0C\u5916\u4FA7\u4E3A\u4E24\u5339\u9A96\u9A6C\u3002\u53EF\u8FD1\u770B\u91D1\u94F6\u7EDC\u9970\u4E0E\u7F30\u7EF3\uFF0C\u7EC6\u90E8\u8FDE\u63A5\u65B9\u5F0F\u7ECF\u8FC7\u7B80\u5316\u3002"},{name:"\u5FA1\u5B98\u524D\u5BA4",at:D?C(-.37,1.54,.347,0,1.386):C(-.22,1.177,.31,0,1.421),note:"\u524D\u5BA4\u7A84\u5C0F\uFF0C\u5FA1\u5B98\u8DFD\u5750\u6267\u7F30\u3002\u540E\u5BA4\u8F83\u5BBD\uFF0C\u524D\u9762\u548C\u4E24\u4FA7\u6709\u7A97\uFF0C\u540E\u90E8\u5F00\u95E8\u3002\u8F66\u8EAB\u5F69\u7ED8\u6309\u7EB9\u6837\u7C7B\u578B\u4F5C\u793A\u610F\u3002"},{name:"\u8206\u7A97\u4E0E\u8F66\u8F6E",at:D?C(1.189,2.073,.953,.397,1.29):C(1.123,1.58,.953,.397,1.294),note:"\u4E24\u8F6E\u5404\u6709\u4E09\u5341\u8F90\u3002\u900F\u8FC7\u8F6E\u8F90\u53EF\u4EE5\u770B\u5230\u8F66\u8F74\uFF0C\u8F66\u8206\u4E0A\u90E8\u4E3A\u83F1\u683C\u7A97\u3002\u94DC\u9508\u3001\u7EB9\u9970\u548C\u8272\u6CFD\u5747\u4E3A\u89C6\u89C9\u63A8\u60F3\u3002"},{name:"\u8F66\u540E\u4E0E\u7BF7\u76D6",at:D?C(3.668,-.701,1.07,0,1.32):C(2.627,-.715,1.204,0,1.35),note:"\u7A79\u7ABF\u72B6\u8F66\u76D6\u8986\u76D6\u524D\u540E\u4E24\u5BA4\uFF0C\u8FB9\u7F18\u5916\u4F38\u3002\u5B89\u8F66\u53EF\u4F9B\u5750\u4E58\uFF0C\u590D\u539F\u4E2D\u672A\u5047\u8BBE\u4E58\u5BA2\u7684\u8EAB\u4EFD\u3002"},{name:"\u539F\u5F69\u63A8\u60F3",at:D?C(-3.41,-3.073,-.442,-.137,1.286):z?C(-2.46,-3.32,-.21,-.13,1.29):C(-1.72,-2.41,-.17,-.11,1.325),note:"\u8D70\u5230\u5C55\u53F0\u53E6\u4E00\u4FA7\uFF0C\u94DC\u9508\u5916\u89C2\u4F1A\u8FC7\u6E21\u5230\u767D\u9A6C\u4E0E\u767D\u5E95\u5F69\u7ED8\u7684\u63A8\u60F3\u8272\u3002\u989C\u8272\u53D6\u610F\u4E8E\u6B8B\u7559\u989C\u6599\uFF0C\u5177\u4F53\u8272\u76F8\u3001\u7EB9\u6837\u4E0E\u5206\u5E03\u4E3A\u793A\u610F\u3002"}];return{scene:i,spawn:nt[0].at,stops:nt,walkable:(w,q)=>Lu(w,q)<4.69&&(Math.abs(w)>1.986||Math.abs(q)>1.027),height:()=>0,update:(w,q)=>{if(!q)return;let it=to.smoothstep(-q.position.z,.75,1.38);for(let[j]of G)j.userData.paint.factor.value=it}}}var Xn=i=>document.getElementById(i),fl={tomb:["\u5C01\u571F\u4E0B\u7684\u4E3B\u5893\u5BA4","\u5C1A\u672A\u53D1\u6398\u3000\xB7\u3000\u6587\u732E\u63A8\u60F3",Ru],pit:["\u4E00\u53F7\u5175\u9A6C\u4FD1\u5751","\u9675\u56ED\u4E1C\u4FA7\u3000\xB7\u3000\u4E1C\u7AEF\u5C40\u90E8\u590D\u539F",Fu],bronze:["\u4E8C\u53F7\u94DC\u8F66\u9A6C","\u5C01\u571F\u897F\u4FA7\u51FA\u571F\u3000\xB7\u3000\u865A\u62DF\u5C55\u53F0",Nu]};function Ou(i,t,e,n,s){let r=0,o=!1,a,c,A,l,h=0,d=0,u=0,g=0,m=0,f=0,p=-1,I=!0,v={},B=new Set,S=[0,0],b=Xn("bStick"),G=new Ce(64,1,.035,185),Y=et=>Math.min(1.41,Math.max(-1.42,et)),M=Xn("below"),_=Xn("bName");function T(){B.clear(),f=0,A=l=null,S.fill(0),b.firstElementChild.style.transform=""}function R(et){p=et;let st=a.stops[et];if(location.protocol!=="file:"){let ut=et?c==="tomb"&&et===1?"/overview":c==="tomb"&&et===4?"/cutaway":"/"+(et+1):"";history.replaceState(null,"",location.pathname+location.search+"#"+c+ut)}_.textContent=st.name+(st.quote?"  \xB7  \u300C"+st.quote+"\u300D":""),Xn("bText").textContent=st.note,Array.from(Xn("bStops").children).forEach((ut,mt)=>ut.classList.toggle("sel",et===mt))}function W(et){T(),r=0,[h,d,u,g=-.1]=a.stops[et].at;let st=a.stops[et];o=!!st.eye,a.cutaway?.(st.cut),m=st.eye??a.height(h,d)+1.62,I=!0,R(et);let ut=Xn("bStops"),mt=ut.children[et];ut.scrollLeft=mt.offsetLeft-ut.clientWidth*.5+mt.offsetWidth*.5}function P(et,st=0){c=et,a=v[et]??=fl[et][2](s),M.dataset.room=et,Xn("bTitle").textContent=fl[et][0],Xn("bBadge").textContent=fl[et][1];for(let ut of document.querySelectorAll("#rooms button"))ut.classList.toggle("sel",et===ut.dataset.room);Xn("bStops").replaceChildren(...a.stops.map((ut,mt)=>{let It=document.createElement("button");return It.textContent=ut.name,It.onclick=()=>W(mt),It.title="\u524D\u5F80"+ut.name,It})),W(a.stops[st]?st:0)}document.querySelectorAll("#rooms button").forEach(et=>et.onclick=()=>n(et.dataset.room));function J(et){document.body.classList.toggle("clean",et),M.classList.toggle("clean",et),Xn("bHide").textContent=et?"\u663E\u793A\u754C\u9762":"\u51C0\u89C8"}Xn("bHide").onclick=()=>J(!M.classList.contains("clean")),i.addEventListener("wheel",et=>{$()&&(et.preventDefault(),r=Math.max(-9,Math.min(34,r-et.deltaY*.034)))},{passive:!1});let $=()=>e()&&!document.querySelector("dialog[open]");addEventListener("blur",T),document.addEventListener("visibilitychange",T),addEventListener("keydown",et=>{if(!$()||et.altKey||et.ctrlKey||et.metaKey)return;let st=et.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","ShiftLeft","ShiftRight"].includes(st)&&(et.preventDefault(),B.add(st)),st==="KeyH"&&!et.repeat&&Xn("bHide").click(),st==="Space"&&(et.preventDefault(),et.repeat||W((p+1)%a.stops.length))}),addEventListener("keyup",et=>B.delete(et.code)),i.addEventListener("pointerdown",et=>{!$()||A||(i.setPointerCapture(et.pointerId),A={id:et.pointerId,x:et.clientX,y:et.clientY})}),i.addEventListener("pointermove",et=>{if(!$()||A?.id!==et.pointerId)return;let st=2.75/Math.max(435,Math.min(innerWidth,innerHeight));u-=(et.clientX-A.x)*st,g=Y(g+(et.clientY-A.y)*st),A.x=et.clientX,A.y=et.clientY,I=!0});for(let et of["lostpointercapture","pointercancel","pointerup"])i.addEventListener(et,st=>{st.pointerId===A?.id&&(A=null)}),b.addEventListener(et,st=>{st.pointerId===l&&(S.fill(0),l=null,b.firstElementChild.style.transform="")});function At(et){let st=b.getBoundingClientRect(),ut=et.clientX-st.x-st.width/2,mt=et.clientY-st.y-st.height/2,It=Math.max(st.width*.35,Math.hypot(ut,mt));S[0]=ut/It,S[1]=-mt/It,b.firstElementChild.style.transform="translate("+ut/It*24+"px,"+mt/It*24+"px)"}b.onpointerdown=et=>{l=et.pointerId,b.setPointerCapture(et.pointerId),At(et)},b.onpointermove=et=>{et.pointerId===l&&At(et)},i.addEventListener("dblclick",()=>{$()&&W(p)});let Z=et=>Number(B.has(et));function dt(et){if(!$()||!a||document.hidden){T();return}let st=f?Math.min(.075,(et-f)/1e3):1/60;f=et;let ut=Z("ArrowLeft")-Z("ArrowRight");u+=st*1.96*ut;let mt=Z("KeyD")-Z("KeyA")+S[0],It=Z("KeyW")-Z("KeyS")+Z("ArrowUp")-Z("ArrowDown")+S[1],St=(c==="bronze"?1.43:c==="pit"?2.17:3.1)*st*(Z("ShiftLeft")||Z("ShiftRight")?1.86:1),ct=St/Math.max(1,Math.hypot(mt,It));if(mt||It){o&&(o=!1,a.cutaway?.(!1),a.stops[p].cut?([h,d,u,g]=a.stops[3].at,R(3)):(g=.08,R(0)),m=a.height(h,d)+1.62);let ft=Math.ceil(St/.05),Ct=ct*(Math.cos(u)*mt-Math.sin(u)*It)/ft,Mt=ct*(-Math.sin(u)*mt-Math.cos(u)*It)/ft;for(let Tt=0;Tt<ft;Tt++)a.walkable(h+Ct,d)&&(h+=Ct),a.walkable(h,d+Mt)&&(d+=Mt);let wt=c==="bronze"?.48:c==="pit"?1.25:1.36;a.stops.forEach((Tt,H)=>{let Rt=Math.hypot(h-Tt.at[0],d-Tt.at[1]);!Tt.eye&&Rt<wt&&!(c==="tomb"&&Math.hypot(h,d-25.5)<1.44)&&(H!==p&&R(H),wt=Rt)})}let K=o?a.stops[p].eye:a.height(h,d)+1.62;m+=(K-m)*(1-Math.exp(-st*21)),G.position.set(h,m,d),G.rotation.set(g,u,0,"YXZ"),G.aspect=innerWidth/innerHeight,G.fov=(innerWidth<720?78:c==="bronze"?56:64)-r,G.updateProjectionMatrix(),a.update(et*.001,G),I&&(t.shadowMap.needsUpdate=!0),a.render?a.render(t,G):t.render(a.scene,G),I=!1}return{open:P,draw:dt,clear(){T(),J(!1)},refresh(){I=!0}}}function Gu(){let i=Math.PI,t=i*2,{sin:e,cos:n,sqrt:s,abs:r,atan2:o}=Math,a=(C,D=0,z=1)=>Math.max(D,Math.min(C,z)),c=(C,D,z)=>C+(D-C)*z,A=C=>a(C)**2*(3-2*a(C)),l=X,h=(C,D=0,z=0,nt=0)=>{let w=new dn;return w.position.set(D,z,nt),C?.add(w),w},d=h(null),u=h(d),g=h(u),m=h(g,0,.592,-.014),f=2180934,p=1454387,I=3234135,v=1123880,B=1055776,S=10302502,b=12799538,G=6563102,Y=13084033,M=5518889,_=8999989,T=3417378,R=11635281,W=13938535,P=2104090,J=3418661,$=13209706,At=12155220,Z=10574656,dt=new zn({vertexColors:!0,roughness:.79,metalness:.014,side:pe}),et=new Map;function st(C){return et.has(C)||et.set(C,new Gt(C)),et.get(C)}function ut(C){let D=[],z=[],nt=[];function w([N,O,tt],U,ot=1){let pt=st(U);D.push(N,O,tt),z.push(pt.r*ot,pt.g*ot,pt.b*ot)}function q(N,O,tt,U){nt.push(N,O,U,O,tt,U)}function it(N,O,tt=20,U=0){let ot=D.length/3;for(let _t=0;_t<O.length;_t++){let[yt,Bt,Ut,Vt=0,Zt=0,Wt=N,qe=0]=O[_t];for(let Me=0;Me<tt;Me++){let Un=t*Me/tt+qe,Qe=n(7*Un+.3)+.63*e(11*Un+1.5),Fn=1+U*Qe;if(w([Vt+Bt*e(Un)*Fn,yt,Zt+Ut*n(Un)*Fn],Wt,1+Qe*U*2.2),_t>0){let Bn=ot+(_t-1)*tt;q(Bn+Me,Bn+(Me+1)%tt,Bn+(Me+1)%tt+tt,Bn+Me+tt)}}}let pt=ot+tt*(O.length-1);for(let _t=1;_t<tt-1;_t++)nt.push(ot,ot+_t+1,ot+_t,pt,pt+_t,pt+_t+1)}function j(N,O,tt,U,ot,pt,_t,yt=14,Bt=8){let Ut=[];for(let Vt=0;Vt<=Bt;Vt++){let Zt=i*(Vt/Bt-.5),Wt=Math.max(.001,n(Zt));Ut.push([tt+pt*e(Zt),ot*Wt,_t*Wt,O,U])}it(N,Ut,yt)}function E(N,O,tt,U,ot=U,pt=8){let _t=new l(...O),yt=new l(...tt),Bt=yt.clone().sub(_t).normalize(),Ut=new l(r(Bt.x)<.81?1:0,r(Bt.x)<.81?0:1,0).cross(Bt).normalize(),Vt=new l().crossVectors(Bt,Ut),Zt=D.length/3;for(let Wt=0;Wt<pt;Wt++){let qe=Wt*t/pt,Me=Ut.clone().multiplyScalar(n(qe)).addScaledVector(Vt,e(qe));w(_t.clone().addScaledVector(Me,U).toArray(),N),w(yt.clone().addScaledVector(Me,ot).toArray(),N);let Un=Zt+2*Wt,Qe=Zt+2*((Wt+1)%pt);q(Un,Qe,Qe+1,Un+1)}for(let Wt=1;Wt<pt-1;Wt++)nt.push(Zt,Zt+2*Wt+2,Zt+2*Wt,Zt+1,Zt+2*Wt+1,Zt+2*Wt+3)}function Q(N,O,tt,U=7){for(let ot=1;ot<O.length;ot++)E(N,O[ot-1],O[ot],tt,tt,U)}function V(N,O,tt,U){let ot=D.length/3;O.forEach(([pt,_t,yt],Bt)=>{for(let Ut of[-.5,.5])w([pt+Ut*tt[0]*U,_t+Ut*tt[1]*U,yt+Ut*tt[2]*U],N);if(Bt){let Ut=ot+2*Bt-2;q(Ut,Ut+1,Ut+3,Ut+2)}})}function L(){let N=new ne;N.setAttribute("position",new jt(D,3)),N.setAttribute("color",new jt(z,3)),N.setIndex(nt),N.computeVertexNormals(),N.computeBoundingSphere();let O=new qt(N,dt);return O.castShadow=!0,O.receiveShadow=!0,C.add(O),O}return{loft:it,oval:j,cylinder:E,cord:Q,tape:V,finish:L}}let mt=ut(g);mt.loft(f,[[-.048,.132,.089],[.042,.16,.104],[.104,.168,.12],[.156,.164,.118],[.198,.16,.119],[.225,.178,.134,0,0,p],[.25,.187,.14,0,0,I],[.326,.181,.141],[.438,.201,.145,0,-.01],[.493,.207,.127,0,-.01],[.534,.179,.107,0,-.012],[.565,.105,.093,0,-.011],[.578,.071,.07,0,-.012]],48,.017),mt.loft($,[[.531,.065,.064,0,-.01],[.606,.057,.057,0,-.014],[.67,.064,.068,0,-.014]]),mt.loft(Y,[[.543,.096,.087,0,-.014],[.582,.088,.08,0,-.012],[.599,.07,.069,0,-.014]]),mt.loft(B,[[.536,.122,.108,0,-.011],[.582,.098,.09,0,-.011],[.593,.083,.081,0,-.012]]),mt.loft(S,[[.559,.112,.101,0,-.011],[.571,.107,.097,0,-.011]]);for(let C of[-1,1]){let D=[[C*.077,.585,-.08],[C*.078,.553,-.108],[C*.048,.507,-.142],[0,.461,-.165],[-C*.05,.417,-.169],[-C*.103,.365,-.138],[-C*.155,.315,-.092],[-C*.178,.264,-.04]];C<0&&D.splice(4),mt.tape(v,D,[.76,-.75*C,0],.054),mt.tape(S,D.map(([z,nt,w])=>[z+.006,nt,w-.009]),[.76,-.75*C,0],.018),mt.cord(Y,D.map(([z,nt,w])=>[z+.016,nt,w-.01]),.003,5)}let It=[[.158,.152,.06],[.133,.224,.109],[.086,.29,.134],[.036,.352,.145],[-.027,.417,.144],[-.093,.479,.122],[-.136,.511,.089],[-.149,.539,.043],[-.149,.55,-.003],[-.148,.536,-.07],[-.115,.491,-.129],[-.062,.432,-.158],[.009,.373,-.161],[.092,.304,-.131],[.154,.247,-.087],[.172,.176,-.038]];mt.tape(T,It,[.78,.62,0],.048),mt.tape(_,It.map(([C,D,z])=>[C,D,z+(z>0?.001:-.001)]),[.78,.62,0],.031);for(let C of[-1,1])mt.cord(M,It.map(([D,z,nt])=>[D+C*.015,z+C*.012,nt]),.0028,5);for(let[C,D,z]of[[-.078,.468,.128],[.082,.294,.14]])mt.cylinder(R,[C-.019,D-.015,z+.005],[C+.019,D+.015,z+.005],.005),mt.oval(W,C,D,z+.01,.0055,.0055,.004,8,4);mt.loft(v,[[.102,.182,.136],[.202,.175,.133]],36),mt.loft(T,[[.109,.187,.142],[.191,.182,.142]],36),mt.loft(M,[[.119,.188,.143],[.18,.184,.143]],36);for(let C of[.114,.185])mt.loft(_,[[C,.188,.145],[C+.004,.188,.145]],36);for(let C=0;C<15;C++){let D=C*t/15;mt.oval(R,.187*e(D),.15,.145*n(D),.006,.007,.006,8,4)}mt.oval(R,0,.15,-.151,.052,.032,.011),mt.oval(T,0,.15,-.16,.036,.022,.006),mt.oval(W,0,.15,-.166,.012,.012,.005);for(let C of[-.063,.063])mt.loft(_,[[.108,.014,.012,C,.133],[.193,.014,.012,C,.133]],8);mt.finish();let St=h(g,.134,.158,.116),ct=ut(St);ct.loft(M,[[-.188,.042,.036,.026,.02],[-.177,.084,.05,.018,.023],[-.147,.101,.061,.015,.024],[-.05,.104,.064,.012,.021],[-.019,.087,.052,.015,.02],[.004,.06,.023]],18),ct.loft(_,[[-.114,.013,.012,.018,.085],[-.091,.078,.017,.014,.081],[-.062,.099,.03,.012,.067],[-.023,.095,.039,.011,.046],[.003,.069,.043,.005,.023]],20),ct.cord(T,[[-.08,-.069,.077],[-.052,-.095,.088],[.015,-.114,.098],[.084,-.092,.087],[.105,-.063,.072]],.004),ct.cylinder(M,[.016,-.084,.096],[.016,-.152,.087],.012),ct.oval(R,.016,-.106,.103,.015,.016,.007),ct.oval(W,.016,-.106,.11,.007,.008,.004,8,5),ct.finish();let K=ut(m);K.loft($,[[.027,.024,.042,0,-.043],[.039,.044,.064,0,-.033],[.072,.065,.074,0,-.022],[.108,.076,.088,0,-.011],[.136,.076,.093,0,-.006],[.172,.075,.089,0,-.004],[.203,.067,.078,0,0],[.222,.051,.063],[.235,.016,.019]],28),K.loft($,[[.08,.01,.009,0,-.096],[.09,.016,.015,0,-.103],[.103,.01,.011,0,-.102],[.133,.007,.008,0,-.095]],12),K.cord(Z,[[-.022,.065,-.096],[0,.064,-.099],[.022,.065,-.096]],.0026,6),K.cord(P,[[-.022,.049,-.09],[0,.046,-.096],[.022,.049,-.09]],.002,5);for(let C of[-1,1])K.oval(At,C*.073,.109,.001,.014,.027,.017),K.oval($,C*.078,.113,-.004,.011,.019,.01),K.oval(At,C*.031,.12,-.091,.021,.008,.004,12,5),K.oval(13675912,C*.031,.121,-.095,.015,.0045,.003,10,5),K.oval(P,C*.029,.12,-.098,.004,.0045,.0025,8,5),K.cord(P,[[C*.013,.14,-.098],[C*.038,.142,-.089],[C*.054,.137,-.076]],.0038),K.cord(P,[[C*.072,.096,-.036],[C*.074,.138,-.041],[C*.066,.181,-.049]],.007,6);K.loft(P,[[.05,.04,.045,0,.045],[.077,.064,.07,0,.032],[.133,.079,.086,0,.016],[.166,.082,.096,0,.009],[.187,.079,.102,0,.003],[.215,.067,.085,0,.005],[.233,.05,.061,0,.008],[.247,.02,.028,0,.012]],28,.014);for(let C=-5;C<=5;C++){let D=C/5;K.cord(C%2?2827040:J,[[D*.048,.075,.098-.023*D*D],[D*.069,.128,.103-.035*D*D],[D*.071,.178,.103-.041*D*D],[D*.051,.216,.085-.019*D*D],[D*.024,.24,.053]],.0025,5)}K.oval(P,0,.253,.035,.05,.04,.046,22,12),K.loft(G,[[.228,.04,.045,0,.033],[.24,.046,.046,0,.033],[.247,.041,.044,0,.034]]),K.loft(S,[[.234,.047,.047,0,.033],[.241,.048,.047,0,.033]]),K.cylinder(_,[-.069,.257,.025],[.068,.249,.032],.0045,.0038),K.oval(R,-.067,.257,.025,.0075,.008,.0075,10,6),K.oval(S,.004,.232,.081,.015,.014,.013,10,7),K.finish();let ft=[];for(let C of[-1,1]){let D=h(m,.004,.232,.081),z=ut(D),nt=[[0,0,0],[C*.014,-.024,.014],[C*.025,-.082,.03],[C*.022,-.143,.036],[C*.008,-.195+(C>0?.049:0),.04]];z.tape(C===1?b:S,nt,[1,0,0],.019),z.tape(G,nt.map(([w,q,it])=>[w+.008,q,it+.001]),[1,0,0],.003),z.finish(),ft.push(D)}let Ct=[],Mt=[];for(let C of[-1,1]){let D=h(g,.188*C,.48,0),z=h(D,0,-.284,0),nt=ut(D),w=ut(z);nt.loft(f,[[-.341,.061,.081,0,0,p],[-.316,.076,.101,0,.012],[-.274,.083,.113,0,.026],[-.224,.081,.101,0,.018,I],[-.19,.084,.11,0,.014],[-.086,.08,.091],[-.013,.074,.081],[.029,.066,.074,-.009*C,0],[.057,.046,.05,-.024*C],[.064,.015,.023,-.027*C]],32,.031),nt.finish(),w.loft(f,[[-.254,.076,.106,0,.045,p],[-.202,.084,.122,0,.056],[-.172,.085,.12,0,.05,I],[-.153,.084,.121,0,.045],[-.052,.084,.118,0,.032],[.001,.078,.098,0,.012],[.053,.057,.061]],32,.037),w.loft(v,[[-.259,.078,.109,0,.045],[-.204,.086,.124,0,.056]],26),w.loft(S,[[-.234,.085,.12,0,.051],[-.215,.086,.123,0,.055]],26),w.loft(Y,[[-.245,.082,.116,0,.048],[-.24,.083,.117,0,.05]],26),w.loft(1121050,[[-.26,.069,.094,0,.046],[-.256,.07,.094,0,.045]],24),w.loft($,[[-.359,.017,.026,0,-.009],[-.341,.022,.037],[-.307,.022,.041],[-.278,.024,.033],[-.234,.024,.03]],14);for(let L=0;L<4;L++){let N=(L-1.5)*.017;w.oval($,-C*.007,-.356+.004*r(L-1),N,.013,.031-.004*r(L-1),.009,8,5)}w.oval(At,-C*.019,-.317,-.03,.013,.029,.014,9,6),w.finish(),Ct.push({upper:D,lower:z,s:C});let q=h(u,.088*C,0,0),it=h(q,0,-.431,0),j=h(it,0,-.431,0),E=ut(q),Q=ut(it),V=ut(j);E.loft(p,[[-.471,.052,.059],[-.392,.057,.06],[-.345,.056,.058],[-.18,.05,.054],[-.06,.05,.061],[.034,.054,.064]],20,.024),E.finish(),Q.loft(p,[[-.405,.038,.042],[-.327,.039,.043],[-.222,.044,.046],[-.123,.069,.074,0,.012],[-.085,.067,.068],[-.06,.072,.075],[.022,.061,.068],[.046,.042,.052]],20,.026),Q.loft(5326135,[[-.408,.049,.05],[-.282,.054,.061,0,.004],[-.199,.064,.068,0,.008],[-.135,.068,.076,0,.011]],18);for(let L=0;L<7;L++){let N=L/6,O=.05+.018*N,tt=-.376+.236*N;Q.loft(L===6?T:8614490,[[tt,O+.002,O+.009,0,.01*N],[tt+.011,O+.003,O+.01,0,.01*N]],16)}Q.loft(T,[[-.431,.055,.064],[-.331,.059,.071],[-.315,.059,.073]],18),Q.finish(),V.loft(T,[[-.078,.055,.127,0,-.059],[-.06,.057,.131,0,-.06],[-.036,.056,.13,0,-.06],[-.014,.054,.093,0,-.025],[.026,.049,.064]],22),V.loft(2367003,[[-.08,.054,.126,0,-.06],[-.063,.058,.132,0,-.06]],24),V.oval(M,0,-.037,-.147,.049,.026,.05,16,8),V.finish(),Mt.push({thigh:q,knee:it,ankle:j,s:C})}let wt=80,Tt=[[-.408,v],[-.393,B],[-.392,b],[-.379,S],[-.378,v],[-.356,v],[-.355,10122822],[-.351,R],[-.35,p],[-.33,f],[-.248,f],[-.175,f],[-.092,f],[-.036,f],[.038,f],[.086,f],[.125,p]],H=new ne,Rt=new ie(new Float32Array(wt*Tt.length*3),3);Rt.setUsage(Dc);let Qt=[],rt=[],lt=[];for(let C=0;C<wt;C++)lt.push([e(C*t/wt),n(C*t/wt),C*t/wt]);Tt.forEach(([C,D],z)=>{for(let nt=0;nt<wt;nt++){let w=lt[nt][2],q=nt+z*wt,it=z*wt+(nt+1)%wt;z&&rt.push(q-wt,it-wt,q,it-wt,it,q);let j=Math.round((.415-.17*(C+.408))*wt),E=z===4&&nt%4===0||z===5&&nt%4===2,Q=st(E?9070400:nt===j&&C>-.35?B:nt===j+1&&C>-.35?I:D),V=.94+.077*n(13*w+.36)+.036*n(20*w);Qt.push(Q.r*V,Q.g*V,Q.b*V)}}),H.setIndex(rt),H.setAttribute("position",Rt),H.setAttribute("color",new jt(Qt,3)),H.boundingSphere=new wn(new l(0,-.17,0),.95);let bt=new qt(H,dt);bt.castShadow=!0,bt.receiveShadow=!0,u.add(bt);let xt=new l,vt=0,Nt=0,Ot=0;function k(C,D){C=a(C,0,.08),Nt+=C,Ot=c(Ot,a(D,0,11),1-Math.exp(-C*(D>Ot?11:14)));let z=A(Ot/.9),nt=A((Ot-2.75)/2.25),w=A((Ot-5.4)/5.5),q=c(.685+.255*Ot,1.42+.074*Ot,nt);vt=(vt+C*q*z)%1;let it=.411+.009*nt+.023*w,j=Math.min(.583-.139*nt,2*q*it/Math.max(Ot,.01)),E=Ot*j/(2*q),Q=(vt+.25-.5*j)*t,V=e(Nt*2.15),L=.033*z+.142*nt+.081*w,N=e(Q-.09),O=n(2*t*(vt+.036)),tt=.908+V*.0025+z*(-.043-.028*O)+nt*(-.011-.009*O);for(let U of Mt){let ot=(vt+(U.s===1?.5:0))%1,pt=ot<j,_t=pt?ot/j:(ot-j)/(1-j),yt=pt?0:e(_t*i),Bt=pt?(2*_t-1)*E:E*n(_t*i)+Math.min(.108+nt*.042,E*(1-j)/(i*j))*e(2*_t*i)*(1-.68*A(2*_t-1))*z,Vt=(pt?.144*(1-A(_t/.19))-(.28+.28*nt)*A((_t-.76)/.24):c(-.28-.28*nt,.144,A(1.38*_t))-(.23+.48*nt)*yt*(1+.47*e(_t*t)))*z,Zt=.08+Math.max(.19*-e(Vt),.055*e(Vt))+yt**1.62*(.062+.059*nt+.015*w)*(1+.88*e(_t*t))*z;U.z=Bt,U.foot=Vt,U.y=Zt,tt=Math.min(tt,Zt+s(.858**2-Bt*Bt))}u.position.set(-N*.023*z,tt,0),g.rotation.set(-L+.005*V,-n(Q-.22)*z*(.132+.132*nt),.029*N*z+.006*e(Nt*1.42),"YXZ"),m.rotation.set(L*.83+e(Q*2)*.019*z+.012*V,-g.rotation.y*.77+.043*e(Nt*.87),-g.rotation.z*.75);for(let U of Mt){let ot=tt-U.y,pt=Math.acos(a(Math.hypot(ot,U.z)/.862)),_t=o(-U.z,ot)+pt;U.thigh.rotation.x=_t,U.knee.rotation.x=-2*pt,U.ankle.rotation.x=U.foot-_t+2*pt,U.ankle.rotation.y=-U.s*.053,U.kz=-.431*e(_t),U.ky=-.431*n(_t)}for(let{upper:U,lower:ot,s:pt}of Ct){let _t=pt*n(Q-.18)*(.365+nt*.34+w*.106)*z,yt=.186+.115*z+.83*nt+.16*w;U.rotation.set(_t-.416*yt+L*.51+.02*V,.035*pt,pt*(.161+.101*nt+.019*r(_t))),ot.rotation.set(yt+_t*.14+.026*e(2*Q)*z,.16*pt,-pt*(.047+.122*nt))}St.rotation.set(.058-.112*n(Q-.45)*z,.57,.041+.069*e(2*Q-.55)*z);for(let U=0;U<2;U++)ft[U].rotation.x=-.09-.29*z-.4*nt-.118*e(Q*2-U*.62)*z,ft[U].rotation.z=.077*e(Nt*2.38+U)+.197*e(Q-.88*U)*z;for(let U=0;U<Tt.length;U++){let ot=Tt[U][0],pt=a((.113-ot)/.521),_t=pt**1.62,yt=Qe=>{if(ot>=0)return 0;let Fn=ot/Math.min(-.22,Qe.ky),Bn=Math.min(1.09,Fn),di=c(Bn,A(Bn*.98),.41);return Qe.kz*di},Bt=yt(Mt[0]),Ut=yt(Mt[1]),Vt=A((ot+.091)/.216),Zt=Math.max(0,-Bt,-Ut),Wt=Math.max(0,Bt,Ut),qe=(Wt-Zt)*.415+.011*_t,Me=.145+.012*pt+.03*_t+(Wt+Zt)*.462,Un=.185+.041*pt+.036*_t+r(Bt-Ut)*.065;for(let Qe=0;Qe<wt;Qe++){let[Fn,Bn,di]=lt[Qe],Es=e(12*di+.24*pt)+.48*n(19*di+pt*.73),Er=(.003+.014*_t)*Es,Bs=.008*n(4*di)+.016*nt+.015*e(Q*2+di*3-.72)*z,Bo=(Un+Er)*Fn+.014*_t*z*e(Q-.64),Co=qe+(Me+Er)*Bn+Fn*(Ut-Bt)*.206+.022*nt*_t;xt.set(.176*Fn,ot+.024,.131*Bn).applyQuaternion(g.quaternion),Rt.setXYZ(U*wt+Qe,c(Bo,xt.x,Vt),c(ot+_t*Bs,xt.y,Vt),c(Co,xt.z,Vt))}}Rt.needsUpdate=!0,H.computeVertexNormals()}return k(0,0),{root:d,animate:k}}var Te=[{name:"\u5916\u4E1C\u95E8",at:[554,0],angle:-Math.PI/2},{name:"\u4E09\u51FA\u9619",at:[453,0],angle:-Math.PI/2},{name:"\u5185\u4E1C\u95E8",at:[344,0],angle:-Math.PI/2},{name:"\u5C01\u571F",at:[195,0],angle:-Math.PI/2},{name:"\u5BDD\u6BBF",at:[-128,231],angle:0},{name:"\u5317\u533A",at:[-128,358],angle:0}],Si=2161;var dl=(i,t)=>Math.round((t+830)*2)*Si+Math.round((i+500)*2),Ke=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Xi=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],w1=i=>[i%Si/2-500,Math.floor(i/Si)/2-830],_A=[Te[0].at,Te[1].at,Te[2].at,Te[3].at,[195,193],[-128,193],Te[4].at,[-128,201],[-173,201],[-173,288],[-128,288],Te[5].at];function ku(i){let t=(l,h)=>l<-499||l>579||h<-829||h>1419?255:i[dl(l,h)],e=(l,h)=>t(l,h)<255,n=(l,h)=>.006*l-.021*h+Math.min(.34,t(l,h)*.01);function s(l,h,d=0){let u=Math.ceil(Ke(l,h)*5);for(let g=0;g<=u;g++){let[m,f]=Xi(l,h,g/(u||1));if(!e(m,f)||d&&(!e(m-d,f)||!e(m+d,f)||!e(m,f+d)||!e(m,f-d)))return!1}return!0}let r=[],o=[];for(let l=0;l<_A.length;l++){let h=_A[l],d=Te.findIndex(m=>m.at===h);if(d>=0){o[d]=r.length,r.push(h);continue}let u=_A[l-1],g=_A[l+1];for(let m=10;m>=0;m-=2){let f=Xi(h,u,m/Ke(u,h)),p=Xi(h,g,m/Ke(h,g)),I=Array.from({length:13},(v,B)=>Xi(Xi(f,h,B/12),Xi(h,p,B/12),B/12));if(I.every((v,B)=>s(B?I[B-1]:r.at(-1),v,.15))&&s(p,g)){r.push(...I);break}}}let a=new Map;for(let l=0;l<r.length-1;l++){let h=Math.ceil(Ke(r[l],r[l+1])*3);for(let d=0;d<=h;d++){let u=Xi(r[l],r[l+1],d/h);a.set(dl(...u),l)}}function c(l,h){let d=1/0,u;for(let v=0;v<r.length-1;v++){let B=r[v],S=r[v+1],b=S[0]-B[0],G=S[1]-B[1],Y=Math.min(1,Math.max(0,((l[0]-B[0])*b+(l[1]-B[1])*G)/(b*b+G*G||1))),M=Xi(B,S,Y),_=Ke(l,M)+1e-5*Math.abs(v+Y-h);_<d&&s(l,M,.1)&&(d=_,u={path:[M],i:v})}if(u)return u;let g=dl(...l),m=new Int8Array(i.length),f=new Int32Array(i.length),p=[1,-1,Si,-Si,Si+1,Si-1,1-Si,-Si-1];f[0]=g,m[g]=9;let I=1;for(let v=0;v<I;v++){let B=f[v];if(a.has(B)){let S=[];for(let Y=B;Y!==g;Y-=p[m[Y]-1])S.push(w1(Y));S.reverse();let b=[],G=l;for(let Y=0;Y<S.length;){let M=Math.min(S.length-1,Y+90);for(;M>Y&&!s(G,S[M],.14);)M--;G=S[M],b.push(G),Y=M+1}return{path:b,i:a.get(B)}}for(let S=0;S<8;S++){let b=B+p[S];m[b]||i[b]===255||S>=4&&(i[B+p[S%2]]===255||i[B+p[S<6?2:3]]===255)||(m[b]=S+1,f[I++]=b)}}}function A(l,h){let d=o[h],u=r[d];if(Ke(l,u)<40&&s(l,u,.1))return[u];let g=c(l,d);if(!g)return[];let{i:m}=g,f=d>m?r.slice(m+1,d+1):r.slice(d,m+1).reverse(),p=[...g.path,...f],I=0;for(let B=0;B<p.length&&Ke(l,p[B])<22;B++)s(l,p[B],.45)&&(I=B);let v=[];for(let B of p.slice(I))v.length&&Ke(B,v.at(-1))<.001||v.push(B);return v}return{cell:t,clear:e,height:n,line:s,path:r,plan:A,grid:i}}function Hu(i,t,e,n){let s=new ti({vertexColors:!0,side:pe}),r=t.map(m=>{let f=new DataView(m),p=m.byteLength/9,I=new Float32Array(p*3),v=new Uint8Array(p*3);for(let b=0;b<p;b++)for(let G=0;G<3;G++)I[b*3+G]=f.getInt16(b*9+2*G,!0)/1024,v[b*3+G]=n[f.getUint8(b*9+6+G)];let B=new ne;B.setAttribute("position",new ie(I,3)),B.setAttribute("color",new ie(v,3,!0)),B.computeVertexNormals();let S=new gn(B,s,130);return S.frustumCulled=!1,S.castShadow=S.receiveShadow=!0,i.add(S),S}),o=[],a=e.attributes.position.array,c=e.attributes.color.array,A=new ne;for(let m of["position","normal","color"])A.setAttribute(m,e.getAttribute(m));let l=null,h=1e6,d=1e6;function u(m,f){let p=m*3,I=0,v=0,B=0;for(let _=0;_<24;_++)I+=a[p+3*_],v-=a[p+3*_+2];I/=24,v/=24;let S=a[p+1],b=c[p+72+3],G=c[p+72+4];for(let _=m;_<f;_++)B=Math.max(B,a[3*_+1]-S);let Y=b>G*1.29?2:b>G*.94?1:0,M=new Ee;M.position.set(I,S+B*.035,-v),M.scale.setScalar(B/10.8),M.rotation.y=(I*177+v*117)%6.28,M.updateMatrix(),o.push([I,v,Y,M.matrix,m,f,B])}function g(m,f){if((h-m)**2+(d-f)**2<16)return;h=m,d=f,l||(A.setIndex(new ie(new Uint32Array(o.length*168),1)),l=new qt(A,s),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,i.add(l));let p=A.index.array,I=0;for(let v of r)v.count=0;for(let[v,B,S,b,G,Y,M]of o){let _=(m-v)**2+(f-B)**2;if(!(_>1024**2))if(_<Math.min(133,15*M)**2&&r[S].count<130){let T=r[S];T.setMatrixAt(T.count++,b)}else for(let T=G;T<Y;T++)p[I++]=T}for(let v of r)v.instanceMatrix.needsUpdate=!0;A.setDrawRange(0,I),A.index.clearUpdateRanges(),A.index.addUpdateRange(0,I),A.index.needsUpdate=!0}return{add:u,refresh:g}}function zu(){let i=[-9130,-8919,-8712,-8508,-8308,-8112,-7919,-7730,-7545,-7363,-7184,-7009,-6837,-6669,-6504,-6342,-6183,-6028,-5875,-5726,-5580,-5437,-5297,-5160,-5026,-4895,-4767,-4641,-4518,-4398,-4281,-4167,-4054,-3945,-3838,-3734,-3632,-3532,-3435,-3340,-3248,-3157,-3069,-2983,-2900,-2818,-2738,-2661,-2585,-2511,-2439,-2369,-2300,-2234,-2169,-2105,-2044,-1983,-1924,-1867,-1811,-1757,-1703,-1651,-1600,-1550,-1502,-1454,-1407,-1361,-1317,-1272,-1229,-1186,-1144,-1102,-1061,-1021,-980,-940,-900,-870,-840,-810,-780,-750,-720,-690,-660,-630,-600,-570,-540,-510,-480,-450,-420,-390,-360,-330,-300,-270,-240,-210,-180,-150,-120,-90,-60,-30,0,30,60,90,120,150,180,210,240,270,300,330,360,390,420,450,480,510,540,570,600,630,660,690,720,750,780,810,840,870,900,940,980,1021,1061,1102,1144,1186,1229,1272,1317,1361,1407,1454,1502,1550,1600,1651,1703,1757,1811,1867,1924,1983,2044,2105,2169,2234,2300,2369,2439,2511,2585,2661,2738,2818,2900,2983,3069,3157,3248,3340,3435,3532,3632,3734,3838,3945,4054,4167,4281,4398,4518,4641,4767,4895,5026,5160,5297,5437,5580,5726,5875,6028,6183,6342,6504,6669,6837,7009,7184,7363,7545,7730,7919,8112,8308,8508,8712,8919,9130],t=[-9320,-8920,-8534,-8163,-7806,-7463,-7134,-6817,-6515,-6224,-5947,-5681,-5428,-5187,-4956,-4737,-4529,-4331,-4144,-3967,-3799,-3641,-3491,-3351,-3218,-3094,-2978,-2869,-2768,-2673,-2584,-2502,-2425,-2354,-2288,-2226,-2169,-2116,-2065,-2018,-1974,-1931,-1890,-1850,-1810,-1780,-1750,-1720,-1690,-1660,-1630,-1600,-1570,-1540,-1510,-1480,-1450,-1420,-1390,-1360,-1330,-1300,-1270,-1240,-1210,-1180,-1150,-1120,-1090,-1060,-1030,-1e3,-970,-940,-910,-880,-850,-820,-790,-760,-730,-700,-670,-640,-610,-580,-550,-520,-490,-460,-430,-400,-370,-340,-310,-280,-250,-220,-190,-160,-130,-100,-70,-40,-10,20,50,80,110,140,170,200,230,260,290,320,350,380,410,440,470,500,530,560,590,620,650,680,710,740,770,800,830,860,890,920,950,980,1010,1040,1070,1100,1130,1160,1190,1220,1250,1280,1300,1340,1380,1420,1461,1501,1542,1583,1625,1667,1709,1752,1795,1839,1883,1928,1974,2020,2067,2114,2163,2212,2261,2312,2363,2416,2469,2523,2578,2634,2691,2749,2808,2868,2930,2992,3055,3120,3186,3253,3321,3391,3462,3534,3608,3683,3759,3837,3916,3996,4079,4162,4247,4334,4422,4512,4603,4696,4791,4887,4985,5085,5187,5290,5395,5502,5611,5721,5834,5948,6064,6182,6302,6424,6548,6674,6802,6933,7065,7199,7335,7474,7615,7758,7903,8050,8199,8351,8505,8661,8820,8981,9144,9310],[e,n,s,r]=[80,140,43,148],o=atob("9wEBBAMBAgACAQQFBAECAAcIAQEAAQkAAAIHBAAAAgECAAABAAABAAMEAAIAAwQCAAMAAgABAAEABgABAQACAAEAAAIAAAQCAQICAAABAAACAAIAAQAAAAEAAgAAAAEAAAMDAQEAAgIDAwEAAgIBAAQAAAAAAQECAgAAAAAAAAACAAEAAAEAAQEBAAAAAQAAAQACBAEEBgMBAAAAAAACAQAAAAECAAABAAAABgAAAAQKDgYAAQABBgAAAAIEAAQAAAgBBgYEAgoLAggEBAAAAgIBBgQWMEAkVU4oCggSAgIBAQoHAgEBAwYBAAMCBAMCAgMCAgIDAwoDAwQBAgMCAAIDAAQEAAMCBQQGCQIAAAQAAwACAgQHAwECBAMBAgACAQAAAQICAwMCAQACAQECAAEBAQAABAQAAQEDAgIABAQEAgEDAQQEAgABAwIAAAAAAQAAAgABAAECAgAAAQEBAgEAAgICAAAAAAAAAQACAQIABgMDBAAAAQACAAMCAgAAAgMAAAACAQIHBAAAAwsACAAEAAYHBAIEBAIDBwgBAwYACAcIBQoJAwQCBioYCDoaBhVHIS9qdQ4EBAkCAgMGCQEGAAoFAgUGAQMGAwIFCAcCAQgFAAICAQEGBAEBBAECAwUDAgIKBQMCBwIGAAEGAQABAQQAAQMBAAQBAAABAgMBBQIGAgMCAgAAAgEBAAQCAgEBAwEGBAIDAQACAAUBBAYCAQEAAgICAQEHAAIGAQIAAAAABAMFAQICAAIAAgACAAEAAAAAAAIBAAEAAQYBAAECAAECAgMBBAAAAAAABAADAgABAgADAQECCgINBgIBAAQCFAILAQwDAwwADQQVEgcNBggCGDgGSRQHDQ0DDhQXGBMsMwMDAw8BBgUGBAMCAQwDARMSCgIBBwEHCggDAgQAAQADAgcDCAIBBAMAAQgBAAUDBAQEAAAHAAMEAAAAAwIKBAUAAwgABwIABgIEAwcABAIBAQEBBAIEAQEDAAICAAUABAYBAAMBAgIBAwECBAABAQACAgQCAAUBAAAAAgEBAgYCAwAAAAIBAAEBAAQCAQEAAQQAAgQEBwEDAgEAAAABBAIBAgMCAwECAAQAAQQDAAAEBAwAFQQHAwwIGAEVBQoFBw4HBQEMBwIPCBIPChAsJwYwJwgjAwYHBgIJBgEGHQcDBgcBBgMGAwUFAQIIDAsLAwYIAgQCBQQHBgQDAAACAAQHAwACAgAEAAAFAggBAgMAAQIAAQIBBAUCAAABBgQEBQACAAECAwUABAIDAQYEAAMFAQEEAgACAAMABAIAAQQBAQEEAAICAAADAAIAAAAAAAMABAIAAQMAAgABAAEAAAIAAwQAAQECAwEABAACAgAIAQUAAwQAAAAEAAIDAQIDAAAIAAsCAQIGAAECAAIIBwkIAQYEBAwXCwYCAwgBAwYAAwEBEAQFAjpHHB4JDwcCAAEJCw0HBQIFAAEWCAwHCAMMAAELDAMBAQAAAAgDAAcGAwAIAgQLCQ4CAQMBAgQEBQAAAgMEAAIFAAIDBAMAAgMIAQIDBAAAAwQBAwEAAAQCAAUCBAIAAAQBBQcGBgYBAAABAgEABAEFAwAAAAACBAAAAwMAAgQAAQAAAQACAgEDAAUAAgMBAAQBAgIAAQICAAIEAgIABAQAAAAAAQsCAgMCAQECBAMAAQICAAEAAAEEBgIBAAIICAEAAwUHAwAAAgQGDwIMBQAEBQQGBwMMAAQFCB5IMS8zIwwHHB0MBQYIDhABAwIHAgMGAQUGBgkEBQwFAQYFAQIDBAQHCgMEAwMFAggKDwAEAgIDAQAEAQEABgUAAQQAAgEBAgQABgMAAwIBAQIEAwAEAAEAAAEBAgIAAQIBAQICBAABAwIBAwICAgEBAQQAAQEBBAIBAQIAAAADAQEBAAAEAAMAAgQCBgQAAgQCAAABAQAAAwAAAAEBBQQAAQEAAgAABAMBBAYAAQEDAgIAAAEABAACBQACAgYABQMBBgMBAQYIBQAGBgUJAAQAAAEGBgEYGAI8CgMHI08bHAAQDxJzJjYKAAEAFwUHJTwBAgkDAgsCBAUOAAkIBwYAAgEBAAQDBAAAAQIHBgMGAQIBAgIFAAAEAgIDAAIAAgUDBgIEBwIBAgMBAgQCAAMBAgEBBAAAAAQBAQEGAQMAAgABBQAABAICAAEAAAECAwICAgAAAwAFAgIAAgQABAQCAAAABAMBAQAAAQIEAQMDAgQEAQEEAQUBAAACAQAAAQEAAwYCAwQABwYABQIIAwQCAgAIBgIGBQIJAQYBBQMFBgACAwAYDgUNDQQBAwwGBgYCNgYdCT0HBgMABAQAFgsSC1AjiwFAAj8VFBAGbj8fMAEGBAQHAQYFBQYEAQQDAAQDBAAHBAYHAgQEBQEBAAABBAMIAAMBAgMABgUEBQoCAQMDAAkAAAQCAQEAAAAEAQACAQAEAAEAAgQBAQgAAwMABgYCBQAAAwAAAAAABAMAAQIBBgYMAAAAAQAEAAADAQMCAAgAAQECAgABAAIGAAEDAgIDAAQAAQIBAQEBAgYCBAcDCAMFBAMECAIJAAMDBAYFBQ0EBAIEAAMAAAAEABQEAQARCQUBBggECgIMCgoCMxUMAwQGBwAEACcsAAMCAAAaPJUBLj4XKgMnUy42IwoJAAACDQQABgIEBQQIAAMFAwMKAwUGAAIBAQACBAIDAwQDAAYBAQAEAQADAAUDAQoBCAwDAAIABAEAAQABAwgCAwABAQEABQECAgUDAQoCAgACBgEDBggCAwAEAAIDAgIEAAMFBQECAAEDAAAGBAIDAAUDBAQEAQUFAAQBAAACAAACAAACBAACAgAEAAMFAQYBAQEEAAEAAwEGAgAEAgUIAAwLCQACBggCAgIAAw8JBgABAQEMAhouBAEPERsNAAkBAgILDAAAAUgLUT0mKgYLARAOBRofBSoKLT8gDAYCAgUODwMACAIEAwkAAQwAAAEBAAYCBwAEAgEDAwgBAwACAQYAAwcBBAYEAgIGBwgLAwYCAwIDAQIIBAIEAwAEAAEEBAAAAwEEAQQGAwAFBQMFBAgACQUEAgAAAgQABQABAgACAgADAQAAAQEAAgIBBAYBAQMABAQCAwEBAAICAQMCAgAAAgQAAQMBAQIAAgYAAAAEBgQCAAECBAQLAQsCBQgKAAAFCwECAQMIAgQBAgEEHCIWGykRCQUCBAAFCgMCBQEBAgYAATA4VUkkBhAMJE8iEgsDDAYFAA0EBgUCCgUEAgUHAQIGAggEEQYEAQEBAQECAAQAAwAABAQAAgcHAwAICAICAgMAAgUAAQYGAQICAgQCAQUDAgIFAQAEAwEDAAQIAQUCAQEBAAYBAAIBAwACBgEAAQIDAQICAQIDAQECAggCAAECAQAAAgEBAAABAwAAAgACAAAAAAACBAQAAAADAwABAgAGBAABAgIGCAUDAwMBAQEDBQYCAAACAwIAAQAAAAEEBAEAAQgCGgEjHxQMAwEEAAEGBAUBAAAGBgMABQQHBApARUUyDgEcBx8WAQYLAQ4BBwECBAMABAEABgUNDgcGBQAIBQACBAEBAQQGBQEGAAUJAQQBEAoAAgMABQINEgEAAQIBAgUCAQICBQYAAAABAAIDAAMCAQAEAAMCAgICAgIBBwQAAQECAAIAAAMAAAQCAQEBAAQAAgABAwABAAECAwEAAgIBAgQAAgABAQADAgIAAQIAAwABAAQCAgQEBgMBBgEDAQUFAgADBgQAAQEABAACAAEAAwAEAAEBBAACAgICACIBEBIJMyUjBAAEIAoGAgAIBQEABAIBAwgBAAIADRcUDAESIwwIAAIDChQjDQMCAAEDCAcCCAUBAAABBgEBAAQBBAABAAkKBwIEAxACAwAHAQQHBAAKBQoNAgECAgIHBgEBCAUCBQADAQQBAgIBAgIEBAACAQECAAMDAQQEAQECAgAAAAAABAAAAQEBAgIBAgQAAQAAAggGBAIEAAEAAAMHBwABAAABAwYEAgEAAAQEAAIDAQEDAAEDAAMFBAACBAABAgQBBwEEAAIBAQEGBAICAwMDBAIBAQACGCQQJw0RBQEAFiIABQEbFwICAgsMAAUCAgIBAwIEEBQvCQMIEgQiNQwAAgYBCAoFGQAAAAMECgcDDhUIAQQBAAQBAAEAAwYDBQUKAAQMCwQCAwIAAAQAAwMCAQAABgABAwoDAQEFAgEAAgYGAQIDAQQBBAUAAwUCAgACAgAEAQQAAgIAAwEBAAYAAAAAAAAAAQQBAQIGCgIABwUDAQABAQQABAQEAAAAAAIEAAMDAgIBAwMDAQIABAQBAwIBAgQDAwMBAgQBAQIGAgUEAAEBAgEBBAEBAgYDAgQOEAwRFwkIBQEFBAgHAwIGAwEGCQYCBAcGBgcDBAAIAAsANDETHSQOBgMICQQHBAEKBAEDBwgBCg0EAgQFCg8IAwMIAQQDAwECAQIQAAgFBQIECQICAwwJAQACAAEABAADAAAEAwMGAAECAgQBAwEBAQIGAQEABAEABAAAAAUCBAACAQIAAQICAQEDAQICAAABAAIAAQAEAAEHAQMEBAIBAwIEAQEBAgIGAAQCAgAFAwEBAAAAAgQAAAABAAIAAQQCAwEEAgEDAQEBAgQABAMBAAEBAAYBAgQBBAgMDg8PBAQADwMFAAYEAwgDCQIEBQoCBQEGAgUGAgMFAgUACAAIVFkQCQUFBgYLAQgAAwEIAxAKBwMBCAUGBQYBCBEEBgMBAwEKBAQCAAACDwoAAwEIBQQIDQYBAQADBAEBAAECAgECCAcEAQMCAgEGBQIABAEEAAcCAQQCAAEACAEAAQMFAwICAQIGBAABAAIBAQAGAAEAAgABAwECBAADAAACAgEBAgIAAAMBAwEDAwQICAIFAgICAAEBAAABAQAAAQEBAgAAAgAAAgoABQABAAIBBAQHAQAABgAFAQAHDBIDAw0CAAQAAQcABAICAAABAgIAAQACBAsCBAEDCAIABwQSCxEHEgECAAQDAgcCDAUBAwACBwQABAcGAQQBCAcBAwICBgYIAwcGCQAAAwAAAAAGAQcCAAwFAAQFBAABAAAAAQADBgECBAAFBAAGAwIFAAUGBgMEAwEEAgcJBAIAAgYCAQEAAAEABAIAAwIEBAAAAAMDAAABAgIEAQMBAAABAgABAwAGAgIBAAQCAgMHAwYAAwMABgQBAQICAgECAgABAgEAAAABBwMGAgQCAgABAAIFBBgYDAQMDQsHExsVAg4CBgAAAQAFBAwJAQQBAAEIAwEBBAECBgAJBAcKARMSBgkACAQBAwYCBQEFAAgMAAEGAwABBAEAAAAGBAMCAgAEAQkFBgUCAgIDAgIBAAECAQIAAQYDAAIFAAACAAICAAIABgMBBAYEAAEBBQIBAAEABAABAAEABAYBBwQIAwEBAAACAgIAAQEBAAAABQcABgQFAQQCAAMABAEAAQAAAgECBAEBAgIAAQIAAQICAAECAgABAAICAwEAAAMAAgYBAgMAAAQAAAABAAIBAAIIDg4SCRsLAA0CBAADDAwDEwUEAgAAAgMACQgIAgMFCAEDAgACBQAABAIDDAMHBw4ABgMBAAYJBA8MAAIBAQMGAgAAAwECAQECAgcBAggKAQUBBwgFBgIHAAYFAgIAAgACAgQPCAABAAIABAAAAwIEAwYHAQQMAAEFBQQAAwIGAQEAAwQEAQEBAQAIBQUGCAIDAQIBAQEBAQIFAwACCAQFBQIEAAEDAAQBAQEEBAABBgQAAwQEAQMBAQMCAgABAAACAAIBAAEEBAQCAgUBBQEECgABAwEAAQgEBA4MBgMHBxcLAwYBBAQBAQABAgQCAQkAAAYDAQgBAAECBgQBCQICAwQCBAMDAQIBAgEPGAECAgUFAAwJDAcCAwIBAgoDAgQCDQUGAgcIAAgMBQkFAwACAgYBBQYCAwIDBAMABgQFAw4DBAQDFgERCgICAQMDCQEIAA0AAwACAAYCAwUCBgACAgEAAQYGAAEABQAHAAICAQABAQQCAQIBAQAAAQIEAgAAAQIDAwAGAgIBAQMDAAAEAwcABAICBAEBAgACBAICAQAABAAAAwEAAgIEBggEAAIDBwIIAQIICQ0DBAEFBQEGAwYFAwEBBgIFAQgCAAMCAQAGBwgFAgAFAgAIAQUCAAAEAAQFAgMAEQQQDAAPAQgDAAYFBAABAgEACRAJCAMKBAMEBAsCAAEFAQQCAwYDBQEIAwAAAgAABgMEAQQCAQUIAgAPBgYHAAQBAAQCAgUBBQABAgQCAQAAAAQBAgECAQEAAgMDAQIGAwYEAAMDAAIGAQMAAAQEBAABAwEBAQMAAAIAAgICAQMABAABAwECBAQCAAAABgYEAgICAQABAAIBAQICAgMFBwMHBwASEgwICw8BAQsNBwAFBgQEAgMFBQQEAAQDBAEGAAYCAAACAgAEBQQABwQJBgEEBAACAgUGAgAJAAcBAxIoCRkABQIEBQIDAQoHBgEKBwYHAggJBAUDAggHCQ4DAgQEAwAEAQADAgMIAAUFDAUBAgIBCAEDBgAHCgUAAwEDAAgBAgACAwQCAAUDCAYAAQEDAwMCAgQDAgYAAgAAAwMCBAABAwMACAIAAAEDAQIGAAABBAABAQQCAQEFAAIEBAIAAAICBAwOAgUFAAEAAQUHCQMCAwQEAAACBAIAAQEFBw0FBggQCAIHAwQMAQcDBAoBBQIGAwcABQQHAgUFAQYFBAMAAQYEAAAIAQQHAgMEAAcGAAADCAUACQISARUAFAECAAUGAAEKBQAFBgEABgUODwYCBQQCCwQGBwQGAQUCAgAAAQIIAAkEAQoFAwYEBwIFAwICBQAEBAADAAoACQQBAAYDAwAGBAIDAAEDAAECAAQCAwIBAAYDAQICAgACAQACAAABAQABAQAAAAACBAADAQIEAQAAAgQCAAYGBgICAAAACQsACAIDAwEDAAQGBAMCAQABAAUFBAIDAAUBAAcFAAAAAwgEAgIACAcDAwgGBAUEAgIIAwAABAMACQoDAAECCwQAAAIBAQcECAACAAcCAAABCAELABIAKQAYCgICAQIBAAUEAgIDAgkGAQcIBgEAAwQEAwECAgECAQIAAgABAwAWDAgFEwQFAgAHBAIEBwkCAAACAwQCAQUGAgQBAQAAAQMAAgMCCAMBAgAABwIGAwQAAwACAAEBAAIEAgEAAAECAgQCAgAAAwABBgIAAQEDAQYMCgYCBQcFAgABAwUBAgEFAQECAgIAAQACBgIDAQMBAggCBAgGAQcHCwcDAwAAAQQGBAQDBAEEAAAAAwEIAQMEAAYBCgcEAQECAQACAwEABQACDAEFBwYAAgADAAEKDyAECQgJDwMJCAYGBwIGAwUCBgMBBgMABQoFAAAIAwAAAAEGAwUGAgECAQAIFAUPCQoEAAIADQYFBAcGBAICBQUEAgUFBgYCAwEDCAIDAwIGBAUDAgQABgAEAwEEAQEDAAEAAAIEBQECBAEAAAAAAQACAgQCAAQCBgYGBgYABQkFBQUDAAABAwEBAgABAQAAAgMBAAIEAwEAAgQBAgICAwAAAAAMBgQBAwQACwkBAwAAAwIIAgkBAQQABAAEAAIBBQEADgABAQQBAQECAAECAAIFBgIAAQQABwAEBAsIAgIKCQURJwoOEAISAQEEBAIJBAIBAQIEAQMDCAEDAgACAAEGAAIDAAAABgABBwYHBAYAAQUACAIJBgEEAAMBAAIFAw4ECwUCBAQBAgQEAAkCAgQEBQQAAwMCAAABAwQCAgICBAECAgUAAgIAAwMAAQEAAQQICAoBAQcFAQIDAwMBAgIAAQEAAQIAAAICAAEDBAIAAQEEAgMBAQICAQACAAAEAgcDBgwGCQEKBAUAAAkAAwUACAACAAIFAQEBAwgEAAMJBAIIAAEABAMCAQAABAIFAAYDAwIABAMEDwIVDhQJEAEBBR0EKA0GBAUAAwYBBgAAAQAHBgIAAQABBAMEAwAGAwAABgMGAQkEBwwDAgkGAAIDBAIDAgIDAgIEBQQGAwkBCgADAgAABAUAAgICBQEGAwUIBgEAAAIGAQMBAgQDAAgCBgICAQAEAwUDBwkBAAMFAQYCAAUDAQQCAwACAgIEBAACAAQCAwMCBAIBAAAAAgEBAAAAAgAAAQABAgADCAgHBQIGAQICBgMFAgAAAAMHBQADAgYAAgAAAQQCAQAACAkHDAIBBgUGBQYBAAUEAAECAgABBwQMEggJIRwLBQwJBikYDgMCAgMGAwECCAcAAQEEAAUEAgEAAgMCAAEEAAIECgUADQQGAwUBCAMBBAIDBAABAQACAAEBBAIFBgAFCAADAQAACgIECwEEAgUCDAEFAAAAAgIABAoKBQEBBQEDAwAAAAMEAAAEBAEFCQkNCQMEBgQCAgMGBgAFAgEDAQAEAAQECAICBAIBAQIBBAICAQIFAwEAAQACAQAEAAACAQEEBAIFAgQAAAIBAAAEAwMDCQAEBAQCAAQHAAEDAgQAAgADBgUGAwEECAcEAQEEAQUKDxQJBg4aFx0gBwcAAQsEAgUEBAMCBgIDBAcQAwEHBAUACAECAAUGAAIAAgADBAADBQQBBgIJCAIBAAAAAwIBAwIEAQgHAQAACAMFBgAKAgUHAwQMAgEDBgAABAYBAwcFAAAIBAsCAAAAAwECAAQBAgIGAgICAQUBAwEBAgAEAAACBgEBAgwAAwUJBQIAAQMDAAIBAQMGBAYAAQEAAQQCBAQAAwUCBAUBBAIAAAAFAgQCAwYAAwICAwcGBAACAwAFAAIBBQoCAgkGAQECAQIAAgABAgABCgUAAQMEBAkOCQQDCAcMAQcAKB0JLzIBAAADAgQFAQAMCQYDAwIEAQEAAAEABAgEDQQFBgAAAAQJBAECAQQFAAYFAAQBAAICAAkMCwYABgEBAAQDCAECBgEBBQUCAgADAgACAgICAgMFBAUHAQIGAgIEAAMBAQIEBAAAAQUBBgQEAAEBAQACAgEBAgIAAQECBAoCCQkFAwMABQACBAAAAQICBAYCAQEBAQIGAgMBAAABAgEAAQQAAAEGAwACAwQGAAMDBgAHAQoDAQkGAQICAgACAQMGAwQCAgIAAQEDAgAEBQYLAAoGBwIFCAMoMSIHCgcbBAwABwAAAQgFAgEODQQCAgMEAQAAAQgIBwIFAAIHBgMEAQQJBgEAAgECAwgCBwIAAgADCgsKAAgFCAQACQYBBAUPAAYMBAcBAgQIAwcBAAEAAAEDAQMCAQMBAQIGBAICAAADAAIEBAIAAgEAAgEAAAABAwECBgIHAQIEAgAAAgMEAAUBAwMBAAIEAgEDAQEAAgAAAgQEAQACAgEAAgICBwMGAQEAAAIEBQIGAwQBAQIDAwoBAgkIAAUGAgIBAwMGBQYAAwQCBQAEAAEEBQAOCQMKAQEDAQoABg8BAworFBIIBQAAAQQBBQAKAQQDAQIBAQgIAAERAgYABgUDAAIDAAYDAgAAAAEEAQACAgUEAAAABAQHBBICAAgDDwADAQwGAwkBBQcCCAUBBAEBAgACAgAAAQUAAQIAAQACAQECAAICAgEABAIHBQIEBAIBAAIGAgAHBQABAgAABAABAAEEAgABAAADAwMBAgQAAgACAAACAwECAgAEBgAAAQUABAUAAQQCAQAEBQEEBAMEAgUIAQEAAgUCAAAEBQIEAwEEAQAAAQECAgMKAQAAAwEGAwEDAAQIAwgBAAEJAhkBIAACAQIBAgECCA8IAgIHAAgYBQ8FAQABAgIBBAMFBgACAQYFAgEABAcMAwIBAQMGAgMEAQICAAgFBwYGBQAAAAADAAUCBgIFBAIBAwAABAYCAQEAAQMAAQADAQMCAAACBAACAgQCAwIEAwUAAAIAAAEBAwAEAAABBAQAAQECAAECAgIAAgAFAwMAAAABAAECAgECAAIAAQECAgQBAAQBAAECAAMCAgABAAQABgMDBgkBAAQCAAMCAgUCAAACAgMABgIHAAYCAAcCAAIEBAUDAQgBAAQDBgkABAQFARUQBgIFCgEKDQgHAgEGAgYCEBEBBwICAQIAAQAAAwMGAAABAQQAAgIHCAUGAQABAgIDBAAEDgcFBQECBAQBBwIBAAIDAQgKAQEHAQADBgQCAQAAAgEAAQEAAQIBAAACAAMBAgIAAgAEBgIFBwkACAIAAwAAAQACAgIBAAAGBgADAQIDAgICAAEDAAMDAQACAAAAAAEEBgIAAQMAAgQAAwEABgMFBgQAAwAEBAMDBAIFAQMEAggBBQIBAwACAgECBAUABAAAAQIBAgMGBQoBAgMBAAACAAAAAwINLA8TAwsSAgQBAQMMCQAEAgACAgYBCwEGAAMEBQgHCAUGAwUEAQQFBAEABAEEAQEAAAIEAQQCAQEBDAkLBgEABAIFBAEBBAUECAECBQMCAgQFAAACBAQFAgABAgAAAAEBAQECAgEDAQQCAgICBgQCBAAHBwUBAgICAQIAAAEBAAEDAAYCAAAAAgAAAAIBAQAAAAACAQEDAgIBBgABAgEBAwICAQICAAACAwMEBAAAAAIBAQACBQEGBgADAQUEAgABCAEDAQMABAgFAQIABgUBCgUFBgIBAAIHAgQDAgUOFAMZGxgCBgcGAAgHBAADAgAGAgcDAQgDAQYAAgEBAQIAAQQAAwIBBAAFCAUCAAEBCAUCCAUFAgABBgMAAQQHBAYDBAABAAYDAAEBAgEEAQABAAEBAgQCAAIAAgIDAQMAAQICAQIAAQEAAAABBAgEAQACAwMBAgIAAwADAAIAAAIAAAABBAIBAAACAgICAQECBQEAAAIDAwABBAIBAgEAAQEEAQIABAABAQAGAQUABAIDAAQCAwQHBgIDAgMEBAIHAgIDAAIGAwAAAQAAAgIBAAAFAgIEAQEABQoHBgEUEB8ZAgIGAxIDCAIDAwgHAAgDAQEBBAYABQAAAwACAgYHBAAAAQACAQIAAgUBAgQCAwIBBAEAAgMBAgEEAwQAAQEGAwEGAwEAAQQCAQMBAAYAAgIDAAEAAgQAAAIAAgAABQEEAAEAAAMAAgIAAAEAAQAEAgABAwABAQIAAgQAAAAAAgAAAQAAAAAAAgIBAAMCAAAAAAAAAAMBAAABAQICBAICBQAAAAQAAQABAgADAgYAAQIBAAMBAgAABAEAAAQDAgACAQIDAgAAAQABBgMGAwECAgEAAgEGBwICBQQGAAcbAgIAFAMEAAEECAcAAgUGBQECBAIDBAcEAAACAgEBAwQAAAMEBAMBAgABBgEEAQQDAgMCAAcCAQQAAQIDBgEAAQQCAAAAAQADAQQCAQECAAECAAACAAIBAAICAAEAAwABAQECAgACAgAAAAEBAQAABAIAAwAAAAACAQICAAIAAgABAQEAAgADAwIAAgAAAAAAAgIDAAIABQACAAIAAAAAAAIBAAQCAwABBgUBAgQBAQACAgECAQAEAwEEAgABAgIDAQQDAgQHBAEABAADCAMBAgMCAQIAAgMGAAUQDQkACQYABg0MAgUEAwYHBAEKAwUBAAABAAYAAgEBBAEBAgQBAgIFBAMAAQICAAABBQoIBQMFBAIBBQICAwYDAQICAAIAAwICAwQAAgIBAgMFAAIEBAIBAQEBAAAAAgECAAABAQEBAgEAAgQCAAECAAIDAQICAAAABAUAAAICAQEAAAAAAAAAAAACAAIAAQAEAAAAAwEBAAQEAAEBAAICAwEAAgIABAADAwAAAAECAAIDBAEAAAACAgMGAwICBQACAQIAAQIAAQIAAAAAAQICAQMGAAQDAQIDAQYCAwwLDAYJBwcEBQAIAgMAAAMAAAIGAQUBAgEABAABBAAAAwACAAQDAgMCAQMIAQABBAEABAACAwEBAQQAAwQDAgEBBAABAgABAAMEBAECAgADAAACAgMEAAABAQACBAACAAEBAAAAAAABAAACAQEAAgACAAIAAAIAAQABAQECAQIAAAAAAAACAQABAgYCAQEBAAACAQECAgEBAAQAAQIDAgABBAIDAQIBAQICAgUAAgMEAgECAwEBAAEIAAABAAIEBwQFCAMCBAEBAAIBAgADBgAAAAIEBwAEBQIDCAEABgkSBRYVFQMKBQEEAgUCAgUGAwQBAAACBQYAAAMBBAABBgEBBAMAAAMIBQQAAQQBAwAGAwIAAgEAAgADAAECAgACAAEBAAIBAgABAgABAQQAAAIBAAACAQECAgIDAgAAAgEAAAACAAIBAQEDAAICAAACAAIAAQICAQMAAgEAAQAAAAACAgECAQIAAQIBAAQAAQAAAgABAAABAAIAAAAAAAEABAEBAQECAAgDAQIDAAIDBAEBAgMCBQQEAQYFAAICAAIDAAQBAAICAwIDAgIAAQICAQEEAQACAwQDBAQFAA4LCAwXAgIFBAAECwgBAAACAwIBAAYFBgADAgUGAQIAAwEGAAEEAAUGBQYDAgMEAQEEAgEAAAIBAgADBAEBAgMEAgUCAAIEAQECAQECAQAEAAECAQAAAgACAwIBAAIBAAACAgMCAQABAAAAAgACAgIAAQEAAAAAAgABAAEAAgIBAQEAAAICAgADAQICAgEBAAICAAAAAQEAAAIAAgEBAgEAAAABAAIAAQQAAQIBAwAGAQEAAgEEAQEDBgEBAgQBAAECAwQAAAIFBAAAAgECAwIAAwQAAgAAAAIFBAEOCwYHCgMCAQIBAwQEBwgCBQYDCAUBAAIDBAMBAAQBAgIBAQMGAwQBAAACAgEFAggDAgEEBwQDBAICAwAAAQIBAwgCAwEAAAIAAAEAAAACAAAAAgAAAQECAgAAAAABAgIAAAAAAAABAAABBAIAAAABAAEBAgEAAAIAAgEAAAABAQACBAACAAABAQABBAAAAgADAgECAQEEAQEBAAICAQACAAEAAQEEAQAAAAABAgQAAQIAAAMCAAQHAgACAgEABAECBQACAAIDAAYFCAcABAABAAUGAQYBAQYEBQUEAhYZBAMEBwIBAgEAAQgBAAMAAgACAQADBgEBAAAAAAAAAAACAwQDAgECAAIAAgUCAgEEAQMABAABAgAAAAMAAgAEAwAEAQABAgAAAQACAQAAAAIAAgABAAAAAAACAAAAAAIBAAAAAAABAgIBAgABAQIBAAAAAgEAAAABAgAAAAIAAAAAAAABAgABAAIAAAAAAAABAgECAAEBAgAAAQAAAAECAAACAgAAAAEAAQECAgAAAQECAAEGAQMEAQEEAQACAAABAgMCAAAAAAIAAgEAAAIDAAIAAgMCAAgDAwAEBg0EAAQABAAAAQMCBgEDAgMAAgMEAgAAAAECAAAAAwQDBAADBAIDAQAEAgEBAAADCAECAwAAAgIDAAIBAgABAgEBAAQAAAEAAgIBAwICAQIAAAAAAAACAQIAAgEAAgEAAAIAAQABAAIAAAIBAQIAAQACAAAAAAABAAACAQIAAAAAAAEAAAIBAAIAAAECAAAAAAAAAAABAQIBAgEAAQIAAgEAAAICAQIAAQAAAAMCAAIBAAMGAQQBAgMAAAAAAAIAAAIBAQEAAgIAAgMEAAEBAAIBBAIHCAEFEAUFAAICBwYBAgAEAQEEAQMIBQACAQEAAAACAAAAAAIBAgUGAQAAAAQDBAUCAAIAAAEABgUIBwQBAAMGAQEAAgAAAQIBAAEAAAIAAAMEAAIAAQAEAQAAAAEAAgIAAQIAAAADAgAAAgAAAgEAAAECAAAAAQACAAECAQACAQAAAAACAQIAAAAAAAABAAAAAgIAAQAAAAAAAAABAAAAAgEDAgAAAAIBAAACAQIBAAICAwEEAAEBAgACAAEBAgQCBQIBAAQDAQIEAAMAAAEGAAMAAAACAQIBAAYDAgcIAwAIBQABBAEDBAICCwIBAQIEBwYDAAECAgABAQQAAgABAQICAwIAAAECAgADAgQDAgIAAwYBAQIBAAIBAQIBAgEABAABAAECAwAAAgAAAQACAQIAAAAAAAAAAAIAAAAAAAAAAAIBAAIBAgABAgABAAECAAIAAAEAAgECAQACAAAAAQACAAEAAAAAAgABAAIAAAECAQACAAAAAQABAgAAAQABAAQAAQABAgAAAQAAAgECAAABAgAAAAAAAAAAAgIFBAADBAEBAgIAAAAAAQIAAgEAAwIAAgIABAMBAQEEAAABAgEKCQICAAIPAgUEAAIDAgIDAAACAgECAwIBAgQDAgMCAQQCAwICAwEEAgECAwQABAEFAgAAAAEAAAQBAAECAQABBAAAAQAAAgAEAwMCAgEBAgIAAQAAAAIAAgEAAAAAAAACAQIBAAAAAAAAAgECAQAAAAIBAAAAAAACAQIAAAABAgAAAAABAAIAAQAAAgECAAEAAgAAAQAAAQEAAAAAAgABAgIBAQABAgIAAAACAAEAAQACAAIDBgEEAwABAAIDBgEBAAIAAAIBAQACAQIAAQIAAgABAAIABQACBAMEAQYJBAICAQQAAwgBAwABBgAAAQAEAwIBAAABBAAAAwQBAgEAAgMCAQIEAQABAgIAAwYABQAAAAACAAIBAQIBAAAEAQABAAAAAgIAAQAAAQEAAgAAAAAAAAIAAgEAAgAAAAAAAQAAAAACAAABAgEAAAIAAQIAAQIAAAECAQAAAAAAAAAAAAACAQACAAAAAAEAAAAAAAEAAgABAQIAAQEAAgACAQIBAAECAAAEAQAAAgEEAwAEAAUCAgAAAgMBAgAEAwAAAgAAAAEAAgIFAgICAQACAgMEAQMEAQACAwQBAAEABAMGCgACAgUABAECAAIDAAACAgUCBAUCAAQDAgEBAgQDAAEAAgACAwICAgEBBgQFAQECAQACAAMCAAAAAgEEAQEAAAIAAQACAAEBAAIAAAAAAgAAAQACAgABAgAAAAAAAAAAAAEAAgABAgAAAQACAQAAAAACAAEAAgABAgEAAgAAAAEAAgEAAAAAAAACAAEAAAAAAAAAAAECAQAAAAACAQIDBAEBAgACAwQAAgIDAgEEAAUBAgIBAgEBBgMEAAMCAgECAQAAAAECAAIAAQIAAAIDAQQCAQMCAAIHBgECAAYGAAACAQEGAgcAAgABAAQGBwAAAgMAAgIAAwMECAMAAwICAQQBAAAAAAEGAQADAQYBAQAAAQYFAgACAQICAAMCAAAAAQQBAAAAAwIAAAAAAgEAAAACAAIBAgABAAAAAgAAAAABAAAAAAAAAgEAAAIAAAEAAAIBAAIBAAIBAAAAAAIBAAAAAAACAAEBAgECAAABAAACAQIAAQIAAAABAAAEBQACAQACAAQBAAAAAAACAQABAAAAAAEEAwIBAgEEAQACAQIBAAACAwQAAAICAQADAAYDAAIDAgEAAAYBBgoBBAAAAAUKBwAGBQECAgIAAQEEAQAAAgEAAQACAgABBAEBAgIAAwABAAQBAgIDAAIFAgEEAgEAAgABAgECAgABAAAAAQACAAEAAgACAQABAAIAAAECAAIBAAAAAgABAAAAAAAAAgEAAAIBAAAAAAAAAAACAQAAAAACAQAAAAIAAQAAAAIAAAEAAQIBAAAAAAAAAgECAQIAAQAAAgAAAgEAAQIDAQQABAEDBAEAAAAGBQABBAIFBAAAAwIAAgIDAAIAAAECAQECAgEAAgIBAgMEAAEBAgEEAgUAAgIGAgIDAAQAAwAEAQAEAwEAAgAABAEBBAMEBwYAAQECAAACAAECAgADAAMEBAEAAAEAAgEBAQYAAgEAAAAFBAIAAwAAAQQAAAAAAAIAAAAAAQACAQAAAgAAAQIAAAAAAAAAAAAAAgABAAAAAAAAAAIBAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAECAQACAQIBAgABAQICAAABAQIBAgAAAAAAAgEBAgEAAAECAAIAAgQDAQACAQIBAAIBAAACAQQFBAABBAIDAQIBBAUCAAAAAQ4LAgECAgACBwICAgoFAAMEAQAEAwIEBQYFAAQFCAMCAAEAAAEABgEBAAAAAgABAQICAgABAQEBBAEEAQICAAUCAQAEAgAAAwACAAABAQAEAAEBAQYCAAMCAAEAAAACAAABAAACAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgECAAEAAAIAAgEAAQICAwECAgMAAgAAAgAAAAEAAAEAAAICAQIAAAQBBQICAQQFAgAAAAQFBAEEAQECBgEBBQQCAAEBAAEACgcCAAIBAAIDAAYBCgECAQEBAAAGAQIBAAAAAgEEAQMABAEDAgYDBAADBAUGAwAAAAAEBQICAQAEAwECBAAABQQAAwACAgMEAgECAQEAAAAAAAEAAgQAAwABAgIAAAAAAQIAAAABAgAAAQIAAAAAAAAAAAAAAQIAAAABAgAAAAABAgAAAAECAAAAAAECAAAAAAABAAIAAAECAAAAAQIAAAEEAAMAAwQAAgEAAgMCAAMEAAECAAQAAAEAAQIAAgEDAgIAAgMBBAECAQACAgMAAQQCAgEBBAMCAAMCAQEABAAAAgMCBAUCAgQABAACAQECAQIAAAIFBAYFAAAEAQAABAcCAgEEBQAEAwQBAAIAAQMAAgYBAAEAAQAEAAMEAQIDAgAAAAACAAAAAAECAQEBBAIBAgMCAQIAAgAAAAECAQIAAQIBAgAAAQACAAAAAQACAAAAAQIAAAABAAIAAAABAgAAAAEAAgAAAAECAAAAAQIAAAECAgEAAAEAAAAAAgAAAAEAAAECAAAAAgEAAQICAwIAAgQFAAQDAgEAAQQAAQQDAQIAAgIDAgEEAwICAQMABgEBAgIBAAECAAMEAgEBAgAAAgMEBAQDAQYBAAIABQIBAgEEBAECAQEBAgECAQIABAUBAAACAAIBAgMAAQEGAAQFAAQDBAEDAgQBAQIDBAIAAQAAAAIAAgIDAQEEAAEAAAICAQIBAAABAgAAAQACAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgABAgAAAAADAAQCAAMCAgEAAAABAgEABAMCAQIBAAECAgEBBgMBBgEBAgEAAgMAAgIBAgECAAABAgQDAAMCAgMABAEEAQAAAgEAAQAEAQAGBwQGAAIDCAUEAgEDAgABBgEDBgEEBQQBAQEIAwAAAwIAAQIAAAIBAAICAwACBAUFCAEEAwMEAQABBAABBgEAAAIBAgIBAAMBBAEBBAAAAgEAAAABAAIAAAAAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAIAAQIBAgAAAAACAAEAAAECAgABAAEAAgIBAAMAAAIAAAEBBAQBAAECAQAEAAEBAAABAgQFAgAEAQABAgABAAACAAAAAAABBAAFBAIBAgEBBAIDAAoDBAACAAMIAwMEAQMGAgUEAAEAAAACAwQBAAAAAAQDAAAAAAEGAAAAAAEBAAIDBAEBBAIDAQICAAABAAIBBAACAwIBAAAAAgECAAEBAAAAAQQAAQACAAABAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAAAAAAAAAABAgAAAAEAAgAEAQEBAgAAAgEAAAEABAMCAQAEAQECAQAAAQIAAQABAgQAAgMAAAAAAgEAAAAAAgACAAIAAwACBAEHAgIABAUABAEECgkEAgMBBAIBAAIDAgIBAQEGAQIDAgIBAgEAAgAAAAABAgABAQYBAAQDAAMCAgEAAgACAQECAAABAgEAAgIAAQAAAAACAAABBAIFAQAAAAACAQACAAEAAAIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAAAAQIAAAECAAACAQAAAAECAAECAgACAQEBAAIAAQICAwIBAgABAQYBBQQBAgACAAECAAIBAwQBAAIAAAMCAAYBAAEAAAIBAgEGAQcCAAQBAgEBAAQIBQQEAwEEBQYBAgACAwEGAwAAAgABAgABAgECAAIFAgICAwIAAAACAAMCAQACAQIAAAABAgECAQEAAgACAQECAAIBAAIEAwEEAgMBAQICAAACAQABAAIAAQACAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQAAAAACAAECAAAAAAEAAAIBAAAAAAACAgABAQMCAgACAAIBAAACAQADAAIDAAQCAwIEAAUCBAMCAAAAAAEAAgEEAAEBAAQDAgACAQYFAQQAAAICAwMCBAoJAgQBAAADAgEABAAFBgECAQIEAwAFBgAAAQIBAAADBAAAAgAAAAACAQADAgUEAAACAQICAQIDBAABAAICAwAAAgABAgACAQIDAgAAAAAAAAAAAAAAAQACAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAAAAAABAgAAAAEAAAAAAAACAAEEAQEBAgIAAQIBAQQAAQIBBAABAQEBBAMABgECAwQAAAEDAgIBBAABAgAAAAACAQIBAgEBBAEAAgACAwQAAgYFCwQMCAsCAQQBBAUCAQEGAwQAAQQDAAgHAgMEAQACAAABAAEEAwQAAAACAwQDAAADAQIBBAABBAIDAAIAAgEAAgAAAAECAQAAAAECAAEABAAAAgEAAQIAAAAAAAAAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAAAAAAACAAABAAAAAAECAgABAAIDBAAAAAIDAAECAAEEAQQDAQQCBQMEAAAEAQMEAAAAAgABAAIAAgUIAwACAQQDAgAGAgkHBA4EBwMBBAECAQIDAQICAgEABAEBAAABBAEABAMAAgEDBgABAgMEAgABAQACAAMCAwEEAAACAAABBAIBAAABAAIAAQAAAAAAAAIAAwICAgAAAAEAAQACAQAAAAACAQIAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAABAgAAAAAAAAEBAgACAQAAAgAAAAECAQIBAQICAgEBAAACAwICAAADAgIBAgADAQAAAQQAAgECAQACAgAAAAAAAAIBAQIAAAEEAQIBAgUEDAIJAAIDAgMIAQEBAAIAAAEAAgADBAIBAQIEAQABAgECAgMCAQQCAwABAgMCAAADAgAAAAIBAAICAAIBAAMAAgIAAQIAAAAAAgMBAAICAgMAAgECAQIAAAAAAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAABAAIBAgECAgABAAACAQIBAAACAQACAAABAAABAAICAwAAAgAAAQIAAAECAAAAAQEBAgACAwIAAAIAAgABBgEBAAEAAQYDAwYAAgECAAAABwwGAgcBBAEAAwQBAgABAQAEAQEAAgEEAAABAAACAQACAQIBAAEEAgEAAQIAAQACAQAAAQAAAAAEAgEAAAAEAQEBAAACAAABAAQBAwIAAAIDAAIAAgECAQIAAAABAgECAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAAIBAAIAAQIBAgAAAAAAAgIBAQIBAgECAQAEAwABAAACAQACAAMEAwIABAEBAgECAAMABAEBAgIBAQIAAAAABAAAAgEAAQAAAAAHCAEEAgECAgMFBgYEBQAAAgAAAAEEAAMAAAQBAAEBAAQBAgECAQECAAAEAQMAAAQBAQQDAgIAAAADAAIAAQAAAgACAwQBAgIAAwEAAgACAAAAAgEAAAABAAEAAgAAAAAAAgAAAQIAAAECAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAQIAAAECAQIAAAIBAAAAAAIBAAIBAQACAAADAgIBBAEAAwQBAAAAAQQCAQEEBQQAAQAAAgEABAUCAAIAAgEAAgMCAAACAgMCAwcMAwQAAgICBQMACgEAAQECBAADAQIAAQACAAICAQMCBAEAAgMBBAECAAABAQACAAABAgAABAECAwMCAAIDAAQBAgIAAAMCAAAAAAACAAAAAAECAAIAAQABAAACAAAAAAABAAACAAECAAECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAABAgECAAAAAQIAAQIAAAEAAgADAAQBAAEEAAABAQIBBAEAAgABAAACAAEAAAIBAAACAgECBQIAAAICAQEAAAIAAQICAQIACwoAAQICCAMBBQMOBAUBAQAEAgUCAQICAQAAAgIDAAAEAAECAQUIAQIBAQECAAACAAEAAAAAAgABBQQBBAABAQYABQgDAQAAAAIAAAAAAgAAAAEEAAEBAgECAgMAAgABAAACAAEAAgECAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAAAAAAIBAgAAAQAAAAACAQAAAAIAAQIAAAABAQAEAAABAQIAAgABAgABAAQBAAECAQIBAgACBQIAAQQDAgIBAAIAAAECAAIAAQIJCgEBAAQEAQAFAQwCAQMCAQMEAAABCAMBAgMCAQIAAAAEAwECAQAEAQIDBAECAQACAQECAQIEAQMCAAEABAEBAgIFBAECAwACAgAAAQIAAgEBAAIAAAICAQAAAAAAAAAAAAEAAgABAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAABAAACAAAAAAEAAQICAgEAAgEBBAEAAQQBAAABAgEAAgABAgABAgEAAAAAAAAAAAIBAgEBAgAAAAIDAgQBAgEAAgEBBAMEAQACAgADBAADCgEFBAMEAQEEAgEGBQACAwIDBAIAAQACAwIAAwYBAAAAAAICAQADAQQAAAACAAIBAAMCAgADBAAAAQIBAwIABAEAAAAAAAAAAAIBAgAAAAAAAAAAAAECAAAAAAAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAABAgAAAQIAAgEAAAABAAIAAQQCAwICAQEAAAAAAAAAAQIAAQICAwAAAgABAgMEAAACBQIAAAEABAMCAgAAAAECAgEEAQAABAUCAQQBAgEEBQIGAQUEAQAGAwIBAAIBBAMAAgEAAAAAAAIAAAABAAQDAgEAAAIBAQQBAgEEAwICAQIAAwACAQICAAEBAgABAAEAAgIBAAABAAAAAgIAAQICAQABAAIBAgEAAgABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAAAAAIBAAACAAAAAAACAQECAgMEAgEAAQAAAgADAgECAAIBAAIBAgEAAQMGAAEAAAAABAAFAgACAQEEAwICAgMCAAMGAAEEAwAEAwIBBgMGAwIHAAwHBAUAAQYBAQACBQQCAQIAAAMCAAIBAgIBAgAFBAMGAQIDAgEBAgABBAEDAgQCAAABAQICAQACAwAAAgIDAAECAAEAAAIAAgMBAgQAAAAAAQAAAAIAAAABAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAAAAAAAAAAAAAABAgECAAABAAIBAgEAAgECAQIAAAAAAAAAAAABAAACAQIAAQAAAgAABQYBAgIBAQACAQAEAQAAAAAAAQIAAgQAAQAAAQcGDAcEBQAAAgAAAwgJBAIBAgECAgMEAQECAAMGAAUCAgQBAQEAAAEAAgABAAIABAABAAAAAAECAQIDBAECAgMAAgEAAwIAAAIAAAECAAAAAAABAgAAAAIAAAAAAQIBAgEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAQAAAgAAAAECAQIAAQAAAgACAQEAAgABAgECAQIAAgEAAQAAAgAAAAIBAQEGAAEAAAABBAAFBAABBAABAQEAAAQAAAABAgAAAQAEBgECBQIFAwgEAwQBBAMDBgAAAQACAAEAAAAEAwIAAQIEBQQABQEIAgMCAAUEAAAAAQAAAAQABAUAAQABAAIAAgECAQIAAQIBAQACAAECAAAAAAAAAgEAAAIAAQIAAQACAAECAAAAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAACAAAAAAABAgAAAQAAAgAAAAABAgAAAgEAAgMCAAICAQMAAgEAAAACAAAAAQIAAAAAAAEEAgUCAQIAAgABAQAAAgABBAECAQEEAQIEAgEAAAUBAAEKAQICAAMCAAIBAAAAAgMGBQIEAQECAgIDAAEAAQYBAwQAAQQBAwQAAQIAAgIBAQECAAEAAgECAQIDAgACAAEAAQQBAAAAAAACAQACAAEAAgACAwIAAAEAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAAAAAQACAQIAAQIAAQAEAgEDAAAAAAQCBQICAQIBAAEGAwIDAgECAAABAgAAAAECAQQAAQAAAAECAAECAAEABAMBBAECAAAAAQQAAgQDAAQABQEBBQoAAAQBAAABAAEAAgECAgAFAgQAAwYBAQYDAwIABAMAAAAAAAIBAgABAgECBAMAAAABAgEAAgECAQIBAgIDAAIBAgABAAIDAgICAAMAAgAAAgEAAAAAAAAAAQIBAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAAAAAAECAAEAAgICAQEBAQIEAAADAgACAAADAAIAAQACAgEAAQIEAQABAwAEAAAAAAACAwIBAgEAAgACAwAEAQACAwQABwgBBAQDBAMBAAEBAgYDAAICAQEAAgEAAwYBAAEABAECAgEDBgEBAAACAwYDAgECAAEAAAIBAgIDAAACAQACAAEAAQYBAgAAAQMCBAAAAwICAQIDAgAAAQECAgABAAIBAAACAAECAAABAgAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAgABAAIAAAABAgACAQAAAAAAAgIBAQIABQIGAQADAgABAAIAAgEAAgABAAAAAgEAAQQBAgEAAgUCAgAAAAECAwYBAAQFBAAJCAQBAgMEAAcEAwIEBAUAAAIDAgAEAQAAAQIBAQQAAQIAAQABBAABBAEBAgEAAgEAAgUCAgEEAQABAgQBAQACAQECAgACAAABAgIDAgEBAgAAAAQDAAEAAgECAAAAAAAAAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAQIAAAECAQIAAgEAAwIAAgQBAAADCAMFAgICAQABAQIAAgACAAABAQAAAAACAgEDBAAABAAAAQMAAQQAAwQBAgACAQAAAAECAgIAAQABAQAFBQoIAAIAAQIBAAICAAADAAACAAECAQICAwECAgECAQABAgABAgAAAQAAAAQBAQACAAACAQIBAAIAAAAAAAICAQADAQQBAgECAAAAAAAAAAAAAQAAAgAAAAAAAQIBAgABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAACAAABAgAAAQQAAQECAAACAgEBAAICAAADAQQAAQAAAgADAgABAgABAAAABAAAAQAAAAACAAECAQMAAAQAAgECAQABAAICBAUEAgMCAgcCAgcTEgoGAAIAAQEEAQACBAEDAAQBAwACAAIBAAIDBAEBAgAAAAIDBAABAQIAAAEAAgAAAgAAAQIAAQIBAAEAAgICAQADAgIBAAIAAQAABAEAAQACAAABAgAAAAECAQIBAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAAIAAQICAAABAgAAAAAAAQACAAACAgEDAQIAAQQBBAMAAwIAAAQDAAICAQAAAAABAgIEAwIDAQAAAgAAAAECAAABAgIIBwACAAIDAQIECRcUCgQABAUABAAAAAEEAAMABAEFBAQBAQAEAwACAQEEAwIABAUEAQAAAAAAAgEAAgMEAgMCAQIBAgABAAAAAAACAQACAwACAQACAAIBAAAAAgABAAIBAAAAAgAAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAECAgABAAIAAAEAAgAAAAEAAAQEAAUBAAIBAgAAAQABAgACAQACAgMAAQICAQACAQYDAwACAAECAAACAwIBAgIBAAgDAQAAAgICBQoREQgSAAEAAAIEAQMEAwICAQAAAwYBAgMCAgABAgAAAQIAAQACAwIAAgMCBAEAAAEAAgECAgIABQAAAAIBAQIEAwAAAgAAAAEDAgICAQAAAAAAAAIBAAAAAgABAAIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAAIAAAABAgAAAQIAAgABAQIAAQACAAAAAAQBAAAAAAABAQIBAAQBAAAAAgAAAQEAAgYDAAACBQIEBQIAAAECAAIBAQIAAgAAAAACAAECAQYDDBUDAxACAAEEAQAAAQICBAUEAwEBBgEAAQAAAgEGAQAAAQACAQAAAAIAAAABAAQDAAAEAwAEBAMDAAMEAAIAAQIBAQQCAwICAwABBAABAQIAAgEAAAAAAAIBAAIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAAAAAAAAAAECAQAEAAEAAgAAAQABAAAAAAACAAIBAAEAAQQAAAAAAQICAAEBAAACAAEEAAEBBgEBAgEBAgEABAMAAgACAAABAAYAAQABAgQGExAJAAIAAAABBAECAQYDBwoFAgICAAMFAgYBAgECAQACAQICAwQBAQEGAAMAAQQAAQQAAQQDAQIDAAAEAQACAQAAAgABBAEAAAABAgEAAgAAAgEBAgAAAQIAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAAAAQAAAgABAgAAAAACAAABAQICAQAAAQEAAgIBAgAAAwQCAAABAAABAgABAgEBBAIAAAAAAQIAAQIBAQABAgAAAgAAAAAAAQQBBgEEBQAACgAPBgoJAQECBAMAAgAAAAEDBgIAAAEAAQMACAMCAwIAAAACAQAABAECBQIGAQMBBAIDBgEBAAMCAgEAAQACAAEAAgECBAABAQQAAAEBBAABAAABAgIBAAAAAQIBAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAAACAAABAAIBAAIAAAAAAAEAAgABAgEAAAQAAAEBAAICAAAAAQEAAQACBAADAgAAAAIEAQADBAADAAABAAAAAAIBAgIBAgMCAgACAAIEBQEKCQELEAEDAAABBAABAgECAwICBgcCAQICAQMEAQIAAQAAAAIBAQYDAQQCAwIBBAMCAQIBAgIFAQQCAAEAAgEAAAAEAwAAAgAAAQIAAQAEAAEAAAAAAAIBAAAAAQIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAAABAAIAAAABAAICAwACAAACAQABAAECAAIBAgABAAQAAwIAAAABAgEEAAMEAAABAAIEBQACAgEFBAAAAQACAgADAgAEAwIGAwAEAwQBBgQVChcOCAQEAwEGAwABAgIBBgUEAwIDBAECBgcAAgADBAECAQABBAMAAAICAwACAgMCBAECAQMCBAABAQAAAgEAAAACAAABAQICAQAAAQIAAAACAAAAAAAAAQIAAAECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQAAAgABAAIAAAABAAIAAQAAAgACAQAAAAIDAgIBAAAAAwQBBAEBAQICAAIAAAABAgABBAMBBgADAgMCAgEAAgADAAQBBAcEAgAAAgAAAAgFAAIAAREOFwEUDAACAQEAAAIAAQACAQAEAQIABQwBBwQBAAECAgMGAAMBAAIDBgAHBAAGAwAEBQQDAgYBAAMDBgEAAAAAAQQAAQAAAgAAAAAAAQIAAQACAAEAAAACAQAAAgECAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAABAAIAAAEAAAACAAAAAQIAAAEEAwACAAACBQACAAIBAAIAAAEAAQQABAEBAgMEAAIDAAAABAEAAQEEAAEAAgEBBAMEBQIEAgAAAAACAgADBgIVCgEXDR4MAAAEAAUEAQABAAACAwQAAgMACAMDBAMCAgABAQQAAAEEAwIBAgUEAgMCAQIBAgAGBQAAAAECAQICAgMAAgABAgIBAgECAAABAQQAAQECAAAAAAAAAAAAAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAAAAAAAAAAAAAECAAABAgAAAAECAAABAgAAAQABAgICAAEAAAECAgACAAEDAgAABAMCAAMBBAAAAAIEAQMAAQIAAQAEAQECAAAMCQgDBgUGAiEgCREREhAAAwQICQQDBAMCAgEAAQIGBwICAQMEAAQCBQMCBgEAAgEEAQEBAAAEBQICAAEBAAQFAAAGAQABAAQAAQACAAACAAMEAAEBAAACAgIBAAMAAAIAAAAAAQACAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAECAAAAAAECAAABAgACAwECAAAABAIGAgUHAgACBQICAgABAgECAQMIBQIEAAABAQUGAgIDAAYDAAEAAAAAAAIFBAMEAAYDBAQGCQgPERoACxMCGgACAAIBAAMABAEEAQMCAAABAgIBAgIBBAEFAAQABQgDAgIAAAEEAQECAQIDAAIAAQEAAgIEBQACAQAAAgACAAADAQAEAQIAAAABAgABAgAAAQIAAAECAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAAAAQAAAgAAAAABAAACAQAAAgEAAQICAAABBgQDAgUBAAACAQICAAMCAgEBAAQAAgIDAgECBQIBCAUEAwIAAAEAAwICAAMCBAAABwwDDAQFAx0GEgAHFwAeAAQBAwYJCAEAAQIAAgIBAwQGBwQBAgADAgACAAEBBAEBBAIHAgICAwACAQIBAAQFBAEBAgQBAAEBAgYDAAECAAACAQABAgAAAQAAAAAAAgECAQAAAgAAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAAAAAABAgAAAQIAAgEBAgAEBQIBAAACAAECAAECAAIAAAIDAAEEAAMEAAIBAAAAAAAEBQAAAAYAAwEAAgMBBAAAAwIEAwQHDgAEAgAFIRIIAg0HAhACAQECAgAAAAEAAgUEAAABBgEDBAIDBAMCAAABAQAEAgEAAAEAAgECAAECAgMDCAEBAAACAAAAAQICAQAAAQECBAABAAQBAQAAAQABAgAAAgAAAAAAAQACAQIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAABAAIAAAECAAIBAAIBAgABAQQAAQMBAAIEAAACAAQFAAICAAMAAAIBBAcBCAIDAQIAAgUGAAIDAQIBBAAAAwQBAQICAAUKAgYBAAUZEgMEBwEFCgIBAQIBBgADAwYDAgICAwIEBwAEAgEAAQICAwECAAICAAADAgEEAQAAAQICAQADBAECAAECAgIFAAAAAAABAgACAgEAAgEAAAAAAQACAAAAAAAAAQACAAECAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQAAAAIAAAECAAAAAAEDBgICAQABAgIBAwMCAQQEAQIAAQACAQQBAwMIAAEBAAAEAAABAAACAQQDAgABAQICAQACAgEDAAgBBwgACgMECwsMBQIHAgMEAAABBAEABAEBAgMEAAECAAIDAgEEAwIBAAIBAAACAAQDAAEAAgAABAMAAQAGAAMCAAECAQEAAAAAAAICAQACAQMCAgEAAAQDAAIBAgABAAAAAAACAAABAgECAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAgECAQACAAAAAgABAAAAAAEAAAEAAgQBAQQDBAEAAAEAAQQAAQQCAQIDBAMCAAADBAIBAgEAAgEDAgICAwAFCAIAAwQIAAQPAQABBgkAAQIAAQACBAUEAQECAAACAwICBQgABQQAAAUEAgECAAABAgABAQIAAAYFAQgDAAEIAwAAAQIBAAEBBAAAAgEABAEDAgEBAgAAAAQBAAAAAAAAAAAAAQAAAAIAAAECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAACAAAAAQIAAAEAAAACBAUCAQAEAQEAAgMCBAECAgMAAAACAAADAgMCBgUCAgQDAgIAAwABAAEGAQAAAQQAAQMCAgMEAwMGAgQDAQwBBA0BAwMKAwYLAwAEAAUEAAABAgMIAwMCAQQFCgMAAQQFAAECBAABBAEDAgEAAgEEAgUEAAABAQQAAwQAAQIAAQAEAwQBAAAAAwQAAQAAAgIBAAIBBAEDAgAAAQACAAAAAAECAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAEAAgACAQAAAgEBAAQAAQECAAIAAQICAQECAAAAAgMCAAABAgEAAAAEAQEABAADBgEBAAEBBgECAwAGAwIFAgAAAAIAAAMECA8GCgAEEQYJAQgBCAsFAgACBwAEAgMEAQICBQQCAQMGAAEBAQMIAAECAgUCAQIBAAQAAAIBAAABBAMCAwICAQIDBAAAAAECAwICAAEAAQIAAgACAAAAAAIBAAEAAQIAAAAAAAABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgACAQAAAAAAAAAAAAIAAAABAgMEAgABAgMEBQAEAgEAAAAEAgMBAQIBBAEBAAoJAgECBAMCAQgFAQEAAAIAAAAAAwQGCwoCAgENBgkCAgIIAwcEBwYBAAADBAICAwIDBgMAAAQBAAIFAAgBAwIDAgAAAAIDBgEAAAIBAAEAAQQHCAECAwACAgABAAEAAAQAAAABAAIAAAECAgAAAQAAAAECAQIAAQAAAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAECAAABAgACAwICAQAAAAIAAAECAQACAQAEAAABAgQBAQABAwQCAQEAAgAEAQAEBwoHAQICAwIBAAIEAwADBgIHDAEDAgkCBQAABAEMDQYHBgEAAQMGAAACAwQFAgAEAwICAQEEAgEDAgMCBAMAAgMCBAAFAgIBAAIBAgMCAgABAgECAgEBAgAAAgMCAgEAAgEAAAAAAAACAwAAAgECAQACAAAAAAAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAAEAAAAAAgEAAAACAgEAAAECAgMCBAADCAMBAQICAwIAAAIAAAADBAEBBAIDAAIDBAACAAMEAQADAAYFAgECAAABAgEIAQcIAwICDwYDBgUGDQgCAgABAQAEAgAAAwQFAgQBAAIDAgIAAQACAwEGAQICAwECAQAAAgEAAAABBAAAAAACAQIAAQEAAgAAAAABAQIAAAACAQQAAQEAAgAAAQAAAgECAAAAAAEAAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAQACAAABAgAAAAABAAAAAAICAwAAAAQAAAEEAQIAAQAAAQIAAAABAgMEBgUCAQEEAgcEAgACBQIEAAMEAAEDAQIEAwQBAQwDBwIDCAYVCAAAAQYRAA4DDgsEAQAEAQABAgAAAgABAgMCAQQAAwAAAAICAAMCAwIAAQIAAAEEAwYBAQAGAQABAgIBAQEAAgAAAQMCAAACAgECAAECAAECAQAAAgAAAAEAAAAAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQIAAAEAAAIBAAICAAEAAQAAAgECAAECAAQBAAABAAIAAQAAAQYBAQAGBQEKAwEFBgAAAwQCAAAAAQQAAwIAAgEFAAgFBgMCCgMDAQUIBA0AAgYBBA0ABAEIBwICAAMABAABAgADAgEEAwQBAAQDAgIFAAYBAQIBAAABAgAAAQIABgcEAQQBAAIBAAIBAQIAAAADAAAABAEBAgABAAAAAgAAAAIAAQAAAgAAAAAAAAABAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAgAAAQIAAAAAAAIAAAABAgECAAEBAAIBAQQCAQIAAwEEAAAAAgACAQABAAIBAAIEAQMCAAACAQQBAwIAAgIBAAACBAkABAIEBQYABAkBAQgBBQEACAUGBQkGAAEAAgIAAwAEAAMCBAEAAQQDBAMBAgIDAgABBAEAAAEABAECAQACAQIBAAIAAAEAAAIAAAAAAAICAwEBAgEEAAABAAEBAgAABAEBAgIAAAABAgAAAAEAAgABAgAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAABAAIAAQIAAAAAAAIAAQIBAgABAgEAAgECAQIBAQQAAgMAAgECAgABAQICAwICAwQDBgECAwgFAQAFBgIBBAIDBgEBAgMCDAIHAwECAAkACgMBAwAKCQQIGQ4AAQYBAQEAAgACAQACAgMEBQQBAAABBgMDCgcCAAACAAAAAAACAwQDBAcEAAQDAAIBAAAAAgIBAgAAAwIAAQAEAQAAAAABAQIBAAIAAgAAAAIBAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIAAAAAAAIAAAAAAQIAAQAAAgACAQMCAgAEAAEBAQQAAAEBBgABAAIFAAEGAgECAgEBAwECBAEABgEDBgEIAwEIAgcDAAACCwIIAAcAAgYDARAdDAACBgUAAwQBBQYAAAACAQIDBAAAAQIAAwEIAAEAAAEEAQABAgIBAAAAAQIAAQACAAAAAAABAgECAgAAAwIAAQAAAgIAAQAAAQECAgIBAgEAAQIBAgAAAQIBAgABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAQIAAAACAQAAAgABAAAAAgABBAEDAAACAgAEAwIAAwIAAAEEAAACAQMBAgYABQYDBAMAAQYAAwYEAwcIAgYABwQEAwcCAgEFAAQBAQAABgAHDhEIAAIBBAABAAEDBAMGAwQAAQACAAABBAEBAAACAAEAAAACAQQBAQQDAAQBAAAAAAABAAAAAgABAAIAAAIBAgABAQEEAgEAAAIBAwIEAQAAAQACAQIAAAECAAABAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIAAAAAAgEAAgACAQEAAAIBAAIBAAMGAAEAAAIAAgABAQACAQICAQIAAAUEAAACAgMEAQAAAgAACAcEAwIEBAQNCgcEBQQDAAMBBAMEAwAGAQUOBQABAAICAgEAAgEBAQQBAQQAAAABAgECAAEEAwIDBAEAAQICAAACAAMABAAAAQECAAECAAIDAAACAQIAAAIBAgEBAgEEAQAAAQAAAgAAAAECAAAAAAEAAgABAgABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIBAAAAAgAABAEBAAEABAIDAAEABgABAAMAAgQBAAIBAAAAAwQCAgABAwIBAgQBAAIBAQQDCAQBCQYABAQAChUIAQIAAAUEAQ0MAwMCCgMHAggEBQAAAAIAAAACAQEAAgIFBAACAwADBAEAAAYBAQACAAMEAwYAAQACAQEBBAECAAAAAAAAAAEBAgIBAAIAAAAAAAAAAQABAAIAAAIAAAEAAAICAQABAgAAAQIBAgAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQIAAQIAAAAAAAAAAAIBAAAAAgEBAgAAAAICAwIAAAIBAAQBAgMABAEDAgAEAQIBAwEEAgACAwIBAAIGAAMEAAAEBgEMFwQIAA0GAAMGDwYECQYSAxcQAwoRBAMAAgECAQIAAAAAAgMCAAADAAECBQgCAAIDBAEAAAEEAQACBQQBAgMCAAICAAECAQAAAQEEAgEDAAYBAQIAAgMAAAACAwQAAAABAgECAAAAAAAAAAECAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIBAgAAAAIBAQIBAAQAAQEAAAICAAEAAgACAAECAgAAAQAABAUBAAQAAAIDBQYCAAIAAAEEAwAAAA4DAwgCAgYRAAgFDwYMDw4JAgAHDgoFDxQLChMEAQAAAAEAAAIDBAEBAgACAwIBAAECCAIJAgACAQEGAQQBAQABAAAEAwQDBAQFAQIBAAACAgABAQECAgEAAAIAAgABAgABAQIBAAIAAAACAQIBAgEAAAAAAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAAABAgACAQAAAQIAAAACAQECAgABAAAABgMEAwIAAQIDBgEAAAMCAQIAAgADAgIAAgQBAAADBQQCFgEJBgMOBQsEAgsJBgwPDAUEBQAMAQsGAQoBDwIDAgECAgECAQECAAACAwAABgMDBgYBAgUDAgECAAIAAAAAAQIAAwQAAAIBAAEAAQIBAgICAQABAQIAAgIBAQAEBAMCAwAAAAAAAAAAAAAAAQIAAAECAQIBAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIBAgABAgABAAIAAAAAAAAAAAACAAEAAgIAAgMAAQACAAECAwQAAAgHAAIAAAMCAAIABgcGAAMBAggOBQAFAAwDCw4DCQ0ADAEABQQDBggAFxYZIgkLAgMAAAACAAIAAwYBBgEFAAAAAQIKAAkEAAMEAwIAAAABAQQDAgABAgQBAgADAQIBBAAAAgADAAECAAACAAABAgQBAAABAAIAAAAAAQIBAAAAAAECAAAAAQIBAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIAAAAAAQIAAQAAAgABAAICAQACAAAAAgECAwIBAAQBAAMAAgACBAEAAAABAQQAAAQBAwYCAgEDDAYFCAsCAgAHDAAFEREYDA0BAwoEAwYPHicgBQ0AAAABAgECAAAEAQEIBQECAgUBDAIFAwAGBQQDAAAAAgEDBgABAQIBBAIAAwEEAgMEAAABAAABAgEBAgIAAgEAAQAAAgIAAQAEAQECAQIBAAAAAAAAAQIAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAQIAAAECAAAAAAIAAQIBAAEGAgMAAAAAAAACAwIAAgECAgMAAQEEAAEEAAAAAQIBAgABCAMBBgQKAAsMAwYBAwQFAAkBDAsLDSACDwYJDAwREAEIGQ4ECwAAAAECAAIBAgQFAQIABAEECQYGBwAAAQYAAAEBAgACAQEABAEBAgUGAgEBAAIAAAMEAAEBAgIAAAAAAAACAQEAAwACBAAAAAAAAAAAAAABAgECAQIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAECAQIBAgAAAAECAAAAAAIBBAAAAwIAAAEAAgADAgIABAEAAwYFBAABAgMGAQECBAALBgQCAQIEAAoIEwgCCAcAAAIACQkMDQILHgMTCgsKCgMKDBkAAQgJAgABAQQBAQIAAgADAwQGAQEBCAEHAgQDAAgHBgEAAQEGAAMCAgMCAAIDAgAAAAACAwIAAAIBAAIBAAECAgEAAQAAAQACAgIAAQECAAEAAAIBAgECAQIAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAAAAAAAAQIAAAECAQIBAgICAQMCBAEBAAACAQIAAAIBAAEABgMEAQIBAwYAAwEEAgsECAABAggHDg4PCRIFAgMDCAcABwAJDhMiDQ0KBwgAEAIQKQ4DAAMAAgAABwQBBAAAAAAFBgIAAwYAAAMEAwABCgUAAgEAAQAEAQAAAQQAAQEBBgMAAAQBAQACAgABAAAAAAEGAQEAAAACAwACAAAAAAEBBAAAAAABAgECAQIAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAECAQIBAgAAAAACAAEAAAIAAgEDAgQBAQABBAIDAgIAAQIDAAQBAgACAAEDBAIBBQIGAwcGBgABBgIKAAAHBAIDBgsKBQADCQIIExoNBAAHAAEaAAYlCA4FAAIBAgAHBgIBAAIAAQMGAAMCBgEBAQICAgcGAQACAAEBAAIAAAIDAgIBAQACAQQBAAACAwQBAAAAAAAABAMBBAAAAQIBAwQBAAIAAQAAAAAAAAIBAgECAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAECAQIAAQIAAAAAAAQAAQAAAQACAgEDBAEEAwACAAACBAUCAgMEAQACAQMCBAAFAQgABQAABgIBDAYJCgcBDg8OCQQBBQMDBgkJGAUICQcFChQEDx8GEggAAQIAAAEGAAUAAgIAAQAAAQgBAQECAgICAwMEAQACAAEAAQIAAAAABAUCAgEAAAABBAEBCAcAAgIBAAIAAwACAQECAgIDAAIAAQIAAAAAAAAAAQIBAgECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAAECAAAAAAACAAACAAMEAAABAQQBAAEBAgIBBAABAAIAAQACAAECAwACAgIDBAABAQICAQQUABMKBw4FAwwBAwEDAQACDQEIDAQPAgsUBgIRHxYJGgIDAgICAAIAAwYFAQQBAQQABgMFBgECAQIABQIEAwIAAgMAAAIBBAECAQACAwIDAgAEAwIAAAAAAAIBAQQAAQAAAQIAAAQBAQECAAIBAAAAAQACAAAAAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAQIBAgAAAAABAgAAAAQAAgABAQIAAgABAQECAAEGAQEAAwICAAQDAAMKCwQKAQIAAQAFAgQHChQBDwUKDAsCCAAAFxAGAhMBAwYGBA0ODRQCABMNDBskBAMCBAACAwIAAAECAQQFAgICAAMABAEDAQYBAQoHAQIEAwAEAwACAgEBAgEAAgECAAACAAMEAQACAAEBAgIBAAAAAQIEAQEAAAAAAgQDAQECAAABAgAAAQIAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAECAQIAAAAAAAIAAQAAAQYAAQIAAAQDAQIFBgABAQICAQIFBgAAAQECAQYFAgQEAQMEAQEAAgcGFgQVCAEBFAcIAwElHA4EGQILCgEMDxgTDAIBEQAEFSAEAgADAgYDBwgDBAQDBAUBBgEBBAMCAwABCAMGBAkAAQQBAAIAAQICAQAAAQAEAAECAQACAwAEAAMEAgEFAAQAAgEAAQACAQAEAgABAAABAAECAQIAAAAAAQIAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAECAAAAAAABAgAAAgECAAECAAQFBAIAAgMDAgEAAgIBAQICAAECAAABAAADAAoDAAYJBAIDBgABAgUiBxcKBAcaBwgACSEUDAYRAwUDCgwJGhcKAwkPCAIFDgwEAAcCBgAHBgAAAgEBAQICAAECAwQCAQAAAQYFAAQFAAICBQQEAQIBBAUCBAMCAQAAAAECAAIBAgABBAUAAAICAQAAAQQAAgABAAEAAAAAAAECAAABAgAAAQIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAECAQIBAAIBAAIAAgEAAgABAgICBAMBAwEEAAQBAwIBAgIAAgEAAAECAwAEBgkGBg0GAgMBBAAWEQoOFwoKFxIMBAcBExAFAwQNCBUKFA0eCQkFBw8WERwNDAgFAwAGAQECAAEAAAAAAgIAAQEBBAQBAgUBBgUIAwAFBAIDAgQAAQACAQEEAQIBAQAAAgIBAAAAAQACAAACAAEAAAECBAAAAwABAAACAAEAAgAAAAABAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAECAQIAAAAAAQIAAAICAAEBBgABAQMCCAABAwEAAgAABAECBQAABAAAAAQBAAMIDQIGAgUCBCAZABITChIjJAkBBgQLAwMLDBUOHRgOBwYYEQ0PCSwfJA0CAAEIBQIBAAACAQAAAQICBAMAAAACAAECAwACAwQBBAMCAQACAwQBAgECAQIBAgIBAgAABQIEAQAAAAEEAwICAQAAAAIBAAAAAgABAQACAAAAAQIBAgABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgECAAAAAAAAAAACAgAAAgMEAQUAAAYGAwEDAAIBAAIGAQADBAECAAMBAgQCBQYBDQwCAAUODgkJCgAHFCk0BwkQAyccCRESEQMRKAQDDSYdCQkDGAcUAQEBAAACAQAGBwQCAAABBAMCAwQEAQECAQECAgABAAEIBQQFAAAAAQQBAQIEAQIDAQICBAADAAECAAAAAAAAAQACAAACAQMCAQIEAQAAAAACAQAAAQIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAEAAgIBAAIBAgIDAgEBAgAAAgAAAQACAQIBBAEEAwQGBQMEAgcCAAYHCBAXAgQAAgIECBMMAg8eGwYgERwTJzQhFQAEAQIUCAARDhcBBwYSAgYAAAMCAQICAAIDBAIBAAEGAwAAAAEABAMEAQQBAAEBAgEGAwQDAQAEAwABAAYDAgMCBAAAAAAAAwAAAAAAAAQDAAAEAQABAAMACAEBAgIBAAAAAAAAAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgECAAEAAgIBAAAAAAIBAQQAAAADAAIGAwABBAIAAQMAAAQEAAEAAwIEBwQDBgMCCgcAAQIUDwoJEQoKCxoLDxoCEhkHHh0hBAwBAhgAEh8EEQEEEAILCgUEAAACAwYDAgQFAgMCBAIDAQIEAwMEAwICAgIFAgEEBQQAAAEBBgEAAgAFBAAAAAAAAgEABAIFAAMCAgAAAAADCAAAAQEAAQAEAwQAAQAAAAIDAgECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAgAAAAAAAQIAAAIBAgQCAQMHCgYFAgQFAAIAAAUBBAIAAQQABQAIBwQCAQQABAEDAhgTCwgNDA4bGggpMA0YHQQGER0GGAEFCAwQHwAJAQAqFQ8BAAIAAgABAAAEAQEABQgAAQIBAAQCAwADAgIAAgMCAgEBAgEAAAACAAECAgEAAgEEAQEAAAMCAgACAgACAQEDAgIAAAABAgABBgUBAgAAAAAAAAABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQIAAAAAAAAAAAAAAAICAAABAQQAAQQCAAMBAAICAQMAAAQCAAMDBgoPBAEEAQgAAwQBBg4dCAcUBB0QFiEuBwAnGAETAQsqEwsIBBgdAgUHBywPBBsMCQIBAAIBAgABAAEAAgQDAgABAgIGCQICAQIBAQACAAEEAwEEAQECAAEEAAEEAQACAQECAAECBAIBAwIAAAEEAwAAAAIAAAIAAwECAQAAAgAAAAABAAIBAAACAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAgECAAAAAAAAAQQAAAAAAAAAAwECBAAAAgIBAQABCAUCAwAGAAAAAAAAAwMEAQgBAQAHDgIMBh0KAw4IFRU2JRgIDSEmCwcAAzArAw4HEh0GAwELDgIEJxAKAQQBBAMCAAIAAQEAAgACAwIAAAABCgcAAQQBAAECAgcCBgADAQQBAAEEAAEAAAIAAQIAAAACAAECAQECAgEAAAQAAQEABAMBAgECAQIBAgAAAAAAAQACAAECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAABAgABAAIAAAAAAAABAgICAQADAQIGAgEBAgAAAQACAAEAAgIAAwIAAAUDCgIABgcBCAsMBAEIDw4PCAQCDxwRBhofFzIbCQQIAAUSCQ8OEQQCAwsACgILBwwBBgEAAAMGAAEAAAAAAgABAQQFAAYAAwIBAQYBAQAIDQQEAAEAAAAAAQQAAQAEAQIAAAABAQACAgABAAACAwACAAAAAQICAAAAAQECAgABAQIAAAECAAECAAEAAgAAAAEAAgAAAQACAAAAAQIAAAABAAIAAAABAgAAAAABAgAAAAECAAABAAIAAQIAAAAAAQQBAAIAAwEAAgoAAQEBAgAAAgUGAAAAAQADBgMAAAUKAQEIBwYIBwIGBQgPHBsNHAAEDBUMGi0TOCMDAhQdDgwDFRAFAQUACwMMBAENBgQBAAADAAQCAQIDBgUEAQEEBQEKAQMAAgIDAgACAAIFAAICAgMAAgEBBAADBgADAAAAAAACAAEAAQACAAAAAgAAAAECAAEAAgADAgIBAQACAAEAAgECAAECAAABAAIAAAABAgAAAAECAAAAAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAACAAIBAAEBAwYKAgEDAwEEAAQEBQEDAAIAAgAEAwECBgALBAgDAAwDDgYPAQUKDQcMAAoMAQ0cLQAgGQMCDB0MChYlDggRAwMJCRgECBEFAgMEAQACAQIABAUIBQYHAgIDAgIBAwQCAQABAAIAAAECAgMCAAAAAQAAAAIEAQECAQAAAQQBAAAAAAIAAAIAAQEAAAACAAEAAAAAAAABAgABAgAAAAECAAEAAgAAAQIAAAAAAAAAAAAAAAAAAAAAAAIBAAACAAEAAAIAAQAAAgAAAQAAAgEAAAAAAQICAQICAQADAgUACggDAwACBQQEAwIABQACAwQBAgIAAwQEAQMCAwgDBAwUAh0EAxQlChALDBAEGwwlHAgXBQQKGRYBDhEGCg8AAwMPIAMBBwkCAwACAQQDAgIBBgUCBAUCAQICAQEAAgACAQMEAwABCAAHBAIAAQACAAAAAgEAAgAAAAECAwICAAAAAAEAAgADAAIABAMAAAABAgAAAAIBAAAAAAEAAgEAAgABAgAAAQIAAAAAAAACAQAAAgEAAgAAAQACAAEAAgAAAQIAAAABAAIAAAABAgEAAAAAAAAAAAAAAAADAgIGAAEAAAEAAgIBAQAAAgEBAAACAQICAQgDCgsBAAQCFgIFDQYJBBMAEgUEFAQDGw8sEw8FCAMHEgMCAgIGDwgBBBEcFwUECQAABAEHCAEABAEBAQQAAwQAAQAAAgMGBQIAAQIAAAMIAQMEAQIBAgECAAEAAAICAQABAgIAAQACAAABAAABAgEAAgACAgEBAAAAAAAAAgEBAgAAAAABAgABAgABAgAAAAACAQACAAEAAgABAAIBAgAAAAECAAAAAAAAAQIAAAAAAAAAAAAAAAEAAQIAAAIBAQICAQMCBgMCAAIBAgIAAQMCAQAEAAADBAIDAgQFCAMKAQUFDggCBxANCA8HCA8MCA8aDgUjAh4dBwUADwoMCgMABAQNBAgIBwEPCwQBAAIFBAECBAMEAwICAgcGAAEBAgAAAQIFBAIAAQIBAQYDAAIAAAECAAQBAQMCAgQFAgEABAEAAAAAAQIAAgABAQAABAAAAQICAAEAAQAAAAAAAAAAAAABAAIAAAAAAAAAAAAAAgEAAAIBAgAAAAABAgAAAgEAAgEAAgAAAQAAAAIBAAACAAEAAgEBAAAAAQIAAAADAgYCAQMCAAIAAAQBAQEAAgACAgADAgAEAQECDAUBAQAQDhEPFgcBBQIMIRgDCRgKBxEIBBsCCQENCg4BBgQBBgcACAoKGQMdCgIABAABAgMEAAMCBAAABwYCAwECAAEAAAECBAEDAgIAAgECAQECAwIEAAIBBQYBAAIBBAMABAEBAAACAQABAgAAAAICAwAAAAAAAgEAAAAAAAECAAAAAAAAAAECAAECAAACAQIBAgAAAAAAAAAAAAAAAgABAAIBAAIBAgAAAAAAAAAAAAAAAAABAAIDAQACAQIAAwAEBgQFAwECBAIBAQYBAwAEAwIGAAEFAgIIBQIWDQEDCBYBGQMSCQcCBAAXFgAPEBIDFRIJGwoLBQEQBhEIDgAEAgICDAQXAxcBAAACBAMAAQIAAwQGBQAAAgEAAAIBAAABAgECAgUCAgEBBAIBAAABAQIABAIBAQABCAMAAgEAAQECAAIBAgEBBAIDAAIAAQAAAQACAgAAAQIBAAECAAAAAAIBAAAAAgECAQACAQIAAAAAAAAAAAAAAgABAgAAAAAAAQIAAAAAAAABAgACAQAAAAACAQABAQACAQEBAgQCAgEHAgYAAgEABAQJAgAAAgMIAwUEBAoHBhADBwEECAETAxQEDwEGDB8OAgMCGAURDBkRBAwTBCAFGQgSBQgEDgcEAxEOEREFAAIAAAACAwIBBAIDAQQAAwYHBAAAAgEGBwIBAAAAAAEEAAECAQIDAgQDAgIBAAIBAgAAAAABAQACAgABAgECAgMBAgIBAgABAAIAAAECAQIAAQAAAAAAAAACAQIBAgEAAAACAAAAAAECAQIAAAIBAgAAAAAAAgAAAQAAAgABAgABAgEAAAAAAAAAAAAAAwIAAwEGBAECAQMABAABAgACAgACBQAAAQAEAAMKDgEBAAICChUKBhEHChQHCw8cCwQDAwIWCQ8IGwELGhcGJAElBhgHBgESBQERABQOIQEAAAECBAEBAAICAAIFBAAAAAMCAAIBAgEDBAEAAgECAAEEAwIAAAAAAAMCAAACAgECAAEBAgIBAQACAgAAAAEAAAECAQAEAAAAAAABAgEAAAACAQAAAAAAAgEAAAIBAgABAAACAQAAAgACAQIBAAIBAgECAgECAAAAAQIBAAIBAAIBAAIAAAECAQIBAAAABQAABAQAAAEAAQADAgICAQYBAgIBBQIBAgYAAw4ABgsGBgwCHQoAAQUHIhEHDxQBDAgZCAwDFwUFAw0aCQgaAiMFHgcACRADBBMFIBIFBwACBQIGBQIABAECAwACAgEAAAIBAQAEAQEAAgIBAQICAwIAAQEEAAAAAQEEAAAAAQQBAAAAAgECAQEEAgMCAQACAAEAAAICAQIDAAIAAAEAAgABAAAAAgABAgAAAAAAAAABAAACAAAAAgEAAAIAAAAAAgAAAgEAAAECAQIAAAACAQAAAQIBAgECAQIBAAABAwICAgIBAQEBBAMCBAIDBAIBAQIBAgYCBAAFBAAEAQIOCg8JCQIABAsWAwUNIhkKCgcCBAsREwgPAg4EHAADDRUgBQANCgcGCQMkDAIAAQQABQYBAAIBAAEBDAcCAQEIAQEAAAIBAgMCAAIBAQIBAgIBAwQAAwIAAAQBAAAAAAAEAwEEAgAAAQACAAEAAgIABQICAAEAAQIAAAABAgABAAIAAQAAAAIBAgEAAgAAAAAAAAECAAIDAgAAAgAAAAAAAgAAAAAAAgEAAAAAAAACAQECAQIAAAAAAQIAAAMBAgQBAQAAAQQBAAIAAQAABAIDAgIIAgIIBgsJBAQHAxoDCQEPEA8SExwDBwUWHwYQAgABDwMRBQEBAw4oDQsAFxgGAxEMBQAEBSQEAQoAAgABAAIBAAAAAAEKBQAAAQQBAgECAgEAAwIAAgIFAgAABAEBAQQFAgIBBAEBAgACAQICAwICAAIFAAACAQACAgIAAAEBAAAAAQACAAIBAQIBAgAAAAABAQIBAgIAAAACAgEBAgEAAQAAAgAAAgACAAAAAAAAAAAAAgEAAgEAAAACAAECAAEAAAECAAABAAAAAAEBAgAEAAMAAgECAAEEBAECDAEACgwFDw0OBhMBDg4HEQUYAQMHDAADAQ4dChYJAwkRDAMLEhELDCALDQIJDAIAEQYBAggFJAQJCgABAgQHCAEBAgAAAgADAgAEAQMCBAMAAQQAAQAEBQAGAQMCAAAAAAECAAAEAQEAAAIBAgMCBAABBAMBAAIAAQAEAAEAAgMAAAACAgAAAwIAAAABAgAAAQAAAQIAAgABAgIAAgEBAAABAAIAAgEAAAACAAAAAAAAAgQBAAAAAAABAAIEAQEAAAABAAEAAAIAAAIDAwIAAAICAQADAAYABwQCBgwGCwgMBAsJBRIBDwMAIBUJCQwSFRAFAgkKCg8DEAcIHwUOBgQOGw0MFAMJBwAEBAIPBQQBCAQaBAsEBAMAAgMGAwAEBQQAAQICAQIBAQIAAAMCAgICAwEBAgICAQAAAAABAgUEAgIAAAMEAQIBAQQCAAEDBAMAAgIDAgAAAQICAAECAAAAAgEAAAIBAAAAAgABAAEAAAIBAgIAAgABAAIAAQAAAAABAAEEAQACAQIAAAIAAgACAQEAAAIAAQACAQIAAAEAAAAAAQIAAAABAwACAgMEAQMCBAQFBQQMEAEBBgwLDQAFCgQHBwISDwUBAgoPEAsIAQQGAwUICQYfBAgUBAAPDRIIAAEVBgICAQkJAAAGChgJBAQGAwECAQQDBAADBAADAAIAAAQDAQAEBQQBAgQDAQEEAwQAAgIABQACAwQAAgACAwIDAgABCAUCAQEEAAECAAABAAECAgIAAQAAAAIBAAIAAQAAAAECAAIAAAICAQEAAAIAAQAAAAACAAABAQECAgECAQACAQIBAgIAAgEAAQACAgAAAQAAAAIAAAABAAEAAgABAgAFAAIAAAAAAAAABAQHAg4MCAABCA8RBwMEEAYNCAAACwEOAwkDBAQICwoACQwDCw8ADAoFBAUBFAMCABUEAQYFCQMJBAoGHBcUBgIAAAMGAAABAQAEAgMDBAIDAAACAAIDAgIBAQQBAwQBAgAABgMBAAIAAQIBAgIDAgMAAgICAQEBAAQCAAEAAAIBAQACAAACAwICAwAEAgEAAQIBAAACAAECAgAAAAEAAAEAAgIAAAAAAgMDBAIAAQAAAQACAQIAAgABAAACAAACAAEBAAIBAgEAAAIAAAIAAAEAAQADBAABAAAAAAQEAgADAgwOAwUBDAkXBQEWCBEIAgQFDQwIDwsWBAQNCgIVHgsXCwIUBQcGBgciDwYDEwQHBgAPAAcIAA4GCRQOAAIBAgoLBAMACAEBAQQAAQMAAAQBAgADBAUBDgcFCAADAQQCAgEABAEAAQEGAQEBBgEBBgUBAgMGAAEAAAACAwACAgEAAAACAQICAwQAAAACAQEAAgAAAAADAAIAAQAAAAIAAgACAAEAAgAAAAEBAAIBAAIAAAEAAAICAAIEAAMBAAIAAQABAAAAAgAAAgIBAAADAQIBAgIDAgICBAAACgcTDBYIBxUgHCcZCSgDHQYKEgEhDiwpExYkGwUAJCUmFykJBSAVCgIQFzYVAgUXCAICAhUHAQUKKD0gHgMAAAEECAcEAwAEBQIEAAUCAQIAAgECAAABBAUCAwYFAgIEAwAIAQEAAAEBBAEBBAMGAAACBwACAgAAAwIAAgQHAQICAwMIBAEAAgACAwAAAAABAgAAAAAAAwAAAgECBAEBAAIAAAIAAgACBAMDAQABAAIAAQYAAgMBAgIBAQQCAAEAAAACAQMCAgAAAgIDAAACBQIAAAIDAgMCBgYGBhADBw0PCiYEDQABFwIFEAYRIQQoAgcRKAQrAQ4HBhASHRwHIwQbAQsoCxgLIAkJEQQABAQFBwsODRQWSzoKHQAFBgoHBAEGBwABBgAAAQIDAQgJBgMBBgMEAgUACgUCAgMBAgEGAwAEAAABAQEGAwEAAgAAAQAGAQAEAQEBAgABAQICAAABBAEBAAIBAgQBAQACAAEBAgACAAEBAAABAgACAAIAAQIAAAABAAEAAAEAAgACAwIAAgABBAIBAQIAAAABBAAAAAEAAAEAAAIABAEDAgIDAQgIDwcSEAQGCgkHExUDFhwiKRUKCQsEKgAjAwgYCRk8Ai0JAygRFAgJCBAnKwEHBxwHDBYMAhEAAQcFBwAUDSABBB8FCgENAAAEAAADBAQHAgYABwEGAgUCAgAABQIEAAABAAAEAQUAAgIBBAACAAQDAAMAAAEGAAQBBQAEAAMEAAIDBAIFAgAAAQACAAIAAAMCAQIAAgIDBAAAAwEABAIBAQEAAAABAgQAAQQAAQIBAwIAAQAAAAEBBAIDAQACAAYAAgADAwACAAIABAECAAECAAMAAgADAwQCAAIFAgwBCxYSBgIPAwkNCwMJEhwEERgfExdCFAkdFAobDAwSGQMIBAARLAEJAhEzAQIFBgEEFhoCGQQHABEBEhYPFgQRFTI9BgECBgEAAwIEAQEBBwwBBAMBAgMACAAFAQICAQYFAAECAwIABAAAAQYAAQABBQYCAAABAgUGAQIBAgIFBAQDBAMCAAMAAwYBAQICAAMCAAIDBAIBAAIAAAMAAAABAgIAAgADAAQAAQIAAQEAAAECAAIAAQIAAwAAAAEGBAADAQAAAQAEAgAFAgEAAAICAAMCAQEEAAIAAgQGAgQCBwAWBgEJBhMNAgkDEAMQIB8pCRRABwkGAw8VFBQFFyAFExgOEwcRBwUfFhIXAgoIHgcdBgIHFwoaBA4ECB8TRlcKCgICAgIHCAEJCgcBBgYAAQEABAEAAwACAgEABAMDAgEEAwACAgAEAQcCBAIDAQIOAA8ABgAEAQEEBQQAAAADBgEDAgEEAQEAAAIDBAIAAwEABgAAAQIAAAMAAgIFAgYAAQEBAQACAAIAAgABAAEAAQACAAMBAAICAgEDAAAEBAIAAAABAwEBAAAEAAIAAAAABAICAQIICBADCxkbGAwCIA0JCRAFCAEVBAgKHhkzABwgBQAMADsGOgIdCAgNGAgEIS0LBgkWGhUMEAIJBBUCFBUbDB4IFAUXAQMmNwUYAQYEAAEAAQMEAwYEBgcFAQQCAwIFBgYDAwIAAAECAAABAAYBAQQDAQAABAEBBgEAAgEEAAUAAAIEAQMCAgICAwEBAAIBAQIEAAIAAAUABAAAAgEAAgIAAAECAQEBAQACAgEAAAABAAIBAgAAAAECAAABAAAAAQMAAgABAgQCBAIBAAMDAQAEBAACAQICAwACBAIEBgYGBQAIDwkRCxgECgMABAIEBBkYCg4GCycdBCYIDgkKNxNOEgcZBRoMERgpKxkaABEsCQYODBMVAAYMDiMIEgQWCyEGCCAtDxQEAAIFBAEAAgIABw4HAAECBAcBAAQCBgsABgUIAgADAQIDAAgAAwAGCQQAAgEDBgEEAAMAAAIAAgECAQEBBAADAgAAAAECAAIAAAEBBAICAAMCAAABAQACAAAAAgEAAQACAgECAQACAQQBAgEEAgMBAQADAQAABgIAAQEEAgIBAQABAQECBAQAAAMBAQQGAAYIAAMEAgwBBAoJHRkBDg8QBRAOARAHAAQKBBAZCysCEjATGgsXJSIqFQcFGg0WDx0PKyAJCyoABAckGR0EBhgUEQEHGAANEwQEHhEfAwIBAgIAAQEACAIDBQEEBAUCAgEAAgIFBAEAAAQGAQUAAAABAAQBAAIAAgMCAQAAAQICAgECAQABAgECAQIFAAQEAwIBAAQAAwACAgMGAgMBAQEAAQECAAAEAQAAAgACAAEAAgEAAgAEAAQFAAMDAAQCAQAEBAEDAAAAAwQAAwAAAgEABAYEAwEAAgABBwQODgMCBgUHCAQFAQEJBwgRCgQNCAMaFAAGBQYPAhIbKwcQARQQDBgvBSwFGw4HJyoHDQAhAg4VARoMDxoLGwwAJBQVCA0YCw0DBgkQBBsJBAIDAgACBQQBBAEFAgQCAAAAAgMAAAUGAgEEBQQBBAMFCgABAgMEAwAAAAAEAgUBAgACAQIBAgIBAAIAAQIAAAAGAwcEAQIAAgABAgAAAQACAgIBAAABAQABAAACAgEAAAMBAAIEAgECAwIAAAIBAAAEBAUAAAEBAgIEBwICAQADAAYGBAEBAgQAAgUHCRIIBAYEAQENAgoPCgABAAkIFAsTAwEFBAYSEgEEERQdIREHKi4MAy8DOAQvJAI/CgAOARMPJB8fIAIGKBcJCAUYFhUKDxQHBwYJExYWIQQEAQADBAEGAQEEAAMAAgACAQAAAQQAAAMABgABAQMCAAABBgYABQIEBQEAAAAGBQQDAgADAQgBAgACAwYCAwECAwABAQEEAAAAAgEGAQMAAgYAAgIAAwAAAwAAAgEBAQIEAQABAAEBBAABAgQEAAIDBgADAAUIBAIAAAIABQMDBQECBgQKAgICAQIACAALEQIKFAgLBQcAAwkEBgQCBQIHEA8FExsEABQiJhEIAxcxBAcOHjIHFSkeGAcIIkcPBBYECQIiJR8BDCwGFQoXEAgMCQoVCAUEDBcHHgEKDQIBBAAABQIEAQIKCQEEAwQFAQYGBQIFAQoBAAEAAQMGBAQACQIGAwACAAUCAgAEAQABAAIDAQACAgACAgEBAQQAAAACAQECAQQDAAIAAgIAAQABAAEAAgIBAgAAAAEAAgEEAAIFBQEABAgEBAMAAAIFAAQCAgUGDA4CAQcHBwkDCAYACAwIAQkABgIJAAENAgYICgYLBQMJBQUECQUSAAEKBRMfAhAFBxIuEgIhABkZDhsDNiwCMwUeFAcmA0sLGAAKIAMHIwcoDCUPDhMQJAMHBBcGBwYGDQwEBgUCAQQCAwQBAQYFBAEBBgEBBAUABgQFAwIEAAIBAgIHAgAIBgcHBgMIBwQAAQAABAUCAAEAAAABCgUBAgQDAQoAAwADAAABAAEEAAYBAwQEAQECAQECAAIBAQQBAgAAAQIBAgAAAAEAAAEABgABBAABAgQCAgYEAAEEABACAgcPCwUEBgoIAwMGCAICAwUJAw8DFAMOAAMFBQMNBQwCIQQSIBMWFR8XBA4LATQWABEHGisZDQMOPB4lDwQqBQICJx0aDiYAEQMSCQgnCxkFIh4EAgQRIxQJBwgRLAMiMRQCBAUDAAoBAwQAAAcGAAIAAgAEBwQBBAMHBgYCBAINBAoICQECAwECAgUCAgAHAgIDBgACAAMCAQEEBwQIAwADAgQBAQECAQUBBggBAAACAAMCBAEEAQECAQMBAgECAAACAgABBgQEAgMHAAAGDgYABAYEAAcCAQcAAwgFCQEAAAkEDggBBgICAAMFAAELAQENAAImCgcPGQMKDgYLERcQNiYRETcTAAQMDBQBCQI6JzkHIAsBQAIhBgYcIQgbGwYkIgcHECAVJSEHEwwuHCUSFC8hGgcLGA9MKyQZBgIAAAQDAgMCBAcIAwIBAgAIAA0GBAQFAgUBBAQMBA0CDgUFDgkBBwoBAwEFBAABAgMGAQQDAQMEAAEGAgADAAECAgMCAQEEAwcECAQDAAAABAQABQECAgEAAgIAAAMBAAQAAAEACAoEAgMHAwQKFAwIBAULDwkCAwcICw0HAAYIDg4EBgQBAQgGDQMBBQsDFQYABhQiBQklBQYOGgItDQwuGAMPC0EGCAoBEgsWDxwYLQ8YBg0CNh0CBxApAg8NFSQuAhMEESQrHwUPEjYSFwkiKTUgCAsSAUQjCA4RAgIEAQAFAgYFAQICAgMCAwAIAwECBAEBCgEHCggUAgkFAQABBwEDBgMCAwYBAAUHBgECAwgAAwIAAgQBAQQBAAAAAwECBAQCAwsDAgACBAYBAwAGAgABAAAAAAQCAgAGAwACAAIEBAQCAAkJCQAKFAwAAAcDAQcBAg8TAwoEAg4YAgIGAwMEAgAQExsPBgEEAgwAAAgOHwQHAQkYJAknDRoeJAkhFTcQEAQKAQQWERwFFhcICwYBICErGiUDGhUpHhwECxkBFAULBAoEGi4BOxwlEwQmFwABQBkUARcEAQYFAAYDBAcEAQUGBgEBAAAAAAYJBAQGBQAIChISBREFAQULAQQEAQUEBgcBBAMDCQoCAAADAAYCAQECAQIEAwMIBQIBAgQDAwMAAgEEBAIDAAYABQACBgICAQQCAQEEAgABBgQAAQgGAQcNDQEMDhICBQYDBQYEFwUCBQkDAgsCBAIMDgwQABEIAw8FCQMICAAVAAwKCgIRAw0MKAgdCxYQDgMhLxMABhYkAwAEBgYbLgwoLxsMGy0BBwUoDSMcDwoEGxAdHhoEIhEMHAwfCzcSACQXFxQkGxAQFQABAAIGAQgLAgMIAwIGBQACBAYBBwAMAAICDxIIBBgUHQAEEw0TFAECAgULBAgHBAMFBAACAwIABAMABgEAAAIEAQAGBQMBAAYBAQADAgQCAQMAAAAGCAIECAAAAQAICAQFCwEAAAIMBw8LAAgKAwUIBAAGAQEEAgsGBAcXAwIJDwsBAQoQCgIKCgQKGBEFGRsAAwYAChQSEwALAwocEBcHBAwGCgERMRMAFCgKAAwIDDkQFhoRBR8VEREAASYQFQUXDwUWGRoGSiAjCAoZJiMFKwsEEiIXCC8KECwGAgoPBAYFBgUGAwEBBAECAgAACAMHEAwHBgUPFgoJMAkNFAcjDwoBBwwCCAcLAAQFBgUHAgIAAgEAAgIDAgACCAMAAgAGAgcFBAAFAwQCAQECBgACAAoICAMAAAEAAQAHCQAGDAAEBgkJCwICBgYFAAkHCggKCgQFCAoHBQgFDRcFDRcRAQAAEBYSDBwEAwEJGQUKBQkSEAMSDRMCBRgeAxkPGAASGgMnTQAYNAIAGyQaDScGEhAdFR8ADwcGIhoRMQIVDgEYFBY8NxdACBMICxURDQMPSgUPLwckJhQGAAIDCQgBAQoDAwACAgAAAAUMCQgQAwQEDQMODAMcBAEDCQ0ZCgMKAwAKCQkCBAUCAwMEAgEFAgEEAQICBgAGAwMGBAgABwECBAUFAAACAgEAAgEMCAMDAgQGAAECCAMNAwoEAgULAQcGAAUECQQBAQYOFAgGBggPGQUKCAQBBQ0PFRUZARgGCA4QBhAWCRkNFRIIBAQKAAwCBx8GCgwiCRUGCAYIHgU5NwtOBQERJgAELwkINhUbHQoNAwEGJghLBQ8UHlQROkszBlYVBQIHKQIPEhUiBx4ZJRooEgACAgIFAgAEAwgJGiUQBAEABgEADgICCwYACwoYCSQYCDEbEhkMAgEEAgMDAAUHAAICDQgCAwEBAAMECAEABgICAgAGAAUBAAYABAECCAQHBwMDDAoABgQGBAIDAAIBDAwBDwcPBQEADAYTBQcAChIDAQEGDAMHDQcHAgQCDBAGBRELBQ8bCiAHBRQIBgwAChMfGwgFAxQUBhQAIQMTAiQQDA0mCwgGAh0VAhMUCiMALhwCQxEMIgcLAAARHwEgHA9BBhYoKiEeMwkaKAMhGhExAAoPEyIOGBhNBRgwAgIDBAEDBAIFCAAADwwKAwEKBQkUBAIDBAcRKAAHACIdCw4IAAoTAwcACAYLBwMCAAALAAQEAwEBAAYAAgEAAwoGAgQGAgcEBwoKBAMBDAMNAwMLBwIIEBgGBAgDAQQEAgsFDQoBAAgHEQQCAQkBBQkBBAgcAgMZEQEGCA4QBgYBCw0VBwMNCwgKFiQACQwAABszAxQHAhYgBgkHMRUGEgoIGBQgAwgdEjMsHQIKHxU4KAQTLQYiEQIHHA0fMRIWDj9CAh4LFxsSEhEUAQIHESUCIBUHDhQYFi0zEDQCAgMCAAIFDAIAAwUMGQ4ECAMCDxYBBggFBQsKGAQVAiQbECciCAcFCwEGFA0LAwAAAwMNBggIBQcIAwIMAQkDBAAECggMCAUBAwQEBwMIBgUBCQ8JCAoDBxQOCAgCBQMBAAMCAAYACwkDDgIJAA0VCAgCAAcQAQIDBAYFAQMDAgAMAQkFBgkLCwcFCComDAEFCSEpBwgKMBIHCAEXLSUPGgoFFjoWCQ0BGxEQOhcZCwYqAyANDQENBw4KCjUvGgMGFEwNBEkeGSgBFQoQDzMICxIDFxgPKA4EDEcaCgIJCAQAAQIBCgADAxAfDgIDFAMJEAIFDAUHAAUIHBUOGhEAERYUCikKAgUBABUIAQUDDBUECAUGAgEABAIAAAkBAQAEEg4UAgkLAwYCCAcBAAsHAwUDBAQGDQkKHhQCCwsFAAgKCgMTDwEEBQUICAEBAQEEAwQKBgUBAgAJEQsBCAQIDgQLGR8EBgkFCCogGgoHAh0jDwEGJCICBhUVJR8HAAIKHjILAAIDLygOIB0AHSASFg8pGwYEGRYiORUKFRBKGgQDSzgRHAcTBBIPLwQFEgY1LBUWCigDKw4MBAcKAQQBAwIIDBECARQtFhAEBBMBCBAECQMIARMiEQYUFAkcDwMcDxcEAw8EBRILCwIRBAACAgQAAQwDCQIBAAMUBQkOCggQBgkFDwQICQcGAwkFBAIDBgEECAQADAQLBwIBAwIBAwICAw8DCAQICgEFBwkKAAALBAoNBwYEBgoICggBFR0ZDwkCAAcLCCwsGhQAFSUJAwsILhYDEBMPKxEPFwoGHBAeARIhDzYCAS82EQQvEwcRCBIRIA4ZEQkJFlIECA0hHg0PEA0PHCUNARINDBUcDwAcLhcKRSoMAAUDAAEGAwIIBgMFEisaEAYLCQcUBAkEEgcRDxIGBwwQBBoVHAckCTUDBgwGBwsFBwEHAwYOAwYCAAUDBAMDEBALCwUICAAIGgMAAxMHBA0AAwsVDxAMAQIGCAIOEAICAAQACwUFCwQCBQQIAQMACAMHAw0ABwMGAAIIDBQUCAEFBAcHBREPFQsPCwoMASA0DAcBBB0RCwAsGAABFAEhDAsjKQkUIhYgGQ0VLgISQwMFIxgHExsWEAENGkQpQzAeCBwEHxQPAw8OBiUSFwkEAgIADhEEEToEDhxZBwQIDQIGAwEACgAKAg4DFxIBAhEBHAsDDgcACRcABQQFCjAQBwAEFBIIESECDxoUHQkLAw0IBgYBDAoBAAgACwcCCB4LLQAaEgQFBAQQAgsZEQcFAgEFDwgMAwICBAcDFAYEBAgECQkFCwMMCAcFAwIDAQoQAg8HAwcADB4MBAgEBwAFAwgBDQcFDQ0DAQgFAQYgDA4FDRkVAgs6LAYDBwg1Ig8tHwo+EiUQJQMeQB8lMwcQGAkdCQMPDgUJQg0QMAolARw3KBEUGwUaAB8DCwEEAQQKEwUiHB0gFD8bBAACBQEEBgEKBQYGCgwLBQsIEwwMBwIQDREMFQkRAQYUMBoUEQcBGgIIBBsRBwgSDwMZDwoIAggDBgIGBhMPBg4KGAEZEQMMFhAEAAIFCwcCCAMPAwcRCQIOBgUJARQQDAoGCw8NBwkEBgYGAgkJBQQEBgQBBgQKCgQUAQYGAhMNCwcIAAQdBgcLCAoCEQ4IAxoQDA4BHRUdCQAQGhwSBhUhEhQpJQgmGBMACisiCSYpLQ4CAhUHIQAcEwAITDwRBS8RFh80GygFOS4SNQ0EGxwCDBMaCQskERoDBTMGCwoEBQMGAQIBDAgEAB0EHAkCDgsFARYJGSIlDwIKAAweEggOTSQUJAwDDx0EDBAjAAsVAAoICAkAAQgLCwQKCggJGAodGwkeHgYCFQAKAQIEEgYTHQ0LBwcKCAoBEQcWHg4CBxEPBAIIDAwIARURBwgKAwgEAQEMDAgECAYPHQ0EBAMAABwhEwMBCgAAAA0BFigQFAQAGw0BIwMWGBoNAgIUDR8dDwgiEhcbCiU+AxYZARUAAgIjHhQfCwxEDAY3Bh8WDTIJAy0LNAsVBQUNDRYIJkoVWzIPBAUQNwAGAwMIAwEICQoMCwIMABUUAQUJEgYHBgwRFBUKAwcBBSAsDQkpIyY+AQwdHBcCBQARHRgAGhMQCQUGBAkVBxAFDQYGDgcCARUCHCAAAwsCBA0JCAYEExsHBAsJDQMKDggOFgwGAgIJAwYUDgEJCBkFAAEFAwwSBgMKCgALDRsLAgMJBwcDCAQCCBIDBQITDQcfBBwUHBQaDAsJDQMEDhIEDQIBKD8lKgICBScDLgYJBg4dDAMEBBITHAoXGwYYAC8QCwUiHAULKRUYEBMHCxMNDBx4FT8VGyYQCRI3BgcIBQAIBwgAAgUMAQ0UAgoTBh8aBggPEAIACQEYBRUeAgEiKw41DBRCEQYhIAEDAz8VOjAVAA4GFQYNBwMJCwIDBhAADgsBDwMKAhQGDREHAhQCAAUHEQUDBQUACgUBAxMDIBIODg4ICAYECg4ACSsTCwYKAAAeEgMNCxEVBRAFBwIHGwQOFhIADwEGCwcNEQ8JBwMKKBoMCwQMCgoBFgYMEQYbFAkKGw8QFC0iFgQTDAcOAhMBBAQAExcOAxofBzAKNzgMBUMBDAoACwsBExEQRhI3GSQnCioAHiUKAQMACQoAAgAFCAACAAoZFgEEEQIECAkOHgcbDwwsGx8HDjIsHTcMABYeBxwLCVkaFwo0EhwQIwQTBwILCgohERIEBQ4MCAUFFwMEEgEJCggSAg8JAg4EExkJEA4RCAMLBwcJFhwSCAQIBwECBQcIDBMABgcJFAoAAQ8XEwsIDAEJCwIQCRAQCAARCwALCwYNBQ8DBwsHGBACBQ4AAwYGGgYmJAgPACkBCRQOHx4ACBcJHBUOHgkTCi0NCUAGFzc0EgEdNBUQPSAJAQARBgoBEQZGQR8ODhhRNiYIDQACAQgFAAgABwAEAgcEDgMEBA8DBBUaCRwGAwQPBRAkRyMHKkI5DAUEFhQaBwQ9Ii8YOCENHiQACRENAg0CCQUPBwcMCgYAAwIFAQwGCwwIBgUNEhYGFxUTAg4KAwIJAAgKAQcHBgwWDAECAQMACQQDBgsPAAgHCQsfIwQEAAADEAAGBgoYEgoGDBkTEwkBBwQHBQAGCAAPAQIIAgMDDQYMBAIePCwlIQUGBBYENzIuJREPOQo6BAYbKQMuHgpDBUAEDQQGKQggHQUKFQUGBwEwHAY9NRQoLmcEMhACBQoBBAoLAQIDBAECChYZCQwHHB0jAgkaDhQWDwMEAxQQMRsCGhIHAgoYAgoBByMvDiFQEAYNHA4HBhEJBwkEBhcrBAEGCgYKCgkLAgQwCAAJDRUHAgAKCAQFCwkDAAAEEhYIBwIAAhASCAAFBAAVAwYCBQcPFSEVBQAMBwEABAoHAgQAHiIKEAoHEyEZDRAJBBocEAUUGyMRCQAAEQsBBgYKDAQYLg47Bgg0CQQ9BhgKKyEFDyI+GSUQLB4VASkSJBAbAAkdAAkMHAsJCxANDiRISyUBBBAuG184EhAJDAIEAwABAwwFBAYFEQwDGAYBCUEWCQIFOAYOJwIELCQCESkXBSoWFQMWAhxJBBgfGi0eBQcWMAQCAgsEAQYHBycnBwANBhAOCA8BFAgOBAAHFgYFEBIKCxMdDwoCCSQWFQQSCQ0ICBAIBAIJAAYKCRMTEREZEQ0HDAwHBQIABQMOFCYmJBANJScQBA0WFAwFBAgCABUBAQkZJScSDBAKBxMLCRQQEAUCJhALFzcLAxQPAgUNKA4AFCwYExEEFwIwDR8CHQYJFygoDw0LEwwKMgRhDRwOKAEsaRoULAECCAMAAQAQBwEDBgALExYKEgALLQgNBgQSACwPFzAAEhMMFxMKBgcJGx4+J1EcNA4yRwADCwgYHgYGAg0DBBYFARk/HwoCAQAKEAEZBSYkEgYBCggBCAoKCw8fJQk6ExsQBgkAAAACAAgGBAYFAgsHEQ8LBQgCBQcLDQQKBAAKGhYeIg4XGSEJBAgFEgQTAAwEAQAgCgAIFAwXIxMKCBgYBSUbEwkoDgUsAiMxCzMJAB4KBQocGAMuGAAtHAAKAyUZDwsRDAkWJDYbEwQlBjIWIzcbBCgeHVwdSxQiAgMEAgAEAgMABQwDBAIMHwQQGhZFHQ4KCxEQLBYxBRAaGhEKBwgzOQoWBxgwBxEPEBEyCgEKQQM6NAUXBQgGEQIGBgQREwQAFQkBBQ4KBg4UEAYLCwUCFBICDw8RDy0HAwkLCAoKAwcBAQAKCgIBDQEGAQUDAwYCBQ0OHBISDgEEEgoFEw8XBQIEAAoFCwcACgIEEBYMIBATBAAFIwQQAh4UFS0PGAUMAQcMIQcDKS8DCBgIGAkGUBQBEwkWKxAWNSUAEx0IGhMCdhxBBws6Kg1hDhsYBgIEKihPAgYIDQYBAgYCAgUCAAABCBw/ACQOGB8jCxEAAxoYOClHACYWAyYCCgdBEwoXIhA2OyoJFwYOJgoOPRUeJgwAAQAGBwMQChEdHRMUFgoAEQUQBwUEAQQOCgcFBhAQBg8fJRUFBAYAAgQKBAkCAgUNAQQEBAgGAQcACAYADBoOAgcJBwoQBAEDBxEJBQMIFAoFDAMjGwYKDwQaGhQgAg0PIQQEBAwBBBobBQwUFR8LBg0EJyEMBxAeAR8YRAwHGi8XCAoRFxcLHh8AGkgqIyUnThAaRR0ENAcxOBsTOhMAFQEHFgUEAAAJCAIDAAUCKDkGEgUuDA81HQMIGAIiLm8NFQwiDjQQFh9JJygGNiQTAyEIEREUFhAkIw8MJAgQCQcIFBULCAATJRkBChoaBA0NBQ0MCgYEAhELEBgMFAgbJxcHAQMDAgACCgACAgADBgICBAQBBgELAxAUBwsDAQQCDgQOAhUTAAsDECAiHBgJCRMhMxsDBxkEICIqCAgRKQIBFDgYJQMvFQ4EAxACDhACMzUBARQFGQYiAhgLEQQSEh4LCwo0EUU2LDMdBw9cGD0rDAdINQASDxESLikFAggNDgECAAMKBQkKBAkUGyUIGEQMIRgjMwgWARBENYEBFgAeJT5QDAwvKQwUCQgKOxYoBzUjBBYGIAEFBjQSDgkCDAQDChMHDgsfFxUCDg4YDQgJBwIIBAEBAAwOBAcBCQkPEQcCAQEBAAQKBgYIBAMFDQcGCAAABggACQ0NAwoyFAYNFQsTAhQQDgQEDhIQAQUPCQAKJS0zDgUwLgEDHAsZFyoiFTEdAwsBBhAwFg0GCBNjEBAfASQRCSYmTwlQEgcKHCALDQAsB1kVByBMGR0hEBQOBxEZIBcdFhQsBA4fEgIABAEHEAAHAAIIEFkINhAmGQwNCj8ECEIaIFNRBysUHEY2FARZIQ4qAgENQgQFRx8NAxkNBwwBEhgqPBoHBhwRBAIFAhARIRUjAR4mAAMACQkABAgCBwkLBwIGAgMDBgADCQUDAgEGEAQBBgoABQELBggDCwcHAw4ODAMMDgcJARELARYaEAgLHQQKFggNIQAqBxM7BAUeJAEJAwwSLSMVCQASEh8RBRY0JgMEDB1FKQ8gKB0HBSoLHRwmAxwGFSEeVAEvJQUXSgAZBwwBPicENQAEDwIIGAoCDhUJFAYFBAYJAgcAAxQkYRQQFBQAAAYeLQ0IIwNuHkM9BycbND4iEAxhMRRaHAIVDgYDZR0dAAoKFQIQGAYQHiAaFBwSBxEFAgYTDwoPDwsDDBIOBAEIBwkBAgIAAgYEAgkNFQkCAAgEAwkDCAoAAQgQBAMFAQIFAAECAQUCEAQXEQMGBgMKCAAaEggEFwIGCgURNRAmAiMlDhoiHh0BExspFwUFAAUoBjUCEgQeGB0QFAVTDSoGAwQXJgoZAxEwCAQVFQgYBhICBww0NycCTg0ONRoPEjEEFAEcCwoHHBkCAgAGCQoHAQEEAQIREQ4UDiYTAw8KHyMxGBh0HgkSE1tBCCRMBA9PGzxMLiEFFAhJWxUTAgoHLgAJBgUDGBQONjAKBgUCBRATCgwnHQQEAAYGBgAHARMRDRokKBYAABMVFREHCwIWDgEIDyANBAUGAg8PAhAKABs1BBgGEwMUAQsSAAEFBxkTCQgmJh4QCQARISQGAQ0DDA4mAzk5MQUDBQIBDwYyAhsHCxAiGh8gFiEGCxkPBxABODEPCxwFJBonKwsuEA4ELAghPQAmCCcHFiATFRoKBgoCAgAADRYDBAEECQYFCgEGAhEoUygiDAEHAR4BPUkjBCROTgYCFFsVAyQmBB03C0AWHgsHBR4RJRknGQ07BBQIBAgACBIRCCAQFAoODiAXKQgmFgYGAgICAQoFDQkKAAoIBAICDwAIAgkJBxkFDBAwGwQDAA8HBQMLBwsFBiAUBgQADR0DJxkoGgIDDxEHEwkLJjI0ERcZCjIUASMNASENGRkHDAIDBw4FGwocDy0EDgIoJgYGBSMFGQIMFQ9aCSkJDBcwICRRJQIgEAMKChQRLQcWExwPNAkEDAQJCwMACgYGFwwICQYFAgUAAgYkBwkNIyYYBgolIgwwV2kCHRIOJAQiXh0jACwdGglTA1YoAg8lGBUyNA87CSc5IxkDEgkVCCQMAQYBBQEFBAECCiAaIBoaDgAAAQsICggGDxkLBAEUAgQCAgUHCQkJDRECBREOCQkEBgYACwkeKhwGBwsHFRMiFCcBDBQYARUJHwcNFCAOEBITCB4TDTUvGQAGCAUNAAsBDwwDEQoIAQAJFBgABgUoJRUJGCcXJCIDBA0jJBQEIjBbIQwBFAkFRBALTxoPGA8sFgUEEBMNBQ4PCBIZDAcOCQQBBAEEBQglFiYvDDYNAAsEDDQwW48BHRQYTyZGLDIOOxI6BgkOSwFAEAEUHRAvBCQ2FQcAABczSREJDyMJGgYUCggMCQYGBggCAgoIEBwcFBAICAAFBQEDAwMEAAkDAQABCxsjHRUFAggHGhgCAQUDHCocGAQDCx8fDwUGAA4WIAoPDBIPDSUdAhYuHgsRDwcOJTEjEQUMDgYACQADEgIFCwkOCAIbBAAQGA0WARsRIywUBRkSEgMfBxQLCDwkTx8sCAEbEj4IDzckBzQdDgsSAA8TAgEGAgglIAMKCQIECAMBBgEEGx8sFwQoHBMGBQtYDAR1YQgcNiURKAo9BDIOLhwGPw9IDg0ZIxAcRBUhCBAECRwiGyE5KxsZDggJAgYAEhgEBQIIAAEBAwUADAgAAAQFBQsFDAogIhYCByMZGQkLBQIUFAYNCQYKChIcEAIAAR81GQUIBAIUJAUPCQwGECgMCgAEHQAEDSMlFRMMDg0VAQgGBAoUHgASFgATAQYBCw8xCwoSDh4iDj9TChoPCgoKBjEWCQMBBGI/AgcSARkHIAwgAAQFIB0LGhUPCAkiDg0GChUMCAEBBwgEAgMBCA8lJRIQBQcmMgcNGxZMLgV3cVQCMyIRNRYIFwgWHjwiEQkCCRQMDxoIHAETHAMNAxgHEQwiCyEtNRMUIBABCQMNBwsJEQ8HAQYEBgABBwABBAIKFAgCBh4iGhgUDQAABxERDQkFBgISFgQGCBs5IwkGAhYcGg4ADRMHBQcJAyIsEh8ADxkDEw8NAwUODiAgHBALDQMLBAEODjAiFw8LAxkbJwAmHAgNHSwtPS8AOjFIJw8BDQEeBkw/AAoCAS1EBgoSBw4XCQUIAR0GNBEKBQIAEBEICQgAAQQABA8SAl0wCw8FGgpEBREVC1g0CR9fRxUoDxsQAhkEBh4dGDIgCBgBFh4RKxMeODIXNwEUEQkIChYMEAkjIysTAQ0JBAQBAQMAAgEBAwAFAgIHAggMFA4CAggMAwUEBgYGCwMCAQMJABIcIg4BDwsbGwkFARwoJCISAS0VCQkADgQDEQkFDxEXCw0MDgMCDAwYEggaAggPGQYcBgEAKAUCEAEdBSsJIBwVKSUYMgkZOTUMAhcyBEcGHBcCXisSCRAeKSoACggQExcSARkRDCACGwACBAAoKRAHCQwABgMBCSIqUR0hDgkeBgg4BQQGAAg4Axt7NygxExIQBgEWMxAiBgUuTjgRIhM7IxJIATcOKgYjBx4KCQ4PFQIbHw0NAxIMCAILFQUIBgcVFwUJBhoiFhIGAAoECR8bGwsCEhYGAxIIBxYaGAEBAwsHHx0BBhwwGBQGAgUAGgcbCxEPBhAFERUZGQcBDCQYIgAPDAYVCw0YGAMNEhASDxUlFBYBHQkRCz4oHysBDRQCF0IKMQ0dKxoLHQYFAgkIBiIAEg4KCywRDiMGAggjAhcWKgsnCxwFABJNNBUAHAAHBAUICiodCRsrEg8OAxpAAgYYCQgKEhFJawApCh4IAA0MKAQpKA8WRlYHAQwVLS0GMCQOFwcBBhITJR8KBQYDFwQSBxUPBQMAAwsFCRMCHiwoFgQGCxUXHRcTDQMKCgoFCiQkFhgcAAgFBAAFFS8CDhIYCggACQMBCBIGAAETBQAEAwIbKRUJChQsHBYfFQYRDwoADhAJBy4UBwMBAQMNGyUbEB8WZBQAKyEEPikMCiEZDEQZJyk4MAMtA4MBVhcIDAYJCAkaCQ4pGgIBExIaDw8JAxMUCAQJPwkPLgcMJgoEBhAcCw0NKQYSFjURJiAjDFYSJywiK08XBwkAFhstAxEcAxULGCo6JiknIwsKJkwYDg0KCR0PCw4DGBQGHzslCwkDCwAEBgAFCCIeBgEXDwUNCwEFBwMEAgoMAAsDCAoOAAMEDAUACgYQIjIUEhQYEg0PBQcJBQcBCggCAAANDSEbBg4KBQIHEwcgHgQVBwgABQUaGgADCA4KAxUpFwQEJxNkCAwMCB0RJQk2ORURUhAbGwAsAzc8MxRNAiIHBxUoAgkFGBEhRg0VJB0EGQwQAx0JGEJTJhh5JgsiFAYGIiolBgIMFzUSCBABQwwUAjgGJhYJGEcWSgkEDz1pLQYfAwkAAxYEAQMkLh4iLQ0AIiIWBAAEBhIEDQcHAxMDAQIBEQsPDQUHCQsNDwEACQMAAwAIBgUGBAUBBgYCAwcBDAoACAIDAQIKGBoaBBcNBAEAAQUADBgSEhQMBAMHDQQEDxkHAwkCDAwEAigMGwgWCQUKGQcKDAMnIRMBGQQFPCIpG0oOFSAfEyMFJAMoChkZFgMSDwoYHRkzHgcDBxccAxwnHg1GHEcBARcADgASEgMhHjgjBAFrCQAyFgAeFg8PFAoNCEkNNiAOJSEDTjIfGAsTDUs2ThIpGjdLLwYLIw8UBwYaFiQDDRUAERMMChgqDiAiEA8BCgESCAkCAwAQBgIBBwkHFxkTEQsNAwQEAQcBBgQDAwgEAQMFCQEDAwIGAQUBBQULAwUADAIEDgQDAQsDBg4MCgADBAEeGAYDBgoUABcNEA4UAA8JEg4UKS8MKgsdNRMdCRQIAChmKj9bB0geTCsrNQQDKhAFCgMKAgsMAhUHCj8TDgUCCQISBhwlHhIUAk8WEwNaEBMFDgoHDhYSFBcIhwEGPg4DHgsACAofEjI3Vx0RGhYTMnACDTQpGycnAi5CCQsePAMjFUFjESBELDkZBB0hBAAUFgsTAggYHi4YEiAGAAIDBQwOAA0VFwcABQcAAgEGCgoABQMCBA4CAQcBBAkJAgAEDgILAwcJBw8RGREHAQQECgEHBQAAAgABCQUHCwwUFh4mGBYKAAITHwoSEQMACwMRDQogFRYpBwYEGBcbJDAiESg3ExUkDhALIyMHSAwrJQBKDAgUDyMRFBJrAAQILQQqFBEoABYYDCZTASoxEgoFDwYABxAPGCoUD1sSACYDAQwIExEUDRwDXRsjBzIkRjATDh8iHS8BDRwBIB0EHhwCCwBHGxYdAwgJFwkOLgQLCRMGBgUJFRABABQSAQ4QBAcGDAoMCAMQDgIIBAEDCwcDAgIECBQKCREXCQICBBAIDBAGAAADBwICAQEHExcTAAwBDREXEQECAQQOAAMKECIoEAMKBgIAExMHARQJFwsJIA0LJzMCIB4PBzA+BUUgJiQZNRYJHxUqQgESLyMCNAMNEAgNFQYSHyEZBRg1HBQEEwUsHCNQQGEcHnUCCgUCBQEICQEEOhcofSoUASwsMQkIDkE2DgUWCBF5A0pVBWYiChMCNxAgHBgIJS0OECkYOBNHTQoKCwE2JgUfGxkDIhoECgcVHwEeBg8DAwAFBQEECgwOGBIOCAMEAAUCCA4DCwkFBhIOAAIABwMGBAYIBgwUAgAEBQEKBgAHBwsNBwADDwcNFQkBCwsNBwIBCQgCFwQaDgEFAiYuGgUhDUIECzc9ESYACxE4Ph4TLykuSjcDJFcbJIgBCTEXBi8kIi8tGx4RDGQ1FAhTAAADABAJBAVgMwEoAA4pZkkKCQYGAAILBgUCAgAiJ0MCPAg+EQkHGgtLXBgBCxozTzMLQARCFgNAI3EGOgwAGiMLBwoeCxYAMS8BEhIHCwEJBw4qESsJBAENAg4DBQEWAg8NAQYEBgwOAAcDBg4GAgMDBBAYEggBCQMKDhIQFAQVGw8PERUPDBIIAAQBAQQWFA4ADxMJDhQaGAYHDQ8VHR8fFxcFGAgABAIGBAEMAwMCBhAWFhoCLh0bG0AaIwsAAjUDOiQFMzM2ai1BRh9ZACoVGSsbNiBIFw8cVBuHAQ0cBiEKBzgQJBsXGDBJAEoIAAMDAgAIBQgHBgEBTJsBKAEQFBQMCQIYJwMOJgUYHkeTATomGQBgGg4OFWcnNEIgAUEwIAkREhwhGw8vLwcOFgoDDB8RBREjATAaABEIHAEFCQACAwMEAgMDAgoQBAEAAAEDCwsLAgAFAgoMFAoECAoDExkVAwADAwAMDAoMDAYKDhQSEhgKAQQGCAMNDQ0IEhEfBxAaAQEFAQ8dGRUBBgQKCQIOICgdKQNEPAAiOxEXDUsONCoKACwjS0YDU1kkFCITFREQBQ8HBAYqSBJfBgkXIzpILRgkDxdGHT+UAQwLCAIDBQYECAcCAQY0JUMTGTI4BAkEFAYhIhIMGywQF1kXEAg2SgURIhFzCyAUEAwROAQkFUUECg4yHVUvCQwBIxMCCAIEFBgQCQcTEQkIEgIBAggEAwEDAgEDBQcABAIFBQIKBgEAAQEABwACAAcDAAQMAgwCDQIKDgwBBQECBQASHhQcGggDCwkDABgIEw0HAgEDHAENHwAABBIOEREYAgsBEzEHKEAGBEonOzNCLDdhDVwoFgJDEhMfOSoJAwQGCxEhBBQhNiEFDBhINxsMGBgqBjUUIg8OBR8UAAoNBAYQEwQLFgkQAxIGIy0HEygQKgcCAg0LEjYOBBAaFaEBEhoLDBBIBhoBKQ0MJh4JBxRFMxYIEQIBEAgFJRMiHgcHDggOBAcCBA0RBRwSDBIAAgcJBRMJDwkLBwABAQ8LAgIFDw0BCQsAAAMFBwYKDBogHggOGhIKAwUDBAMFCAQHDQUPGRsdDQoqKhIQBQgOBxEZMx0NBA8IHgwSKhgvDQELAggqNAULDS05EUIwDiUUAxksKjULBycJTB0hNxocHx0NCxIHBSInGmYgCA8CDj0MDSQZAw4WBD8kBAABAAIFEAACAwkEBCAaEzUDGQQCJA4FHBA5BAgQHjwVESNpIxEaPggSDEImBxFBCC4FZw0SHCY2MzEeTiYGCRcbEw8IDAsFEBQCAQcXFQYWBhAEAgMADAUDCQUOFhABBQgCCQ8PDxMHCxsZCwkDARIgFAMTFxEDAQAICAwKDggLCQcFAQMNDQIIFgoBBh0FIigWCS8hCwQMJCYABQcKIxcJIh4iKBYDBgRFVQlOPgAtRiUFE30LXAAXKjgBH1ESHSwYFUUWLQ5OQBICCRViFDFvFhMcDSoXBCgdFB8GBQQEBQYAAwECAgYCEEY/LGkJEgcdLhIwHBM1HwkyIBw3VjV5DzJAOBUPDwYQHBgbLyEYDEACFzMAMgElBjYQGyMHAAUOJA4FBQYBDw8VDwgKAAgWFgYHBA8LDRMJCA4mGA4BBwUKCBERAQwGCAUfKy8jDwAUDAEHCQMJDQ0DBRAAAQACCgcKEhQIAAMPBA8VDBQBDAYHCBocAQoKACsTAigBGQ0AHQ46Ji8VVjAHIzU5Gh8RDjEOSAcPAxAkDQ8hGS4eLS80dgAMGQIBCgcLPRoIMwMJKD4DJ1wOZQYBAAECBQYIBQEKBwIGKiYZBCkhAQkLCBsbFhAQAAMsFiAOCgMrA1sNDBwkLwIUKQ8DJigGAgoPDC4VHB4FKwcCFggBEScTChQMBwkEEgYNOR0JBggGDh4WHhQMAAsRAxERCQ4cHhAFAAIBAQ4GAxAMAxEdGx8TCwcNGw0HBQsACQIAAwADFhAEAAsXEwIUIhIHFQIUGC4oFAYJGyErDRIgBQsIABEVBQMsUhgOCxVDKycRCDJFNCFMXhIfFxcKKRIvFxYcUBwZDQEyAwURJxMPBjI8dwMvEAsRjgENEwIAAgQDBwYBAgAIAAcGBUoBEwgHBgsdFiQnCgkLAxYlLzoUFB0ABSJLFAILHQsOAD0cFxUuKiAsPgoCHwsBHg4YAQMIERMnHwQBAAYECB4OCgkdGQsBCx8NBBQaIBYSCg4GAAMPExMDChoOARMZCQsFAQIQCAUIEAoICgoGCQcAARMNCxcTBAsTEQUKAgELAwYPABoSJgYLFTEZCwMSFioMAw4SIRUKDxQLCl4RWScNNjhDDBAibQgYBDghBxAgAw0WFwMgHBYACwcGAiwDZRlaJRIMEkk1BQ4KLDM4AgYDAwgIBQMBBAIBChEJBCIgHjswKQsIAQoJGBEKF2EACi4VbipHOy4vIwwmSQswA0cFPjIWGhgbNQsfHiIRBRwWGhweDggPGSUZBAAAAAwKAg4AAwACBAUBAwALDQsLAgELFw0FBQQQDAgGCBAYHAoHBREPDgAIFhwMBgECAwMDAQ0LBhoOFBAFHysHAAYMAhgOJxslHx8NICoWEAQMBAUJCisbHwQBDQEAEwcwKRAbBRISNRhWTTEANBAqRxQoGwAEJkIRLgQHExEUFTkICDUuJggiCmkRESYVIVAEBQgBAAABAwwHCwAVCAIMFzILPDs+Hi9HByYEDQMxHQIcCQQ+BT0VOgMnCyIhCxASIlABHws5FQgFDzYCIR0TAyIgEhQkAwcVDiIQGhoLEQgIBAMFAQMBAgIBCQcPGRUbDwkABwsCBgEJAQIKGBQKFB4GAA4FAxklIQ0BEBwgGBQaEAwGBQUHAQIIGAgLDxMDAw0KFA4GCR0ZAxgYEyMXEwUnBRYgBxQkNT8mAB5uBQcPCYsBNxgwBBEDKUIfVj8OUhYcGAAPCAEHHQIWYQEFEAAMHhYWFw5fH3yRAXArAggEBwMPCQsFHggTHw4UBCsiFxAHIBsvDDQyLycVMDsNUElUJQcIOgE7GQtGcqcBKV4yVQkoCgIRHRgBBx8RHEQoCgETJzMJMDAQAhEEBgoUBwcLBxcXBBoQAhEhFwkHBQEBBAAKEhgQDhoYFAgHCwMBAgweHA4DCAQFAxUZFxMTEQIaGAYPIxkLAAIQFCAIAw8lBRQGDAwcEgcXHyUXHREMIBoTGRgQIhU3HgsNMhIECwoHRhsSHSBJNzUWBBhCchcOFicIGkcCGAoITREMDjUqJAscLktQUT1BFh4MFwYCAwcPHwIPAyoGCg0HERgKCAkBBxcEAiwjCSITEygIPQ5EVxFQNE8FCyYgPTwlDxNMMAZVDQgNBhIMHiICESM1JxkBHjQMCyMbDhwgFgsbDwQEBAoBCQEEBg4KAQMFBQQIEBweEA4IFw8JCQ0PCQUGFhIGBgAPDQAKGBQGBAcREQkFBQkLBxURBAUDCQAOCioWBgYBEx0AFAIXBBYKHwkWAwAGHBUPERINCygWEgEcKzIuLBIUBA8SKU0PNXALHxoBJB0ZFwoeEVUnLAEoESE8JD0UahkMMTFSGj8HERMFBgRAARUvERASAjMQPh8DChQbGSAcLx8bHi8LCkIPUlMTPmRxOxNiPl0ZED5ODhkLZykaAlhEFBEtJR0lHQoADhwUER0PBhowDhMpHwUICAwcEgwICAcHDQ8LCQIODAQEBQ0REREEAAEABAoKDAIHDQUIEh4iFAYDCw8nIQUIBgoGDQgAChQaFgwKDgIDCwcFAx0dFQIYGhsNHgwHERsMAgUQFBEKGwcZNBoHGxsQESQmBS0DGgAGHRKEAREBZgE5DgUHGSMnEQkDGiMDDioSBQILFFwlF0NWNQcQFRYaE1QbEU5PNycOJxwCGDEESBE7ChYVCR4jAwUbTBYPF018GHcJCBQSSQgMSDQZARIXBxUSah5ZLT8NDBwOJBgKDAQXBBABCg0zJR8EEjAmHBgIAw0dMR8RAwMKIiQkKCAWAg0JAwIAAAsLAQUJCwkDDAgCBxkdDwsJBwEWBBcPAwkLCggiLiAQCgYJAwgFBSMxKwMiBAYRJT4iCwcQBy8XIg4ZKDQzBw1EEBs7KBgKPUMRRiULGwYwjAFiTx0qLhcIeQUQBCsVKB4bAiQ3BEYIQwoAEggeJF83ECgyABsQAkVWJikWNQw9CAAWCS1EMQUVLAIeHmcmNTI1ZDMjFUgUZREPEIABFz0dTg4LJRMbBxNwOB1tDRhQOBAgOg4ZIRkAFgQVBQ8EFBAQBwMRDQsHAQ8NEQMDDQ8IJB4YBgcDCQcNDw8RBQMGCAQIDAwIAhUVGRcTCw8FAgYIABAkDAEEFCQkARslIxkNAQ4WKhYMARsbJRoeCjAWAA8BAgUCGyUWBQ87GT40Cxs7GBMePh4tTyEuClxOVB5JLSIgfVsIJAcbAyoNGSgJBBIoGzACFjEVEgAyFgc9SEMaHk8wJBkXAABMFUUUIQsbF1AnBh8YHiAecxUBLCU+Dx8OCApZBhpqQDMEOAgDETEVJzkHSAAXJxhaJhgOCiMTCQ4cBiMdCw05BxYaCSMXCxAMAgMFCggOBgIUEAgIBBUfHR0RCRAOAAUNBQgGAQAFBwACBAICEhYWHgwDChAYIh4MBw0FBgIIBgYIBg0LFwsJIT8BFAMWHAUBCQAGIAoGDhsJPgopKQ4wJzdNKQMVRgIvKhBWM0qAATQXFTkARARtNT8bMgcFBxMCFToJHTwVQBIGCRQZFB4ADBcbEQcWBj5xPCY9BAAERAMrKB1DGQEIEQ0+HBVnABQkJgUQTwRwAGssSEIfCgw7NT5GNAIdBgMLBys1CCQpJRMOFAwpNyMcPAMpGQMWIAQhGQAcJBEZDQcPEwEQFhIQGBQNHQsEAAgSHAgECg4MEgYBAQ0HCQsHCA4eHhQSAgEBCwsDAQMGDAAZHRELAAwECwEPAgIbGwgLCzQyEg4OCxMEBQ4EEhIMEyEFIBw1GQEGLR0HBRw0PlQcHAU1LTtBGwYRGQxgGEkTEB8bEgwHMyYQEA48DRQIAwUUH1AjGj8pBRYJHEsqFAEJDAsWDgEmCgJLASkVEgolKQ4eCBoDFwQwLks3dGgJLRwpHgwTQTUEOhADLhIJBhQvDiQRKSMhCyUbAAAfDBACABYHGQYYGgobAQ4EAAwSCgQOEgYDDQUKCgAGBgEFDhIQCAQFAAoKDAURDRENBQIABgMDAgAFBw0VGRMRFwsTDwEGBgwSAgcAEQMGEBo6HAIJCxMCGzkLBh4MMigOPhoZXxNqOiEIFyINBSIeFx0fGzMZFAoHFhIvXQNsBTEUDAshHRoPNiItNA0MMSYCIhQqA0NSZyANARACDW1AGhYDDgQOLhMWIRQGGUMQJQ0DBgQgDDcaQB9NHjw6WzEKKQoEUEYGJTVJAxgMDhokGkQlXRkqFg0jCQoNHREUNBoaFgEODh4iFgMFCQkNBQIGDgIRExEBDgUAAQEDBw0XExEAEBIKBgcLBQwYGgUHEx8fHR8TAQoKAwMFBA4SDAQHAQUHExUJDgcDAhY6PgglHQ0XBQ8aNigaEAQVBhUpBgEwUhsFIigDGwUKLWMLEzEVBjIZJkYJEigLgwETSgIbBDY7NCYSPhkVFj0rIBYHDQQPGG49KQcNFg8IXHNvDBYqCywKNg0AAQoOHAknDiUxCCQHNwBUUw+AAT4GTSEQJwgSDzUjABoEPjAcAxMLBBhBKzlECE8hASA+SBwMDgweEgUbGwcCCgwSAQcACgIFBQUKDAoIARUFAAgDAQUABQcHFQ8dJTEVDQcGAwYSERMLCQAQBgMECgwEAQUJCAgMEAwIAhAUDgoWDAwYFAIIBg4ACAEJIRsTEgsZAAkTNQFaLD09HQEHOgUeKTcJERQ6FQUTBBcWNiUeXCBTIxgBGxQuOg4UCwFOOUUhAgkwDkMYEyYKDicoBgAEKlBfOzsPJBksQAoIDhw1IhonDBQQSzUNJg43QD4nTSEFDxEsJAAaQEYKAgEtFR8AJAMjJR0DNkk1HjBKLhYGCBMFBwMHFCIKCxkbSzEXEQACAgQKEgAQDAABDBAJFx8TEAYAAxcXDQAGCgQKFgkLDQMQBAoSCgQMDAEACBAcCAUDFhwYEAoIBQcECA8ECAYBDwUIGx8NAhwWHTcnBRMGFhQHGzkLPk4IKysvAQ0kBAIBISIwACUcCh8HBwEFLEIkMScqI04NDgMFIDQASS8LGg4mAHciHgw8MwoADgoBHCYTC2kOACoXGw6AATYATRAVKzQNBB5BGRQTHw0TBwIJACIuFxgAGQUEGh8hFw0EDSAmNxcGMjpMAggLCg4EBAkpJRMGDwIMBA8hAwAVCAoWEggHJQkDFxMFAgkXDwwQDQEGAhAQAQgaJh4SCgABBwIOIBIIDAECAAUNAQgMGBIBGy8jBwgOEgwEDhIAAR0/HwcUFg03GwomEiMPFAgbBDxCACdVKxZWSBoUFUkxBgwLBRsYIBECAwoEFyUJESY4IA4nGA4MBQUHFggETDdlBgkdJTA8CiIsSQkSBQEOCVIaEzFbDQwJJCgNCFIHSUwbER4YLyEIEjQxXRgUHCo2BlELTzUjFSQdJDAaNBIPQVEHUlQuLAU0BC8xP0MrBgwgBA0CDhYOAxcLAwQBAgcLGRUNDxEWJgwLAxweFAIEBBAWHBoQBAsFAAoCGAIDAAQNCwIUIBQQCgEbJRMBCAMFCgIXFxcLAQILAAoNDx8TEAIEBgwXFwEkKik5DjIUDxQaAgUnMwMPFwMeRhwGDjRAD2k3AwMFNQ9CGBoJOQ0ONkAICRQVDQ4cJy8wCA1LAA0OHBc2HA4fIRAABAsMEw4qCQYlNxEyHx0oDkA0MxgjIAEFFCEdAjgTJR4HLgYIEggNNhM7PRlALgMnU1MPRHA4BwwbK0srHwkAMiYwJAALCQUVKSUKKggPCg0ZEwIYHiQgKCASDAIJDwIODg8nHQ0RAQgSHA4QDgYDAgMXBQgGESEZDQESEhISCRsNDA4OCAAHFRsdFw8DGREAKAINAggKBQUWDBIkECcjLyELBSZGIBo7WwceGggABRwHGQIWSgwCGwQFJzMUFBQIJVY6CRlFBjYQBRcIHBkNFxMZEg4ZKAsCAQUjAQULEgsXIAo6DA0AQ0MFTBUXMDwHGRQRKg4JJQoHGg8NJk8dIxBCOlwXCwgvH0kNLgQjHUZEAhU9RzcjIChIMiYGAx0JAg81Lx8MCiUXECJARDIaCAIJAQADBwQKBgwQBQ8JECAMAQYNJysfAAgBCQcCChAJAAQOAQ8ZHx0VAQwMBAUCDAEBCQsAAw8NAAgYBBULJiQECwYTEwkPAR5OGgMdWS8LBQ8eGDQfESASJAQREQgACwoRBhQKEQgiJFkrFjIkLB0kJCUQEAIHFkEnBBAFGkMMGgcKBA0fEk9pIAg7DRwBDBI8Tg4+SxtbBhQKAlogMwEJAAoWAAI1BAMKLFVAMBs1Oy8aKGgiBBEdRTEqJBI9VQtAQjYKCQMCAxtLIwsLCRIEDxUMPDAiJAIBBAoIBAgFFyspIxUBBAYOEhQMAQIEBQEQDgQVJRsPBQMGEhAEBw8HBw0GEBIMBAgSFAINCREPAwAECgoBLSMCIiYsCAsEAy4JUykEBisWMi48Ez8rAQ4MChoXBQ4VDBwFAAEDFAorCwYRCgoschs1LT4mFx4HGFEUci1dPwweEhRHYgc5TidVMBJxLDE5FRwIAgIVShQMEgxuPRktGSsMCiQyFgcVKh4LERkBFiU2AG8bDRkLHiwUEzwSWTkIGDAZWQ5MUgkIHBYIHTUPMwIAFSELBC5SPjQOBgoBGRsbKS8vKRcKGiYoJBoADxETHx0HEQ0BAAgKCAgODhIWGgwJISUTBQMHEhQIEA4EBAkTDQIMFBwUGAoGBxEHLRENAgMNBA0ACyoCFycjHi4MEBw2HAwTNykRGA4hCQEOEh4NGyUZFjg8HScXFQwNECJuDAg+VxsQAx4KGS0MGRQPMiErZARhBUAbDUoGkgECNwwuL3kjHiEDBR86YgUEEQYCFBgHDQIKDwABCB8oBwkBESVDAx4uFg4RBxUzA0MOiAFCEhoRCwQDQWEpEgsRCyokAhsLLEw0DgUpFyEzGQ0PBwgUODIoAgcdISEnEQEFAxYeFiYiIigKAQMNCwACDx0dIQMDGxEaODAQBRsvKyEJEhQIDRMPAhYkIAwXDRISHyUTCycRGBoEJgwACgMNEhAWKCYPACQMGAoKK001JQwMEBQJLFZQRS8FIBMZNwdwDyZBE0AJCwtHDw0MCw4DXgIvJggmYS4XAQoQaUoWFCozGREUV0sJFhY/LlAxBCUgLAUIABc4QiURGBQWAwsbExgNEQEWCT8vDQYUIy6OARoMEx0JCUlJKx4JMQkaGQQkMFIwA0VJLxsLBwgkMjgkEA4BHyMtFwQQBgwiDAoUEAgBCAIFDx8XCxcPAQECCgwFAgoACAgECRsNDw8UIBoWBg8LAA0JDxcPDhgeGAcRBwszD0I8CAYDCwUXGQsaFAgNES5CIw8GCyUJKhwSDAkPAQtIJCdNJyxIOgJZKRgABicRGjBaMQMNVwEXHi4oDC8SGRZmD6kBIAklBjQOCCwnJBgnBDIFkQElABglAiQNBSArAAYUDAsWUBklNkggE1cYEg0NET8tEDoUJ1VMgAEhACUnPQ8ACQwSIRgsPig2KhIMEQ4EAQkRERMAAhkvLxUBDwkKICgeBgQUCgAWCgsHEQkPGx0XExcXAhASFBoSChwEFQEKBSE/KwsYNi4aDg8pGREEHgspBQIZDxMHKAESKCoSLRsOGBYNDwcOFAMbBAgPFwhEGg4KKBARFRIyDSsfACQALQ0oMhZXHyohEAkQCiYjSwKkASArjQEMGhMYGiEEDRAYJBx5HlEfBpYBAgYGAQgWDCQYISY9UyceGQEAKAAjMQcUJBItEQgkFBMKIw4cAQUjAg0qHgYFQSh0CBdbVQwZAx0aQlxWVAUNDwwRFx0VDQQuLhYBCgAFCB8NBQMLARcfCQUACAEEAQUEDAcLBw0PDRUGBgYBCwkBCQAOGDIcDxEZAzIXDTERDREZDQYSFAALFiYfKwsDLCAHASYMBw8CDAABCA4BBgYPBBwEBwsVJwwGDhYUFBYgHjMRCQtGKScaEAkbJwQuEQoOAg8NHQAGAQRuOxEACBIcHScIFAQODyoNNyseKx8HDAQIAiosGi0MOk0SZSEFBxAOIwMCASkaERUUTggOLAkzDxEBGh0NLCIZTz+EAYYBFzVvDxsdbFpaNhUlBU0DBAYfJSsFCggIBBEHFgoEBBg2FAAVBAgYJBICCRcXDw0hKycXDwMSIhgaBwMBCw0PCwwEAgkbDQ4YJAMpEBsBISMHEBQSFA4UGAgXDRAEBBEJDiwUAAMFBQcRBhwiCykVBRAIFxMVCxQUFA4KCiYMDgQJDgceIxwRHR8ADRUJCjg0SxEOIAMLAAkMKCEKBygEEwkDDQUyEQkGSncOCAczAhELIgESbhkQDzsoBwBxDRwUBj0DBAEaMQxqFA8LExsYFQ8RDgsOCQ0nIFpWETtxNxwfhAFiHBknFwAXMR0pFxMAGBwcEAkNDQwUDhAUEAEBEB4eDgADFR0ZFQ8PFQkYGgQLERsZCxIeLi4AFQkNBxsbIyEDHBACDhQYFhYIBwkRFRECAgMEAggoMA8bEQQOAgICEBwUEgMIGx8JHBIhFQ8LCwULCCYDGCIBAy8DCgcwLjoCIj9JCwwbARoGCwgDChIFDwkBGjIFIxMIEgYIKw4CJY4BWzsfYhJNBwMQP2MVNhk0DCQiFlIhESoPFTcVHTUMCVgaDQAUHw0HAw4KJS4vIwUIJlgBF0FHHScdPkBKbg9FQy0bDQo2KCYeAwgLEwwBCQoWEAoBCRElIxcFBwkFCwUABAgODgMLEQ0HBig6FwIrHQUHFQMMDgIKCQsBEhwQBhYUCAQCAgYIAgcTDQsRDwYFAA4IARQRBhIUDgIKBgkHBQQLDQ0BDBwcEzcjCwEsGgkOAC8ZAxYUBgoNBxYcFQQYFwkgFAcCBRUMLDsNFQomDCQYMx8YHhMJCicENCAGIS43BxMeGxgwOQwFDicCACAsFmhCU0gQaw4pJR1GPQUQGAsDBAQCBUktDDgJKyhgBQcrIXwwFQ4pTzMLAiIiIhgIEhMIIhANDwAMAAMQBhUtRy0lEwUYJh4WAgYGDRcjLwMCEAoAAhAQCRE2AyAQJzsdIwImNBgIBggEBAQGAgAPCwMJDwMEBgwNDwAIAgMTDwMGEkQoDgkDAxMNBwsFCBAaBxMPAQMKCxkaIAMHAQkbBgsIBg8ADxQACA4LFQMcAQYQDAwIE0Q0NwEmOy0eGwoWZkVjIAEWGUAAFyo3WTBGDQkMDzY="),a=new Float32Array(i.length*t.length);for(let l=0,h=0;l<a.length;l++){let d=o.charCodeAt(h++);d&128&&(d=(d&127)+(o.charCodeAt(h++)<<7));let u=i.length;a[l]=(d>>1^-(d&1))+(l%u?a[l-1]:0)+(l>=u?a[l-u]:0)-(l>=u&&l%u?a[l-u-1]:0)}let c=[-52.50966,-51.88403,-51.8409,-52.35447,-52.82414,-53.02376,-53.04866,-52.98293,-52.25045,-52.24453,-52.92424,-53.2963,-53.12525,-52.38164,-51.84757,-51.4602,-50.51499,-49.64806,-49.86994,-50.78842,-51.41918,-51.40919,-50.2129,-48.80428,-48.07649,-47.54537,-47.47964,-47.41392,-46.93448,-46.12332,-46.58188,-47.15102,-46.70902,-45.60764,-44.79648,-44.37315,-44.93786,-45.33897,-45.67094,-45.99036,-45.92463,-45.85891,-45.77612,-45.53795,-45.38915,-44.82812,-44.01696,-43.38789,-42.86558,-42.72813,-44.06814,-45.29836,-45.57012,-44.24583,-44.09993,-43.82678,-44.28397,-44.42829,-44.52871,-44.45404,-43.50001,-51.54452,-41.63909,-49.88995,-39.97248,-48.32551,-38.46746,-46.9686,-36.74368,-45.83078,-35.49475,-45.40283,-34.81485,-44.97487,-34.06662,-44.54691,-33.28989,-44.11895,-32.89981,-43.68059,-33.07538,-42.94046,-32.64555,-42.20033,-31.90542,-41.46021,-30.92854,-40.72008,-29.87966,-40.2684,-29.11581,-39.84044,-28.09578,-39.41248,-27.25379,-38.45883,-26.29887,-37.15222,-25.31683,-36.33463,-24.58056,-35.84861,-23.8573,-35.64937,-23.34589,-35.3134,-22.86838,-34.88544,-22.15851,-34.41177,-21.23644,-33.95735,-20.3614,-33.30147,-19.92313,-32.49109,-19.59951,-31.62581,-19.00257,-30.96271,-18.26244,-30.53475,-17.40458,-29.9634,-16.53366,-29.22328,-15.79353,-28.48315,-15.08184,-27.74302,-14.38545,-27.08757,-13.62074,-26.45591,-12.83303,-25.68701,-12.16435,-25.34271,-11.6013,-25.21002,-10.86117,-24.90577,-10.13604,-24.15257,-9.45309,-23.26543,-8.75135,-21.99376,-8.19882,-20.94345,-7.36982,-20.51549,-7.20616,-20.0756,-6.43524,-19.40573,-5.07764,-18.73585,-4.02535,-17.9961,-3.59406,-17.02196,-3.09814,-16.26732,-2.37253,-15.74798,-1.6324,-15.24977,-.6159,-14.75156,.37611,-13.85145,1.67582,-13.31452,2.53873,-12.83204,2.9821,-12.25791,3.21129,-12.00729,3.97151,-11.45821,4.88318,-10.50997,5.99269,-9.45768,7.1069,-8.59643,8.05414,-7.67379,8.71118,-6.6215,9.34422,-5.69742,10.21256,-4.64383,11.10831,-3.49801,12.06708,-2.59287,13.12668,-1.81204,14.10872,-1.09955,15.09076,-.4925,15.98426,.00571,16.8539,.50392,17.95458,1.05088,18.89826,1.65867,19.66629,2.1421,20.79018,2.81198,22.0569,3.50639,22.92527,4.30642,23.71495,5.04655,24.40168,5.78668,25.2634,6.5472,26.62328,7.58111,27.90562,8.15065,28.88434,8.82053,29.55421,9.93553,30.12436,11.22219,31.15537,12.00184,32.14242,12.52392,33.46915,13.17216,34.56078,13.90152,35.87738,14.83985,37.04363,15.68594,37.61606,16.4426,37.85904,17.41289,38.86217,18.58438,41.58917,19.9626,44.62828,21.5229,47.78825,22.91506,51.74041,24.53688,55.55109,26.53696,59.23012,28.67481,62.80455,30.60496,30.1608,30.12219,30.03639,30.83817,31.3556,30.86438,30.75008,29.69172,30.97367,32.50906,33.78131,35.24921,36.7171,38.27472,40.39027,42.58618,43.3322,42.99676,43.47467,44.25618,44.28904,44.07637,44.27227,44.39558,44.8242,44.85013,45.47037,46.94761,49.0999,51.11629,52.92638,54.06003,55.74356,57.69602,59.29603,60.72851,61.42511,63.06155,65.47791,68.39018,68.67854,67.85925,67.78308,66.79912,66.16615,67.32357,69.19734,70.05621,69.6045,69.54406,69.78715,69.48611,69.85802,70.22829,69.63974,68.92665,67.61632,66.44623,65.98662,66.41118],A=0;for(let l=s;l<=r;l++)for(let h=e;h<=n;h++)(h===e||h===n||l===s||l===r)&&(a[l*i.length+h]=c[A++]);return{x:i,z:t,h:a,west:e,east:n,north:s,south:r}}function y1(){let i=13979103,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,e=512,n=new Float32Array(e*e);for(let o=8,a=.65;o<=e;o*=2,a*=.586){let c=Float32Array.from({length:o*o},t),A=o-1;for(let l=0;l<e;l++){let h=l*o/e,d=h|0,u=h-d,g=u*u*(3-2*u),m=d*o,f=(d+1&A)*o;for(let p=0;p<e;p++){let I=p*o/e,v=I|0,B=v+1&A,S=I-v,b=S*S*(3-2*S),G=c[m+v]*(1-b)+c[m+B]*b,Y=c[f+v]*(1-b)+c[f+B]*b;n[l*e+p]+=a*(G+g*(Y-G))}}}let s=new Uint8Array(new Uint8ClampedArray(n.map(o=>127.5+255*o))),r=new kn(s,e,e,tr);return r.wrapS=r.wrapT=$e,r.magFilter=Ue,r.minFilter=mn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Vu=`
uniform sampler2D pattern;
const vec3 lightDir=vec3(.72736,.34454,.59337);
float grain(vec2 q){return texture2D(pattern,q).r;}
float scatter(vec3 d){return clamp(dot(d,lightDir),0.,1.);}
vec3 air(vec3 d){
  float glow=pow(scatter(d),3.8);
  return mix(vec3(.820,.837,.826),vec3(1.,.829,.640),glow);
}
`,Yu=`
  gl_FragColor=sRGBTransferEOTF(vec4(clamp(col,0.,1.),1.));
  #include <colorspace_fragment>
`;function I1(i){let t=new ye({uniforms:i,side:Pe,depthWrite:!1,depthFunc:Mi,toneMapped:!1,fog:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
    }`,fragmentShader:Vu+`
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
      `+Yu+`
    }`}),e=new qt(new Fe(1,32,16),t);return e.name="\u671D\u971E \xB7 \u5929\u7A79",e.frustumCulled=!1,e.renderOrder=9e3,e}function v1(i){let{x:t,z:e,h:n,west:s,east:r,north:o,south:a}=zu(),c=t.length,A=e.length,l=new ne,h=new Float32Array(3*n.length),d=new Float32Array(n.length),u=new Uint16Array(6*((c-1)*(A-1)-(r-s)*(a-o))),g=0;for(let p=0;p<A;p++)for(let I=0;I<c;I++){let v=p*c+I;h[3*v]=t[I],h[3*v+1]=n[v],h[3*v+2]=e[p],!(I+1>=c||p+1>=A)&&(I>=s&&I<r&&p>=o&&p<a||(u[g++]=v,u[g++]=v+c,u[g++]=v+c+1,u[g++]=v,u[g++]=v+c+1,u[g++]=v+1))}for(let p=0;p<A;p++)for(let I=0;I<c;I++){let v=p*c+I,B=I,S=p,b=0;if(e[p]>-1050)for(let G=62;G<2060;G=G*1.15+26){let Y=t[I]+.775*G,M=e[p]+.632*G;for(;B<c-1&&t[B+1]<Y;)B++;for(;S<A-1&&e[S+1]<M;)S++;if(B>=c-1||S>=A-1)break;let _=(Y-t[B])/(t[B+1]-t[B]),T=(M-e[S])/(e[S+1]-e[S]),R=B+S*c,W=(n[R]*(1-_)+n[R+1]*_)*(1-T)+(n[R+c]*(1-_)+n[R+c+1]*_)*T;b=Math.max(b,(W-n[v]-1)/G)}d[v]=1-Math.min(1,Math.max(0,(b-.301)/.109))}l.setAttribute("position",new ie(h,3)),l.setAttribute("sunlit",new ie(d,1)),l.setIndex(new ie(u,1)),l.computeVertexNormals();let m=new ye({uniforms:i,toneMapped:!1,fog:!1,vertexShader:`
      attribute float sunlit;varying vec3 p,n;varying float lit;
      void main(){
        p=position;n=normal;lit=sunlit;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Vu+`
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
        `+Yu+`
      }`}),f=new qt(l,m);return f.name="\u9A8A\u5C71\u5317\u9E93\u4E0E\u6E2D\u6CB3\u5E73\u539F \xB7 \u5730\u5F62",f.renderOrder=8900,f}function Wu(i){let t={pattern:{value:y1()}},e=new dn;return e.name="\u4E34\u6F7C \xB7 \u6653\u8272",e.add(v1(t),I1(t)),i.add(e),e}function S1(){let i=173,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=512,n=new Uint8ClampedArray(e*e*4),s=new Float32Array(e*e),r=a=>a*a*(3-2*a);for(let a=8;a<=256;a*=2){let c=Float32Array.from({length:a*a},()=>t()-.5),A=118*(a/8)**-.31;for(let l=0;l<e;l++){let h=l*a/e,d=Math.floor(h),u=r(h-d),g=d*a,m=(d+1)%a*a;for(let f=0;f<e;f++){let p=f*a/e,I=Math.floor(p),v=(I+1)%a,B=r(p-I);s[l*e+f]+=A*((c[g+I]*(1-B)+c[g+v]*B)*(1-u)+(c[m+I]*(1-B)+c[m+v]*B)*u)}}}for(let a=0;a<s.length;a++)n[a*4]=128+s[a],n[a*4+1]=t()*255,n[a*4+2]=t()>.972?255:0,n[a*4+3]=128;for(let a=0;a<1900;a++){let c=t()*e|0,A=t()*e|0,l=1.2+t()**4*5,h=l*(.52+.48*t()),d=t()-.5;for(let u=-Math.ceil(h);u<=h;u++)for(let g=-Math.ceil(l);g<=l;g++){let m=((g+u*d)/l)**2+(u/h)**2+t()*.17;m<1&&(n[4*((u+A+e)%e*e+(c+e+g)%e)+3]=m<.62?250-100*m:46)}}let o=new kn(new Uint8Array(n.buffer),e,e,nn);return o.wrapS=o.wrapT=$e,o.magFilter=Ue,o.minFilter=mn,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var b1=`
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
`;function Q1(i){let n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d"),r=i.attributes.position.array;s.fillStyle=s.strokeStyle="white",s.lineWidth=.84;for(let A=0;A<r.length;A+=9){let l=r[A]>100,h=l?280:-288,d=l?-80:-525;if(r[A]<h||r[A]>h+320||Math.abs(r[A+2]-(l?0:-285))>80)continue;let u=r[A+1]-.006*r[A]-.021*r[A+2],g=r[A+4]-.006*r[A+3]-.021*r[A+5],m=r[A+7]-.006*r[A+6]-.021*r[A+8];if(!(Math.max(u,g,m)<.33||Math.min(u,g,m)>1.35)){s.beginPath();for(let f=A;f<A+9;f+=3)s.lineTo((r[f]-h)*3.2,(r[f+2]-d)*3.2);s.closePath(),s.fill(),s.stroke()}}let o=document.createElement("canvas");o.width=o.height=1024;let a=o.getContext("2d");a.fillRect(0,0,1024,1024);for(let[A,l]of[[5.5,.7],[.85,.82]])a.filter="blur("+A+"px)",a.globalAlpha=l,a.drawImage(n,0,0);let c=new jn(o);return c.flipY=!1,c}function Xu(i){let t=S1(),e=Q1(i),n=new ti({vertexColors:!0,side:pe});return n.onBeforeCompile=s=>{s.uniforms.stipple={value:t},s.uniforms.occlusion={value:e};let r=`varying vec3 vPt; varying vec3 vFace;
`;s.vertexShader=r+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPt=position; vFace=normal;`),s.fragmentShader=r+`uniform sampler2D stipple,occlusion;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+b1).replace("#include <normal_fragment_maps>",`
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
      `)},n}function Ju(i,t,e,n){let s=new pn;s.background=new Gt(15062972),s.fog=new _i(14207926,46e-5),Wu(s);let r=new vn(14608895,12164484,1.44),o=new cn(16769982,3.3);s.add(o,r,o.target),o.castShadow=!0;let a=o.shadow;a.mapSize.set(2048,2048),a.bias=-172e-6,a.normalBias=.063,Object.assign(a.camera,{left:-64,right:64,bottom:-64,top:64,near:1,far:310}),a.camera.updateProjectionMatrix();let c=Xu(i),A=[],l=new Map,h=[],[d,u]=e,g=Array.from({length:256},(dt,et)=>Math.round(se.colorSpaceToWorking(new Gt(et/255,0,0),Be).r*255)),m=Hu(s,n,i,g),f=i.attributes.position.array,p=u.filter(dt=>dt[6]);function I(dt){let et=new qt(dt,c);return et.receiveShadow=!0,et.castShadow=!0,s.add(et),et}function v(dt){let et=new ne;for(let mt of["position","normal","color"])et.setAttribute(mt,i.getAttribute(mt));et.setIndex(new ie(new Uint32Array(dt),1));let st=new On,ut=new X;for(let mt=0;mt<dt.length;mt++)st.expandByPoint(ut.fromArray(f,dt[mt]*3));return et.boundingSphere=st.getBoundingSphere(new wn),et.boundingBox=st,I(et)}let B=0;for(let[dt,et]of d){let st=B+et*3;if(dt==="\u6811\u6728"){m.add(B,st),B=st;continue}if(dt==="\u5E95\u5EA7"){B=st;continue}let ut=p.findIndex(([mt,It,St,ct,K,[ft,Ct]])=>dt===mt&&Math.hypot(f[B*3]-ft,f[B*3+2]+Ct)<40);if(ut>=0){h[ut]=v(Array.from({length:et*3},(mt,It)=>B+It)),B=st;continue}for(let mt=B;mt<st;mt+=3){let It=mt*3,St=Math.floor(f[It]/130)*100+Math.floor(f[It+2]/130);(dt==="DEM"||dt.startsWith("\u95E8\u9053")||dt==="\u9675\u56ED\u5730\u576A")&&(St=1e4);let ct=l.get(St);ct||(ct=[],l.set(St,ct)),ct.push(mt,mt+1,mt+2)}B=st}let S=[...l.values()].map(v);l.clear();let b=u.reduce((dt,et)=>dt+et[2],0),G=u.reduce((dt,et)=>dt+et[1],0),Y=new Uint32Array(t,0,b*3),M=new Uint16Array(t,b*12,G*3),_=new Uint8Array(t,b*12+G*6),T=0,R=0;for(let[dt,et,st,ut,mt,[It,St],ct]of u){let K=new Float32Array(st*9),ft=new Uint8Array(st*9);for(let wt=0;wt<st*3;wt++){let Tt=(Y[R*3+wt]+T)*3,H=wt*3,Rt=(R+Math.floor(wt/3))*3;K[H]=ut[0]+mt[0]*M[Tt],K[H+1]=ut[2]+mt[2]*M[Tt+2],K[H+2]=-ut[1]-mt[1]*M[Tt+1],ft[H]=g[_[Rt]],ft[H+1]=g[_[Rt+1]],ft[H+2]=g[_[Rt+2]]}let Ct=new ne;Ct.setAttribute("position",new ie(K,3)),Ct.setAttribute("color",new ie(ft,3,!0)),Ct.computeVertexNormals(),Ct.computeBoundingSphere();let Mt=I(Ct);T+=et,R+=st,ct&&A.push({ob:Mt,x:It,y:St,lo:h[A.length]})}let W=document.createElement("canvas");W.width=W.height=96;let P=W.getContext("2d"),J=P.createRadialGradient(48,48,0,48,48,48);J.addColorStop(0,"rgba(19,12,8,.8)"),J.addColorStop(.5,"rgba(19,12,8,.38)"),J.addColorStop(1,"rgba(19,12,8,0)"),P.fillStyle=J,P.fillRect(0,0,96,96);let $=new qt(new Re(1.14,.86),new Ye({map:new jn(W),depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1}));$.rotation.x=-Math.PI/2,s.add($);let At=new X(114,54,93);function Z(dt,et,st,ut){m.refresh(dt,et);for(let{ob:mt,x:It,y:St,lo:ct}of A)mt.visible=(dt-It)**2+(et-St)**2<82**2,ct&&(ct.visible=!mt.visible);o.target.position.set(Math.round(dt*8)/8,st,Math.round(-et*8)/8),o.position.copy(o.target.position).add(At);for(let mt of S){let It=mt.geometry.boundingSphere.distanceToPoint(o.target.position);mt.castShadow=It<150,mt.visible=It<1210}$.position.set(dt,st+.034,-et)}return{scene:s,center:Z}}var Ae=i=>document.getElementById(i),{sin:co,cos:gl,min:lo,max:ur,PI:Zu,hypot:pl}=Math,wA=(i,t,e)=>lo(ur(i,t),e),yA=(i,t,e)=>i+(t-i)*e,Ao=(i,t,e)=>i+Math.atan2(co(t-i),gl(t-i))*e,Ku=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),qu=i=>String(i).padStart(2,"0");function T1(i){let t=document.createElement("canvas");t.width=2161,t.height=4501;let e=t.getContext("2d"),n=e.createImageData(t.width,t.height),s=new Uint32Array(n.data.buffer);for(let a=0;a<s.length;a++){let c=i.grid[a];s[a]=c===255?3298606276:c>0?1430882464:0}e.putImageData(n,0,0);let r=Ae("walkRadar").getContext("2d");function o(a,c,A){r.beginPath();for(let[l,h]of a)r.lineTo(l,h);r.lineWidth=A,r.strokeStyle=c,r.lineJoin="round",r.lineCap="round",r.stroke()}return(a,c,A)=>{let[l,h]=a;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,340,340),r.save(),r.translate(170,170),r.scale(1.53,-1.53),r.translate(-l,-h),r.drawImage(t,-500,-830,1080.5,2250.5),r.setLineDash([3,5]),o(i.path,"#ffefbf9c",1.65),r.setLineDash([]),A.length&&o([a,...A],"#f5b964",3);for(let u of Te)r.fillStyle="#ffdf9e",r.beginPath(),r.arc(...u.at,5,0,2*Zu),r.fill();r.restore(),r.save(),r.translate(170,170),r.rotate(c);let d=r.createRadialGradient(0,0,5,0,0,126);d.addColorStop(0,"#fff6c890"),d.addColorStop(1,"#f8eebe00"),r.fillStyle=d,r.beginPath(),r.moveTo(0,0),r.arc(0,0,126,-2.25,-.89),r.fill(),r.fillStyle="#bd4523",r.strokeStyle="#fff7d8",r.lineWidth=3,r.beginPath(),r.moveTo(0,-23),r.lineTo(-14,15),r.lineTo(0,10),r.lineTo(14,15),r.closePath(),r.fill(),r.stroke(),r.restore(),r.fillStyle="#fff2d6",r.textAlign="center",r.font="bold 25px Georgia",r.fillText("N",170,35)}}function ju({geometry:i,detail:t,parts:e,wood:n,grid:s,renderer:r,host:o,panorama:a,active:c}){let A=ku(s),{scene:l,center:h}=Ju(i,t,e,n),d=Gu();l.add(d.root);let u=new Ce(55,1,.08,16e3),g=T1(A),m=new Set,f=[0,0],p=[...Te[0].at],I=-Zu/2,v=I,B=.028,S=5.3,b=S,G=A.height(...p),Y=0,M=0,_=!1,T=!1,R=[],W=-1,P=null,J=0,$,At="",Z=1,dt=-1,et=0,st=null,ut=null,mt=()=>c()&&!Ae("sources").open;function It(D){clearTimeout($),Ae("walkNotice").hidden=!1,Ae("walkNotice").textContent=D,$=setTimeout(()=>Ae("walkNotice").hidden=!0,2100)}function St(){R=[],W=-1,M=0,st=null}function ct(){m.clear(),f[0]=f[1]=0,ut=null,P=null,Y=0,Ae("joystick").firstElementChild.style.transform=""}function K(D){ct(),St(),p=D===6?[-195,966]:[...Te[D].at],I=v=D===6?0:Te[D].angle,B=.028,G=A.height(...p),b=S,At="",et=-1e4,J=-1e4,xt()}function ft(D){if(mt()){if(St(),ct(),R=A.plan(p,D),W=D,J=-1e4,!R.length){St(),It("\u524D\u65B9\u6CA1\u6709\u901A\u8DEF\uFF0C\u8BF7\u56DE\u5230\u5F00\u9614\u5904\u518D\u8BD5\u3002");return}st=null,B=.026,At="",xt()}}function Ct(){R.length?(St(),xt()):ft(Z)}function Mt(){_=!_,Ae("first").classList.toggle("on",_),Ae("first").querySelector("span").textContent=_?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0",B=.025}function wt(){T=!T,Ae("fast").classList.toggle("on",T),Ae("fast").setAttribute("aria-pressed",T)}function Tt(){dt<0||(St(),ct(),a(dt))}Ae("first").onclick=Mt,Ae("fast").onclick=wt,Ae("stopAction").onclick=Ct,Ae("ringPano").onclick=Tt,Ae("goStart").onclick=()=>K(0);for(let[D,z]of Te.entries()){let nt=document.createElement("button");nt.innerHTML="<small>"+qu(D+1)+"</small>"+z.name,nt.title="\u6B65\u884C\u524D\u5F80"+z.name,nt.onclick=()=>ft(D),Ae("itinerary").appendChild(nt)}addEventListener("blur",ct),document.addEventListener("visibilitychange",ct),Ae("sources").addEventListener("close",ct),Ae("info").addEventListener("click",ct);let H=["KeyW","KeyA","KeyS","KeyD","ArrowDown","ArrowUp"];addEventListener("keydown",D=>{if(!mt()||D.metaKey||D.ctrlKey||D.altKey)return;let z=D.code;if([...H,"ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space","KeyV","KeyE"].includes(z)&&(D.preventDefault(),!D.repeat)){if(z==="Space"){Ct();return}if(z==="KeyV"){Mt();return}if(z==="KeyE"){Ae("bNear").hidden?Tt():Ae("bNear").click();return}H.includes(z)&&R.length&&St(),H.includes(z)&&(st=null),m.add(z)}}),addEventListener("keyup",D=>m.delete(D.code));let Rt=Ae("joystick");function Qt(D){let z=Rt.getBoundingClientRect(),nt=D.clientX-z.x-z.width*.5,w=D.clientY-z.y-z.height*.5,q=ur(z.width*.35,pl(nt,w));f[0]=nt/q,f[1]=-w/q,Rt.firstElementChild.style.transform="translate("+f[0]*z.width*.29+"px,"+-f[1]*z.height*.29+"px)"}Rt.onpointerdown=D=>{ut===null&&(St(),ut=D.pointerId,Rt.setPointerCapture(D.pointerId),Qt(D))},Rt.onpointermove=D=>{D.pointerId===ut&&Qt(D)},Rt.onpointerup=Rt.onpointercancel=Rt.onlostpointercapture=D=>{D.pointerId===ut&&(f[0]=f[1]=0,ut=null,Rt.firstElementChild.style.transform="")},o.addEventListener("pointerdown",D=>{!mt()||P||(P={id:D.pointerId,x:D.clientX,y:D.clientY},o.setPointerCapture(D.pointerId),st=null,J=performance.now())}),o.addEventListener("pointermove",D=>{if(!mt()||P?.id!==D.pointerId)return;let z=2.9/ur(440,lo(innerWidth,innerHeight));I-=(D.clientX-P.x)*z,B=wA(B+(D.clientY-P.y)*z,-.65,.96),P.x=D.clientX,P.y=D.clientY,J=performance.now()});let rt=D=>{D.pointerId===P?.id&&(P=null,J=performance.now())};for(let D of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(D,rt);o.addEventListener("wheel",D=>{mt()&&(D.preventDefault(),S=wA(S+D.deltaY*.004,2.6,7.8))},{passive:!1}),o.addEventListener("dblclick",()=>{mt()&&(B=.028,st=v)});function lt(){let[D,z]=p;return Ke(p,Te[4].at)<32||D>-159&&D<-97&&z>=218&&z<285?[4,"\u5BDD\u6BBF"]:z>937&&z<1018&&D>-255&&D<-119?[5,"\u5185\u57CE\u5317\u5899\u897F\u95E8"]:z>937&&z<1018&&D>=-49&&D<89?[5,"\u5185\u57CE\u5317\u5899\u4E1C\u95E8"]:z>284&&z<=985&&D>-257&&D<323?[5,"\u5185\u57CE\u5317\u533A"]:z>176&&z<=284&&D<186&&D>-225?[3,"\u5C01\u571F\u5317\u4FA7"]:Math.abs(z)<191&&Math.abs(D)<212?[3,"\u5C01\u571F"]:D>=512&&Math.abs(z)<75?[0,"\u5916\u4E1C\u95E8"]:D>=360&&D<512&&Math.abs(z)<74?[1,"\u4E1C\u95E8\u4E09\u51FA\u9619"]:D>292&&D<360&&Math.abs(z)<55?[2,"\u5185\u4E1C\u95E8"]:D>=210&&D<=292&&Math.abs(z)<24?[2,"\u5185\u57CE\u4E1C\u9053"]:D<-258&&Math.abs(z)<72?[-1,"\u897F\u95E8\u9053"]:D>-258&&D<322&&z>-370&&z<985?[-1,"\u5185\u57CE"]:D<-454||D>520||z<-803||z>1384?[-1,"\u9675\u56ED\u5916"]:[-1,"\u5185\u5916\u57CE\u95F4"]}let bt=["\u4E00\u95E8\u4E00\u9053","\u4E24\u4FA7\u9619\u53F0\u7531\u9AD8\u5230\u4F4E","\u7A7F\u8FC7\u95E8\u9053\u4FBF\u80FD\u770B\u89C1\u5C01\u571F","\u7ED5\u5C01\u571F\u5317\u884C\u53EF\u8FBE\u5BDD\u6BBF","\u6CBF\u897F\u5899\u7ED5\u884C\u53EF\u8FBE\u5317\u533A","\u5BDD\u6BBF\u4EE5\u5317\u7684\u9662\u843D\u7FA4"];function xt(){let[D,z]=lt(),nt=0;for(let E=1;E<6;E++)Ke(p,Te[E].at)<Ke(p,Te[nt].at)&&(nt=E);Z=D<0?nt:D===5?0:D+1;let w=R.length?"\u524D\u5F80"+Te[W].name+"\u3000\xB7\u3000\u4F59 "+Math.ceil(vt())+" \u7C73":D===0?"\u70B9\u5730\u540D\u81EA\u52A8\u524D\u5F80\uFF0C\u6216\u81EA\u7531\u884C\u8D70":z.includes("\u5317\u5899")?z.includes("\u897F\u95E8")?"\u592F\u53F0\u4E24\u4FA7\u5404\u4E00\u9053\uFF0C\u5BBD\u7EA6 4 \u7C73":"\u5355\u4E00\u901A\u9053\u7531\u5357\u5411\u5317\u9010\u6E10\u653E\u5BBD":bt[D]||"\u53EF\u9009\u62E9\u4E0B\u65B9\u5730\u70B9\u8FD4\u56DE\u6E38\u7EBF";dt=Ke(p,Te[1].at)<46?0:Ke(p,Te[4].at)<14&&p[1]>219&&Math.abs(p[0]+128)<23?1:-1;let q=dt!==-1?"":D===0?"pit":x<-172&&x>-255&&Math.abs(y)<150?"bronze":D===3?"tomb":"",it=z+dt+w+Z+W+q;if(it===At)return;At=it,Ae("bNear").hidden=!q,q&&(Ae("bNear").dataset.room=q,Ae("bNear").textContent={pit:"\u4E1C\u4FA7 \xB7 \u4E00\u53F7\u4FD1\u5751",bronze:"\u5C01\u571F\u897F\u4FA7 \xB7 \u94DC\u8F66\u9A6C",tomb:"\u5C01\u571F\u4E4B\u4E0B \xB7 \u5730\u5BAB\u63A8\u60F3"}[q]+"\u3000\u2197"),Ae("walkNumber").textContent=D>=0?qu(D+1)+"\u3000/\u300006":"LI  SHAN",Ae("landmark").textContent=z,Ae("travelStatus").textContent=w,Ae("ringPano").hidden=dt===-1,dt!==-1&&(Ae("ringPano").textContent="360\xB0\u3000"+(dt===0?"\u4E1C\u9619\u4E4B\u95F4":"\u5BDD\u6BBF\u524D\u5EAD")+"\u3000\u2197");for(let E=0;E<6;E++){let Q=Ae("itinerary").children[E];Q.classList.toggle("active",E===D),Q.classList.toggle("goal",E===W)}let j=R.length?"\u505C\u6B62\u884C\u8D70":"\u8D70\u5230"+Te[Z].name;Ae("stopAction").dataset.text!==j&&(Ae("stopAction").dataset.text=j,Ae("stopAction").innerHTML=R.length?"\u2161\u3000\u505C\u6B62\u884C\u8D70":j+'<svg><use href="#arr"/></svg>')}function vt(){let D=0,z=p;for(let nt of R)D+=Ke(z,nt),z=nt;return D}function Nt(D){let z=p;for(let nt of R){let w=Ke(z,nt);if(w>=D)return[z[0]+(nt[0]-z[0])*D/w,z[1]+(nt[1]-z[1])*D/w];z=nt,D-=w}return z}function Ot(D,z,nt){let w=vt(),q=w<4?ur(1.1,w*2.15):nt?11:6.55,it=Nt(4),j=Ku(p,it);v=Ao(v,j,1-Math.exp(-D*13)),!P&&z-J>1700&&(I=Ao(I,Ku(p,Nt(7)),1-Math.exp(-D*5.8))),M=yA(M,q,1-Math.exp(-D*6));let E=M*D;for(;R.length;){let Q=R[0],V=Ke(p,Q);if(E>=V)p=Q.slice(),R.shift(),E-=V;else{p=[p[0]+(Q[0]-p[0])*E/V,p[1]+(Q[1]-p[1])*E/V];break}}if(!R.length){let Q=Te[W];St(),st=Q.angle,B=.028,It("\u5DF2\u62B5\u8FBE \xB7 "+Q.name)}}function k(D,z){let nt=ot=>Number(m.has(ot)),w=T||m.has("ShiftLeft")||m.has("ShiftRight"),q=nt("ArrowRight")-nt("ArrowLeft");if(q&&(I+=q*D*1.91,st=null,J=z),R.length){Ot(D,z,w);return}st!==null&&(I=Ao(I,st,1-Math.exp(-D*4.2)),v=Ao(v,st,1-Math.exp(-D*8)));let it=nt("KeyD")-nt("KeyA")+f[0],j=nt("KeyW")+nt("ArrowUp")-nt("KeyS")-nt("ArrowDown")+f[1],E=pl(j,it),Q=E>.08?lo(1,E)*(w?10.3:2.85):0;if(!Q){M=0;return}M=yA(M,Q,1-Math.exp(-D*10));let V=I+Math.atan2(it,j);v=Ao(v,V,1-Math.exp(-D*15));let L=Math.ceil(M*D/.14),N=co(V)*M*D/L,O=gl(V)*M*D/L,tt=p[0],U=p[1];for(let ot=0;ot<L;ot++)A.clear(p[0]+N,p[1])&&(p[0]+=N),A.clear(p[0],p[1]+O)&&(p[1]+=O);pl(p[0]-tt,p[1]-U)<1e-4&&(M=0)}function C(D){if(!mt()||document.hidden){Y=0;return}let nt=Y?wA((D-Y)*.001,.001,.1):1/60;Y=D,k(nt,D);let[w,q]=p,it=A.height(w,q);G=yA(G,it,1-Math.exp(-nt*25));let j=ur(G,it-.022);d.animate(nt,M),d.root.position.set(w,j+.003,-q),d.root.rotation.y=-v,h(w,q,j,I);let E=co(I),Q=gl(I),V=_?0:S;for(let O=.08;O<V;O+=.085)if(!A.clear(w-E*O,q-Q*O)){V=ur(0,O-.12);break}b=lo(V,yA(b,V,1-Math.exp(-nt*9)));let L=_?1.59:1.47+b*.122,N=wA(-co(B)*b,-1.3,4.3);u.position.set(w-E*b,j+L+N,-q+Q*b),u.rotation.order="YXZ",u.rotation.y=-I,u.rotation.x=_?B:Math.atan2(co(B)*b+Math.tan(B)*2.7-1.28,b+5.8),u.fov=_?72:innerWidth<700?70:58,u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix(),d.root.visible=!_&&b>.71,_&&(u.position.y+=Math.sin(D*.014)*.016*lo(1,M)),xt(),D-et>70&&(g(p,I,R),et=D),r.shadowMap.needsUpdate=!0,r.render(l,u)}return{draw:C,setStart:K,clearInputs:ct,leave(){ct(),St()},go:ft}}var $u={type:"change"},El={type:"start"},ef={type:"end"},IA=new rs,tf=new fn,D1=Math.cos(70*to.DEG2RAD),Oe=new X,En=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ml=1e-6,vA=class extends Wr{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zi.ROTATE,MIDDLE:zi.DOLLY,RIGHT:zi.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new tn,this._lastTargetPosition=new X,this._quat=new tn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new X,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new X,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=U1.bind(this),this._onPointerDown=R1.bind(this),this._onPointerUp=F1.bind(this),this._onContextMenu=H1.bind(this),this._onMouseWheel=N1.bind(this),this._onKeyDown=O1.bind(this),this._onTouchStart=G1.bind(this),this._onTouchMove=k1.bind(this),this._onMouseDown=P1.bind(this),this._onMouseMove=L1.bind(this),this._interceptControlDown=z1.bind(this),this._interceptControlUp=V1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($u),this.update(),this.state=fe.NONE}update(t=null){let e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Oe.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let A=new X(this._mouse.x,this._mouse.y,0);A.unproject(this.object),this.object.position.sub(A).add(a),this.object.updateMatrixWorld(),o=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(IA.origin.copy(this.object.position),IA.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(IA.direction))<D1?this.object.lookAt(this.target):(tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),IA.intersectPlane(tf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ml||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ml||this._lastTargetPosition.distanceToSquared(this.target)>ml?(this.dispatchEvent($u),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Oe.copy(s).sub(this.target);let r=Oe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function R1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function U1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function F1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ef),this.state=fe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function P1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(El)}function L1(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function N1(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(El),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ef))}function O1(i){this.enabled!==!1&&this._handleKeyDown(i)}function G1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(El)}function k1(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function H1(i){this.enabled!==!1&&i.preventDefault()}function z1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nf=[["\u300A\u53F2\u8BB0\u300B\u5377\u516D \xB7 \u79E6\u59CB\u7687\u672C\u7EAA\uFF0C\u4E09\u5341\u4E03\u5E74\u4E5D\u6708","https://ancient-china-books.github.io/shiji/OEBPS/Text/006.htm"],["\u9655\u897F\u5E1D\u738B\u9675\u5893\u5FD7 \xB7 \u5893\u5BA4\u5C3A\u5EA6\u7684\u4E24\u79CD\u7269\u63A2\u89E3\u91CA\uFF0C\u7B2C94\u9875","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=106"],["Scientific Reports \xB7 \u79E6\u9675\u5C01\u571F\u4E0A\u65B9\u6C5E\u7684\u6FC0\u5149\u96F7\u8FBE\u6D4B\u91CF","https://www.nature.com/articles/s41598-020-67305-x"],["\u897F\u5317\u5927\u5B66\u5B66\u62A5 \xB7 \u79E6\u59CB\u7687\u9675\u6240\u89C1\u5E1D\u56FD\u6587\u660E\u5B87\u5B99\u89C2","https://html.rhhz.net/XBDXXBZSKXB/file-2018-3-24-2.html"],["\u65B0\u6D6A\u56FE\u96C6 \xB7 \u5730\u5BAB\u60F3\u8C61\u753B\u548C\u6A21\u62DF\u5C55\u9648\uFF0C\u4EC5\u4F5C\u6784\u56FE\u53C2\u8003","https://k.sina.cn/article_7018530786_p1a25647e200100rnnj.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u8896\u624B\u4FD1 K0006","https://bmy.com.cn/impor_collections/426.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u94DC\u9E64 K0007","https://bmy.com.cn/impor_collections/421.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u79E6\u9752\u94DC\u5929\u9E45 K0007","https://www.bmy.com.cn/impor_collections/422.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u4E00\u53F7\u5751","https://www.bmy.com.cn/pitone.html"],["\u4E2D\u5FB7\u5408\u4F5C\u7814\u7A76 \xB7 \u5175\u9A6C\u4FD1\u5751\u6728\u6784\u548C\u8FC7\u6D1E","https://www.arc.ed.tum.de/fileadmin/w00cgv/rkk/media_rkk/downloads/BLD_AH_83_Teil1.pdf#page=46"],["\u6545\u5BAB\u535A\u7269\u9662 \xB7 \u79E6\u9676\u9A6C","https://www.dpm.org.cn/collection/sculpture/234238.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u771F\u5F69\u79E6\u4FD1","https://bmy.com.cn/news/news/993.html"],["\u79E6\u9675\u535A\u7269\u9662 \xB7 \u94DC\u8F66\u9A6C\u53CA\u966A\u846C\u5751","https://www.bmy.com.cn/guide/scenic.html?tid=2"],["\u4E2D\u56FD\u673A\u68B0\u5DE5\u7A0B\u6570\u5B57\u535A\u7269\u9986 \xB7 \u4E8C\u53F7\u94DC\u8F66\u9A6C","https://museum.cmes.org/machinery/mechanism/detail/09a26db461f64e90b45492091e7f32de"],["\u592E\u89C6\u65B0\u95FB \xB7 \u94DC\u8F66\u9A6C\u539F\u5F69\u7814\u7A76","https://www.yangtse.com/news/yw/202508/t20250824_254304.html"],["\u4E2D\u65B0\u793E \xB7 2025 \u5E74\u79E6\u9675\u4E1C\u95E8\u65B0\u53D1\u73B0","https://www.chinanews.com.cn/cul/2026/01-19/10554869.shtml"],["\u300A\u6587\u7269\u300B\u7B80\u62A5 \xB7 \u4E1C\u95E8\u5357\u4FA7\u9644\u5C5E\u5EFA\u7B51","https://www.zgwwcbcm.com/newsinfo/7316015.html"],["\u79E6\u59CB\u7687\u5E1D\u9675\u535A\u7269\u9662 \xB7 \u56DB\u5341\u5E74\u8003\u53E4\u4E0E\u4FDD\u62A4","https://www.bmy.com.cn/news/news/1618.html"],["\u6BB5\u6E05\u6CE2\u3001\u5B59\u4F1F\u521A \xB7 \u79E6\u59CB\u7687\u5E1D\u9675\u8003\u53E4\u4E94\u5E74\u8BB0","https://www.shanghaimuseum.net/resource/museum_files/resource_files/20150521/babd7d63-5244-43c8-9dd2-abba0715256f.pdf#page=47"],["\u9655\u897F\u5730\u65B9\u5FD7 \xB7 \u9675\u56ED\u5E03\u5C40\u53CA\u9057\u5740\u56FE","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=107"],["Antiquity \xB7 2025 \u5E74\u8BBA\u6587\u56FE 2B","https://doi.org/10.15184/aqy.2025.10172"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u5C01\u571F\u5C3A\u5BF8\u4E0E\u9675\u5BDD\u5236\u5EA6","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552689.shtml"],["\u9655\u897F\u5386\u53F2\u535A\u7269\u9986 \xB7 \u9675\u56ED\u8003\u53E4\u52D8\u63A2","https://www.sxhm.com/info/news/detail/12057.html"],["\u5916\u57CE\u4E1C\u95E8\u53D1\u6398 \xB7 \u4E00\u95E8\u4E00\u9053","https://sn.ifeng.com/c/8D4JBVIZ7CI"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u53F2\u6599\u4E0E\u9675\u56ED\u8425\u5EFA","https://www.cssn.cn/skgz/bwyc/202304/t20230426_5624859.shtml"],["\u5730\u5F62\u6570\u636E \xB7 Mapzen Terrain Tiles \u4E0E USGS","https://github.com/tilezen/joerd/blob/master/docs/attribution.md"],["\u5DE5\u4F5C\u65B9\u6CD5\u53C2\u8003 \xB7 w1379 \u7231\u4E01\u5821\u8001\u57CE","https://github.com/w1379/Edinburgh-Through-the-Lens"]];var kt=i=>document.getElementById(i),go=i=>[...document.querySelectorAll(i)],gr=i=>String(i).padStart(2,"0"),Cl=document.getElementById("inline-media"),uo=Cl?JSON.parse(Cl.textContent):null;Cl?.remove();function wl(i,t){if(!uo)return"media/"+i;let e=atob(uo[i]),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);let s=new Blob([n],{type:t});return delete uo[i],URL.createObjectURL(s)}var Bl=new Map;function FA(i){let t=(typeof i=="number"?gr(i):i)+".jpg";return Bl.has(t)||Bl.set(t,wl(t,"image/jpeg")),Bl.get(t)}var pr=["\u5C71\u9675","\u4E09\u51FA\u9619","\u5185\u57CE\u4E1C\u95E8","\u5BDD\u6BBF","\u5468\u57A3","\u9A8A\u5C71\u5317\u9E93","\u5185\u5916\u57CE","\u5916\u57CE\u4E1C\u95E8","\u6BCD\u9619","\u957F\u5ECA","\u6A90\u4E0B","\u9675\u4FA7\u4E4B\u5BDD","\u5317\u671B","\u8986\u6597\u5C01\u571F"],W1=[39,32,27,26,42,32,37,31,29,34,46,58,40,44],xl=[6,2,12,4],le="front",ui=0,QA=0,mr=0,qi=0;function rf(){let i=xl[QA];kt("back").src=FA(i),kt("back").alt=pr[i-1],kt("heroNum").innerHTML="<em>"+gr(QA+1)+"</em>"+pr[i-1]}rf();function yl(i,t){[...kt(i).children].forEach((e,n)=>{e.classList.toggle("sel",t===n),e.setAttribute("aria-pressed",t===n)})}function Il(i){ui=(i+14)%14,kt("plate").src=FA(ui+1),kt("plate").alt=pr[ui],kt("cap").textContent=pr[ui],kt("caption").textContent=gr(ui+1)+"  /  14\u3000\u3000"+W1[ui]+" mm",yl("thumblist",ui),kt("thumblist").children[ui].scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})}function vl(i){le==="front"?(QA=(QA+i+xl.length)%xl.length,rf()):le==="album"?Il(ui+i):le==="model"?Eo((mr+i+6)%6):le==="look"&&Ql(1-qi)}go(".next").forEach(i=>i.onclick=()=>vl(1));go(".prev").forEach(i=>i.onclick=()=>vl(-1));for(let i=0;i<14;i++){let t=document.createElement("button");t.title=pr[i],t.innerHTML='<img loading="lazy" alt="'+pr[i]+'" src="'+FA("t"+gr(i+1))+'">',t.onclick=()=>Il(i),kt("thumblist").append(t)}var TA,SA,of,fo=null,mo=!1,dr,DA="tomb";function Sl(i,t=0){DA=i,ri("below",t)}function ri(i,t=0){if(le==="below"&&i!=="below"&&dr?.clear(),i!=="movie"&&location.protocol!=="file:"){let e=i==="below"?DA:i==="journey"?"walk":i;location.hash.slice(1)!==e&&history.replaceState(null,"",location.pathname+location.search+(i==="front"?"":"#"+e))}if(le==="journey"&&i!=="journey"&&TA?.leave(),i!=="look"&&(mo=!1),le==="movie"&&kt("film").pause(),le=i,document.body.classList.toggle("sand",i==="model"),go("section").forEach(e=>e.hidden=e.id!==i),go("nav button").forEach(e=>e.classList.toggle("active",e.dataset.nav===i)),kt("loading").hidden=!0,i==="album"&&Il(ui),i==="model"||i==="look"||i==="journey"||i==="below"){if(!on)try{J1()}catch{kt("loading").textContent="\u6B64\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u542F\u52A8 WebGL\uFF0C\u8BF7\u4F7F\u7528\u542F\u7528\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u3002",kt("loading").hidden=!1;return}if(i==="below"){kt("bHost").append(Rn),_l(),dr??=Ou(Rn,on,()=>le==="below",Sl,wl),dr.open(DA,t);return}kt(i==="model"?"sandHost":i==="journey"?"footHost":"panoHost").append(Rn),_l(),i==="model"?cf():i==="journey"?K1():(kt("returnWalk").textContent=mo?"\u2190\u3000\u7EE7\u7EED\u884C\u8D70":"\u4ECE\u8FD9\u91CC\u8D77\u6B65\u3000\u2197",Ql(qi))}}go("[data-nav]").forEach(i=>i.onclick=()=>{i.dataset.nav==="below"&&(DA="tomb"),i.id==="returnWalk"&&!mo&&(fo=qi===0?1:4),ri(i.dataset.nav)});kt("bNear").onclick=()=>Sl(kt("bNear").dataset.room);kt("bCompare").onclick=()=>{dr?.clear(),kt("sources").showModal(),kt("compare").scrollIntoView({block:"start"})};kt("mapEnter").onclick=()=>{fo=[0,3,1,4,5,6][mr],ri("journey")};kt("play").onclick=()=>{ri("movie"),kt("film").src||(kt("film").src=wl("lishan.mp4","video/mp4")),kt("film").currentTime=0,kt("film").play().catch(()=>{})};kt("leave").onclick=()=>ri("front");kt("film").onended=()=>ri("front");kt("info").onclick=()=>{dr?.clear(),kt("sources").showModal(),kt("sources").scrollTop=0};kt("dismiss").onclick=()=>kt("sources").close();kt("sources").onclick=i=>{i.target===kt("sources")&&i.clientX<kt("sources").getBoundingClientRect().left&&kt("sources").close()};for(let[i,t]of nf){let e=document.createElement("a");e.href=t,e.target="_blank",e.rel="noopener",e.textContent=i,kt("refs").append(e,document.createElement("br"))}addEventListener("keydown",i=>{kt("sources").open||(i.key==="Escape"&&ri(le==="below"||le==="look"&&mo?"journey":"front"),(i.key==="ArrowRight"||i.key==="ArrowLeft")&&vl(i.key==="ArrowLeft"?-1:1))});var Rn=document.createElement("div");Rn.id="canvasHost";var on,Ie,po,fi,Ml,Ji,RA,Dn,bA,oi=!0,X1=[["\u53CC\u91CD\u57CE\u57A3","\u5916\u57CE\u5357\u5317\u957F\u7EA6 2187 \u7C73\uFF0C\u5185\u57CE\u5357\u5317\u957F\u7EA6 1355 \u7C73\u3002\u56FE\u4E2D\u6807\u51FA\u4E24\u91CD\u57CE\u57A3\u7684\u4E5D\u5904\u95E8\u5740\u30022025 \u5E74\u4E1C\u95E8\u533A\u65B0\u53D1\u73B0\u7684\u53E6\u4E00\u95E8\u9053\u5C1A\u672A\u5EFA\u5165\u3002","\u5916\u57CE  974 \xD7 2187 m",[0,0,258],[2530,2200,-1030]],["\u8986\u6597\u5C01\u571F","\u5C01\u571F\u5728\u5185\u57CE\u5357\u90E8\uFF0C\u8F6E\u5ED3\u8FD1\u65B9\u5F62\u3002\u6B64\u5904\u53D6\u73B0\u5B58\u5C3A\u5EA6\uFF0C\u79E6\u4EE3\u7684\u539F\u9AD8\u5C1A\u6709\u4E89\u8BAE\u3002","\u53C2\u8003\u9AD8\u5EA6  52.5 m",[0,24,0],[454,308,475]],["\u4E1C\u95E8\u4E09\u51FA\u9619","\u4ECE\u5916\u4E1C\u95E8\u8D70\u5411\u5185\u4E1C\u95E8\uFF0C\u9619\u53F0\u6309\u65E9\u671F\u4E09\u51FA\u9619\u8BF4\u63A8\u60F3\u3002\u65B0\u53D1\u6398\u5BF9\u5357\u4FA7\u9644\u5C5E\u5EFA\u7B51\u53E6\u6709\u5ECA\u5E91\u5F0F\u9AD8\u53F0\u7684\u89E3\u91CA\u3002","\u4E1C\u4FA7 \xB7 \u5185\u5916\u57CE\u4E4B\u95F4",[412,8,0],[130,65,-86]],["\u5BDD\u6BBF","\u5C01\u571F\u897F\u5317\u4FA7\u7684\u5BDD\u6BBF\u9057\u5740\u53EF\u89C1\u9AD8\u53F0\u548C\u56DE\u5ECA\u3002\u6728\u6784\u6BBF\u8EAB\u4E0E\u7070\u74E6\u5C4B\u9762\uFF0C\u662F\u5728\u57FA\u5740\u4E0A\u4F5C\u7684\u63A8\u60F3\u3002","\u53C2\u8003\u8303\u56F4  57 \xD7 62 m",[-128,1,251],[59,53,-74]],["\u5185\u57CE\u5317\u533A","\u5185\u57CE\u5317\u5899\u4E24\u95E8\u8DDD\u897F\u5317\u89D2\u7EA6 70 \u7C73\u548C 275 \u7C73\u3002\u897F\u95E8\u4E24\u9053\u5939\u53F0\uFF0C\u4E1C\u95E8\u4E00\u9053\u5317\u5BBD\u5357\u7A84\u3002","\u897F\u4FA7\u9662\u843D \xB7 \u4E1C\u4FA7\u5893\u533A",[12,-11,609],[247,695,-728]],["\u5317\u5899\u53CC\u95E8","\u4E24\u5904\u95E8\u5740\u5747\u6309\u52D8\u63A2\u8D44\u6599\u4FEE\u8BA2\uFF0C\u897F\u95E8\u4E2D\u592E\u592F\u53F0\u4E24\u4FA7\u5404\u6709\u4E00\u9053\u3002\u4E1C\u95E8\u5185\u7A84\u5916\u5BBD\u3002\u4E0A\u90E8\u5EFA\u7B51\u4ECD\u5C5E\u63A8\u60F3\u3002","\u4ECE\u897F\u5317\u89D2\u5411\u4E1C\u7EA6 70 m \u4E0E 275 m",[-96,-20,985],[9,226,-346]]],sf=i=>new X(i[0],i[1],-i[2]);function J1(){on=new gA({antialias:!0,alpha:!0,powerPreference:"high-performance"}),on.setPixelRatio(Math.min(devicePixelRatio,1.7)),on.shadowMap.enabled=!0,on.shadowMap.type=ma,on.shadowMap.autoUpdate=!1,Rn.append(on.domElement),po=new pn,fi=new Ce(36,1,1,18e3),Ie=new vA(fi,on.domElement),Ie.enableDamping=!0,Ie.dampingFactor=.16,Ie.rotateSpeed=.64,Ie.maxPolarAngle=1.42,Ie.minPolarAngle=.03,Ie.minDistance=30,Ie.maxDistance=9500,Ie.screenSpacePanning=!1,Ie.addEventListener("change",()=>{oi=!0});let i=new vn(16774629,15196117,1.48);po.add(i),Dn=new cn(16773850,2.28),Dn.castShadow=!0,po.add(Dn,Dn.target),Dn.shadow.mapSize.set(4096,4096),Dn.shadow.bias=-45e-6,Dn.shadow.normalBias=.35,Dn.shadow.camera.near=15,Dn.shadow.camera.far=7200,Ml=new pn,Ji=new Ce(70,1,.05,10),RA=new qt(new Fe(2,96,64).scale(-1,1,1),new Ye({color:16777215})),Ml.add(RA),q1(),af()}function _l(){if(!on)return;let i=innerWidth,t=innerHeight;on.setPixelRatio(Math.min(devicePixelRatio,le==="journey"||le==="below"?1.32:1.7)),on.setSize(i,t,!1);for(let e of[Ji,fi])e.aspect=i/t,e.updateProjectionMatrix();fi.setViewOffset(i,t,i<=850?0:-.091*i,i<=850?-.078*t:0,i,t),Ie.enabled=le==="model",oi=!0}addEventListener("resize",_l);function af(){if(requestAnimationFrame(af),le==="below"){dr?.draw(performance.now());return}if(le==="journey"){TA?.draw(performance.now());return}if(le==="model"){if(Ie.update(),!oi)return;fi.near=Math.max(.25,Ie.getDistance()*.008),fi.updateProjectionMatrix(),kt("north").style.transform="rotate("+Ie.getAzimuthalAngle()+"rad)",on.render(po,fi)}else if(le==="look"&&oi)Ji.rotation.order="YXZ",Ji.rotation.y=bl,Ji.rotation.x=UA,Ji.fov=Ki,Ji.updateProjectionMatrix(),on.render(Ml,Ji);else return;oi=!1}async function Af(i){if(uo){let e=atob(uo[i]),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new Response(n)}let t=await fetch("media/"+i);if(!t.ok)throw new Error(i+" HTTP "+t.status);return t}async function fr(i){let t=await Af(i+".bin");return new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}async function K1(){kt("loading").textContent="\u6B63\u5728\u51C6\u5907\u6B65\u884C\u8DEF\u7EBF\u2026",kt("loading").hidden=!1,SA||(SA=(async()=>{let[,i,t,e,...n]=await Promise.all([cf(),Af("parts.json").then(s=>s.json()),fr("detail"),fr("walk"),fr("pine"),fr("elm"),fr("red")]);return ju({geometry:of,detail:t,parts:i,wood:n,grid:new Uint8Array(e),renderer:on,host:Rn,active:()=>le==="journey",panorama:s=>{qi=s,mo=!0,ri("look")}})})());try{TA=await SA,le==="journey"&&(fo!==null&&(TA.setStart(fo),fo=null),kt("loading").hidden=!0)}catch(i){SA=null,console.error(i),le==="journey"&&(kt("loading").hidden=!1,kt("loading").textContent="\u6B65\u884C\u573A\u666F\u672A\u80FD\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u6B65\u884C\u6E38\u89C8\u300D\u3002")}}async function cf(){bA||(bA=(async()=>{let i=await fr("mesh"),t=new Float32Array(i),e=new Uint8Array(i),n=t.length/4,s=new Float32Array(n*3),r=new Uint8Array(n*3),o=Array.from({length:256},(A,l)=>Math.round(se.colorSpaceToWorking(new Gt(l/255,0,0),Be).r*255));for(let A=0;A<n;A++){let l=A*3,h=A*4;s[l]=t[h],s[l+1]=t[h+2],s[l+2]=-t[h+1];let d=h*4+12;r[l]=o[e[d]],r[l+1]=o[e[d+1]],r[l+2]=o[e[d+2]]}let a=new ne;a.setAttribute("position",new ie(s,3)),a.setAttribute("color",new ie(r,3,!0)),a.computeVertexNormals(),a.computeBoundingSphere(),of=a;let c=new qt(a,new ti({vertexColors:!0,side:pe}));c.castShadow=c.receiveShadow=!0,po.add(c)})()),le==="model"&&(kt("loading").textContent="\u6B63\u5728\u5C55\u5F00\u573A\u666F\u2026",kt("loading").hidden=!1);try{await bA,le==="model"&&(Eo(mr),kt("loading").hidden=!0)}catch(i){if(bA=null,le!=="model")throw i;console.error(i),kt("loading").textContent="\u6A21\u578B\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u4E09\u7EF4\u6C99\u76D8\u300D\u3002"}}function Eo(i){mr=i,yl("places",i);let[t,e,n,s,r]=X1[i];kt("chapter").textContent=gr(i+1)+"\u3000/\u300006",kt("focus").textContent=t,kt("story").textContent=e,kt("measure").textContent=n,Ie.reset(),Ie.target.copy(sf(s)),fi.position.copy(Ie.target).addScaledVector(sf(r),Math.max(1,(i===0?1.35:1.05)/fi.aspect)),Ie.update();let o=[1820,510,206,155,626,200][i],a=Dn.shadow.camera;Dn.target.position.copy(Ie.target),Dn.position.copy(Ie.target).add(new X(2110,2150,1850)),a.left=a.bottom=-o,a.right=a.top=o,a.updateProjectionMatrix(),Dn.shadow.needsUpdate=!0,on.shadowMap.needsUpdate=!0,oi=!0}function lf(i){fi.position.sub(Ie.target).multiplyScalar(i).add(Ie.target),Ie.update(),oi=!0}kt("plus").onclick=()=>lf(.74);kt("minus").onclick=()=>lf(1.36);kt("reset").onclick=()=>Eo(mr);[...kt("places").children].forEach((i,t)=>i.onclick=()=>Eo(t));var UA=.11,bl=0,Ki=72,ho=[];function hf(){UA=.105,bl=Math.PI/2,Ki=innerWidth<780?87:69,oi=!0}function Ql(i){if(qi=i,yl("panos",qi),kt("pName").textContent=i?"\u5BDD\u6BBF\u524D\u5EAD":"\u4E1C\u9619\u4E4B\u95F4",hf(),ho[i])kt("loading").hidden=!!ho[i].image;else{kt("loading").textContent="\u6B63\u5728\u52A0\u8F7D\u5168\u666F\u2026",kt("loading").hidden=!1;let t=new Yr().load(FA("P"+gr(i+1)),()=>{le==="look"&&qi===i&&(oi=!0,kt("loading").hidden=!0)},void 0,()=>{ho[i]=null,le==="look"&&qi===i&&(kt("loading").textContent="\u5168\u666F\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u673A\u4F4D\u3002")});t.colorSpace=Be,t.anisotropy=6,ho[i]=t}RA.material.map=ho[i],RA.material.needsUpdate=!0}[...kt("panos").children].forEach((i,t)=>i.onclick=()=>Ql(t));function q1(){let i=new Map,t=(s,r,o)=>Math.min(o,Math.max(r,s)),e,n=()=>{let[s,r]=i.values();return Math.hypot(s[0]-r[0],s[1]-r[1])};Rn.onpointerdown=s=>{le==="look"&&(Rn.setPointerCapture(s.pointerId),i.set(s.pointerId,[s.clientX,s.clientY]),i.size===2&&(e=n()))},Rn.onpointermove=s=>{if(!i.has(s.pointerId)||le!=="look")return;let[r,o]=i.get(s.pointerId);if(i.set(s.pointerId,[s.clientX,s.clientY]),i.size===2){let a=n();Ki=t(Ki*e/Math.max(1,a),33,100),e=a}else bl+=(s.clientX-r)*Ki*.017/innerHeight,UA=t(UA+(s.clientY-o)*Ki*.017/innerHeight,-1.53,1.53);oi=!0},Rn.onpointercancel=Rn.onpointerup=s=>i.delete(s.pointerId),Rn.onwheel=s=>{le==="look"&&(s.preventDefault(),Ki=t(Ki+s.deltaY*.055,33,100),oi=!0)},Rn.ondblclick=()=>{le==="model"&&Eo(mr),le==="look"&&hf()}}function uf(){let[i,t]=location.hash.slice(1).split("/");["tomb","pit","bronze"].includes(i)?Sl(i,t==="overview"?1:t==="cutaway"?4:parseInt(t||"1")-1):i==="walk"?ri("journey"):["model","look","album","front"].includes(i)?ri(i):ri("front")}uf();addEventListener("hashchange",uf);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
