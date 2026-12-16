(()=>{var si={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fc=0,Ko=1,pc=2;var qo=1,AA=2,Mn=3,Un=0,De=1,Se=2,On=0,mi=1,Zo=2,jo=3,$o=4,gc=5,jn=100,mc=101,Ec=102,Bc=103,Cc=104,_c=200,Mc=201,xc=202,Ic=203,Or=204,Gr=205,wc=206,yc=207,vc=208,Qc=209,Sc=210,bc=211,Dc=212,Tc=213,Rc=214,oA=0,aA=1,cA=2,Fn=3,lA=4,hA=5,uA=6,dA=7,fA=0,Uc=1,Fc=2,Gn=0,Pc=1,Lc=2,Nc=3,Oc=4,Gc=5,kc=6,Hc=7;var ta=300,Ii=301,wi=302,pA=303,gA=304,tr=306,$n=1e3,Zn=1001,kr=1002,ze=1003,zc=1004;var er=1005;var Ge=1006,mA=1007;var xn=1008,ea=1008,gn=1009,na=1010,ia=1011,os=1012,EA=1013,Ai=1014,mn=1015,as=1016,BA=1017,CA=1018,cs=1020,sa=35902,ra=35899,Aa=1021,oa=1022,Ye=1023,qi=1026,ls=1027,hs=1028,_A=1029,aa=1030,MA=1031;var xA=1033,nr=33776,ir=33777,sr=33778,rr=33779,IA=35840,wA=35841,yA=35842,vA=35843,QA=36196,SA=37492,bA=37496,DA=37808,TA=37809,RA=37810,UA=37811,FA=37812,PA=37813,LA=37814,NA=37815,OA=37816,GA=37817,kA=37818,HA=37819,zA=37820,VA=37821,YA=36492,WA=36494,JA=36495,XA=36283,KA=36284,qA=36285,ZA=36286;var Rs=2300,Hr=2301,Lr=2302,ko=2400,Ho=2401,zo=2402;var Vc=3200,Yc=3201;var jA=0,Wc=1,kn="",ve="srgb",Ei="srgb-linear",Us="linear",te="srgb";var gi=7680;var Vo=519,Jc=512,Xc=513,Kc=514,ca=515,qc=516,Zc=517,jc=518,$c=519,Yo=35044,la=35048;var ha="300 es",fn=2e3,Fs=2001;var Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,A=s.length;r<A;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wa=1234567,Ds=Math.PI/180,Zi=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function ua(i,t){return(i%t+t)%t}function lh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function hh(i,t,e){return i!==t?(e-i)/(t-i):0}function Ts(i,t,e){return(1-e)*i+e*t}function uh(i,t,e,n){return Ts(i,t,1-Math.exp(-e*n))}function dh(i,t=1){return t-Math.abs(ua(i,t*2)-t)}function fh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ph(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mh(i,t){return i+Math.random()*(t-i)}function Eh(i){return i*(.5-Math.random())}function Bh(i){i!==void 0&&(Wa=i);let t=Wa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ch(i){return i*Ds}function _h(i){return i*Zi}function Mh(i){return(i&i-1)===0&&i!==0}function xh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wh(i,t,e,n,s){let r=Math.cos,A=Math.sin,o=r(e/2),c=A(e/2),a=r((t+n)/2),l=A((t+n)/2),u=r((t-n)/2),d=A((t-n)/2),f=r((n-t)/2),m=A((n-t)/2);switch(s){case"XYX":i.set(o*l,c*u,c*d,o*a);break;case"YZY":i.set(c*d,o*l,c*u,o*a);break;case"ZXZ":i.set(c*u,c*d,o*l,o*a);break;case"XZX":i.set(o*l,c*m,c*f,o*a);break;case"YXY":i.set(c*f,o*l,c*m,o*a);break;case"ZYZ":i.set(c*m,c*f,o*l,o*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var da={DEG2RAD:Ds,RAD2DEG:Zi,generateUUID:us,clamp:Jt,euclideanModulo:ua,mapLinear:lh,inverseLerp:hh,lerp:Ts,damp:uh,pingpong:dh,smoothstep:fh,smootherstep:ph,randInt:gh,randFloat:mh,randFloatSpread:Eh,seededRandom:Bh,degToRad:Ch,radToDeg:_h,isPowerOfTwo:Mh,ceilPowerOfTwo:xh,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:wh,normalize:Oe,denormalize:Xi},kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,A=this.y-t.y;return this.x=r*n-A*s+t.x,this.y=r*s+A*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,A,o){let c=n[s+0],a=n[s+1],l=n[s+2],u=n[s+3],d=r[A+0],f=r[A+1],m=r[A+2],B=r[A+3];if(o===0){t[e+0]=c,t[e+1]=a,t[e+2]=l,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=B;return}if(u!==B||c!==d||a!==f||l!==m){let p=1-o,h=c*d+a*f+l*m+u*B,w=h>=0?1:-1,I=1-h*h;if(I>Number.EPSILON){let v=Math.sqrt(I),Q=Math.atan2(v,h*w);p=Math.sin(p*Q)/v,o=Math.sin(o*Q)/v}let E=o*w;if(c=c*p+d*E,a=a*p+f*E,l=l*p+m*E,u=u*p+B*E,p===1-o){let v=1/Math.sqrt(c*c+a*a+l*l+u*u);c*=v,a*=v,l*=v,u*=v}}t[e]=c,t[e+1]=a,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,A){let o=n[s],c=n[s+1],a=n[s+2],l=n[s+3],u=r[A],d=r[A+1],f=r[A+2],m=r[A+3];return t[e]=o*m+l*u+c*f-a*d,t[e+1]=c*m+l*d+a*u-o*f,t[e+2]=a*m+l*f+o*d-c*u,t[e+3]=l*m-o*u-c*d-a*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,A=t._order,o=Math.cos,c=Math.sin,a=o(n/2),l=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(A){case"XYZ":this._x=d*l*u+a*f*m,this._y=a*f*u-d*l*m,this._z=a*l*m+d*f*u,this._w=a*l*u-d*f*m;break;case"YXZ":this._x=d*l*u+a*f*m,this._y=a*f*u-d*l*m,this._z=a*l*m-d*f*u,this._w=a*l*u+d*f*m;break;case"ZXY":this._x=d*l*u-a*f*m,this._y=a*f*u+d*l*m,this._z=a*l*m+d*f*u,this._w=a*l*u-d*f*m;break;case"ZYX":this._x=d*l*u-a*f*m,this._y=a*f*u+d*l*m,this._z=a*l*m-d*f*u,this._w=a*l*u+d*f*m;break;case"YZX":this._x=d*l*u+a*f*m,this._y=a*f*u+d*l*m,this._z=a*l*m-d*f*u,this._w=a*l*u-d*f*m;break;case"XZY":this._x=d*l*u-a*f*m,this._y=a*f*u-d*l*m,this._z=a*l*m+d*f*u,this._w=a*l*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+A)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],A=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-a)*f,this._z=(A-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(l-c)/f,this._x=.25*f,this._y=(s+A)/f,this._z=(r+a)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-a)/f,this._x=(s+A)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(A-s)/f,this._x=(r+a)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,A=t._w,o=e._x,c=e._y,a=e._z,l=e._w;return this._x=n*l+A*o+s*a-r*c,this._y=s*l+A*c+r*o-n*a,this._z=r*l+A*a+n*c-s*o,this._w=A*l-n*o-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,A=this._w,o=A*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=A,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*A+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let a=Math.sqrt(c),l=Math.atan2(a,o),u=Math.sin((1-e)*l)/a,d=Math.sin(e*l)/a;return this._w=A*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ja.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ja.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,A=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*A,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*A,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*A,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,A=t.y,o=t.z,c=t.w,a=2*(A*s-o*n),l=2*(o*e-r*s),u=2*(r*n-A*e);return this.x=e+c*a+A*u-o*l,this.y=n+c*l+o*a-r*u,this.z=s+c*u+r*l-A*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,A=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*A-n*c,this.z=n*o-s*A,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new G,Ja=new on,Yt=class i{constructor(t,e,n,s,r,A,o,c,a){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,A,o,c,a)}set(t,e,n,s,r,A,o,c,a){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=A,l[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,A=n[0],o=n[3],c=n[6],a=n[1],l=n[4],u=n[7],d=n[2],f=n[5],m=n[8],B=s[0],p=s[3],h=s[6],w=s[1],I=s[4],E=s[7],v=s[2],Q=s[5],T=s[8];return r[0]=A*B+o*w+c*v,r[3]=A*p+o*I+c*Q,r[6]=A*h+o*E+c*T,r[1]=a*B+l*w+u*v,r[4]=a*p+l*I+u*Q,r[7]=a*h+l*E+u*T,r[2]=d*B+f*w+m*v,r[5]=d*p+f*I+m*Q,r[8]=d*h+f*E+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],A=t[4],o=t[5],c=t[6],a=t[7],l=t[8];return e*A*l-e*o*a-n*r*l+n*o*c+s*r*a-s*A*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],A=t[4],o=t[5],c=t[6],a=t[7],l=t[8],u=l*A-o*a,d=o*c-l*r,f=a*r-A*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/m;return t[0]=u*B,t[1]=(s*a-l*n)*B,t[2]=(o*n-s*A)*B,t[3]=d*B,t[4]=(l*e-s*c)*B,t[5]=(s*r-o*e)*B,t[6]=f*B,t[7]=(n*c-a*e)*B,t[8]=(A*e-n*r)*B,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,A,o){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*A+a*o)+A+t,-s*a,s*c,-s*(-a*A+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Co=new Yt;function fa(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tl(){let i=ji("canvas");return i.style.display="block",i}var Xa={};function $i(i){i in Xa||(Xa[i]=!0,console.warn(i))}function el(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ka=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qa=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yh(){let i={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(s,r,A){return this.enabled===!1||r===A||!r||!A||(this.spaces[r].transfer===te&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[A].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[A].fromXYZ)),this.spaces[A].transfer===te&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,A){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[A].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ei]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:Ka,fromXYZ:qa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:te,toXYZ:Ka,fromXYZ:qa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),i}var Xt=yh();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,zr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ui===void 0&&(Ui=ji("canvas")),Ui.width=t.width,Ui.height=t.height;let s=Ui.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let A=0;A<r.length;A++)r[A]=Rn(r[A]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vh=0,ts=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let A=0,o=s.length;A<o;A++)s[A].isDataTexture?r.push(_o(s[A].image)):r.push(_o(s[A]))}else r=_o(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qh=0,Mo=new G,Pe=class i extends Cn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Ge,A=xn,o=Ye,c=gn,a=i.DEFAULT_ANISOTROPY,l=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=us(),this.name="",this.source=new ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=A,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ta)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=ta;Pe.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,A=t.elements;return this.x=A[0]*e+A[4]*n+A[8]*s+A[12]*r,this.y=A[1]*e+A[5]*n+A[9]*s+A[13]*r,this.z=A[2]*e+A[6]*n+A[10]*s+A[14]*r,this.w=A[3]*e+A[7]*n+A[11]*s+A[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,a=c[0],l=c[4],u=c[8],d=c[1],f=c[5],m=c[9],B=c[2],p=c[6],h=c[10];if(Math.abs(l-d)<.01&&Math.abs(u-B)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+B)<.1&&Math.abs(m+p)<.1&&Math.abs(a+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(a+1)/2,E=(f+1)/2,v=(h+1)/2,Q=(l+d)/4,T=(u+B)/4,F=(m+p)/4;return I>E&&I>v?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=Q/n,r=T/n):E>v?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=Q/s,r=F/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=T/r,s=F/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-m)*(p-m)+(u-B)*(u-B)+(d-l)*(d-l));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(u-B)/w,this.z=(d-l)/w,this.w=Math.acos((a+f+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends Cn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Pe(s);this.textures=[];let A=n.count;for(let o=0;o<A;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ts(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Vr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ps=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yr=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let A=0,o=r.count;A<o;A++)t.isMesh===!0?t.getVertexPosition(A,hn):hn.fromBufferAttribute(r,A),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}let s=t.children;for(let r=0,A=s.length;r<A;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),Br.subVectors(this.max,ws),Fi.subVectors(t.a,ws),Pi.subVectors(t.b,ws),Li.subVectors(t.c,ws),Vn.subVectors(Pi,Fi),Yn.subVectors(Li,Pi),ui.subVectors(Fi,Li);let e=[0,-Vn.z,Vn.y,0,-Yn.z,Yn.y,0,-ui.z,ui.y,Vn.z,0,-Vn.x,Yn.z,0,-Yn.x,ui.z,0,-ui.x,-Vn.y,Vn.x,0,-Yn.y,Yn.x,0,-ui.y,ui.x,0];return!xo(e,Fi,Pi,Li,Br)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,Fi,Pi,Li,Br))?!1:(Cr.crossVectors(Vn,Yn),e=[Cr.x,Cr.y,Cr.z],xo(e,Fi,Pi,Li,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new G,new G,new G,new G,new G,new G,new G,new G],hn=new G,Er=new an,Fi=new G,Pi=new G,Li=new G,Vn=new G,Yn=new G,ui=new G,ws=new G,Br=new G,Cr=new G,di=new G;function xo(i,t,e,n,s){for(let r=0,A=i.length-3;r<=A;r+=3){di.fromArray(i,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=t.dot(di),a=e.dot(di),l=n.dot(di);if(Math.max(-Math.max(c,a,l),Math.min(c,a,l))>o)return!1}return!0}var Sh=new an,ys=new G,Io=new G,cn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,A=t.length;r<A;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Io)),this.expandByPoint(ys.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sn=new G,wo=new G,_r=new G,Wn=new G,yo=new G,Mr=new G,vo=new G,es=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wo.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(wo);let r=t.distanceTo(e)*.5,A=-this.direction.dot(_r),o=Wn.dot(this.direction),c=-Wn.dot(_r),a=Wn.lengthSq(),l=Math.abs(1-A*A),u,d,f,m;if(l>0)if(u=A*c-o,d=A*o-c,m=r*l,u>=0)if(d>=-m)if(d<=m){let B=1/l;u*=B,d*=B,f=u*(u+A*d+2*o)+d*(A*u+d+2*c)+a}else d=r,u=Math.max(0,-(A*d+o)),f=-u*u+d*(d+2*c)+a;else d=-r,u=Math.max(0,-(A*d+o)),f=-u*u+d*(d+2*c)+a;else d<=-m?(u=Math.max(0,-(-A*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+a):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+a):(u=Math.max(0,-(A*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+a);else d=A>0?-r:r,u=Math.max(0,-(A*d+o)),f=-u*u+d*(d+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wo).addScaledVector(_r,d),f}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);let n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(s>r)return null;let A=Math.sqrt(r-s),o=n-A,c=n+A;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,A,o,c,a=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return a>=0?(n=(t.min.x-d.x)*a,s=(t.max.x-d.x)*a):(n=(t.max.x-d.x)*a,s=(t.min.x-d.x)*a),l>=0?(r=(t.min.y-d.y)*l,A=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,A=(t.min.y-d.y)*l),n>A||r>s||((r>n||isNaN(n))&&(n=r),(A<s||isNaN(s))&&(s=A),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,s,r){yo.subVectors(e,t),Mr.subVectors(n,t),vo.crossVectors(yo,Mr);let A=this.direction.dot(vo),o;if(A>0){if(s)return null;o=1}else if(A<0)o=-1,A=-A;else return null;Wn.subVectors(this.origin,t);let c=o*this.direction.dot(Mr.crossVectors(Wn,Mr));if(c<0)return null;let a=o*this.direction.dot(yo.cross(Wn));if(a<0||c+a>A)return null;let l=-o*Wn.dot(vo);return l<0?null:this.at(l/A,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,A,o,c,a,l,u,d,f,m,B,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,A,o,c,a,l,u,d,f,m,B,p)}set(t,e,n,s,r,A,o,c,a,l,u,d,f,m,B,p){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=A,h[9]=o,h[13]=c,h[2]=a,h[6]=l,h[10]=u,h[14]=d,h[3]=f,h[7]=m,h[11]=B,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),A=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*A,e[9]=n[9]*A,e[10]=n[10]*A,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,A=Math.cos(n),o=Math.sin(n),c=Math.cos(s),a=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=A*l,f=A*u,m=o*l,B=o*u;e[0]=c*l,e[4]=-c*u,e[8]=a,e[1]=f+m*a,e[5]=d-B*a,e[9]=-o*c,e[2]=B-d*a,e[6]=m+f*a,e[10]=A*c}else if(t.order==="YXZ"){let d=c*l,f=c*u,m=a*l,B=a*u;e[0]=d+B*o,e[4]=m*o-f,e[8]=A*a,e[1]=A*u,e[5]=A*l,e[9]=-o,e[2]=f*o-m,e[6]=B+d*o,e[10]=A*c}else if(t.order==="ZXY"){let d=c*l,f=c*u,m=a*l,B=a*u;e[0]=d-B*o,e[4]=-A*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=A*l,e[9]=B-d*o,e[2]=-A*a,e[6]=o,e[10]=A*c}else if(t.order==="ZYX"){let d=A*l,f=A*u,m=o*l,B=o*u;e[0]=c*l,e[4]=m*a-f,e[8]=d*a+B,e[1]=c*u,e[5]=B*a+d,e[9]=f*a-m,e[2]=-a,e[6]=o*c,e[10]=A*c}else if(t.order==="YZX"){let d=A*c,f=A*a,m=o*c,B=o*a;e[0]=c*l,e[4]=B-d*u,e[8]=m*u+f,e[1]=u,e[5]=A*l,e[9]=-o*l,e[2]=-a*l,e[6]=f*u+m,e[10]=d-B*u}else if(t.order==="XZY"){let d=A*c,f=A*a,m=o*c,B=o*a;e[0]=c*l,e[4]=-u,e[8]=a*l,e[1]=d*u+B,e[5]=A*l,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*l,e[10]=B*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bh,t,Dh)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Jn.crossVectors(n,qe),Jn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Jn.crossVectors(n,qe)),Jn.normalize(),xr.crossVectors(qe,Jn),s[0]=Jn.x,s[4]=xr.x,s[8]=qe.x,s[1]=Jn.y,s[5]=xr.y,s[9]=qe.y,s[2]=Jn.z,s[6]=xr.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,A=n[0],o=n[4],c=n[8],a=n[12],l=n[1],u=n[5],d=n[9],f=n[13],m=n[2],B=n[6],p=n[10],h=n[14],w=n[3],I=n[7],E=n[11],v=n[15],Q=s[0],T=s[4],F=s[8],x=s[12],_=s[1],R=s[5],O=s[9],z=s[13],W=s[2],j=s[6],K=s[10],ot=s[14],Y=s[3],et=s[7],rt=s[11],ut=s[15];return r[0]=A*Q+o*_+c*W+a*Y,r[4]=A*T+o*R+c*j+a*et,r[8]=A*F+o*O+c*K+a*rt,r[12]=A*x+o*z+c*ot+a*ut,r[1]=l*Q+u*_+d*W+f*Y,r[5]=l*T+u*R+d*j+f*et,r[9]=l*F+u*O+d*K+f*rt,r[13]=l*x+u*z+d*ot+f*ut,r[2]=m*Q+B*_+p*W+h*Y,r[6]=m*T+B*R+p*j+h*et,r[10]=m*F+B*O+p*K+h*rt,r[14]=m*x+B*z+p*ot+h*ut,r[3]=w*Q+I*_+E*W+v*Y,r[7]=w*T+I*R+E*j+v*et,r[11]=w*F+I*O+E*K+v*rt,r[15]=w*x+I*z+E*ot+v*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],A=t[1],o=t[5],c=t[9],a=t[13],l=t[2],u=t[6],d=t[10],f=t[14],m=t[3],B=t[7],p=t[11],h=t[15];return m*(+r*c*u-s*a*u-r*o*d+n*a*d+s*o*f-n*c*f)+B*(+e*c*f-e*a*d+r*A*d-s*A*f+s*a*l-r*c*l)+p*(+e*a*u-e*o*f-r*A*u+n*A*f+r*o*l-n*a*l)+h*(-s*o*l-e*c*u+e*o*d+s*A*u-n*A*d+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],A=t[4],o=t[5],c=t[6],a=t[7],l=t[8],u=t[9],d=t[10],f=t[11],m=t[12],B=t[13],p=t[14],h=t[15],w=u*p*a-B*d*a+B*c*f-o*p*f-u*c*h+o*d*h,I=m*d*a-l*p*a-m*c*f+A*p*f+l*c*h-A*d*h,E=l*B*a-m*u*a+m*o*f-A*B*f-l*o*h+A*u*h,v=m*u*c-l*B*c-m*o*d+A*B*d+l*o*p-A*u*p,Q=e*w+n*I+s*E+r*v;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/Q;return t[0]=w*T,t[1]=(B*d*r-u*p*r-B*s*f+n*p*f+u*s*h-n*d*h)*T,t[2]=(o*p*r-B*c*r+B*s*a-n*p*a-o*s*h+n*c*h)*T,t[3]=(u*c*r-o*d*r-u*s*a+n*d*a+o*s*f-n*c*f)*T,t[4]=I*T,t[5]=(l*p*r-m*d*r+m*s*f-e*p*f-l*s*h+e*d*h)*T,t[6]=(m*c*r-A*p*r-m*s*a+e*p*a+A*s*h-e*c*h)*T,t[7]=(A*d*r-l*c*r+l*s*a-e*d*a-A*s*f+e*c*f)*T,t[8]=E*T,t[9]=(m*u*r-l*B*r-m*n*f+e*B*f+l*n*h-e*u*h)*T,t[10]=(A*B*r-m*o*r+m*n*a-e*B*a-A*n*h+e*o*h)*T,t[11]=(l*o*r-A*u*r-l*n*a+e*u*a+A*n*f-e*o*f)*T,t[12]=v*T,t[13]=(l*B*s-m*u*s+m*n*d-e*B*d-l*n*p+e*u*p)*T,t[14]=(m*o*s-A*B*s-m*n*c+e*B*c+A*n*p-e*o*p)*T,t[15]=(A*u*s-l*o*s+l*n*c-e*u*c-A*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,A=t.x,o=t.y,c=t.z,a=r*A,l=r*o;return this.set(a*A+n,a*o-s*c,a*c+s*o,0,a*o+s*c,l*o+n,l*c-s*A,0,a*c-s*o,l*c+s*A,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,A){return this.set(1,n,r,0,t,1,A,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,A=e._y,o=e._z,c=e._w,a=r+r,l=A+A,u=o+o,d=r*a,f=r*l,m=r*u,B=A*l,p=A*u,h=o*u,w=c*a,I=c*l,E=c*u,v=n.x,Q=n.y,T=n.z;return s[0]=(1-(B+h))*v,s[1]=(f+E)*v,s[2]=(m-I)*v,s[3]=0,s[4]=(f-E)*Q,s[5]=(1-(d+h))*Q,s[6]=(p+w)*Q,s[7]=0,s[8]=(m+I)*T,s[9]=(p-w)*T,s[10]=(1-(d+B))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ni.set(s[0],s[1],s[2]).length(),A=Ni.set(s[4],s[5],s[6]).length(),o=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);let a=1/r,l=1/A,u=1/o;return un.elements[0]*=a,un.elements[1]*=a,un.elements[2]*=a,un.elements[4]*=l,un.elements[5]*=l,un.elements[6]*=l,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,e.setFromRotationMatrix(un),n.x=r,n.y=A,n.z=o,this}makePerspective(t,e,n,s,r,A,o=fn,c=!1){let a=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,B;if(c)m=r/(A-r),B=A*r/(A-r);else if(o===fn)m=-(A+r)/(A-r),B=-2*A*r/(A-r);else if(o===Fs)m=-A/(A-r),B=-A*r/(A-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=u,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=B,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,A,o=fn,c=!1){let a=this.elements,l=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,B;if(c)m=1/(A-r),B=A/(A-r);else if(o===fn)m=-2/(A-r),B=-(A+r)/(A-r);else if(o===Fs)m=-1/(A-r),B=-r/(A-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=0,a[12]=d,a[1]=0,a[5]=u,a[9]=0,a[13]=f,a[2]=0,a[6]=0,a[10]=m,a[14]=B,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ni=new G,un=new he,bh=new G(0,0,0),Dh=new G(1,1,1),Jn=new G,xr=new G,qe=new G,Za=new he,ja=new on,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],A=s[4],o=s[8],c=s[1],a=s[5],l=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-A,r)):(this._x=Math.atan2(d,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-A,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-A,a));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(d,a),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Za.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Za,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ja.setFromEuler(this),this.setFromQuaternion(ja,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Th=0,$a=new G,Oi=new on,bn=new he,Ir=new G,vs=new G,Rh=new G,Uh=new on,tc=new G(1,0,0),ec=new G(0,1,0),nc=new G(0,0,1),ic={type:"added"},Fh={type:"removed"},Gi={type:"childadded",child:null},Qo={type:"childremoved",child:null},Qe=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new ln,n=new on,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function A(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(A),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Yt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return $a.copy(t).applyQuaternion(this.quaternion),this.position.add($a.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(vs,Ir,this.up):bn.lookAt(Ir,vs,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(bn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fh),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let A=this.children[n].getObjectByProperty(t,e);if(A!==void 0)return A}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,Rh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Uh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let a=0,l=c.length;a<l;a++){let u=c[a];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,a=this.material.length;c<a;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=A(t.geometries),c=A(t.materials),a=A(t.textures),l=A(t.images),u=A(t.shapes),d=A(t.skeletons),f=A(t.animations),m=A(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function A(o){let c=[];for(let a in o){let l=o[a];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qe.DEFAULT_UP=new G(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new G,Dn=new G,So=new G,Tn=new G,ki=new G,Hi=new G,sc=new G,bo=new G,Do=new G,To=new G,Ro=new pe,Uo=new pe,Fo=new pe,qn=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Dn.subVectors(n,e),So.subVectors(t,e);let A=dn.dot(dn),o=dn.dot(Dn),c=dn.dot(So),a=Dn.dot(Dn),l=Dn.dot(So),u=A*a-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(a*c-o*l)*d,m=(A*l-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,r,A,o,c){return this.getBarycoord(t,e,n,s,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Tn.x),c.addScaledVector(A,Tn.y),c.addScaledVector(o,Tn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,A){return Ro.setScalar(0),Uo.setScalar(0),Fo.setScalar(0),Ro.fromBufferAttribute(t,e),Uo.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,s),A.setScalar(0),A.addScaledVector(Ro,r.x),A.addScaledVector(Uo,r.y),A.addScaledVector(Fo,r.z),A}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Dn.subVectors(t,e),dn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),dn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,A,o;ki.subVectors(s,n),Hi.subVectors(r,n),bo.subVectors(t,n);let c=ki.dot(bo),a=Hi.dot(bo);if(c<=0&&a<=0)return e.copy(n);Do.subVectors(t,s);let l=ki.dot(Do),u=Hi.dot(Do);if(l>=0&&u<=l)return e.copy(s);let d=c*u-l*a;if(d<=0&&c>=0&&l<=0)return A=c/(c-l),e.copy(n).addScaledVector(ki,A);To.subVectors(t,r);let f=ki.dot(To),m=Hi.dot(To);if(m>=0&&f<=m)return e.copy(r);let B=f*a-c*m;if(B<=0&&a>=0&&m<=0)return o=a/(a-m),e.copy(n).addScaledVector(Hi,o);let p=l*m-f*u;if(p<=0&&u-l>=0&&f-m>=0)return sc.subVectors(r,s),o=(u-l)/(u-l+(f-m)),e.copy(s).addScaledVector(sc,o);let h=1/(p+B+d);return A=B*h,o=d*h,e.copy(n).addScaledVector(ki,A).addScaledVector(Hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=ua(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,A=2*n-r;this.r=Po(A,r,t+1/3),this.g=Po(A,r,t),this.b=Po(A,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,A=s[1],o=s[2];switch(A){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],A=r.length;if(A===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(A===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){let n=nl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Xt.workingToColorSpace(Fe.copy(this),t),Math.round(Jt(Fe.r*255,0,255))*65536+Math.round(Jt(Fe.g*255,0,255))*256+Math.round(Jt(Fe.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,A=Math.max(n,s,r),o=Math.min(n,s,r),c,a,l=(o+A)/2;if(o===A)c=0,a=0;else{let u=A-o;switch(a=l<=.5?u/(A+o):u/(2-A-o),A){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=a,t.l=l,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=ve){Xt.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(wr);let n=Ts(Xn.h,wr.h,e),s=Ts(Xn.s,wr.s,e),r=Ts(Xn.l,wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Ht;Ht.NAMES=nl;var Ph=0,Pn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=us(),this.name="",this.type="Material",this.blending=mi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Or,this.blendDst=Gr,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Fn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Or&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let A=[];for(let o in r){let c=r[o];delete c.metadata,A.push(c)}return A}if(e){let r=s(t.textures),A=s(t.images);r.length>0&&(n.textures=r),A.length>0&&(n.images=A)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ln=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=fA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new G,yr=new kt,Lh=0,jt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yo&&(t.usage=this.usage),t}};var Ns=class extends jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nh=0,rn=new he,Lo=new Qe,zi=new G,Ze=new an,Qs=new an,ye=new G,Ee=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fa(t)?Os:Ns)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Lo.lookAt(t),Lo.updateMatrix(),this.applyMatrix4(Lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let A=t[s];n.push(A.x,A.y,A.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,A=e.length;r<A;r++){let o=e[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(Ze.min,Qs.min),Ze.expandByPoint(ye),ye.addVectors(Ze.max,Qs.max),Ze.expandByPoint(ye)):(Ze.expandByPoint(Qs.min),Ze.expandByPoint(Qs.max))}Ze.getCenter(n);let s=0;for(let r=0,A=t.count;r<A;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,A=e.length;r<A;r++){let o=e[r],c=this.morphTargetsRelative;for(let a=0,l=o.count;a<l;a++)ye.fromBufferAttribute(o,a),c&&(zi.fromBufferAttribute(t,a),ye.add(zi)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let A=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new G,c[F]=new G;let a=new G,l=new G,u=new G,d=new kt,f=new kt,m=new kt,B=new G,p=new G;function h(F,x,_){a.fromBufferAttribute(n,F),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,x),m.fromBufferAttribute(r,_),l.sub(a),u.sub(a),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(B.copy(l).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),p.copy(u).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(R),o[F].add(B),o[x].add(B),o[_].add(B),c[F].add(p),c[x].add(p),c[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,x=w.length;F<x;++F){let _=w[F],R=_.start,O=_.count;for(let z=R,W=R+O;z<W;z+=3)h(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let I=new G,E=new G,v=new G,Q=new G;function T(F){v.fromBufferAttribute(s,F),Q.copy(v);let x=o[F];I.copy(x),I.sub(v.multiplyScalar(v.dot(x))).normalize(),E.crossVectors(Q,x);let R=E.dot(c[F])<0?-1:1;A.setXYZW(F,I.x,I.y,I.z,R)}for(let F=0,x=w.length;F<x;++F){let _=w[F],R=_.start,O=_.count;for(let z=R,W=R+O;z<W;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,A=new G,o=new G,c=new G,a=new G,l=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),B=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,B),A.fromBufferAttribute(e,p),l.subVectors(A,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,B),a.fromBufferAttribute(n,p),o.add(l),c.add(l),a.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(B,c.x,c.y,c.z),n.setXYZ(p,a.x,a.y,a.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),A.fromBufferAttribute(e,d+2),l.subVectors(A,r),u.subVectors(s,r),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,c){let a=o.array,l=o.itemSize,u=o.normalized,d=new a.constructor(c.length*l),f=0,m=0;for(let B=0,p=c.length;B<p;B++){o.isInterleavedBufferAttribute?f=c[B]*o.data.stride+o.offset:f=c[B]*l;for(let h=0;h<l;h++)d[m++]=a[f++]}return new jt(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],a=t(c,n);e.setAttribute(o,a)}let r=this.morphAttributes;for(let o in r){let c=[],a=r[o];for(let l=0,u=a.length;l<u;l++){let d=a[l],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let A=this.groups;for(let o=0,c=A.length;o<c;o++){let a=A[o];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let a=n[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],l=[];for(let u=0,d=a.length;u<d;u++){let f=a[u];l.push(f.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let A=this.groups;A.length>0&&(t.data.groups=JSON.parse(JSON.stringify(A)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let a in s){let l=s[a];this.setAttribute(a,l.clone(e))}let r=t.morphAttributes;for(let a in r){let l=[],u=r[a];for(let d=0,f=u.length;d<f;d++)l.push(u[d].clone(e));this.morphAttributes[a]=l}this.morphTargetsRelative=t.morphTargetsRelative;let A=t.groups;for(let a=0,l=A.length;a<l;a++){let u=A[a];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=new he,fi=new es,vr=new cn,Ac=new G,Qr=new G,Sr=new G,br=new G,No=new G,Dr=new G,oc=new G,Tr=new G,ie=class extends Qe{constructor(t=new Ee,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,A=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let l=o[c],u=r[c];l!==0&&(No.fromBufferAttribute(u,t),A?Dr.addScaledVector(No,l):Dr.addScaledVector(No.sub(e),l))}e.add(Dr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(vr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(vr,Ac)===null||fi.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(rc.copy(r).invert(),fi.copy(t.ray).applyMatrix4(rc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,A=this.material,o=r.index,c=r.attributes.position,a=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(A))for(let m=0,B=d.length;m<B;m++){let p=d[m],h=A[p.materialIndex],w=Math.max(p.start,f.start),I=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=w,v=I;E<v;E+=3){let Q=o.getX(E),T=o.getX(E+1),F=o.getX(E+2);s=Rr(this,h,t,n,a,l,u,Q,T,F),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),B=Math.min(o.count,f.start+f.count);for(let p=m,h=B;p<h;p+=3){let w=o.getX(p),I=o.getX(p+1),E=o.getX(p+2);s=Rr(this,A,t,n,a,l,u,w,I,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(A))for(let m=0,B=d.length;m<B;m++){let p=d[m],h=A[p.materialIndex],w=Math.max(p.start,f.start),I=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let E=w,v=I;E<v;E+=3){let Q=E,T=E+1,F=E+2;s=Rr(this,h,t,n,a,l,u,Q,T,F),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),B=Math.min(c.count,f.start+f.count);for(let p=m,h=B;p<h;p+=3){let w=p,I=p+1,E=p+2;s=Rr(this,A,t,n,a,l,u,w,I,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Oh(i,t,e,n,s,r,A,o){let c;if(t.side===De?c=n.intersectTriangle(A,r,s,!0,o):c=n.intersectTriangle(s,r,A,t.side===Un,o),c===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(Tr);return a<e.near||a>e.far?null:{distance:a,point:Tr.clone(),object:i}}function Rr(i,t,e,n,s,r,A,o,c,a){i.getVertexPosition(o,Qr),i.getVertexPosition(c,Sr),i.getVertexPosition(a,br);let l=Oh(i,t,e,n,Qr,Sr,br,oc);if(l){let u=new G;qn.getBarycoord(oc,Qr,Sr,br,u),s&&(l.uv=qn.getInterpolatedAttribute(s,o,c,a,u,new kt)),r&&(l.uv1=qn.getInterpolatedAttribute(r,o,c,a,u,new kt)),A&&(l.normal=qn.getInterpolatedAttribute(A,o,c,a,u,new G),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a:o,b:c,c:a,normal:new G,materialIndex:0};qn.getNormal(Qr,Sr,br,d.normal),l.face=d,l.barycoord=u}return l}var ns=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,A=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:A};let o=this;s=Math.floor(s),r=Math.floor(r),A=Math.floor(A);let c=[],a=[],l=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,A,r,0),m("z","y","x",1,-1,n,e,-t,A,r,1),m("x","z","y",1,1,t,n,e,s,A,2),m("x","z","y",1,-1,t,n,-e,s,A,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(u,2));function m(B,p,h,w,I,E,v,Q,T,F,x){let _=E/T,R=v/F,O=E/2,z=v/2,W=Q/2,j=T+1,K=F+1,ot=0,Y=0,et=new G;for(let rt=0;rt<K;rt++){let ut=rt*R-z;for(let wt=0;wt<j;wt++){let dt=wt*_-O;et[B]=dt*w,et[p]=ut*I,et[h]=W,a.push(et.x,et.y,et.z),et[B]=0,et[p]=0,et[h]=Q>0?1:-1,l.push(et.x,et.y,et.z),u.push(wt/T),u.push(1-rt/F),ot+=1}}for(let rt=0;rt<F;rt++)for(let ut=0;ut<T;ut++){let wt=d+ut+j*rt,dt=d+ut+j*(rt+1),zt=d+(ut+1)+j*(rt+1),Tt=d+(ut+1)+j*rt;c.push(wt,dt,Tt),c.push(dt,zt,Tt),Y+=6}o.addGroup(f,Y,x),f+=Y,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Gh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pa(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var il={clone:yi,merge:Le},kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=Gh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let A=this.uniforms[s].value;A&&A.isTexture?e.uniforms[s]={type:"t",value:A.toJSON(t).uuid}:A&&A.isColor?e.uniforms[s]={type:"c",value:A.getHex()}:A&&A.isVector2?e.uniforms[s]={type:"v2",value:A.toArray()}:A&&A.isVector3?e.uniforms[s]={type:"v3",value:A.toArray()}:A&&A.isVector4?e.uniforms[s]={type:"v4",value:A.toArray()}:A&&A.isMatrix3?e.uniforms[s]={type:"m3",value:A.toArray()}:A&&A.isMatrix4?e.uniforms[s]={type:"m4",value:A.toArray()}:e.uniforms[s]={value:A}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gs=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new G,ac=new kt,cc=new kt,Me=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,ac,cc),e.subVectors(cc,ac)}setViewOffset(t,e,n,s,r,A){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,A=this.view;if(this.view!==null&&this.view.enabled){let c=A.fullWidth,a=A.fullHeight;r+=A.offsetX*s/c,e-=A.offsetY*n/a,s*=A.width/c,n*=A.height/a}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vi=-90,Yi=1,Wr=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Me(Vi,Yi,t,e);s.layers=this.layers,this.add(s);let r=new Me(Vi,Yi,t,e);r.layers=this.layers,this.add(r);let A=new Me(Vi,Yi,t,e);A.layers=this.layers,this.add(A);let o=new Me(Vi,Yi,t,e);o.layers=this.layers,this.add(o);let c=new Me(Vi,Yi,t,e);c.layers=this.layers,this.add(c);let a=new Me(Vi,Yi,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,A,o,c]=e;for(let a of e)this.remove(a);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),A.up.set(0,0,1),A.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),A.up.set(0,0,-1),A.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,A,o,c,a,l]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let B=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,A),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,a),n.texture.generateMipmaps=B,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ks=class extends Pe{constructor(t=[],e=Ii,n,s,r,A,o,c,a,l){super(t,e,n,s,r,A,o,c,a,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jr=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ks(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:On});r.uniforms.tEquirect.value=e;let A=new ie(s,r),o=e.minFilter;return e.minFilter===xn&&(e.minFilter=Ge),new Wr(1,10,this).update(t,A),e.minFilter=o,A.geometry.dispose(),A.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let A=0;A<6;A++)t.setRenderTarget(this,A),t.clear(e,n,s);t.setRenderTarget(r)}},pn=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},zh={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,A=null,o=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){A=!0;for(let B of t.hand.values()){let p=e.getJointPose(B,n),h=this._getHandJoint(a,B);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let l=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],d=l.position.distanceTo(u.position),f=.02,m=.005;a.inputState.pinching&&d>f+m?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&d<=f-m&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=A!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ti=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ei=class extends Pe{constructor(t=null,e=1,n=1,s,r,A,o,c,a=ze,l=ze,u,d){super(null,A,o,c,a,l,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zs=class extends jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wi=new he,lc=new he,Ur=[],hc=new an,Vh=new he,Ss=new ie,bs=new cn,Vs=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),hc.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(hc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),bs.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,A=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[A+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),lc.multiplyMatrices(n,Wi),Ss.matrixWorld=lc,Ss.raycast(t,Ur);for(let A=0,o=Ur.length;A<o;A++){let c=Ur[A];c.instanceId=r,c.object=this,e.push(c)}Ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(s*this.count),s,this.count,hs,mn));let r=this.morphTexture.source.data.data,A=0;for(let a=0;a<n.length;a++)A+=n[a];let o=this.geometry.morphTargetsRelative?1:1-A,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oo=new G,Yh=new G,Wh=new Yt,An=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oo.subVectors(n,e).cross(Yh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wh.getNormalMatrix(t),s=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new cn,Jh=new kt(.5,.5),Fr=new G,ss=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,A=new An){this.planes=[t,e,n,s,r,A]}set(t,e,n,s,r,A){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(A),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,A=r[0],o=r[1],c=r[2],a=r[3],l=r[4],u=r[5],d=r[6],f=r[7],m=r[8],B=r[9],p=r[10],h=r[11],w=r[12],I=r[13],E=r[14],v=r[15];if(s[0].setComponents(a-A,f-l,h-m,v-w).normalize(),s[1].setComponents(a+A,f+l,h+m,v+w).normalize(),s[2].setComponents(a+o,f+u,h+B,v+I).normalize(),s[3].setComponents(a-o,f-u,h-B,v-I).normalize(),n)s[4].setComponents(c,d,p,E).normalize(),s[5].setComponents(a-c,f-d,h-p,v-E).normalize();else if(s[4].setComponents(a-c,f-d,h-p,v-E).normalize(),e===fn)s[5].setComponents(a+c,f+d,h+p,v+E).normalize();else if(e===Fs)s[5].setComponents(c,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){pi.center.set(0,0,0);let e=Jh.distanceTo(t.center);return pi.radius=.7071067811865476+e,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fr.x=s.normal.x>0?t.max.x:t.min.x,Fr.y=s.normal.y>0?t.max.y:t.min.y,Fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ys=class extends Pe{constructor(t,e,n,s,r,A,o,c,a){super(t,e,n,s,r,A,o,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends Pe{constructor(t,e,n=Ai,s,r,A,o=ze,c=ze,a,l=qi,u=1){if(l!==qi&&l!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,A,o,c,l,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Js=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Bi=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,A=e/2,o=Math.floor(n),c=Math.floor(s),a=o+1,l=c+1,u=t/o,d=e/c,f=[],m=[],B=[],p=[];for(let h=0;h<l;h++){let w=h*d-A;for(let I=0;I<a;I++){let E=I*u-r;m.push(E,-w,0),B.push(0,0,1),p.push(I/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<o;w++){let I=w+a*h,E=w+a*(h+1),v=w+1+a*(h+1),Q=w+1+a*h;f.push(I,E,Q),f.push(E,v,Q)}this.setIndex(f),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(B,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ci=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,A=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:A,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(A+o,Math.PI),a=0,l=[],u=new G,d=new G,f=[],m=[],B=[],p=[];for(let h=0;h<=n;h++){let w=[],I=h/n,E=0;h===0&&A===0?E=.5/e:h===n&&c===Math.PI&&(E=-.5/e);for(let v=0;v<=e;v++){let Q=v/e;u.x=-t*Math.cos(s+Q*r)*Math.sin(A+I*o),u.y=t*Math.cos(A+I*o),u.z=t*Math.sin(s+Q*r)*Math.sin(A+I*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),B.push(d.x,d.y,d.z),p.push(Q+E,1-I),w.push(a++)}l.push(w)}for(let h=0;h<n;h++)for(let w=0;w<e;w++){let I=l[h][w+1],E=l[h][w],v=l[h+1][w],Q=l[h+1][w+1];(h!==0||A>0)&&f.push(I,E,Q),(h!==n-1||c<Math.PI)&&f.push(E,v,Q)}this.setIndex(f),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(B,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xs=class extends Pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jA,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nn=class extends Pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jA,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=fA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xr=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kr=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let A;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}A=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}A=n,n=0;break e}break n}for(;n<A;){let o=n+A>>>1;t<e[o]?A=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let A=0;A!==s;++A)e[A]=n[r+A];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qr=class extends _i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ko,endingEnd:ko}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,A=t+1,o=s[r],c=s[A];if(o===void 0)switch(this.getSettings_().endingStart){case Ho:r=t,o=2*e-n;break;case zo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ho:A=t,c=2*n-e;break;case zo:A=1,c=n+s[1]-s[0];break;default:A=t-1,c=e}let a=(n-e)*.5,l=this.valueSize;this._weightPrev=a/(e-o),this._weightNext=a/(c-n),this._offsetPrev=r*l,this._offsetNext=A*l}interpolate_(t,e,n,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,c=t*o,a=c-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),B=m*m,p=B*m,h=-d*p+2*d*B-d*m,w=(1+d)*p+(-1.5-2*d)*B+(-.5+d)*m+1,I=(-1-f)*p+(1.5+f)*B+.5*m,E=f*p-f*B;for(let v=0;v!==o;++v)r[v]=h*A[l+v]+w*A[a+v]+I*A[c+v]+E*A[u+v];return r}},Zr=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,c=t*o,a=c-o,l=(n-e)/(s-e),u=1-l;for(let d=0;d!==o;++d)r[d]=A[a+d]*u+A[c+d]*l;return r}},jr=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rs:e=this.InterpolantFactoryMethodDiscrete;break;case Hr:e=this.InterpolantFactoryMethodLinear;break;case Lr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Lr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,A=s-1;for(;r!==s&&n[r]<t;)++r;for(;A!==-1&&n[A]>e;)--A;if(++A,r!==0||A!==s){r>=A&&(A=Math.max(A,1),r=A-1);let o=this.getValueSize();this.times=n.slice(r,A),this.values=this.values.slice(r*o,A*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let A=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(A!==null&&A>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,A),t=!1;break}A=c}if(s!==void 0&&Xh(s))for(let o=0,c=s.length;o!==c;++o){let a=s[o];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lr,r=t.length-1,A=1;for(let o=1;o<r;++o){let c=!1,a=t[o],l=t[o+1];if(a!==l&&(o!==1||a!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let B=e[u+m];if(B!==e[d+m]||B!==e[f+m]){c=!0;break}}}if(c){if(o!==A){t[A]=t[o];let u=o*n,d=A*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++A}}if(r>0){t[A]=t[r];for(let o=r*n,c=A*n,a=0;a!==n;++a)e[c+a]=e[o+a];++A}return A!==t.length?(this.times=t.slice(0,A),this.values=e.slice(0,A*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=Hr;var ni=class extends je{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Rs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};$r.prototype.ValueTypeName="color";var tA=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};tA.prototype.ValueTypeName="number";var eA=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),a=t*o;for(let l=a+o;a!==l;a+=4)on.slerpFlat(r,0,A,a-o,A,a,c);return r}},Ks=class extends je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eA(this.times,this.values,this.getValueSize(),t)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends je{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Rs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var nA=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};nA.prototype.ValueTypeName="vector";var Nr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},iA=class{constructor(t,e,n){let s=this,r=!1,A=0,o=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,A,o),r=!0},this.itemEnd=function(l){A++,s.onProgress!==void 0&&s.onProgress(l,A,o),A===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return a.push(l,u),this},this.removeHandler=function(l){let u=a.indexOf(l);return u!==-1&&a.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=a.length;u<d;u+=2){let f=a[u],m=a[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sl=new iA,rs=class{constructor(t){this.manager=t!==void 0?t:sl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji=new WeakMap,sA=class extends rs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,A=Nr.get(`image:${t}`);if(A!==void 0){if(A.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(A),r.manager.itemEnd(t)},0);else{let u=Ji.get(A);u===void 0&&(u=[],Ji.set(A,u)),u.push({onLoad:e,onError:s})}return A}let o=ji("img");function c(){l(),e&&e(this);let u=Ji.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ji.delete(this),r.manager.itemEnd(t)}function a(u){l(),s&&s(u),Nr.remove(`image:${t}`);let d=Ji.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Ji.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",a,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",a,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Nr.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var qs=class extends rs{constructor(t){super(t)}load(t,e,n,s){let r=new Pe,A=new sA(this.manager);return A.setCrossOrigin(this.crossOrigin),A.setPath(this.path),A.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Zs=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Mi=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Go=new he,uc=new G,dc=new G,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;uc.setFromMatrixPosition(t.matrixWorld),e.position.copy(uc),dc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dc),e.updateMatrixWorld(),Go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var js=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,A=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=A,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,A){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,A=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,A=r+a*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,A,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jo=class extends Wo{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Jo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rA=class extends Me{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ga="\\[\\]\\.:\\/",Kh=new RegExp("["+ga+"]","g"),ma="[^"+ga+"]",qh="[^"+ga.replace("\\.","")+"]",Zh=/((?:WC+[\/:])*)/.source.replace("WC",ma),jh=/(WCOD+)?/.source.replace("WCOD",qh),$h=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ma),tu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ma),eu=new RegExp("^"+Zh+jh+$h+tu+"$"),nu=["material","materials","bones","map"],Xo=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kh,"")}static parseTrackName(t){let e=eu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let A=0;A<r.length;A++){let o=r[A];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===a){a=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let A=t[s];if(A===void 0){let a=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=A,this.propertyIndex=r}else A.fromArray!==void 0&&A.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=A):Array.isArray(A)?(c=this.BindingType.EntireArray,this.resolvedProperty=A):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Xo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rm=new Float32Array(1);var As=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $s=class extends Cn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ea(i,t,e,n){let s=iu(n);switch(e){case Aa:return i*t;case hs:return i*t/s.components*s.byteLength;case _A:return i*t/s.components*s.byteLength;case aa:return i*t*2/s.components*s.byteLength;case MA:return i*t*2/s.components*s.byteLength;case oa:return i*t*3/s.components*s.byteLength;case Ye:return i*t*4/s.components*s.byteLength;case xA:return i*t*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wA:case vA:return Math.max(i,16)*Math.max(t,8)/4;case IA:case yA:return Math.max(i,8)*Math.max(t,8)/2;case QA:case SA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case DA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case TA:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case RA:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case UA:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case FA:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case PA:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case LA:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case NA:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case OA:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case GA:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kA:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case HA:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zA:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case VA:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case YA:case WA:case JA:return Math.ceil(i/4)*Math.ceil(t/4)*16;case XA:case KA:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qA:case ZA:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function iu(i){switch(i){case gn:case na:return{byteLength:1,components:1};case os:case ia:case as:return{byteLength:2,components:1};case BA:case CA:return{byteLength:2,components:4};case Ai:case EA:case mn:return{byteLength:4,components:1};case sa:case ra:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ql(){let i=null,t=!1,e=null,n=null;function s(r,A){e(r,A),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ru(i){let t=new WeakMap;function e(o,c){let a=o.array,l=o.usage,u=a.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,a,l),o.onUploadCallback();let f;if(a instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)f=i.HALF_FLOAT;else if(a instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)f=i.SHORT;else if(a instanceof Uint32Array)f=i.UNSIGNED_INT;else if(a instanceof Int32Array)f=i.INT;else if(a instanceof Int8Array)f=i.BYTE;else if(a instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:d,type:f,bytesPerElement:a.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,a){let l=c.array,u=c.updateRanges;if(i.bindBuffer(a,o),u.length===0)i.bufferSubData(a,0,l);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],B=u[f];B.start<=m.start+m.count+1?m.count=Math.max(m.count,B.start+B.count-m.start):(++d,u[d]=B)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let B=u[f];i.bufferSubData(a,B.start*l.BYTES_PER_ELEMENT,l,B.start,B.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function A(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let a=t.get(o);if(a===void 0)t.set(o,e(o,c));else if(a.version<o.version){if(a.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,o,c),a.version=o.version}}return{get:s,remove:r,update:A}}var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ou=`#ifdef USE_ALPHAHASH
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
#endif`,au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uu=`#ifdef USE_AOMAP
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
#endif`,du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fu=`#ifdef USE_BATCHING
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
#endif`,pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,Cu=`#ifdef USE_BUMPMAP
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Su=`#define PI 3.141592653589793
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
} // validated`,bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Du=`vec3 transformedNormal = objectNormal;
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
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ju=`#ifdef USE_GRADIENTMAP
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
}`,Xu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zu=`uniform bool receiveShadow;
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
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,id=`PhysicalMaterial material;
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
#endif`,sd=`struct PhysicalMaterial {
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
}`,rd=`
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pd=`#if defined( USE_POINTS_UV )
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
#endif`,gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,md=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_d=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qd=`#ifdef USE_NORMALMAP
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
#endif`,Sd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ud=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vd=`float getShadowMask() {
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
}`,Yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wd=`#ifdef USE_SKINNING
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
#endif`,Jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,Kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,tf=`#ifdef USE_TRANSMISSION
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,of=`uniform sampler2D t2D;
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`#include <common>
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
}`,df=`#if DEPTH_PACKING == 3200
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
}`,ff=`#define DISTANCE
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
}`,pf=`#define DISTANCE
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`uniform float scale;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,_f=`uniform vec3 diffuse;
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
}`,Mf=`#define LAMBERT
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
}`,xf=`#define LAMBERT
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
}`,If=`#define MATCAP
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
}`,wf=`#define MATCAP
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
}`,yf=`#define NORMAL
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
}`,vf=`#define NORMAL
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
}`,Qf=`#define PHONG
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
}`,Sf=`#define PHONG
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
}`,bf=`#define STANDARD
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
}`,Df=`#define STANDARD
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
}`,Tf=`#define TOON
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
}`,Rf=`#define TOON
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
}`,Uf=`uniform float size;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Lf=`uniform vec3 color;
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
}`,Nf=`uniform float rotation;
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
}`,Of=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Au,alphahash_pars_fragment:ou,alphamap_fragment:au,alphamap_pars_fragment:cu,alphatest_fragment:lu,alphatest_pars_fragment:hu,aomap_fragment:uu,aomap_pars_fragment:du,batching_pars_vertex:fu,batching_vertex:pu,begin_vertex:gu,beginnormal_vertex:mu,bsdfs:Eu,iridescence_fragment:Bu,bumpmap_pars_fragment:Cu,clipping_planes_fragment:_u,clipping_planes_pars_fragment:Mu,clipping_planes_pars_vertex:xu,clipping_planes_vertex:Iu,color_fragment:wu,color_pars_fragment:yu,color_pars_vertex:vu,color_vertex:Qu,common:Su,cube_uv_reflection_fragment:bu,defaultnormal_vertex:Du,displacementmap_pars_vertex:Tu,displacementmap_vertex:Ru,emissivemap_fragment:Uu,emissivemap_pars_fragment:Fu,colorspace_fragment:Pu,colorspace_pars_fragment:Lu,envmap_fragment:Nu,envmap_common_pars_fragment:Ou,envmap_pars_fragment:Gu,envmap_pars_vertex:ku,envmap_physical_pars_fragment:ju,envmap_vertex:Hu,fog_vertex:zu,fog_pars_vertex:Vu,fog_fragment:Yu,fog_pars_fragment:Wu,gradientmap_pars_fragment:Ju,lightmap_pars_fragment:Xu,lights_lambert_fragment:Ku,lights_lambert_pars_fragment:qu,lights_pars_begin:Zu,lights_toon_fragment:$u,lights_toon_pars_fragment:td,lights_phong_fragment:ed,lights_phong_pars_fragment:nd,lights_physical_fragment:id,lights_physical_pars_fragment:sd,lights_fragment_begin:rd,lights_fragment_maps:Ad,lights_fragment_end:od,logdepthbuf_fragment:ad,logdepthbuf_pars_fragment:cd,logdepthbuf_pars_vertex:ld,logdepthbuf_vertex:hd,map_fragment:ud,map_pars_fragment:dd,map_particle_fragment:fd,map_particle_pars_fragment:pd,metalnessmap_fragment:gd,metalnessmap_pars_fragment:md,morphinstance_vertex:Ed,morphcolor_vertex:Bd,morphnormal_vertex:Cd,morphtarget_pars_vertex:_d,morphtarget_vertex:Md,normal_fragment_begin:xd,normal_fragment_maps:Id,normal_pars_fragment:wd,normal_pars_vertex:yd,normal_vertex:vd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:Sd,clearcoat_normal_fragment_maps:bd,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Td,opaque_fragment:Rd,packing:Ud,premultiplied_alpha_fragment:Fd,project_vertex:Pd,dithering_fragment:Ld,dithering_pars_fragment:Nd,roughnessmap_fragment:Od,roughnessmap_pars_fragment:Gd,shadowmap_pars_fragment:kd,shadowmap_pars_vertex:Hd,shadowmap_vertex:zd,shadowmask_pars_fragment:Vd,skinbase_vertex:Yd,skinning_pars_vertex:Wd,skinning_vertex:Jd,skinnormal_vertex:Xd,specularmap_fragment:Kd,specularmap_pars_fragment:qd,tonemapping_fragment:Zd,tonemapping_pars_fragment:jd,transmission_fragment:$d,transmission_pars_fragment:tf,uv_pars_fragment:ef,uv_pars_vertex:nf,uv_vertex:sf,worldpos_vertex:rf,background_vert:Af,background_frag:of,backgroundCube_vert:af,backgroundCube_frag:cf,cube_vert:lf,cube_frag:hf,depth_vert:uf,depth_frag:df,distanceRGBA_vert:ff,distanceRGBA_frag:pf,equirect_vert:gf,equirect_frag:mf,linedashed_vert:Ef,linedashed_frag:Bf,meshbasic_vert:Cf,meshbasic_frag:_f,meshlambert_vert:Mf,meshlambert_frag:xf,meshmatcap_vert:If,meshmatcap_frag:wf,meshnormal_vert:yf,meshnormal_frag:vf,meshphong_vert:Qf,meshphong_frag:Sf,meshphysical_vert:bf,meshphysical_frag:Df,meshtoon_vert:Tf,meshtoon_frag:Rf,points_vert:Uf,points_frag:Ff,shadow_vert:Pf,shadow_frag:Lf,sprite_vert:Nf,sprite_frag:Of},Et={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},In={basic:{uniforms:Le([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Le([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Le([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Le([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Le([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Le([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Le([Et.points,Et.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Le([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Le([Et.common,Et.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Le([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Le([Et.sprite,Et.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Le([Et.common,Et.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Le([Et.lights,Et.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};In.physical={uniforms:Le([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var $A={r:0,b:0,g:0},vi=new ln,Gf=new he;function kf(i,t,e,n,s,r,A){let o=new Ht(0),c=r===!0?0:1,a,l,u=null,d=0,f=null;function m(I){let E=I.isScene===!0?I.background:null;return E&&E.isTexture&&(E=(I.backgroundBlurriness>0?e:t).get(E)),E}function B(I){let E=!1,v=m(I);v===null?h(o,c):v&&v.isColor&&(h(v,1),E=!0);let Q=i.xr.getEnvironmentBlendMode();Q==="additive"?n.buffers.color.setClear(0,0,0,1,A):Q==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,A),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(I,E){let v=m(E);v&&(v.isCubeTexture||v.mapping===tr)?(l===void 0&&(l=new ie(new ns(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:yi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(Q,T,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),vi.copy(E.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(vi)),l.material.toneMapped=Xt.getTransfer(v.colorSpace)!==te,(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new ie(new Bi(2,2),new Ve({name:"BackgroundMaterial",uniforms:yi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,a.material.toneMapped=Xt.getTransfer(v.colorSpace)!==te,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),a.layers.enableAll(),I.unshift(a,a.geometry,a.material,0,0,null))}function h(I,E){I.getRGB($A,pa(i)),n.buffers.color.setClear($A.r,$A.g,$A.b,E,A)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(I,E=1){o.set(I),c=E,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,h(o,c)},render:B,addToRenderList:p,dispose:w}}function Hf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,A=!1;function o(_,R,O,z,W){let j=!1,K=u(z,O,R);r!==K&&(r=K,a(r.object)),j=f(_,z,O,W),j&&m(_,z,O,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(j||A)&&(A=!1,E(_,R,O,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function a(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function u(_,R,O){let z=O.wireframe===!0,W=n[_.id];W===void 0&&(W={},n[_.id]=W);let j=W[R.id];j===void 0&&(j={},W[R.id]=j);let K=j[z];return K===void 0&&(K=d(c()),j[z]=K),K}function d(_){let R=[],O=[],z=[];for(let W=0;W<e;W++)R[W]=0,O[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,R,O,z){let W=r.attributes,j=R.attributes,K=0,ot=O.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let rt=W[Y],ut=j[Y];if(ut===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;K++}return r.attributesNum!==K||r.index!==z}function m(_,R,O,z){let W={},j=R.attributes,K=0,ot=O.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let rt=j[Y];rt===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor));let ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),W[Y]=ut,K++}r.attributes=W,r.attributesNum=K,r.index=z}function B(){let _=r.newAttributes;for(let R=0,O=_.length;R<O;R++)_[R]=0}function p(_){h(_,0)}function h(_,R){let O=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;O[_]=1,z[_]===0&&(i.enableVertexAttribArray(_),z[_]=1),W[_]!==R&&(i.vertexAttribDivisor(_,R),W[_]=R)}function w(){let _=r.newAttributes,R=r.enabledAttributes;for(let O=0,z=R.length;O<z;O++)R[O]!==_[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function I(_,R,O,z,W,j,K){K===!0?i.vertexAttribIPointer(_,R,O,W,j):i.vertexAttribPointer(_,R,O,z,W,j)}function E(_,R,O,z){B();let W=z.attributes,j=O.getAttributes(),K=R.defaultAttributeValues;for(let ot in j){let Y=j[ot];if(Y.location>=0){let et=W[ot];if(et===void 0&&(ot==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),ot==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){let rt=et.normalized,ut=et.itemSize,wt=t.get(et);if(wt===void 0)continue;let dt=wt.buffer,zt=wt.type,Tt=wt.bytesPerElement,k=zt===i.INT||zt===i.UNSIGNED_INT||et.gpuType===EA;if(et.isInterleavedBufferAttribute){let q=et.data,gt=q.stride,vt=et.offset;if(q.isInstancedInterleavedBuffer){for(let Mt=0;Mt<Y.locationSize;Mt++)h(Y.location+Mt,q.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)p(Y.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Mt=0;Mt<Y.locationSize;Mt++)I(Y.location+Mt,ut/Y.locationSize,zt,rt,gt*Tt,(vt+ut/Y.locationSize*Mt)*Tt,k)}else{if(et.isInstancedBufferAttribute){for(let q=0;q<Y.locationSize;q++)h(Y.location+q,et.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let q=0;q<Y.locationSize;q++)p(Y.location+q);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let q=0;q<Y.locationSize;q++)I(Y.location+q,ut/Y.locationSize,zt,rt,ut*Tt,ut/Y.locationSize*q*Tt,k)}}else if(K!==void 0){let rt=K[ot];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(Y.location,rt);break;case 3:i.vertexAttrib3fv(Y.location,rt);break;case 4:i.vertexAttrib4fv(Y.location,rt);break;default:i.vertexAttrib1fv(Y.location,rt)}}}}w()}function v(){F();for(let _ in n){let R=n[_];for(let O in R){let z=R[O];for(let W in z)l(z[W].object),delete z[W];delete R[O]}delete n[_]}}function Q(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let O in R){let z=R[O];for(let W in z)l(z[W].object),delete z[W];delete R[O]}delete n[_.id]}function T(_){for(let R in n){let O=n[R];if(O[_.id]===void 0)continue;let z=O[_.id];for(let W in z)l(z[W].object),delete z[W];delete O[_.id]}}function F(){x(),A=!0,r!==s&&(r=s,a(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:x,dispose:v,releaseStatesOfGeometry:Q,releaseStatesOfProgram:T,initAttributes:B,enableAttribute:p,disableUnusedAttributes:w}}function zf(i,t,e){let n;function s(a){n=a}function r(a,l){i.drawArrays(n,a,l),e.update(l,n,1)}function A(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),e.update(l,n,u))}function o(a,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let f=0;for(let m=0;m<u;m++)f+=l[m];e.update(f,n,1)}function c(a,l,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<a.length;m++)A(a[m],l[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,a,0,l,0,d,0,u);let m=0;for(let B=0;B<u;B++)m+=l[B]*d[B];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=A,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Vf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function A(T){return!(T!==Ye&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let F=T===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==gn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mn&&!F)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",l=c(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=m>0,Q=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:A,textureTypeReadable:o,precision:a,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:B,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:E,vertexTextures:v,maxSamples:Q}}function Yf(i){let t=this,e=null,n=0,s=!1,r=!1,A=new An,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=l(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,B=u.clipIntersection,p=u.clipShadows,h=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?l(null):a();else{let w=r?0:n,I=w*4,E=h.clippingState||null;c.value=E,E=l(m,d,I,f);for(let v=0;v!==I;++v)E[v]=e[v];h.clippingState=E,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=w}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,d,f,m){let B=u!==null?u.length:0,p=null;if(B!==0){if(p=c.value,m!==!0||p===null){let h=f+B*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<h)&&(p=new Float32Array(h));for(let I=0,E=f;I!==B;++I,E+=4)A.copy(u[I]).applyMatrix4(w,o),A.normal.toArray(p,E),p[E+3]=A.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=B,t.numIntersection=0,p}}function Wf(i){let t=new WeakMap;function e(A,o){return o===pA?A.mapping=Ii:o===gA&&(A.mapping=wi),A}function n(A){if(A&&A.isTexture){let o=A.mapping;if(o===pA||o===gA)if(t.has(A)){let c=t.get(A).texture;return e(c,A.mapping)}else{let c=A.image;if(c&&c.height>0){let a=new Jr(c.height);return a.fromEquirectangularTexture(i,A),t.set(A,a),A.addEventListener("dispose",s),e(a.texture,A.mapping)}else return null}}return A}function s(A){let o=A.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fs=4,rl=[.125,.215,.35,.446,.526,.582],bi=20,Ba=new js,Al=new Ht,Ca=null,_a=0,Ma=0,xa=!1,Si=(1+Math.sqrt(5))/2,ds=1/Si,ol=[new G(-Si,ds,0),new G(Si,ds,0),new G(-ds,0,Si),new G(ds,0,Si),new G(0,Si,-ds),new G(0,Si,ds),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Jf=new G,no=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:A=256,position:o=Jf}=r;Ca=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(A);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ca,_a,Ma),this._renderer.xr.enabled=xa,t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ca=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:as,format:Ye,colorSpace:Ei,depthBuffer:!1},s=al(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=al(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xf(r)),this._blurMaterial=Kf(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,n,s,r){let c=new Me(90,1,e,n),a=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Al),u.toneMapping=Gn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let B=new Ln({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),p=new ie(new ns,B),h=!1,w=t.background;w?w.isColor&&(B.color.copy(w),t.background=null,h=!0):(B.color.copy(Al),h=!0);for(let I=0;I<6;I++){let E=I%3;E===0?(c.up.set(0,a[I],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[I],r.y,r.z)):E===1?(c.up.set(0,0,a[I]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[I],r.z)):(c.up.set(0,a[I],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[I]));let v=this._cubeSize;to(s,E*v,I>2?v:0,v,v),u.setRenderTarget(s),h&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ii||t.mapping===wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cl());let r=s?this._cubemapMaterial:this._equirectMaterial,A=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;to(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(A,Ba)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let A=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ol[(s-r-1)%ol.length];this._blur(t,r-1,r,A,o)}e.autoClear=n}_blur(t,e,n,s,r){let A=this._pingPongRenderTarget;this._halfBlur(t,A,e,n,s,"latitudinal",r),this._halfBlur(A,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,A,o){let c=this._renderer,a=this._blurMaterial;A!=="latitudinal"&&A!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new ie(this._lodPlanes[s],a),d=a.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bi-1),B=r/m,p=isFinite(r)?1+Math.floor(l*B):bi;p>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${bi}`);let h=[],w=0;for(let T=0;T<bi;++T){let F=T/B,x=Math.exp(-F*F/2);h.push(x),T===0?w+=x:T<p&&(w+=2*x)}for(let T=0;T<h.length;T++)h[T]=h[T]/w;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=A==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:I}=this;d.dTheta.value=m,d.mipInt.value=I-n;let E=this._sizeLods[s],v=3*E*(s>I-fs?s-I+fs:0),Q=4*(this._cubeSize-E);to(e,v,Q,3*E,2*E),c.setRenderTarget(e),c.render(u,Ba)}};function Xf(i){let t=[],e=[],n=[],s=i,r=i-fs+1+rl.length;for(let A=0;A<r;A++){let o=Math.pow(2,s);e.push(o);let c=1/o;A>i-fs?c=rl[A-i+fs-1]:A===0&&(c=0),n.push(c);let a=1/(o-2),l=-a,u=1+a,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,m=6,B=3,p=2,h=1,w=new Float32Array(B*m*f),I=new Float32Array(p*m*f),E=new Float32Array(h*m*f);for(let Q=0;Q<f;Q++){let T=Q%3*2/3-1,F=Q>2?0:-1,x=[T,F,0,T+2/3,F,0,T+2/3,F+1,0,T,F,0,T+2/3,F+1,0,T,F+1,0];w.set(x,B*m*Q),I.set(d,p*m*Q);let _=[Q,Q,Q,Q,Q,Q];E.set(_,h*m*Q)}let v=new Ee;v.setAttribute("position",new jt(w,B)),v.setAttribute("uv",new jt(I,p)),v.setAttribute("faceIndex",new jt(E,h)),t.push(v),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function al(i,t,e){let n=new _n(i,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Kf(i,t,e){let n=new Float32Array(bi),s=new G(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function cl(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function ll(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Ra(){return`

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
	`}function qf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,a=c===pA||c===gA,l=c===Ii||c===wi;if(a||l){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new no(i)),u=a?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return a&&f&&f.height>0||l&&f&&s(f)?(e===null&&(e=new no(i)),u=a?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,a=6;for(let l=0;l<a;l++)o[l]!==void 0&&c++;return c===a}function r(o){let c=o.target;c.removeEventListener("dispose",r);let a=t.get(c);a!==void 0&&(t.delete(c),a.dispose())}function A(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:A}}function Zf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jf(i,t,e,n){let s={},r=new WeakMap;function A(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",A),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",A),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function a(u){let d=[],f=u.index,m=u.attributes.position,B=0;if(f!==null){let w=f.array;B=f.version;for(let I=0,E=w.length;I<E;I+=3){let v=w[I+0],Q=w[I+1],T=w[I+2];d.push(v,Q,Q,T,T,v)}}else if(m!==void 0){let w=m.array;B=m.version;for(let I=0,E=w.length/3-1;I<E;I+=3){let v=I+0,Q=I+1,T=I+2;d.push(v,Q,Q,T,T,v)}}else return;let p=new(fa(d)?Os:Ns)(d,1);p.version=B;let h=r.get(u);h&&t.remove(h),r.set(u,p)}function l(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&a(u)}else a(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:l}}function $f(i,t,e){let n;function s(d){n=d}let r,A;function o(d){r=d.type,A=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*A),e.update(f,n,1)}function a(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*A,m),e.update(f,n,m))}function l(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let h=0;h<m;h++)p+=f[h];e.update(p,n,1)}function u(d,f,m,B){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)a(d[h]/A,f[h],B[h]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,B,0,m);let h=0;for(let w=0;w<m;w++)h+=f[w]*B[w];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function tp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,A,o){switch(e.calls++,A){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",A);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ep(i,t,e){let n=new WeakMap,s=new pe;function r(A,o,c){let a=A.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,d=n.get(o);if(d===void 0||d.count!==u){let x=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,B=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;f===!0&&(I=1),m===!0&&(I=2),B===!0&&(I=3);let E=o.attributes.position.count*I,v=1;E>t.maxTextureSize&&(v=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let Q=new Float32Array(E*v*4*u),T=new Ps(Q,E,v,u);T.type=mn,T.needsUpdate=!0;let F=I*4;for(let _=0;_<u;_++){let R=p[_],O=h[_],z=w[_],W=E*v*4*_;for(let j=0;j<R.count;j++){let K=j*F;f===!0&&(s.fromBufferAttribute(R,j),Q[W+K+0]=s.x,Q[W+K+1]=s.y,Q[W+K+2]=s.z,Q[W+K+3]=0),m===!0&&(s.fromBufferAttribute(O,j),Q[W+K+4]=s.x,Q[W+K+5]=s.y,Q[W+K+6]=s.z,Q[W+K+7]=0),B===!0&&(s.fromBufferAttribute(z,j),Q[W+K+8]=s.x,Q[W+K+9]=s.y,Q[W+K+10]=s.z,Q[W+K+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new kt(E,v)},n.set(o,d),o.addEventListener("dispose",x)}if(A.isInstancedMesh===!0&&A.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",A.morphTexture,e);else{let f=0;for(let B=0;B<a.length;B++)f+=a[B];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function np(i,t,e,n){let s=new WeakMap;function r(c){let a=n.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==a&&(t.update(u),s.set(u,a)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==a&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,a))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==a&&(d.update(),s.set(d,a))}return u}function A(){s=new WeakMap}function o(c){let a=c.target;a.removeEventListener("dispose",o),e.remove(a.instanceMatrix),a.instanceColor!==null&&e.remove(a.instanceColor)}return{update:r,dispose:A}}var Sl=new Pe,hl=new Ws(1,1),bl=new Ps,Dl=new Yr,Tl=new ks,ul=[],dl=[],fl=new Float32Array(16),pl=new Float32Array(9),gl=new Float32Array(4);function gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ul[s];if(r===void 0&&(r=new Float32Array(s),ul[s]=r),t!==0){n.toArray(r,0);for(let A=1,o=0;A!==t;++A)o+=e,i[A].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=dl[t];e===void 0&&(e=new Int32Array(t),dl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ip(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(xe(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),Ie(e,n)}}function ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(xe(e,n))return;pl.set(n),i.uniformMatrix3fv(this.addr,!1,pl),Ie(e,n)}}function cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(xe(e,n))return;fl.set(n),i.uniformMatrix4fv(this.addr,!1,fl),Ie(e,n)}}function lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function fp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Ep(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hl.compareFunction=ca,r=hl):r=Sl,e.setTexture2D(t||r,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dl,s)}function Cp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Tl,s)}function _p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bl,s)}function Mp(i){switch(i){case 5126:return ip;case 35664:return sp;case 35665:return rp;case 35666:return Ap;case 35674:return op;case 35675:return ap;case 35676:return cp;case 5124:case 35670:return lp;case 35667:case 35671:return hp;case 35668:case 35672:return up;case 35669:case 35673:return dp;case 5125:return fp;case 36294:return pp;case 36295:return gp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ep;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return _p}}function xp(i,t){i.uniform1fv(this.addr,t)}function Ip(i,t){let e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function wp(i,t){let e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function yp(i,t){let e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function vp(i,t){let e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qp(i,t){let e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sp(i,t){let e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bp(i,t){i.uniform1iv(this.addr,t)}function Dp(i,t){i.uniform2iv(this.addr,t)}function Tp(i,t){i.uniform3iv(this.addr,t)}function Rp(i,t){i.uniform4iv(this.addr,t)}function Up(i,t){i.uniform1uiv(this.addr,t)}function Fp(i,t){i.uniform2uiv(this.addr,t)}function Pp(i,t){i.uniform3uiv(this.addr,t)}function Lp(i,t){i.uniform4uiv(this.addr,t)}function Np(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let A=0;A!==s;++A)e.setTexture2D(t[A]||Sl,r[A])}function Op(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let A=0;A!==s;++A)e.setTexture3D(t[A]||Dl,r[A])}function Gp(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let A=0;A!==s;++A)e.setTextureCube(t[A]||Tl,r[A])}function kp(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let A=0;A!==s;++A)e.setTexture2DArray(t[A]||bl,r[A])}function Hp(i){switch(i){case 5126:return xp;case 35664:return Ip;case 35665:return wp;case 35666:return yp;case 35674:return vp;case 35675:return Qp;case 35676:return Sp;case 5124:case 35670:return bp;case 35667:case 35671:return Dp;case 35668:case 35672:return Tp;case 35669:case 35673:return Rp;case 5125:return Up;case 36294:return Fp;case 36295:return Pp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return kp}}var wa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mp(e.type)}},ya=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hp(e.type)}},va=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,A=s.length;r!==A;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ia=/(\w+)(\])?(\[|\.)?/g;function ml(i,t){i.seq.push(t),i.map[t.id]=t}function zp(i,t,e){let n=i.name,s=n.length;for(Ia.lastIndex=0;;){let r=Ia.exec(n),A=Ia.lastIndex,o=r[1],c=r[2]==="]",a=r[3];if(c&&(o=o|0),a===void 0||a==="["&&A+2===s){ml(e,a===void 0?new wa(o,i,t):new ya(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new va(o),ml(e,u)),e=u}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),A=t.getUniformLocation(e,r.name);zp(r,A,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,A=e.length;r!==A;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let A=t[s];A.id in e&&n.push(A)}return n}};function El(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vp=37297,Yp=0;function Wp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let A=s;A<r;A++){let o=A+1;n.push(`${o===t?">":" "} ${o}: ${e[A]}`)}return n.join(`
`)}var Bl=new Yt;function Jp(i){Xt._getMatrix(Bl,Xt.workingColorSpace,i);let t=`mat3( ${Bl.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case Us:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let A=/ERROR: 0:(\d+)/.exec(r);if(A){let o=parseInt(A[1]);return e.toUpperCase()+`

`+r+`

`+Wp(i.getShaderSource(t),o)}else return r}function Xp(i,t){let e=Jp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kp(i,t){let e;switch(t){case Pc:e="Linear";break;case Lc:e="Reinhard";break;case Nc:e="Cineon";break;case Oc:e="ACESFilmic";break;case kc:e="AgX";break;case Hc:e="Neutral";break;case Gc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eo=new G;function qp(){Xt.getLuminanceCoefficients(eo);let i=eo.x.toFixed(4),t=eo.y.toFixed(4),e=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function jp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $p(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),A=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[A]={type:r.type,location:i.getAttribLocation(t,A),locationSize:o}}return e}function Ar(i){return i!==""}function _l(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ml(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(tg,ng)}var eg=new Map;function ng(i,t){let e=Wt[t];if(e===void 0){let n=eg.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}var ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xl(i){return i.replace(ig,sg)}function sg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Il(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function rg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===AA?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ag(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case wi:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wi&&(t="ENVMAP_MODE_REFRACTION"),t}function ag(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fA:t="ENVMAP_BLENDING_MULTIPLY";break;case Uc:t="ENVMAP_BLENDING_MIX";break;case Fc:t="ENVMAP_BLENDING_ADD";break}return t}function cg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lg(i,t,e,n){let s=i.getContext(),r=e.defines,A=e.vertexShader,o=e.fragmentShader,c=rg(e),a=Ag(e),l=og(e),u=ag(e),d=cg(e),f=Zp(e),m=jp(r),B=s.createProgram(),p,h,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),h.length>0&&(h+=`
`)):(p=[Il(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),h=[Il(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?Kp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Xp("linearToOutputTexel",e.outputColorSpace),qp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),A=Qa(A),A=_l(A,e),A=Ml(A,e),o=Qa(o),o=_l(o,e),o=Ml(o,e),A=xl(A),o=xl(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===ha?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ha?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let I=w+p+A,E=w+h+o,v=El(s,s.VERTEX_SHADER,I),Q=El(s,s.FRAGMENT_SHADER,E);s.attachShader(B,v),s.attachShader(B,Q),e.index0AttributeName!==void 0?s.bindAttribLocation(B,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(B,0,"position"),s.linkProgram(B);function T(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(B)||"",z=s.getShaderInfoLog(v)||"",W=s.getShaderInfoLog(Q)||"",j=O.trim(),K=z.trim(),ot=W.trim(),Y=!0,et=!0;if(s.getProgramParameter(B,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,B,v,Q);else{let rt=Cl(s,v,"vertex"),ut=Cl(s,Q,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(B,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+j+`
`+rt+`
`+ut)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(K===""||ot==="")&&(et=!1);et&&(R.diagnostics={runnable:Y,programLog:j,vertexShader:{log:K,prefix:p},fragmentShader:{log:ot,prefix:h}})}s.deleteShader(v),s.deleteShader(Q),F=new ps(s,B),x=$p(s,B)}let F;this.getUniforms=function(){return F===void 0&&T(this),F};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(B,Vp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(B),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yp++,this.cacheKey=t,this.usedTimes=1,this.program=B,this.vertexShader=v,this.fragmentShader=Q,this}var hg=0,Sa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),A=this._getShaderCacheForMaterial(t);return A.has(s)===!1&&(A.add(s),s.usedTimes++),A.has(r)===!1&&(A.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ba(t),e.set(t,n)),n}},ba=class{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}};function ug(i,t,e,n,s,r,A){let o=new Ls,c=new Sa,a=new Set,l=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function B(x){return a.add(x),x===0?"uv":`uv${x}`}function p(x,_,R,O,z){let W=O.fog,j=z.geometry,K=x.isMeshStandardMaterial?O.environment:null,ot=(x.isMeshStandardMaterial?e:t).get(x.envMap||K),Y=ot&&ot.mapping===tr?ot.image.height:null,et=m[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ut=rt!==void 0?rt.length:0,wt=0;j.morphAttributes.position!==void 0&&(wt=1),j.morphAttributes.normal!==void 0&&(wt=2),j.morphAttributes.color!==void 0&&(wt=3);let dt,zt,Tt,k;if(et){let Ut=In[et];dt=Ut.vertexShader,zt=Ut.fragmentShader}else dt=x.vertexShader,zt=x.fragmentShader,c.update(x),Tt=c.getVertexShaderID(x),k=c.getFragmentShaderID(x);let q=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),vt=z.isInstancedMesh===!0,Mt=z.isBatchedMesh===!0,bt=!!x.map,ee=!!x.matcap,b=!!ot,Vt=!!x.aoMap,Nt=!!x.lightMap,Rt=!!x.bumpMap,xt=!!x.normalMap,$t=!!x.displacementMap,_t=!!x.emissiveMap,Pt=!!x.metalnessMap,Ae=!!x.roughnessMap,qt=x.anisotropy>0,y=x.clearcoat>0,g=x.dispersion>0,M=x.iridescence>0,D=x.sheen>0,U=x.transmission>0,P=qt&&!!x.anisotropyMap,lt=y&&!!x.clearcoatMap,it=y&&!!x.clearcoatNormalMap,at=y&&!!x.clearcoatRoughnessMap,ft=M&&!!x.iridescenceMap,Z=M&&!!x.iridescenceThicknessMap,At=D&&!!x.sheenColorMap,Ct=D&&!!x.sheenRoughnessMap,ct=!!x.specularMap,tt=!!x.specularColorMap,mt=!!x.specularIntensityMap,S=U&&!!x.transmissionMap,J=U&&!!x.thicknessMap,$=!!x.gradientMap,nt=!!x.alphaMap,st=x.alphaTest>0,X=!!x.alphaHash,pt=!!x.extensions,Qt=Gn;x.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let Gt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:zt,defines:x.defines,customVertexShaderID:Tt,customFragmentShaderID:k,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&z._colorsTexture!==null,instancing:vt,instancingColor:vt&&z.instanceColor!==null,instancingMorph:vt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ei,alphaToCoverage:!!x.alphaToCoverage,map:bt,matcap:ee,envMap:b,envMapMode:b&&ot.mapping,envMapCubeUVHeight:Y,aoMap:Vt,lightMap:Nt,bumpMap:Rt,normalMap:xt,displacementMap:d&&$t,emissiveMap:_t,normalMapObjectSpace:xt&&x.normalMapType===Wc,normalMapTangentSpace:xt&&x.normalMapType===jA,metalnessMap:Pt,roughnessMap:Ae,anisotropy:qt,anisotropyMap:P,clearcoat:y,clearcoatMap:lt,clearcoatNormalMap:it,clearcoatRoughnessMap:at,dispersion:g,iridescence:M,iridescenceMap:ft,iridescenceThicknessMap:Z,sheen:D,sheenColorMap:At,sheenRoughnessMap:Ct,specularMap:ct,specularColorMap:tt,specularIntensityMap:mt,transmission:U,transmissionMap:S,thicknessMap:J,gradientMap:$,opaque:x.transparent===!1&&x.blending===mi&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:st,alphaHash:X,combine:x.combine,mapUv:bt&&B(x.map.channel),aoMapUv:Vt&&B(x.aoMap.channel),lightMapUv:Nt&&B(x.lightMap.channel),bumpMapUv:Rt&&B(x.bumpMap.channel),normalMapUv:xt&&B(x.normalMap.channel),displacementMapUv:$t&&B(x.displacementMap.channel),emissiveMapUv:_t&&B(x.emissiveMap.channel),metalnessMapUv:Pt&&B(x.metalnessMap.channel),roughnessMapUv:Ae&&B(x.roughnessMap.channel),anisotropyMapUv:P&&B(x.anisotropyMap.channel),clearcoatMapUv:lt&&B(x.clearcoatMap.channel),clearcoatNormalMapUv:it&&B(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&B(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&B(x.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&B(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&B(x.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&B(x.sheenRoughnessMap.channel),specularMapUv:ct&&B(x.specularMap.channel),specularColorMapUv:tt&&B(x.specularColorMap.channel),specularIntensityMapUv:mt&&B(x.specularIntensityMap.channel),transmissionMapUv:S&&B(x.transmissionMap.channel),thicknessMapUv:J&&B(x.thicknessMap.channel),alphaMapUv:nt&&B(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(xt||qt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(bt||nt),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:A.numPlanes,numClipIntersection:A.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:bt&&x.map.isVideoTexture===!0&&Xt.getTransfer(x.map.colorSpace)===te,decodeVideoTextureEmissive:_t&&x.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(x.emissiveMap.colorSpace)===te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Se,flipSided:x.side===De,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&x.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=a.has(1),Gt.vertexUv2s=a.has(2),Gt.vertexUv3s=a.has(3),a.clear(),Gt}function h(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)_.push(R),_.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(w(_,x),I(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function w(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function I(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function E(x){let _=m[x.type],R;if(_){let O=In[_];R=il.clone(O.uniforms)}else R=x.uniforms;return R}function v(x,_){let R;for(let O=0,z=l.length;O<z;O++){let W=l[O];if(W.cacheKey===_){R=W,++R.usedTimes;break}}return R===void 0&&(R=new lg(i,_,x,r),l.push(R)),R}function Q(x){if(--x.usedTimes===0){let _=l.indexOf(x);l[_]=l[l.length-1],l.pop(),x.destroy()}}function T(x){c.remove(x)}function F(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:E,acquireProgram:v,releaseProgram:Q,releaseShaderCache:T,programs:l,dispose:F}}function dg(){let i=new WeakMap;function t(A){return i.has(A)}function e(A){let o=i.get(A);return o===void 0&&(o={},i.set(A,o)),o}function n(A){i.delete(A)}function s(A,o,c){i.get(A)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function A(u,d,f,m,B,p){let h=i[t];return h===void 0?(h={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:B,group:p},i[t]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=f,h.groupOrder=m,h.renderOrder=u.renderOrder,h.z=B,h.group=p),t++,h}function o(u,d,f,m,B,p){let h=A(u,d,f,m,B,p);f.transmission>0?n.push(h):f.transparent===!0?s.push(h):e.push(h)}function c(u,d,f,m,B,p){let h=A(u,d,f,m,B,p);f.transmission>0?n.unshift(h):f.transparent===!0?s.unshift(h):e.unshift(h)}function a(u,d){e.length>1&&e.sort(u||fg),n.length>1&&n.sort(d||wl),s.length>1&&s.sort(d||wl)}function l(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:l,sort:a}}function pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),A;return r===void 0?(A=new yl,i.set(n,[A])):s>=r.length?(A=new yl,r.push(A)):A=r[s],A}function e(){i=new WeakMap}return{get:t,dispose:e}}function gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Ht};break;case"SpotLight":e={position:new G,direction:new G,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Eg=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cg(i){let t=new gg,e=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new G);let s=new G,r=new he,A=new he;function o(a){let l=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,B=0,p=0,h=0,w=0,I=0,E=0,v=0,Q=0,T=0;a.sort(Bg);for(let x=0,_=a.length;x<_;x++){let R=a[x],O=R.color,z=R.intensity,W=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=O.r*z,u+=O.g*z,d+=O.b*z;else if(R.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(R.sh.coefficients[K],z);T++}else if(R.isDirectionalLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ot=R.shadow,Y=e.get(R);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=R.shadow.matrix,w++}n.directional[f]=K,f++}else if(R.isSpotLight){let K=t.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(O).multiplyScalar(z),K.distance=W,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,n.spot[B]=K;let ot=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,ot.updateMatrices(R),R.castShadow&&Q++),n.spotLightMatrix[B]=ot.matrix,R.castShadow){let Y=e.get(R);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.spotShadow[B]=Y,n.spotShadowMap[B]=j,E++}B++}else if(R.isRectAreaLight){let K=t.get(R);K.color.copy(O).multiplyScalar(z),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=K,p++}else if(R.isPointLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){let ot=R.shadow,Y=e.get(R);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,Y.shadowCameraNear=ot.camera.near,Y.shadowCameraFar=ot.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=R.shadow.matrix,I++}n.point[m]=K,m++}else if(R.isHemisphereLight){let K=t.get(R);K.skyColor.copy(R.color).multiplyScalar(z),K.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[h]=K,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==f||F.pointLength!==m||F.spotLength!==B||F.rectAreaLength!==p||F.hemiLength!==h||F.numDirectionalShadows!==w||F.numPointShadows!==I||F.numSpotShadows!==E||F.numSpotMaps!==v||F.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=B,n.rectArea.length=p,n.point.length=m,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=E+v-Q,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=T,F.directionalLength=f,F.pointLength=m,F.spotLength=B,F.rectAreaLength=p,F.hemiLength=h,F.numDirectionalShadows=w,F.numPointShadows=I,F.numSpotShadows=E,F.numSpotMaps=v,F.numLightProbes=T,n.version=Eg++)}function c(a,l){let u=0,d=0,f=0,m=0,B=0,p=l.matrixWorldInverse;for(let h=0,w=a.length;h<w;h++){let I=a[h];if(I.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(I.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(I.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(p),A.identity(),r.copy(I.matrixWorld),r.premultiply(p),A.extractRotation(r),E.halfWidth.set(I.width*.5,0,0),E.halfHeight.set(0,I.height*.5,0),E.halfWidth.applyMatrix4(A),E.halfHeight.applyMatrix4(A),m++}else if(I.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(p),d++}else if(I.isHemisphereLight){let E=n.hemi[B];E.direction.setFromMatrixPosition(I.matrixWorld),E.direction.transformDirection(p),B++}}}return{setup:o,setupView:c,state:n}}function vl(i){let t=new Cg(i),e=[],n=[];function s(l){a.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function A(l){n.push(l)}function o(){t.setup(e)}function c(l){t.setupView(e,l)}let a={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:a,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:A}}function _g(i){let t=new WeakMap;function e(s,r=0){let A=t.get(s),o;return A===void 0?(o=new vl(i),t.set(s,[o])):r>=A.length?(o=new vl(i),A.push(o)):o=A[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`;function Ig(i,t,e){let n=new ss,s=new kt,r=new kt,A=new pe,o=new Xr({depthPacking:Yc}),c=new Kr,a={},l=e.maxTextureSize,u={[Un]:De,[De]:Un,[Se]:Se},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Mg,fragmentShader:xg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let B=new ie(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let h=this.type;this.render=function(Q,T,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||Q.length===0)return;let x=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(On),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=h!==Mn&&this.type===Mn,W=h===Mn&&this.type!==Mn;for(let j=0,K=Q.length;j<K;j++){let ot=Q[j],Y=ot.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let et=Y.getFrameExtents();if(s.multiply(et),r.copy(Y.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/et.x),s.x=r.x*et.x,Y.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/et.y),s.y=r.y*et.y,Y.mapSize.y=r.y)),Y.map===null||z===!0||W===!0){let ut=this.type!==Mn?{minFilter:ze,magFilter:ze}:{};Y.map!==null&&Y.map.dispose(),Y.map=new _n(s.x,s.y,ut),Y.map.texture.name=ot.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let rt=Y.getViewportCount();for(let ut=0;ut<rt;ut++){let wt=Y.getViewport(ut);A.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),O.viewport(A),Y.updateMatrices(ot,ut),n=Y.getFrustum(),E(T,F,Y.camera,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Mn&&w(Y,F),Y.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(x,_,R)};function w(Q,T){let F=t.update(B);d.defines.VSM_SAMPLES!==Q.blurSamples&&(d.defines.VSM_SAMPLES=Q.blurSamples,f.defines.VSM_SAMPLES=Q.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),Q.mapPass===null&&(Q.mapPass=new _n(s.x,s.y)),d.uniforms.shadow_pass.value=Q.map.texture,d.uniforms.resolution.value=Q.mapSize,d.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.mapPass),i.clear(),i.renderBufferDirect(T,null,F,d,B,null),f.uniforms.shadow_pass.value=Q.mapPass.texture,f.uniforms.resolution.value=Q.mapSize,f.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.map),i.clear(),i.renderBufferDirect(T,null,F,f,B,null)}function I(Q,T,F,x){let _=null,R=F.isPointLight===!0?Q.customDistanceMaterial:Q.customDepthMaterial;if(R!==void 0)_=R;else if(_=F.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let O=_.uuid,z=T.uuid,W=a[O];W===void 0&&(W={},a[O]=W);let j=W[z];j===void 0&&(j=_.clone(),W[z]=j,T.addEventListener("dispose",v)),_=j}if(_.visible=T.visible,_.wireframe=T.wireframe,x===Mn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,F.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=i.properties.get(_);O.light=F}return _}function E(Q,T,F,x,_){if(Q.visible===!1)return;if(Q.layers.test(T.layers)&&(Q.isMesh||Q.isLine||Q.isPoints)&&(Q.castShadow||Q.receiveShadow&&_===Mn)&&(!Q.frustumCulled||n.intersectsObject(Q))){Q.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,Q.matrixWorld);let z=t.update(Q),W=Q.material;if(Array.isArray(W)){let j=z.groups;for(let K=0,ot=j.length;K<ot;K++){let Y=j[K],et=W[Y.materialIndex];if(et&&et.visible){let rt=I(Q,et,x,_);Q.onBeforeShadow(i,Q,T,F,z,rt,Y),i.renderBufferDirect(F,null,z,rt,Q,Y),Q.onAfterShadow(i,Q,T,F,z,rt,Y)}}}else if(W.visible){let j=I(Q,W,x,_);Q.onBeforeShadow(i,Q,T,F,z,j,null),i.renderBufferDirect(F,null,z,j,Q,null),Q.onAfterShadow(i,Q,T,F,z,j,null)}}let O=Q.children;for(let z=0,W=O.length;z<W;z++)E(O[z],T,F,x,_)}function v(Q){Q.target.removeEventListener("dispose",v);for(let F in a){let x=a[F],_=Q.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var wg={[oA]:aA,[cA]:uA,[lA]:dA,[Fn]:hA,[aA]:oA,[uA]:cA,[dA]:lA,[hA]:Fn};function yg(i,t){function e(){let S=!1,J=new pe,$=null,nt=new pe(0,0,0,0);return{setMask:function(st){$!==st&&!S&&(i.colorMask(st,st,st,st),$=st)},setLocked:function(st){S=st},setClear:function(st,X,pt,Qt,Gt){Gt===!0&&(st*=Qt,X*=Qt,pt*=Qt),J.set(st,X,pt,Qt),nt.equals(J)===!1&&(i.clearColor(st,X,pt,Qt),nt.copy(J))},reset:function(){S=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let S=!1,J=!1,$=null,nt=null,st=null;return{setReversed:function(X){if(J!==X){let pt=t.get("EXT_clip_control");X?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),J=X;let Qt=st;st=null,this.setClear(Qt)}},getReversed:function(){return J},setTest:function(X){X?q(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(X){$!==X&&!S&&(i.depthMask(X),$=X)},setFunc:function(X){if(J&&(X=wg[X]),nt!==X){switch(X){case oA:i.depthFunc(i.NEVER);break;case aA:i.depthFunc(i.ALWAYS);break;case cA:i.depthFunc(i.LESS);break;case Fn:i.depthFunc(i.LEQUAL);break;case lA:i.depthFunc(i.EQUAL);break;case hA:i.depthFunc(i.GEQUAL);break;case uA:i.depthFunc(i.GREATER);break;case dA:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=X}},setLocked:function(X){S=X},setClear:function(X){st!==X&&(J&&(X=1-X),i.clearDepth(X),st=X)},reset:function(){S=!1,$=null,nt=null,st=null,J=!1}}}function s(){let S=!1,J=null,$=null,nt=null,st=null,X=null,pt=null,Qt=null,Gt=null;return{setTest:function(Ut){S||(Ut?q(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Ut){J!==Ut&&!S&&(i.stencilMask(Ut),J=Ut)},setFunc:function(Ut,Re,ue){($!==Ut||nt!==Re||st!==ue)&&(i.stencilFunc(Ut,Re,ue),$=Ut,nt=Re,st=ue)},setOp:function(Ut,Re,ue){(X!==Ut||pt!==Re||Qt!==ue)&&(i.stencilOp(Ut,Re,ue),X=Ut,pt=Re,Qt=ue)},setLocked:function(Ut){S=Ut},setClear:function(Ut){Gt!==Ut&&(i.clearStencil(Ut),Gt=Ut)},reset:function(){S=!1,J=null,$=null,nt=null,st=null,X=null,pt=null,Qt=null,Gt=null}}}let r=new e,A=new n,o=new s,c=new WeakMap,a=new WeakMap,l={},u={},d=new WeakMap,f=[],m=null,B=!1,p=null,h=null,w=null,I=null,E=null,v=null,Q=null,T=new Ht(0,0,0),F=0,x=!1,_=null,R=null,O=null,z=null,W=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ot=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=ot>=2);let et=null,rt={},ut=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),dt=new pe().fromArray(ut),zt=new pe().fromArray(wt);function Tt(S,J,$,nt){let st=new Uint8Array(4),X=i.createTexture();i.bindTexture(S,X),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<$;pt++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(J+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return X}let k={};k[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),A.setClear(1),o.setClear(0),q(i.DEPTH_TEST),A.setFunc(Fn),Rt(!1),xt(Ko),q(i.CULL_FACE),Vt(On);function q(S){l[S]!==!0&&(i.enable(S),l[S]=!0)}function gt(S){l[S]!==!1&&(i.disable(S),l[S]=!1)}function vt(S,J){return u[S]!==J?(i.bindFramebuffer(S,J),u[S]=J,S===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=J),S===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Mt(S,J){let $=f,nt=!1;if(S){$=d.get(J),$===void 0&&($=[],d.set(J,$));let st=S.textures;if($.length!==st.length||$[0]!==i.COLOR_ATTACHMENT0){for(let X=0,pt=st.length;X<pt;X++)$[X]=i.COLOR_ATTACHMENT0+X;$.length=st.length,nt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,nt=!0);nt&&i.drawBuffers($)}function bt(S){return m!==S?(i.useProgram(S),m=S,!0):!1}let ee={[jn]:i.FUNC_ADD,[mc]:i.FUNC_SUBTRACT,[Ec]:i.FUNC_REVERSE_SUBTRACT};ee[Bc]=i.MIN,ee[Cc]=i.MAX;let b={[_c]:i.ZERO,[Mc]:i.ONE,[xc]:i.SRC_COLOR,[Or]:i.SRC_ALPHA,[Sc]:i.SRC_ALPHA_SATURATE,[vc]:i.DST_COLOR,[wc]:i.DST_ALPHA,[Ic]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[Qc]:i.ONE_MINUS_DST_COLOR,[yc]:i.ONE_MINUS_DST_ALPHA,[bc]:i.CONSTANT_COLOR,[Dc]:i.ONE_MINUS_CONSTANT_COLOR,[Tc]:i.CONSTANT_ALPHA,[Rc]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(S,J,$,nt,st,X,pt,Qt,Gt,Ut){if(S===On){B===!0&&(gt(i.BLEND),B=!1);return}if(B===!1&&(q(i.BLEND),B=!0),S!==gc){if(S!==p||Ut!==x){if((h!==jn||E!==jn)&&(i.blendEquation(i.FUNC_ADD),h=jn,E=jn),Ut)switch(S){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.ONE,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $o:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}else switch(S){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $o:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}w=null,I=null,v=null,Q=null,T.set(0,0,0),F=0,p=S,x=Ut}return}st=st||J,X=X||$,pt=pt||nt,(J!==h||st!==E)&&(i.blendEquationSeparate(ee[J],ee[st]),h=J,E=st),($!==w||nt!==I||X!==v||pt!==Q)&&(i.blendFuncSeparate(b[$],b[nt],b[X],b[pt]),w=$,I=nt,v=X,Q=pt),(Qt.equals(T)===!1||Gt!==F)&&(i.blendColor(Qt.r,Qt.g,Qt.b,Gt),T.copy(Qt),F=Gt),p=S,x=!1}function Nt(S,J){S.side===Se?gt(i.CULL_FACE):q(i.CULL_FACE);let $=S.side===De;J&&($=!$),Rt($),S.blending===mi&&S.transparent===!1?Vt(On):Vt(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),A.setFunc(S.depthFunc),A.setTest(S.depthTest),A.setMask(S.depthWrite),r.setMask(S.colorWrite);let nt=S.stencilWrite;o.setTest(nt),nt&&(o.setMask(S.stencilWriteMask),o.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),o.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),_t(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(S){_!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),_=S)}function xt(S){S!==fc?(q(i.CULL_FACE),S!==R&&(S===Ko?i.cullFace(i.BACK):S===pc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),R=S}function $t(S){S!==O&&(K&&i.lineWidth(S),O=S)}function _t(S,J,$){S?(q(i.POLYGON_OFFSET_FILL),(z!==J||W!==$)&&(i.polygonOffset(J,$),z=J,W=$)):gt(i.POLYGON_OFFSET_FILL)}function Pt(S){S?q(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Ae(S){S===void 0&&(S=i.TEXTURE0+j-1),et!==S&&(i.activeTexture(S),et=S)}function qt(S,J,$){$===void 0&&(et===null?$=i.TEXTURE0+j-1:$=et);let nt=rt[$];nt===void 0&&(nt={type:void 0,texture:void 0},rt[$]=nt),(nt.type!==S||nt.texture!==J)&&(et!==$&&(i.activeTexture($),et=$),i.bindTexture(S,J||k[S]),nt.type=S,nt.texture=J)}function y(){let S=rt[et];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function M(){try{i.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function D(){try{i.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function U(){try{i.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function P(){try{i.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function it(){try{i.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function at(){try{i.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function ft(){try{i.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Z(){try{i.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function At(S){dt.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),dt.copy(S))}function Ct(S){zt.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),zt.copy(S))}function ct(S,J){let $=a.get(J);$===void 0&&($=new WeakMap,a.set(J,$));let nt=$.get(S);nt===void 0&&(nt=i.getUniformBlockIndex(J,S.name),$.set(S,nt))}function tt(S,J){let nt=a.get(J).get(S);c.get(J)!==nt&&(i.uniformBlockBinding(J,nt,S.__bindingPointIndex),c.set(J,nt))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),A.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},et=null,rt={},u={},d=new WeakMap,f=[],m=null,B=!1,p=null,h=null,w=null,I=null,E=null,v=null,Q=null,T=new Ht(0,0,0),F=0,x=!1,_=null,R=null,O=null,z=null,W=null,dt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),A.reset(),o.reset()}return{buffers:{color:r,depth:A,stencil:o},enable:q,disable:gt,bindFramebuffer:vt,drawBuffers:Mt,useProgram:bt,setBlending:Vt,setMaterial:Nt,setFlipSided:Rt,setCullFace:xt,setLineWidth:$t,setPolygonOffset:_t,setScissorTest:Pt,activeTexture:Ae,bindTexture:qt,unbindTexture:y,compressedTexImage2D:g,compressedTexImage3D:M,texImage2D:ft,texImage3D:Z,updateUBOMapping:ct,uniformBlockBinding:tt,texStorage2D:it,texStorage3D:at,texSubImage2D:D,texSubImage3D:U,compressedTexSubImage2D:P,compressedTexSubImage3D:lt,scissor:At,viewport:Ct,reset:mt}}function vg(i,t,e,n,s,r,A){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new kt,l=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,g){return f?new OffscreenCanvas(y,g):ji("canvas")}function B(y,g,M){let D=1,U=qt(y);if((U.width>M||U.height>M)&&(D=M/Math.max(U.width,U.height)),D<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let P=Math.floor(D*U.width),lt=Math.floor(D*U.height);u===void 0&&(u=m(P,lt));let it=g?m(P,lt):u;return it.width=P,it.height=lt,it.getContext("2d").drawImage(y,0,0,P,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+P+"x"+lt+")."),it}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),y;return y}function p(y){return y.generateMipmaps}function h(y){i.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(y,g,M,D,U=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let P=g;if(g===i.RED&&(M===i.FLOAT&&(P=i.R32F),M===i.HALF_FLOAT&&(P=i.R16F),M===i.UNSIGNED_BYTE&&(P=i.R8)),g===i.RED_INTEGER&&(M===i.UNSIGNED_BYTE&&(P=i.R8UI),M===i.UNSIGNED_SHORT&&(P=i.R16UI),M===i.UNSIGNED_INT&&(P=i.R32UI),M===i.BYTE&&(P=i.R8I),M===i.SHORT&&(P=i.R16I),M===i.INT&&(P=i.R32I)),g===i.RG&&(M===i.FLOAT&&(P=i.RG32F),M===i.HALF_FLOAT&&(P=i.RG16F),M===i.UNSIGNED_BYTE&&(P=i.RG8)),g===i.RG_INTEGER&&(M===i.UNSIGNED_BYTE&&(P=i.RG8UI),M===i.UNSIGNED_SHORT&&(P=i.RG16UI),M===i.UNSIGNED_INT&&(P=i.RG32UI),M===i.BYTE&&(P=i.RG8I),M===i.SHORT&&(P=i.RG16I),M===i.INT&&(P=i.RG32I)),g===i.RGB_INTEGER&&(M===i.UNSIGNED_BYTE&&(P=i.RGB8UI),M===i.UNSIGNED_SHORT&&(P=i.RGB16UI),M===i.UNSIGNED_INT&&(P=i.RGB32UI),M===i.BYTE&&(P=i.RGB8I),M===i.SHORT&&(P=i.RGB16I),M===i.INT&&(P=i.RGB32I)),g===i.RGBA_INTEGER&&(M===i.UNSIGNED_BYTE&&(P=i.RGBA8UI),M===i.UNSIGNED_SHORT&&(P=i.RGBA16UI),M===i.UNSIGNED_INT&&(P=i.RGBA32UI),M===i.BYTE&&(P=i.RGBA8I),M===i.SHORT&&(P=i.RGBA16I),M===i.INT&&(P=i.RGBA32I)),g===i.RGB&&(M===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),M===i.UNSIGNED_INT_10F_11F_11F_REV&&(P=i.R11F_G11F_B10F)),g===i.RGBA){let lt=U?Us:Xt.getTransfer(D);M===i.FLOAT&&(P=i.RGBA32F),M===i.HALF_FLOAT&&(P=i.RGBA16F),M===i.UNSIGNED_BYTE&&(P=lt===te?i.SRGB8_ALPHA8:i.RGBA8),M===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),M===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return(P===i.R16F||P===i.R32F||P===i.RG16F||P===i.RG32F||P===i.RGBA16F||P===i.RGBA32F)&&t.get("EXT_color_buffer_float"),P}function E(y,g){let M;return y?g===null||g===Ai||g===cs?M=i.DEPTH24_STENCIL8:g===mn?M=i.DEPTH32F_STENCIL8:g===os&&(M=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Ai||g===cs?M=i.DEPTH_COMPONENT24:g===mn?M=i.DEPTH_COMPONENT32F:g===os&&(M=i.DEPTH_COMPONENT16),M}function v(y,g){return p(y)===!0||y.isFramebufferTexture&&y.minFilter!==ze&&y.minFilter!==Ge?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function Q(y){let g=y.target;g.removeEventListener("dispose",Q),F(g),g.isVideoTexture&&l.delete(g)}function T(y){let g=y.target;g.removeEventListener("dispose",T),_(g)}function F(y){let g=n.get(y);if(g.__webglInit===void 0)return;let M=y.source,D=d.get(M);if(D){let U=D[g.__cacheKey];U.usedTimes--,U.usedTimes===0&&x(y),Object.keys(D).length===0&&d.delete(M)}n.remove(y)}function x(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let M=y.source,D=d.get(M);delete D[g.__cacheKey],A.memory.textures--}function _(y){let g=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(g.__webglFramebuffer[D]))for(let U=0;U<g.__webglFramebuffer[D].length;U++)i.deleteFramebuffer(g.__webglFramebuffer[D][U]);else i.deleteFramebuffer(g.__webglFramebuffer[D]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[D])}else{if(Array.isArray(g.__webglFramebuffer))for(let D=0;D<g.__webglFramebuffer.length;D++)i.deleteFramebuffer(g.__webglFramebuffer[D]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let D=0;D<g.__webglColorRenderbuffer.length;D++)g.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[D]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let M=y.textures;for(let D=0,U=M.length;D<U;D++){let P=n.get(M[D]);P.__webglTexture&&(i.deleteTexture(P.__webglTexture),A.memory.textures--),n.remove(M[D])}n.remove(y)}let R=0;function O(){R=0}function z(){let y=R;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),R+=1,y}function W(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function j(y,g){let M=n.get(y);if(y.isVideoTexture&&Pt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&M.__version!==y.version){let D=y.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(M,y,g);return}}else y.isExternalTexture&&(M.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,M.__webglTexture,i.TEXTURE0+g)}function K(y,g){let M=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&M.__version!==y.version){k(M,y,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,M.__webglTexture,i.TEXTURE0+g)}function ot(y,g){let M=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&M.__version!==y.version){k(M,y,g);return}e.bindTexture(i.TEXTURE_3D,M.__webglTexture,i.TEXTURE0+g)}function Y(y,g){let M=n.get(y);if(y.version>0&&M.__version!==y.version){q(M,y,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+g)}let et={[$n]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},rt={[ze]:i.NEAREST,[zc]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[mA]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},ut={[Jc]:i.NEVER,[$c]:i.ALWAYS,[Xc]:i.LESS,[ca]:i.LEQUAL,[Kc]:i.EQUAL,[jc]:i.GEQUAL,[qc]:i.GREATER,[Zc]:i.NOTEQUAL};function wt(y,g){if(g.type===mn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ge||g.magFilter===mA||g.magFilter===er||g.magFilter===xn||g.minFilter===Ge||g.minFilter===mA||g.minFilter===er||g.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,et[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,et[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,et[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,rt[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,rt[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,ut[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===ze||g.minFilter!==er&&g.minFilter!==xn||g.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let M=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,M.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function dt(y,g){let M=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",Q));let D=g.source,U=d.get(D);U===void 0&&(U={},d.set(D,U));let P=W(g);if(P!==y.__cacheKey){U[P]===void 0&&(U[P]={texture:i.createTexture(),usedTimes:0},A.memory.textures++,M=!0),U[P].usedTimes++;let lt=U[y.__cacheKey];lt!==void 0&&(U[y.__cacheKey].usedTimes--,lt.usedTimes===0&&x(g)),y.__cacheKey=P,y.__webglTexture=U[P].texture}return M}function zt(y,g,M){return Math.floor(Math.floor(y/M)/g)}function Tt(y,g,M,D){let P=y.updateRanges;if(P.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,M,D,g.data);else{P.sort((Z,At)=>Z.start-At.start);let lt=0;for(let Z=1;Z<P.length;Z++){let At=P[lt],Ct=P[Z],ct=At.start+At.count,tt=zt(Ct.start,g.width,4),mt=zt(At.start,g.width,4);Ct.start<=ct+1&&tt===mt&&zt(Ct.start+Ct.count-1,g.width,4)===tt?At.count=Math.max(At.count,Ct.start+Ct.count-At.start):(++lt,P[lt]=Ct)}P.length=lt+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),at=i.getParameter(i.UNPACK_SKIP_PIXELS),ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Z=0,At=P.length;Z<At;Z++){let Ct=P[Z],ct=Math.floor(Ct.start/4),tt=Math.ceil(Ct.count/4),mt=ct%g.width,S=Math.floor(ct/g.width),J=tt,$=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,S),e.texSubImage2D(i.TEXTURE_2D,0,mt,S,J,$,M,D,g.data)}y.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function k(y,g,M){let D=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(D=i.TEXTURE_3D);let U=dt(y,g),P=g.source;e.bindTexture(D,y.__webglTexture,i.TEXTURE0+M);let lt=n.get(P);if(P.version!==lt.__version||U===!0){e.activeTexture(i.TEXTURE0+M);let it=Xt.getPrimaries(Xt.workingColorSpace),at=g.colorSpace===kn?null:Xt.getPrimaries(g.colorSpace),ft=g.colorSpace===kn||it===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Z=B(g.image,!1,s.maxTextureSize);Z=Ae(g,Z);let At=r.convert(g.format,g.colorSpace),Ct=r.convert(g.type),ct=I(g.internalFormat,At,Ct,g.colorSpace,g.isVideoTexture);wt(D,g);let tt,mt=g.mipmaps,S=g.isVideoTexture!==!0,J=lt.__version===void 0||U===!0,$=P.dataReady,nt=v(g,Z);if(g.isDepthTexture)ct=E(g.format===ls,g.type),J&&(S?e.texStorage2D(i.TEXTURE_2D,1,ct,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,ct,Z.width,Z.height,0,At,Ct,null));else if(g.isDataTexture)if(mt.length>0){S&&J&&e.texStorage2D(i.TEXTURE_2D,nt,ct,mt[0].width,mt[0].height);for(let st=0,X=mt.length;st<X;st++)tt=mt[st],S?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,tt.width,tt.height,At,Ct,tt.data):e.texImage2D(i.TEXTURE_2D,st,ct,tt.width,tt.height,0,At,Ct,tt.data);g.generateMipmaps=!1}else S?(J&&e.texStorage2D(i.TEXTURE_2D,nt,ct,Z.width,Z.height),$&&Tt(g,Z,At,Ct)):e.texImage2D(i.TEXTURE_2D,0,ct,Z.width,Z.height,0,At,Ct,Z.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){S&&J&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ct,mt[0].width,mt[0].height,Z.depth);for(let st=0,X=mt.length;st<X;st++)if(tt=mt[st],g.format!==Ye)if(At!==null)if(S){if($)if(g.layerUpdates.size>0){let pt=Ea(tt.width,tt.height,g.format,g.type);for(let Qt of g.layerUpdates){let Gt=tt.data.subarray(Qt*pt/tt.data.BYTES_PER_ELEMENT,(Qt+1)*pt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Qt,tt.width,tt.height,1,At,Gt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,tt.width,tt.height,Z.depth,At,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,ct,tt.width,tt.height,Z.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else S?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,tt.width,tt.height,Z.depth,At,Ct,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,ct,tt.width,tt.height,Z.depth,0,At,Ct,tt.data)}else{S&&J&&e.texStorage2D(i.TEXTURE_2D,nt,ct,mt[0].width,mt[0].height);for(let st=0,X=mt.length;st<X;st++)tt=mt[st],g.format!==Ye?At!==null?S?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,tt.width,tt.height,At,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,ct,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):S?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,tt.width,tt.height,At,Ct,tt.data):e.texImage2D(i.TEXTURE_2D,st,ct,tt.width,tt.height,0,At,Ct,tt.data)}else if(g.isDataArrayTexture)if(S){if(J&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ct,Z.width,Z.height,Z.depth),$)if(g.layerUpdates.size>0){let st=Ea(Z.width,Z.height,g.format,g.type);for(let X of g.layerUpdates){let pt=Z.data.subarray(X*st/Z.data.BYTES_PER_ELEMENT,(X+1)*st/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,Z.width,Z.height,1,At,Ct,pt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,At,Ct,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,Z.width,Z.height,Z.depth,0,At,Ct,Z.data);else if(g.isData3DTexture)S?(J&&e.texStorage3D(i.TEXTURE_3D,nt,ct,Z.width,Z.height,Z.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,At,Ct,Z.data)):e.texImage3D(i.TEXTURE_3D,0,ct,Z.width,Z.height,Z.depth,0,At,Ct,Z.data);else if(g.isFramebufferTexture){if(J)if(S)e.texStorage2D(i.TEXTURE_2D,nt,ct,Z.width,Z.height);else{let st=Z.width,X=Z.height;for(let pt=0;pt<nt;pt++)e.texImage2D(i.TEXTURE_2D,pt,ct,st,X,0,At,Ct,null),st>>=1,X>>=1}}else if(mt.length>0){if(S&&J){let st=qt(mt[0]);e.texStorage2D(i.TEXTURE_2D,nt,ct,st.width,st.height)}for(let st=0,X=mt.length;st<X;st++)tt=mt[st],S?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,At,Ct,tt):e.texImage2D(i.TEXTURE_2D,st,ct,At,Ct,tt);g.generateMipmaps=!1}else if(S){if(J){let st=qt(Z);e.texStorage2D(i.TEXTURE_2D,nt,ct,st.width,st.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Ct,Z)}else e.texImage2D(i.TEXTURE_2D,0,ct,At,Ct,Z);p(g)&&h(D),lt.__version=P.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function q(y,g,M){if(g.image.length!==6)return;let D=dt(y,g),U=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+M);let P=n.get(U);if(U.version!==P.__version||D===!0){e.activeTexture(i.TEXTURE0+M);let lt=Xt.getPrimaries(Xt.workingColorSpace),it=g.colorSpace===kn?null:Xt.getPrimaries(g.colorSpace),at=g.colorSpace===kn||lt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let ft=g.isCompressedTexture||g.image[0].isCompressedTexture,Z=g.image[0]&&g.image[0].isDataTexture,At=[];for(let X=0;X<6;X++)!ft&&!Z?At[X]=B(g.image[X],!0,s.maxCubemapSize):At[X]=Z?g.image[X].image:g.image[X],At[X]=Ae(g,At[X]);let Ct=At[0],ct=r.convert(g.format,g.colorSpace),tt=r.convert(g.type),mt=I(g.internalFormat,ct,tt,g.colorSpace),S=g.isVideoTexture!==!0,J=P.__version===void 0||D===!0,$=U.dataReady,nt=v(g,Ct);wt(i.TEXTURE_CUBE_MAP,g);let st;if(ft){S&&J&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,mt,Ct.width,Ct.height);for(let X=0;X<6;X++){st=At[X].mipmaps;for(let pt=0;pt<st.length;pt++){let Qt=st[pt];g.format!==Ye?ct!==null?S?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,0,0,Qt.width,Qt.height,ct,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,mt,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):S?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,0,0,Qt.width,Qt.height,ct,tt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,mt,Qt.width,Qt.height,0,ct,tt,Qt.data)}}}else{if(st=g.mipmaps,S&&J){st.length>0&&nt++;let X=qt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,mt,X.width,X.height)}for(let X=0;X<6;X++)if(Z){S?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,At[X].width,At[X].height,ct,tt,At[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,mt,At[X].width,At[X].height,0,ct,tt,At[X].data);for(let pt=0;pt<st.length;pt++){let Gt=st[pt].image[X].image;S?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,0,0,Gt.width,Gt.height,ct,tt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,mt,Gt.width,Gt.height,0,ct,tt,Gt.data)}}else{S?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ct,tt,At[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,mt,ct,tt,At[X]);for(let pt=0;pt<st.length;pt++){let Qt=st[pt];S?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,0,0,ct,tt,Qt.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,mt,ct,tt,Qt.image[X])}}}p(g)&&h(i.TEXTURE_CUBE_MAP),P.__version=U.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function gt(y,g,M,D,U,P){let lt=r.convert(M.format,M.colorSpace),it=r.convert(M.type),at=I(M.internalFormat,lt,it,M.colorSpace),ft=n.get(g),Z=n.get(M);if(Z.__renderTarget=g,!ft.__hasExternalTextures){let At=Math.max(1,g.width>>P),Ct=Math.max(1,g.height>>P);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?e.texImage3D(U,P,at,At,Ct,g.depth,0,lt,it,null):e.texImage2D(U,P,at,At,Ct,0,lt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,U,Z.__webglTexture,0,$t(g)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,U,Z.__webglTexture,P),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(y,g,M){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let D=g.depthTexture,U=D&&D.isDepthTexture?D.type:null,P=E(g.stencilBuffer,U),lt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=$t(g);_t(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,P,g.width,g.height):M?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,P,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,P,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,y)}else{let D=g.textures;for(let U=0;U<D.length;U++){let P=D[U],lt=r.convert(P.format,P.colorSpace),it=r.convert(P.type),at=I(P.internalFormat,lt,it,P.colorSpace),ft=$t(g);M&&_t(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,at,g.width,g.height):_t(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,at,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,at,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(y,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(g.depthTexture);D.__renderTarget=g,(!D.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),j(g.depthTexture,0);let U=D.__webglTexture,P=$t(g);if(g.depthTexture.format===qi)_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0,P):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0);else if(g.depthTexture.format===ls)_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0,P):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function bt(y){let g=n.get(y),M=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let D=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),D){let U=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,D.removeEventListener("dispose",U)};D.addEventListener("dispose",U),g.__depthDisposeCallback=U}g.__boundDepthTexture=D}if(y.depthTexture&&!g.__autoAllocateDepthBuffer){if(M)throw new Error("target.depthTexture not supported in Cube render targets");let D=y.texture.mipmaps;D&&D.length>0?Mt(g.__webglFramebuffer[0],y):Mt(g.__webglFramebuffer,y)}else if(M){g.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[D]),g.__webglDepthbuffer[D]===void 0)g.__webglDepthbuffer[D]=i.createRenderbuffer(),vt(g.__webglDepthbuffer[D],y,!1);else{let U=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=g.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,P)}}else{let D=y.texture.mipmaps;if(D&&D.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),vt(g.__webglDepthbuffer,y,!1);else{let U=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,P)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(y,g,M){let D=n.get(y);g!==void 0&&gt(D.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),M!==void 0&&bt(y)}function b(y){let g=y.texture,M=n.get(y),D=n.get(g);y.addEventListener("dispose",T);let U=y.textures,P=y.isWebGLCubeRenderTarget===!0,lt=U.length>1;if(lt||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=g.version,A.memory.textures++),P){M.__webglFramebuffer=[];for(let it=0;it<6;it++)if(g.mipmaps&&g.mipmaps.length>0){M.__webglFramebuffer[it]=[];for(let at=0;at<g.mipmaps.length;at++)M.__webglFramebuffer[it][at]=i.createFramebuffer()}else M.__webglFramebuffer[it]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){M.__webglFramebuffer=[];for(let it=0;it<g.mipmaps.length;it++)M.__webglFramebuffer[it]=i.createFramebuffer()}else M.__webglFramebuffer=i.createFramebuffer();if(lt)for(let it=0,at=U.length;it<at;it++){let ft=n.get(U[it]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),A.memory.textures++)}if(y.samples>0&&_t(y)===!1){M.__webglMultisampledFramebuffer=i.createFramebuffer(),M.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,M.__webglMultisampledFramebuffer);for(let it=0;it<U.length;it++){let at=U[it];M.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,M.__webglColorRenderbuffer[it]);let ft=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),At=I(at.internalFormat,ft,Z,at.colorSpace,y.isXRRenderTarget===!0),Ct=$t(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,At,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,M.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(M.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(M.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),wt(i.TEXTURE_CUBE_MAP,g);for(let it=0;it<6;it++)if(g.mipmaps&&g.mipmaps.length>0)for(let at=0;at<g.mipmaps.length;at++)gt(M.__webglFramebuffer[it][at],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,at);else gt(M.__webglFramebuffer[it],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(g)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let it=0,at=U.length;it<at;it++){let ft=U[it],Z=n.get(ft),At=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(At=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,Z.__webglTexture),wt(At,ft),gt(M.__webglFramebuffer,y,ft,i.COLOR_ATTACHMENT0+it,At,0),p(ft)&&h(At)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(it=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,D.__webglTexture),wt(it,g),g.mipmaps&&g.mipmaps.length>0)for(let at=0;at<g.mipmaps.length;at++)gt(M.__webglFramebuffer[at],y,g,i.COLOR_ATTACHMENT0,it,at);else gt(M.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,it,0);p(g)&&h(it),e.unbindTexture()}y.depthBuffer&&bt(y)}function Vt(y){let g=y.textures;for(let M=0,D=g.length;M<D;M++){let U=g[M];if(p(U)){let P=w(y),lt=n.get(U).__webglTexture;e.bindTexture(P,lt),h(P),e.unbindTexture()}}}let Nt=[],Rt=[];function xt(y){if(y.samples>0){if(_t(y)===!1){let g=y.textures,M=y.width,D=y.height,U=i.COLOR_BUFFER_BIT,P=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(y),it=g.length>1;if(it)for(let ft=0;ft<g.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let at=y.texture.mipmaps;at&&at.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ft=0;ft<g.length;ft++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ft]);let Z=n.get(g[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,M,D,0,0,M,D,U,i.NEAREST),c===!0&&(Nt.length=0,Rt.length=0,Nt.push(i.COLOR_ATTACHMENT0+ft),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Nt.push(P),Rt.push(P),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let ft=0;ft<g.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ft]);let Z=n.get(g[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function $t(y){return Math.min(s.maxSamples,y.samples)}function _t(y){let g=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Pt(y){let g=A.render.frame;l.get(y)!==g&&(l.set(y,g),y.update())}function Ae(y,g){let M=y.colorSpace,D=y.format,U=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||M!==Ei&&M!==kn&&(Xt.getTransfer(M)===te?(D!==Ye||U!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",M)),g}function qt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(a.width=y.naturalWidth||y.width,a.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(a.width=y.displayWidth,a.height=y.displayHeight):(a.width=y.width,a.height=y.height),a}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=K,this.setTexture3D=ot,this.setTextureCube=Y,this.rebindTextures=ee,this.setupRenderTarget=b,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=_t}function Qg(i,t){function e(n,s=kn){let r,A=Xt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===BA)return i.UNSIGNED_SHORT_4_4_4_4;if(n===CA)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sa)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ra)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===na)return i.BYTE;if(n===ia)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===EA)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===Aa)return i.ALPHA;if(n===oa)return i.RGB;if(n===Ye)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===hs)return i.RED;if(n===_A)return i.RED_INTEGER;if(n===aa)return i.RG;if(n===MA)return i.RG_INTEGER;if(n===xA)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(A===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===IA||n===wA||n===yA||n===vA)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===IA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===QA||n===SA||n===bA)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===QA||n===SA)return A===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===DA||n===TA||n===RA||n===UA||n===FA||n===PA||n===LA||n===NA||n===OA||n===GA||n===kA||n===HA||n===zA||n===VA)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===DA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===TA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===RA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===UA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===FA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===PA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===LA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===NA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===OA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===GA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===HA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===VA)return A===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===YA||n===WA||n===JA)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===YA)return A===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===WA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===JA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===XA||n===KA||n===qA||n===ZA)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===XA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===KA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qA)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ZA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`,Da=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:Sg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ta=class extends Cn{constructor(t,e){super();let n=this,s=null,r=1,A=null,o="local-floor",c=1,a=null,l=null,u=null,d=null,f=null,m=null,B=typeof XRWebGLBinding<"u",p=new Da,h={},w=e.getContextAttributes(),I=null,E=null,v=[],Q=[],T=new kt,F=null,x=new Me;x.viewport=new pe;let _=new Me;_.viewport=new pe;let R=[x,_],O=new rA,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let q=v[k];return q===void 0&&(q=new is,v[k]=q),q.getTargetRaySpace()},this.getControllerGrip=function(k){let q=v[k];return q===void 0&&(q=new is,v[k]=q),q.getGripSpace()},this.getHand=function(k){let q=v[k];return q===void 0&&(q=new is,v[k]=q),q.getHandSpace()};function j(k){let q=Q.indexOf(k.inputSource);if(q===-1)return;let gt=v[q];gt!==void 0&&(gt.update(k.inputSource,k.frame,a||A),gt.dispatchEvent({type:k.type,data:k.inputSource}))}function K(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ot);for(let k=0;k<v.length;k++){let q=Q[k];q!==null&&(Q[k]=null,v[k].disconnect(q))}z=null,W=null,p.reset();for(let k in h)delete h[k];t.setRenderTarget(I),f=null,d=null,u=null,s=null,E=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||A},this.setReferenceSpace=function(k){a=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&B&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ot),w.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(T),B&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,vt=null,Mt=null;w.depth&&(Mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=w.stencil?ls:qi,vt=w.stencil?cs:Ai);let bt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new _n(d.textureWidth,d.textureHeight,{format:Ye,type:gn,depthTexture:new Ws(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new _n(f.framebufferWidth,f.framebufferHeight,{format:Ye,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),a=null,A=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(k){for(let q=0;q<k.removed.length;q++){let gt=k.removed[q],vt=Q.indexOf(gt);vt>=0&&(Q[vt]=null,v[vt].disconnect(gt))}for(let q=0;q<k.added.length;q++){let gt=k.added[q],vt=Q.indexOf(gt);if(vt===-1){for(let bt=0;bt<v.length;bt++)if(bt>=Q.length){Q.push(gt),vt=bt;break}else if(Q[bt]===null){Q[bt]=gt,vt=bt;break}if(vt===-1)break}let Mt=v[vt];Mt&&Mt.connect(gt)}}let Y=new G,et=new G;function rt(k,q,gt){Y.setFromMatrixPosition(q.matrixWorld),et.setFromMatrixPosition(gt.matrixWorld);let vt=Y.distanceTo(et),Mt=q.projectionMatrix.elements,bt=gt.projectionMatrix.elements,ee=Mt[14]/(Mt[10]-1),b=Mt[14]/(Mt[10]+1),Vt=(Mt[9]+1)/Mt[5],Nt=(Mt[9]-1)/Mt[5],Rt=(Mt[8]-1)/Mt[0],xt=(bt[8]+1)/bt[0],$t=ee*Rt,_t=ee*xt,Pt=vt/(-Rt+xt),Ae=Pt*-Rt;if(q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ae),k.translateZ(Pt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Mt[10]===-1)k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let qt=ee+Pt,y=b+Pt,g=$t-Ae,M=_t+(vt-Ae),D=Vt*b/y*qt,U=Nt*b/y*qt;k.projectionMatrix.makePerspective(g,M,D,U,qt,y),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function ut(k,q){q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let q=k.near,gt=k.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(gt=p.depthFar)),O.near=_.near=x.near=q,O.far=_.far=x.far=gt,(z!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,W=O.far),O.layers.mask=k.layers.mask|6,x.layers.mask=O.layers.mask&3,_.layers.mask=O.layers.mask&5;let vt=k.parent,Mt=O.cameras;ut(O,vt);for(let bt=0;bt<Mt.length;bt++)ut(Mt[bt],vt);Mt.length===2?rt(O,x,_):O.projectionMatrix.copy(x.projectionMatrix),wt(k,O,vt)};function wt(k,q,gt){gt===null?k.matrix.copy(q.matrixWorld):(k.matrix.copy(gt.matrixWorld),k.matrix.invert(),k.matrix.multiply(q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Zi*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(k){return h[k]};let dt=null;function zt(k,q){if(l=q.getViewerPose(a||A),m=q,l!==null){let gt=l.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let vt=!1;gt.length!==O.cameras.length&&(O.cameras.length=0,vt=!0);for(let b=0;b<gt.length;b++){let Vt=gt[b],Nt=null;if(f!==null)Nt=f.getViewport(Vt);else{let xt=u.getViewSubImage(d,Vt);Nt=xt.viewport,b===0&&(t.setRenderTargetTextures(E,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(E))}let Rt=R[b];Rt===void 0&&(Rt=new Me,Rt.layers.enable(b),Rt.viewport=new pe,R[b]=Rt),Rt.matrix.fromArray(Vt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Vt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),b===0&&(O.matrix.copy(Rt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),vt===!0&&O.cameras.push(Rt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&B){u=n.getBinding();let b=u.getDepthInformation(gt[0]);b&&b.isValid&&b.texture&&p.init(b,s.renderState)}if(Mt&&Mt.includes("camera-access")&&B){t.state.unbindTexture(),u=n.getBinding();for(let b=0;b<gt.length;b++){let Vt=gt[b].camera;if(Vt){let Nt=h[Vt];Nt||(Nt=new Js,h[Vt]=Nt);let Rt=u.getCameraImage(Vt);Nt.sourceTexture=Rt}}}}for(let gt=0;gt<v.length;gt++){let vt=Q[gt],Mt=v[gt];vt!==null&&Mt!==void 0&&Mt.update(vt,q,a||A)}dt&&dt(k,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let Tt=new Ql;Tt.setAnimationLoop(zt),this.setAnimationLoop=function(k){dt=k},this.dispose=function(){}}},Qi=new ln,Dg=new he;function Tg(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,pa(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,w,I,E){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),u(p,h)):h.isMeshPhongMaterial?(r(p,h),l(p,h)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&f(p,h,E)):h.isMeshMatcapMaterial?(r(p,h),m(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),B(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(A(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,w,I):h.isSpriteMaterial?a(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===De&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===De&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let w=t.get(h),I=w.envMap,E=w.envMapRotation;I&&(p.envMap.value=I,Qi.copy(E),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),p.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Qi)),p.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function A(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,w,I){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*w,p.scale.value=I*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,w){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===De&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,h){h.matcap&&(p.matcap.value=h.matcap)}function B(p,h){let w=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,t,e,n){let s={},r={},A=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,I){let E=I.program;n.uniformBlockBinding(w,E)}function a(w,I){let E=s[w.id];E===void 0&&(m(w),E=l(w),s[w.id]=E,w.addEventListener("dispose",p));let v=I.program;n.updateUBOMapping(w,v);let Q=t.render.frame;r[w.id]!==Q&&(d(w),r[w.id]=Q)}function l(w){let I=u();w.__bindingPointIndex=I;let E=i.createBuffer(),v=w.__size,Q=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,Q),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,E),E}function u(){for(let w=0;w<o;w++)if(A.indexOf(w)===-1)return A.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let I=s[w.id],E=w.uniforms,v=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let Q=0,T=E.length;Q<T;Q++){let F=Array.isArray(E[Q])?E[Q]:[E[Q]];for(let x=0,_=F.length;x<_;x++){let R=F[x];if(f(R,Q,x,v)===!0){let O=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],W=0;for(let j=0;j<z.length;j++){let K=z[j],ot=B(K);typeof K=="number"||typeof K=="boolean"?(R.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,O+W,R.__data)):K.isMatrix3?(R.__data[0]=K.elements[0],R.__data[1]=K.elements[1],R.__data[2]=K.elements[2],R.__data[3]=0,R.__data[4]=K.elements[3],R.__data[5]=K.elements[4],R.__data[6]=K.elements[5],R.__data[7]=0,R.__data[8]=K.elements[6],R.__data[9]=K.elements[7],R.__data[10]=K.elements[8],R.__data[11]=0):(K.toArray(R.__data,W),W+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,I,E,v){let Q=w.value,T=I+"_"+E;if(v[T]===void 0)return typeof Q=="number"||typeof Q=="boolean"?v[T]=Q:v[T]=Q.clone(),!0;{let F=v[T];if(typeof Q=="number"||typeof Q=="boolean"){if(F!==Q)return v[T]=Q,!0}else if(F.equals(Q)===!1)return F.copy(Q),!0}return!1}function m(w){let I=w.uniforms,E=0,v=16;for(let T=0,F=I.length;T<F;T++){let x=Array.isArray(I[T])?I[T]:[I[T]];for(let _=0,R=x.length;_<R;_++){let O=x[_],z=Array.isArray(O.value)?O.value:[O.value];for(let W=0,j=z.length;W<j;W++){let K=z[W],ot=B(K),Y=E%v,et=Y%ot.boundary,rt=Y+et;E+=et,rt!==0&&v-rt<ot.storage&&(E+=v-rt),O.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=E,E+=ot.storage}}}let Q=E%v;return Q>0&&(E+=v-Q),w.__size=E,w.__cache={},this}function B(w){let I={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(I.boundary=4,I.storage=4):w.isVector2?(I.boundary=8,I.storage=8):w.isVector3||w.isColor?(I.boundary=16,I.storage=12):w.isVector4?(I.boundary=16,I.storage=16):w.isMatrix3?(I.boundary=48,I.storage=48):w.isMatrix4?(I.boundary=64,I.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),I}function p(w){let I=w.target;I.removeEventListener("dispose",p);let E=A.indexOf(I.__bindingPointIndex);A.splice(E,1),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function h(){for(let w in s)i.deleteBuffer(s[w]);A=[],s={},r={}}return{bind:c,update:a,dispose:h}}var io=class{constructor(t={}){let{canvas:e=tl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:A=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=A;let m=new Uint32Array(4),B=new Int32Array(4),p=null,h=null,w=[],I=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,v=!1;this._outputColorSpace=ve;let Q=0,T=0,F=null,x=-1,_=null,R=new pe,O=new pe,z=null,W=new Ht(0),j=0,K=e.width,ot=e.height,Y=1,et=null,rt=null,ut=new pe(0,0,K,ot),wt=new pe(0,0,K,ot),dt=!1,zt=new ss,Tt=!1,k=!1,q=new he,gt=new G,vt=new pe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function ee(){return F===null?Y:1}let b=n;function Vt(C,L){return e.getContext(C,L)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",nt,!1),e.addEventListener("webglcontextcreationerror",st,!1),b===null){let L="webgl2";if(b=Vt(L,C),b===null)throw Vt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Nt,Rt,xt,$t,_t,Pt,Ae,qt,y,g,M,D,U,P,lt,it,at,ft,Z,At,Ct,ct,tt,mt;function S(){Nt=new Zf(b),Nt.init(),ct=new Qg(b,Nt),Rt=new Vf(b,Nt,t,ct),xt=new yg(b,Nt),Rt.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),$t=new tp(b),_t=new dg,Pt=new vg(b,Nt,xt,_t,Rt,ct,$t),Ae=new Wf(E),qt=new qf(E),y=new ru(b),tt=new Hf(b,y),g=new jf(b,y,$t,tt),M=new np(b,g,y,$t),Z=new ep(b,Rt,Pt),it=new Yf(_t),D=new ug(E,Ae,qt,Nt,Rt,tt,it),U=new Tg(E,_t),P=new pg,lt=new _g(Nt),ft=new kf(E,Ae,qt,xt,M,f,c),at=new Ig(E,M,Rt),mt=new Rg(b,$t,Rt,xt),At=new zf(b,Nt,$t),Ct=new $f(b,Nt,$t),$t.programs=D.programs,E.capabilities=Rt,E.extensions=Nt,E.properties=_t,E.renderLists=P,E.shadowMap=at,E.state=xt,E.info=$t}S();let J=new Ta(E,b);this.xr=J,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let C=Nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(K,ot,!1))},this.getSize=function(C){return C.set(K,ot)},this.setSize=function(C,L,H=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,ot=L,e.width=Math.floor(C*Y),e.height=Math.floor(L*Y),H===!0&&(e.style.width=C+"px",e.style.height=L+"px"),this.setViewport(0,0,C,L)},this.getDrawingBufferSize=function(C){return C.set(K*Y,ot*Y).floor()},this.setDrawingBufferSize=function(C,L,H){K=C,ot=L,Y=H,e.width=Math.floor(C*H),e.height=Math.floor(L*H),this.setViewport(0,0,C,L)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ut)},this.setViewport=function(C,L,H,V){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,L,H,V),xt.viewport(R.copy(ut).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,L,H,V){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,L,H,V),xt.scissor(O.copy(wt).multiplyScalar(Y).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(C){xt.setScissorTest(dt=C)},this.setOpaqueSort=function(C){et=C},this.setTransparentSort=function(C){rt=C},this.getClearColor=function(C){return C.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(C=!0,L=!0,H=!0){let V=0;if(C){let N=!1;if(F!==null){let ht=F.texture.format;N=ht===xA||ht===MA||ht===_A}if(N){let ht=F.texture.type,Bt=ht===gn||ht===Ai||ht===os||ht===cs||ht===BA||ht===CA,yt=ft.getClearColor(),It=ft.getClearAlpha(),Lt=yt.r,Ot=yt.g,Dt=yt.b;Bt?(m[0]=Lt,m[1]=Ot,m[2]=Dt,m[3]=It,b.clearBufferuiv(b.COLOR,0,m)):(B[0]=Lt,B[1]=Ot,B[2]=Dt,B[3]=It,b.clearBufferiv(b.COLOR,0,B))}else V|=b.COLOR_BUFFER_BIT}L&&(V|=b.DEPTH_BUFFER_BIT),H&&(V|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",nt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),ft.dispose(),P.dispose(),lt.dispose(),_t.dispose(),Ae.dispose(),qt.dispose(),M.dispose(),tt.dispose(),mt.dispose(),D.dispose(),J.dispose(),J.removeEventListener("sessionstart",ue),J.removeEventListener("sessionend",tn),Be.stop()};function $(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let C=$t.autoReset,L=at.enabled,H=at.autoUpdate,V=at.needsUpdate,N=at.type;S(),$t.autoReset=C,at.enabled=L,at.autoUpdate=H,at.needsUpdate=V,at.type=N}function st(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function X(C){let L=C.target;L.removeEventListener("dispose",X),pt(L)}function pt(C){Qt(C),_t.remove(C)}function Qt(C){let L=_t.get(C).programs;L!==void 0&&(L.forEach(function(H){D.releaseProgram(H)}),C.isShaderMaterial&&D.releaseShaderCache(C))}this.renderBufferDirect=function(C,L,H,V,N,ht){L===null&&(L=Mt);let Bt=N.isMesh&&N.matrixWorld.determinant()<0,yt=sh(C,L,H,V,N);xt.setMaterial(V,Bt);let It=H.index,Lt=1;if(V.wireframe===!0){if(It=g.getWireframeAttribute(H),It===void 0)return;Lt=2}let Ot=H.drawRange,Dt=H.attributes.position,Kt=Ot.start*Lt,ne=(Ot.start+Ot.count)*Lt;ht!==null&&(Kt=Math.max(Kt,ht.start*Lt),ne=Math.min(ne,(ht.start+ht.count)*Lt)),It!==null?(Kt=Math.max(Kt,0),ne=Math.min(ne,It.count)):Dt!=null&&(Kt=Math.max(Kt,0),ne=Math.min(ne,Dt.count));let me=ne-Kt;if(me<0||me===1/0)return;tt.setup(N,V,yt,H,It);let ce,oe=At;if(It!==null&&(ce=y.get(It),oe=Ct,oe.setIndex(ce)),N.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*ee()),oe.setMode(b.LINES)):oe.setMode(b.TRIANGLES);else if(N.isLine){let Ft=V.linewidth;Ft===void 0&&(Ft=1),xt.setLineWidth(Ft*ee()),N.isLineSegments?oe.setMode(b.LINES):N.isLineLoop?oe.setMode(b.LINE_LOOP):oe.setMode(b.LINE_STRIP)}else N.isPoints?oe.setMode(b.POINTS):N.isSprite&&oe.setMode(b.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))oe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ft=N._multiDrawStarts,de=N._multiDrawCounts,Zt=N._multiDrawCount,Xe=It?y.get(It).bytesPerElement:1,Ri=_t.get(V).currentProgram.getUniforms();for(let Ke=0;Ke<Zt;Ke++)Ri.setValue(b,"_gl_DrawID",Ke),oe.render(Ft[Ke]/Xe,de[Ke])}else if(N.isInstancedMesh)oe.renderInstances(Kt,me,N.count);else if(H.isInstancedBufferGeometry){let Ft=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,de=Math.min(H.instanceCount,Ft);oe.renderInstances(Kt,me,de)}else oe.render(Kt,me)};function Gt(C,L,H){C.transparent===!0&&C.side===Se&&C.forceSinglePass===!1?(C.side=De,C.needsUpdate=!0,Ti(C,L,H),C.side=Un,C.needsUpdate=!0,Ti(C,L,H),C.side=Se):Ti(C,L,H)}this.compile=function(C,L,H=null){H===null&&(H=C),h=lt.get(H),h.init(L),I.push(h),H.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),C!==H&&C.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();let V=new Set;return C.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ht=N.material;if(ht)if(Array.isArray(ht))for(let Bt=0;Bt<ht.length;Bt++){let yt=ht[Bt];Gt(yt,H,N),V.add(yt)}else Gt(ht,H,N),V.add(ht)}),h=I.pop(),V},this.compileAsync=function(C,L,H=null){let V=this.compile(C,L,H);return new Promise(N=>{function ht(){if(V.forEach(function(Bt){_t.get(Bt).currentProgram.isReady()&&V.delete(Bt)}),V.size===0){N(C);return}setTimeout(ht,10)}Nt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ut=null;function Re(C){Ut&&Ut(C)}function ue(){Be.stop()}function tn(){Be.start()}let Be=new Ql;Be.setAnimationLoop(Re),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(C){Ut=C,J.setAnimationLoop(C),C===null?Be.stop():Be.start()},J.addEventListener("sessionstart",ue),J.addEventListener("sessionend",tn),this.render=function(C,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(L),L=J.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,L,F),h=lt.get(C,I.length),h.init(L),I.push(h),q.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),zt.setFromProjectionMatrix(q,fn,L.reversedDepth),k=this.localClippingEnabled,Tt=it.init(this.clippingPlanes,k),p=P.get(C,w.length),p.init(),w.push(p),J.enabled===!0&&J.isPresenting===!0){let ht=E.xr.getDepthSensingMesh();ht!==null&&en(ht,L,-1/0,E.sortObjects)}en(C,L,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(et,rt),bt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,bt&&ft.addToRenderList(p,C),this.info.render.frame++,Tt===!0&&it.beginShadows();let H=h.state.shadowsArray;at.render(H,C,L),Tt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=p.opaque,N=p.transmissive;if(h.setupLights(),L.isArrayCamera){let ht=L.cameras;if(N.length>0)for(let Bt=0,yt=ht.length;Bt<yt;Bt++){let It=ht[Bt];vn(V,N,C,It)}bt&&ft.render(C);for(let Bt=0,yt=ht.length;Bt<yt;Bt++){let It=ht[Bt];Je(p,C,It,It.viewport)}}else N.length>0&&vn(V,N,C,L),bt&&ft.render(C),Je(p,C,L);F!==null&&T===0&&(Pt.updateMultisampleRenderTarget(F),Pt.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(E,C,L),tt.resetDefaultState(),x=-1,_=null,I.pop(),I.length>0?(h=I[I.length-1],Tt===!0&&it.setGlobalState(E.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function en(C,L,H,V){if(C.visible===!1)return;if(C.layers.test(L.layers)){if(C.isGroup)H=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(L);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||zt.intersectsSprite(C)){V&&vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(q);let Bt=M.update(C),yt=C.material;yt.visible&&p.push(C,Bt,yt,H,vt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||zt.intersectsObject(C))){let Bt=M.update(C),yt=C.material;if(V&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),vt.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),vt.copy(Bt.boundingSphere.center)),vt.applyMatrix4(C.matrixWorld).applyMatrix4(q)),Array.isArray(yt)){let It=Bt.groups;for(let Lt=0,Ot=It.length;Lt<Ot;Lt++){let Dt=It[Lt],Kt=yt[Dt.materialIndex];Kt&&Kt.visible&&p.push(C,Bt,Kt,H,vt.z,Dt)}}else yt.visible&&p.push(C,Bt,yt,H,vt.z,null)}}let ht=C.children;for(let Bt=0,yt=ht.length;Bt<yt;Bt++)en(ht[Bt],L,H,V)}function Je(C,L,H,V){let N=C.opaque,ht=C.transmissive,Bt=C.transparent;h.setupLightsView(H),Tt===!0&&it.setGlobalState(E.clippingPlanes,H),V&&xt.viewport(R.copy(V)),N.length>0&&Di(N,L,H),ht.length>0&&Di(ht,L,H),Bt.length>0&&Di(Bt,L,H),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function vn(C,L,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[V.id]===void 0&&(h.state.transmissionRenderTarget[V.id]=new _n(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?as:gn,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let ht=h.state.transmissionRenderTarget[V.id],Bt=V.viewport||R;ht.setSize(Bt.z*E.transmissionResolutionScale,Bt.w*E.transmissionResolutionScale);let yt=E.getRenderTarget(),It=E.getActiveCubeFace(),Lt=E.getActiveMipmapLevel();E.setRenderTarget(ht),E.getClearColor(W),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),bt&&ft.render(H);let Ot=E.toneMapping;E.toneMapping=Gn;let Dt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),h.setupLightsView(V),Tt===!0&&it.setGlobalState(E.clippingPlanes,V),Di(C,H,V),Pt.updateMultisampleRenderTarget(ht),Pt.updateRenderTargetMipmap(ht),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ne=0,me=L.length;ne<me;ne++){let ce=L[ne],oe=ce.object,Ft=ce.geometry,de=ce.material,Zt=ce.group;if(de.side===Se&&oe.layers.test(V.layers)){let Xe=de.side;de.side=De,de.needsUpdate=!0,xs(oe,H,V,Ft,de,Zt),de.side=Xe,de.needsUpdate=!0,Kt=!0}}Kt===!0&&(Pt.updateMultisampleRenderTarget(ht),Pt.updateRenderTargetMipmap(ht))}E.setRenderTarget(yt,It,Lt),E.setClearColor(W,j),Dt!==void 0&&(V.viewport=Dt),E.toneMapping=Ot}function Di(C,L,H){let V=L.isScene===!0?L.overrideMaterial:null;for(let N=0,ht=C.length;N<ht;N++){let Bt=C[N],yt=Bt.object,It=Bt.geometry,Lt=Bt.group,Ot=Bt.material;Ot.allowOverride===!0&&V!==null&&(Ot=V),yt.layers.test(H.layers)&&xs(yt,L,H,It,Ot,Lt)}}function xs(C,L,H,V,N,ht){C.onBeforeRender(E,L,H,V,N,ht),C.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),N.onBeforeRender(E,L,H,V,C,ht),N.transparent===!0&&N.side===Se&&N.forceSinglePass===!1?(N.side=De,N.needsUpdate=!0,E.renderBufferDirect(H,L,V,N,C,ht),N.side=Un,N.needsUpdate=!0,E.renderBufferDirect(H,L,V,N,C,ht),N.side=Se):E.renderBufferDirect(H,L,V,N,C,ht),C.onAfterRender(E,L,H,V,N,ht)}function Ti(C,L,H){L.isScene!==!0&&(L=Mt);let V=_t.get(C),N=h.state.lights,ht=h.state.shadowsArray,Bt=N.state.version,yt=D.getParameters(C,N.state,ht,L,H),It=D.getProgramCacheKey(yt),Lt=V.programs;V.environment=C.isMeshStandardMaterial?L.environment:null,V.fog=L.fog,V.envMap=(C.isMeshStandardMaterial?qt:Ae).get(C.envMap||V.environment),V.envMapRotation=V.environment!==null&&C.envMap===null?L.environmentRotation:C.envMapRotation,Lt===void 0&&(C.addEventListener("dispose",X),Lt=new Map,V.programs=Lt);let Ot=Lt.get(It);if(Ot!==void 0){if(V.currentProgram===Ot&&V.lightsStateVersion===Bt)return mr(C,yt),Ot}else yt.uniforms=D.getUniforms(C),C.onBeforeCompile(yt,E),Ot=D.acquireProgram(yt,It),Lt.set(It,Ot),V.uniforms=yt.uniforms;let Dt=V.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=it.uniform),mr(C,yt),V.needsLights=Ah(C),V.lightsStateVersion=Bt,V.needsLights&&(Dt.ambientLightColor.value=N.state.ambient,Dt.lightProbe.value=N.state.probe,Dt.directionalLights.value=N.state.directional,Dt.directionalLightShadows.value=N.state.directionalShadow,Dt.spotLights.value=N.state.spot,Dt.spotLightShadows.value=N.state.spotShadow,Dt.rectAreaLights.value=N.state.rectArea,Dt.ltc_1.value=N.state.rectAreaLTC1,Dt.ltc_2.value=N.state.rectAreaLTC2,Dt.pointLights.value=N.state.point,Dt.pointLightShadows.value=N.state.pointShadow,Dt.hemisphereLights.value=N.state.hemi,Dt.directionalShadowMap.value=N.state.directionalShadowMap,Dt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Dt.spotShadowMap.value=N.state.spotShadowMap,Dt.spotLightMatrix.value=N.state.spotLightMatrix,Dt.spotLightMap.value=N.state.spotLightMap,Dt.pointShadowMap.value=N.state.pointShadowMap,Dt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ot,V.uniformsList=null,Ot}function gr(C){if(C.uniformsList===null){let L=C.currentProgram.getUniforms();C.uniformsList=ps.seqWithValue(L.seq,C.uniforms)}return C.uniformsList}function mr(C,L){let H=_t.get(C);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function sh(C,L,H,V,N){L.isScene!==!0&&(L=Mt),Pt.resetTextureUnits();let ht=L.fog,Bt=V.isMeshStandardMaterial?L.environment:null,yt=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ei,It=(V.isMeshStandardMaterial?qt:Ae).get(V.envMap||Bt),Lt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ot=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,ne=!!H.morphAttributes.color,me=Gn;V.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(me=E.toneMapping);let ce=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oe=ce!==void 0?ce.length:0,Ft=_t.get(V),de=h.state.lights;if(Tt===!0&&(k===!0||C!==_)){let Ne=C===_&&V.id===x;it.setState(V,C,Ne)}let Zt=!1;V.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==de.state.version||Ft.outputColorSpace!==yt||N.isBatchedMesh&&Ft.batching===!1||!N.isBatchedMesh&&Ft.batching===!0||N.isBatchedMesh&&Ft.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ft.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ft.instancing===!1||!N.isInstancedMesh&&Ft.instancing===!0||N.isSkinnedMesh&&Ft.skinning===!1||!N.isSkinnedMesh&&Ft.skinning===!0||N.isInstancedMesh&&Ft.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ft.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ft.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ft.instancingMorph===!1&&N.morphTexture!==null||Ft.envMap!==It||V.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==it.numPlanes||Ft.numIntersection!==it.numIntersection)||Ft.vertexAlphas!==Lt||Ft.vertexTangents!==Ot||Ft.morphTargets!==Dt||Ft.morphNormals!==Kt||Ft.morphColors!==ne||Ft.toneMapping!==me||Ft.morphTargetsCount!==oe)&&(Zt=!0):(Zt=!0,Ft.__version=V.version);let Xe=Ft.currentProgram;Zt===!0&&(Xe=Ti(V,L,N));let Ri=!1,Ke=!1,Is=!1,fe=Xe.getUniforms(),nn=Ft.uniforms;if(xt.useProgram(Xe.program)&&(Ri=!0,Ke=!0,Is=!0),V.id!==x&&(x=V.id,Ke=!0),Ri||_!==C){xt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),fe.setValue(b,"projectionMatrix",C.projectionMatrix),fe.setValue(b,"viewMatrix",C.matrixWorldInverse);let He=fe.map.cameraPosition;He!==void 0&&He.setValue(b,gt.setFromMatrixPosition(C.matrixWorld)),Rt.logarithmicDepthBuffer&&fe.setValue(b,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fe.setValue(b,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,Ke=!0,Is=!0)}if(N.isSkinnedMesh){fe.setOptional(b,N,"bindMatrix"),fe.setOptional(b,N,"bindMatrixInverse");let Ne=N.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),fe.setValue(b,"boneTexture",Ne.boneTexture,Pt))}N.isBatchedMesh&&(fe.setOptional(b,N,"batchingTexture"),fe.setValue(b,"batchingTexture",N._matricesTexture,Pt),fe.setOptional(b,N,"batchingIdTexture"),fe.setValue(b,"batchingIdTexture",N._indirectTexture,Pt),fe.setOptional(b,N,"batchingColorTexture"),N._colorsTexture!==null&&fe.setValue(b,"batchingColorTexture",N._colorsTexture,Pt));let sn=H.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Z.update(N,H,Xe),(Ke||Ft.receiveShadow!==N.receiveShadow)&&(Ft.receiveShadow=N.receiveShadow,fe.setValue(b,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(nn.envMap.value=It,nn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&L.environment!==null&&(nn.envMapIntensity.value=L.environmentIntensity),Ke&&(fe.setValue(b,"toneMappingExposure",E.toneMappingExposure),Ft.needsLights&&rh(nn,Is),ht&&V.fog===!0&&U.refreshFogUniforms(nn,ht),U.refreshMaterialUniforms(nn,V,Y,ot,h.state.transmissionRenderTarget[C.id]),ps.upload(b,gr(Ft),nn,Pt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ps.upload(b,gr(Ft),nn,Pt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fe.setValue(b,"center",N.center),fe.setValue(b,"modelViewMatrix",N.modelViewMatrix),fe.setValue(b,"normalMatrix",N.normalMatrix),fe.setValue(b,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ne=V.uniformsGroups;for(let He=0,Eo=Ne.length;He<Eo;He++){let hi=Ne[He];mt.update(hi,Xe),mt.bind(hi,Xe)}}return Xe}function rh(C,L){C.ambientLightColor.needsUpdate=L,C.lightProbe.needsUpdate=L,C.directionalLights.needsUpdate=L,C.directionalLightShadows.needsUpdate=L,C.pointLights.needsUpdate=L,C.pointLightShadows.needsUpdate=L,C.spotLights.needsUpdate=L,C.spotLightShadows.needsUpdate=L,C.rectAreaLights.needsUpdate=L,C.hemisphereLights.needsUpdate=L}function Ah(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,L,H){let V=_t.get(C);V.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),_t.get(C.texture).__webglTexture=L,_t.get(C.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,L){let H=_t.get(C);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0};let oh=b.createFramebuffer();this.setRenderTarget=function(C,L=0,H=0){F=C,Q=L,T=H;let V=!0,N=null,ht=!1,Bt=!1;if(C){let It=_t.get(C);if(It.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(b.FRAMEBUFFER,null),V=!1;else if(It.__webglFramebuffer===void 0)Pt.setupRenderTarget(C);else if(It.__hasExternalTextures)Pt.rebindTextures(C,_t.get(C.texture).__webglTexture,_t.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Dt=C.depthTexture;if(It.__boundDepthTexture!==Dt){if(Dt!==null&&_t.has(Dt)&&(C.width!==Dt.image.width||C.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Bt=!0);let Ot=_t.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ot[L])?N=Ot[L][H]:N=Ot[L],ht=!0):C.samples>0&&Pt.useMultisampledRTT(C)===!1?N=_t.get(C).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[H]:N=Ot,R.copy(C.viewport),O.copy(C.scissor),z=C.scissorTest}else R.copy(ut).multiplyScalar(Y).floor(),O.copy(wt).multiplyScalar(Y).floor(),z=dt;if(H!==0&&(N=oh),xt.bindFramebuffer(b.FRAMEBUFFER,N)&&V&&xt.drawBuffers(C,N),xt.viewport(R),xt.scissor(O),xt.setScissorTest(z),ht){let It=_t.get(C.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+L,It.__webglTexture,H)}else if(Bt){let It=L;for(let Lt=0;Lt<C.textures.length;Lt++){let Ot=_t.get(C.textures[Lt]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Lt,Ot.__webglTexture,H,It)}}else if(C!==null&&H!==0){let It=_t.get(C.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,It.__webglTexture,H)}x=-1},this.readRenderTargetPixels=function(C,L,H,V,N,ht,Bt,yt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=_t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),It){xt.bindFramebuffer(b.FRAMEBUFFER,It);try{let Lt=C.textures[yt],Ot=Lt.format,Dt=Lt.type;if(!Rt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=C.width-V&&H>=0&&H<=C.height-N&&(C.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+yt),b.readPixels(L,H,V,N,ct.convert(Ot),ct.convert(Dt),ht))}finally{let Lt=F!==null?_t.get(F).__webglFramebuffer:null;xt.bindFramebuffer(b.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,L,H,V,N,ht,Bt,yt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=_t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),It)if(L>=0&&L<=C.width-V&&H>=0&&H<=C.height-N){xt.bindFramebuffer(b.FRAMEBUFFER,It);let Lt=C.textures[yt],Ot=Lt.format,Dt=Lt.type;if(!Rt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Kt),b.bufferData(b.PIXEL_PACK_BUFFER,ht.byteLength,b.STREAM_READ),C.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+yt),b.readPixels(L,H,V,N,ct.convert(Ot),ct.convert(Dt),0);let ne=F!==null?_t.get(F).__webglFramebuffer:null;xt.bindFramebuffer(b.FRAMEBUFFER,ne);let me=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await el(b,me,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Kt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,ht),b.deleteBuffer(Kt),b.deleteSync(me),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,L=null,H=0){let V=Math.pow(2,-H),N=Math.floor(C.image.width*V),ht=Math.floor(C.image.height*V),Bt=L!==null?L.x:0,yt=L!==null?L.y:0;Pt.setTexture2D(C,0),b.copyTexSubImage2D(b.TEXTURE_2D,H,0,0,Bt,yt,N,ht),xt.unbindTexture()};let ah=b.createFramebuffer(),ch=b.createFramebuffer();this.copyTextureToTexture=function(C,L,H=null,V=null,N=0,ht=null){ht===null&&(N!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=N,N=0):ht=0);let Bt,yt,It,Lt,Ot,Dt,Kt,ne,me,ce=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(H!==null)Bt=H.max.x-H.min.x,yt=H.max.y-H.min.y,It=H.isBox3?H.max.z-H.min.z:1,Lt=H.min.x,Ot=H.min.y,Dt=H.isBox3?H.min.z:0;else{let sn=Math.pow(2,-N);Bt=Math.floor(ce.width*sn),yt=Math.floor(ce.height*sn),C.isDataArrayTexture?It=ce.depth:C.isData3DTexture?It=Math.floor(ce.depth*sn):It=1,Lt=0,Ot=0,Dt=0}V!==null?(Kt=V.x,ne=V.y,me=V.z):(Kt=0,ne=0,me=0);let oe=ct.convert(L.format),Ft=ct.convert(L.type),de;L.isData3DTexture?(Pt.setTexture3D(L,0),de=b.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Pt.setTexture2DArray(L,0),de=b.TEXTURE_2D_ARRAY):(Pt.setTexture2D(L,0),de=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,L.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,L.unpackAlignment);let Zt=b.getParameter(b.UNPACK_ROW_LENGTH),Xe=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Ri=b.getParameter(b.UNPACK_SKIP_PIXELS),Ke=b.getParameter(b.UNPACK_SKIP_ROWS),Is=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,ce.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ce.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Lt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ot),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Dt);let fe=C.isDataArrayTexture||C.isData3DTexture,nn=L.isDataArrayTexture||L.isData3DTexture;if(C.isDepthTexture){let sn=_t.get(C),Ne=_t.get(L),He=_t.get(sn.__renderTarget),Eo=_t.get(Ne.__renderTarget);xt.bindFramebuffer(b.READ_FRAMEBUFFER,He.__webglFramebuffer),xt.bindFramebuffer(b.DRAW_FRAMEBUFFER,Eo.__webglFramebuffer);for(let hi=0;hi<It;hi++)fe&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,_t.get(C).__webglTexture,N,Dt+hi),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,_t.get(L).__webglTexture,ht,me+hi)),b.blitFramebuffer(Lt,Ot,Bt,yt,Kt,ne,Bt,yt,b.DEPTH_BUFFER_BIT,b.NEAREST);xt.bindFramebuffer(b.READ_FRAMEBUFFER,null),xt.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(N!==0||C.isRenderTargetTexture||_t.has(C)){let sn=_t.get(C),Ne=_t.get(L);xt.bindFramebuffer(b.READ_FRAMEBUFFER,ah),xt.bindFramebuffer(b.DRAW_FRAMEBUFFER,ch);for(let He=0;He<It;He++)fe?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,sn.__webglTexture,N,Dt+He):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,sn.__webglTexture,N),nn?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ne.__webglTexture,ht,me+He):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ne.__webglTexture,ht),N!==0?b.blitFramebuffer(Lt,Ot,Bt,yt,Kt,ne,Bt,yt,b.COLOR_BUFFER_BIT,b.NEAREST):nn?b.copyTexSubImage3D(de,ht,Kt,ne,me+He,Lt,Ot,Bt,yt):b.copyTexSubImage2D(de,ht,Kt,ne,Lt,Ot,Bt,yt);xt.bindFramebuffer(b.READ_FRAMEBUFFER,null),xt.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else nn?C.isDataTexture||C.isData3DTexture?b.texSubImage3D(de,ht,Kt,ne,me,Bt,yt,It,oe,Ft,ce.data):L.isCompressedArrayTexture?b.compressedTexSubImage3D(de,ht,Kt,ne,me,Bt,yt,It,oe,ce.data):b.texSubImage3D(de,ht,Kt,ne,me,Bt,yt,It,oe,Ft,ce):C.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ht,Kt,ne,Bt,yt,oe,Ft,ce.data):C.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ht,Kt,ne,ce.width,ce.height,oe,ce.data):b.texSubImage2D(b.TEXTURE_2D,ht,Kt,ne,Bt,yt,oe,Ft,ce);b.pixelStorei(b.UNPACK_ROW_LENGTH,Zt),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Xe),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ri),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ke),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Is),ht===0&&L.generateMipmaps&&b.generateMipmap(de),xt.unbindTexture()},this.initRenderTarget=function(C){_t.get(C).__webglFramebuffer===void 0&&Pt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Pt.setTextureCube(C,0):C.isData3DTexture?Pt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Pt.setTexture2DArray(C,0):Pt.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){Q=0,T=0,F=null,xt.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};function Rl(){let i=Math.PI,t=i*2,{sin:e,cos:n,sqrt:s,abs:r,atan2:A}=Math,o=(g,M=0,D=1)=>Math.max(M,Math.min(g,D)),c=(g,M,D)=>g+(M-g)*D,a=g=>o(g)**2*(3-2*o(g)),l=G,u=(g,M=0,D=0,U=0)=>{let P=new pn;return P.position.set(M,D,U),g?.add(P),P},d=u(null),f=u(d),m=u(f),B=u(m,0,.592,-.014),p=2180934,h=1454387,w=3234135,I=1123880,E=1055776,v=10302502,Q=12799538,T=6563102,F=13084033,x=5518889,_=8999989,R=3417378,O=11635281,z=13938535,W=2104090,j=3418661,K=13209706,ot=12155220,Y=10574656,et=new Xs({vertexColors:!0,roughness:.79,metalness:.014,side:Se}),rt=new Map;function ut(g){return rt.has(g)||rt.set(g,new Ht(g)),rt.get(g)}function wt(g){let M=[],D=[],U=[];function P([ct,tt,mt],S,J=1){let $=ut(S);M.push(ct,tt,mt),D.push($.r*J,$.g*J,$.b*J)}function lt(ct,tt,mt,S){U.push(ct,tt,S,tt,mt,S)}function it(ct,tt,mt=20,S=0){let J=M.length/3;for(let nt=0;nt<tt.length;nt++){let[st,X,pt,Qt=0,Gt=0,Ut=ct,Re=0]=tt[nt];for(let ue=0;ue<mt;ue++){let tn=t*ue/mt+Re,Be=n(7*tn+.3)+.63*e(11*tn+1.5),en=1+S*Be;if(P([Qt+X*e(tn)*en,st,Gt+pt*n(tn)*en],Ut,1+Be*S*2.2),nt>0){let Je=J+(nt-1)*mt;lt(Je+ue,Je+(ue+1)%mt,Je+(ue+1)%mt+mt,Je+ue+mt)}}}let $=J+mt*(tt.length-1);for(let nt=1;nt<mt-1;nt++)U.push(J,J+nt+1,J+nt,$,$+nt,$+nt+1)}function at(ct,tt,mt,S,J,$,nt,st=14,X=8){let pt=[];for(let Qt=0;Qt<=X;Qt++){let Gt=i*(Qt/X-.5),Ut=Math.max(.001,n(Gt));pt.push([mt+$*e(Gt),J*Ut,nt*Ut,tt,S])}it(ct,pt,st)}function ft(ct,tt,mt,S,J=S,$=8){let nt=new l(...tt),st=new l(...mt),X=st.clone().sub(nt).normalize(),pt=new l(r(X.x)<.81?1:0,r(X.x)<.81?0:1,0).cross(X).normalize(),Qt=new l().crossVectors(X,pt),Gt=M.length/3;for(let Ut=0;Ut<$;Ut++){let Re=Ut*t/$,ue=pt.clone().multiplyScalar(n(Re)).addScaledVector(Qt,e(Re));P(nt.clone().addScaledVector(ue,S).toArray(),ct),P(st.clone().addScaledVector(ue,J).toArray(),ct);let tn=Gt+2*Ut,Be=Gt+2*((Ut+1)%$);lt(tn,Be,Be+1,tn+1)}for(let Ut=1;Ut<$-1;Ut++)U.push(Gt,Gt+2*Ut+2,Gt+2*Ut,Gt+1,Gt+2*Ut+1,Gt+2*Ut+3)}function Z(ct,tt,mt,S=7){for(let J=1;J<tt.length;J++)ft(ct,tt[J-1],tt[J],mt,mt,S)}function At(ct,tt,mt,S){let J=M.length/3;tt.forEach(([$,nt,st],X)=>{for(let pt of[-.5,.5])P([$+pt*mt[0]*S,nt+pt*mt[1]*S,st+pt*mt[2]*S],ct);if(X){let pt=J+2*X-2;lt(pt,pt+1,pt+3,pt+2)}})}function Ct(){let ct=new Ee;ct.setAttribute("position",new be(M,3)),ct.setAttribute("color",new be(D,3)),ct.setIndex(U),ct.computeVertexNormals(),ct.computeBoundingSphere();let tt=new ie(ct,et);return tt.castShadow=!0,tt.receiveShadow=!0,g.add(tt),tt}return{loft:it,oval:at,cylinder:ft,cord:Z,tape:At,finish:Ct}}let dt=wt(m);dt.loft(p,[[-.048,.132,.089],[.042,.16,.104],[.104,.168,.12],[.156,.164,.118],[.198,.16,.119],[.225,.178,.134,0,0,h],[.25,.187,.14,0,0,w],[.326,.181,.141],[.438,.201,.145,0,-.01],[.493,.207,.127,0,-.01],[.534,.179,.107,0,-.012],[.565,.105,.093,0,-.011],[.578,.071,.07,0,-.012]],48,.017),dt.loft(K,[[.531,.065,.064,0,-.01],[.606,.057,.057,0,-.014],[.67,.064,.068,0,-.014]]),dt.loft(F,[[.543,.096,.087,0,-.014],[.582,.088,.08,0,-.012],[.599,.07,.069,0,-.014]]),dt.loft(E,[[.536,.122,.108,0,-.011],[.582,.098,.09,0,-.011],[.593,.083,.081,0,-.012]]),dt.loft(v,[[.559,.112,.101,0,-.011],[.571,.107,.097,0,-.011]]);for(let g of[-1,1]){let M=[[g*.077,.585,-.08],[g*.078,.553,-.108],[g*.048,.507,-.142],[0,.461,-.165],[-g*.05,.417,-.169],[-g*.103,.365,-.138],[-g*.155,.315,-.092],[-g*.178,.264,-.04]];g<0&&M.splice(4),dt.tape(I,M,[.76,-.75*g,0],.054),dt.tape(v,M.map(([D,U,P])=>[D+.006,U,P-.009]),[.76,-.75*g,0],.018),dt.cord(F,M.map(([D,U,P])=>[D+.016,U,P-.01]),.003,5)}let zt=[[.158,.152,.06],[.133,.224,.109],[.086,.29,.134],[.036,.352,.145],[-.027,.417,.144],[-.093,.479,.122],[-.136,.511,.089],[-.149,.539,.043],[-.149,.55,-.003],[-.148,.536,-.07],[-.115,.491,-.129],[-.062,.432,-.158],[.009,.373,-.161],[.092,.304,-.131],[.154,.247,-.087],[.172,.176,-.038]];dt.tape(R,zt,[.78,.62,0],.048),dt.tape(_,zt.map(([g,M,D])=>[g,M,D+(D>0?.001:-.001)]),[.78,.62,0],.031);for(let g of[-1,1])dt.cord(x,zt.map(([M,D,U])=>[M+g*.015,D+g*.012,U]),.0028,5);for(let[g,M,D]of[[-.078,.468,.128],[.082,.294,.14]])dt.cylinder(O,[g-.019,M-.015,D+.005],[g+.019,M+.015,D+.005],.005),dt.oval(z,g,M,D+.01,.0055,.0055,.004,8,4);dt.loft(I,[[.102,.182,.136],[.202,.175,.133]],36),dt.loft(R,[[.109,.187,.142],[.191,.182,.142]],36),dt.loft(x,[[.119,.188,.143],[.18,.184,.143]],36);for(let g of[.114,.185])dt.loft(_,[[g,.188,.145],[g+.004,.188,.145]],36);for(let g=0;g<15;g++){let M=g*t/15;dt.oval(O,.187*e(M),.15,.145*n(M),.006,.007,.006,8,4)}dt.oval(O,0,.15,-.151,.052,.032,.011),dt.oval(R,0,.15,-.16,.036,.022,.006),dt.oval(z,0,.15,-.166,.012,.012,.005);for(let g of[-.063,.063])dt.loft(_,[[.108,.014,.012,g,.133],[.193,.014,.012,g,.133]],8);dt.finish();let Tt=u(m,.134,.158,.116),k=wt(Tt);k.loft(x,[[-.188,.042,.036,.026,.02],[-.177,.084,.05,.018,.023],[-.147,.101,.061,.015,.024],[-.05,.104,.064,.012,.021],[-.019,.087,.052,.015,.02],[.004,.06,.023]],18),k.loft(_,[[-.114,.013,.012,.018,.085],[-.091,.078,.017,.014,.081],[-.062,.099,.03,.012,.067],[-.023,.095,.039,.011,.046],[.003,.069,.043,.005,.023]],20),k.cord(R,[[-.08,-.069,.077],[-.052,-.095,.088],[.015,-.114,.098],[.084,-.092,.087],[.105,-.063,.072]],.004),k.cylinder(x,[.016,-.084,.096],[.016,-.152,.087],.012),k.oval(O,.016,-.106,.103,.015,.016,.007),k.oval(z,.016,-.106,.11,.007,.008,.004,8,5),k.finish();let q=wt(B);q.loft(K,[[.027,.024,.042,0,-.043],[.039,.044,.064,0,-.033],[.072,.065,.074,0,-.022],[.108,.076,.088,0,-.011],[.136,.076,.093,0,-.006],[.172,.075,.089,0,-.004],[.203,.067,.078,0,0],[.222,.051,.063],[.235,.016,.019]],28),q.loft(K,[[.08,.01,.009,0,-.096],[.09,.016,.015,0,-.103],[.103,.01,.011,0,-.102],[.133,.007,.008,0,-.095]],12),q.cord(Y,[[-.022,.065,-.096],[0,.064,-.099],[.022,.065,-.096]],.0026,6),q.cord(W,[[-.022,.049,-.09],[0,.046,-.096],[.022,.049,-.09]],.002,5);for(let g of[-1,1])q.oval(ot,g*.073,.109,.001,.014,.027,.017),q.oval(K,g*.078,.113,-.004,.011,.019,.01),q.oval(ot,g*.031,.12,-.091,.021,.008,.004,12,5),q.oval(13675912,g*.031,.121,-.095,.015,.0045,.003,10,5),q.oval(W,g*.029,.12,-.098,.004,.0045,.0025,8,5),q.cord(W,[[g*.013,.14,-.098],[g*.038,.142,-.089],[g*.054,.137,-.076]],.0038),q.cord(W,[[g*.072,.096,-.036],[g*.074,.138,-.041],[g*.066,.181,-.049]],.007,6);q.loft(W,[[.05,.04,.045,0,.045],[.077,.064,.07,0,.032],[.133,.079,.086,0,.016],[.166,.082,.096,0,.009],[.187,.079,.102,0,.003],[.215,.067,.085,0,.005],[.233,.05,.061,0,.008],[.247,.02,.028,0,.012]],28,.014);for(let g=-5;g<=5;g++){let M=g/5;q.cord(g%2?2827040:j,[[M*.048,.075,.098-.023*M*M],[M*.069,.128,.103-.035*M*M],[M*.071,.178,.103-.041*M*M],[M*.051,.216,.085-.019*M*M],[M*.024,.24,.053]],.0025,5)}q.oval(W,0,.253,.035,.05,.04,.046,22,12),q.loft(T,[[.228,.04,.045,0,.033],[.24,.046,.046,0,.033],[.247,.041,.044,0,.034]]),q.loft(v,[[.234,.047,.047,0,.033],[.241,.048,.047,0,.033]]),q.cylinder(_,[-.069,.257,.025],[.068,.249,.032],.0045,.0038),q.oval(O,-.067,.257,.025,.0075,.008,.0075,10,6),q.oval(v,.004,.232,.081,.015,.014,.013,10,7),q.finish();let gt=[];for(let g of[-1,1]){let M=u(B,.004,.232,.081),D=wt(M),U=[[0,0,0],[g*.014,-.024,.014],[g*.025,-.082,.03],[g*.022,-.143,.036],[g*.008,-.195+(g>0?.049:0),.04]];D.tape(g===1?Q:v,U,[1,0,0],.019),D.tape(T,U.map(([P,lt,it])=>[P+.008,lt,it+.001]),[1,0,0],.003),D.finish(),gt.push(M)}let vt=[],Mt=[];for(let g of[-1,1]){let M=u(m,.188*g,.48,0),D=u(M,0,-.284,0),U=wt(M),P=wt(D);U.loft(p,[[-.341,.061,.081,0,0,h],[-.316,.076,.101,0,.012],[-.274,.083,.113,0,.026],[-.224,.081,.101,0,.018,w],[-.19,.084,.11,0,.014],[-.086,.08,.091],[-.013,.074,.081],[.029,.066,.074,-.009*g,0],[.057,.046,.05,-.024*g],[.064,.015,.023,-.027*g]],32,.031),U.finish(),P.loft(p,[[-.254,.076,.106,0,.045,h],[-.202,.084,.122,0,.056],[-.172,.085,.12,0,.05,w],[-.153,.084,.121,0,.045],[-.052,.084,.118,0,.032],[.001,.078,.098,0,.012],[.053,.057,.061]],32,.037),P.loft(I,[[-.259,.078,.109,0,.045],[-.204,.086,.124,0,.056]],26),P.loft(v,[[-.234,.085,.12,0,.051],[-.215,.086,.123,0,.055]],26),P.loft(F,[[-.245,.082,.116,0,.048],[-.24,.083,.117,0,.05]],26),P.loft(1121050,[[-.26,.069,.094,0,.046],[-.256,.07,.094,0,.045]],24),P.loft(K,[[-.359,.017,.026,0,-.009],[-.341,.022,.037],[-.307,.022,.041],[-.278,.024,.033],[-.234,.024,.03]],14);for(let Ct=0;Ct<4;Ct++){let ct=(Ct-1.5)*.017;P.oval(K,-g*.007,-.356+.004*r(Ct-1),ct,.013,.031-.004*r(Ct-1),.009,8,5)}P.oval(ot,-g*.019,-.317,-.03,.013,.029,.014,9,6),P.finish(),vt.push({upper:M,lower:D,s:g});let lt=u(f,.088*g,0,0),it=u(lt,0,-.431,0),at=u(it,0,-.431,0),ft=wt(lt),Z=wt(it),At=wt(at);ft.loft(h,[[-.471,.052,.059],[-.392,.057,.06],[-.345,.056,.058],[-.18,.05,.054],[-.06,.05,.061],[.034,.054,.064]],20,.024),ft.finish(),Z.loft(h,[[-.405,.038,.042],[-.327,.039,.043],[-.222,.044,.046],[-.123,.069,.074,0,.012],[-.085,.067,.068],[-.06,.072,.075],[.022,.061,.068],[.046,.042,.052]],20,.026),Z.loft(5326135,[[-.408,.049,.05],[-.282,.054,.061,0,.004],[-.199,.064,.068,0,.008],[-.135,.068,.076,0,.011]],18);for(let Ct=0;Ct<7;Ct++){let ct=Ct/6,tt=.05+.018*ct,mt=-.376+.236*ct;Z.loft(Ct===6?R:8614490,[[mt,tt+.002,tt+.009,0,.01*ct],[mt+.011,tt+.003,tt+.01,0,.01*ct]],16)}Z.loft(R,[[-.431,.055,.064],[-.331,.059,.071],[-.315,.059,.073]],18),Z.finish(),At.loft(R,[[-.078,.055,.127,0,-.059],[-.06,.057,.131,0,-.06],[-.036,.056,.13,0,-.06],[-.014,.054,.093,0,-.025],[.026,.049,.064]],22),At.loft(2367003,[[-.08,.054,.126,0,-.06],[-.063,.058,.132,0,-.06]],24),At.oval(x,0,-.037,-.147,.049,.026,.05,16,8),At.finish(),Mt.push({thigh:lt,knee:it,ankle:at,s:g})}let bt=80,ee=[[-.408,I],[-.393,E],[-.392,Q],[-.379,v],[-.378,I],[-.356,I],[-.355,10122822],[-.351,O],[-.35,h],[-.33,p],[-.248,p],[-.175,p],[-.092,p],[-.036,p],[.038,p],[.086,p],[.125,h]],b=new Ee,Vt=new jt(new Float32Array(bt*ee.length*3),3);Vt.setUsage(la);let Nt=[],Rt=[],xt=[];for(let g=0;g<bt;g++)xt.push([e(g*t/bt),n(g*t/bt),g*t/bt]);ee.forEach(([g,M],D)=>{for(let U=0;U<bt;U++){let P=xt[U][2],lt=U+D*bt,it=D*bt+(U+1)%bt;D&&Rt.push(lt-bt,it-bt,lt,it-bt,it,lt);let at=Math.round((.415-.17*(g+.408))*bt),ft=D===4&&U%4===0||D===5&&U%4===2,Z=ut(ft?9070400:U===at&&g>-.35?E:U===at+1&&g>-.35?w:M),At=.94+.077*n(13*P+.36)+.036*n(20*P);Nt.push(Z.r*At,Z.g*At,Z.b*At)}}),b.setIndex(Rt),b.setAttribute("position",Vt),b.setAttribute("color",new be(Nt,3)),b.boundingSphere=new cn(new l(0,-.17,0),.95);let $t=new ie(b,et);$t.castShadow=!0,$t.receiveShadow=!0,f.add($t);let _t=new l,Pt=0,Ae=0,qt=0;function y(g,M){g=o(g,0,.08),Ae+=g,qt=c(qt,o(M,0,11),1-Math.exp(-g*(M>qt?11:14)));let D=a(qt/.9),U=a((qt-2.75)/2.25),P=a((qt-5.4)/5.5),lt=c(.685+.255*qt,1.42+.074*qt,U);Pt=(Pt+g*lt*D)%1;let it=.411+.009*U+.023*P,at=Math.min(.583-.139*U,2*lt*it/Math.max(qt,.01)),ft=qt*at/(2*lt),Z=(Pt+.25-.5*at)*t,At=e(Ae*2.15),Ct=.033*D+.142*U+.081*P,ct=e(Z-.09),tt=n(2*t*(Pt+.036)),mt=.908+At*.0025+D*(-.043-.028*tt)+U*(-.011-.009*tt);for(let S of Mt){let J=(Pt+(S.s===1?.5:0))%1,$=J<at,nt=$?J/at:(J-at)/(1-at),st=$?0:e(nt*i),X=$?(2*nt-1)*ft:ft*n(nt*i)+Math.min(.108+U*.042,ft*(1-at)/(i*at))*e(2*nt*i)*(1-.68*a(2*nt-1))*D,Qt=($?.144*(1-a(nt/.19))-(.28+.28*U)*a((nt-.76)/.24):c(-.28-.28*U,.144,a(1.38*nt))-(.23+.48*U)*st*(1+.47*e(nt*t)))*D,Gt=.08+Math.max(.19*-e(Qt),.055*e(Qt))+st**1.62*(.062+.059*U+.015*P)*(1+.88*e(nt*t))*D;S.z=X,S.foot=Qt,S.y=Gt,mt=Math.min(mt,Gt+s(.858**2-X*X))}f.position.set(-ct*.023*D,mt,0),m.rotation.set(-Ct+.005*At,-n(Z-.22)*D*(.132+.132*U),.029*ct*D+.006*e(Ae*1.42),"YXZ"),B.rotation.set(Ct*.83+e(Z*2)*.019*D+.012*At,-m.rotation.y*.77+.043*e(Ae*.87),-m.rotation.z*.75);for(let S of Mt){let J=mt-S.y,$=Math.acos(o(Math.hypot(J,S.z)/.862)),nt=A(-S.z,J)+$;S.thigh.rotation.x=nt,S.knee.rotation.x=-2*$,S.ankle.rotation.x=S.foot-nt+2*$,S.ankle.rotation.y=-S.s*.053,S.kz=-.431*e(nt),S.ky=-.431*n(nt)}for(let{upper:S,lower:J,s:$}of vt){let nt=$*n(Z-.18)*(.365+U*.34+P*.106)*D,st=.186+.115*D+.83*U+.16*P;S.rotation.set(nt-.416*st+Ct*.51+.02*At,.035*$,$*(.161+.101*U+.019*r(nt))),J.rotation.set(st+nt*.14+.026*e(2*Z)*D,.16*$,-$*(.047+.122*U))}Tt.rotation.set(.058-.112*n(Z-.45)*D,.57,.041+.069*e(2*Z-.55)*D);for(let S=0;S<2;S++)gt[S].rotation.x=-.09-.29*D-.4*U-.118*e(Z*2-S*.62)*D,gt[S].rotation.z=.077*e(Ae*2.38+S)+.197*e(Z-.88*S)*D;for(let S=0;S<ee.length;S++){let J=ee[S][0],$=o((.113-J)/.521),nt=$**1.62,st=Be=>{if(J>=0)return 0;let en=J/Math.min(-.22,Be.ky),Je=Math.min(1.09,en),vn=c(Je,a(Je*.98),.41);return Be.kz*vn},X=st(Mt[0]),pt=st(Mt[1]),Qt=a((J+.091)/.216),Gt=Math.max(0,-X,-pt),Ut=Math.max(0,X,pt),Re=(Ut-Gt)*.415+.011*nt,ue=.145+.012*$+.03*nt+(Ut+Gt)*.462,tn=.185+.041*$+.036*nt+r(X-pt)*.065;for(let Be=0;Be<bt;Be++){let[en,Je,vn]=xt[Be],Di=e(12*vn+.24*$)+.48*n(19*vn+$*.73),xs=(.003+.014*nt)*Di,Ti=.008*n(4*vn)+.016*U+.015*e(Z*2+vn*3-.72)*D,gr=(tn+xs)*en+.014*nt*D*e(Z-.64),mr=Re+(ue+xs)*Je+en*(pt-X)*.206+.022*U*nt;_t.set(.176*en,J+.024,.131*Je).applyQuaternion(m.quaternion),Vt.setXYZ(S*bt+Be,c(gr,_t.x,Qt),c(J+nt*Ti,_t.y,Qt),c(mr,_t.z,Qt))}}Vt.needsUpdate=!0,b.computeVertexNormals()}return y(0,0),{root:d,animate:y}}var Ce=[{name:"\u5916\u4E1C\u95E8",at:[554,0],angle:-Math.PI/2},{name:"\u4E09\u51FA\u9619",at:[453,0],angle:-Math.PI/2},{name:"\u5185\u4E1C\u95E8",at:[344,0],angle:-Math.PI/2},{name:"\u5C01\u571F",at:[195,0],angle:-Math.PI/2},{name:"\u5BDD\u6BBF",at:[-128,231],angle:0},{name:"\u5317\u533A",at:[-128,358],angle:0}],Hn=2161;var Ua=(i,t)=>Math.round((t+830)*2)*Hn+Math.round((i+500)*2),Te=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),oi=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],Ug=i=>[i%Hn/2-500,Math.floor(i/Hn)/2-830],ro=[Ce[0].at,Ce[1].at,Ce[2].at,Ce[3].at,[195,193],[-128,193],Ce[4].at,[-128,201],[-173,201],[-173,288],[-128,288],Ce[5].at];function Ul(i){let t=(l,u)=>l<-499||l>579||u<-829||u>1419?255:i[Ua(l,u)],e=(l,u)=>t(l,u)<255,n=(l,u)=>.006*l-.021*u+Math.min(.34,t(l,u)*.01);function s(l,u,d=0){let f=Math.ceil(Te(l,u)*5);for(let m=0;m<=f;m++){let[B,p]=oi(l,u,m/(f||1));if(!e(B,p)||d&&(!e(B-d,p)||!e(B+d,p)||!e(B,p+d)||!e(B,p-d)))return!1}return!0}let r=[],A=[];for(let l=0;l<ro.length;l++){let u=ro[l],d=Ce.findIndex(B=>B.at===u);if(d>=0){A[d]=r.length,r.push(u);continue}let f=ro[l-1],m=ro[l+1];for(let B=10;B>=0;B-=2){let p=oi(u,f,B/Te(f,u)),h=oi(u,m,B/Te(u,m)),w=Array.from({length:13},(I,E)=>oi(oi(p,u,E/12),oi(u,h,E/12),E/12));if(w.every((I,E)=>s(E?w[E-1]:r.at(-1),I,.15))&&s(h,m)){r.push(...w);break}}}let o=new Map;for(let l=0;l<r.length-1;l++){let u=Math.ceil(Te(r[l],r[l+1])*3);for(let d=0;d<=u;d++){let f=oi(r[l],r[l+1],d/u);o.set(Ua(...f),l)}}function c(l,u){let d=1/0,f;for(let I=0;I<r.length-1;I++){let E=r[I],v=r[I+1],Q=v[0]-E[0],T=v[1]-E[1],F=Math.min(1,Math.max(0,((l[0]-E[0])*Q+(l[1]-E[1])*T)/(Q*Q+T*T||1))),x=oi(E,v,F),_=Te(l,x)+1e-5*Math.abs(I+F-u);_<d&&s(l,x,.1)&&(d=_,f={path:[x],i:I})}if(f)return f;let m=Ua(...l),B=new Int8Array(i.length),p=new Int32Array(i.length),h=[1,-1,Hn,-Hn,Hn+1,Hn-1,1-Hn,-Hn-1];p[0]=m,B[m]=9;let w=1;for(let I=0;I<w;I++){let E=p[I];if(o.has(E)){let v=[];for(let F=E;F!==m;F-=h[B[F]-1])v.push(Ug(F));v.reverse();let Q=[],T=l;for(let F=0;F<v.length;){let x=Math.min(v.length-1,F+90);for(;x>F&&!s(T,v[x],.14);)x--;T=v[x],Q.push(T),F=x+1}return{path:Q,i:o.get(E)}}for(let v=0;v<8;v++){let Q=E+h[v];B[Q]||i[Q]===255||v>=4&&(i[E+h[v%2]]===255||i[E+h[v<6?2:3]]===255)||(B[Q]=v+1,p[w++]=Q)}}}function a(l,u){let d=A[u],f=r[d];if(Te(l,f)<40&&s(l,f,.1))return[f];let m=c(l,d);if(!m)return[];let{i:B}=m,p=d>B?r.slice(B+1,d+1):r.slice(d,B+1).reverse(),h=[...m.path,...p],w=0;for(let E=0;E<h.length&&Te(l,h[E])<22;E++)s(l,h[E],.45)&&(w=E);let I=[];for(let E of h.slice(w))I.length&&Te(E,I.at(-1))<.001||I.push(E);return I}return{cell:t,clear:e,height:n,line:s,path:r,plan:a,grid:i}}function Fl(i,t,e,n){let s=new Nn({vertexColors:!0,side:Se}),r=t.map(B=>{let p=new DataView(B),h=B.byteLength/9,w=new Float32Array(h*3),I=new Uint8Array(h*3);for(let Q=0;Q<h;Q++)for(let T=0;T<3;T++)w[Q*3+T]=p.getInt16(Q*9+2*T,!0)/1024,I[Q*3+T]=n[p.getUint8(Q*9+6+T)];let E=new Ee;E.setAttribute("position",new jt(w,3)),E.setAttribute("color",new jt(I,3,!0)),E.computeVertexNormals();let v=new Vs(E,s,130);return v.frustumCulled=!1,v.castShadow=v.receiveShadow=!0,i.add(v),v}),A=[],o=e.attributes.position.array,c=e.attributes.color.array,a=new Ee;for(let B of["position","normal","color"])a.setAttribute(B,e.getAttribute(B));let l=null,u=1e6,d=1e6;function f(B,p){let h=B*3,w=0,I=0,E=0;for(let _=0;_<24;_++)w+=o[h+3*_],I-=o[h+3*_+2];w/=24,I/=24;let v=o[h+1],Q=c[h+72+3],T=c[h+72+4];for(let _=B;_<p;_++)E=Math.max(E,o[3*_+1]-v);let F=Q>T*1.29?2:Q>T*.94?1:0,x=new Qe;x.position.set(w,v+E*.035,-I),x.scale.setScalar(E/10.8),x.rotation.y=(w*177+I*117)%6.28,x.updateMatrix(),A.push([w,I,F,x.matrix,B,p,E])}function m(B,p){if((u-B)**2+(d-p)**2<16)return;u=B,d=p,l||(a.setIndex(new jt(new Uint32Array(A.length*168),1)),l=new ie(a,s),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,i.add(l));let h=a.index.array,w=0;for(let I of r)I.count=0;for(let[I,E,v,Q,T,F,x]of A){let _=(B-I)**2+(p-E)**2;if(!(_>1024**2))if(_<Math.min(133,15*x)**2&&r[v].count<130){let R=r[v];R.setMatrixAt(R.count++,Q)}else for(let R=T;R<F;R++)h[w++]=R}for(let I of r)I.instanceMatrix.needsUpdate=!0;a.setDrawRange(0,w),a.index.clearUpdateRanges(),a.index.addUpdateRange(0,w),a.index.needsUpdate=!0}return{add:f,refresh:m}}function Pl(){let i=[-9130,-8919,-8712,-8508,-8308,-8112,-7919,-7730,-7545,-7363,-7184,-7009,-6837,-6669,-6504,-6342,-6183,-6028,-5875,-5726,-5580,-5437,-5297,-5160,-5026,-4895,-4767,-4641,-4518,-4398,-4281,-4167,-4054,-3945,-3838,-3734,-3632,-3532,-3435,-3340,-3248,-3157,-3069,-2983,-2900,-2818,-2738,-2661,-2585,-2511,-2439,-2369,-2300,-2234,-2169,-2105,-2044,-1983,-1924,-1867,-1811,-1757,-1703,-1651,-1600,-1550,-1502,-1454,-1407,-1361,-1317,-1272,-1229,-1186,-1144,-1102,-1061,-1021,-980,-940,-900,-870,-840,-810,-780,-750,-720,-690,-660,-630,-600,-570,-540,-510,-480,-450,-420,-390,-360,-330,-300,-270,-240,-210,-180,-150,-120,-90,-60,-30,0,30,60,90,120,150,180,210,240,270,300,330,360,390,420,450,480,510,540,570,600,630,660,690,720,750,780,810,840,870,900,940,980,1021,1061,1102,1144,1186,1229,1272,1317,1361,1407,1454,1502,1550,1600,1651,1703,1757,1811,1867,1924,1983,2044,2105,2169,2234,2300,2369,2439,2511,2585,2661,2738,2818,2900,2983,3069,3157,3248,3340,3435,3532,3632,3734,3838,3945,4054,4167,4281,4398,4518,4641,4767,4895,5026,5160,5297,5437,5580,5726,5875,6028,6183,6342,6504,6669,6837,7009,7184,7363,7545,7730,7919,8112,8308,8508,8712,8919,9130],t=[-9320,-8920,-8534,-8163,-7806,-7463,-7134,-6817,-6515,-6224,-5947,-5681,-5428,-5187,-4956,-4737,-4529,-4331,-4144,-3967,-3799,-3641,-3491,-3351,-3218,-3094,-2978,-2869,-2768,-2673,-2584,-2502,-2425,-2354,-2288,-2226,-2169,-2116,-2065,-2018,-1974,-1931,-1890,-1850,-1810,-1780,-1750,-1720,-1690,-1660,-1630,-1600,-1570,-1540,-1510,-1480,-1450,-1420,-1390,-1360,-1330,-1300,-1270,-1240,-1210,-1180,-1150,-1120,-1090,-1060,-1030,-1e3,-970,-940,-910,-880,-850,-820,-790,-760,-730,-700,-670,-640,-610,-580,-550,-520,-490,-460,-430,-400,-370,-340,-310,-280,-250,-220,-190,-160,-130,-100,-70,-40,-10,20,50,80,110,140,170,200,230,260,290,320,350,380,410,440,470,500,530,560,590,620,650,680,710,740,770,800,830,860,890,920,950,980,1010,1040,1070,1100,1130,1160,1190,1220,1250,1280,1300,1340,1380,1420,1461,1501,1542,1583,1625,1667,1709,1752,1795,1839,1883,1928,1974,2020,2067,2114,2163,2212,2261,2312,2363,2416,2469,2523,2578,2634,2691,2749,2808,2868,2930,2992,3055,3120,3186,3253,3321,3391,3462,3534,3608,3683,3759,3837,3916,3996,4079,4162,4247,4334,4422,4512,4603,4696,4791,4887,4985,5085,5187,5290,5395,5502,5611,5721,5834,5948,6064,6182,6302,6424,6548,6674,6802,6933,7065,7199,7335,7474,7615,7758,7903,8050,8199,8351,8505,8661,8820,8981,9144,9310],[e,n,s,r]=[80,140,43,148],A=atob("9wEBBAMBAgACAQQFBAECAAcIAQEAAQkAAAIHBAAAAgECAAABAAABAAMEAAIAAwQCAAMAAgABAAEABgABAQACAAEAAAIAAAQCAQICAAABAAACAAIAAQAAAAEAAgAAAAEAAAMDAQEAAgIDAwEAAgIBAAQAAAAAAQECAgAAAAAAAAACAAEAAAEAAQEBAAAAAQAAAQACBAEEBgMBAAAAAAACAQAAAAECAAABAAAABgAAAAQKDgYAAQABBgAAAAIEAAQAAAgBBgYEAgoLAggEBAAAAgIBBgQWMEAkVU4oCggSAgIBAQoHAgEBAwYBAAMCBAMCAgMCAgIDAwoDAwQBAgMCAAIDAAQEAAMCBQQGCQIAAAQAAwACAgQHAwECBAMBAgACAQAAAQICAwMCAQACAQECAAEBAQAABAQAAQEDAgIABAQEAgEDAQQEAgABAwIAAAAAAQAAAgABAAECAgAAAQEBAgEAAgICAAAAAAAAAQACAQIABgMDBAAAAQACAAMCAgAAAgMAAAACAQIHBAAAAwsACAAEAAYHBAIEBAIDBwgBAwYACAcIBQoJAwQCBioYCDoaBhVHIS9qdQ4EBAkCAgMGCQEGAAoFAgUGAQMGAwIFCAcCAQgFAAICAQEGBAEBBAECAwUDAgIKBQMCBwIGAAEGAQABAQQAAQMBAAQBAAABAgMBBQIGAgMCAgAAAgEBAAQCAgEBAwEGBAIDAQACAAUBBAYCAQEAAgICAQEHAAIGAQIAAAAABAMFAQICAAIAAgACAAEAAAAAAAIBAAEAAQYBAAECAAECAgMBBAAAAAAABAADAgABAgADAQECCgINBgIBAAQCFAILAQwDAwwADQQVEgcNBggCGDgGSRQHDQ0DDhQXGBMsMwMDAw8BBgUGBAMCAQwDARMSCgIBBwEHCggDAgQAAQADAgcDCAIBBAMAAQgBAAUDBAQEAAAHAAMEAAAAAwIKBAUAAwgABwIABgIEAwcABAIBAQEBBAIEAQEDAAICAAUABAYBAAMBAgIBAwECBAABAQACAgQCAAUBAAAAAgEBAgYCAwAAAAIBAAEBAAQCAQEAAQQAAgQEBwEDAgEAAAABBAIBAgMCAwECAAQAAQQDAAAEBAwAFQQHAwwIGAEVBQoFBw4HBQEMBwIPCBIPChAsJwYwJwgjAwYHBgIJBgEGHQcDBgcBBgMGAwUFAQIIDAsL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AQIBAgUCAQICBQYAAAABAAIDAAMCAQAEAAMCAgICAgIBBwQAAQECAAIAAAMAAAQCAQEBAAQAAgABAwABAAECAwEAAgIBAgQAAgABAQADAgIAAQIAAwABAAQCAgQEBgMBBgEDAQUFAgADBgQAAQEABAACAAEAAwAEAAEBBAACAgICACIBEBIJMyUjBAAEIAoGAgAIBQEABAIBAwgBAAIADRcUDAESIwwIAAIDChQjDQMCAAEDCAcCCAUBAAABBgEBAAQBBAABAAkKBwIEAxACAwAHAQQHBAAKBQoNAgECAgIHBgEBCAUCBQADAQQBAgIBAgIEBAACAQECAAMDAQQEAQECAgAAAAAABAAAAQEBAgIBAgQAAQAAAggGBAIEAAEAAAMHBwABAAABAwYEAgEAAAQEAAIDAQEDAAEDAAMFBAACBAABAgQBBwEEAAIBAQEGBAICAwMDBAIBAQACGCQQJw0RBQEAFiIABQEbFwICAgsMAAUCAgIBAwIEEBQvCQMIEgQiNQwAAgYBCAoFGQAAAAMECgcDDhUIAQQBAAQBAAEAAwYDBQUKAAQMCwQCAwIAAAQAAwMCAQAABgABAwoDAQEFAgEAAgYGAQIDAQQBBAUAAwUCAgACAgAEAQQAAgIAAwEBAAYAAAAAAAAAAQQBAQIGCgIABwUDAQABAQQABAQEAAAAAAIEAAMDAgIBAwMDAQIABAQBAwIBAgQDAwMBAgQBAQIGAgUEAAEBAgEBBAEBAgYDAgQOEAwRFwkIBQEFBAgHAwIGAwEGCQYCBAcGBgcDBAAIAAsANDETHSQOBgMICQQHBAEKBAEDBwgBCg0EAgQFCg8IAwMIAQQDAwECAQIQAAgFBQIECQICAwwJAQACAAEABAADAAAEAwMGAAECAgQBAwEBAQIGAQEABAEABAAAAAUCBAACAQIAAQICAQEDAQICAAABAAIAAQAEAAEHAQMEBAIBAwIEAQEBAgIGAAQCAgAFAwEBAAAAAgQAAAABAAIAAQQCAwEEAgEDAQEBAgQABAMBAAEBAAYBAgQBBAgMDg8PBAQADwMFAAYEAwgDCQIEBQoCBQEGAgUGAgMFAgUACAAIVFkQCQUFBgYLAQgAAwEIAxAKBwMBCAUGBQYBCBEEBgMBAwEKBAQCAAACDwoAAwEIBQQIDQYBAQADBAEBAAECAgECCAcEAQMCAgEGBQIABAEEAAcCAQQCAAEACAEAAQMFAwICAQIGBAABAAIBAQAGAAEAAgABAwECBAADAAACAgEBAgIAAAMBAwEDAwQICAIFAgICAAEBAAABAQAAAQEBAgAAAgAAAgoABQABAAIBBAQHAQAABgAFAQAHDBIDAw0CAAQAAQcABAICAAABAgIAAQACBAsCBAEDCAIABwQSCxEHEgECAAQDAgcCDAUBAwACBwQABAcGAQQBCAcBAwICBgYIAwcGCQAAAwAAAAAGAQcCAAwFAAQFBAABAAAAAQADBgECBAAFBAAGAwIFAAUGBgMEAwEEAgcJBAIAAgYCAQEAAAEABAIAAwIEBAAAAAMDAAABAgIEAQMBAAABAgABAwAGAgIBAAQCAgMHAwYAAwMABgQBAQICAgECAgABAgEAAAABBwMGAgQCAgABAAIFBBgYDAQMDQsHExsVAg4CBgAAAQAFBAwJAQQBAAEIAwEBBAECBgAJBAcKARMSBgkACAQBAwYCBQEFAAgMAAEGAwABBAEAAAAGBAMCAgAEAQkFBgUCAgIDAgIBAAECAQIAAQYDAAIFAAACAAICAAIABgMBBAYEAAEBBQIBAAEABAABAAEABAYBBwQIAwEBAAACAgIAAQEBAAAABQcABgQFAQQCAAMABAEAAQAAAgECBAEBAgIAAQIAAQICAAECAgABAAICAwEAAAMAAgYBAgMAAAQAAAABAAIBAAIIDg4SCRsLAA0CBAADDAwDEwUEAgAAAgMACQgIAgMFCAEDAgACBQAABAIDDAMHBw4ABgMBAAYJBA8MAAIBAQMGAgAAAwECAQECAgcBAggKAQUBBwgFBgIHAAYFAgIAAgACAgQPCAABAAIABAAAAwIEAwYHAQQMAAEFBQQAAwIGAQEAAwQEAQEBAQAIBQUGCAIDAQIBAQEBAQIFAwACCAQFBQIEAAEDAAQBAQEEBAABBgQAAwQEAQMBAQMCAgABAAACAAIBAAEEBAQCAgUBBQEECgABAwEAAQgEBA4MBgMHBxcLAwYBBAQBAQABAgQCAQkAAAYDAQgBAAECBgQBCQICAwQCBAMDAQIBAgEPGAECAgUFAAwJDAcCAwIBAgoDAgQCDQUGAgcIAAgMBQkFAwACAgYBBQYCAwIDBAMABgQFAw4DBAQDFgERCgICAQMDCQEIAA0AAwACAAYCAwUCBgACAgEAAQYGAAEABQAHAAICAQABAQQCAQIBAQAAAQIEAgAAAQIDAwAGAgIBAQMDAAAEAwcABAICBAEBAgACBAICAQAABAAAAwEAAgIEBggEAAIDBwIIAQIICQ0DBAEFBQEGAwYFAwEBBgIFAQgCAAMCAQAGBwgFAgAFAgAIAQUCAAAEAAQFAgMAEQQQDAAPAQgDAAYFBAABAgEACRAJCAMKBAMEBAsCAAEFAQQCAwYDBQEIAwAAAgAABgMEAQQCAQUIAgAPBgYHAAQBAAQCAgUBBQABAgQCAQAAAAQBAgECAQEAAgMDAQIGAwYEAAMDAAIGAQMAAAQEBAABAwEBAQMAAAIAAgICAQMABAABAwECBAQCAAAABgYEAgICAQABAAIBAQICAgMFBwMHBwASEgwICw8BAQsNBwAFBgQEAgMFBQQEAAQDBAEGAAYCAAACAgAEBQQABwQJBgEEBAACAgUGAgAJAAcBAxIoCRkABQIEBQIDAQoHBgEKBwYHAggJBAUDAggHCQ4DAgQEAwAEAQADAgMIAAUFDAUBAgIBCAEDBgAHCgUAAwEDAAgBAgACAwQCAAUDCAYAAQEDAwMCAgQDAgYAAgAAAwMCBAABAwMACAIAAAEDAQIGAAABBAABAQQCAQEFAAIEBAIAAAICBAwOAgUFAAEAAQUHCQMCAwQEAAACBAIAAQEFBw0FBggQCAIHAwQMAQcDBAoBBQIGAwcABQQHAgUFAQYFBAMAAQYEAAAIAQQHAgMEAAcGAAADCAUACQISARUAFAECAAUGAAEKBQAFBgEABgUODwYCBQQCCwQGBwQGAQUCAgAAAQIIAAkEAQoFAwYEBwIFAwICBQAEBAADAAoACQQBAAYDAwAGBAIDAAEDAAECAAQCAwIBAAYDAQICAgACAQACAAABAQABAQAAAAACBAADAQIEAQAAAgQCAAYGBgICAAAACQsACAIDAwEDAAQGBAMCAQABAAUFBAIDAAUBAAcFAAAAAwgEAgIACAcDAwgGBAUEAgIIAwAABAMACQoDAAECCwQAAAIBAQcECAACAAcCAAABCAELABIAKQAYCgICAQIBAAUEAgIDAgkGAQcIBgEAAwQEAwECAgECAQIAAgABAwAWDAgFEwQFAgAHBAIEBwkCAAACAwQCAQUGAgQBAQAAAQMAAgMCCAMBAgAABwIGAwQAAwACAAEBAAIEAgEAAAECAgQCAgAAAwABBgIAAQEDAQYMCgYCBQcFAgABAwUBAgEFAQECAgIAAQACBgIDAQMBAggCBAgGAQcHCwcDAwAAAQQGBAQDBAEEAAAAAwEIAQMEAAYBCgcEAQECAQACAwEABQACDAEFBwYAAgADAAEKDyAECQgJDwMJCAYGBwIGAwUCBgMBBgMABQoFAAAIAwAAAAEGAwUGAgECAQAIFAUPCQoEAAIADQYFBAcGBAICBQUEAgUFBgYCAwEDCAIDAwIGBAUDAgQABgAEAwEEAQEDAAEAAAIEBQECBAEAAAAAAQACAgQCAAQCBgYGBgYABQkFBQUDAAABAwEBAgABAQAAAgMBAAIEAwEAAgQBAgICAwAAAAAMBgQBAwQACwkBAwAAAwIIAgkBAQQABAAEAAIBBQEADgABAQQBAQECAAECAAIFBgIAAQQABwAEBAsIAgIKCQURJwoOEAISAQEEBAIJBAIBAQIEAQMDCAEDAgACAAEGAAIDAAAABgABBwYHBAYAAQUACAIJBgEEAAMBAAIFAw4ECwUCBAQBAgQEAAkCAgQEBQQAAwMCAAABAwQCAgICBAECAgUAAgIAAwMAAQEAAQQICAoBAQcFAQIDAwMBAgIAAQEAAQIAAAICAAEDBAIAAQEEAgMBAQICAQACAAAEAgcDBgwGCQEKBAUAAAkAAwUACAACAAIFAQEBAwgEAAMJBAIIAAEABAMCAQAABAIFAAYDAwIABAMEDwIVDhQJEAEBBR0EKA0GBAUAAwYBBgAAAQAHBgIAAQABBAMEAwAGAwAABgMGAQkEBwwDAgkGAAIDBAIDAgIDAgIEBQQGAwkBCgADAgAABAUAAgICBQEGAwUIBgEAAAIGAQMBAgQDAAgCBgICAQAEAwUDBwkBAAMFAQYCAAUDAQQCAwACAgIEBAACAAQCAwMCBAIBAAAAAgEBAAAAAgAAAQABAgADCAgHBQIGAQICBgMFAgAAAAMHBQADAgYAAgAAAQQCAQAACAkHDAIBBgUGBQYBAAUEAAECAgABBwQMEggJIRwLBQwJBikYDgMCAgMGAwECCAcAAQEEAAUEAgEAAgMCAAEEAAIECgUADQQGAwUBCAMBBAIDBAABAQACAAEBBAIFBgAFCAADAQAACgIECwEEAgUCDAEFAAAAAgIABAoKBQEBBQEDAwAAAAMEAAAEBAEFCQkNCQMEBgQCAgMGBgAFAgEDAQAEAAQECAICBAIBAQIBBAICAQIFAwEAAQACAQAEAAACAQEEBAIFAgQAAAIBAAAEAwMDCQAEBAQCAAQHAAEDAgQAAgADBgUGAwEECAcEAQEEAQUKDxQJBg4aFx0gBwcAAQsEAgUEBAMCBgIDBAcQAwEHBAUACAECAAUGAAIAAgADBAADBQQBBgIJCAIBAAAAAwIBAwIEAQgHAQAACAMFBgAKAgUHAwQMAgEDBgAABAYBAwcFAAAIBAsCAAAAAwECAAQBAgIGAgICAQUBAwEBAgAEAAACBgEBAgwAAwUJBQIAAQMDAAIBAQMGBAYAAQEAAQQCBAQAAwUCBAUBBAIAAAAFAgQCAwYAAwICAwcGBAACAwAFAAIBBQoCAgkGAQECAQIAAgABAgABCgUAAQMEBAkOCQQDCAcMAQcAKB0JLzIBAAADAgQFAQAMCQYDAwIEAQEAAAEABAgEDQQFBgAAAAQJBAECAQQFAAYFAAQBAAICAAkMCwYABgEBAAQDCAECBgEBBQUCAgADAgACAgICAgMFBAUHAQIGAgIEAAMBAQIEBAAAAQUBBgQEAAEBAQACAgEBAgIAAQECBAoCCQkFAwMABQACBAAAAQICBAYCAQEBAQIGAgMBAAABAgEAAQQAAAEGAwACAwQGAAMDBgAHAQoDAQkGAQICAgACAQMGAwQCAgIAAQEDAgAEBQYLAAoGBwIFCAMoMSIHCgcbBAwABwAAAQgFAgEODQQCAgMEAQAAAQgIBwIFAAIHBgMEAQQJBgEAAgECAwgCBwIAAgADCgsKAAgFCAQACQYBBAUPAAYMBAcBAgQIAwcBAAEAAAEDAQMCAQMBAQIGBAICAAADAAIEBAIAAgEAAgEAAAABAwECBgIHAQIEAgAAAgMEAAUBAwMBAAIEAgEDAQEAAgAAAgQEAQACAgEAAgICBwMGAQEAAAIEBQIGAwQBAQIDAwoBAgkIAAUGAgIBAwMGBQYAAwQCBQAEAAEEBQAOCQMKAQEDAQoABg8BAworFBIIBQAAAQQBBQAKAQQDAQIBAQgIAAERAgYABgUDAAIDAAYDAgAAAAEEAQACAgUEAAAABAQHBBICAAgDDwADAQwGAwkBBQcCCAUBBAEBAgACAgAAAQUAAQIAAQACAQECAAICAgEABAIHBQIEBAIBAAIGAgAHBQABAgAABAABAAEEAgABAAADAwMBAgQAAgACAAACAwECAgAEBgAAAQUABAUAAQQCAQAEBQEEBAMEAgUIAQEAAgUCAAAEBQIEAwEEAQAAAQECAgMKAQAAAwEGAwEDAAQIAwgBAAEJAhkBIAACAQIBAgECCA8IAgIHAAgYBQ8FAQABAgIBBAMFBgACAQYFAgEABAcMAwIBAQMGAgMEAQICAAgFBwYGBQAAAAADAAUCBgIFBAIBAwAABAYCAQEAAQMAAQADAQMCAAACBAACAgQCAwIEAwUAAAIAAAEBAwAEAAABBAQAAQECAAECAgIAAgAFAwMAAAABAAECAgECAAIAAQECAgQBAAQBAAECAAMCAgABAAQABgMDBgkBAAQCAAMCAgUCAAACAgMABgIHAAYCAAcCAAIEBAUDAQgBAAQDBgkABAQFARUQBgIFCgEKDQgHAgEGAgYCEBEBBwICAQIAAQAAAwMGAAABAQQAAgIHCAUGAQABAgIDBAAEDgcFBQECBAQBBwIBAAIDAQgKAQEHAQADBgQCAQAAAgEAAQEAAQIBAAACAAMBAgIAAgAEBgIFBwkACAIAAwAAAQACAgIBAAAGBgADAQIDAgICAAEDAAMDAQACAAAAAAEEBgIAAQMAAgQAAwEABgMFBgQAAwAEBAMDBAIFAQMEAggBBQIBAwACAgECBAUABAAAAQIBAgMGBQoBAgMBAAACAAAAAwINLA8TAwsSAgQBAQMMCQAEAgACAgYBCwEGAAMEBQgHCAUGAwUEAQQFBAEABAEEAQEAAAIEAQQCAQEBDAkLBgEABAIFBAEBBAUECAECBQMCAgQFAAACBAQFAgABAgAAAAEBAQECAgEDAQQCAgICBgQCBAAHBwUBAgICAQIAAAEBAAEDAAYCAAAAAgAAAAIBAQAAAAACAQEDAgIBBgABAgEBAwICAQICAAACAwMEBAAAAAIBAQACBQEGBgADAQUEAgABCAEDAQMABAgFAQIABgUBCgUFBgIBAAIHAgQDAgUOFAMZGxgCBgcGAAgHBAADAgAGAgcDAQgDAQYAAgEBAQIAAQQAAwIBBAAFCAUCAAEBCAUCCAUFAgABBgMAAQQHBAYDBAABAAYDAAEBAgEEAQABAAEBAgQCAAIAAgIDAQMAAQICAQIAAQEAAAABBAgEAQACAwMBAgIAAwADAAIAAAIAAAABBAIBAAACAgICAQECBQEAAAIDAwABBAIBAgEAAQEEAQIABAABAQAGAQUABAIDAAQCAwQHBgIDAgMEBAIHAgIDAAIGAwAAAQAAAgIBAAAFAgIEAQEABQoHBgEUEB8ZAgIGAxIDCAIDAwgHAAgDAQEBBAYABQAAAwACAgYHBAAAAQACAQIAAgUBAgQCAwIBBAEAAgMBAgEEAwQAAQEGAwEGAwEAAQQCAQMBAAYAAgIDAAEAAgQAAAIAAgAABQEEAAEAAAMAAgIAAAEAAQAEAgABAwABAQIAAgQAAAAAAgAAAQAAAAAAAgIBAAMCAAAAAAAAAAMBAAABAQICBAICBQAAAAQAAQABAgADAgYAAQIBAAMBAgAABAEAAAQDAgACAQIDAgAAAQABBgMGAwECAgEAAgEGBwICBQQGAAcbAgIAFAMEAAEECAcAAgUGBQECBAIDBAcEAAACAgEBAwQAAAMEBAMBAgABBgEEAQQDAgMCAAcCAQQAAQIDBgEAAQQCAAAAAQADAQQCAQECAAECAAACAAIBAAICAAEAAwABAQECAgACAgAAAAEBAQAABAIAAwAAAAACAQICAAIAAgABAQEAAgADAwIAAgAAAAAAAgIDAAIABQACAAIAAAAAAAIBAAQCAwABBgUBAgQBAQACAgECAQAEAwEEAgABAgIDAQQDAgQHBAEABAADCAMBAgMCAQIAAgMGAAUQDQkACQYABg0MAgUEAwYHBAEKAwUBAAABAAYAAgEBBAEBAgQBAgIFBAMAAQICAAABBQoIBQMFBAIBBQICAwYDAQICAAIAAwICAwQAAgIBAgMFAAIEBAIBAQEBAAAAAgECAAABAQEBAgEAAgQCAAECAAIDAQICAAAABAUAAAICAQEAAAAAAAAAAAACAAIAAQAEAAAAAwEBAAQEAAEBAAICAwEAAgIABAADAwAAAAECAAIDBAEAAAACAgMGAwICBQACAQIAAQIAAQIAAAAAAQICAQMGAAQDAQIDAQYCAwwLDAYJBwcEBQAIAgMAAAMAAAIGAQUBAgEABAABBAAAAwACAAQDAgMCAQMIAQABBAEABAACAwEBAQQAAwQDAgEBBAABAgABAAMEBAECAgADAAACAgMEAAABAQACBAACAAEBAAAAAAABAAACAQEAAgACAAIAAAIAAQABAQECAQIAAAAAAAACAQABAgYCAQEBAAACAQECAgEBAAQAAQIDAgABBAIDAQIBAQICAgUAAgMEAgECAwEBAAEIAAABAAIEBwQFCAMCBAEBAAIBAgADBgAAAAIEBwAEBQIDCAEABgkSBRYVFQMKBQEEAgUCAgUGAwQBAAACBQYAAAMBBAABBgEBBAMAAAMIBQQAAQQBAwAGAwIAAgEAAgADAAECAgACAAEBAAIBAgABAgABAQQAAAIBAAACAQECAgIDAgAAAgEAAAACAAIBAQEDAAICAAACAAIAAQICAQMAAgEAAQAAAAACAgECAQIAAQIBAAQAAQAAAgABAAABAAIAAAAAAAEABAEBAQECAAgDAQIDAAIDBAEBAgMCBQQEAQYFAAICAAIDAAQBAAICAwIDAgIAAQICAQEEAQACAwQDBAQFAA4LCAwXAgIFBAAECwgBAAACAwIBAAYFBgADAgUGAQIAAwEGAAEEAAUGBQYDAgMEAQEEAgEAAAIBAgADBAEBAgMEAgUCAAIEAQECAQECAQAEAAECAQAAAgACAwIBAAIBAAACAgMCAQABAAAAAgACAgIAAQEAAAAAAgABAAEAAgIBAQEAAAICAgADAQICAgEBAAICAAAAAQEAAAIAAgEBAgEAAAABAAIAAQQAAQIBAwAGAQEAAgEEAQEDBgEBAgQBAAECAwQAAAIFBAAAAgECAwIAAwQAAgAAAAIFBAEOCwYHCgMCAQIBAwQEBwgCBQYDCAUBAAIDBAMBAAQBAgIBAQMGAwQBAAACAgEFAggDAgEEBwQDBAICAwAAAQIBAwgCAwEAAAIAAAEAAAACAAAAAgAAAQECAgAAAAABAgIAAAAAAAABAAABBAIAAAABAAEBAgEAAAIAAgEAAAABAQACBAACAAABAQABBAAAAgADAgECAQEEAQEBAAICAQACAAEAAQEEAQAAAAABAgQAAQIAAAMCAAQHAgACAgEABAECBQACAAIDAAYFCAcABAABAAUGAQYBAQYEBQUEAhYZBAMEBwIBAgEAAQgBAAMAAgACAQADBgEBAAAAAAAAAAACAwQDAgECAAIAAgUCAgEEAQMABAABAgAAAAMAAgAEAwAEAQABAgAAAQACAQAAAAIAAgABAAAAAAACAAAAAAIBAAAAAAABAgIBAgABAQIBAAAAAgEAAAABAgAAAAIAAAAAAAABAgABAAIAAAAAAAABAgECAAEBAgAAAQAAAAECAAACAgAAAAEAAQECAgAAAQECAAEGAQMEAQEEAQACAAABAgMCAAAAAAIAAgEAAAIDAAIAAgMCAAgDAwAEBg0EAAQABAAAAQMCBgEDAgMAAgMEAgAAAAECAAAAAwQDBAADBAIDAQAEAgEBAAADCAECAwAAAgIDAAIBAgABAgEBAAQAAAEAAgIBAwICAQIAAAAAAAACAQIAAgEAAgEAAAIAAQABAAIAAAIBAQIAAQACAAAAAAABAAACAQIAAAAAAAEAAAIBAAIAAAECAAAAAAAAAAABAQIBAgEAAQIAAgEAAAICAQIAAQAAAAMCAAIBAAMGAQQBAgMAAAAAAAIAAAIBAQEAAgIAAgMEAAEBAAIBBAIHCAEFEAUFAAICBwYBAgAEAQEEAQMIBQACAQEAAAACAAAAAAIBAgUGAQAAAAQDBAUCAAIAAAEABgUIBwQBAAMGAQEAAgAAAQIBAAEAAAIAAAMEAAIAAQAEAQAAAAEAAgIAAQIAAAADAgAAAgAAAgEAAAECAAAAAQACAAECAQACAQAAAAACAQIAAAAAAAABAAAAAgIAAQAAAAAAAAABAAAAAgEDAgAAAAIBAAACAQIBAAICAwEEAAEBAgACAAEBAgQCBQIBAAQDAQIEAAMAAAEGAAMAAAACAQIBAAYDAgcIAwAIBQABBAEDBAICCwIBAQIEBwYDAAECAgABAQQAAgABAQICAwIAAAECAgADAgQDAgIAAwYBAQIBAAIBAQIBAgEABAABAAECAwAAAgAAAQACAQIAAAAAAAAAAAIAAAAAAAAAAAIBAAIBAgABAgABAAECAAIAAAEAAgECAQACAAAAAQACAAEAAAAAAgABAAIAAAECAQACAAAAAQABAgAAAQABAAQAAQABAgAAAQAAAgECAAABAgAAAAAAAAAAAgIFBAADBAEBAgIAAAAAAQIAAgEAAwIAAgIABAMBAQEEAAABAgEKCQICAAIPAgUEAAIDAgIDAAACAgECAwIBAgQDAgMCAQQCAwICAwEEAgECAwQABAEFAgAAAAEAAAQBAAECAQABBAAAAQAAAgAEAwMCAgEBAgIAAQAAAAIAAgEAAAAAAAACAQIBAAAAAAAAAgECAQAAAAIBAAAAAAACAQIAAAABAgAAAAABAAIAAQAAAgECAAEAAgAAAQAAAQEAAAAAAgABAgIBAQABAgIAAAACAAEAAQACAAIDBgEEAwABAAIDBgEBAAIAAAIBAQACAQIAAQIAAgABAAIABQACBAMEAQYJBAICAQQAAwgBAwABBgAAAQAEAwIBAAABBAAAAwQBAgEAAgMCAQIEAQABAgIAAwYABQAAAAACAAIBAQIBAAAEAQABAAAAAgIAAQAAAQEAAgAAAAAAAAIAAgEAAgAAAAAAAQAAAAACAAABAgEAAAIAAQIAAQIAAAECAQAAAAAAAAAAAAACAQACAAAAAAEAAAAAAAEAAgABAQIAAQEAAgACAQIBAAECAAAEAQAAAgEEAwAEAAUCAgAAAgMBAgAEAwAAAgAAAAEAAgIFAgICAQACAgMEAQMEAQACAwQBAAEABAMGCgACAgUABAECAAIDAAACAgUCBAUCAAQDAgEBAgQDAAEAAgACAwICAgEBBgQFAQECAQACAAMCAAAAAgEEAQEAAAIAAQACAAEBAAIAAAAAAgAAAQACAgABAgAAAAAAAAAAAAEAAgABAgAAAQACAQAAAAACAAEAAgABAgEAAgAAAAEAAgEAAAAAAAACAAEAAAAAAAAAAAECAQAAAAACAQIDBAEBAgACAwQAAgIDAgEEAAUBAgIBAgEBBgMEAAMCAgECAQAAAAECAAIAAQIAAAIDAQQCAQMCAAIHBgECAAYGAAACAQEGAgcAAgABAAQGBwAAAgMAAgIAAwMECAMAAwICAQQBAAAAAAEGAQADAQYBAQAAAQYFAgACAQICAAMCAAAAAQQBAAAAAwIAAAAAAgEAAAACAAIBAgABAAAAAgAAAAABAAAAAAAAAgEAAAIAAAEAAAIBAAIBAAIBAAAAAAIBAAAAAAACAAEBAgECAAABAAACAQIAAQIAAAABAAAEBQACAQACAAQBAAAAAAACAQABAAAAAAEEAwIBAgEEAQACAQIBAAACAwQAAAICAQADAAYDAAIDAgEAAAYBBgoBBAAAAAUKBwAGBQECAgIAAQEEAQAAAgEAAQACAgABBAEBAgIAAwABAAQBAgIDAAIFAgEEAgEAAgABAgECAgABAAAAAQACAAEAAgACAQABAAIAAAECAAIBAAAAAgABAAAAAAAAAgEAAAIBAAAAAAAAAAACAQAAAAACAQAAAAIAAQAAAAIAAAEAAQIBAAAAAAAAAgECAQIAAQAAAgAAAgEAAQIDAQQABAEDBAEAAAAGBQABBAIFBAAAAwIAAgIDAAIAAAECAQECAgEAAgIBAgMEAAEBAgEEAgUAAgIGAgIDAAQAAwAEAQAEAwEAAgAABAEBBAMEBwYAAQECAAACAAECAgADAAMEBAEAAAEAAgEBAQYAAgEAAAAFBAIAAwAAAQQAAAAAAAIAAAAAAQACAQAAAgAAAQIAAAAAAAAAAAAAAgABAAAAAAAAAAIBAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAECAQACAQIBAgABAQICAAABAQIBAgAAAAAAAgEBAgEAAAECAAIAAgQDAQACAQIBAAIBAAACAQQFBAABBAIDAQIBBAUCAAAAAQ4LAgECAgACBwICAgoFAAMEAQAEAwIEBQYFAAQFCAMCAAEAAAEABgEBAAAAAgABAQICAgABAQEBBAEEAQICAAUCAQAEAgAAAwACAAABAQAEAAEBAQYCAAMCAAEAAAACAAABAAACAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgECAAEAAAIAAgEAAQICAwECAgMAAgAAAgAAAAEAAAEAAAICAQIAAAQBBQICAQQFAgAAAAQFBAEEAQECBgEBBQQCAAEBAAEACgcCAAIBAAIDAAYBCgECAQEBAAAGAQIBAAAAAgEEAQMABAEDAgYDBAADBAUGAwAAAAAEBQICAQAEAwECBAAABQQAAwACAgMEAgECAQEAAAAAAAEAAgQAAwABAgIAAAAAAQIAAAABAgAAAQIAAAAAAAAAAAAAAQIAAAABAgAAAAABAgAAAAECAAAAAAECAAAAAAABAAIAAAECAAAAAQIAAAEEAAMAAwQAAgEAAgMCAAMEAAECAAQAAAEAAQIAAgEDAgIAAgMBBAECAQACAgMAAQQCAgEBBAMCAAMCAQEABAAAAgMCBAUCAgQABAACAQECAQIAAAIFBAYFAAAEAQAABAcCAgEEBQAEAwQBAAIAAQMAAgYBAAEAAQAEAAMEAQIDAgAAAAACAAAAAAECAQEBBAIBAgMCAQIAAgAAAAECAQIAAQIBAgAAAQACAAAAAQACAAAAAQIAAAABAAIAAAABAgAAAAEAAgAAAAECAAAAAQIAAAECAgEAAAEAAAAAAgAAAAEAAAECAAAAAgEAAQICAwIAAgQFAAQDAgEAAQQAAQQDAQIAAgIDAgEEAwICAQMABgEBAgIBAAECAAMEAgEBAgAAAgMEBAQDAQYBAAIABQIBAgEEBAECAQEBAgECAQIABAUBAAACAAIBAgMAAQEGAAQFAAQDBAEDAgQBAQIDBAIAAQAAAAIAAgIDAQEEAAEAAAICAQIBAAABAgAAAQACAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgABAgAAAAADAAQCAAMCAgEAAAABAgEABAMCAQIBAAECAgEBBgMBBgEBAgEAAgMAAgIBAgECAAABAgQDAAMCAgMABAEEAQAAAgEAAQAEAQAGBwQGAAIDCAUEAgEDAgABBgEDBgEEBQQBAQEIAwAAAwIAAQIAAAIBAAICAwACBAUFCAEEAwMEAQABBAABBgEAAAIBAgIBAAMBBAEBBAAAAgEAAAABAAIAAAAAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAIAAQIBAgAAAAACAAEAAAECAgABAAEAAgIBAAMAAAIAAAEBBAQBAAECAQAEAAEBAAABAgQFAgAEAQABAgABAAACAAAAAAABBAAFBAIBAgEBBAIDAAoDBAACAAMIAwMEAQMGAgUEAAEAAAACAwQBAAAAAAQDAAAAAAEGAAAAAAEBAAIDBAEBBAIDAQICAAABAAIBBAACAwIBAAAAAgECAAEBAAAAAQQAAQACAAABAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAAAAAAAAAABAgAAAAEAAgAEAQEBAgAAAgEAAAEABAMCAQAEAQECAQAAAQIAAQABAgQAAgMAAAAAAgEAAAAAAgACAAIAAwACBAEHAgIABAUABAEECgkEAgMBBAIBAAIDAgIBAQEGAQIDAgIBAgEAAgAAAAABAgABAQYBAAQDAAMCAgEAAgACAQECAAABAgEAAgIAAQAAAAACAAABBAIFAQAAAAACAQACAAEAAAIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAAAAQIAAAECAAACAQAAAAECAAECAgACAQEBAAIAAQICAwIBAgABAQYBBQQBAgACAAECAAIBAwQBAAIAAAMCAAYBAAEAAAIBAgEGAQcCAAQBAgEBAAQIBQQEAwEEBQYBAgACAwEGAwAAAgABAgABAgECAAIFAgICAwIAAAACAAMCAQACAQIAAAABAgECAQEAAgACAQECAAIBAAIEAwEEAgMBAQICAAACAQABAAIAAQACAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQAAAAACAAECAAAAAAEAAAIBAAAAAAACAgABAQMCAgACAAIBAAACAQADAAIDAAQCAwIEAAUCBAMCAAAAAAEAAgEEAAEBAAQDAgACAQYFAQQAAAICAwMCBAoJAgQBAAADAgEABAAFBgECAQIEAwAFBgAAAQIBAAADBAAAAgAAAAACAQADAgUEAAACAQICAQIDBAABAAICAwAAAgABAgACAQIDAgAAAAAAAAAAAAAAAQACAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAAAAAABAgAAAAEAAAAAAAACAAEEAQEBAgIAAQIBAQQAAQIBBAABAQEBBAMABgECAwQAAAEDAgIBBAABAgAAAAACAQIBAgEBBAEAAgACAwQAAgYFCwQMCAsCAQQBBAUCAQEGAwQAAQQDAAgHAgMEAQACAAABAAEEAwQAAAACAwQDAAADAQIBBAABBAIDAAIAAgEAAgAAAAECAQAAAAECAAEABAAAAgEAAQIAAAAAAAAAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAAAAAAACAAABAAAAAAECAgABAAIDBAAAAAIDAAECAAEEAQQDAQQCBQMEAAAEAQMEAAAAAgABAAIAAgUIAwACAQQDAgAGAgkHBA4EBwMBBAECAQIDAQICAgEABAEBAAABBAEABAMAAgEDBgABAgMEAgABAQACAAMCAwEEAAACAAABBAIBAAABAAIAAQAAAAAAAAIAAwICAgAAAAEAAQACAQAAAAACAQIAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAABAgAAAAAAAAEBAgACAQAAAgAAAAECAQIBAQICAgEBAAACAwICAAADAgIBAgADAQAAAQQAAgECAQACAgAAAAAAAAIBAQIAAAEEAQIBAgUEDAIJAAIDAgMIAQEBAAIAAAEAAgADBAIBAQIEAQABAgECAgMCAQQCAwABAgMCAAADAgAAAAIBAAICAAIBAAMAAgIAAQIAAAAAAgMBAAICAgMAAgECAQIAAAAAAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAABAAIBAgECAgABAAACAQIBAAACAQACAAABAAABAAICAwAAAgAAAQIAAAECAAAAAQEBAgACAwIAAAIAAgABBgEBAAEAAQYDAwYAAgECAAAABwwGAgcBBAEAAwQBAgABAQAEAQEAAgEEAAABAAACAQACAQIBAAEEAgEAAQIAAQACAQAAAQAAAAAEAgEAAAAEAQEBAAACAAABAAQBAwIAAAIDAAIAAgECAQIAAAABAgECAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAAIBAAIAAQIBAgAAAAAAAgIBAQIBAgECAQAEAwABAAACAQACAAMEAwIABAEBAgECAAMABAEBAgIBAQIAAAAABAAAAgEAAQAAAAAHCAEEAgECAgMFBgYEBQAAAgAAAAEEAAMAAAQBAAEBAAQBAgECAQECAAAEAQMAAAQBAQQDAgIAAAADAAIAAQAAAgACAwQBAgIAAwEAAgACAAAAAgEAAAABAAEAAgAAAAAAAgAAAQIAAAECAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAQIAAAECAQIAAAIBAAAAAAIBAAIBAQACAAADAgIBBAEAAwQBAAAAAQQCAQEEBQQAAQAAAgEABAUCAAIAAgEAAgMCAAACAgMCAwcMAwQAAgICBQMACgEAAQECBAADAQIAAQACAAICAQMCBAEAAgMBBAECAAABAQACAAABAgAABAECAwMCAAIDAAQBAgIAAAMCAAAAAAACAAAAAAECAAIAAQABAAACAAAAAAABAAACAAECAAECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAABAgECAAAAAQIAAQIAAAEAAgADAAQBAAEEAAABAQIBBAEAAgABAAACAAEAAAIBAAACAgECBQIAAAICAQEAAAIAAQICAQIACwoAAQICCAMBBQMOBAUBAQAEAgUCAQICAQAAAgIDAAAEAAECAQUIAQIBAQECAAACAAEAAAAAAgABBQQBBAABAQYABQgDAQAAAAIAAAAAAgAAAAEEAAEBAgECAgMAAgABAAACAAEAAgECAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAAAAAAIBAgAAAQAAAAACAQAAAAIAAQIAAAABAQAEAAABAQIAAgABAgABAAQBAAECAQIBAgACBQIAAQQDAgIBAAIAAAECAAIAAQIJCgEBAAQEAQAFAQwCAQMCAQMEAAABCAMBAgMCAQIAAAAEAwECAQAEAQIDBAECAQACAQECAQIEAQMCAAEABAEBAgIFBAECAwACAgAAAQIAAgEBAAIAAAICAQAAAAAAAAAAAAEAAgABAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAABAAACAAAAAAEAAQICAgEAAgEBBAEAAQQBAAABAgEAAgABAgABAgEAAAAAAAAAAAIBAgEBAgAAAAIDAgQBAgEAAgEBBAMEAQACAgADBAADCgEFBAMEAQEEAgEGBQACAwIDBAIAAQACAwIAAwYBAAAAAAICAQADAQQAAAACAAIBAAMCAgADBAAAAQIBAwIABAEAAAAAAAAAAAIBAgAAAAAAAAAAAAECAAAAAAAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAABAgAAAQIAAgEAAAABAAIAAQQCAwICAQEAAAAAAAAAAQIAAQICAwAAAgABAgMEAAACBQIAAAEABAMCAgAAAAECAgEEAQAABAUCAQQBAgEEBQIGAQUEAQAGAwIBAAIBBAMAAgEAAAAAAAIAAAABAAQDAgEAAAIBAQQBAgEEAwICAQIAAwACAQICAAEBAgABAAEAAgIBAAABAAAAAgIAAQICAQABAAIBAgEAAgABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAAAAAIBAAACAAAAAAACAQECAgMEAgEAAQAAAgADAgECAAIBAAIBAgEAAQMGAAEAAAAABAAFAgACAQEEAwICAgMCAAMGAAEEAwAEAwIBBgMGAwIHAAwHBAUAAQYBAQACBQQCAQIAAAMCAAIBAgIBAgAFBAMGAQIDAgEBAgABBAEDAgQCAAABAQICAQACAwAAAgIDAAECAAEAAAIAAgMBAgQAAAAAAQAAAAIAAAABAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAAAAAAAAAAAAAABAgECAAABAAIBAgEAAgECAQIAAAAAAAAAAAABAAACAQIAAQAAAgAABQYBAgIBAQACAQAEAQAAAAAAAQIAAgQAAQAAAQcGDAcEBQAAAgAAAwgJBAIBAgECAgMEAQECAAMGAAUCAgQBAQEAAAEAAgABAAIABAABAAAAAAECAQIDBAECAgMAAgEAAwIAAAIAAAECAAAAAAABAgAAAAIAAAAAAQIBAgEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAQAAAgAAAAECAQIAAQAAAgACAQEAAgABAgECAQIAAgEAAQAAAgAAAAIBAQEGAAEAAAABBAAFBAABBAABAQEAAAQAAAABAgAAAQAEBgECBQIFAwgEAwQBBAMDBgAAAQACAAEAAAAEAwIAAQIEBQQABQEIAgMCAAUEAAAAAQAAAAQABAUAAQABAAIAAgECAQIAAQIBAQACAAECAAAAAAAAAgEAAAIAAQIAAQACAAECAAAAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAACAAAAAAABAgAAAQAAAgAAAAABAgAAAgEAAgMCAAICAQMAAgEAAAACAAAAAQIAAAAAAAEEAgUCAQIAAgABAQAAAgABBAECAQEEAQIEAgEAAAUBAAEKAQICAAMCAAIBAAAAAgMGBQIEAQECAgIDAAEAAQYBAwQAAQQBAwQAAQIAAgIBAQECAAEAAgECAQIDAgACAAEAAQQBAAAAAAACAQACAAEAAgACAwIAAAEAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAAAAAQACAQIAAQIAAQAEAgEDAAAAAAQCBQICAQIBAAEGAwIDAgECAAABAgAAAAECAQQAAQAAAAECAAECAAEABAMBBAECAAAAAQQAAgQDAAQABQEBBQoAAAQBAAABAAEAAgECAgAFAgQAAwYBAQYDAwIABAMAAAAAAAIBAgABAgECBAMAAAABAgEAAgECAQIBAgIDAAIBAgABAAIDAgICAAMAAgAAAgEAAAAAAAAAAQIBAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAAAAAAECAAEAAgICAQEBAQIEAAADAgACAAADAAIAAQACAgEAAQIEAQABAwAEAAAAAAACAwIBAgEAAgACAwAEAQACAwQABwgBBAQDBAMBAAEBAgYDAAICAQEAAgEAAwYBAAEABAECAgEDBgEBAAACAwYDAgECAAEAAAIBAgIDAAACAQACAAEAAQYBAgAAAQMCBAAAAwICAQIDAgAAAQECAgABAAIBAAACAAECAAABAgAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAgABAAIAAAABAgACAQAAAAAAAgIBAQIABQIGAQADAgABAAIAAgEAAgABAAAAAgEAAQQBAgEAAgUCAgAAAAECAwYBAAQFBAAJCAQBAgMEAAcEAwIEBAUAAAIDAgAEAQAAAQIBAQQAAQIAAQABBAABBAEBAgEAAgEAAgUCAgEEAQABAgQBAQACAQECAgACAAABAgIDAgEBAgAAAAQDAAEAAgECAAAAAAAAAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAQIAAAECAQIAAgEAAwIAAgQBAAADCAMFAgICAQABAQIAAgACAAABAQAAAAACAgEDBAAABAAAAQMAAQQAAwQBAgACAQAAAAECAgIAAQABAQAFBQoIAAIAAQIBAAICAAADAAACAAECAQICAwECAgECAQABAgABAgAAAQAAAAQBAQACAAACAQIBAAIAAAAAAAICAQADAQQBAgECAAAAAAAAAAAAAQAAAgAAAAAAAQIBAgABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAAAAAACAAABAgAAAQQAAQECAAACAgEBAAICAAADAQQAAQAAAgADAgABAgABAAAABAAAAQAAAAACAAECAQMAAAQAAgECAQABAAICBAUEAgMCAgcCAgcTEgoGAAIAAQEEAQACBAEDAAQBAwACAAIBAAIDBAEBAgAAAAIDBAABAQIAAAEAAgAAAgAAAQIAAQIBAAEAAgICAQADAgIBAAIAAQAABAEAAQACAAABAgAAAAECAQIBAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAAIAAQICAAABAgAAAAAAAQACAAACAgEDAQIAAQQBBAMAAwIAAAQDAAICAQAAAAABAgIEAwIDAQAAAgAAAAECAAABAgIIBwACAAIDAQIECRcUCgQABAUABAAAAAEEAAMABAEFBAQBAQAEAwACAQEEAwIABAUEAQAAAAAAAgEAAgMEAgMCAQIBAgABAAAAAAACAQACAwACAQACAAIBAAAAAgABAAIBAAAAAgAAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAECAgABAAIAAAEAAgAAAAEAAAQEAAUBAAIBAgAAAQABAgACAQACAgMAAQICAQACAQYDAwACAAECAAACAwIBAgIBAAgDAQAAAgICBQoREQgSAAEAAAIEAQMEAwICAQAAAwYBAgMCAgABAgAAAQIAAQACAwIAAgMCBAEAAAEAAgECAgIABQAAAAIBAQIEAwAAAgAAAAEDAgICAQAAAAAAAAIBAAAAAgABAAIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQAAAAIAAAABAgAAAQIAAgABAQIAAQACAAAAAAQBAAAAAAABAQIBAAQBAAAAAgAAAQEAAgYDAAACBQIEBQIAAAECAAIBAQIAAgAAAAACAAECAQYDDBUDAxACAAEEAQAAAQICBAUEAwEBBgEAAQAAAgEGAQAAAQACAQAAAAIAAAABAAQDAAAEAwAEBAMDAAMEAAIAAQIBAQQCAwICAwABBAABAQIAAgEAAAAAAAIBAAIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAAAAAAAAAAAAAECAQAEAAEAAgAAAQABAAAAAAACAAIBAAEAAQQAAAAAAQICAAEBAAACAAEEAAEBBgEBAgEBAgEABAMAAgACAAABAAYAAQABAgQGExAJAAIAAAABBAECAQYDBwoFAgICAAMFAgYBAgECAQACAQICAwQBAQEGAAMAAQQAAQQAAQQDAQIDAAAEAQACAQAAAgABBAEAAAABAgEAAgAAAgEBAgAAAQIAAAECAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAAAAQAAAgABAgAAAAACAAABAQICAQAAAQEAAgIBAgAAAwQCAAABAAABAgABAgEBBAIAAAAAAQIAAQIBAQABAgAAAgAAAAAAAQQBBgEEBQAACgAPBgoJAQECBAMAAgAAAAEDBgIAAAEAAQMACAMCAwIAAAACAQAABAECBQIGAQMBBAIDBgEBAAMCAgEAAQACAAEAAgECBAABAQQAAAEBBAABAAABAgIBAAAAAQIBAgAAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAAACAAABAAIBAAIAAAAAAAEAAgABAgEAAAQAAAEBAAICAAAAAQEAAQACBAADAgAAAAIEAQADBAADAAABAAAAAAIBAgIBAgMCAgACAAIEBQEKCQELEAEDAAABBAABAgECAwICBgcCAQICAQMEAQIAAQAAAAIBAQYDAQQCAwIBBAMCAQIBAgIFAQQCAAEAAgEAAAAEAwAAAgAAAQIAAQAEAAEAAAAAAAIBAAAAAQIAAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAAAAAABAAIAAAABAAICAwACAAACAQABAAECAAIBAgABAAQAAwIAAAABAgEEAAMEAAABAAIEBQACAgEFBAAAAQACAgADAgAEAwIGAwAEAwQBBgQVChcOCAQEAwEGAwABAgIBBgUEAwIDBAECBgcAAgADBAECAQABBAMAAAICAwACAgMCBAECAQMCBAABAQAAAgEAAAACAAABAQICAQAAAQIAAAACAAAAAAAAAQIAAAECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQAAAgABAAIAAAABAAIAAQAAAgACAQAAAAIDAgIBAAAAAwQBBAEBAQICAAIAAAABAgABBAMBBgADAgMCAgEAAgADAAQBBAcEAgAAAgAAAAgFAAIAAREOFwEUDAACAQEAAAIAAQACAQAEAQIABQwBBwQBAAECAgMGAAMBAAIDBgAHBAAGAwAEBQQDAgYBAAMDBgEAAAAAAQQAAQAAAgAAAAAAAQIAAQACAAEAAAACAQAAAgECAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAABAAIAAAEAAAACAAAAAQIAAAEEAwACAAACBQACAAIBAAIAAAEAAQQABAEBAgMEAAIDAAAABAEAAQEEAAEAAgEBBAMEBQIEAgAAAAACAgADBgIVCgEXDR4MAAAEAAUEAQABAAACAwQAAgMACAMDBAMCAgABAQQAAAEEAwIBAgUEAgMCAQIBAgAGBQAAAAECAQICAgMAAgABAgIBAgECAAABAQQAAQECAAAAAAAAAAAAAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAAAAAAAAAAAAAECAAABAgAAAAECAAABAgAAAQABAgICAAEAAAECAgACAAEDAgAABAMCAAMBBAAAAAIEAQMAAQIAAQAEAQECAAAMCQgDBgUGAiEgCREREhAAAwQICQQDBAMCAgEAAQIGBwICAQMEAAQCBQMCBgEAAgEEAQEBAAAEBQICAAEBAAQFAAAGAQABAAQAAQACAAACAAMEAAEBAAACAgIBAAMAAAIAAAAAAQACAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAAIAAAECAAAAAAECAAABAgACAwECAAAABAIGAgUHAgACBQICAgABAgECAQMIBQIEAAABAQUGAgIDAAYDAAEAAAAAAAIFBAMEAAYDBAQGCQgPERoACxMCGgACAAIBAAMABAEEAQMCAAABAgIBAgIBBAEFAAQABQgDAgIAAAEEAQECAQIDAAIAAQEAAgIEBQACAQAAAgACAAADAQAEAQIAAAABAgABAgAAAQIAAAECAAECAQIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAAAAQAAAgAAAAABAAACAQAAAgEAAQICAAABBgQDAgUBAAACAQICAAMCAgEBAAQAAgIDAgECBQIBCAUEAwIAAAEAAwICAAMCBAAABwwDDAQFAx0GEgAHFwAeAAQBAwYJCAEAAQIAAgIBAwQGBwQBAgADAgACAAEBBAEBBAIHAgICAwACAQIBAAQFBAEBAgQBAAEBAgYDAAECAAACAQABAgAAAQAAAAAAAgECAQAAAgAAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAAAAAABAgAAAQIAAgEBAgAEBQIBAAACAAECAAECAAIAAAIDAAEEAAMEAAIBAAAAAAAEBQAAAAYAAwEAAgMBBAAAAwIEAwQHDgAEAgAFIRIIAg0HAhACAQECAgAAAAEAAgUEAAABBgEDBAIDBAMCAAABAQAEAgEAAAEAAgECAAECAgMDCAEBAAACAAAAAQICAQAAAQECBAABAAQBAQAAAQABAgAAAgAAAAAAAQACAQIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAABAAIAAAECAAIBAAIBAgABAQQAAQMBAAIEAAACAAQFAAICAAMAAAIBBAcBCAIDAQIAAgUGAAIDAQIBBAAAAwQBAQICAAUKAgYBAAUZEgMEBwEFCgIBAQIBBgADAwYDAgICAwIEBwAEAgEAAQICAwECAAICAAADAgEEAQAAAQICAQADBAECAAECAgIFAAAAAAABAgACAgEAAgEAAAAAAQACAAAAAAAAAQACAAECAQACAAABAAIAAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQAAAAIAAAECAAAAAAEDBgICAQABAgIBAwMCAQQEAQIAAQACAQQBAwMIAAEBAAAEAAABAAACAQQDAgABAQICAQACAgEDAAgBBwgACgMECwsMBQIHAgMEAAABBAEABAEBAgMEAAECAAIDAgEEAwIBAAIBAAACAAQDAAEAAgAABAMAAQAGAAMCAAECAQEAAAAAAAICAQACAQMCAgEAAAQDAAIBAgABAAAAAAACAAABAgECAAEAAgAAAQAAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAAAAAABAgECAQACAAAAAgABAAAAAAEAAAEAAgQBAQQDBAEAAAEAAQQAAQQCAQIDBAMCAAADBAIBAgEAAgEDAgICAwAFCAIAAwQIAAQPAQABBgkAAQIAAQACBAUEAQECAAACAwICBQgABQQAAAUEAgECAAABAgABAQIAAAYFAQgDAAEIAwAAAQIBAAEBBAAAAgEABAEDAgEBAgAAAAQBAAAAAAAAAAAAAQAAAAIAAAECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAACAAAAAQIAAAEAAAACBAUCAQAEAQEAAgMCBAECAgMAAAACAAADAgMCBgUCAgQDAgIAAwABAAEGAQAAAQQAAQMCAgMEAwMGAgQDAQwBBA0BAwMKAwYLAwAEAAUEAAABAgMIAwMCAQQFCgMAAQQFAAECBAABBAEDAgEAAgEEAgUEAAABAQQAAwQAAQIAAQAEAwQBAAAAAwQAAQAAAgIBAAIBBAEDAgAAAQACAAAAAAECAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAAEAAgACAQAAAgEBAAQAAQECAAIAAQICAQECAAAAAgMCAAABAgEAAAAEAQEABAADBgEBAAEBBgECAwAGAwIFAgAAAAIAAAMECA8GCgAEEQYJAQgBCAsFAgACBwAEAgMEAQICBQQCAQMGAAEBAQMIAAECAgUCAQIBAAQAAAIBAAABBAMCAwICAQIDBAAAAAECAwICAAEAAQIAAgACAAAAAAIBAAEAAQIAAAAAAAABAgECAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAABAgACAQAAAAAAAAAAAAIAAAABAgMEAgABAgMEBQAEAgEAAAAEAgMBAQIBBAEBAAoJAgECBAMCAQgFAQEAAAIAAAAAAwQGCwoCAgENBgkCAgIIAwcEBwYBAAADBAICAwIDBgMAAAQBAAIFAAgBAwIDAgAAAAIDBgEAAAIBAAEAAQQHCAECAwACAgABAAEAAAQAAAABAAIAAAECAgAAAQAAAAECAQIAAQAAAAIBAgECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAAAAAAAAAECAAABAgACAwICAQAAAAIAAAECAQACAQAEAAABAgQBAQABAwQCAQEAAgAEAQAEBwoHAQICAwIBAAIEAwADBgIHDAEDAgkCBQAABAEMDQYHBgEAAQMGAAACAwQFAgAEAwICAQEEAgEDAgMCBAMAAgMCBAAFAgIBAAIBAgMCAgABAgECAgEBAgAAAgMCAgEAAgEAAAAAAAACAwAAAgECAQACAAAAAAAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAAEAAAAAAgEAAAACAgEAAAECAgMCBAADCAMBAQICAwIAAAIAAAADBAEBBAIDAAIDBAACAAMEAQADAAYFAgECAAABAgEIAQcIAwICDwYDBgUGDQgCAgABAQAEAgAAAwQFAgQBAAIDAgIAAQACAwEGAQICAwECAQAAAgEAAAABBAAAAAACAQIAAQEAAgAAAAABAQIAAAACAQQAAQEAAgAAAQAAAgECAAAAAAEAAgECAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAQACAAABAgAAAAABAAAAAAICAwAAAAQAAAEEAQIAAQAAAQIAAAABAgMEBgUCAQEEAgcEAgACBQIEAAMEAAEDAQIEAwQBAQwDBwIDCAYVCAAAAQYRAA4DDgsEAQAEAQABAgAAAgABAgMCAQQAAwAAAAICAAMCAwIAAQIAAAEEAwYBAQAGAQABAgIBAQEAAgAAAQMCAAACAgECAAECAAECAQAAAgAAAAEAAAAAAgABAgEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQIAAAEAAAIBAAICAAEAAQAAAgECAAECAAQBAAABAAIAAQAAAQYBAQAGBQEKAwEFBgAAAwQCAAAAAQQAAwIAAgEFAAgFBgMCCgMDAQUIBA0AAgYBBA0ABAEIBwICAAMABAABAgADAgEEAwQBAAQDAgIFAAYBAQIBAAABAgAAAQIABgcEAQQBAAIBAAIBAQIAAAADAAAABAEBAgABAAAAAgAAAAIAAQAAAgAAAAAAAAABAgABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAgAAAQIAAAAAAAIAAAABAgECAAEBAAIBAQQCAQIAAwEEAAAAAgACAQABAAIBAAIEAQMCAAACAQQBAwIAAgIBAAACBAkABAIEBQYABAkBAQgBBQEACAUGBQkGAAEAAgIAAwAEAAMCBAEAAQQDBAMBAgIDAgABBAEAAAEABAECAQACAQIBAAIAAAEAAAIAAAAAAAICAwEBAgEEAAABAAEBAgAABAEBAgIAAAABAgAAAAEAAgABAgAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAABAAIAAQIAAAAAAAIAAQIBAgABAgEAAgECAQIBAQQAAgMAAgECAgABAQICAwICAwQDBgECAwgFAQAFBgIBBAIDBgEBAgMCDAIHAwECAAkACgMBAwAKCQQIGQ4AAQYBAQEAAgACAQACAgMEBQQBAAABBgMDCgcCAAACAAAAAAACAwQDBAcEAAQDAAIBAAAAAgIBAgAAAwIAAQAEAQAAAAABAQIBAAIAAgAAAAIBAAEAAgABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIAAAAAAAIAAAAAAQIAAQAAAgACAQMCAgAEAAEBAQQAAAEBBgABAAIFAAEGAgECAgEBAwECBAEABgEDBgEIAwEIAgcDAAACCwIIAAcAAgYDARAdDAACBgUAAwQBBQYAAAACAQIDBAAAAQIAAwEIAAEAAAEEAQABAgIBAAAAAQIAAQACAAAAAAABAgECAgAAAwIAAQAAAgIAAQAAAQECAgIBAgEAAQIBAgAAAQIBAgABAAIAAAABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAQIAAAACAQAAAgABAAAAAgABBAEDAAACAgAEAwIAAwIAAAEEAAACAQMBAgYABQYDBAMAAQYAAwYEAwcIAgYABwQEAwcCAgEFAAQBAQAABgAHDhEIAAIBBAABAAEDBAMGAwQAAQACAAABBAEBAAACAAEAAAACAQQBAQQDAAQBAAAAAAABAAAAAgABAAIAAAIBAgABAQEEAgEAAAIBAwIEAQAAAQACAQIAAAECAAABAgAAAQACAAAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIAAAAAAgEAAgACAQEAAAIBAAIBAAMGAAEAAAIAAgABAQACAQICAQIAAAUEAAACAgMEAQAAAgAACAcEAwIEBAQNCgcEBQQDAAMBBAMEAwAGAQUOBQABAAICAgEAAgEBAQQBAQQAAAABAgECAAEEAwIDBAEAAQICAAACAAMABAAAAQECAAECAAIDAAACAQIAAAIBAgEBAgEEAQAAAQAAAgAAAAECAAAAAAEAAgABAgABAAIAAAEAAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIBAAAAAgAABAEBAAEABAIDAAEABgABAAMAAgQBAAIBAAAAAwQCAgABAwIBAgQBAAIBAQQDCAQBCQYABAQAChUIAQIAAAUEAQ0MAwMCCgMHAggEBQAAAAIAAAACAQEAAgIFBAACAwADBAEAAAYBAQACAAMEAwYAAQACAQEBBAECAAAAAAAAAAEBAgIBAAIAAAAAAAAAAQABAAIAAAIAAAEAAAICAQABAgAAAQIBAgAAAQACAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQIAAQIAAAAAAAAAAAIBAAAAAgEBAgAAAAICAwIAAAIBAAQBAgMABAEDAgAEAQIBAwEEAgACAwIBAAIGAAMEAAAEBgEMFwQIAA0GAAMGDwYECQYSAxcQAwoRBAMAAgECAQIAAAAAAgMCAAADAAECBQgCAAIDBAEAAAEEAQACBQQBAgMCAAICAAECAQAAAQEEAgEDAAYBAQIAAgMAAAACAwQAAAABAgECAAAAAAAAAAECAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAQIAAQIBAgAAAAIBAQIBAAQAAQEAAAICAAEAAgACAAECAgAAAQAABAUBAAQAAAIDBQYCAAIAAAEEAwAAAA4DAwgCAgYRAAgFDwYMDw4JAgAHDgoFDxQLChMEAQAAAAEAAAIDBAEBAgACAwIBAAECCAIJAgACAQEGAQQBAQABAAAEAwQDBAQFAQIBAAACAgABAQECAgEAAAIAAgABAgABAQIBAAIAAAACAQIBAgEAAAAAAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAQIAAAABAgACAQAAAQIAAAACAQECAgABAAAABgMEAwIAAQIDBgEAAAMCAQIAAgADAgIAAgQBAAADBQQCFgEJBgMOBQsEAgsJBgwPDAUEBQAMAQsGAQoBDwIDAgECAgECAQECAAACAwAABgMDBgYBAgUDAgECAAIAAAAAAQIAAwQAAAIBAAEAAQIBAgICAQABAQIAAgIBAQAEBAMCAwAAAAAAAAAAAAAAAQIAAAECAQIBAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQIAAQIBAgABAgABAAIAAAAAAAAAAAACAAEAAgIAAgMAAQACAAECAwQAAAgHAAIAAAMCAAIABgcGAAMBAggOBQAFAAwDCw4DCQ0ADAEABQQDBggAFxYZIgkLAgMAAAACAAIAAwYBBgEFAAAAAQIKAAkEAAMEAwIAAAABAQQDAgABAgQBAgADAQIBBAAAAgADAAECAAACAAABAgQBAAABAAIAAAAAAQIBAAAAAAECAAAAAQIBAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAQIAAQIAAAAAAQIAAQAAAgABAAICAQACAAAAAgECAwIBAAQBAAMAAgACBAEAAAABAQQAAAQBAwYCAgEDDAYFCAsCAgAHDAAFEREYDA0BAwoEAwYPHicgBQ0AAAABAgECAAAEAQEIBQECAgUBDAIFAwAGBQQDAAAAAgEDBgABAQIBBAIAAwEEAgMEAAABAAABAgEBAgIAAgEAAQAAAgIAAQAEAQECAQIBAAAAAAAAAQIAAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAQIAAAECAAAAAAIAAQIBAAEGAgMAAAAAAAACAwIAAgECAgMAAQEEAAEEAAAAAQIBAgABCAMBBgQKAAsMAwYBAwQFAAkBDAsLDSACDwYJDAwREAEIGQ4ECwAAAAECAAIBAgQFAQIABAEECQYGBwAAAQYAAAEBAgACAQEABAEBAgUGAgEBAAIAAAMEAAEBAgIAAAAAAAACAQEAAwACBAAAAAAAAAAAAAABAgECAQIAAQIBAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAECAQIBAgAAAAECAAAAAAIBBAAAAwIAAAEAAgADAgIABAEAAwYFBAABAgMGAQECBAALBgQCAQIEAAoIEwgCCAcAAAIACQkMDQILHgMTCgsKCgMKDBkAAQgJAgABAQQBAQIAAgADAwQGAQEBCAEHAgQDAAgHBgEAAQEGAAMCAgMCAAIDAgAAAAACAwIAAAIBAAIBAAECAgEAAQAAAQACAgIAAQECAAEAAAIBAgECAQIAAQIAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAAAAAAAAQIAAAECAQIBAgICAQMCBAEBAAACAQIAAAIBAAEABgMEAQIBAwYAAwEEAgsECAABAggHDg4PCRIFAgMDCAcABwAJDhMiDQ0KBwgAEAIQKQ4DAAMAAgAABwQBBAAAAAAFBgIAAwYAAAMEAwABCgUAAgEAAQAEAQAAAQQAAQEBBgMAAAQBAQACAgABAAAAAAEGAQEAAAACAwACAAAAAAEBBAAAAAABAgECAQIAAQIAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAECAQIBAgAAAAACAAEAAAIAAgEDAgQBAQABBAIDAgIAAQIDAAQBAgACAAEDBAIBBQIGAwcGBgABBgIKAAAHBAIDBgsKBQADCQIIExoNBAAHAAEaAAYlCA4FAAIBAgAHBgIBAAIAAQMGAAMCBgEBAQICAgcGAQACAAEBAAIAAAIDAgIBAQACAQQBAAACAwQBAAAAAAAABAMBBAAAAQIBAwQBAAIAAQAAAAAAAAIBAgECAQIAAQIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAECAQIAAQIAAAAAAAQAAQAAAQACAgEDBAEEAwACAAACBAUCAgMEAQACAQMCBAAFAQgABQAABgIBDAYJCgcBDg8OCQQBBQMDBgkJGAUICQcFChQEDx8GEggAAQIAAAEGAAUAAgIAAQAAAQgBAQECAgICAwMEAQACAAEAAQIAAAAABAUCAgEAAAABBAEBCAcAAgIBAAIAAwACAQECAgIDAAIAAQIAAAAAAAAAAQIBAgECAQIAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAAECAAAAAAACAAACAAMEAAABAQQBAAEBAgIBBAABAAIAAQACAAECAwACAgIDBAABAQICAQQUABMKBw4FAwwBAwEDAQACDQEIDAQPAgsUBgIRHxYJGgIDAgICAAIAAwYFAQQBAQQABgMFBgECAQIABQIEAwIAAgMAAAIBBAECAQACAwIDAgAEAwIAAAAAAAIBAQQAAQAAAQIAAAQBAQECAAIBAAAAAQACAAAAAAAAAQIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAECAQIBAgAAAAABAgAAAAQAAgABAQIAAgABAQECAAEGAQEAAwICAAQDAAMKCwQKAQIAAQAFAgQHChQBDwUKDAsCCAAAFxAGAhMBAwYGBA0ODRQCABMNDBskBAMCBAACAwIAAAECAQQFAgICAAMABAEDAQYBAQoHAQIEAwAEAwACAgEBAgEAAgECAAACAAMEAQACAAEBAgIBAAAAAQIEAQEAAAAAAgQDAQECAAABAgAAAQIAAQACAAABAAIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAECAQIAAAAAAAIAAQAAAQYAAQIAAAQDAQIFBgABAQICAQIFBgAAAQECAQYFAgQEAQMEAQEAAgcGFgQVCAEBFAcIAwElHA4EGQILCgEMDxgTDAIBEQAEFSAEAgADAgYDBwgDBAQDBAUBBgEBBAMCAwABCAMGBAkAAQQBAAIAAQICAQAAAQAEAAECAQACAwAEAAMEAgEFAAQAAgEAAQACAQAEAgABAAABAAECAQIAAAAAAQIAAAEAAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAECAAAAAAABAgAAAgECAAECAAQFBAIAAgMDAgEAAgIBAQICAAECAAABAAADAAoDAAYJBAIDBgABAgUiBxcKBAcaBwgACSEUDAYRAwUDCgwJGhcKAwkPCAIFDgwEAAcCBgAHBgAAAgEBAQICAAECAwQCAQAAAQYFAAQFAAICBQQEAQIBBAUCBAMCAQAAAAECAAIBAgABBAUAAAICAQAAAQQAAgABAAEAAAAAAAECAAABAgAAAQIAAAABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAECAQIBAAIBAAIAAgEAAgABAgICBAMBAwEEAAQBAwIBAgIAAgEAAAECAwAEBgkGBg0GAgMBBAAWEQoOFwoKFxIMBAcBExAFAwQNCBUKFA0eCQkFBw8WERwNDAgFAwAGAQECAAEAAAAAAgIAAQEBBAQBAgUBBgUIAwAFBAIDAgQAAQACAQEEAQIBAQAAAgIBAAAAAQACAAACAAEAAAECBAAAAwABAAACAAEAAgAAAAABAgAAAQACAAAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAECAQIAAAAAAQIAAAICAAEBBgABAQMCCAABAwEAAgAABAECBQAABAAAAAQBAAMIDQIGAgUCBCAZABITChIjJAkBBgQLAwMLDBUOHRgOBwYYEQ0PCSwfJA0CAAEIBQIBAAACAQAAAQICBAMAAAACAAECAwACAwQBBAMCAQACAwQBAgECAQIBAgIBAgAABQIEAQAAAAEEAwICAQAAAAIBAAAAAgABAQACAAAAAQIBAgABAAIAAAEAAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgECAAAAAAAAAAACAgAAAgMEAQUAAAYGAwEDAAIBAAIGAQADBAECAAMBAgQCBQYBDQwCAAUODgkJCgAHFCk0BwkQAyccCRESEQMRKAQDDSYdCQkDGAcUAQEBAAACAQAGBwQCAAABBAMCAwQEAQECAQECAgABAAEIBQQFAAAAAQQBAQIEAQIDAQICBAADAAECAAAAAAAAAQACAAACAQMCAQIEAQAAAAACAQAAAQIBAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAAAAAAAAAEAAgIBAAIBAgIDAgEBAgAAAgAAAQACAQIBBAEEAwQGBQMEAgcCAAYHCBAXAgQAAgIECBMMAg8eGwYgERwTJzQhFQAEAQIUCAARDhcBBwYSAgYAAAMCAQICAAIDBAIBAAEGAwAAAAEABAMEAQQBAAEBAgEGAwQDAQAEAwABAAYDAgMCBAAAAAAAAwAAAAAAAAQDAAAEAQABAAMACAEBAgIBAAAAAAAAAQIBAgAAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgECAAEAAgIBAAAAAAIBAQQAAAADAAIGAwABBAIAAQMAAAQEAAEAAwIEBwQDBgMCCgcAAQIUDwoJEQoKCxoLDxoCEhkHHh0hBAwBAhgAEh8EEQEEEAILCgUEAAACAwYDAgQFAgMCBAIDAQIEAwMEAwICAgIFAgEEBQQAAAEBBgEAAgAFBAAAAAAAAgEABAIFAAMCAgAAAAADCAAAAQEAAQAEAwQAAQAAAAIDAgECAAABAAACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAgABAgAAAAAAAQIAAAIBAgQCAQMHCgYFAgQFAAIAAAUBBAIAAQQABQAIBwQCAQQABAEDAhgTCwgNDA4bGggpMA0YHQQGER0GGAEFCAwQHwAJAQAqFQ8BAAIAAgABAAAEAQEABQgAAQIBAAQCAwADAgIAAgMCAgEBAgEAAAACAAECAgEAAgEEAQEAAAMCAgACAgACAQEDAgIAAAABAgABBgUBAgAAAAAAAAABAgABAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQIAAAAAAAAAAAAAAAICAAABAQQAAQQCAAMBAAICAQMAAAQCAAMDBgoPBAEEAQgAAwQBBg4dCAcUBB0QFiEuBwAnGAETAQsqEwsIBBgdAgUHBywPBBsMCQIBAAIBAgABAAEAAgQDAgABAgIGCQICAQIBAQACAAEEAwEEAQECAAEEAAEEAQACAQECAAECBAIBAwIAAAEEAwAAAAIAAAIAAwECAQAAAgAAAAABAAIBAAACAAABAAIAAAEAAgAAAAEAAgAAAQACAAAAAQACAAABAAIAAAABAAIAAAABAgECAAAAAAAAAQQAAAAAAAAAAwECBAAAAgIBAQABCAUCAwAGAAAAAAAAAwMEAQgBAQAHDgIMBh0KAw4IFRU2JRgIDSEmCwcAAzArAw4HEh0GAwELDgIEJxAKAQQBBAMCAAIAAQEAAgACAwIAAAABCgcAAQQBAAECAgcCBgADAQQBAAEEAAEAAAIAAQIAAAACAAECAQECAgEAAAQAAQEABAMBAgECAQIBAgAAAAAAAQACAAECAAAAAQACAAABAAIAAAABAAIAAAEAAgAAAAEAAgAAAQAAAgAAAQACAAABAgABAAIAAAAAAAABAgICAQADAQIGAgEBAgAAAQACAAEAAgIAAwIAAAUDCgIABgcBCAsMBAEIDw4PCAQCDxwRBhofFzIbCQQIAAUSCQ8OEQQCAwsACgILBwwBBgEAAAMGAAEAAAAAAgABAQQFAAYAAwIBAQYBAQAIDQQEAAEAAAAAAQQAAQAEAQIAAAABAQACAgABAAACAwACAAAAAQICAAAAAQECAgABAQIAAAECAAECAAEAAgAAAAEAAgAAAQACAAAAAQIAAAABAAIAAAABAgAAAAABAgAAAAECAAABAAIAAQIAAAAAAQQBAAIAAwEAAgoAAQEBAgAAAgUGAAAAAQADBgMAAAUKAQEIBwYIBwIGBQgPHBsNHAAEDBUMGi0TOCMDAhQdDgwDFRAFAQUACwMMBAENBgQBAAADAAQCAQIDBgUEAQEEBQEKAQMAAgIDAgACAAIFAAICAgMAAgEBBAADBgADAAAAAAACAAEAAQACAAAAAgAAAAECAAEAAgADAgIBAQACAAEAAgECAAECAAABAAIAAAABAgAAAAECAAAAAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAACAAIBAAEBAwYKAgEDAwEEAAQEBQEDAAIAAgAEAwECBgALBAgDAAwDDgYPAQUKDQcMAAoMAQ0cLQAgGQMCDB0MChYlDggRAwMJCRgECBEFAgMEAQACAQIABAUIBQYHAgIDAgIBAwQCAQABAAIAAAECAgMCAAAAAQAAAAIEAQECAQAAAQQBAAAAAAIAAAIAAQEAAAACAAEAAAAAAAABAgABAgAAAAECAAEAAgAAAQIAAAAAAAAAAAAAAAAAAAAAAAIBAAACAAEAAAIAAQAAAgAAAQAAAgEAAAAAAQICAQICAQADAgUACggDAwACBQQEAwIABQACAwQBAgIAAwQEAQMCAwgDBAwUAh0EAxQlChALDBAEGwwlHAgXBQQKGRYBDhEGCg8AAwMPIAMBBwkCAwACAQQDAgIBBgUCBAUCAQICAQEAAgACAQMEAwABCAAHBAIAAQACAAAAAgEAAgAAAAECAwICAAAAAAEAAgADAAIABAMAAAABAgAAAAIBAAAAAAEAAgEAAgABAgAAAQIAAAAAAAACAQAAAgEAAgAAAQACAAEAAgAAAQIAAAABAAIAAAABAgEAAAAAAAAAAAAAAAADAgIGAAEAAAEAAgIBAQAAAgEBAAACAQICAQgDCgsBAAQCFgIFDQYJBBMAEgUEFAQDGw8sEw8FCAMHEgMCAgIGDwgBBBEcFwUECQAABAEHCAEABAEBAQQAAwQAAQAAAgMGBQIAAQIAAAMIAQMEAQIBAgECAAEAAAICAQABAgIAAQACAAABAAABAgEAAgACAgEBAAAAAAAAAgEBAgAAAAABAgABAgABAgAAAAACAQACAAEAAgABAAIBAgAAAAECAAAAAAAAAQIAAAAAAAAAAAAAAAEAAQIAAAIBAQICAQMCBgMCAAIBAgIAAQMCAQAEAAADBAIDAgQFCAMKAQUFDggCBxANCA8HCA8MCA8aDgUjAh4dBwUADwoMCgMABAQNBAgIBwEPCwQBAAIFBAECBAMEAwICAgcGAAEBAgAAAQIFBAIAAQIBAQYDAAIAAAECAAQBAQMCAgQFAgEABAEAAAAAAQIAAgABAQAABAAAAQICAAEAAQAAAAAAAAAAAAABAAIAAAAAAAAAAAAAAgEAAAIBAgAAAAABAgAAAgEAAgEAAgAAAQAAAAIBAAACAAEAAgEBAAAAAQIAAAADAgYCAQMCAAIAAAQBAQEAAgACAgADAgAEAQECDAUBAQAQDhEPFgcBBQIMIRgDCRgKBxEIBBsCCQENCg4BBgQBBgcACAoKGQMdCgIABAABAgMEAAMCBAAABwYCAwECAAEAAAECBAEDAgIAAgECAQECAwIEAAIBBQYBAAIBBAMABAEBAAACAQABAgAAAAICAwAAAAAAAgEAAAAAAAECAAAAAAAAAAECAAECAAACAQIBAgAAAAAAAAAAAAAAAgABAAIBAAIBAgAAAAAAAAAAAAAAAAABAAIDAQACAQIAAwAEBgQFAwECBAIBAQYBAwAEAwIGAAEFAgIIBQIWDQEDCBYBGQMSCQcCBAAXFgAPEBIDFRIJGwoLBQEQBhEIDgAEAgICDAQXAxcBAAACBAMAAQIAAwQGBQAAAgEAAAIBAAABAgECAgUCAgEBBAIBAAABAQIABAIBAQABCAMAAgEAAQECAAIBAgEBBAIDAAIAAQAAAQACAgAAAQIBAAECAAAAAAIBAAAAAgECAQACAQIAAAAAAAAAAAAAAgABAgAAAAAAAQIAAAAAAAABAgACAQAAAAACAQABAQACAQEBAgQCAgEHAgYAAgEABAQJAgAAAgMIAwUEBAoHBhADBwEECAETAxQEDwEGDB8OAgMCGAURDBkRBAwTBCAFGQgSBQgEDgcEAxEOEREFAAIAAAACAwIBBAIDAQQAAwYHBAAAAgEGBwIBAAAAAAEEAAECAQIDAgQDAgIBAAIBAgAAAAABAQACAgABAgECAgMBAgIBAgABAAIAAAECAQIAAQAAAAAAAAACAQIBAgEAAAACAAAAAAECAQIAAAIBAgAAAAAAAgAAAQAAAgABAgABAgEAAAAAAAAAAAAAAwIAAwEGBAECAQMABAABAgACAgACBQAAAQAEAAMKDgEBAAICChUKBhEHChQHCw8cCwQDAwIWCQ8IGwELGhcGJAElBhgHBgESBQERABQOIQEAAAECBAEBAAICAAIFBAAAAAMCAAIBAgEDBAEAAgECAAEEAwIAAAAAAAMCAAACAgECAAEBAgIBAQACAgAAAAEAAAECAQAEAAAAAAABAgEAAAACAQAAAAAAAgEAAAIBAgABAAACAQAAAgACAQIBAAIBAgECAgECAAAAAQIBAAIBAAIBAAIAAAECAQIBAAAABQAABAQAAAEAAQADAgICAQYBAgIBBQIBAgYAAw4ABgsGBgwCHQoAAQUHIhEHDxQBDAgZCAwDFwUFAw0aCQgaAiMFHgcACRADBBMFIBIFBwACBQIGBQIABAECAwACAgEAAAIBAQAEAQEAAgIBAQICAwIAAQEEAAAAAQEEAAAAAQQBAAAAAgECAQEEAgMCAQACAAEAAAICAQIDAAIAAAEAAgABAAAAAgABAgAAAAAAAAABAAACAAAAAgEAAAIAAAAAAgAAAgEAAAECAQIAAAACAQAAAQIBAgECAQIBAAABAwICAgIBAQEBBAMCBAIDBAIBAQIBAgYCBAAFBAAEAQIOCg8JCQIABAsWAwUNIhkKCgcCBAsREwgPAg4EHAADDRUgBQANCgcGCQMkDAIAAQQABQYBAAIBAAEBDAcCAQEIAQEAAAIBAgMCAAIBAQIBAgIBAwQAAwIAAAQBAAAAAAAEAwEEAgAAAQACAAEAAgIABQICAAEAAQIAAAABAgABAAIAAQAAAAIBAgEAAgAAAAAAAAECAAIDAgAAAgAAAAAAAgAAAAAAAgEAAAAAAAACAQECAQIAAAAAAQIAAAMBAgQBAQAAAQQBAAIAAQAABAIDAgIIAgIIBgsJBAQHAxoDCQEPEA8SExwDBwUWHwYQAgABDwMRBQEBAw4oDQsAFxgGAxEMBQAEBSQEAQoAAgABAAIBAAAAAAEKBQAAAQQBAgECAgEAAwIAAgIFAgAABAEBAQQFAgIBBAEBAgACAQICAwICAAIFAAACAQACAgIAAAEBAAAAAQACAAIBAQIBAgAAAAABAQIBAgIAAAACAgEBAgEAAQAAAgAAAgACAAAAAAAAAAAAAgEAAgEAAAACAAECAAEAAAECAAABAAAAAAEBAgAEAAMAAgECAAEEBAECDAEACgwFDw0OBhMBDg4HEQUYAQMHDAADAQ4dChYJAwkRDAMLEhELDCALDQIJDAIAEQYBAggFJAQJCgABAgQHCAEBAgAAAgADAgAEAQMCBAMAAQQAAQAEBQAGAQMCAAAAAAECAAAEAQEAAAIBAgMCBAABBAMBAAIAAQAEAAEAAgMAAAACAgAAAwIAAAABAgAAAQAAAQIAAgABAgIAAgEBAAABAAIAAgEAAAACAAAAAAAAAgQBAAAAAAABAAIEAQEAAAABAAEAAAIAAAIDAwIAAAICAQADAAYABwQCBgwGCwgMBAsJBRIBDwMAIBUJCQwSFRAFAgkKCg8DEAcIHwUOBgQOGw0MFAMJBwAEBAIPBQQBCAQaBAsEBAMAAgMGAwAEBQQAAQICAQIBAQIAAAMCAgICAwEBAgICAQAAAAABAgUEAgIAAAMEAQIBAQQCAAEDBAMAAgIDAgAAAQICAAECAAAAAgEAAAIBAAAAAgABAAEAAAIBAgIAAgABAAIAAQAAAAABAAEEAQACAQIAAAIAAgACAQEAAAIAAQACAQIAAAEAAAAAAQIAAAABAwACAgMEAQMCBAQFBQQMEAEBBgwLDQAFCgQHBwISDwUBAgoPEAsIAQQGAwUICQYfBAgUBAAPDRIIAAEVBgICAQkJAAAGChgJBAQGAwECAQQDBAADBAADAAIAAAQDAQAEBQQBAgQDAQEEAwQAAgIABQACAwQAAgACAwIDAgABCAUCAQEEAAECAAABAAECAgIAAQAAAAIBAAIAAQAAAAECAAIAAAICAQEAAAIAAQAAAAACAAABAQECAgECAQACAQIBAgIAAgEAAQACAgAAAQAAAAIAAAABAAEAAgABAgAFAAIAAAAAAAAABAQHAg4MCAABCA8RBwMEEAYNCAAACwEOAwkDBAQICwoACQwDCw8ADAoFBAUBFAMCABUEAQYFCQMJBAoGHBcUBgIAAAMGAAABAQAEAgMDBAIDAAACAAIDAgIBAQQBAwQBAgAABgMBAAIAAQIBAgIDAgMAAgICAQEBAAQCAAEAAAIBAQACAAACAwICAwAEAgEAAQIBAAACAAECAgAAAAEAAAEAAgIAAAAAAgMDBAIAAQAAAQACAQIAAgABAAACAAACAAEBAAIBAgEAAAIAAAIAAAEAAQADBAABAAAAAAQEAgADAgwOAwUBDAkXBQEWCBEIAgQFDQwIDwsWBAQNCgIVHgsXCwIUBQcGBgciDwYDEwQHBgAPAAcIAA4GCRQOAAIBAgoLBAMACAEBAQQAAQMAAAQBAgADBAUBDgcFCAADAQQCAgEABAEAAQEGAQEBBgEBBgUBAgMGAAEAAAACAwACAgEAAAACAQICAwQAAAACAQEAAgAAAAADAAIAAQAAAAIAAgACAAEAAgAAAAEBAAIBAAIAAAEAAAICAAIEAAMBAAIAAQABAAAAAgAAAgIBAAAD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"),o=new Float32Array(i.length*t.length);for(let l=0,u=0;l<o.length;l++){let d=A.charCodeAt(u++);d&128&&(d=(d&127)+(A.charCodeAt(u++)<<7));let f=i.length;o[l]=(d>>1^-(d&1))+(l%f?o[l-1]:0)+(l>=f?o[l-f]:0)-(l>=f&&l%f?o[l-f-1]:0)}let c=[-52.50966,-51.88403,-51.8409,-52.35447,-52.82414,-53.02376,-53.04866,-52.98293,-52.25045,-52.24453,-52.92424,-53.2963,-53.12525,-52.38164,-51.84757,-51.4602,-50.51499,-49.64806,-49.86994,-50.78842,-51.41918,-51.40919,-50.2129,-48.80428,-48.07649,-47.54537,-47.47964,-47.41392,-46.93448,-46.12332,-46.58188,-47.15102,-46.70902,-45.60764,-44.79648,-44.37315,-44.93786,-45.33897,-45.67094,-45.99036,-45.92463,-45.85891,-45.77612,-45.53795,-45.38915,-44.82812,-44.01696,-43.38789,-42.86558,-42.72813,-44.06814,-45.29836,-45.57012,-44.24583,-44.09993,-43.82678,-44.28397,-44.42829,-44.52871,-44.45404,-43.50001,-51.54452,-41.63909,-49.88995,-39.97248,-48.32551,-38.46746,-46.9686,-36.74368,-45.83078,-35.49475,-45.40283,-34.81485,-44.97487,-34.06662,-44.54691,-33.28989,-44.11895,-32.89981,-43.68059,-33.07538,-42.94046,-32.64555,-42.20033,-31.90542,-41.46021,-30.92854,-40.72008,-29.87966,-40.2684,-29.11581,-39.84044,-28.09578,-39.41248,-27.25379,-38.45883,-26.29887,-37.15222,-25.31683,-36.33463,-24.58056,-35.84861,-23.8573,-35.64937,-23.34589,-35.3134,-22.86838,-34.88544,-22.15851,-34.41177,-21.23644,-33.95735,-20.3614,-33.30147,-19.92313,-32.49109,-19.59951,-31.62581,-19.00257,-30.96271,-18.26244,-30.53475,-17.40458,-29.9634,-16.53366,-29.22328,-15.79353,-28.48315,-15.08184,-27.74302,-14.38545,-27.08757,-13.62074,-26.45591,-12.83303,-25.68701,-12.16435,-25.34271,-11.6013,-25.21002,-10.86117,-24.90577,-10.13604,-24.15257,-9.45309,-23.26543,-8.75135,-21.99376,-8.19882,-20.94345,-7.36982,-20.51549,-7.20616,-20.0756,-6.43524,-19.40573,-5.07764,-18.73585,-4.02535,-17.9961,-3.59406,-17.02196,-3.09814,-16.26732,-2.37253,-15.74798,-1.6324,-15.24977,-.6159,-14.75156,.37611,-13.85145,1.67582,-13.31452,2.53873,-12.83204,2.9821,-12.25791,3.21129,-12.00729,3.97151,-11.45821,4.88318,-10.50997,5.99269,-9.45768,7.1069,-8.59643,8.05414,-7.67379,8.71118,-6.6215,9.34422,-5.69742,10.21256,-4.64383,11.10831,-3.49801,12.06708,-2.59287,13.12668,-1.81204,14.10872,-1.09955,15.09076,-.4925,15.98426,.00571,16.8539,.50392,17.95458,1.05088,18.89826,1.65867,19.66629,2.1421,20.79018,2.81198,22.0569,3.50639,22.92527,4.30642,23.71495,5.04655,24.40168,5.78668,25.2634,6.5472,26.62328,7.58111,27.90562,8.15065,28.88434,8.82053,29.55421,9.93553,30.12436,11.22219,31.15537,12.00184,32.14242,12.52392,33.46915,13.17216,34.56078,13.90152,35.87738,14.83985,37.04363,15.68594,37.61606,16.4426,37.85904,17.41289,38.86217,18.58438,41.58917,19.9626,44.62828,21.5229,47.78825,22.91506,51.74041,24.53688,55.55109,26.53696,59.23012,28.67481,62.80455,30.60496,30.1608,30.12219,30.03639,30.83817,31.3556,30.86438,30.75008,29.69172,30.97367,32.50906,33.78131,35.24921,36.7171,38.27472,40.39027,42.58618,43.3322,42.99676,43.47467,44.25618,44.28904,44.07637,44.27227,44.39558,44.8242,44.85013,45.47037,46.94761,49.0999,51.11629,52.92638,54.06003,55.74356,57.69602,59.29603,60.72851,61.42511,63.06155,65.47791,68.39018,68.67854,67.85925,67.78308,66.79912,66.16615,67.32357,69.19734,70.05621,69.6045,69.54406,69.78715,69.48611,69.85802,70.22829,69.63974,68.92665,67.61632,66.44623,65.98662,66.41118],a=0;for(let l=s;l<=r;l++)for(let u=e;u<=n;u++)(u===e||u===n||l===s||l===r)&&(o[l*i.length+u]=c[a++]);return{x:i,z:t,h:o,west:e,east:n,north:s,south:r}}function Fg(){let i=13979103,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,e=512,n=new Float32Array(e*e);for(let A=8,o=.65;A<=e;A*=2,o*=.586){let c=Float32Array.from({length:A*A},t),a=A-1;for(let l=0;l<e;l++){let u=l*A/e,d=u|0,f=u-d,m=f*f*(3-2*f),B=d*A,p=(d+1&a)*A;for(let h=0;h<e;h++){let w=h*A/e,I=w|0,E=I+1&a,v=w-I,Q=v*v*(3-2*v),T=c[B+I]*(1-Q)+c[B+E]*Q,F=c[p+I]*(1-Q)+c[p+E]*Q;n[l*e+h]+=o*(T+m*(F-T))}}}let s=new Uint8Array(new Uint8ClampedArray(n.map(A=>127.5+255*A))),r=new ei(s,e,e,hs);return r.wrapS=r.wrapT=$n,r.magFilter=Ge,r.minFilter=xn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Ll=`
uniform sampler2D pattern;
const vec3 lightDir=vec3(.72736,.34454,.59337);
float grain(vec2 q){return texture2D(pattern,q).r;}
float scatter(vec3 d){return clamp(dot(d,lightDir),0.,1.);}
vec3 air(vec3 d){
  float glow=pow(scatter(d),3.8);
  return mix(vec3(.820,.837,.826),vec3(1.,.829,.640),glow);
}
`,Nl=`
  gl_FragColor=sRGBTransferEOTF(vec4(clamp(col,0.,1.),1.));
  #include <colorspace_fragment>
`;function Pg(i){let t=new Ve({uniforms:i,side:De,depthWrite:!1,depthFunc:Fn,toneMapped:!1,fog:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
    }`,fragmentShader:Ll+`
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
      `+Nl+`
    }`}),e=new ie(new Ci(1,32,16),t);return e.name="\u671D\u971E \xB7 \u5929\u7A79",e.frustumCulled=!1,e.renderOrder=9e3,e}function Lg(i){let{x:t,z:e,h:n,west:s,east:r,north:A,south:o}=Pl(),c=t.length,a=e.length,l=new Ee,u=new Float32Array(3*n.length),d=new Float32Array(n.length),f=new Uint16Array(6*((c-1)*(a-1)-(r-s)*(o-A))),m=0;for(let h=0;h<a;h++)for(let w=0;w<c;w++){let I=h*c+w;u[3*I]=t[w],u[3*I+1]=n[I],u[3*I+2]=e[h],!(w+1>=c||h+1>=a)&&(w>=s&&w<r&&h>=A&&h<o||(f[m++]=I,f[m++]=I+c,f[m++]=I+c+1,f[m++]=I,f[m++]=I+c+1,f[m++]=I+1))}for(let h=0;h<a;h++)for(let w=0;w<c;w++){let I=h*c+w,E=w,v=h,Q=0;if(e[h]>-1050)for(let T=62;T<2060;T=T*1.15+26){let F=t[w]+.775*T,x=e[h]+.632*T;for(;E<c-1&&t[E+1]<F;)E++;for(;v<a-1&&e[v+1]<x;)v++;if(E>=c-1||v>=a-1)break;let _=(F-t[E])/(t[E+1]-t[E]),R=(x-e[v])/(e[v+1]-e[v]),O=E+v*c,z=(n[O]*(1-_)+n[O+1]*_)*(1-R)+(n[O+c]*(1-_)+n[O+c+1]*_)*R;Q=Math.max(Q,(z-n[I]-1)/T)}d[I]=1-Math.min(1,Math.max(0,(Q-.301)/.109))}l.setAttribute("position",new jt(u,3)),l.setAttribute("sunlit",new jt(d,1)),l.setIndex(new jt(f,1)),l.computeVertexNormals();let B=new Ve({uniforms:i,toneMapped:!1,fog:!1,vertexShader:`
      attribute float sunlit;varying vec3 p,n;varying float lit;
      void main(){
        p=position;n=normal;lit=sunlit;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Ll+`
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
        `+Nl+`
      }`}),p=new ie(l,B);return p.name="\u9A8A\u5C71\u5317\u9E93\u4E0E\u6E2D\u6CB3\u5E73\u539F \xB7 \u5730\u5F62",p.renderOrder=8900,p}function Ol(i){let t={pattern:{value:Fg()}},e=new pn;return e.name="\u4E34\u6F7C \xB7 \u6653\u8272",e.add(Lg(t),Pg(t)),i.add(e),e}function Ng(){let i=173,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=512,n=new Uint8Array(e*e*4);for(let A=0;A<e*e;A++){let o=t();n.set([255*o,255*t(),255*t(),255],4*A)}let s=new ei(n,e,e,Ye);s.wrapS=s.wrapT=$n,s.magFilter=Ge,s.minFilter=ea,s.generateMipmaps=!0,s.needsUpdate=!0;let r=new Nn({vertexColors:!0,side:Se});return r.onBeforeCompile=A=>{A.uniforms.stipple={value:s},A.vertexShader=`varying vec3 vPt;varying vec3 vFace;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPt=position;vFace=normal;`),A.fragmentShader=`varying vec3 vPt;varying vec3 vFace; uniform sampler2D stipple;
`+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   `)},r}function Gl(i,t,e,n){let s=new ti;s.background=new Ht(15062972),s.fog=new Hs(14207926,46e-5),Ol(s);let r=new Mi(16776186,13021591,1.58),A=new xi(16768682,3.07);s.add(A,r,A.target),A.castShadow=!0;let o=A.shadow;o.mapSize.set(2048,2048),o.bias=-95e-6,o.normalBias=.032,Object.assign(o.camera,{left:-64,right:64,bottom:-64,top:64,near:1,far:310}),o.camera.updateProjectionMatrix();let c=Ng(),a=[],l=new Map,u=[],[d,f]=e,m=Array.from({length:256},(et,rt)=>Math.round(Xt.colorSpaceToWorking(new Ht(rt/255,0,0),ve).r*255)),B=Fl(s,n,i,m),p=i.attributes.position.array,h=f.filter(et=>et[6]);function w(et){let rt=new ie(et,c);return rt.receiveShadow=!0,rt.castShadow=!0,s.add(rt),rt}function I(et){let rt=new Ee;for(let dt of["position","normal","color"])rt.setAttribute(dt,i.getAttribute(dt));rt.setIndex(new jt(new Uint32Array(et),1));let ut=new an,wt=new G;for(let dt=0;dt<et.length;dt++)ut.expandByPoint(wt.fromArray(p,et[dt]*3));return rt.boundingSphere=ut.getBoundingSphere(new cn),rt.boundingBox=ut,w(rt)}let E=0;for(let[et,rt]of d){let ut=E+rt*3;if(et==="\u6811\u6728"){B.add(E,ut),E=ut;continue}if(et==="\u5E95\u5EA7"){E=ut;continue}let wt=h.findIndex(([dt,zt,Tt,k,q,[gt,vt]])=>et===dt&&Math.hypot(p[E*3]-gt,p[E*3+2]+vt)<40);if(wt>=0){u[wt]=I(Array.from({length:rt*3},(dt,zt)=>E+zt)),E=ut;continue}for(let dt=E;dt<ut;dt+=3){let zt=dt*3,Tt=Math.floor(p[zt]/130)*100+Math.floor(p[zt+2]/130);(et==="DEM"||et.startsWith("\u95E8\u9053")||et==="\u9675\u56ED\u5730\u576A")&&(Tt=1e4);let k=l.get(Tt);k||(k=[],l.set(Tt,k)),k.push(dt,dt+1,dt+2)}E=ut}let v=[...l.values()].map(I);l.clear();let Q=f.reduce((et,rt)=>et+rt[2],0),T=f.reduce((et,rt)=>et+rt[1],0),F=new Uint32Array(t,0,Q*3),x=new Uint16Array(t,Q*12,T*3),_=new Uint8Array(t,Q*12+T*6),R=0,O=0;for(let[et,rt,ut,wt,dt,[zt,Tt],k]of f){let q=new Float32Array(ut*9),gt=new Uint8Array(ut*9);for(let bt=0;bt<ut*3;bt++){let ee=(F[O*3+bt]+R)*3,b=bt*3,Vt=(O+Math.floor(bt/3))*3;q[b]=wt[0]+dt[0]*x[ee],q[b+1]=wt[2]+dt[2]*x[ee+2],q[b+2]=-wt[1]-dt[1]*x[ee+1],gt[b]=m[_[Vt]],gt[b+1]=m[_[Vt+1]],gt[b+2]=m[_[Vt+2]]}let vt=new Ee;vt.setAttribute("position",new jt(q,3)),vt.setAttribute("color",new jt(gt,3,!0)),vt.computeVertexNormals(),vt.computeBoundingSphere();let Mt=w(vt);R+=rt,O+=ut,k&&a.push({ob:Mt,x:zt,y:Tt,lo:u[a.length]})}let z=document.createElement("canvas");z.width=z.height=96;let W=z.getContext("2d"),j=W.createRadialGradient(48,48,0,48,48,48);j.addColorStop(0,"rgba(34,20,12,.54)"),j.addColorStop(.5,"rgba(34,20,12,.28)"),j.addColorStop(1,"rgba(34,20,12,0)"),W.fillStyle=j,W.fillRect(0,0,96,96);let K=new ie(new Bi(.97,.63),new Ln({map:new Ys(z),depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1}));K.rotation.x=-Math.PI/2,s.add(K);let ot=new G(114,54,93);function Y(et,rt,ut,wt){B.refresh(et,rt);for(let{ob:dt,x:zt,y:Tt,lo:k}of a)dt.visible=(et-zt)**2+(rt-Tt)**2<82**2,k&&(k.visible=!dt.visible);A.target.position.set(Math.round(et*8)/8,ut,Math.round(-rt*8)/8),A.position.copy(A.target.position).add(ot);for(let dt of v){let zt=dt.geometry.boundingSphere.distanceToPoint(A.target.position);dt.castShadow=zt<150,dt.visible=zt<1210}K.position.set(et,ut+.027,-rt)}return{scene:s,center:Y}}var se=i=>document.getElementById(i),{sin:ar,cos:Pa,min:cr,max:Es,PI:zl,hypot:Fa}=Math,Ao=(i,t,e)=>cr(Es(i,t),e),oo=(i,t,e)=>i+(t-i)*e,or=(i,t,e)=>i+Math.atan2(ar(t-i),Pa(t-i))*e,kl=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),Hl=i=>String(i).padStart(2,"0");function Og(i){let t=document.createElement("canvas");t.width=2161,t.height=4501;let e=t.getContext("2d"),n=e.createImageData(t.width,t.height),s=new Uint32Array(n.data.buffer);for(let o=0;o<s.length;o++){let c=i.grid[o];s[o]=c===255?3298606276:c>0?1430882464:0}e.putImageData(n,0,0);let r=se("walkRadar").getContext("2d");function A(o,c,a){r.beginPath();for(let[l,u]of o)r.lineTo(l,u);r.lineWidth=a,r.strokeStyle=c,r.lineJoin="round",r.lineCap="round",r.stroke()}return(o,c,a)=>{let[l,u]=o;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,340,340),r.save(),r.translate(170,170),r.scale(1.53,-1.53),r.translate(-l,-u),r.drawImage(t,-500,-830,1080.5,2250.5),r.setLineDash([3,5]),A(i.path,"#ffefbf9c",1.65),r.setLineDash([]),a.length&&A([o,...a],"#f5b964",3);for(let f of Ce)r.fillStyle="#ffdf9e",r.beginPath(),r.arc(...f.at,5,0,2*zl),r.fill();r.restore(),r.save(),r.translate(170,170),r.rotate(c);let d=r.createRadialGradient(0,0,5,0,0,126);d.addColorStop(0,"#fff6c890"),d.addColorStop(1,"#f8eebe00"),r.fillStyle=d,r.beginPath(),r.moveTo(0,0),r.arc(0,0,126,-2.25,-.89),r.fill(),r.fillStyle="#bd4523",r.strokeStyle="#fff7d8",r.lineWidth=3,r.beginPath(),r.moveTo(0,-23),r.lineTo(-14,15),r.lineTo(0,10),r.lineTo(14,15),r.closePath(),r.fill(),r.stroke(),r.restore(),r.fillStyle="#fff2d6",r.textAlign="center",r.font="bold 25px Georgia",r.fillText("N",170,35)}}function Vl({geometry:i,detail:t,parts:e,wood:n,grid:s,renderer:r,host:A,panorama:o,active:c}){let a=Ul(s),{scene:l,center:u}=Gl(i,t,e,n),d=Rl();l.add(d.root);let f=new Me(55,1,.08,16e3),m=Og(a),B=new Set,p=[0,0],h=[...Ce[0].at],w=-zl/2,I=w,E=.028,v=5.3,Q=v,T=a.height(...h),F=0,x=0,_=!1,R=!1,O=[],z=-1,W=null,j=0,K,ot="",Y=1,et=-1,rt=0,ut=null,wt=null,dt=()=>c()&&!se("sources").open;function zt(M){clearTimeout(K),se("walkNotice").hidden=!1,se("walkNotice").textContent=M,K=setTimeout(()=>se("walkNotice").hidden=!0,2100)}function Tt(){O=[],z=-1,x=0,ut=null}function k(){B.clear(),p[0]=p[1]=0,wt=null,W=null,F=0,se("joystick").firstElementChild.style.transform=""}function q(M){k(),Tt(),h=[...Ce[M].at],w=I=Ce[M].angle,E=.028,T=a.height(...h),Q=v,ot="",rt=-1e4,j=-1e4,_t()}function gt(M){if(dt()){if(Tt(),k(),O=a.plan(h,M),z=M,j=-1e4,!O.length){Tt(),zt("\u524D\u65B9\u6CA1\u6709\u901A\u8DEF\uFF0C\u8BF7\u56DE\u5230\u5F00\u9614\u5904\u518D\u8BD5\u3002");return}ut=null,E=.026,ot="",_t()}}function vt(){O.length?(Tt(),_t()):gt(Y)}function Mt(){_=!_,se("first").classList.toggle("on",_),se("first").querySelector("span").textContent=_?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0",E=.025}function bt(){R=!R,se("fast").classList.toggle("on",R),se("fast").setAttribute("aria-pressed",R)}function ee(){et<0||(Tt(),k(),o(et))}se("first").onclick=Mt,se("fast").onclick=bt,se("stopAction").onclick=vt,se("ringPano").onclick=ee,se("goStart").onclick=()=>q(0);for(let[M,D]of Ce.entries()){let U=document.createElement("button");U.innerHTML="<small>"+Hl(M+1)+"</small>"+D.name,U.title="\u6B65\u884C\u524D\u5F80"+D.name,U.onclick=()=>gt(M),se("itinerary").appendChild(U)}addEventListener("blur",k),document.addEventListener("visibilitychange",k),se("sources").addEventListener("close",k),se("info").addEventListener("click",k);let b=["KeyW","KeyA","KeyS","KeyD","ArrowDown","ArrowUp"];addEventListener("keydown",M=>{if(!dt()||M.metaKey||M.ctrlKey||M.altKey)return;let D=M.code;if([...b,"ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space","KeyV","KeyE"].includes(D)&&(M.preventDefault(),!M.repeat)){if(D==="Space"){vt();return}if(D==="KeyV"){Mt();return}if(D==="KeyE"){ee();return}b.includes(D)&&O.length&&Tt(),b.includes(D)&&(ut=null),B.add(D)}}),addEventListener("keyup",M=>B.delete(M.code));let Vt=se("joystick");function Nt(M){let D=Vt.getBoundingClientRect(),U=M.clientX-D.x-D.width*.5,P=M.clientY-D.y-D.height*.5,lt=Es(D.width*.35,Fa(U,P));p[0]=U/lt,p[1]=-P/lt,Vt.firstElementChild.style.transform="translate("+p[0]*D.width*.29+"px,"+-p[1]*D.height*.29+"px)"}Vt.onpointerdown=M=>{wt===null&&(Tt(),wt=M.pointerId,Vt.setPointerCapture(M.pointerId),Nt(M))},Vt.onpointermove=M=>{M.pointerId===wt&&Nt(M)},Vt.onpointerup=Vt.onpointercancel=Vt.onlostpointercapture=M=>{M.pointerId===wt&&(p[0]=p[1]=0,wt=null,Vt.firstElementChild.style.transform="")},A.addEventListener("pointerdown",M=>{!dt()||W||(W={id:M.pointerId,x:M.clientX,y:M.clientY},A.setPointerCapture(M.pointerId),ut=null,j=performance.now())}),A.addEventListener("pointermove",M=>{if(!dt()||W?.id!==M.pointerId)return;let D=2.9/Es(440,cr(innerWidth,innerHeight));w-=(M.clientX-W.x)*D,E=Ao(E+(M.clientY-W.y)*D,-.65,.96),W.x=M.clientX,W.y=M.clientY,j=performance.now()});let Rt=M=>{M.pointerId===W?.id&&(W=null,j=performance.now())};for(let M of["pointerup","pointercancel","lostpointercapture"])A.addEventListener(M,Rt);A.addEventListener("wheel",M=>{dt()&&(M.preventDefault(),v=Ao(v+M.deltaY*.004,2.6,7.8))},{passive:!1}),A.addEventListener("dblclick",()=>{dt()&&(E=.028,ut=I)});function xt(){let[M,D]=h;return Te(h,Ce[4].at)<32||M>-159&&M<-97&&D>=218&&D<285?[4,"\u5BDD\u6BBF"]:D>284&&M>-257&&M<323?[5,"\u5185\u57CE\u5317\u533A"]:D>176&&D<=284&&M<186&&M>-225?[3,"\u5C01\u571F\u5317\u4FA7"]:Math.abs(D)<191&&Math.abs(M)<212?[3,"\u5C01\u571F"]:M>=512&&Math.abs(D)<75?[0,"\u5916\u4E1C\u95E8"]:M>=360&&M<512&&Math.abs(D)<74?[1,"\u4E1C\u95E8\u4E09\u51FA\u9619"]:M>292&&M<360&&Math.abs(D)<55?[2,"\u5185\u4E1C\u95E8"]:M>=210&&M<=292&&Math.abs(D)<24?[2,"\u5185\u57CE\u4E1C\u9053"]:M<-258&&Math.abs(D)<72?[-1,"\u897F\u95E8\u9053"]:M>-258&&M<322&&D>-370&&D<985?[-1,"\u5185\u57CE"]:M<-454||M>520||D<-803||D>1384?[-1,"\u9675\u56ED\u5916"]:[-1,"\u5185\u5916\u57CE\u95F4"]}let $t=["\u4E00\u95E8\u4E00\u9053","\u4E24\u4FA7\u9619\u53F0\u7531\u9AD8\u5230\u4F4E","\u7A7F\u8FC7\u95E8\u9053\u4FBF\u80FD\u770B\u89C1\u5C01\u571F","\u7ED5\u5C01\u571F\u5317\u884C\u53EF\u8FBE\u5BDD\u6BBF","\u6CBF\u897F\u5899\u7ED5\u884C\u53EF\u8FBE\u5317\u533A","\u5BDD\u6BBF\u4EE5\u5317\u7684\u9662\u843D\u7FA4"];function _t(){let[M,D]=xt(),U=0;for(let at=1;at<6;at++)Te(h,Ce[at].at)<Te(h,Ce[U].at)&&(U=at);Y=M<0?U:M===5?0:M+1;let P=O.length?"\u524D\u5F80"+Ce[z].name+"\u3000\xB7\u3000\u4F59 "+Math.ceil(Pt())+" \u7C73":M===0?"\u70B9\u5730\u540D\u81EA\u52A8\u524D\u5F80\uFF0C\u6216\u81EA\u7531\u884C\u8D70":$t[M]||"\u53EF\u9009\u62E9\u4E0B\u65B9\u5730\u70B9\u8FD4\u56DE\u6E38\u7EBF";et=Te(h,Ce[1].at)<46?0:Te(h,Ce[4].at)<14&&h[1]>219&&Math.abs(h[0]+128)<23?1:-1;let lt=D+et+P+Y+z;if(lt===ot)return;ot=lt,se("walkNumber").textContent=M>=0?Hl(M+1)+"\u3000/\u300006":"LI  SHAN",se("landmark").textContent=D,se("travelStatus").textContent=P,se("ringPano").hidden=et===-1,et!==-1&&(se("ringPano").textContent="360\xB0\u3000"+(et===0?"\u4E1C\u9619\u4E4B\u95F4":"\u5BDD\u6BBF\u524D\u5EAD")+"\u3000\u2197");for(let at=0;at<6;at++){let ft=se("itinerary").children[at];ft.classList.toggle("active",at===M),ft.classList.toggle("goal",at===z)}let it=O.length?"\u505C\u6B62\u884C\u8D70":"\u8D70\u5230"+Ce[Y].name;se("stopAction").dataset.text!==it&&(se("stopAction").dataset.text=it,se("stopAction").innerHTML=O.length?"\u2161\u3000\u505C\u6B62\u884C\u8D70":it+'<svg><use href="#arr"/></svg>')}function Pt(){let M=0,D=h;for(let U of O)M+=Te(D,U),D=U;return M}function Ae(M){let D=h;for(let U of O){let P=Te(D,U);if(P>=M)return[D[0]+(U[0]-D[0])*M/P,D[1]+(U[1]-D[1])*M/P];D=U,M-=P}return D}function qt(M,D,U){let P=Pt(),lt=P<4?Es(1.1,P*2.15):U?11:6.55,it=Ae(4),at=kl(h,it);I=or(I,at,1-Math.exp(-M*13)),!W&&D-j>1700&&(w=or(w,kl(h,Ae(7)),1-Math.exp(-M*5.8))),x=oo(x,lt,1-Math.exp(-M*6));let ft=x*M;for(;O.length;){let Z=O[0],At=Te(h,Z);if(ft>=At)h=Z.slice(),O.shift(),ft-=At;else{h=[h[0]+(Z[0]-h[0])*ft/At,h[1]+(Z[1]-h[1])*ft/At];break}}if(!O.length){let Z=Ce[z];Tt(),ut=Z.angle,E=.028,zt("\u5DF2\u62B5\u8FBE \xB7 "+Z.name)}}function y(M,D){let U=J=>Number(B.has(J)),P=R||B.has("ShiftLeft")||B.has("ShiftRight"),lt=U("ArrowRight")-U("ArrowLeft");if(lt&&(w+=lt*M*1.91,ut=null,j=D),O.length){qt(M,D,P);return}ut!==null&&(w=or(w,ut,1-Math.exp(-M*4.2)),I=or(I,ut,1-Math.exp(-M*8)));let it=U("KeyD")-U("KeyA")+p[0],at=U("KeyW")+U("ArrowUp")-U("KeyS")-U("ArrowDown")+p[1],ft=Fa(at,it),Z=ft>.08?cr(1,ft)*(P?10.3:2.85):0;if(!Z){x=0;return}x=oo(x,Z,1-Math.exp(-M*10));let At=w+Math.atan2(it,at);I=or(I,At,1-Math.exp(-M*15));let Ct=Math.ceil(x*M/.14),ct=ar(At)*x*M/Ct,tt=Pa(At)*x*M/Ct,mt=h[0],S=h[1];for(let J=0;J<Ct;J++)a.clear(h[0]+ct,h[1])&&(h[0]+=ct),a.clear(h[0],h[1]+tt)&&(h[1]+=tt);Fa(h[0]-mt,h[1]-S)<1e-4&&(x=0)}function g(M){if(!dt()||document.hidden){F=0;return}let U=F?Ao((M-F)*.001,.001,.1):1/60;F=M,y(U,M);let[P,lt]=h,it=a.height(P,lt);T=oo(T,it,1-Math.exp(-U*25));let at=Es(T,it-.022);d.animate(U,x),d.root.position.set(P,at+.003,-lt),d.root.rotation.y=-I,u(P,lt,at,w);let ft=ar(w),Z=Pa(w),At=_?0:v;for(let tt=.08;tt<At;tt+=.085)if(!a.clear(P-ft*tt,lt-Z*tt)){At=Es(0,tt-.12);break}Q=cr(At,oo(Q,At,1-Math.exp(-U*9)));let Ct=_?1.59:1.47+Q*.122,ct=Ao(-ar(E)*Q,-1.3,4.3);f.position.set(P-ft*Q,at+Ct+ct,-lt+Z*Q),f.rotation.order="YXZ",f.rotation.y=-w,f.rotation.x=_?E:Math.atan2(ar(E)*Q+Math.tan(E)*2.7-1.28,Q+5.8),f.fov=_?72:innerWidth<700?70:58,f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix(),d.root.visible=!_&&Q>.71,_&&(f.position.y+=Math.sin(M*.014)*.016*cr(1,x)),_t(),M-rt>70&&(m(h,w,O),rt=M),r.shadowMap.needsUpdate=!0,r.render(l,f)}return{draw:g,setStart:q,clearInputs:k,leave(){k(),Tt()},go:gt}}var Yl={type:"change"},Na={type:"start"},Jl={type:"end"},ao=new es,Wl=new An,Gg=Math.cos(70*da.DEG2RAD),we=new G,We=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},La=1e-6,co=class extends $s{constructor(t,e=null){super(t,e),this.state=re.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:si.ROTATE,MIDDLE:si.DOLLY,RIGHT:si.PAN},this.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new on,this._lastTargetPosition=new G,this._quat=new on().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new As,this._sphericalDelta=new As,this._scale=1,this._panOffset=new G,this._rotateStart=new kt,this._rotateEnd=new kt,this._rotateDelta=new kt,this._panStart=new kt,this._panEnd=new kt,this._panDelta=new kt,this._dollyStart=new kt,this._dollyEnd=new kt,this._dollyDelta=new kt,this._dollyDirection=new G,this._mouse=new kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hg.bind(this),this._onPointerDown=kg.bind(this),this._onPointerUp=zg.bind(this),this._onContextMenu=qg.bind(this),this._onMouseWheel=Wg.bind(this),this._onKeyDown=Jg.bind(this),this._onTouchStart=Xg.bind(this),this._onTouchMove=Kg.bind(this),this._onMouseDown=Vg.bind(this),this._onMouseMove=Yg.bind(this),this._interceptControlDown=Zg.bind(this),this._interceptControlUp=jg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yl),this.update(),this.state=re.NONE}update(t=null){let e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=We:n>Math.PI&&(n-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let A=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=A!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let A=null;if(this.object.isPerspectiveCamera){let o=we.length();A=this._clampDistance(o*this._scale);let c=o-A;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new G(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object),this.object.position.sub(a).add(o),this.object.updateMatrixWorld(),A=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;A!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(A).add(this.object.position):(ao.origin.copy(this.object.position),ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ao.direction))<Gg?this.object.lookAt(this.target):(Wl.setFromNormalAndCoplanarPoint(this.object.up,this.target),ao.intersectPlane(Wl,this.target))))}else if(this.object.isOrthographicCamera){let A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),A!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>La||8*(1-this._lastQuaternion.dot(this.object.quaternion))>La||this._lastTargetPosition.distanceToSquared(this.target)>La?(this.dispatchEvent(Yl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;we.copy(s).sub(this.target);let r=we.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,A=n.width,o=n.height;this._mouse.x=s/A*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let A=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(A,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function kg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Hg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function zg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jl),this.state=re.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Vg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case si.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=re.DOLLY;break;case si.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}break;case si.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(Na)}function Yg(i){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Wg(i){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(i.preventDefault(),this.dispatchEvent(Na),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jl))}function Jg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Xg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ri.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=re.TOUCH_ROTATE;break;case ri.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=re.TOUCH_DOLLY_PAN;break;case ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(Na)}function Kg(i){switch(this._trackPointer(i),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=re.NONE}}function qg(i){this.enabled!==!1&&i.preventDefault()}function Zg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xl=[["\u79E6\u59CB\u7687\u5E1D\u9675\u535A\u7269\u9662 \xB7 \u56DB\u5341\u5E74\u8003\u53E4\u4E0E\u4FDD\u62A4","https://www.bmy.com.cn/news/news/1618.html"],["\u6BB5\u6E05\u6CE2\u3001\u5B59\u4F1F\u521A \xB7 \u79E6\u59CB\u7687\u5E1D\u9675\u8003\u53E4\u4E94\u5E74\u8BB0","https://www.shanghaimuseum.net/resource/museum_files/resource_files/20150521/babd7d63-5244-43c8-9dd2-abba0715256f.pdf#page=47"],["\u9655\u897F\u5730\u65B9\u5FD7 \xB7 \u9675\u56ED\u5E03\u5C40\u53CA\u9057\u5740\u56FE","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201803/P020250630548327427771.pdf#page=107"],["Antiquity \xB7 2025 \u5E74\u8BBA\u6587\u56FE 2B","https://doi.org/10.15184/aqy.2025.10172"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u5C01\u571F\u5C3A\u5BF8\u4E0E\u9675\u5BDD\u5236\u5EA6","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552689.shtml"],["\u9655\u897F\u5386\u53F2\u535A\u7269\u9986 \xB7 \u9675\u56ED\u8003\u53E4\u52D8\u63A2","https://www.sxhm.com/info/news/detail/12057.html"],["\u5916\u57CE\u4E1C\u95E8\u53D1\u6398 \xB7 \u4E00\u95E8\u4E00\u9053","https://sn.ifeng.com/c/8D4JBVIZ7CI"],["\u4E2D\u56FD\u793E\u4F1A\u79D1\u5B66\u7F51 \xB7 \u53F2\u6599\u4E0E\u9675\u56ED\u8425\u5EFA","https://www.cssn.cn/skgz/bwyc/202304/t20230426_5624859.shtml"],["\u5730\u5F62\u6570\u636E \xB7 Mapzen Terrain Tiles \u4E0E USGS","https://github.com/tilezen/joerd/blob/master/docs/attribution.md"],["\u5DE5\u4F5C\u65B9\u6CD5\u53C2\u8003 \xB7 w1379 \u7231\u4E01\u5821\u8001\u57CE","https://github.com/w1379/Edinburgh-Through-the-Lens"]];var St=i=>document.getElementById(i),dr=i=>[...document.querySelectorAll(i)],_s=i=>String(i).padStart(2,"0"),mo=i=>"media/"+(typeof i=="number"?_s(i):i)+".jpg",Cs=["\u5C71\u9675","\u4E09\u51FA\u9619","\u5185\u57CE\u4E1C\u95E8","\u5BDD\u6BBF","\u5468\u57A3","\u9A8A\u5C71\u5317\u9E93","\u5185\u5916\u57CE","\u5916\u57CE\u4E1C\u95E8","\u6BCD\u9619","\u957F\u5ECA","\u6A90\u4E0B","\u9675\u4FA7\u4E4B\u5BDD","\u5317\u671B","\u8986\u6597\u5C01\u571F"],tm=[39,32,27,26,42,32,37,31,29,34,46,58,40,44],Oa=[6,2,12,4],ae="front",wn=0,uo=0,Ms=0,li=0;function ql(){let i=Oa[uo];St("back").src=mo(i),St("back").alt=Cs[i-1],St("heroNum").innerHTML="<em>"+_s(uo+1)+"</em>"+Cs[i-1]}ql();function ka(i,t){[...St(i).children].forEach((e,n)=>{e.classList.toggle("sel",t===n),e.setAttribute("aria-pressed",t===n)})}function Ha(i){wn=(i+14)%14,St("plate").src=mo(wn+1),St("plate").alt=Cs[wn],St("cap").textContent=Cs[wn],St("caption").textContent=_s(wn+1)+"  /  14\u3000\u3000"+tm[wn]+" mm",ka("thumblist",wn),St("thumblist").children[wn].scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})}function za(i){ae==="front"?(uo=(uo+i+Oa.length)%Oa.length,ql()):ae==="album"?Ha(wn+i):ae==="model"?pr((Ms+i+5)%5):ae==="look"&&Ya(1-li)}dr(".next").forEach(i=>i.onclick=()=>za(1));dr(".prev").forEach(i=>i.onclick=()=>za(-1));for(let i=0;i<14;i++){let t=document.createElement("button");t.title=Cs[i],t.innerHTML='<img loading="lazy" alt="'+Cs[i]+'" src="'+mo("t"+_s(i+1))+'">',t.onclick=()=>Ha(i),St("thumblist").append(t)}var fo,lo,Zl,hr=null,fr=!1;function zn(i){if(ae==="journey"&&i!=="journey"&&fo?.leave(),i!=="look"&&(fr=!1),ae==="movie"&&St("film").pause(),ae=i,document.body.classList.toggle("sand",i==="model"),dr("section").forEach(t=>t.hidden=t.id!==i),dr("nav button").forEach(t=>t.classList.toggle("active",t.dataset.nav===i)),St("loading").hidden=!0,i==="album"&&Ha(wn),i==="model"||i==="look"||i==="journey"){if(!ke)try{nm()}catch{St("loading").textContent="\u6B64\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u542F\u52A8 WebGL\uFF0C\u8BF7\u4F7F\u7528\u542F\u7528\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u3002",St("loading").hidden=!1;return}St(i==="model"?"sandHost":i==="journey"?"footHost":"panoHost").append(En),jl(),i==="model"?eh():i==="journey"?im():(St("returnWalk").textContent=fr?"\u2190\u3000\u7EE7\u7EED\u884C\u8D70":"\u4ECE\u8FD9\u91CC\u8D77\u6B65\u3000\u2197",Ya(li))}}dr("[data-nav]").forEach(i=>i.onclick=()=>{i.id==="returnWalk"&&!fr&&(hr=li===0?1:4),zn(i.dataset.nav)});St("mapEnter").onclick=()=>{hr=[0,3,1,4,5][Ms],zn("journey")};St("play").onclick=()=>{zn("movie"),St("film").src||(St("film").src="media/lishan.mp4"),St("film").currentTime=0,St("film").play().catch(()=>{})};St("leave").onclick=()=>zn("front");St("film").onended=()=>zn("front");St("info").onclick=()=>St("sources").showModal();St("dismiss").onclick=()=>St("sources").close();St("sources").onclick=i=>{i.target===St("sources")&&i.clientX<St("sources").getBoundingClientRect().left&&St("sources").close()};for(let[i,t]of Xl){let e=document.createElement("a");e.href=t,e.target="_blank",e.rel="noopener",e.textContent=i,St("refs").append(e,document.createElement("br"))}addEventListener("keydown",i=>{St("sources").open||(i.key==="Escape"&&zn(ae==="look"&&fr?"journey":"front"),(i.key==="ArrowRight"||i.key==="ArrowLeft")&&za(i.key==="ArrowLeft"?-1:1))});var En=document.createElement("div");En.id="canvasHost";var ke,ge,ur,yn,Ga,ai,po,$e,ho,Bn=!0,em=[["\u53CC\u91CD\u57CE\u57A3","\u5916\u57CE\u5357\u5317\u957F\u7EA6 2187 \u7C73\uFF0C\u5185\u57CE\u5357\u5317\u957F\u7EA6 1355 \u7C73\u3002\u4E24\u91CD\u57CE\u57A3\u5171\u53D1\u73B0\u4E5D\u5904\u95E8\u5740\u3002","\u5916\u57CE  974 \xD7 2187 m",[0,0,258],[2530,2200,-1030]],["\u8986\u6597\u5C01\u571F","\u5C01\u571F\u5728\u5185\u57CE\u5357\u90E8\uFF0C\u8F6E\u5ED3\u8FD1\u65B9\u5F62\u3002\u6B64\u5904\u53D6\u73B0\u5B58\u5C3A\u5EA6\uFF0C\u79E6\u4EE3\u7684\u539F\u9AD8\u5C1A\u6709\u4E89\u8BAE\u3002","\u53C2\u8003\u9AD8\u5EA6  52.5 m",[0,24,0],[454,308,475]],["\u4E1C\u95E8\u4E09\u51FA\u9619","\u4ECE\u5916\u4E1C\u95E8\u8D70\u5411\u5185\u4E1C\u95E8\uFF0C\u4E24\u4FA7\u5404\u89C1\u4E00\u7EC4\u4E09\u51FA\u9619\u3002\u4E09\u4E2A\u53F0\u4F53\u7531\u5927\u5230\u5C0F\uFF0C\u5411\u8DEF\u5916\u4FA7\u5C55\u5F00\u3002","\u4E1C\u4FA7 \xB7 \u5185\u5916\u57CE\u4E4B\u95F4",[412,8,0],[130,65,-86]],["\u5BDD\u6BBF","\u5C01\u571F\u897F\u5317\u4FA7\u7684\u5BDD\u6BBF\u9057\u5740\u53EF\u89C1\u9AD8\u53F0\u548C\u56DE\u5ECA\u3002\u6728\u6784\u6BBF\u8EAB\u4E0E\u7070\u74E6\u5C4B\u9762\uFF0C\u662F\u5728\u57FA\u5740\u4E0A\u4F5C\u7684\u63A8\u60F3\u3002","\u53C2\u8003\u8303\u56F4  57 \xD7 62 m",[-128,1,251],[59,53,-74]],["\u5185\u57CE\u5317\u533A","\u9694\u5899\u5C06\u5317\u90E8\u5212\u5206\u4E3A\u4E1C\u897F\u4E24\u533A\u3002\u897F\u4FA7\u590D\u539F\u6210\u7EC4\u7684\u9662\u843D\uFF0C\u4E1C\u4FA7\u5C0F\u578B\u571F\u53F0\u6807\u793A\u4ECE\u846C\u5893\u7684\u5206\u5E03\u3002","\u897F\u4FA7\u9662\u843D \xB7 \u4E1C\u4FA7\u5893\u533A",[12,-11,609],[247,695,-728]]],Kl=i=>new G(i[0],i[1],-i[2]);function nm(){ke=new io({antialias:!0,alpha:!0,powerPreference:"high-performance"}),ke.setPixelRatio(Math.min(devicePixelRatio,1.7)),ke.shadowMap.enabled=!0,ke.shadowMap.type=AA,ke.shadowMap.autoUpdate=!1,En.append(ke.domElement),ur=new ti,yn=new Me(36,1,1,18e3),ge=new co(yn,ke.domElement),ge.enableDamping=!0,ge.dampingFactor=.16,ge.rotateSpeed=.64,ge.maxPolarAngle=1.42,ge.minPolarAngle=.03,ge.minDistance=30,ge.maxDistance=9500,ge.screenSpacePanning=!1,ge.addEventListener("change",()=>{Bn=!0});let i=new Mi(16774629,15196117,1.48);ur.add(i),$e=new xi(16773850,2.28),$e.castShadow=!0,ur.add($e,$e.target),$e.shadow.mapSize.set(4096,4096),$e.shadow.bias=-45e-6,$e.shadow.normalBias=.35,$e.shadow.camera.near=15,$e.shadow.camera.far=7200,Ga=new ti,ai=new Me(70,1,.05,10),po=new ie(new Ci(2,96,64).scale(-1,1,1),new Ln({color:16777215})),Ga.add(po),sm(),$l()}function jl(){if(!ke)return;let i=innerWidth,t=innerHeight;ke.setPixelRatio(Math.min(devicePixelRatio,ae==="journey"?1.32:1.7)),ke.setSize(i,t,!1);for(let e of[ai,yn])e.aspect=i/t,e.updateProjectionMatrix();yn.setViewOffset(i,t,i<=850?0:-.091*i,i<=850?-.078*t:0,i,t),ge.enabled=ae==="model",Bn=!0}addEventListener("resize",jl);function $l(){if(requestAnimationFrame($l),ae==="journey"){fo?.draw(performance.now());return}if(ae==="model"){if(ge.update(),!Bn)return;yn.near=Math.max(.25,ge.getDistance()*.008),yn.updateProjectionMatrix(),St("north").style.transform="rotate("+ge.getAzimuthalAngle()+"rad)",ke.render(ur,yn)}else if(ae==="look"&&Bn)ai.rotation.order="YXZ",ai.rotation.y=Va,ai.rotation.x=go,ai.fov=ci,ai.updateProjectionMatrix(),ke.render(Ga,ai);else return;Bn=!1}async function th(i){let t=await fetch("media/"+i);if(!t.ok)throw new Error(i+" HTTP "+t.status);return t}async function Bs(i){let t=await th(i+".bin");return new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}async function im(){St("loading").textContent="\u6B63\u5728\u51C6\u5907\u6B65\u884C\u8DEF\u7EBF\u2026",St("loading").hidden=!1,lo||(lo=(async()=>{let[,i,t,e,...n]=await Promise.all([eh(),th("parts.json").then(s=>s.json()),Bs("detail"),Bs("walk"),Bs("pine"),Bs("elm"),Bs("red")]);return Vl({geometry:Zl,detail:t,parts:i,wood:n,grid:new Uint8Array(e),renderer:ke,host:En,active:()=>ae==="journey",panorama:s=>{li=s,fr=!0,zn("look")}})})());try{fo=await lo,ae==="journey"&&(hr!==null&&(fo.setStart(hr),hr=null),St("loading").hidden=!0)}catch(i){lo=null,console.error(i),ae==="journey"&&(St("loading").hidden=!1,St("loading").textContent="\u6B65\u884C\u573A\u666F\u672A\u80FD\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u6B65\u884C\u6E38\u89C8\u300D\u3002")}}async function eh(){ho||(ho=(async()=>{let i=await Bs("mesh"),t=new Float32Array(i),e=new Uint8Array(i),n=t.length/4,s=new Float32Array(n*3),r=new Uint8Array(n*3),A=Array.from({length:256},(a,l)=>Math.round(Xt.colorSpaceToWorking(new Ht(l/255,0,0),ve).r*255));for(let a=0;a<n;a++){let l=a*3,u=a*4;s[l]=t[u],s[l+1]=t[u+2],s[l+2]=-t[u+1];let d=u*4+12;r[l]=A[e[d]],r[l+1]=A[e[d+1]],r[l+2]=A[e[d+2]]}let o=new Ee;o.setAttribute("position",new jt(s,3)),o.setAttribute("color",new jt(r,3,!0)),o.computeVertexNormals(),o.computeBoundingSphere(),Zl=o;let c=new ie(o,new Nn({vertexColors:!0,side:Se}));c.castShadow=c.receiveShadow=!0,ur.add(c)})()),ae==="model"&&(St("loading").textContent="\u6B63\u5728\u5C55\u5F00\u573A\u666F\u2026",St("loading").hidden=!1);try{await ho,ae==="model"&&(pr(Ms),St("loading").hidden=!0)}catch(i){if(ho=null,ae!=="model")throw i;console.error(i),St("loading").textContent="\u6A21\u578B\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u70B9\u300C\u4E09\u7EF4\u6C99\u76D8\u300D\u3002"}}function pr(i){Ms=i,ka("places",i);let[t,e,n,s,r]=em[i];St("chapter").textContent=_s(i+1)+"\u3000/\u300005",St("focus").textContent=t,St("story").textContent=e,St("measure").textContent=n,ge.reset(),ge.target.copy(Kl(s)),yn.position.copy(ge.target).addScaledVector(Kl(r),Math.max(1,(i===0?1.35:1.05)/yn.aspect)),ge.update();let A=[1820,510,206,155,626][i],o=$e.shadow.camera;$e.target.position.copy(ge.target),$e.position.copy(ge.target).add(new G(2110,2150,1850)),o.left=o.bottom=-A,o.right=o.top=A,o.updateProjectionMatrix(),$e.shadow.needsUpdate=!0,ke.shadowMap.needsUpdate=!0,Bn=!0}function nh(i){yn.position.sub(ge.target).multiplyScalar(i).add(ge.target),ge.update(),Bn=!0}St("plus").onclick=()=>nh(.74);St("minus").onclick=()=>nh(1.36);St("reset").onclick=()=>pr(Ms);[...St("places").children].forEach((i,t)=>i.onclick=()=>pr(t));var go=.11,Va=0,ci=72,lr=[];function ih(){go=.105,Va=Math.PI/2,ci=innerWidth<780?87:69,Bn=!0}function Ya(i){if(li=i,ka("panos",li),St("pName").textContent=i?"\u5BDD\u6BBF\u524D\u5EAD":"\u4E1C\u9619\u4E4B\u95F4",ih(),lr[i])St("loading").hidden=!!lr[i].image;else{St("loading").textContent="\u6B63\u5728\u52A0\u8F7D\u5168\u666F\u2026",St("loading").hidden=!1;let t=new qs().load(mo("P"+_s(i+1)),()=>{ae==="look"&&li===i&&(Bn=!0,St("loading").hidden=!0)},void 0,()=>{lr[i]=null,ae==="look"&&li===i&&(St("loading").textContent="\u5168\u666F\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u673A\u4F4D\u3002")});t.colorSpace=ve,t.anisotropy=6,lr[i]=t}po.material.map=lr[i],po.material.needsUpdate=!0}[...St("panos").children].forEach((i,t)=>i.onclick=()=>Ya(t));function sm(){let i=new Map,t=(s,r,A)=>Math.min(A,Math.max(r,s)),e,n=()=>{let[s,r]=i.values();return Math.hypot(s[0]-r[0],s[1]-r[1])};En.onpointerdown=s=>{ae==="look"&&(En.setPointerCapture(s.pointerId),i.set(s.pointerId,[s.clientX,s.clientY]),i.size===2&&(e=n()))},En.onpointermove=s=>{if(!i.has(s.pointerId)||ae!=="look")return;let[r,A]=i.get(s.pointerId);if(i.set(s.pointerId,[s.clientX,s.clientY]),i.size===2){let o=n();ci=t(ci*e/Math.max(1,o),33,100),e=o}else Va+=(s.clientX-r)*ci*.017/innerHeight,go=t(go+(s.clientY-A)*ci*.017/innerHeight,-1.53,1.53);Bn=!0},En.onpointercancel=En.onpointerup=s=>i.delete(s.pointerId),En.onwheel=s=>{ae==="look"&&(s.preventDefault(),ci=t(ci+s.deltaY*.055,33,100),Bn=!0)},En.ondblclick=()=>{ae==="model"&&pr(Ms),ae==="look"&&ih()}}location.hash==="#walk"&&zn("journey");addEventListener("hashchange",()=>{location.hash==="#walk"&&zn("journey")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
